---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/live-metrics-and-telemetry/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

Telemetry is recorded information about what happened in a game. Designers help define the questions and events needed to answer them. Engineering and data teams normally own pipelines, security and data quality.

## Start with an event contract

| Field | Why it matters |
|---|---|
| Event name and schema revision | Interpret the record |
| Event ID | Detect duplicates |
| Occurred timestamp | Identify actual event window |
| Received timestamp | Understand delay |
| Account or session key | Count intended unit |
| Build and config version | Know which rules applied |
| Result and reason | Distinguish success and failure |

An event named reward_claimed shouldn't fire when the claim button is pressed. Fire it when ownership is confirmed. Record attempts separately if you need to investigate failures. Don't log sensitive information simply because the pipeline allows it.

```mermaid
flowchart TD
    A["Player requests action"] --> B["Owner resolves action"]
    B --> C["Record actual outcome"]
    C --> D["Validate and deduplicate"]
    D --> E["Analyze by version and cohort"]
    E --> F["Investigate surprises"]
```

## Pick a denominator

Suppose 200 eligible accounts see an event, 100 start and 75 finish. Let $N$ be the eligible account count, $S$ the number starting and $F$ the number finishing after a recorded start.

| Question | Calculation | Rate |
|---|---|---:|
| Start among eligible | $S/N=100/200$ | 50% |
| Finish among starters | $F/S=75/100$ | 75% |
| Finish among eligible | $F/N=75/200$ | 37.5% |

All three rates are dimensionless proportions shown as percentages. They describe different steps.

Test duplicate events, replays, offline buffering, missing events and delayed data. Don't mistake missing telemetry for zero activity. Read [[Game Design/Playtesting Iteration and Evidence/Telemetry and Gameplay Analytics\|Telemetry and Gameplay Analytics]], [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|Defining Success Metrics]] and [[Game Design/Live Game Design and Operations/Cohorts and Player Segmentation\|Cohorts and Player Segmentation]].

### Separate a repeated record from a repeated action

A fictional delivery activity generates the following records. Each start has an attempt identity. A completed attempt has a finish event, and its reward has an independent grant key. All records concern eligible accounts within complete observation windows.

| Account | Attempt | Event ID | Event |
|---|---|---|---|
| A | 1 | e1 | Start |
| A | 1 | e2 | Finish |
| A | 1 | e2 | Finish |
| A | 2 | e3 | Start |
| B | 3 | e4 | Start |
| B | 3 | e5 | Finish |

Assume the two e2 records have identical meaning. Removing that duplicate produces three distinct starts and two distinct finishes. The attempt completion rate is 2/3, or approximately 66.7%. Both starting accounts finish at least once, giving an account completion rate of 100%.

The duplicate finish record does not establish that A finished twice. Likewise, A's second start is a legitimate new attempt and should not be removed simply because A previously completed the activity.

Neither measure proves that any reward was granted. Verify the authoritative grant record for that question. Telemetry can describe the observation of an outcome without itself being the owner of that outcome.

Write the event contract so analysts can distinguish duplicate delivery of a record from repeated gameplay. When records are missing or contradictory, preserve the uncertainty rather than silently assigning a convenient interpretation.

## Trace attempts and outcomes separately

A client records that a player pressed the delivery claim button. The service receives the request, grants the reward and returns a response. The response never reaches the client, so the player presses again. The second request finds the existing grant.

| Record | Count |
|---|---:|
| Button presses | 2 |
| Requests received | 2 |
| New grants | 1 |
| Duplicate outcome | 1 |
| Confirmed ownership | 1 |

All five counts can be correct. If your dashboard counts presses as grants, you've created a measurement problem rather than an economy problem. The authoritative grant ledger establishes ownership. Telemetry helps explain what happened around it.

For a funnel, define whether the unit is a player, session, quest instance or attempt. A single player might complete five attempts and abandon two others. If the question is how many players ever succeeded, that person counts once. If the question is attempt reliability, seven attempts matter.

Draw your event sequence before asking engineering to instrument it. Mark which component knows each result and which identifiers connect the records. Include version information when changing any event meaning. Compare a small hand-verified trace with the resulting dashboard before trusting aggregate data. See [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering\|Events Messages and Gameplay Ordering]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|Design Test Fixtures and Regression Checks]].

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.

