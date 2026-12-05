---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/feature-rollouts-and-compatibility/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

A rollout makes a change available to a live population. A feature flag enables or disables a supported behavior. Neither guarantees that old and new clients, rules and saved state can safely coexist.

| Scenario | Expected behavior |
|---|---|
| Old client, old config | Existing behavior |
| New client, old config | Existing behavior or migration |
| Old client, new config | Compatible behavior or safe version gate |
| New client, new config | New rule |
| Missing config | Known fallback or clear failure |

A staged rollout might start with a test population, expand to a limited eligible population, then continue if guardrails hold. Choose scope based on risk, not a universal percentage. A flag can stop future activity but doesn't necessarily reverse saved rewards.

```mermaid
flowchart TD
    A["Test environment passed"] --> B["Limited release"]
    B --> C{"Guardrails hold?"}
    C -->|Yes| D["Expand"]
    C -->|No| E["Pause and recover"]
    D --> C
```

Figure out how multiplayer participants share rules if clients differ. Does a match use a shared rules version, or do incompatible clients fail to join? Work with engineering to define requests already in flight.

Read [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles\|Gameplay State Ownership and Lifecycles]], [[Game Design/Multiplayer Design/Network-Aware Game Design\|Network-Aware Game Design]], [[Game Design/Live Game Design and Operations/Live Experimentation and Guardrails\|Live Experimentation and Guardrails]] and [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation\|Rollback Recovery and Compensation]]. Test version combinations before opening a feature to players.

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.
