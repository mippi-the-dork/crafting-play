---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/game-design-in-production/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on the designer's role from discovery through release.

A designer can write a great interaction spec, hand it off, and still end up with a mechanic nobody enjoys. The design work isn't done when the document is done. You need to see it running in context, work through the problems with the team and decide what needs to change.

## What changes as a project matures?

| Stage | Main design question | Useful evidence |
|---|---|---|
| Discovery | What experience is worth making? | Rough concepts and small playable experiments. |
| Pre-production | Can the rules and production approach support it? | Prototypes, representative content and known risks. |
| Production | Can we build enough of it at the agreed quality? | Integrated builds, repeatable workflows, tested content. |
| Stabilization | Does the game work across the intended conditions? | Regression tests, player studies and defect triage. |
| Release and support | What needs to be maintained or improved? | Build reports, player feedback and measured issues. |

These aren't mandatory stages or fixed dates. A team may prototype a new enemy during production or revisit its approach to onboarding after launch. The difference is how many other people and systems now depend on the decisions it makes.

## Be accountable for the experience

Designers own the intent behind a feature, the rules, how the player understands it and how those rules work together. They may also implement features through scripts or authoring tools. The exact responsibilities depend on the team.

Engineering owns technical architecture and implementation decisions. Production works with the team to plan capacity, track dependencies and keep commitments realistic. Art, animation, audio, UX, research and QA each bring expertise that changes how a feature ends up playing. Don't turn every conversation into a request to implement your first idea. Explain the problem, show the build and figure out the best solution together.

A producer needs to know that a traversal feature has an unresolved collision problem. An engineer needs a reproducible case and the expected behavior. A creative director needs to know whether the problem threatens the player's experience or changes the direction of the game.

## Keep a playable feedback loop

Give people a way to load and reproduce the current feature. If an interaction takes 30 minutes to reach from the start of the game, work with engineering to make a dev-only shortcut or test space. A repeatable five-second setup is worth much more than another page of commentary about a broken jump.

Use [[Game Design/Game Design Production and Collaboration/Concept Development and Pre-Production\|concept development]] to get started and [[Game Design/Game Design Production and Collaboration/Iterative Design in Production\|iterative design]] to keep learning after the initial approval.

For the study path, see [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|Game Design Production and Collaboration]].

Agree on a shared [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|3Cs baseline]] before level production depends on character and camera behavior.

[[Game Design/Technical Game Design/Technical Game Design\|Technical Game Design]] covers the implementation-facing work, while [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|design tooling]] focuses on workflows and reusable authoring systems.

The [[Game Design/Learning Game Design/Game Design in Practice\|game design role reference]] explains how responsibilities vary across teams and how to show design evidence in a manageable first project.

## Keep your working time attached to the player problem

Imagine a designer working on a climbing feature. They spend three days creating final ledge markers before the team has agreed on which surfaces the character can reach. The markers look good, but the movement rules change and the work has to be redone.

The priority should have been establishing a repeatable climb interaction and verifying its metrics. The designer can then work with level design on placement guidance, animation on readable transitions and UX on the information the player needs.

| Activity | Useful outcome |
|---|---|
| Play the current build | Identify the actual experience problem |
| Investigate with the owner | Establish cause and possible changes |
| Author or tune | Produce a testable improvement |
| Verify in representative content | Check the changed behavior and dependencies |
| Communicate decisions | Let other disciplines proceed with confidence |

A designer may sometimes implement a widget, repair a script or help QA reproduce an issue. That can be the right thing to do on a small team. But distinguish temporary help from a permanent responsibility that prevents the designer from evaluating the game.

Keep a small list of unanswered design questions alongside the task list. A task can be complete while its associated question remains unanswered. Ask whether the player can reliably reach, recognize and use the intended mechanic, not simply whether the climbing ticket is closed. See [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|3Cs Specifications and Production]] and [[Game Design/Game Design Production and Collaboration/Iterative Design in Production\|Iterative Design in Production]].

## Protect design evaluation when the task list grows

An encounter designer spends a week placing enemies, repairing navigation, preparing review maps and updating data. Every task is useful, but nobody has played the complete encounter from its intended starting state. The team knows the work is progressing without knowing whether the experience is improving.

Separate the work needed to produce a playable candidate from the work needed to evaluate it. Both need capacity in the plan.

Suppose a designer has 30 available hours for feature work this week. Placement and tuning are estimated at 16 hours, integration support at eight and representative playtesting at six. A new four-hour authoring request arrives.

| Response | Consequence |
|---|---|
| Add the request without changing the plan | Four hours of work exceed available capacity |
| Reduce planned evaluation to two hours | Less evidence about the encounter |
| Defer four hours of placement | Smaller candidate with the planned evaluation intact |
| Reassign supported integration work | Preserve design evaluation if another owner has capacity |

The right response depends on the delivery, the importance of the new request and the team's actual staffing. Don't silently assume the playtest is the disposable part because it doesn't produce an asset.

If another discipline repeatedly needs a designer to repair an underlying workflow, investigate that dependency with its owner. A designer may be the right person to help establish the expected behavior without becoming the permanent repair mechanism.

Use [[Game Design/Game Design Production and Collaboration/Feature Prioritization and Scope Control|scope control]] to make the trade-off explicit and [[Game Design/Game Design Production and Collaboration/Iterative Design in Production|iteration]] to preserve a useful evaluation loop.

For protecting evaluation time and developing designers, see [[Game Design/Game Design Production and Collaboration/Design Leadership and Developing Designers|Design Leadership and Developing Designers]].

## Recognize recurring work that isn't moving the design forward

A designer spends three mornings each week repairing broken encounter references before any new playtesting can happen. Repairing them is useful in the short term, but treating the repair as normal design work hides a production dependency.

For an illustrative five-day week, assume each repair session consumes 90 minutes. The recurring cost is 4.5 hours per week, or 18 hours across four weeks. That is the cost of the repair alone, not the total delay or frustration.

Record the failure, the affected workflow and a representative reproduction. Work with the responsible tooling or engineering owner to decide whether to repair the underlying problem, validate content earlier or temporarily support a manual workaround.

A designer may help investigate the defect, particularly on a small team. That does not mean the designer should indefinitely own an unrelated maintenance service. Revisit the workaround when its agreed support period ends.

See [[Game Design/Design Tooling and Data-Driven Design/Tool Workflow Testing and Adoption|workflow testing]] and [[Game Design/Game Design Production and Collaboration/Design Leadership and Developing Designers|design leadership]].
