---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/feature-scoping-and-feasibility/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on estimating design work by its real production footprint.

A new enemy isn't just one more entry in a roster. It might need movement and combat logic, a rig, animations, hit reactions, sound cues, encounter support, accessibility work and a way for QA to reproduce its failures.

Start by making the footprint visible.

## Count the work beyond implementation

| Cost category | Example for a new enemy |
|---|---|
| Shared system | Behavior hooks, damage rules and data validation. |
| Unique content | Model, animations, voice and attack effects. |
| Integration | Navigation, spawning, difficulty and save behavior. |
| Authoring | Parameters, documentation and placement tools. |
| Verification | Readability, performance, edge cases and regression coverage. |
| Maintenance | Fixes when shared movement or combat rules change. |

Costs don't always grow in straight lines. Adding a second status effect might only need another data entry, or it might introduce combinations that require new rules for stacking, immunity and timing.

## Split the promise from the implementation

If the experience goal is to force players to change cover, you may not need a completely new enemy. A grenade attack on an existing archetype might do the job. Check whether it introduces its own telegraphing and navigation requirements before calling it cheap.

Write a small scope statement:

- What the player can do or experience.
- Which conditions and platforms it must support.
- Which existing systems can be reused.
- What is explicitly excluded from this delivery.
- What must be true before the feature is accepted.

Ask the relevant discipline owners about feasibility and estimates. A designer can identify complexity and trade-offs, but can't promise another department's capacity.

## Plan with ranges when you're uncertain

Distinguish effort (person-days of work) from elapsed time. Two days of animation plus two days of engineering may take two days if they can happen together, four if one depends on the other, or longer if the people aren't available.

If you don't know whether the animation system can support a mechanic, schedule a small investigation first. Don't make the uncertain part disappear into an estimate. Use [[Game Design/Game Design Production and Collaboration/Development Dependencies and Risk\|development dependencies and risk]] to expose where the cost can grow, and [[Game Design/Game Design Production and Collaboration/Feature Prioritization and Scope Control\|scope control]] to decide what to protect when time runs short.

For the study path, see [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|Game Design Production and Collaboration]].

New [[Game Design/Camera Movement and Traversal Design/Traversal Mechanics and Abilities\|traversal abilities]] can increase the work needed in level design, animation, camera design and QA even when their implementation seems small.

[[Game Design/World Design and Environmental Systems/World Density and Content Distribution\|World content distribution]] and [[Game Design/AI and NPC Behavior Design/AI Simulation and Performance Budgets\|AI simulation budgets]] are useful for understanding the wider footprint of a large world.

Use [[Game Design/Technical Game Design/Technical Prototyping and Feature Hardening\|technical prototypes]] for risky implementation questions, and agree on [[Game Design/Technical Game Design/Performance-Aware Gameplay Design\|scale and degradation]] before promising content quantities.
