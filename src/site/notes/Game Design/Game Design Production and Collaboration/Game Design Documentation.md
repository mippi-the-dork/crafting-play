---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/game-design-documentation/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on communicating decisions without turning documentation into a second job.

Write a document because somebody needs to understand or act on a decision. A designer explaining a dash to an engineer doesn't need a history of movement mechanics. They need to explain what the dash does, where it's allowed and what happens when its rules collide with other rules.

## Pick the right artifact

| Artifact | Best use |
|---|---|
| Vision brief | Project goals, boundaries and audience assumptions. |
| Feature spec | Rules, states, controls, outcomes and dependencies. |
| Tuning sheet | Values, units, defaults and permitted ranges. |
| Flow diagram | Transitions and branching behavior. |
| Content guidelines | Repeatable authoring conventions and examples. |
| Decision record | Approved change, reason, owner and impacted work. |
| Test cases | Reproducible inputs and observable results. |

A game design document (GDD) may be a collection of linked pages rather than one huge file. Keep one authoritative reference for each decision. A task tracker can point to a feature spec instead of containing its own slightly different version of every rule.

## A usable feature spec

For a related analytical lens, see [[Game Design/Frameworks & Models/RMDA Framework/RMDA Framework\|RMDA Framework]]. Use consistent descriptions of mechanics and anticipated dynamics in a maintained feature specification. The framework is a way to frame the question, not a substitute for testing the feature.

For a dash mechanic, include the player purpose, availability, input, activation conditions, duration, motion, collision, interruptions, recovery, feedback, tuning and acceptance criteria. If an interaction with ladders hasn't been decided, mark it open and assign a decision owner. Don't let silence become a rule.

A good spec separates required behavior from suggested implementation. "Dash stops before blocking geometry" establishes a behavior. "Use this particular physics query" is an implementation proposal unless the technical owner agrees it's a requirement.

Write the value and its unit, not just 250. If there's an authoritative data table in the build, link to it and avoid manually copying every tuning value.

Use [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|mechanic specifications]], [[Game Design/Level and Encounter Design/Level Design Documentation\|level documentation]], [[Game Design/Narrative and Quest Design/Narrative Design Documentation\|narrative documentation]] and [[Game Design/Game UX UI and Accessibility Design/UX Documentation and Production\|UX documentation]] for the details unique to each type of work.

## Keep decisions current

Put the spec owner, review state and last meaningful revision near the top. Link the related test build or changeset in your team's system. If the behavior changes, update the reference and inform anyone whose work relies on it.

Use [[Game Design/Game Design Production and Collaboration/Managing Design Changes\|design change records]] for decisions with cross-feature consequences. Keep brainstorming and rejected alternatives available for context, but separate them from the current contract.

For the study path, see [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|Game Design Production and Collaboration]].

[[Game Design/World Design and Environmental Systems/World Design Documentation and Production\|World documentation]] and [[Game Design/AI and NPC Behavior Design/AI Authoring and Debugging\|AI debugging]] identify useful specialized artifacts.

For a system that another designer will build on, include [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|the gameplay contract]], [[Game Design/Design Tooling and Data-Driven Design/Parameters Units and Tuning Ranges\|parameter units]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|repeatable test cases]].

## Write the minimum contract a teammate can act on

Here's a compact example for a fictional dash. It's not a recommended tuning preset.

| Field | Approved behavior |
|---|---|
| Intent | Let the player cross a short exposed gap |
| Availability | Grounded, with one available charge |
| Input | Press the mapped Dash action |
| Motion | Move up to 4 m over 0.2 seconds, stopping at blocking geometry |
| Commit | Consume one charge when dash begins |
| Interruption | A stun ends dash without restoring the spent charge |
| Recovery | Charge regenerates 2 seconds after dash ends |
| State feedback | Available, unavailable, active and recovering |
| Open question | Should dash be usable while carrying a large object? |

