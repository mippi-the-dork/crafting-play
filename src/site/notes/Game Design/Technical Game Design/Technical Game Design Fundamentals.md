---
{"dg-publish":true,"permalink":"/game-design/technical-game-design/technical-game-design-fundamentals/","dg-note-properties":{}}
---

> **Status: Under Review.** The technical designer's role and the problems it solves.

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

For the study path, see [[Game Design/Technical Game Design/Technical Game Design\|Technical Game Design]].
