---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/live-game-design-and-operations/","dg-note-properties":{}}
---

> **Status: In Development.** Study path under active development.

A game that's still running after launch has two design problems. You're designing the experience players have today, and you're designing how that experience can change without breaking the game they've already invested in.

Live operations (live ops) is the ongoing work of running, supporting and updating a released game. Live game design concerns the rules, content, progression, rewards and player experience. The two overlap, but a designer isn't automatically responsible for service infrastructure, incident response or deployment.

## Pick a starting point

| Problem | Read |
|---|---|
| Decide what to update | [[Game Design/Live Game Design and Operations/Live Game Design Fundamentals\|Live Game Design Fundamentals]], [[Game Design/Live Game Design and Operations/Live Content Cadence and Roadmaps\|Live Content Cadence and Roadmaps]] |
| Plan recurring content | [[Game Design/Live Game Design and Operations/Seasonal Design and Progression\|Seasonal Design and Progression]], [[Game Design/Live Game Design and Operations/Live Event Design\|Live Event Design]] |
| Understand return behavior | [[Game Design/Live Game Design and Operations/Retention and Healthy Engagement\|Retention and Healthy Engagement]], [[Game Design/Live Game Design and Operations/Cohorts and Player Segmentation\|Cohorts and Player Segmentation]], [[Game Design/Live Game Design and Operations/Returning Players and Catch-Up\|Returning Players and Catch-Up]] |
| Learn from the live game | [[Game Design/Live Game Design and Operations/Live Metrics and Telemetry\|Live Metrics and Telemetry]], [[Game Design/Live Game Design and Operations/Live Experimentation and Guardrails\|Live Experimentation and Guardrails]] |
| Change existing systems | [[Game Design/Live Game Design and Operations/Live Economy Tuning\|Live Economy Tuning]], [[Game Design/Live Game Design and Operations/Live Balance Changes and Player Trust\|Live Balance Changes and Player Trust]] |
| Release safely | [[Game Design/Live Game Design and Operations/Live Configuration and Event Authoring\|Live Configuration and Event Authoring]], [[Game Design/Live Game Design and Operations/Feature Rollouts and Compatibility\|Feature Rollouts and Compatibility]], [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation\|Rollback Recovery and Compensation]] |
| Support players | [[Game Design/Live Game Design and Operations/Live Incident Triage\|Live Incident Triage]], [[Game Design/Live Game Design and Operations/Community Feedback and Patch Communication\|Community Feedback and Patch Communication]] |
| Work sustainably | [[Game Design/Live Game Design and Operations/Sustainable Live Production\|Sustainable Live Production]], [[Game Design/Live Game Design and Operations/Sunset and Long-Term Access\|Sunset and Long-Term Access]] |
| Practice | [[Game Design/Live Game Design and Operations/Live Game Design Practice Exercise\|Harbor Festival]] |

```mermaid
flowchart TD
    A["Player experience today"] --> B["Observe and investigate"]
    B --> C["Choose a change"]
    C --> D["Validate before release"]
    D --> E["Release and monitor"]
    E --> A
    E --> F["Stop or recover if needed"]
    F --> B
```

Read [[Game Design/Core Mechanics and Systems Design/Core Gameplay Loops and Progression\|core loops]], [[Game Design/Advanced Systems and Economy Design/Economy Balance and Inflation\|economy balance]] and [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|production]] alongside this section. Live games add deployed versions, persistent player state, support obligations and decisions made under incomplete evidence.

Live communities introduce relationship and safety concerns beyond update cadence. See [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] and [[Game Design/Social and Community Systems Design/Community Health Measurement\|Community Health Measurement]].

### Connect the release decision to the player experience

A festival delivery activity introduces a new route and a temporary reward. The design is not complete when the route is playable. The team must also establish who can participate, how the activity fits existing progression and what happens to accepted commitments when the event ends.