The example fixes enough behavior for a developer to build and test a first version. It doesn't need to dictate a particular physics query, animation system or code structure. The unresolved carrying question needs an owner before content depends on it.

## Keep one decision in one place

Movement data, the specification and the task board often serve different purposes. A designer should be able to find the current dash distance in the authoritative tuning source, the rules for spending a charge in the feature spec, and the next piece of work in the task board. Repeating the same values in all three creates a maintenance problem.

When a decision changes, write why and which other teams must know. Use [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|3Cs Specifications and Production]], [[Game Design/Design Tooling and Data-Driven Design/Parameters Units and Tuning Ranges\|Parameters Units and Tuning Ranges]] and [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA\|Acceptance Criteria and Working with QA]] to connect the spec to actual verification.

## Write the player contract before the department tasks

For [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise#Production variant: take Signal Crossing into a playable build\|the Signal Crossing production variant]], the design document does not need to prescribe a rendering shader, an audio mixer configuration or the network data layout. It needs to describe the intended action, resource and state rules, expected feedback, supported contexts and exceptions.

For example, "On cancellation, no charge is spent and the exit remains unavailable" gives QA an observable result and engineering a rule to implement. "Use this exact blueprint graph" may be useful in a technical implementation note, but it does not explain why cancellation should behave that way.

Keep one approved feature contract and link the other disciplines' implementation guidance to it. When animation needs a longer transition or accessibility needs a different input mode, review the contract rather than silently updating conflicting copies. Use [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation#Copy-ready mechanic contract\|the mechanic contract]] and [[Game Design/Game Design Production and Collaboration/Managing Design Changes#Work through a shared rule change\|the shared change example]].

## Distinguish requirements, examples and unresolved decisions

A feature specification says that a stunned enemy cannot attack and illustrates a two-second stun with a blue effect. A reader may reasonably interpret all three statements as required behavior. The author might only have intended the duration and effect as examples.

Label the different levels of commitment in the document.

| Type | Example |
|---|---|
| Requirement | A stunned enemy cannot initiate an attack |
| Authored parameter | Stun duration is configurable within the supported range |
| Illustrative example | A two-second stun is used in the test encounter |
| Open decision | Whether stun interrupts a committed heavy attack |
| Implementation note | Use the project's supported action cancellation interface |

A requirement needs an agreed interpretation and relevant acceptance evidence. An example exists to make the requirement understandable. An open decision needs an owner and a way to resolve it, especially when other disciplines must proceed.

If an illustrative duration becomes a balancing target, promote it deliberately into the appropriate tuning specification. Don't let it become a permanent requirement merely because several people copied the number into their work.

When changing a document, check dependent acceptance cases and content guidance. Link to the canonical decision rather than repeating the rule in several documents that can diverge.

> [!TIP] Write examples that reveal the boundary
> A stun example immediately before, during and after an attack's commitment point is more useful than several examples where the enemy is idle.

Use [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA|acceptance criteria]] and [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces|feature contracts]] to turn settled requirements into testable behavior.

## Record a decision at the scale of its consequences

A designer changes one encounter's enemy recovery time from an illustrative 0.8 seconds to 1.0 second. Another designer proposes the same change to the default recovery of every enemy using the shared attack definition.

The first change may require a tuning record and a local regression check. The second may require a shared rule or default change, an affected-content inventory and a decision about existing overrides.

| Change scope | Appropriate record |
|---|---|
| Local authored value | Content record and reason for the exception |
| Shared default | Canonical tuning definition and migration policy |
| Required gameplay guarantee | Feature contract and relevant acceptance cases |

Avoid turning every adjustment into a lengthy specification update. Equally, do not hide a shared behavior change in a local task description. The documentation should tell the next person where to find the current decision and what other work relies on it.

See [[Game Design/Game Design Production and Collaboration/Managing Design Changes|change management]] and [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles|definition and instance scope]].
