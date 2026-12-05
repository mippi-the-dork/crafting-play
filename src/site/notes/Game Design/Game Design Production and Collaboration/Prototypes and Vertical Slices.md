---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/prototypes-and-vertical-slices/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on choosing the right playable evidence for the current decision.

Prototype the dangerous unknown first. If you aren't sure a wall-running mechanic is enjoyable, a beautiful level built around it won't answer that question any better than a simple space with the right movement and feedback.

A representative slice of a movement-based game needs a playable [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|3Cs baseline]], including camera and control behavior near representative geometry.

## Build for the question

| Artifact | What it can help establish | Common mistake |
|---|---|---|
| Paper model | Rules, choices and state transitions. | Treating paper timing as actual game feel. |
| Gameplay prototype | Whether an interaction supports the intended behavior. | Assuming prototype code is ready to ship. |
| Technical investigation | Whether a particular implementation is feasible. | Mistaking feasibility for player value. |
| First playable | Whether a basic set of activities works together. | Calling it complete because it starts and ends. |
| Vertical slice | Whether representative content can reach the intended quality through a credible pipeline. | Showing a special-case demo that can't be reproduced efficiently. |

Studios use these terms differently. Agree on the purpose and acceptance criteria before agreeing on the label.

A vertical slice isn't every feature squeezed into one room. Choose content that exercises the important dependencies. A combat slice might need one ordinary enemy, a higher-pressure encounter and a recovery opportunity. It should include representative controls, readable cues, animation, feedback, relevant UX, performance and authoring work. Document shortcuts and remaining holes.

## Measure repeatability

A designer and programmer spend three weeks hand-wiring a prototype encounter. It works. Before estimating the other twenty encounters, try building a second one with the intended tools. How much is reusable? How much still requires custom code? Can the level designer test variants without engineering support?

Compare the outcome to your [[Game Design/Game Design Production and Collaboration/Design Pillars and Creative Direction\|pillars]] and [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility\|scope assumptions]]. If the slice is polished but fails to show a repeatable workflow, it may satisfy a presentation goal without satisfying the production goal.

For testing individual hypotheses, use [[Game Design/Playtesting Iteration and Evidence/Prototype Validation\|prototype validation]]. For review decisions use [[Game Design/Game Design Production and Collaboration/Milestones and Readiness Gates\|milestone readiness]].

Greg Donovan's *The Vertical Slice Challenge* (GDC, 2015) discusses Volition's use of a vertical slice to evaluate readiness for production. Mark Cerny and Michael John describe related prototype-led practices in *Myth vs. Method* (2002). Neither implies every project needs the same deliverables.

For the study path, see [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|Game Design Production and Collaboration]].

A representative world slice should test [[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|environmental persistence]], [[Game Design/AI and NPC Behavior Design/AI and World System Integration\|NPC integration]] and repeatable region authoring.

[[Game Design/Technical Game Design/Technical Prototyping and Feature Hardening\|Technical prototyping]] distinguishes exploration, implementation and hardening. A prototype can answer a design question without being suitable for production.
