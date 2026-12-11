---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/acceptance-criteria-and-working-with-qa/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on specifying observable behavior and collaborating on verification.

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

Use [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|test fixtures]] for repeatable starting conditions and [[Game Design/Technical Game Design/Technical Design Practice Exercise\|Capacitor Lock]] to practice specifying a small interaction.

## Define the boundary where the rule changes

Suppose a charge attack can be released at any time, but deals its full effect only after 0.8 seconds of accepted charge time. You want to check the exact boundary, interruption and repeated release.

| Setup | Input | Expected |
|---|---|---|
| Charging for 0.79 seconds | Release | Partial effect |
| Charging for 0.8 seconds | Release | Full effect |
| Charging, stun before release | Release afterward | Rejected, no charge effect |
| Full release already committed | Duplicate release | No additional effect |
| New valid charge | Release once | Evaluate the new charge independently |

The values are fictional and assume the simulation can represent those times under the agreed clock and comparison policy. If the mechanic uses discrete steps, define the equivalent step boundaries instead of testing an unsupported precision.

## Make failures actionable

A defect report should make it possible for someone else to reproduce or understand the problem without watching the original designer play for an hour. Include the build, feature revision, setup, actions, actual result, expected result and relevant evidence.

If the player loses health despite a successful dodge, record whether the dodge request was accepted, the invulnerability state was active under the current rules and the damage committed. Those details help determine whether the problem belongs to input, timing, damage or feedback.

Design can own the intended rule, QA can verify it and engineering can determine the appropriate implementation. The acceptance case should not prescribe an internal algorithm unless that algorithm is part of the actual requirement.

See [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries\|Gameplay Timing and Simulation Boundaries]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|Design Test Fixtures and Regression Checks]].

## Exercise: build a relay acceptance matrix

Use [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise#Production variant: take Signal Crossing into a playable build\|the Signal Crossing production variant]]. Prepare Workshop, Relay and Exit connections with the original free movement rules. Start with Ready, one charge and an available recharge action at Workshop. Use the declared 1.2-second hold duration.

| Setup and action | Expected result |
|---|---|
| At relay, one charge, request | Rejected, one charge, Ready |
| Recharge at Workshop | Charge becomes two |
| Begin restore in range | Restoring, two charge |
| Release before completion | Ready, two charge, exit unavailable |
| Leave range before completion | Ready, two charge, exit unavailable |
| Retry and complete | Restored, zero charge, exit available |
| Request again after completion | No spend or new result |
| Enter Exit after restoration | Objective completes |

Also test a repeated request during Restoring. It must not restart the attempt or duplicate the commit. Check a completion request that no longer qualifies, and both settled save states if save and reload are implemented.

Record the build, starting state, action sequence and actual result for each failed case. QA chooses appropriate automation or manual coverage in collaboration with implementation owners. Design supplies the expected behavior. Use known controlled input and state for functional checks before involving participants in a study.

Now run a separate experience review. Can a new player identify the missing charge, predict whether cancellation costs anything and recognize that the exit is available? A build passing the matrix might still fail that review. Use [[Game Design/Playtesting Iteration and Evidence/Prototype Validation#Copy-ready prototype test card\|the prototype card]] and [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing#Test the same interaction with different access needs\|the access checks]].

## Copy-ready acceptance case

Record one rule per case. The expected result should specify externally observable facts and durable changes, not a preferred implementation.

```
Requirement:
Initial build and fixture:
Starting state:
Action or event:
Expected response:
Expected state changes:
Facts that must not change:
Boundary or interruption case:
Observed result:
Evidence and follow-up:
```

For the relay, a failed attempt should leave the charge and exit state unchanged. A completed attempt should spend the charge once and unlock the exit. Those are separate cases even if both use the same interaction button.

## Select combinations based on the contract's interactions

A feature supports three input methods, two checkpoint states and two door states. Testing all combinations would produce twelve cases if every combination were valid. But some combinations may be impossible under the intended rule, while other important conditions are missing from those dimensions.

Start by defining legal starting states. For Workshop Access, an open door requires that the key has been collected. The key remains owned after opening. Under the exercise's rules, a checkpoint with an open door and no key is not a reachable ordinary state.

| Key owned | Door open | Ordinary checkpoint? |
|---|---|---|
| No | No | Yes |
| Yes | No | Yes |
| Yes | Yes | Yes |
| No | Yes | No |

Across three supported input methods, these three valid state combinations produce nine starting-state and input-method combinations. That is a useful coverage model, not a complete test suite. Actions, interruptions and supported loading conditions can introduce more cases.

An invalid saved combination may still deserve a recovery test if corrupted or incompatible saves are within scope. Keep that case separate from ordinary progression so QA knows which contract is being tested.

Avoid reducing the matrix merely by choosing one representative input method if the methods have different interaction behavior. Conversely, don't multiply every cosmetic choice by every gameplay test when there is no relevant dependency.

Discuss the appropriate integration coverage with QA and engineering. See [[Game Design/Game Design Production and Collaboration/Design Production Practice Exercise|Workshop Access]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks|rule fixtures]].

## Identify which assertion establishes the intended result

A player spends a key to open a gate. A test that checks only the gate animation can pass even if collision remains enabled. A test that checks only collision can pass when the key was not consumed.

Write separate assertions for access, cost and communication. Under a one-key, permanent-unlock contract, the first successful interaction consumes one key, permits traversal and communicates success. Repeated interaction must not consume another key.

Agree which assertions belong to automated rule tests and which require inspection of a representative playable build. QA can verify the contract without owning the design decision about the key's cost or permanence.

See [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation|mechanic specifications]].
