---
{"dg-publish":true,"permalink":"/game-design/technical-game-design/gameplay-state-ownership-and-lifecycles/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Track the owner, lifetime and reset behavior of gameplay facts.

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

## Separate the action from the object that presents it

A player begins operating a powered lock. The animation may be attached to the player, while the lock itself owns whether the door is unlocked. The tool charge belongs to its inventory or ability resource owner.

If the player model is replaced during an animation, that must not accidentally refund the charge or create a second unlock. Decide whether the interaction continues or cancels when the initiating character is unavailable.

```mermaid
flowchart TD
    A["Player requests interaction"] --> B["Lock resolves action"]
    B --> C["Resource owner commits cost"]
    C --> D["Lock updates operation state"]
    D --> E["Presentation observes result"]
```

This is a simplified successful request path. A real transaction also needs a policy for the case where the cost cannot be committed, or execution fails after spending it.

Write a lifetime for every fact. Which values reset at respawn, which remain with the world and which exist only during an interaction? See [[Game Design/Technical Game Design/Game State Across Saves and Sessions\|Game State Across Saves and Sessions]] and [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|Feature Contracts and Gameplay Interfaces]].

## Distinguish a requested state from a committed state

A player requests sprint. The sprint button is held, but the character might be crouched, out of stamina or blocked by an animation transition. The requested action and the actual locomotion mode are separate facts.

| Fact | Example owner |
|---|---|
| Sprint input held | Input interpreter |
| Sprint eligibility | Movement or ability rules |
| Actual movement mode | Locomotion system |
| Stamina remaining | Resource owner |
| Sprint visual cue | Presentation derived from actual mode |

If the UI assumes the character is sprinting whenever the button is held, it can display a false result. If animation writes the locomotion mode whenever the sprint animation starts, it can bypass the rules that rejected the request.

Decide when each fact resets. Releasing the button clears the input request. Taking away the current character may clear the requested action under the game's possession policy. Stamina might survive a movement mode change, but reset at a checkpoint.

Test stopping, cancellation, character replacement and resuming from a save where supported. Use [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|the 3Cs]] and [[Game Design/Technical Game Design/Game State Across Saves and Sessions\|state restoration]] to define the handoff. A state machine can represent the transitions, but it doesn't decide who owns each fact.

For the study path, see [[Game Design/Technical Game Design/Technical Game Design\|Technical Game Design]].

One owner changes the authoritative fact. Other systems can request changes and consume results without independently rewriting the same state.

```mermaid
flowchart TD
    Q["Input or world request"] --> O["State owner"]
    O --> S["Committed gameplay state"]
    S --> F["Feedback, persistence, observers"]
```

## Keep a single source for the gameplay fact

In [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise#Production variant: take Signal Crossing into a playable build\|the Signal Crossing production variant]], the relay model, objective text, UI and gate all need to know whether restoration is complete. Giving each one a separate independently editable restored flag creates a risk that the player can see a completed objective while the gate remains closed.

The gameplay state owner should expose the committed fact. Other components may keep presentation state for animation or transitions, but they should read or respond to the approved fact when they need to know whether the relay is restored.

| Consumer | What it needs |
|---|---|
| Gate | Whether movement through Exit is allowed |
| Objective | Whether restoration is still required |
| HUD | Current charge and relay state |
| Audio | The committed event, not repeated state refreshes |

When loading a settled saved state, rebuild the presentation from the restored gameplay state. Do not trigger a second gameplay reward just because the presentation is being reconstructed. The design requirement is consistent behavior. Engineering determines how to persist the relevant state and protect its ownership.

See [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces#Agree on the committed result\|the event contract]] and [[Game Design/World Design and Environmental Systems/Environmental State and Persistence#Build the world from the saved gameplay fact\|the world persistence example]].

## Decide whether a fact belongs to an instance or a definition

A level contains two doors created from the same reusable door definition. Both require a red key and have a two-second opening duration. The player opens Door A while Door B stays closed.

The definition supplies the default requirements and timing. Each placed door owns or is associated with its own current gameplay state. Changing Door A's state must not change Door B merely because both reference the same definition.

| Fact | Appropriate scope in this example |
|---|---|
| Default opening duration | Shared definition |
| Current opening progress | Door instance |
| Red key ownership | Player inventory |
| Whether the door should remain open after loading | Persistent record associated with the placed door |
| Position of the decorative indicator | Presentation derived from the instance |

If the designer wants a level-wide security override, model that as an explicit shared fact. Both doors can evaluate it while preserving their individual opening states. Don't silently turn every door's local state into a global variable.

```mermaid
flowchart TD
    D["Shared door definition"] --> A["Door A instance"]
    D --> B["Door B instance"]
    A --> OA["Open"]
    B --> OB["Closed"]
```

Test two instances with identical definitions and different states. Save and restore them, then change only one. Verify that the shared definition hasn't been mutated. This fixture also reveals bugs that are invisible when testing one object in an empty room.

Use [[Game Design/Design Tooling and Data-Driven Design/Data-Driven Gameplay Definitions|Data-Driven Gameplay Definitions]] for the authoring distinction and [[Game Design/Technical Game Design/Game State Across Saves and Sessions|save behavior]] for stable instance identity.

## Test whether an expired owner can still change state

A character begins an interaction with a terminal, then leaves the level before its delayed completion arrives. A new terminal instance may have the same definition but is not necessarily the owner of the old interaction.

| Event | Expected under cancellation-on-unload |
|---|---|
| Begin interaction on instance A | Pending operation belongs to A |
| Unload A | Operation becomes canceled |
| Spawn instance B | B has no pending operation |
| Old completion arrives | No state change on B |

If the feature intentionally survives streaming or level travel, put the durable operation under an owner that survives the transition. The presentation instance can reconnect to its result. Do not let a delayed callback silently decide which lifetime the interaction has.

Test instance replacement, repeated completion and restoration separately. A correct final visual state does not prove that the old operation failed safely; inspect resource transfers and objective credit too.

See [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering|event ordering]] and [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces|feature contracts]].

## Make temporary overrides explicit

A designer adds a security alarm that temporarily disables otherwise unlocked doors. When the alarm ends, a door that was locked before the alarm should not become unlocked simply because every door received an enable message.

Model underlying access and the temporary restriction independently. Assume the alarm denies access regardless of the underlying lock.

| Underlying unlocked | Alarm active | Access allowed |
|---|---|---|
| No | No | No |
| No | Yes | No |
| Yes | No | Yes |
| Yes | Yes | No |

Test a lock change during the alarm. If a player legitimately unlocks a door while access is suppressed, the new underlying fact remains when suppression ends. If the design forbids unlocking during an alarm, define that as a separate eligibility rule.

Do not save an effective access value as though it were the underlying lock. Decide independently whether the alarm persists across a load. See [[Game Design/Technical Game Design/Game State Across Saves and Sessions|persistent state]].
