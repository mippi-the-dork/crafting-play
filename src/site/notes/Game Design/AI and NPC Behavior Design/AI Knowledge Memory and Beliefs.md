---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/ai-knowledge-memory-and-beliefs/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on separating world facts from what an agent knows.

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

### Distinguish expiration from contradiction

At time zero a guard receives a confirmed observation of a player at the mill. In this independent fixture, that observation remains usable for four seconds, excluding the exact expiration time. At time two the guard receives a sound report from the ridge. The sound is not confirmed sight and remains usable for two seconds.

At time three both records are usable, but they support different conclusions. At time four both expire. Expiration means the records no longer qualify for the current decision, not that the guard has observed the player leaving either place.

Now add a confirmed observation at the ridge at time three. That newer sighting can replace the earlier confirmed location according to the declared observation policy. The earlier sound does not need to be promoted to confirmed evidence merely because a later sighting occurs at the same location.

| Record | Observation time | Expires |
|---|---:|---:|
| Mill sighting | 0 s | 4 s |
| Ridge sound | 2 s | 4 s |
| New ridge sighting | 3 s | 7 s |

Keep observation time, source, confidence and expiration policy distinct. A delayed message should not receive a new lifetime simply because it arrived late unless that is an intentional communication rule. Test exact expiration boundaries and delayed reports without relying on the player's actual hidden location.

## Define update and forgetting

A guard may retain a last-known location for a search. If it finds no evidence after a defined interval, it can return to a less alert state. A more recent reliable observation might replace the old one. An unrelated sound should not automatically become a confirmed player position.

Decide who can share information and what the shared report means. Instant perfect squad knowledge can make stealth feel unfair if the game communicates individual sensing. A deliberate shared alarm may be a useful exception if players understand it.

Use [[Game Design/AI and NPC Behavior Design/AI Perception and Awareness\|perception]] for observations and [[Game Design/AI and NPC Behavior Design/Group AI and Coordination\|group coordination]] for communication. In [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Practice Exercise\|Gatehouse Watch]], the agent pursues last-seen information without reading a hidden current player location.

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

## Distinguish new information from newly received information

A guard sees the player at the east gate at time 10. A teammate's report arrives at time 12, describing a sighting at the west gate from time 8. The report arrived later but describes an older observation.

| Record | Observed time | Received time |
|---|---:|---:|
| Own sighting, east gate | 10 | 10 |
| Teammate report, west gate | 8 | 12 |

If your policy keeps the most recent confirmed observation, the guard should retain the east gate as its last-known location. Depending on the design, the older report might still inform a search, but it shouldn't silently replace fresher evidence.

Some records don't compete directly. A sound at the west gate could be worth investigating even though it isn't a confirmed sighting. Keep the last-known position separate from the current investigation destination. That lets the guard change tasks without pretending it forgot where it last saw the player.

## Share beliefs under a declared rule

A squad alert can communicate that a threat was detected without including the exact location. A more detailed report could include a location and observation time. Decide which agents are allowed to receive it, whether there's a delay and whether it expires.

If a scout falsely identifies a noise as the player, don't automatically convert the report into perfect knowledge for every other guard. Use [[Game Design/AI and NPC Behavior Design/Group AI and Coordination\|Group AI and Coordination]] to define what gets shared and [[Game Design/AI and NPC Behavior Design/AI Playtesting and Verification\|AI Playtesting and Verification]] to test stale information and lost contact.

A debug view should show why the NPC believes something, not just the position it is moving toward.

## Specify what a negative observation can disprove

A guard hears a noise behind a crate and investigates. On reaching the crate, it sees nothing. That observation may disprove the belief that a visible intruder is standing in the inspected area, but it does not prove there is no intruder anywhere nearby.

```mermaid
flowchart TD
    A["Hear noise"] --> B["Possible source area"]
    B --> C["Inspect visible space"]
    C --> D{"Intruder seen?"}
    D -->|Yes| E["Confirmed sighting"]
    D -->|No| F["Reduce belief in inspected area"]
    F --> G["Evaluate remaining search"]
```

Define the coverage of the inspection. If a door blocks sight into the next room, searching the current room shouldn't clear a belief about that room. Conversely, a guard that never reduces confidence after negative observations can repeatedly investigate an empty area.

Test a noise behind an occluder, a noise in an open area and a player moving away before arrival. Record the original observation, inspected region and remaining belief separately. This helps distinguish perception errors from search policy errors.

See [[Game Design/AI and NPC Behavior Design/AI Perception and Awareness|perception]] and [[Game Design/AI and NPC Behavior Design/Stealth Detection and Search|search behavior]].


## Give delayed reports a validity policy as well as a priority

A fictional station worker receives reports of faults at maintenance stations. Each confirmed report is valid for four beats starting at its observation beat; the expiration beat itself is excluded. The worker retains the newest valid confirmed observation for a given fault identity. Delivery order does not change observation time.

| Report | Observed | Received | Expires | Result on arrival |
|---|---:|---:|---:|---|
| A, confirmed at east station | 2 | 2 | 6 | Accepted |
| A, confirmed at west station | 1 | 3 | 5 | Older than retained observation |
| A, confirmed at north station | 4 | 7 | 8 | Accepted; one beat of validity remains |
| A, confirmed at south station | 5 | 9 | 9 | Expired on arrival |

The third report is newer than the first but has almost exhausted its useful lifetime before delivery. The fourth never becomes eligible. Receipt is a communication event, not a new observation.

A report about a different fault should not overwrite this record merely because it is newer. Establish which identity the memory is about and whether the report is allowed to replace, supplement or invalidate that record. A confirmed repair may explicitly invalidate a fault report; expiration alone does not prove that the fault was repaired.

Test the memory before and after each arrival and at each expiration boundary. Use [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering|event ordering]] and [[Game Design/AI and NPC Behavior Design/AI and World System Integration|world integration]] to specify how observations and authoritative changes remain distinct.
