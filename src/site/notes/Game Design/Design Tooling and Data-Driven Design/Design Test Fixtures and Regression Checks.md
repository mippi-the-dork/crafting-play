---
{"dg-publish":true,"permalink":"/game-design/design-tooling-and-data-driven-design/design-test-fixtures-and-regression-checks/","dg-note-properties":{}}
---

> **Status: Under Review.** Make design checks repeatable without confusing them with playtests.

A designer changes an enemy's wind-up, and a training encounter that worked yesterday stops teaching the dodge. It's easy to notice the change if there's a test scene with a known starting state. It's much harder if the only way to reproduce the issue is to play a campaign from the beginning.

A fixture is a known set of data, state and conditions for a test. A regression check detects behavior that used to work and no longer does.

## Build the smallest useful fixture

| Part | Example |
|---|---|
| Setup | One target, one attacker, 30 health and a known attack definition. |
| Action | Resolve an accepted attack for 12 unmitigated damage. |
| Assertion | Target health is 18 and the hit event appears once. |
| Negative case | Reject an attack while the ability is unavailable. |
| Cleanup | Reset all state and event subscriptions. |

Test the validator and the tool as well as the gameplay. For a data importer, include duplicate IDs, missing references, bad units and a rejected batch that leaves the original unchanged. For a preview, compare its output with the actual runtime rules under the same inputs when feasible.

Automated checks establish defined properties. They don't establish that a dodge feels good or that a player understands the warning cue. Use manual gameplay checks and player observation for those questions. Specify inputs, scene, build, expected result and failure evidence for manual checks.

Work with QA and engineering on scope, reliability and maintenance. See [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA\|acceptance criteria]], [[Game Design/Playtesting Iteration and Evidence/Playtesting Iteration and Evidence\|player research]] and [[Game Design/Technical Game Design/Technical Design Practicum\|Capacitor Lock]] for a small finite model.

## Test the contract from a minimal starting state

Suppose a pickup contains 5 items, and an inventory has space for only 3. The feature allows partial acceptance.

| Step | Expected result |
|---|---|
| Request 5 items | Inventory accepts 3. |
| Inspect inventory | 3 more items than before. |
| Inspect pickup | 2 remain. |
| Request the remaining 2 while inventory is full | Reject without consuming either item. |
| Free 2 spaces and retry | Accept 2, remove the pickup once. |

Repeat the case with an empty inventory, an invalid item ID, and two requests competing for the same pickup where the game supports that interaction.

An assertion should compare the relevant resulting state and reported outcome, not merely whether a function returned success. Verify unrelated state remains unchanged where the contract requires it. If a failure leaves state behind, the next test may give an incorrect result.

Automated rule checks cover the modeled behavior. A designer still needs to inspect pickup cues and feel in the actual game. See [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|Feature Contracts and Gameplay Interfaces]] and [[Game Design/Core Mechanics and Systems Design/Game Feel Practicum\|Game Feel Practicum]].

For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].
