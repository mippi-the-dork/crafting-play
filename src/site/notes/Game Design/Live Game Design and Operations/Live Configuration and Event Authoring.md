---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/live-configuration-and-event-authoring/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

Live configuration lets a team change supported values and schedules without rebuilding every client. It's still a release. A bad data edit can break the game as thoroughly as a bad code change.

| Field | Validation |
|---|---|
| Event ID | Stable and unique |
| Revision | Immutable published version |
| Start and end | UTC, start earlier than end |
| Reward | Integer within approved bounds |
| Eligibility | Known condition references |
| Compatibility | Supported clients |
| Rollback target | Previously validated revision |

```mermaid
flowchart TD
    A["Author draft"] --> B["Validate data"]
    B --> C["Preview in test environment"]
    C --> D["Approve revision"]
    D --> E["Publish using release controls"]
    E --> F["Monitor active revision"]
```

Design defines editable parameters, meaningful defaults, bounds and previews. Engineering owns service behavior, access controls, atomic publication and deployment. QA verifies the tool and actual game.

Don't let two people silently overwrite each other's edits. Record who approved a revision and what configuration a player encountered. A scheduled change should have a known fallback when configuration is unavailable.

Try defining an event with a reward bound of 0 to 20. Reject 21, an end before start, an unknown reward ID and an unsupported client. See [[Game Design/Design Tooling and Data-Driven Design/Data-Driven Gameplay Definitions\|Data-Driven Gameplay Definitions]], [[Game Design/Design Tooling and Data-Driven Design/Versioned Data and Import Workflows\|Versioned Data and Import Workflows]] and [[Game Design/Live Game Design and Operations/Feature Rollouts and Compatibility\|Feature Rollouts and Compatibility]]. Further study: Microsoft's PlayFab *Title Data* and *Live Service Management Overview* documentation.

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.
