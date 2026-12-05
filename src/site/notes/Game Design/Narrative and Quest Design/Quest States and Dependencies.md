---
{"dg-publish":true,"permalink":"/game-design/narrative-and-quest-design/quest-states-and-dependencies/","dg-note-properties":{}}
---

> **Status: Under Review.** Working reference for explicit quest states and dependencies.

A player repairs a generator before accepting the repair quest. When they speak to the quest giver, the game tells them to repair it again. The dialogue isn't necessarily wrong. The quest logic may be reading a task flag instead of the generator's actual state. When several players share a quest, [[Game Design/Multiplayer Design/Shared Objectives and Resources\|shared objectives]] and [[Game Design/Multiplayer Design/Multiplayer Progression\|multiplayer progression]] help define who receives credit. [[Game Design/Puzzle Design/Puzzle Failure Recovery and Reset\|Puzzle recovery]] addresses similar persistence problems when an object or interaction is reset. [[Game Design/Procedural Content Design/Procedural Mission Design\|Procedural mission design]] examines how generated objectives can depend on the actual state of world entities.

A quest state describes where the quest is in its progression. World facts describe things that may be relevant to that progression. Keep them separate when they can change independently.

[[Game Design/AI and NPC Behavior Design/AI and World System Integration\|AI and world integration]] covers required NPC availability and environmental state changes that might affect quest dependencies.

## Model the states

The original [[Game Design/Narrative and Quest Design/Quest Design Practicum\|Last Transmission]] exercise uses this small state machine.

```text
Offered -> Active -> Resolved
              |
              +----> Abandoned
```

| Transition | Condition | Result |
|---|---|---|
| Accept | Offered | Active |
| Decline | Offered | Remains Offered |
| Inspect evidence | Active, evidence not inspected | Active, evidence flag set |
| Consult engineer | Active, not consulted | Active, consultation flag set |
| Transmit | Active, cell available, valid recipient | Resolved, cell consumed, recipient stored |
| Abandon | Active | Abandoned, cell unchanged |

Resolved and Abandoned are terminal in this example. A quest can support restart or repeatability, but those require their own rules.

Separate the state from evidence flags. Two independent flags can produce four evidence combinations without needing four different versions of the Active state. If an optional flag doesn't affect anything, consider whether it's useful to track.

This is the quest status graph from Last Transmission. Evidence and consultation flags can change while the quest stays Active. The state table above remains authoritative.

```mermaid
stateDiagram-v2
    [*] --> Offered
    Offered --> Offered: Decline
    Offered --> Active: Accept
    Active --> Resolved: Resolve
    Active --> Abandoned: Abandon
```

## Define conditions and effects

A dependency is a condition that another action or event relies on. If the transmitter requires a cell, the transmission cannot succeed without one. If dialogue is meant to respond to prior evidence, it needs access to the relevant fact. The same state discipline applies to [[Game Design/Advanced Systems and Economy Design/Economy Exploits and Resilience\|economy transactions]] with resource and ownership conditions.

Check all conditions before applying the effects of an action. The transmission should consume one cell, store the recipient and resolve the quest as one accepted operation. If multiple requests arrive, only one should succeed.

That guarantee is a design requirement. How an engineer implements it, especially across networked clients or save/load boundaries, belongs to the relevant technical owner. See [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|mechanic specifications]].

## Test order and recovery

| Case | What to verify |
|---|---|
| Evidence discovered early | Define whether the quest can recognize existing knowledge. |
| Objective completed out of order | Is it valid, rejected or compensated for? |
| Duplicate event | No duplicate rewards or contradictory state. |
| Save and reload | State and relevant facts restored together. |
| Optional action skipped | Required progression still works. |
| Abandonment | Objective communication and world responses reflect the terminal state. |

A state graph is not a substitute for testing the combinations. If two independent flags and three possible recipients exist, the potential combinations grow even if the graph looks small.

## Exercise

Draw the quest state graph and a separate list of persistent facts. Trace every permitted transition from the initial state. Then attempt every transition in a state where it should be unavailable. Use [[Game Design/Level and Encounter Design/Critical Paths and Optional Exploration\|critical path analysis]] for dependencies involving access to a space.

## Further reading

- Ernest Adams and Joris Dormans, *Game Mechanics: Advanced Game Design* (2012).
- inkle, *Writing with Ink*, documentation on variables and conditional flow.

[[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability\|Graph reachability]] can expose blocked prerequisites. [[Game Design/Technical Game Design/Game State Across Saves and Sessions\|Save and restore contracts]] help preserve quest changes consistently.
