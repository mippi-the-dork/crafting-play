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

Test the transition table, not just the main sequence. Try disabled during a move, sound during search, repeated entry into the same state and returning to a post that no longer exists. The [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Practicum\|Gatehouse Watch]] uses a small finite decision model. See [[Game Design/Camera Movement and Traversal Design/Locomotion States and Transitions\|locomotion states]] for related movement rules.

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].
