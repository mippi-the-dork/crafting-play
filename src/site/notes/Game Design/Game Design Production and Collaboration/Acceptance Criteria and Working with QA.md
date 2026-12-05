---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/acceptance-criteria-and-working-with-qa/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on specifying observable behavior and collaborating on verification.

"Make the door work" isn't a testable requirement. "When the player activates the unlocked door, it opens, permits passage and remains open until the specified close event" gives QA something to check.

Acceptance criteria describe observable conditions that must be satisfied. Test cases describe how to check them. Both depend on an agreed feature intent.

## Cover the behavior that matters

| Setup | Action | Expected result |
|---|---|---|
| Door locked, player has no key | Activate | Door stays locked and communicates the requirement. |
| Door locked, player has key | Activate | Door unlocks, opens and consumes no additional key on repeat activation. |
| Door is opening | Activate again | No second opening action or duplicate cost. |
| Door open, checkpoint created | Reload checkpoint | Door loads in the approved open state. |

These are example rules, not universal door behavior. The team needs to agree whether keys are consumed, how interruption works and which state persists before writing the tests.

Give QA the build version, required setup, expected behavior and access to useful diagnostics. Include edge cases that arise from the rules interacting with other systems. A designer shouldn't need to dictate every test implementation, but should be able to explain the expected result.

## Verification isn't the same as validation

Verification asks whether the feature meets its specified behavior. Design validation asks whether the feature supports the intended player experience.

A door can pass every functional test while players walk past it because it doesn't look interactive. That calls for investigation, not necessarily a code fix. See [[Game Design/Game UX UI and Accessibility Design/Game Usability Testing\|usability testing]] and [[Game Design/Playtesting Iteration and Evidence/Prototype Validation\|prototype validation]].

Automated tests help cover repeatable rules, state transitions and regression cases. Manual testing remains useful for integrated interactions, controller feel, sensory feedback and exploratory testing. Neither test type establishes that players enjoy a feature.

## Triage with the team

Severity describes the impact of a failure. Priority describes how urgently it should be addressed relative to other work. A rare progression blocker may outrank a frequent cosmetic defect. A seemingly minor cue failure may be severe if it's the only accessible way to determine a state.

Report actual behavior, expected behavior, reproduction steps, environment and relevant evidence. Don't invent certainty when a defect is intermittent. Record frequency and conditions as observed. Agree with QA and engineering on what needs retesting after the fix.

## Make acceptance tests describe the rule

Suppose a repair tool needs 3 cells and grants one restored state when used on an eligible broken device. If the request is accepted, payment and restoration commit together. A duplicate request after success has no effect.

| Initial state | Request | Expected result |
|---|---|---|
| Broken, 2 cells | Repair | Rejected, still broken, 2 cells |
| Broken, 3 cells | Repair | Restored, 0 cells |
| Broken, 5 cells | Repair | Restored, 2 cells |
| Restored, 5 cells | Repair | Rejected, unchanged |
| Broken, 3 cells | Retry same accepted request | One restoration and one payment total |

The last row describes a sequence, not a second independent repair. Agree with engineering how the operation is identified and committed. QA checks the cases, and design decides the behavior at the boundaries. See [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|Feature Contracts and Gameplay Interfaces]] and [[Game Design/Core Mechanics and Systems Design/Resource Flows and Feedback Loops\|Resource Flows and Feedback Loops]].

For the study path, see [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|Game Design Production and Collaboration]].

Use the [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|3Cs contract]] for movement and camera acceptance cases, then check the actual implementation across the supported configurations.

[[Game Design/AI and NPC Behavior Design/AI Playtesting and Verification\|AI test cases]] and [[Game Design/World Design and Environmental Systems/World Design Playtesting and Validation\|world validation]] distinguish deterministic checks from the experience in a build.

Use [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|test fixtures]] for repeatable starting conditions and [[Game Design/Technical Game Design/Technical Design Practicum\|Capacitor Lock]] to practice specifying a small interaction.
