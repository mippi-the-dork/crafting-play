---
{"dg-publish":true,"permalink":"/game-design/technical-game-design/technical-game-design-fundamentals/","dg-note-properties":{}}
---

> **Status: Needs Polish.** The technical designer's role and the problems it solves.

A designer wants a heavy door that can be opened by two players together. An engineer can build a system to open it. Someone still has to work out how the two input requests are recognized, what happens when one player lets go, what the animation needs to communicate and which parts level designers need to author.

Technical game design sits in that space. It turns design intent into working, adjustable behavior. Depending on the team, a technical designer might build prototypes, script mechanics, set up animation events, author data, debug gameplay or help define tools alongside engineers.

## Know which problem you're solving

| Problem | Typical contribution |
|---|---|
| Players can't tell why an interaction failed | Clarify failure conditions and work with UX, audio and animation on feedback. |
| Designers need twenty door variants | Define the data and shared behavior instead of making twenty different scripts. |
| The first prototype breaks when two systems interact | Trace state ownership and define the interaction contract. |
| The system stalls when hundreds of objects update | Reproduce the case, identify likely contributors and involve the engineer responsible for performance. |

Technical design isn't a promotion from game design and it isn't a substitute for software engineering. On a small team, the same person may wear both hats. On a larger team, the split allows gameplay designers to focus on the player experience while engineers maintain the runtime architecture and technical designers help connect the two.

Start with [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|feature contracts]] and learn how to test a feature without depending on its final art. Use [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|production and collaboration]] for ownership decisions, and [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|design tooling]] when the problem affects the team's everyday authoring workflow.

## Recognize when a designer needs engineering support

A designer requests a reusable door that can be opened by a player or an NPC. The technical designer can prototype the interaction, describe its states and expose the values level designers need. They can also identify that the door needs a reliable navigation update and persistence behavior.

The design work includes the conditions that make it usable, what the player sees and what happens if the door fails. Engineering should help decide how the shared runtime system owns and communicates those facts. The level designer places and tunes the feature within actual encounters.

Don't solve an architecture problem by creating a special script in every level unless that is a deliberate temporary prototype. It may make the first level work while creating maintenance work for the entire team.

A useful handoff includes a working example, supported parameters, failure rules and a way for another designer to test the feature. See [[Game Design/Technical Game Design/Reusable Gameplay Components and Patterns\|Reusable Gameplay Components and Patterns]] and [[Game Design/Game Design Production and Collaboration/Feature Handoff and Release Readiness\|Feature Handoff and Release Readiness]].

## Document the boundary between design and implementation

A designer specifies that a player can release a grapple at any point and retain momentum. That leaves several decisions to work through. What happens when the grapple target disappears? What if an incoming hit interrupts the player? Does the camera need to blend out before the next action begins?

Technical design helps turn those questions into a small set of behavior contracts. For the grapple, the designer establishes the intended control and feel, technical design prototypes the interactions and engineering helps choose a supported runtime architecture.

| Output | What it communicates |
|---|---|
| Reference prototype | Intended feel under known conditions |
| State and action contract | Eligibility, results, interruptions |
| Authoring example | How a level designer creates a valid target |
| Test fixture | How a known result can be reproduced |
| Dependencies | Who owns movement, animation and collision |

Ask which parts need to be shared before implementing a one-off. A quick test can be disposable. A reusable interaction used by several levels needs an agreed support boundary.

See [[Game Design/Technical Game Design/Technical Prototyping and Feature Hardening\|prototype hardening]] and [[Game Design/Design Tooling and Data-Driven Design/Designer-Facing Tool UX\|authoring UX]] for the transition from experiment to feature.

For the study path, see [[Game Design/Technical Game Design/Technical Game Design\|Technical Game Design]].

## Specify behavior without accidentally specifying architecture

Consider a dodge that grants protection for part of its duration. The combat designer wants the player to commit to a risky move, time it against an attack and recover afterward. A technical designer can turn that intent into a measurable contract without deciding how every character must store or evaluate protection.

Suppose the authored reference timing is 0.60 seconds, with protection active from 0.10 seconds inclusive to 0.30 seconds exclusive. Those are fictional tuning values, not recommended defaults.

| Time since dodge began | Protected? |
|---:|---|
| 0.09 s | No |
| 0.10 s | Yes |
| 0.29 s | Yes |
| 0.30 s | No |

This defines a 0.20-second protection interval. It does not decide whether the engine uses a gameplay ability, an animation notification, an action state or another supported implementation. That decision needs to account for simulation timing, interruption and the existing architecture.

The gameplay designer owns the intended risk and feel; technical design can establish the fixture, expose the relevant parameters and test the implementation. Engineering owns architectural decisions that affect shared runtime guarantees. Animation and audio help communicate the timing. Actual ownership varies by team, so agree on it explicitly.

If an animator changes the clip length, decide whether the gameplay interval stays fixed or scales with playback. Neither should happen accidentally. See [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries|timing boundaries]] and [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces|feature contracts]].

## Exercise: distinguish an invariant from a tuning value

A stamina-consuming action currently costs ten points. The cost may change during balancing, but a rejected action should never remove stamina, and a committed action should not spend the same cost twice.

Document the adjustable cost separately from the invariant. Build cases with exactly enough stamina, insufficient stamina and a duplicate completion request. The fixture should remain useful after the designer changes ten to twelve.

Avoid encoding current tuning values throughout the acceptance criteria when the test is intended to protect a stable behavior. The designer owns the intended rule; technical design and engineering agree on how to expose and verify it.

## Decide who should own the next decision

A designer prototypes a magnetic pickup that feels satisfying but periodically pulls items through closed walls. Three different decisions are involved: whether walls should block attraction, how the runtime establishes obstruction, and how the player recognizes a blocked pickup.

Write the intended behavior first. For this example, an obstructed item must remain collectible later rather than vanish or spend a resource. The gameplay designer owns that rule. Technical design can construct representative fixtures and tune a supported implementation; engineering should help establish a reliable obstruction query and its cost. Art and audio can communicate the blocked result.

Don't assign an architectural rewrite merely because the prototype has a defect. Equally, don't require the designer to solve an engine-wide collision problem to continue testing the mechanic. Agree on a bounded temporary fixture if it can preserve the question being investigated.

See [[Game Design/Technical Game Design/Performance-Aware Gameplay Design|performance-aware design]] and [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces|feature contracts]].
