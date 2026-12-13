---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/world-streaming-and-simulation-boundaries/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on designing around loaded regions, changing simulation detail and transitions.

A player leaves a village, walks across the map and returns. The village might not have been fully simulated while they were away. That isn't automatically a problem. The important question is whether the game's promises remain true.

Streaming is loading and unloading portions of content as needed. Simulation detail determines which behavior is processed and at what fidelity. These are related decisions, but they're not the same.

## Agree on what happens outside the active area

| System | Possible treatment while distant |
|---|---|
| Visual props | Unload and restore from authored state. |
| NPC routine | Advance a schedule or simulate selected events. |
| Quest actor | Retain authoritative progress and necessary identity. |
| Hazard | Derive condition from state and time. |
| Unique dropped item | Persist its identity and valid location. |

The technical owners choose implementation, memory budgets and update strategy. Design specifies the behaviors that must remain consistent. Don't assume unloaded means nonexistent.

### Define readiness in terms of permitted play

A fictional region has finished loading its terrain, but its current gate state, navigation connections and required recovery point have not yet been resolved. Showing the terrain does not mean the region is ready for normal interaction.

```mermaid
flowchart TD
    A[Request arrival] --> B[Resolve world facts]
    B --> C[Prepare required systems]
    C --> D{Arrival valid?}
    D -->|Yes| E[Enable normal play]
    D -->|No| F[Safe fallback]
```

The diagram describes dependencies, not an engine-specific loading implementation. Some preparation can happen in parallel. A safe fallback might retain the player at the origin, use an agreed temporary arrival area or present a recoverable transition, depending on the project's design.

List the minimum conditions required for a particular arrival. A region that supports a quiet view from a distant overlook may not need every NPC active. A region that permits immediate movement and interaction needs the corresponding collision, access and objective rules ready.

Test a transition while a persistent world change occurs. For example, a destination gate closes after arrival is requested but before control is restored. The final arrival position must still be legal, and the player should receive the current access condition rather than an outdated snapshot.

Coordinate with engineering on actual readiness signals and performance budgets. The designer specifies what the player can safely do and which consequences must be preserved. Avoid relying on a fixed loading delay as proof that all required systems are ready.

## Coordinate transition readiness

If the player can sprint, fast travel or fly into an area, check whether the arrival path can be prepared in time. Loading gates or presentation transitions may be necessary. Communicate blocked access and offer a valid recovery if arrival cannot complete.

Test rapid travel, turning back at boundaries, loading old saves and two regions changing simultaneously. Verify that NPCs, quests and environmental rules don't reset independently of their shared state. Use [[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|persistence]] and [[Game Design/AI and NPC Behavior Design/AI Simulation and Performance Budgets\|AI simulation budgets]].

## Preserve a world change outside the loaded area

The player repairs a bridge while the distant mill area is unloaded. The repair must still affect which route is available when the mill is loaded.

| Situation | Required result |
|---|---|
| Both endpoints loaded | Both directions update to the repaired state. |
| Only ridge loaded | Record repair and update loaded objects as needed. |
| Mill later loads | Reconstruct its route access from the recorded fact. |
| Save after repair, then load | Same available connection as before saving. |

Don't rely on a message sent to the mill's local bridge representation if that object might not exist at the time. Engineering may choose a shared state store, a durable event or another appropriate approach. The design contract is that the repair survives and the views of the route agree.

Fast travel makes the order especially visible. If the player arrives at an area before its collision, hazardous state or required interactions are ready, they can fall through geometry or interact with the wrong version of the world. Define a readiness condition for arriving in play instead of assuming that a visible environment is sufficient.

Test immediate return, rapid repeated crossings of a loading boundary, and loading directly into each endpoint. See [[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|Environmental State and Persistence]] and [[Game Design/Technical Game Design/Performance-Aware Gameplay Design\|Performance-Aware Gameplay Design]].

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].

[[Game Design/Technical Game Design/Performance-Aware Gameplay Design\|Performance-aware design]] helps define representative loads and acceptable degradation. [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles\|State lifecycles]] distinguishes unloaded objects from lost state.

## Specify a failed arrival before specifying the loading effect

