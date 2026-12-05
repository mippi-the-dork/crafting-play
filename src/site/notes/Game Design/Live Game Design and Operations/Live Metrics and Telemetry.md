---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/live-metrics-and-telemetry/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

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

Suppose 200 eligible accounts see an event, 100 start and 75 finish. The start rate is 100/200 = 50%. Completion among starters is 75/100 = 75%. Completion among eligible accounts is 75/200 = 37.5%. All three describe different steps.

Test duplicate events, replays, offline buffering, missing events and delayed data. Don't mistake missing telemetry for zero activity. Read [[Game Design/Playtesting Iteration and Evidence/Telemetry and Gameplay Analytics\|Telemetry and Gameplay Analytics]], [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|Defining Success Metrics]] and [[Game Design/Live Game Design and Operations/Cohorts and Player Segmentation\|Cohorts and Player Segmentation]].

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

