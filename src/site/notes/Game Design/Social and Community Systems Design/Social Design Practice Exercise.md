---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/social-design-practice-exercise/","dg-note-properties":{},"title":"Social Design Practice Exercise"}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

## Harbor Crew

Three players, A, B and C, share a small repair activity. Everyone is eligible to submit one repair contribution worth one point. A player can accept optional help from another participant, but help does not submit a contribution on their behalf. They choose whether to submit their own contribution. No one is required to accept help.

The activity completes at two distinct accepted contributors. Each accepted contributor receives one personal token at completion, even if they have since left. The activity remains closed after completion. A contribution already accepted before closure stays recorded. For this exercise, tokens and the completion state commit together, and retries cannot award extra tokens.

| Rule | Meaning |
|---|---|
| Invite | Recipient accepts or declines before help starts |
| Help | Only after explicit acceptance, no contribution change |
| Contribute | One per eligible player while activity open |
| Complete | Exactly two accepted contributors |
| Award | One token to each contributor, once |
| Leave | Active help ends, existing contribution and earned token remain |
| Block | Prevent new offers and cancel pending or active help between that pair |

```mermaid
flowchart TD
    A["Repair activity open"] --> B["Eligible contribution"]
    B --> C{"Two distinct contributors?"}
    C -->|No| A
    C -->|Yes| D["Complete and grant tokens"]
    D --> E["Closed: reject new contributions"]
```

## Work through a trace

| Step | Operation | Contributors | Tokens (A/B/C) |
|---|---|---|---|
| 0 | Open | None | 0/0/0 |
| 1 | A offers B help, B declines | None | 0/0/0 |
| 2 | A contributes | A | 0/0/0 |
| 3 | Duplicate A request | A | 0/0/0 |
| 4 | C offers B help, B accepts | A | 0/0/0 |
| 5 | C provides help | A | 0/0/0 |
| 6 | B contributes | A, B | 1/1/0 |
| 7 | C attempts contribution after closure | A, B | 1/1/0 |
| 8 | B retries after closure | A, B | 1/1/0 |

Exactly two contributors and two tokens exist at completion. C helped but didn't contribute before closure. This may feel unfair to C even though the rules are consistent. Should the feature recognize help separately, allow additional contributions until a declared end or improve communication before participation? Don't change the rules retroactively without considering earned outcomes.

## Investigate the trade-off

Try all eight sequences of three distinct attempt-or-skip contribution opportunities using a fixed account order. Then try all six account orders when all three attempt. The first two distinct eligible requests accepted while open are the contributors. Check duplicates, departure after contribution, declined help and blocked contact.

The finite reward model does not prove the consent interaction or server concurrency works. Real implementation needs atomic state changes, correct permissions, cancellation and a separate accessibility test. See [[Game Design/Social and Community Systems Design/Social Affordances and Consent\|Social Affordances and Consent]], [[Game Design/Social and Community Systems Design/Interdependence and Shared Agency\|Interdependence and Shared Agency]], [[Game Design/Social and Community Systems Design/Social Exchange and Shared Ownership\|Social Exchange and Shared Ownership]], [[Game Design/Social and Community Systems Design/Social Playtesting and Abuse Case Testing\|Social Playtesting and Abuse Case Testing]] and [[Game Design/Live Game Design and Operations/Live Game Design Practice Exercise\|Harbor Festival]].

See [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] for related chapters.

### Exercise: wait for all three contributions

Return to Harbor Crew with all three players eligible and present. Change only the completion threshold from two distinct contributors to three. Each accepted contributor still receives one personal token when the activity closes. Help remains optional and cannot submit a contribution for someone else.

Use one contribution opportunity for each player in a fixed order. Each player independently has the abstract choice to attempt a contribution or skip it. Enumerate the eight request patterns. These are possible histories, not predictions of what players will choose.

> [!EXAMPLE]- Reveal the expected results
>
> With the original two-contributor threshold, four of the eight patterns complete the activity: any of the three patterns containing exactly two attempts, and the pattern containing three attempts.
>
> With the three-contributor threshold, only the pattern containing three attempts completes. Two accepted contributions leave the activity open, with no completion tokens granted yet.
>
> If everyone attempts in any of the six possible account orders, all three receive tokens in the new variant. Under the original rules, only the first two receive tokens.

| Property | Original | Variant |
|---|---:|---:|
| Completion threshold | 2 | 3 |
| Completing attempt-or-skip patterns | 4 of 8 | 1 of 8 |
| Tokens granted on completion | 2 | 3 |

Now extend the existing departure fixture. A contributes and leaves, B contributes, and C remains available but has not contributed. A's accepted contribution persists. The new threshold can still be reached if C chooses to contribute. If C leaves first, the remaining eligible opportunities may be insufficient under the current rules.

Do not solve that problem by forcing help or participation. Decide whether the activity can remain open, support a replacement participant under a new contract or end through an explicit recovery policy. Compare the experience with the original threshold, especially the relationship between recognizing everyone's contribution and depending on everyone's participation.

## Change the helping incentive deliberately

In Harbor Crew, a participant who helps another player doesn't automatically gain a contribution token. That can feel unfair even if the ledger is correct. Compare the existing contribution rule with a fictional alternative where the helper receives recognition separate from the completion reward. Define what counts as accepted help, whether the recipient can revoke permission, and how repeat offers are prevented from farming recognition.

Test the original sequence, a declined offer, repeated offers, a blocked pair and a helper leaving before completion. Keep the completion rule unchanged in this experiment. If players prefer the change, investigate whether they value the recognition or whether the original activity failed to communicate contribution opportunities. See [[Game Design/Social and Community Systems Design/Reputation and Commendation Systems\|Reputation and Commendation Systems]] and [[Game Design/Social and Community Systems Design/Social Affordances and Consent\|Social Affordances and Consent]].

## Extend Harbor Crew with a permission conflict

Run a new activity from the original zero-token state. For this exercise, a contribution may be accepted only from an eligible participant who hasn't left. Leaving doesn't erase an accepted contribution. A block cancels pending or active help in either direction between the pair, but doesn't cancel the shared activity.

| Step | Operation | Help between A and B | Contributors | Tokens A/B/C |
|---|---|---|---|---|
| 1 | A offers B help | Pending | None | 0/0/0 |
| 2 | B accepts | Active | None | 0/0/0 |
| 3 | A contributes | Active | A | 0/0/0 |
| 4 | B blocks A | None | A | 0/0/0 |
| 5 | Delayed A help action arrives | None, reject | A | 0/0/0 |
| 6 | A leaves | None | A | 0/0/0 |
| 7 | C contributes | None | A, C | 1/0/1 |
| 8 | B contributes after closure | None | A, C | 1/0/1 |

The accepted contribution from A stays valid despite the block and departure. C completes the repair. A and C receive their earned tokens exactly once. B doesn't have to accept help or interact with A to participate, but the activity closes before B contributes.

Test a block arriving before an acceptance, after an acceptance and during a help action. For simultaneous operations, choose an authoritative order and define which state changes remain committed. Check the permission and grant records separately. See [[Game Design/Social and Community Systems Design/Social Affordances and Consent\|Social Affordances and Consent]] and [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering\|Events Messages and Gameplay Ordering]].
