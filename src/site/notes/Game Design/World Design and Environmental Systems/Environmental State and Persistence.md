---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/environmental-state-and-persistence/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on making world changes reliable across visits and saves.

You restore a generator, leave the region and return to find its lights on but the powered door locked again. The world may be loading two versions of the same decision.

State is the information describing what is currently true. Persistence determines which of those facts survive events such as leaving a region, loading a save or changing sessions.

## Decide what survives

| Fact | Example persistence rule |
|---|---|
| Gate unlocked | Keep once opened until a specified reset. |
| Temporary flood | Recompute from clock or stored event state. |
| Unique discovery | Keep in player progression. |
| NPC position | Restore or reconstruct according to simulation policy. |
| Loose debris | Reset if it has no gameplay consequence. |

Don't store every visual effect when a shared state can reconstruct it. But don't reset something that carries player value simply because the player moved away. A dropped quest item, a destroyed route and a completed objective may need special handling.

### Distinguish a persistent result from a one-time consequence

Imagine a fictional relay that can be restored once. Restoration opens a passage and grants two supply tokens. The passage must remain open after loading a save, but loading should not grant two additional tokens.

| Event | Relay restored | Supply grant this event |
|---|---|---:|
| Accept first restoration | Yes | 2 |
| Duplicate completion message | Yes | 0 |
| Reload restored world | Yes | 0 |
| Reconstruct passage visuals | Yes | 0 |

The restored fact describes a durable condition. The grant is a consequence of the accepted transition into that condition. Reconstructing the condition is not another accepted transition.

If the project supports resetting the relay, specify whether a later restoration earns another reward. An intentional repeatable activity needs a different identity or reward policy from a one-time objective. Do not assume that every transition to the same Boolean value has the same consequences.

Use two relay instances in the test region. Restore A, save and reload, then restore B. A's passage remains available, and each relay contributes its own authorized reward once. Test cancellation before the effect commits as well as a repeated completion after commitment.

Engineering determines how to store and recover the necessary facts. Design specifies what the player retains, which actions can repeat and what outcomes are permitted. QA verifies the supported save boundaries. This separation prevents the persistence specification from becoming an unnecessarily prescriptive storage design.

## Separate authority from presentation

A single authoritative fact such as PumpActive can drive water level, route eligibility, cues, AI navigation and quest conditions. Engineering decides how that fact is owned and replicated. Designers specify what it means and which dependencies must change together.

If a save records the pump as active, restoring it should restore the applicable route rules before allowing the player to continue. If the state can change while the player is absent, define whether elapsed time is simulated or a simpler rule applies.

Test save and load immediately before and after a change. Return to old regions from several entrances. Investigate interrupted transitions, incompatible old saves and objects that are absent because their region is unloaded. See [[Game Design/World Design and Environmental Systems/World Streaming and Simulation Boundaries\|streaming and simulation boundaries]] and [[Game Design/Game Design Production and Collaboration/Design Production Practice Exercise\|Workshop Access]] for a smaller persistence example.

## Restore the world from facts, not its appearance

A player activates the mill pump in [[Game Design/World Design and Environmental Systems/World Design Practice Exercise\|Tidebreak Basin]], saves, reloads and returns through the gatehouse. The four visible changes don't need four independently saved Boolean values.

```mermaid
flowchart TD
    A["Load pump state"] --> B["Resolve route access"]
    B --> C["Update water and gate cues"]
    C --> D["Update navigation and objectives"]
    D --> E["Allow normal interaction"]
```

This is a dependency sketch. The implementation may perform independent updates in parallel, provided the resulting world is ready before normal play resumes.

| Saved fact | Derived behavior when true |
|---|---|
| Pump active | Lower tunnel and beacon access available. |
| Bridge repaired | Mill-to-ridge connection available. |
| Beacon lit | Objective recorded as lit, effect restored. |

The route table is still authoritative. If a message arrives twice, applying an already-restored fact should not grant the player another reward. The term for an operation that can be repeated without changing its result after the first application is idempotent.

Test a save made just before activation and one made just after it. Restore each with the gatehouse unloaded and enter from the ridge. The gate, objective and navigation results must agree. Work with engineering to define a valid recovery if a save is interrupted during the transition. See [[Game Design/Technical Game Design/Game State Across Saves and Sessions\|Game State Across Saves and Sessions]] and [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles\|Gameplay State Ownership and Lifecycles]].

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].

See [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles\|state ownership]] and [[Game Design/Technical Game Design/Game State Across Saves and Sessions\|save and restore rules]] for defining where persistent facts live and how they recover.

## Build the world from the saved gameplay fact

In [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise#Production variant: take Signal Crossing into a playable build\|the Signal Crossing production variant]], a restored relay changes both the device and the exit. A save made after successful restoration in this prototype should reload with zero charge, a restored relay and an available exit. A save made after cancellation should preserve the unspent charge and the unrestored state. The location and other supported player state also need to be restored according to the project's save contract.

Do not save an independent open or closed decoration as the sole evidence that the required restoration happened. Define which facts the world needs and which presentation can be reconstructed from them. If the animation needs to resume midway through a supported save, that is a separate requirement, not part of this settled-state prototype.

Engineering owns the storage and reconstruction approach. World and narrative design define the consequences that players must see when they return. QA checks supported save and reload cases, including two different relay instances. See [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles#Keep a single source for the gameplay fact\|state ownership]] and [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA#Exercise: build a relay acceptance matrix\|relay acceptance cases]].


## Preserve an override separately from a reconstructed condition

A fictional flood barrier is ordinarily open during low water and closed during high water. The player can spend one repair kit to install a permanent reinforcement that keeps the barrier usable during either condition. The reinforcement is a one-time committed change. The current water phase is derived from the world clock; the installed reinforcement is a persistent fact.

| Water phase | Reinforcement installed | Route available |
|---|---|---|
| Low | No | Yes |
| High | No | No |
| Low | Yes | Yes |
| High | Yes | Yes |

Saving the route's current open state alone loses the distinction between a temporary opening and permanent reinforcement. A save made at low water without reinforcement and restored at high water must produce a closed route if the supported clock policy advances time across the absence. A save with reinforcement must produce an open route under either phase.

Start with one repair kit. Accept installation once, consuming the kit and recording the reinforcement. A repeated completion or reconstruction does not consume another kit or create another installation. If the original interaction is canceled before commitment, the kit remains and the route still depends on water.

Test the four combinations of water phase and reinforcement, then test cancellation, repeated completion and restoration across a phase change. Define whether the save restores the original clock or advances it before applying the phase rule. Engineering owns the storage and transaction implementation; design establishes which facts and costs must agree. See [[Game Design/World Design and Environmental Systems/Time Weather and Environmental Cycles|clock policies]] and [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles|state ownership]].
