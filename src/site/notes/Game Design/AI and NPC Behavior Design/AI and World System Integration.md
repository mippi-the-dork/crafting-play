---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/ai-and-world-system-integration/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on coordinating agent decisions with shared environmental state, quests and access.

A pump drains a tunnel. The player can use it, but every NPC still takes the high road. Or worse, an NPC uses the tunnel while it is flooded.

The world condition is shared information. The agent's knowledge of it and its ability to act on it may not be.

## Track world facts and agent-specific rules

| World change | Agent consequence to define |
|---|---|
| Gate opens | Navigation permits eligible agents, discovery or report may update their knowledge. |
| Workstation breaks | Reservations and interactions cancel or fail safely. |
| Alarm activates | Relevant agents receive a defined alert event. |
| Region unloads | Simulation detail changes, authoritative state persists. |
| Quest advances | Agent role or required availability may change. |

Avoid giving every agent perfect knowledge of every world change. An agent may discover the blocked route when attempting it. Some shared navigation constraints need to update immediately to prevent invalid movement even if the NPC hasn't learned the cause.

### Treat a world change as a dependency, not a message every agent must obey

Imagine a settlement alarm that closes the market, opens a shelter and temporarily suspends routine trade. Three NPCs receive notification of the alarm: a shopkeeper, a visitor and a guard. Each has a different responsibility. The shopkeeper stops accepting new transactions, the visitor seeks shelter, and the guard continues its assigned duty.

The world state establishes which services and routes are legal. Individual roles determine how each agent responds. If an NPC misses a notification because it was unloaded, it must still respect the actual market state when it becomes active again.

| World condition | Required behavior |
|---|---|
| Alarm begins during trade | Follow declared transaction completion policy |
| Shelter reaches capacity | Choose a legal alternative or waiting activity |
| Agent activates during alarm | Reconcile with current world state |
| Alarm ends | Resume eligible routine, without replaying old events |

Decide which world changes persist and which are transient requests. An instruction to play an alert gesture may be obsolete after activation, while a closed market must remain closed. A notification is not a substitute for the authoritative condition.

Build a fixture that advances the alarm state while agents are active and inactive. Check that the results agree about available services, occupancy and mandatory objectives even if the visible movement histories differ. This is a shared design contract with the world and quest systems, not just an NPC behavior task.

## Handle authored moments

A story scene may require a character to reach a destination or be available for dialogue. Define how it interacts with ongoing behavior. Interruptions may be allowed, deferred or resolved through a fallback. Don't let a quest advance to a state that requires an NPC who has already been permanently removed unless recovery is designed.

Use [[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|environmental persistence]], [[Game Design/World Design and Environmental Systems/World Streaming and Simulation Boundaries\|simulation boundaries]], [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|quest states]] and [[Game Design/AI and NPC Behavior Design/AI Knowledge Memory and Beliefs\|agent knowledge]]. The [[Game Design/World Design and Environmental Systems/World Design Practice Exercise|Tidebreak Basin]] and [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Practice Exercise|Gatehouse Watch]] exercises model route availability and limited agent knowledge separately so their results can be inspected before combining them in a build.

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].

## Keep world truth separate from what the NPC believes

A guard plans to pass through a gate. While it approaches, a quest closes the gate and locks it. The guard may not yet know why the gate closed, but navigation and interaction checks must respect the actual restriction.

| System | Responsibility |
|---|---|
| Gate state | Authoritative open, closed and locked facts |
| Navigation | Apply current traversal constraints |
| Perception | Report what the guard can observe |
| Decision | Choose how to respond to the available facts |
| Quest | Advance only when its declared requirements are met |

If the quest directly changes the guard's destination while its normal behavior continues to issue movement requests, both systems may compete for control. Use an explicit ownership contract for authored sequences. Specify whether normal behavior is suspended, allowed to react or resumes after the sequence ends.

## Make interrupted authored moments recoverable

Suppose a quest needs a merchant at a meeting point. The merchant is currently using a workstation. The story event may need to cancel that reservation, travel to the meeting location and report arrival. If the route becomes invalid, the quest needs an agreed fallback rather than waiting forever.

A cinematic can use a special movement rule, but that rule should not accidentally grant ordinary NPCs access to a locked region. Test the state before and after the authored moment, including interrupted interactions and save/load.

Use [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|Quest States and Dependencies]] and [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|Feature Contracts and Gameplay Interfaces]] to define the boundaries.

## Coordinate a lure with the environment

Return to [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Worked example: Marsh Warden\|Marsh Warden]]. A reed grazer follows a sound lure, while a screen blocks view. The designer wants players to create a safe crossing by predicting creature behavior. This does not mean the creature should walk through a screen or become stuck when the lure is on the other side.

Before changing the AI behavior, identify what the environment provides and what the agent is supposed to do when it cannot reach the source.

| Owner | Design or implementation question |
|---|---|
| AI design | How does the grazer react to a sound it cannot reach? |
| Level design | What routes are available around obstacles? |
| Engineering | Can the agent query reachability and recover from a blocked route? |
| Animation and audio | How does the player recognize investigation or failure? |
| QA | Can known blocked and unblocked situations be reproduced? |

For one prototype rule, let the creature investigate the sound and stop at a reachable point if the destination is blocked. Do not assume this is the existing Marsh Warden rule. It is a separate proposal to test. Decide what the creature should do next, how a player reads its response and whether the gate is actually safe.

Run the same lure placement in two layouts. If the creature fails only in one, check navigation and placement constraints before making the lure stronger. See [[Game Design/AI and NPC Behavior Design/AI Playtesting and Verification#Test one creature behavior in two layouts\|the AI test]] and [[Game Design/World Design and Environmental Systems/World Design Documentation and Production#Specify shared spatial assumptions\|the world handoff example]].


## Reconcile persistent conditions without replaying completed effects

A fictional market has an open or closed state and a one-time compensation grant for each accepted closure operation. The market closes under operation A while an attendant is inactive. It later reopens. The attendant becomes active after reopening.

| Event | Authoritative market state | Compensation grants |
|---|---|---:|
| Close operation A accepted | Closed | 1 |
| Duplicate notification for A | Closed | 1 |
| Market reopens | Open | 1 |
| Attendant activates | Open | 1 |
| Close operation B accepted | Closed | 2 |

The attendant should resume a routine compatible with the open market on activation. It should not replay the obsolete closure gesture or award another compensation grant merely because it has encountered a historical notification.

This fixture deliberately permits a new grant for a distinct accepted closure. If compensation is instead limited to once per day or quest, that is a different rule requiring its own identity and persistence policy. Reconciliation must read the authoritative current condition and preserve already committed results.

Test a duplicate operation, activation during closure, activation after reopening and restoration from a saved state. Record the market state, accepted operation identities and grant count separately from the attendant's animation or routine. See [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles|state ownership]] and [[Game Design/Narrative and Quest Design/Quest States and Dependencies|quest dependencies]].
