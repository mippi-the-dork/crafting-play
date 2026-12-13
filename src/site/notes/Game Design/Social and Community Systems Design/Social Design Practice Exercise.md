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

## Interactive contribution and recovery model

```play-lab
harbor-crew
```

Try contributing with A, leaving with A, then contributing with B. Notice that A still receives a token. Reset and try leaving with B and C before either contributes. Compare the original rule with incomplete closure enabled, then repeat using a threshold of three. Changing either rule restarts the exercise. Reset restores the original two-contributor rule without incomplete closure.

This local lab isolates contribution eligibility, departure, completion and token settlement. It does not implement the help-offer or blocking interactions; use the written traces below for those additional contracts. It is not a networked multiplayer simulation.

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

## Extend Harbor Crew with an explicit recovery outcome

The original activity closes successfully when two distinct players contribute. A contributes, then B and C leave without contributing. No remaining participant can provide a second distinct contribution. The original reward rule is clear, but the activity no longer has a reachable success state under its current membership.

For this paper exercise, add a separate recovery rule without changing the original successful completion rule. Leaving is permanent for this variant, no replacement can join, and the service checks recovery after every accepted contribution or departure. An open activity closes as incomplete when the number of accepted contributors plus remaining eligible noncontributors is less than two. Incomplete closure grants no completion tokens; previously accepted contributions remain in the activity record.

| State | Accepted | Remaining eligible noncontributors | Outcome |
|---|---:|---:|---|
| Initial | 0 | 3 | Open |
| A contributes | 1 | 2 | Open |
| B leaves | 1 | 1 | Open |
| C leaves | 1 | 0 | Incomplete |
| Alternative: C contributes before leaving | 2 | 0 | Complete, A and C receive tokens |

The alternative branches from the state after B leaves. Once closed, neither outcome can be reopened by a delayed contribution. The example concerns the original completion tokens, not ownership or consumption of repair materials; a version that consumes personal resources needs its own explicit refund or compensation policy.

Try every combination of contribution, departure and skipping in a fixed A, B, C order. Then repeat with each of the six account orders. Check that successful closure awards exactly two tokens, incomplete closure awards none, and accepted contributions never disappear. A skipped opportunity does not mean the player has left; an open activity may remain viable even when the trace ends.

> [!EXAMPLE]- Reveal one expected result
>
> A contributes, B leaves and C skips. The activity remains open because C is still eligible to contribute. A timeout would require a separate rule; it is not established by this fixture.

Compare the recovery variant with an alternative that allows replacements. Consider what each does to willingness to contribute early, the cost of waiting and the clarity of the activity's outcome. See [[Game Design/Social and Community Systems Design/Interdependence and Shared Agency|Interdependence and Shared Agency]] for participation dependencies and [[Game Design/Social and Community Systems Design/Conflict Resolution and Group Recovery|Conflict Resolution and Group Recovery]] for viable fallback outcomes.
