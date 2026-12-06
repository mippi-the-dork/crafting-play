---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/finite-state-machines-for-game-ai/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on designing states, transition conditions and priorities.

A guard patrols, investigates a sound, chases a visible threat and returns to its post. If the behaviors and transitions are limited, a finite-state machine (FSM) can make that contract easy to understand.

## Describe states and transitions

| Current | Condition | Next |
|---|---|---|
| Patrol | Valid sound | Investigate |
| Patrol or Investigate | Threat confirmed | Chase |
| Chase | Threat lost | Search |
| Search | Search expired | Return |
| Return | Post reached | Patrol |
| Any active state | Agent disabled | Disabled |

This table is incomplete until priorities, action cancellation and re-entry behavior are defined. If the sound and confirmed threat happen together, confirmed threat wins in this example. Disabled overrides every other condition.

A transition may trigger an action once when entering, update an action while active and clean up when leaving. Avoid firing an entry action every update.

Visualize the ordinary patrol path first. The disable event overrides all active states, as specified in the table above. Missing transitions still need explicit rules.

```mermaid
stateDiagram-v2
    [*] --> Patrol
    Patrol --> Investigate: Valid sound
    Patrol --> Chase: Threat confirmed
    Investigate --> Chase: Threat confirmed
    Chase --> Search: Threat lost
    Search --> Return: Search expired
    Return --> Patrol: Post reached
```

## Keep the state model manageable

If stance, awareness, weapon availability and movement mode are independent, representing every combination as one state can produce a large transition graph. Separate concerns when appropriate, but define conflicting permissions.

A hierarchical state machine can group related states under a parent and share transitions. This can reduce repeated authoring without eliminating the need to think through interruptions.

Test the transition table, not just the main sequence. Try disabled during a move, sound during search, repeated entry into the same state and returning to a post that no longer exists. The [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Practice Exercise\|Gatehouse Watch]] uses a small finite decision model. See [[Game Design/Camera Movement and Traversal Design/Locomotion States and Transitions\|locomotion states]] for related movement rules.

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].

## Decide what happens on state entry and exit

An NPC enters Reloading with six rounds of spare ammunition. If entering Reloading instantly gives it six rounds in the magazine, interrupting the animation may still leave it fully loaded. If reloading starts every simulation update, the animation may never finish.

Define the commit point and the cleanup separately.

| Operation | Example rule |
|---|---|
| Enter | Begin reload animation once |
| While active | Wait for completion or an allowed interruption |
| Commit | Transfer ammunition once at the defined point |
| Exit before commit | Cancel reload, preserve ammunition |
| Exit after commit | Preserve transferred ammunition |

A stun arriving in the same update as reload completion requires an ordering policy. Choose whether the interrupt wins or completion wins, then test that the implementation matches it.

## Use hierarchy to avoid duplicating emergency transitions

Suppose Patrol, Investigate and Combat each need an immediate transition to Disabled. A hierarchical model could group those states under Active and define the disable transition on that parent. This reduces repeated authoring. It doesn't mean every implementation resolves parent and child transitions in the same order.

```mermaid
flowchart TD
    A["Active"] --> B["Patrol"]
    A --> C["Investigate"]
    A --> D["Combat"]
    A -->|Disable from any child| E["Disabled"]
```

This diagram shows state membership and the shared transition, not automatic progression through the child states.

Epic's *Overview of StateTree in Unreal Engine* describes one practical implementation of hierarchical selection and transitions. Study its actual selection and task semantics before treating a StateTree graph like a traditional flat FSM or a behavior tree.

Use [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles\|Gameplay State Ownership and Lifecycles]] and [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering\|Events Messages and Gameplay Ordering]] to define entry, exit and competing events.