```mermaid
flowchart TD
    A[Identify player need] --> B[Define change and contract]
    B --> C[Verify content and compatibility]
    C --> D[Approve release]
    D --> E[Observe results]
    E --> F{Recovery needed?}
    F -->|Yes| G[Contain and reconcile]
    F -->|No| H[Review and learn]
    G --> H
```

Use [[Game Design/Live Game Design and Operations/Live Game Design Fundamentals\|live design fundamentals]] to establish the purpose of the change. [[Game Design/Live Game Design and Operations/Live Configuration and Event Authoring\|configuration and authoring]] and [[Game Design/Live Game Design and Operations/Feature Rollouts and Compatibility\|rollout compatibility]] address the conditions under which the activity may be released.

Plan the evidence with [[Game Design/Live Game Design and Operations/Live Metrics and Telemetry\|telemetry]] and [[Game Design/Live Game Design and Operations/Live Experimentation and Guardrails\|experimentation]]. If the release creates an unexpected outcome, use [[Game Design/Live Game Design and Operations/Live Incident Triage\|incident triage]] and [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation\|recovery]] to establish the affected state and approved response.

This is a design study path, not an operational deployment procedure. The teams responsible for service reliability, approvals and recovery must establish their actual production processes. The designer contributes the intended experience, the changed rules, the commitments that must be preserved and evidence of whether the change achieved its purpose.

## Follow one change from idea to recovery

Use [[Game Design/Live Game Design and Operations/Live Game Design Practice Exercise\|Harbor Festival]] as a small example of the work that connects these chapters. Suppose the team wants players to revisit a harbor district that no longer gets much use. Start by observing why players stopped going there. A temporary delivery route only makes sense if navigation, travel and rewards make the trip worth taking.

| Stage | Design deliverable |
|---|---|
| Discovery | Problem, affected audience and alternatives |
| Design | Event rules, reward budget, access and exit |
| Verification | Boundary cases and expected state changes |
| Release | Supported versions, readiness and stop conditions |
| Operation | Evidence, player impact and follow-up decisions |
| Removal | Treatment of rewards, pending work and expired content |

The feature isn't done when the event starts. It also needs to end correctly.

A student can follow this example through [[Game Design/Live Game Design and Operations/Live Event Design\|Live Event Design]], then use [[Game Design/Live Game Design and Operations/Live Economy Tuning\|Live Economy Tuning]] to budget the rewards and [[Game Design/Live Game Design and Operations/Live Game Design Practice Exercise\|Harbor Festival]] to test what happens when the release goes wrong. The same process applies to a small single-player game with downloadable updates. You may not need a live configuration service, but you still need to respect saves, communicate changes and verify existing ownership.

## Review the commitments that cross a release boundary

A fictional harbor update replaces a delivery contract with a new version that uses a different reward currency. At release, some players have not accepted a delivery, some are carrying cargo, and others have completed a delivery but not claimed its reward.

The team decides that existing accepted deliveries retain their original reward contract. New deliveries use the new contract. This is a design decision about what the player has already been promised, not a prescription for a particular database architecture.

| Player state at release | Intended treatment |
|---|---|
| No accepted delivery | Offer the new contract |
| Accepted, not completed | Continue under accepted contract |
| Completed, not claimed | Resolve the earned entitlement |
| Claimed | Preserve settled ownership |

A player who opens the activity after release might still be completing the old version. The interface needs to describe the rules governing that particular delivery, not merely the currently advertised event.

Use this as a cross-discipline review exercise. Ask design to specify the promised experience, engineering to establish which state is authoritative, QA to reproduce each transition, and support to identify what evidence would explain a disputed reward. Production coordinates when the change is ready. These responsibilities can overlap in a small team, but none disappear because the feature is small.

Trace one accepted delivery across release, completion, claim and retry. Then consider a rollback to the original content configuration. The rollback must not accidentally grant a reward already settled under the newer rules. The complete design includes what happens to commitments after the feature stops being available.

Continue with [[Game Design/Live Game Design and Operations/Feature Rollouts and Compatibility|Feature Rollouts and Compatibility]] and [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation|Rollback Recovery and Compensation]] for the state transition and reconciliation contracts.
