---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/live-game-design-practice-exercise/","dg-note-properties":{},"title":"Live Game Design Practice Exercise"}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

## Harbor Festival

You're preparing a two-day fictional event. Every eligible account can earn 10 credits once per day by completing a delivery. Three accounts start with 20 credits each. No sinks, trades or other sources exist. Eligibility is fixed.

| Account | Day 1 eligible | Day 2 eligible |
|---|---|---|
| A | Yes | Yes |
| B | Yes | Yes |
| C | No | Yes |

Intended revision V1 grants 10. V2 mistakenly grants 15. A grant key is (account, festival, eligible day). Changing config doesn't change the key. Claims with an existing key have no additional effect. Missing verified grants may be recovered after the event ends under an approved policy. No unverified or ineligible grants are permitted.

## Interactive festival settlement and recovery

Use the lab to record completion separately from claiming a reward. Choose an account and entitlement day. Record completion on the active day, then claim using the current revision. The suspension control stops claims, not the recording of verified completions on the active day. Closing the event prevents new completions and ordinary claims; the recovery action represents an already approved restoration policy.

```play-lab
harbor-festival
```

Reproduce the incident below. Advance to day two before activating V2. Leave B's day-two completion unsettled, restore V1, settle C, close the event and recover B. The final supply should be 115 credits, with five settled keys and five credits of preserved excess. Repeat a claim or recovery to confirm that it does not grant another reward.

The lab models sequential decisions and preserves the original excess. It does not implement the optional clawback policy, real network requests, concurrent transactions or incident approval workflows. Reset returns all three accounts to twenty credits and clears the ledger.
 
## Work through the incident

| Step | Operation | Grant | A | B | C |
|---|---|---:|---:|---:|---:|
| 0 | Initial state | 0 | 20 | 20 | 20 |
| 1 | A day 1, V1 | 10 | 30 | 20 | 20 |
| 2 | B day 1, V1 | 10 | 30 | 30 | 20 |
| 3 | C day 1, ineligible | 0 | 30 | 30 | 20 |
| 4 | A day 2, V2 | 15 | 45 | 30 | 20 |
| 5 | B day 2, fails before grant | 0 | 45 | 30 | 20 |
| 6 | Restore V1, preserve grants | 0 | 45 | 30 | 20 |
| 7 | A day 2 retry | 0 | 45 | 30 | 20 |
| 8 | C day 2, V1 | 10 | 45 | 30 | 30 |
| 9 | B day 2, verified recovery after end | 10 | 45 | 40 | 30 |
| 10 | B recovery retry | 0 | 45 | 40 | 30 |

Final supply is 115 credits. Initial supply was 60. Planned grants were 50, actual grants are 55. The extra 5 belongs to A's day 2 grant. This exercise preserves it rather than clawing it back.

```mermaid
%%{init: {"flowchart":{"nodeSpacing":12,"rankSpacing":24,"padding":7}}}%%
flowchart TD
    Q["Reward or<br/>recovery request"] --> E{"Eligible and<br/>authorized?"}
    E -->|No| X["No grant"]
    E -->|Yes| K{"Grant key exists?"}
    K -->|Yes| X
    K -->|No| G["Record key and<br/>grant together"]
    G --> R["Confirm result"]
```

The last operation must be atomic in a real implementation. Checking a key and granting without transaction protection allows a race between requests.

## Test the release

- [ ] Try all six account/day combinations with each revision. Five keys are eligible.
- [ ] Retry every accepted claim. Check that total doesn't change.
- [ ] Test concurrent requests for one key. Only one grant can succeed.
- [ ] Test a missing eligible key after event end. Normal claims must fail, only verified recovery may grant 10.
- [ ] Check the ledger and balances after each step.

Write a player-facing patch note without promising help to ineligible accounts. Build a config contract and rollback plan using [[Game Design/Live Game Design and Operations/Live Configuration and Event Authoring\|Live Configuration and Event Authoring]], [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation\|Rollback Recovery and Compensation]] and [[Game Design/Live Game Design and Operations/Live Incident Triage\|Live Incident Triage]]. Identify which tests can be modeled on paper and which require actual service implementation.

### Exercise: compare recovery policies for the original incident

Return to the original Harbor Festival incident through step eight, after restoring V1 and granting C's day-two reward. The balances are A 45, B 30 and C 30. B has verified completion evidence for day two but no committed grant.

Keep the original eligibility and grant-key rules. Compare two hypothetical recovery policies. The first preserves A's five-credit excess and grants B the missing ten credits. The second also restores B's entitlement but removes exactly five credits from A under a separately approved correction. In this abstract model there are no trades or spending, so A still holds the excess.

