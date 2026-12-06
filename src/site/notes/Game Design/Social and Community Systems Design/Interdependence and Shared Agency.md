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

## Design both jobs before connecting them

Two players are repairing a broken bridge. A controls a winch while B adjusts a brace. In the first version, B waits until A finishes a ten-second button hold. Then A waits while B performs a similar hold. The dependency works, but neither player has much influence over the other's decisions.

In a second version, B identifies which brace is under strain and A adjusts tension. B then chooses a safe repair timing based on the new tension. Make that state visible to both players. They can coordinate through pings or shared visual information rather than requiring voice chat.

| Design lever | Effect to investigate |
|---|---|
| Shared state visibility | Can both understand why a repair failed? |
| Adjustable timing | Can players adapt their actions? |
| Alternate tool | Can someone recover from a mistake? |
| Safe reset | Can a group try a different approach? |

Interdependence can be optional, too. A solo repair might take a different route through the puzzle, while a team can coordinate to open a shortcut. Choose whether the intended challenge is access, efficiency or a different set of decisions. See [[Game Design/Multiplayer Design/Cooperative Game Mechanics\|Cooperative Game Mechanics]] and [[Game Design/Multiplayer Design/Shared Objectives and Resources\|Shared Objectives and Resources]].

Watch each participant separately. If only one can explain what happened, the other may have been following orders rather than making useful decisions.

## Recognize distinct contributions to a shared result

Two players may both help the ferry depart while pursuing different useful tasks. If the shared result is recorded but neither person's contribution is visible, they may not understand how they helped. A team result doesn't require individual ranking. Show the actions and effects that matter to the role. Use [[Game Design/Playtesting Iteration and Evidence/Testing Player Agency\|Testing Player Agency]] to investigate whether players understand their own and others' influence. The Harbor Relay example is single-player, so a shared version would need explicit rules for simultaneous spending and ownership.
