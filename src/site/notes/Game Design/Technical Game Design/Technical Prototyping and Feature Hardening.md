---
{"dg-publish":true,"permalink":"/game-design/technical-game-design/technical-prototyping-and-feature-hardening/","dg-note-properties":{}}
---

> **Status: Under Review.** Deliberately move an experiment toward maintainable production behavior.

A throw prototype only has to show whether aiming and release feel interesting. A production throw ability must also handle interruption, invalid targets, control remapping, blocked trajectories, animation transitions, save and network behavior where applicable.

Those two versions have different definitions of done.

## Know what stage your feature is in

| Stage | Evidence needed |
|---|---|
| Exploration | Enough playable behavior to examine the design question. |
| Feasibility | Proof that important technical constraints can be met. |
| Production integration | Owned interfaces, authored data and connected presentation. |
| Hardening | Boundary cases, interruptions, performance and regression checks. |

A prototype isn't automatically a piece of production code. Sometimes it's cheaper to replace the experiment while retaining what was learned about timing and feel. Agree with engineering about which parts are disposable and which can grow into shared systems.

Make the risky case early. If the feature must work on moving platforms in multiplayer, a single-player throw in an empty room won't establish feasibility for those conditions. And don't burden an early exploration with every rare edge case if the main design itself is still in question.

Use [[Game Design/Game Design Production and Collaboration/Prototypes and Vertical Slices\|prototype and slice planning]] and [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility\|feasibility]] to frame the goal. [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|feature contracts]] and [[Game Design/Technical Game Design/Technical Design Practicum\|the technical design exercise]] show what needs to change as a prototype becomes a feature others can use.

## Decide what survives the prototype

Suppose the first grappling hook uses a ray, a straight-line pull and one destination. It establishes whether the player enjoys finding and using grapple points. Production asks additional questions about collision, interruptions, moving targets and which systems own the action state.

| Keep as evidence | Rework or prove before shipping |
|---|---|
| A playable comparison of three pull speeds | Safe behavior when the target disappears mid-pull. |
| A measured activation delay that feels responsive | An explicit input and animation contract. |
| A level showing where players expect to attach | Data-driven eligibility for all required surfaces. |

Make the next prototype answer the riskiest remaining question. If you're testing the camera during a pull, keep the target and motion path fixed. If you're testing collision, vary obstacles while keeping camera behavior stable. This is cheaper than debugging every variable at the same time.

See [[Game Design/Learning Game Design/Cross-Discipline Design Practicum\|Signal Crossing]] for a small rule prototype. Its graph verifies access and resource use, but not movement or camera behavior.


For the study path, see [[Game Design/Technical Game Design/Technical Game Design\|Technical Game Design]].
