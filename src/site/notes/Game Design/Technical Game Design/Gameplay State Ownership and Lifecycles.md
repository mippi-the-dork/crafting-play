---
{"dg-publish":true,"permalink":"/game-design/technical-game-design/gameplay-state-ownership-and-lifecycles/","dg-note-properties":{}}
---

> **Status: Under Review.** Track the owner, lifetime and reset behavior of gameplay facts.

A torch goes out when the player enters water. Who decides it's extinguished? The water volume, the torch visual effect, the inventory or the player character? If all four can edit the same fact, the answer becomes dependent on whichever script runs last.

State ownership means one system has the authority to change a particular fact under a defined set of rules. Other systems can request a change or observe the result. They don't need independent copies pretending to be the source of truth.

## Separate the lifetimes

| Fact | Likely scope |
|---|---|
| Weapon definition and maximum ammo | Authored content. |
| Ammo currently in the magazine | Runtime weapon instance. |
| Whether a gate is permanently unlocked | Saved world state. |
| Whether its opening sound is playing | Temporary presentation state. |
| Whether the player is holding interact | Input state, usually short lived. |

Define initialization, entry, update and exit behavior. What is restored on load? Which objects can disappear when a level unloads? Is a cooldown attached to the actor, to the player or to the ability? A timer owned by an actor that gets destroyed can't silently become the only record of a permanent unlock.

Write down what happens when the owner no longer exists. For example, a target reference may become invalid while a channeled ability is active. The ability should cancel, retarget or finish according to a stated rule, not crash or keep applying a stale effect.

[[Game Design/Core Mechanics and Systems Design/Mechanics Rules and Game State\|game state]] explains the design layer. [[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|environmental persistence]] and [[Game Design/Technical Game Design/Game State Across Saves and Sessions\|save boundaries]] extend the idea across loading and sessions.

For the study path, see [[Game Design/Technical Game Design/Technical Game Design\|Technical Game Design]].

One owner changes the authoritative fact. Other systems can request changes and consume results without independently rewriting the same state.

```mermaid
flowchart TD
    Q["Input or world request"] --> O["State owner"]
    O --> S["Committed gameplay state"]
    S --> F["Feedback"]
    S --> P["Persistence when required"]
    S --> A["Other gameplay observers"]
```