Use the [[Game Design/World Design and Environmental Systems/World Design Practice Exercise#2. Define state changes\|Tidebreak Basin state rules]]. The bridge repair at the ridge establishes access between ridge and mill. A loading transition shouldn't undo that repair.

For this test, assume a fictional travel mechanism requests arrival at the mill while the mill is unloaded. The repair and location are separate facts. The player remains at the departure point until the arrival is committed.

| Event | Persistent facts | Player location |
| --- | --- | --- |
| Bridge repaired | Repaired | Ridge |
| Mill arrival requested | Repaired | Ridge |
| Loading reports geometry ready | Repaired | Ridge |
| Required access and collision confirmed | Repaired | Ridge |
| Arrival committed | Repaired | Mill |

If collision preparation fails, cancel the arrival and leave the player at the valid departure point. If the request is canceled, a later readiness callback must not commit that old arrival. Re-requesting travel creates a distinct request identity.

```mermaid
flowchart TD
A["Request arrival"] --> B["Wait at Ridge"]
    B --> C{"Valid and ready?"}
    C -->|Yes| D["Enter Mill"]
    C -->|Cancel or fail| E["Stay at Ridge"]
    E --> F["Ignore old callback"]
```

Waiting is represented by the player still being at the Ridge. The repaired bridge fact stays true on both paths.

This is a test of a possible transition contract, not an instruction to add a new travel action to the original exercise. In the exercise, travel still follows its declared connections and costs.

### Boundary review contract

```
World fact and authoritative owner:
Persistent identity:
Representation on each side of boundary:
Conditions for arrival readiness:
Commit point:
Cancel, failure and retry behavior:
Late or duplicate response:
Test after unload and reload:
```

Design owns the meaning of repair, access and successful travel. Engineering owns the mechanism for preserving state, collision readiness and asynchronous transitions. Agree together on observable evidence for the contract. Avoid prescribing a streaming radius or memory strategy solely from the gameplay graph.

See [[Game Design/World Design and Environmental Systems/World Design Playtesting and Validation\|world validation]] for tests that distinguish data validity, physical traversal and player interpretation.

## Test a world fact when neither presentation is loaded

A bridge is repaired in region A. Its access marker appears in region B. The player travels to region C, unloading both A and B, then returns directly to B.

The marker should reflect the repaired bridge if that fact is persistent and available to B. Requiring the bridge actor to load first creates an unintended dependency on the travel route.

Test A to B, A to C to B, and save/load in C before visiting B. Compare the route eligibility and the marker separately. If one is correct and the other is stale, investigate the representation rather than changing the gameplay rule.

Specify the persistent fact and its owner with engineering. See [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles|state ownership]].


## Advance persistent production without replaying loaded activity

A fictional settlement produces one supply crate at each whole multiple of four simulation beats. Storage holds at most three crates. The player leaves at beat three with one crate in storage and returns at beat thirteen. No supplies are collected while absent. Production at beats four, eight and twelve is due during that absence; the third new crate exceeds capacity and is discarded.

| Return time | Production boundaries since departure | Stored crates |
|---:|---|---:|
| 3 | None | 1 |
| 4 | 4 | 2 |
| 8 | 4, 8 | 3 |
| 13 | 4, 8, 12 | 3 |

The result does not require simulating the worker's walk to the storage shed every frame. It does require a contract for the production schedule, capacity, elapsed time and any other activity that can change storage. Reconstructing a worker's current animation is a different problem from reconstructing the available supply.

After resolving the interval ending at beat thirteen, record that the interval has been processed. If the player collects two crates and the area loads again at beat thirteen, the storage must remain at one. Reapplying missed production would incorrectly recreate collected supplies. At beat sixteen, one new crate is due.

This simplified calculation assumes production is the only change during absence. If distant agents consume crates, the ordering of those events and production can matter; aggregating production and consumption separately may give the wrong result when capacity is limited. Test the actual supported absence policy, not just the visible worker routine. See [[Game Design/AI and NPC Behavior Design/NPC Routines and Schedules|NPC schedules]] and [[Game Design/World Design and Environmental Systems/Environmental State and Persistence|persistent world facts]].