Social metrics depend on interaction exposure, reporting access and the precise meaning of recognition. See [[Game Design/Social and Community Systems Design/Community Health Measurement\|Community Health Measurement]] and [[Game Design/Social and Community Systems Design/Reputation and Commendation Systems\|Reputation and Commendation Systems]].

## Practice example: make a small funnel

The following records describe one fictional event. Five accounts are eligible and all have completed observation windows. The activity supports multiple attempts, but the question is whether each account finishes at least once. A finish belongs to an attempt with the same account and attempt ID. Event IDs are unique per logical event.

| Event ID | Account | Attempt | Event |
| --- | --- | --- | --- |
| 1 | A | a1 | Start |
| 2 | A | a1 | Finish |
| 2 | A | a1 | Finish |
| 3 | B | b1 | Start |
| 4 | B | b2 | Start |
| 5 | B | b2 | Finish |
| 6 | C | c1 | Start |
| 7 | D | d1 | Finish |

Account E has no events. Event 2 is a repeat delivery. The finish for D has no corresponding start record. Do not invent one.

After deduplication there are seven records, four start records and three finish records. Three distinct accounts have a recorded start. Two have a finish with a matching start. D is a data-quality exception. Account E is not observed starting, but whether it actually started depends on instrumentation reliability.

| Measure | Observed result |
| --- | ---: |
| Eligible accounts | 5 |
| Accounts with start record | 3 |
| Accounts with linked finish | 2 |
| Observed start rate | 60% |
| Observed linked finish among starters | 66.7% |
| Observed linked finish among eligible | 40% |
| Unmatched finish records | 1 |

The observed rates do not certify actual completion rates while the missing-link issue remains unresolved.

## Reproduce the result in a spreadsheet

Create a raw-events tab with the four fields from the table. Keep the original data. On a second tab, remove duplicate event IDs only after checking that records with the same ID have identical meaning. Join finish records to start records using account and attempt ID. Flag unmatched finishes rather than deleting them.

Create an eligible-account tab containing A through E and mark whether each has a recorded start and linked finish. Count the marked rows and divide by the relevant denominator.

> [!WARNING] Missing data is not zero
> A missing or zero denominator needs its own result, not a false 0%.

Try changing event 7 into a matching finish after adding a start for D. The observed linked finish count becomes three, and there are four starters. Use [[Game Design/Live Game Design and Operations/Cohorts and Player Segmentation\|the cohort chapter]] to compare populations and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|test fixtures]] to verify the event contract before deployment.

## Separate the event's occurrence window from the dashboard's arrival window

A fictional delivery event measures verified completions occurring from the beginning of a day up to, but not including, the beginning of the next day. The reporting job runs immediately after that window closes. Some records arrive late.

| Event | Occurrence day | Arrival day |
|---|---|---|
| A | Monday | Monday |
| B | Monday | Tuesday |
| C | Sunday | Monday |
| D | Tuesday | Tuesday |
| A, identical retry | Monday | Tuesday |

The first Monday report contains only A: C arrived on Monday but occurred outside the defined window. Once B arrives, the revised Monday report contains A and B. The repeated A record does not produce another completion. D belongs to Tuesday.

The initial observed Monday count is one and the revised count is two. Neither should be silently presented as a final count while the agreed late-arrival handling is incomplete. The report is about recorded verified completions; it is not itself an entitlement ledger.

Define the allowed arrival delay, the point at which a report is treated as complete enough for its intended decision, and how corrections are represented afterward. For this exercise, retain the original published value alongside the revision. In a production system, the analytics and engineering teams determine the appropriate window, monitoring and correction process.

Test an identical retry, two conflicting records with the same identity, and a completion just outside the occurrence cutoff. Do not assume that deduplication resolves a conflict about what actually happened. Flag contradictory records and investigate the authoritative outcome.

The distinction matters for release decisions. A dashboard generated immediately after an update may contain records produced under earlier rules or lack events from the current rules. See [[Game Design/Live Game Design and Operations/Live Experimentation and Guardrails|Live Experimentation and Guardrails]] for evidence readiness and [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation|Rollback Recovery and Compensation]] for authoritative settlement.
