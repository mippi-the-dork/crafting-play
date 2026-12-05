---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/parameterization-and-designer-facing-controls/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on exposing generation controls that are understandable, useful and testable.

A designer wants more opportunities to scout before combat. The generator has a dozen weights, three noise settings and a density value. Changing any of them affects the rooms, but none clearly addresses the requested change. [[Game Design/Game UX UI and Accessibility Design/Information Architecture for Games\|Information architecture]] helps organize controls according to the task rather than the underlying data.

The controls don't match the design task.

[[Game Design/Design Tooling and Data-Driven Design/Parameters Units and Tuning Ranges\|Parameter choices]] and [[Game Design/Design Tooling and Data-Driven Design/Data-Driven Gameplay Definitions\|definitions]] explain how to expose design intent and keep derived values consistent.

## Name controls for what they change

A parameter is an input to a procedure. It might be a numeric value, a category, a range, a set of allowed pieces or a rule switch.

| Parameter | Meaning to the designer |
|---|---|
| Required route length | Number of required connections or activity steps. |
| Branch count | Number of optional routes allowed in the structure. |
| Encounter budget | Maximum configured cost of threats for a particular space or sequence. |
| Recovery spacing | Required or preferred spacing of low-pressure activities. |
| Allowed module tags | Which content families may be selected. |
| Pinned content | Specific pieces or relationships that must survive regeneration. |

Explain the units, scope, default and limits. If two parameters interact, expose the relationship. A designer who asks for five branches within a three-room layout needs to know whether that setting is impossible, gets clamped or creates a different structure.

## Make adjustment a useful loop

Provide a preview showing the output and relevant measurements. Let the designer hold the seed and inputs constant while changing one parameter. Then test across a larger collection of seeds to see whether the change affects more than one example.

Bounds protect the tool from unusable inputs. They don't replace checking that the output works. A legal value for each individual control can still produce an impossible combination.

Aim for a few meaningful high-level inputs with detail where the task requires it. Advanced controls can remain available without forcing every designer to understand the underlying algorithm.

Use [[Game Design/Procedural Content Design/Procedural Content Authoring Tools\|Procedural Content Authoring Tools]], [[Game Design/Procedural Content Design/Designer Intent and Creative Control\|Designer Intent and Creative Control]] and [[Game Design/Core Mechanics and Systems Design/Balancing and Tuning Mechanics\|Balancing and Tuning Mechanics]].

## Further reading

- Gillian Smith, Jim Whitehead and Michael Mateas, *Tanagra: A Mixed-Initiative Level Design Tool* (2010).
