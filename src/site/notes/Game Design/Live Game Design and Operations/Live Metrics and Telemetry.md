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

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.

Social metrics depend on interaction exposure, reporting access and the precise meaning of recognition. See [[Game Design/Social and Community Systems Design/Community Health Measurement\|Community Health Measurement]] and [[Game Design/Social and Community Systems Design/Reputation and Commendation Systems\|Reputation and Commendation Systems]].

