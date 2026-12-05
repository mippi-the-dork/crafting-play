---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/live-game-design-practicum/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

## Harbor Festival

You're preparing a two-day fictional event. Every eligible account can earn 10 credits once per day by completing a delivery. Three accounts start with 20 credits each. No sinks, trades or other sources exist. Eligibility is fixed.

| Account | Day 1 eligible | Day 2 eligible |
|---|---|---|
| A | Yes | Yes |
| B | Yes | Yes |
| C | No | Yes |

Intended revision V1 grants 10. V2 mistakenly grants 15. A grant key is (account, festival, eligible day). Changing config doesn't change the key. Claims with an existing key have no additional effect. Missing verified grants may be recovered after the event ends under an approved policy. No unverified or ineligible grants are permitted.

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
flowchart TD
    Q["Reward or recovery request"] --> E{"Eligible and authorized?"}
    E -->|No| X["No grant"]
    E -->|Yes| K{"Grant key exists?"}
    K -->|Yes| X
    K -->|No| G["Record key and grant together"]
    G --> R["Confirm result"]
```

The last operation must be atomic in a real implementation. Checking a key and granting without transaction protection allows a race between requests.

## Test the release

- Try all six account/day combinations with each revision. Five keys are eligible.
- Retry every accepted claim. Check that total doesn't change.
- Test concurrent requests for one key. Only one grant can succeed.
- Test a missing eligible key after event end. Normal claims must fail, only verified recovery may grant 10.
- Check the ledger and balances after each step.

Write a player-facing patch note without promising help to ineligible accounts. Build a config contract and rollback plan using [[Game Design/Live Game Design and Operations/Live Configuration and Event Authoring\|Live Configuration and Event Authoring]], [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation\|Rollback Recovery and Compensation]] and [[Game Design/Live Game Design and Operations/Live Incident Triage\|Live Incident Triage]]. Identify which tests can be modeled on paper and which require actual service implementation.

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.
