---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/prototypes-and-vertical-slices/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on choosing the right playable evidence for the current decision.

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

Greg Donovan's [*The Vertical Slice Challenge*](https://www.gdcvault.com/play/1022329/) (GDC, 2015) discusses Volition's use of a vertical slice to evaluate readiness for production. Mark Cerny and Michael John describe related prototype-led practices in [*Game Development Myth vs. Method*](https://media.gdcvault.com/GD_Mag_Archives/GDM_June_2002.pdf#page=19) (2002). Neither implies every project needs the same deliverables.

For the study path, see [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|Game Design Production and Collaboration]].

A representative world slice should test [[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|environmental persistence]], [[Game Design/AI and NPC Behavior Design/AI and World System Integration\|NPC integration]] and repeatable region authoring.

[[Game Design/Technical Game Design/Technical Prototyping and Feature Hardening\|Technical prototyping]] distinguishes exploration, implementation and hardening. A prototype can answer a design question without being suitable for production.

## Prototype the production method as well as the mechanic

A vertical slice includes a polished encounter with an enemy that can climb onto balconies. The encounter looks convincing because an engineer manually placed special commands for every climb. The next designer can't build another encounter without asking the engineer to repeat that work.

That slice may show a desirable experience, but hasn't established a viable authoring method.

| Evidence | Question |
|---|---|
| Playable encounter | Does climbing create interesting pressure? |
| Authoring workflow | Can a designer place a second valid climb? |
| Integration | Do navigation, collision and animation agree? |
| Failure cases | What happens when access is blocked? |
| Measured effort | How much work did each discipline spend? |

Build a second, smaller encounter using the intended content workflow. Don't count manual work done for the first scene as automatically reusable. Record setup time, revisions, defects and any special support the designer needed.

Greg Donovan's [*The Vertical Slice Challenge*](https://www.gdcvault.com/play/1022329/) (GDC 2015) discusses using a slice to judge whether a team understands both what it is making and how to make it.

## Separate exploration from acceptance

A throwaway prototype can use shortcuts to answer a design question quickly. A representative slice should make those shortcuts visible instead of allowing the team to mistake them for completed systems.

Write the unanswered questions and decide which must be resolved before expanding content. Read [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Fundamentals\|Design Tooling Fundamentals]] and [[Game Design/Game Design Production and Collaboration/Milestones and Readiness Gates\|Milestones and Readiness Gates]] to evaluate both play and production readiness.

## Choose the readiness question before adding polish

For a related analytical lens, see [[Game Design/Frameworks & Models/Elemental Tetrad Model/Elemental Tetrad Model\|Elemental Tetrad Model]]. Use a representative playable slice to inspect whether mechanics, story, aesthetics and technology support each other. The framework is a way to frame the question, not a substitute for testing the feature.

The relay paper model proves route availability under its declared rules. It cannot establish whether a player recognizes the Workshop in a real space, or whether an interaction feels responsive. In [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise#Production variant: take Signal Crossing into a playable build\|the Signal Crossing production variant]], a playable rule fixture can answer some of those questions before the team makes final assets.

| Question | Useful evidence |
|---|---|
| Can the player reach the exit under these rules? | Paper model and reachability checks |
| Does interruption preserve the resources? | Playable functional fixture |
| Is restoration readable and satisfying? | Representative controls and feedback |
| Can the team author more encounters? | Second placement by another content author |

A vertical slice should cover the representative production work the team needs to assess, not just a polished recording of one successful attempt. It may need to exercise authoring, integration and supported platform requirements as well as the player experience.

Agree what the next review needs to decide before increasing fidelity. Use [[Game Design/Game Design Production and Collaboration/Development Dependencies and Risk#Identify which work can proceed without the final asset\|the dependency example]] and [[Game Design/Playtesting Iteration and Evidence/Prototype Validation#Copy-ready prototype test card\|the test card]].

## Use contrasting content to test whether a feature is reusable

A team builds a polished encounter in which players distract a guard with a thrown object. The guard follows a carefully arranged route, the environment provides a clear hiding place and the interaction produces an entertaining outcome.

The result supports the design direction for that encounter. It does not establish that the same feature supports the broader stealth game.

Build a second encounter that changes one important context. For example, preserve the distraction rules while introducing two guards with overlapping patrols. Then test a third context with different visibility and escape opportunities.

| Candidate | Question |
|---|---|
| First encounter | Is the central interaction enjoyable? |
| Second encounter | Can multiple agents participate without losing readable behavior? |
| Third encounter | Can a different layout support the intended decisions? |

The second and third encounters do not need the same visual polish as the first if the current question is systemic behavior and authoring feasibility. They do need enough representative context to make the results meaningful.

If the first encounter relies on a private script that forces the guard to follow the desired route, document that limitation. The script may be an appropriate way to test the fantasy, but another prototype is needed to establish a reusable system.

Agree on which production risks the vertical slice must address. Include representative authoring, performance and supported platform constraints when they are material to the milestone. See [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility|feature feasibility]] and [[Game Design/Game Design Production and Collaboration/Milestones and Readiness Gates|readiness gates]].

## Communicate what a prototype is intended to demonstrate

A prototype may demonstrate a movement fantasy using temporary collision and a scripted enemy. Someone reviewing it without context might assume that the enemy behavior is reusable or that the space establishes final production metrics.

Attach a brief review contract: the question being tested, supported actions, simulated or missing systems, known limitations and the decision the team needs. Demonstrate the intended behavior, then allow a reviewer to try a contrasting approach. Do not disguise a missing capability merely to make the presentation persuasive.

If the prototype is accepted as evidence for the experience, record which production questions remain open. A convincing demonstration is not an automatic implementation approval. See [[Game Design/Playtesting Iteration and Evidence/Prototype Validation|prototype validation]] and [[Game Design/Game Design Production and Collaboration/Design Reviews and Feedback|design reviews]].

## Measure repeatability without confusing it with volume

A vertical slice includes one polished encounter constructed by the feature's original designer. It demonstrates the intended experience but gives little evidence about whether other designers can produce additional encounters efficiently.

Ask a second designer to build a contrasting encounter with the supported assets and guidance. Record time spent authoring, time spent repairing configurations, specialist assistance and whether the encounter meets the intended decision and verification requirements.

For an illustrative planning comparison, a first encounter takes 12 hours including six hours of reusable setup. A second comparable encounter takes seven hours including one hour of repair. The combined effort is 19 hours, not 24. The six-hour setup cannot automatically be assumed to disappear for every future variation, and the repair may reveal an unaddressed workflow problem.

Measure a third encounter that uses a different supported configuration if the production question depends on variation. Avoid extrapolating a large content schedule from a single successful placement.

See [[Game Design/Game Design Production and Collaboration/Content Variation and Authoring Budgets|content budgets]] and [[Game Design/Game Design Production and Collaboration/Feature Handoff and Release Readiness|independent authoring handoff]].
