---
{"dg-publish":true,"permalink":"/game-design/narrative-and-quest-design/quest-states-and-dependencies/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working reference for explicit quest states and dependencies.

A player repairs a generator before accepting the repair quest. When they speak to the quest giver, the game tells them to repair it again. The dialogue isn't necessarily wrong. The quest logic may be reading a task flag instead of the generator's actual state. When several players share a quest, [[Game Design/Multiplayer Design/Shared Objectives and Resources\|shared objectives]] and [[Game Design/Multiplayer Design/Multiplayer Progression\|multiplayer progression]] help define who receives credit. [[Game Design/Puzzle Design/Puzzle Failure Recovery and Reset\|Puzzle recovery]] addresses similar persistence problems when an object or interaction is reset. [[Game Design/Procedural Content Design/Procedural Mission Design\|Procedural mission design]] examines how generated objectives can depend on the actual state of world entities.

A quest state describes where the quest is in its progression. World facts describe things that may be relevant to that progression. Keep them separate when they can change independently.

[[Game Design/AI and NPC Behavior Design/AI and World System Integration\|AI and world integration]] covers required NPC availability and environmental state changes that might affect quest dependencies.

## Model the states

The original [[Game Design/Narrative and Quest Design/Quest Design Practice Exercise\|Last Transmission]] exercise uses this small state machine.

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

This is the quest status graph from [[Game Design/Narrative and Quest Design/Quest Design Practice Exercise\|Last Transmission]]. Evidence and consultation flags can change while the quest stays Active. The state table above remains authoritative.

```mermaid
stateDiagram-v2
    direction TB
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

### Distinguish a world result from credit for an objective

Consider a fictional region with a relay that can be restored by the player or an allied worker. A quest asks the player to make the crossing available. The world has a persistent Restored fact, while the quest tracks its own progression and any personal contribution required by its design.

If the intended goal is simply to make the crossing available, a restored relay satisfies that goal regardless of who performed the work. If the quest specifically teaches the player how to repair a relay, restoration by the ally may not satisfy its learning requirement.

| World result | Player performed repair | Access goal | Repair training goal |
|---|---|---|---|
| Not restored | No | Incomplete | Incomplete |
| Restored | No | Complete | Incomplete |
| Restored | Yes | Complete | Complete |

The table describes the conditions, not an automatic decision about rewards. A reward for completing the access objective and a reward for personally performing the repair can have different eligibility rules.

Now consider a duplicate restoration notification after the quest has already resolved. It should not grant another one-time completion reward. A late notification from an obsolete quest instance must not resolve a different instance that happens to reference the same object.

Test the world state before acceptance, the two legitimate restoration sources, repeat notifications and a save restored after completion. The quest can recognize a shared world fact without claiming every action that contributed to it. Establish the distinction explicitly with the quest, world and progression owners.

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

## Separate durable facts from temporary interaction state

A player highlights a radio recipient, then opens a confirmation prompt. Has the choice been made? If the game treats highlighting a recipient as completion, simply inspecting an option could consume the last cell.

Track selection separately from commitment. For [[Game Design/Narrative and Quest Design/Quest Design Practice Exercise#Variant: confirm before spending the cell\|Last Transmission]], a pending recipient could exist while the quest is Active. Cancelling the prompt clears it with no effect. Confirming validates the current cell and selected recipient before applying the normal transmission rule. A save and reload may restore the prompt or return to a neutral radio interaction, according to the documented save policy.

| Data | Example owner |
|---|---|
| Quest progression | Quest state |
| Available power cell | Inventory or resource state |
| Selected recipient before confirmation | Temporary interaction state |
| Committed recipient | Durable quest outcome |
| Journal text | Derived presentation |

> [!WARNING] A displayed objective isn't a completed objective
> Don't use the journal, dialogue playback or a map marker as the authoritative record of success. They should reflect the accepted gameplay result.

If the resource disappears while a confirmation is open, recheck the condition before committing. An invalid confirmation shouldn't produce a resolved quest or consume another item. Define whether the prompt remains open, returns to selection or closes.

Use [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles\|state ownership]] and [[Game Design/Technical Game Design/Game State Across Saves and Sessions\|save and restore]] to decide which values survive a reload. Try the confirmation extension in [[Game Design/Narrative and Quest Design/Quest Design Practice Exercise#Variant: confirm before spending the cell\|Last Transmission's confirmation exercise]].

## Keep objective progress tied to the world result

In [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise#Production variant: take Signal Crossing into a playable build\|the Signal Crossing production variant]], the objective is to restore the relay and reach the exit. The narrative layer must not advance the objective simply because a player started the restoration animation. They might cancel and leave the relay unrestored.

| Gameplay state | Example objective |
|---|---|
| Ready, charge below two | Recharge at Workshop |
| Ready, enough charge | Restore the relay |
| Restoring | Restore the relay, progress shown |
| Restored | Reach Exit |
| Exit reached | Objective complete |

These text strings are examples. Narrative and UX can refine their wording while keeping the meaning attached to the agreed world state. If a player recharges before reading an objective or returns after loading a completed relay, the current objective should already match the state. A transition should not be required to replay just to update a label.

Check whether directing players to Workshop serves the intended navigation experience. If this is an exploration challenge, the UI may instead communicate the missing charge and leave the route decision open. Design and narrative decide how much information the player should have. Engineering connects the state to the objective system. See [[Game Design/Narrative and Quest Design/Narrative Implementation and Production#Give narrative authors a stable condition\|the authoring example]] and [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces#Agree on the committed result\|the event contract]].

## Test optional commitments before a mandatory exit

A quest can allow the player to depart before completing optional work. Specify what departure locks and what completed work persists. In [[Game Design/Narrative and Quest Design/Consequences Without Branching\|Harbor Relay]], the radio must be restored before departure. Optional tasks consume a limited budget and are performed once. Test attempting departure too early, spending more than remains, repeating a completed action and departing with unused work tokens. Each has a defined result separate from the scene presentation.

## Interactive exercise: break the prerequisite chain

The following miniature quest has four objectives: Key, Power, Salvage and Exit. All listed prerequisites must be completed. Select objectives in an eligible order. Changing a prerequisite restarts the exercise.

```play-lab
quest-dependencies
```

Enable both Key requires power and Power requires key. Neither can be completed from the starting state, so Exit is unreachable. Disable either condition and compare the available starting objectives. Requiring salvage for Exit makes a previously optional objective mandatory.

The reachability model assumes permanent completion facts, no resource costs, no mutually exclusive actions and no failure transitions. Exit ends the playable exercise. The dependency analysis checks which facts could be established from the current state without modeling that terminal restriction, so it is not a complete quest solver. Use a full state model when choices consume resources or prevent later actions.

## Further reading

- Ernest Adams and Joris Dormans, [*Game Mechanics: Advanced Game Design*](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273) (2012).
- inkle, [*Writing with Ink*](https://github.com/inkle/ink/blob/master/Documentation/WritingWithInk.md), documentation on variables and conditional flow.

[[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability\|Graph reachability]] can expose blocked prerequisites. [[Game Design/Technical Game Design/Game State Across Saves and Sessions\|Save and restore contracts]] help preserve quest changes consistently.

## Test facts that arrive before the quest starts

A player finds a missing courier before accepting the search quest. The world fact "courier rescued" is already true, but the objective has never been activated.

| Order of actions | Expected result under retrospective credit |
|---|---|
| Accept, rescue, report | Rescue objective completes; reporting becomes available |
| Rescue, accept, report | Acceptance recognizes the rescue; reporting becomes available |
| Rescue, save, load, accept | Same result as the second sequence |
| Rescue, accept, abandon, accept | Rescue remains credited; reward is still unclaimed |

Retrospective credit is a design choice. A quest requiring the player to escort the courier personally might legitimately require a different fact from simply finding the courier alive. Define the distinction in the objective contract.

In the dependency exercise, enable both Key requires power and Power requires key. Predict which objectives are reachable before attempting any action. Remove one dependency and repeat. This exposes a prerequisite cycle, but it doesn't test facts established before acceptance: that requires a separate activation fixture.

See [[Game Design/Technical Game Design/Game State Across Saves and Sessions|save behavior]] and [[Game Design/Narrative and Quest Design/Objective Design and Communication|objective communication]].

## Check whether satisfying one prerequisite invalidates another

A quest requires the player to obtain two access credentials before entering a restricted area. The first credential costs one authorization token. The second costs two. The player begins with two tokens, and no further tokens can be earned during the quest. Neither credential can be exchanged or surrendered for a refund.

| Acquired credential | Remaining tokens | Other credential affordable? |
|---|---:|---|
| Neither | 2 | Either individually |
| First | 1 | No |
| Second | 0 | No |

Both credentials appear reachable when examined separately from the initial state. A dependency graph that treats each prerequisite as a permanent fact obtainable without cost might therefore approve the quest. But no legal sequence can establish both facts together.

Include the remaining token balance in the state model. From the initial state there are only three reachable configurations before the attempted entry: neither credential, the first credential, or the second credential. The goal is unreachable.

Try increasing the starting budget to three. Both acquisition orders now reach the same state containing both credentials and zero tokens. The original prerequisite structure has not changed; the resource constraint has.

This distinction matters when several quests draw from the same inventory, reserve an exclusive NPC or consume an opportunity. Reachability of individual requirements is not proof that their conjunction is reachable. Validate combinations under the actual commitment and resource rules.

See [[Game Design/Puzzle Design/Puzzle Rules Constraints and Solution Spaces|solution spaces]] and [[Game Design/Procedural Content Design/Procedural Mission Design|procedural mission design]] for related validation of mutually constrained actions.
