---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/live-incident-triage/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

A live incident is an unexpected problem in a released game needing coordinated attention. It might be a progression blocker, crash, exploit or outage. The immediate job is to reduce harm and establish facts.

| Question | Evidence |
|---|---|
| Who is affected? | Versions, regions, eligibility |
| What is broken? | Reproduction and confirmed state |
| Can it spread? | Exposure path and persistence |
| Can players recover? | Known safe actions or fallback |
| What can we safely stop? | Feature or service controls |

A designer explains the impact on progression and suggests safe alternatives. An incident lead and engineering determine technical response and operational authority. Don't ask designers to improvise infrastructure changes or directly modify player records.

```mermaid
flowchart TD
    A["Report received"] --> B["Confirm and classify"]
    B --> C["Contain harm"]
    C --> D["Verify recovery"]
    D --> E["Communicate and monitor"]
    E --> F["Review cause and follow-up"]
```

Don't confuse loudness with severity. One issue destroying a save can be more urgent than a hundred complaints about an animation. Have escalation paths for safety, security and privacy issues.

After recovery, record timeline, impact, contributing causes and follow-up actions. Avoid blaming the person closest to the failure. Read [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes\|Diagnosing Symptoms and Root Causes]], [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation\|Rollback Recovery and Compensation]] and [[Game Design/Live Game Design and Operations/Sustainable Live Production\|Sustainable Live Production]]. Further study: Michael Vork Larsen, *A QA Perspective on Live Game Production* (GDC).

## Separate containment from diagnosis

A festival reward is granting two items instead of one. Some players have traded the excess items. The immediate question is not why the reward code failed, but what can be safely contained while the team investigates.

| Phase | Example design input |
|---|---|
| Confirm | Intended one reward per completion |
| Contain | Pause only new festival claims if safe |
| Assess | Which grants and exchanges have occurred? |
| Recover | Protect legitimate ownership and verify missing rewards |
| Reopen | Test claims, duplicates and trade outcomes |

Don't tell affected players to keep trying a broken claim. If repeated attempts can worsen the issue, communicate a known safe alternative or acknowledge that one isn't available.

An incident record should distinguish the scope confirmed by evidence from the scope suspected by the team. A timestamp when a report arrived isn't necessarily when the fault began. Use rule revisions and verified player records to establish the affected interval.

After the incident, turn the missing protection into a test or tool requirement. For example, a test that submits the same reward request twice and checks inventory would directly address a duplicate grant. See [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|Design Test Fixtures and Regression Checks]]. For broader operational context, Betsy Beyer, Chris Jones, Jennifer Petoff and Niall Richard Murphy edited *Site Reliability Engineering: How Google Runs Production Systems* (2016).

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.