> [!EXAMPLE]- Reveal the expected ledger
>
> | Policy | A | B | C | Total |
> |---|---:|---:|---:|---:|
> | Before recovery | 45 | 30 | 30 | 105 |
> | Preserve excess, restore missing | 45 | 40 | 30 | 115 |
> | Correct excess, restore missing | 40 | 40 | 30 | 110 |
>
> Both recovery policies restore B's intended entitlement. The second also reconciles total supply with the intended five ten-credit grants. Neither should create another ordinary grant key for A's day-two completion.

For the second policy, define a separate correction identity and record its successful application. Repeating the correction must not remove another five credits. A retry of B's recovered grant must likewise add nothing.

This is a controlled comparison, not approval to remove player-owned currency in a live product. In a more complex economy, previously spent or transferred resources could make the correction unsafe or inappropriate. The responsible teams would need to review the ownership history and the effect on legitimate participants.

Compare the player-facing explanation of each policy. Identify which facts are established by the ledger and which decisions require approval. The original exercise preserves the excess and remains unchanged.

## Extend Harbor Festival with a lost response

Run a separate scenario from the initial 20/20/20 balances. Keep the intended V1 reward of 10 and the original eligibility rules throughout.

| Step | Operation | A | B | C |
|---|---|---:|---:|---:|
| 0 | Initial balances | 20 | 20 | 20 |
| 1 | A day 1 grant commits, response lost | 30 | 20 | 20 |
| 2 | A retries day 1 | 30 | 20 | 20 |
| 3 | B day 1 completes, grant fails before commit | 30 | 20 | 20 |
| 4 | C requests day 1, ineligible | 30 | 20 | 20 |
| 5 | Event ends, no further normal grants | 30 | 20 | 20 |
| 6 | B day 1 verified recovery | 30 | 30 | 20 |
| 7 | A day 1 recovery retry | 30 | 30 | 20 |
| 8 | C day 2 recovery, no completion evidence | 30 | 30 | 20 |

The two legitimate grants increase total supply from 60 to 80. B has proof of completion without a grant. A has an existing grant, even though the client didn't see the response. C is eligible on day 2 but hasn't completed a delivery, so eligibility alone doesn't authorize recovery.

Create a ledger with account, day, completion evidence, grant key, actual reward and revision. Try a normal retry after the event has ended, then an authorized recovery with evidence. Check both the ledger and balances after every operation. Use [[Game Design/Live Game Design and Operations/Live Metrics and Telemetry\|Live Metrics and Telemetry]] to explain why a press or missing response isn't proof of missing ownership.

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.

## Extend Harbor Festival with a suspended claim path

Return to the original two-day festival and its fixed eligibility rules. In this separate variant, V1 remains active throughout. Every account starts with twenty credits. There are no other transactions.

A completes on day one and receives ten credits. B completes on day one, but the claim path is suspended before B's grant commits. C is ineligible on day one. For this exercise, the suspension stops normal grants but preserves verified completion evidence. After the event ends, approved recovery may settle missing eligible entitlements.

| Operation | Expected new grant |
|---|---:|
| A completes and claims day one | 10 |
| B completes, grant suspended | 0 |
| C attempts day one | 0 |
| B retries while suspended | 0 |
| Event closes | 0 |
| A retries through recovery | 0 |
| B receives verified recovery | 10 |
| B recovery retry | 0 |
| C requests day-two recovery without completion | 0 |

A and B finish with thirty credits each; C retains twenty. The total is eighty. B's completion is not lost because settlement was suspended. C's day-two eligibility alone is not proof of completion.

Now compare a suspension that also prevents new activity acceptance. It may prevent additional verified completions from arising, but must still distinguish previously accepted activities from completed entitlements. Define what the suspension controls before adding another rule to the model.

For the original variant, enumerate the six account/day keys. For each, test recovery with and without verified completion, and with and without an existing grant. A new recovery grant is permitted only when the key is eligible, completion is verified and no grant exists. Assume the recovery policy is approved in every case. Exactly five of the twenty-four combinations permit a new grant. Repeat each permitted recovery and confirm the second attempt produces nothing.

Record eligibility, completion evidence, grant status and the reason for every rejected request. This is a finite policy fixture, not a concurrency or service reliability test. See [[Game Design/Live Game Design and Operations/Live Event Design|Live Event Design]] for suspension contracts and [[Game Design/Live Game Design and Operations/Live Incident Triage|Live Incident Triage]] for containment decisions.
