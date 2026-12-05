---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/interdependence-and-shared-agency/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

Interdependence means the success of one person's action depends on something another person can contribute. It can create coordination without requiring identical roles or constant conversation.

Imagine two players opening a floodgate. One controls the pressure, another observes the water level. If both can see the state and affect the timing, they have meaningful decisions. If one stands still holding a button while the other plays, you've created a task allocation, but not necessarily interesting cooperation.

| Dependency | Example | Failure to test |
|---|---|---|
| Information | Scout identifies route hazards | Others cannot understand the warning |
| Timing | Two actions must occur in one window | Latency or accessibility makes success unreliable |
| Resources | One role creates supplies another uses | A player can monopolize necessities |
| Space | Players protect separate approaches | One person blocks retreat |
| Complementary tools | One reveals, another repairs | One role has no useful fallback |

## Give people recovery options

```mermaid
flowchart TD
    A["Shared objective"] --> B["Player A provides information"]
    B --> C["Player B chooses action"]
    C --> D["Both see outcome"]
    D --> E["Adapt next action"]
    E --> B
```

This example describes an information dependency, not a rule that all cooperation must be sequential. Other tasks may be simultaneous or interchangeable.

Use [[Game Design/Multiplayer Design/Team Composition and Player Roles\|Team Composition and Player Roles]], [[Game Design/Multiplayer Design/Cooperative Game Mechanics\|Cooperative Game Mechanics]] and [[Game Design/Multiplayer Design/Player Communication\|Player Communication]] to define responsibilities. Try removing one player from a prototype midway through an activity. Decide whether the challenge should allow a substitute, graceful failure or an alternate route. Communicate that rule in advance.

See [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] for related chapters.
