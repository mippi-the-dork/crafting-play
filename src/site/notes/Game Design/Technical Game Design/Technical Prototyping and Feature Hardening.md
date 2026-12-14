---
{"dg-publish":true,"permalink":"/game-design/technical-game-design/technical-prototyping-and-feature-hardening/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Deliberately move an experiment toward maintainable production behavior.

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

Use [[Game Design/Game Design Production and Collaboration/Prototypes and Vertical Slices\|prototype and slice planning]] and [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility\|feasibility]] to frame the goal. [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|feature contracts]] and [[Game Design/Technical Game Design/Technical Design Practice Exercise\|the technical design exercise]] show what needs to change as a prototype becomes a feature others can use.

## Decide what survives the prototype

Suppose the first grappling hook uses a ray, a straight-line pull and one destination. It establishes whether the player enjoys finding and using grapple points. Production asks additional questions about collision, interruptions, moving targets and which systems own the action state.

| Keep as evidence | Rework or prove before shipping |
|---|---|
| A playable comparison of three pull speeds | Safe behavior when the target disappears mid-pull. |
| A measured activation delay that feels responsive | An explicit input and animation contract. |
| A level showing where players expect to attach | Data-driven eligibility for all required surfaces. |

Make the next prototype answer the riskiest remaining question. If you're testing the camera during a pull, keep the target and motion path fixed. If you're testing collision, vary obstacles while keeping camera behavior stable. This is cheaper than debugging every variable at the same time.

See [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise\|Signal Crossing]] for a small rule prototype. Its graph verifies access and resource use, but not movement or camera behavior.


## Write a transition plan before a prototype becomes shared content

A grappling hook prototype supports one target and one movement path. Players enjoy it, so the team plans to use it across ten levels.

Before those levels depend on it, agree on which aspects are stable. The attachment rules, target selection and cancellation behavior need a contract that level designers can author against. Experimental values can remain adjustable.

| Milestone | Evidence |
|---|---|
| Feel prototype | Players can aim and pull toward a target. |
| Integration prototype | Character, camera and target state interact as intended. |
| Authoring-ready feature | Designers can create valid target variants without editing runtime logic. |
| Hardened feature | Required interruption, save and performance cases are tested. |

The milestones can overlap, but don't confuse a successful feel test with a production-ready system. If the initial script needs replacing, preserve the tested design targets and reference scenes rather than carrying fragile implementation choices forward.

See [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|3Cs Specifications and Production]] and [[Game Design/Game Design Production and Collaboration/Milestones and Readiness Gates\|Milestones and Readiness Gates]].

## Decide what gets tested before promoting the prototype

A shield ability prototype reduces incoming damage while the input is held. The player likes how quickly they can react. Now the team wants enemies, status effects and multiplayer to interact with it.

Don't stall every design test until all of those integrations exist. Separate the design questions from the technical risks and choose the next milestone.

| Question | Evidence |
|---|---|
| Does the shield feel responsive? | Playtest with known input and attack cues |
| Can it coexist with a dodge? | State and priority fixture |
| Can enemies interrupt it? | Damage and cancellation tests |
| Does everyone see the same outcome? | Network-aware integration test |
| Can level designers tune it? | Valid authoring examples and preview |

Track which parts of the prototype are temporary. If an engineer replaces the input processing, the design targets and reference test should survive. Don't ask every designer to learn the discarded implementation.

> [!TIP] Preserve the useful evidence
> Keep the build or recording, authored values and test scenario that established the intended feel. A screenshot of the graph rarely captures that.

See [[Game Design/Multiplayer Design/Network-Aware Game Design\|network-aware design]] and [[Game Design/Game Design Production and Collaboration/Feature Handoff and Release Readiness\|feature handoff]].

For the study path, see [[Game Design/Technical Game Design/Technical Game Design\|Technical Game Design]].

## Keep a reference fixture while replacing the implementation

The team prototypes a pushable crate using a designer-authored movement graph. It feels good in a puzzle room, but the graph doesn't fit the project's shared movement architecture. Engineering replaces it.

A useful reference is not simply a copy of the original graph. Capture the behaviors that made the prototype work, including measurable values where they matter and representative play conditions.

| Reference case | Evidence to preserve |
|---|---|
| Start pushing | Input conditions, movement onset and feedback |
| Stop pushing | Release behavior and stopping distance |
| Push against a wall | Blocked movement and player response |
| Resume after interruption | State, eligibility and control recovery |
| Complete the original puzzle | Intended decisions and solution feasibility |

Distinguish a strict rule from a feel target. A crate that must never pass through a locked wall has a strict behavioral constraint. The time it takes to accelerate may instead have an acceptable tuning range established through playtesting. Don't turn incidental prototype values into permanent requirements.

Run the same reference cases against the replacement, then test new integration risks. If the new movement is smoother but changes the puzzle's timing, evaluate the design rather than declaring the change correct merely because the architecture is cleaner.

Keep the fixture accessible to designers and QA. See [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA|acceptance criteria]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks|regression checks]].

## Establish an explicit unsupported boundary

A prototype teleporter was built for stationary destinations. A level designer wants to place its destination on a moving train. The prototype working in its original room does not establish support for this new use.

Record the supported contract and the proposed extension separately. Test a stationary destination, a destination that moves before commitment and one that disappears while a request is pending. Decide whether the unsupported configurations should be prevented in authoring, rejected at runtime or supported after additional engineering.

A useful handoff records the intended player outcome if teleportation fails, including whether a charge is spent and whether the original position remains safe. Do not advertise arbitrary destination support because one moving target happened to work.

Keep the original stationary fixture as a regression. The decision to broaden the contract belongs to the feature's owners, informed by content demand and implementation cost. See [[Game Design/Technical Game Design/Reusable Gameplay Components and Patterns|reusable components]].

For an implementation example of repeatable testing, Epic's [Automation Test Framework](https://dev.epicgames.com/documentation/unreal-engine/automation-test-framework-in-unreal-engine) describes automated unit, feature and content stress tests. These complement rather than replace the reference play experience and integrated encounter checks described above.
