---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/environmental-state-and-persistence/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on making world changes reliable across visits and saves.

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

## Separate authority from presentation

A single authoritative fact such as PumpActive can drive water level, route eligibility, cues, AI navigation and quest conditions. Engineering decides how that fact is owned and replicated. Designers specify what it means and which dependencies must change together.

If a save records the pump as active, restoring it should restore the applicable route rules before allowing the player to continue. If the state can change while the player is absent, define whether elapsed time is simulated or a simpler rule applies.

Test save and load immediately before and after a change. Return to old regions from several entrances. Investigate interrupted transitions, incompatible old saves and objects that are absent because their region is unloaded. See [[Game Design/World Design and Environmental Systems/World Streaming and Simulation Boundaries\|streaming and simulation boundaries]] and [[Game Design/Game Design Production and Collaboration/Design Production Practicum\|Workshop Access]] for a smaller persistence example.

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].

See [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles\|state ownership]] and [[Game Design/Technical Game Design/Game State Across Saves and Sessions\|save and restore rules]] for defining where persistent facts live and how they recover.
