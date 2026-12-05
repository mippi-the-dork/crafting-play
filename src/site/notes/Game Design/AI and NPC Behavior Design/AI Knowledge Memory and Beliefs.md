---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/ai-knowledge-memory-and-beliefs/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on separating world facts from what an agent knows.

The engine knows the player's location. That doesn't mean a guard should. If the guard walks to the player's new hiding place after losing sight, the problem may be the information it receives rather than its pathfinding.

## Separate kinds of information

| Fact | Example |
|---|---|
| World truth | Player is in the storage room. |
| Observation | Guard last saw player near the gate. |
| Report | Another guard reported a sound in the square. |
| Belief | Guard suspects the player is near the gate. |
| Unknown | Current location after losing contact. |

Store relevant context with a fact, such as its source, observed position, age and confidence. A memory doesn't need to be a full history. Choose the information that affects decisions.

## Define update and forgetting

A guard may retain a last-known location for a search. If it finds no evidence after a defined interval, it can return to a less alert state. A more recent reliable observation might replace the old one. An unrelated sound should not automatically become a confirmed player position.

Decide who can share information and what the shared report means. Instant perfect squad knowledge can make stealth feel unfair if the game communicates individual sensing. A deliberate shared alarm may be a useful exception if players understand it.

Use [[Game Design/AI and NPC Behavior Design/AI Perception and Awareness\|perception]] for observations and [[Game Design/AI and NPC Behavior Design/Group AI and Coordination\|group coordination]] for communication. In [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Practicum\|Gatehouse Watch]], the agent pursues last-seen information without reading a hidden current player location.

## Give each observation a source and a lifetime

At simulation time 4 seconds, a guard sees the player at the gate. At time 6, sight is lost. At time 8, the guard hears a noise at the fountain. The noise doesn't prove the player is there.

| Time | Information | Interpretation |
|---:|---|---|
| 4 s | Seen player at gate | Confirmed observation at that moment. |
| 6 s | Lost contact | Current player location unknown. |
| 8 s | Heard noise at fountain | New candidate for investigation. |

If the guard stores only one vector called TargetPosition, both sight and sound may overwrite it. The decision system then has no way to distinguish a confirmed sighting from an unverified sound.

A small observation record can hold location, source type, subject if known, time observed and time received. Expire or reduce its influence under a stated rule. Decide whether sound can replace the current search destination without deleting the last confirmed sighting.

Test delayed reports. A report received at time 9 about a sighting at time 3 shouldn't automatically replace a direct sighting at time 4 simply because it arrived later. A later arrival isn't necessarily newer evidence. See [[Game Design/AI and NPC Behavior Design/Group AI and Coordination\|Group AI and Coordination]] and [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering\|Events Messages and Gameplay Ordering]].

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].
