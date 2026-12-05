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

## Validate relationships between values

Field validation is only the first layer. A reward of 15 may be within its allowed range and an event may have valid start and end times. That doesn't make the combination valid for the progression budget.

Suppose an event grants up to 15 credits per completion, allows 4 completions per day and has a daily maximum budget of 40 credits per account. The proposed fields allow up to 60. Reject the revision or define a visible partial-reward rule. Don't secretly cut the last grant without telling players.

| Validation level | Example |
|---|---|
| Field | Reward is between 0 and 20 |
| Relationship | Daily grant maximum fits the event budget |
| Reference | Reward item exists in the supported build |
| Temporal | Claim window doesn't end before participation |
| Compatibility | Every targeted version can interpret the data |

An authoring preview should show what a player will encounter at several times, including boundaries and suspension. It should also show which revision is currently active so a designer doesn't confuse a draft with live rules.

Use [[Game Design/Design Tooling and Data-Driven Design/Authoring Defaults and Validation Rules\|Authoring Defaults and Validation Rules]] and [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration\|Data Identity References and Migration]] to design these checks. Ask QA to load an otherwise valid draft containing one invalid relationship and verify the service keeps the last accepted revision.

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.
