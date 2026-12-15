---
{"dg-publish":true,"permalink":"/game-design/design-tooling-and-data-driven-design/design-test-fixtures-and-regression-checks/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Make design checks repeatable without confusing them with playtests.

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

Work with QA and engineering on scope, reliability and maintenance. See [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA\|acceptance criteria]], [[Game Design/Playtesting Iteration and Evidence/Playtesting Iteration and Evidence\|player research]] and [[Game Design/Technical Game Design/Technical Design Practice Exercise\|Capacitor Lock]] for a small finite model.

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

Automated rule checks cover the modeled behavior. A designer still needs to inspect pickup cues and feel in the actual game. See [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|Feature Contracts and Gameplay Interfaces]] and [[Game Design/Core Mechanics and Systems Design/Game Feel Practice Exercise\|Game Feel Practice Exercise]].

## Test the same behavior at different layers

A test for an attack can pass when called directly but fail during actual gameplay. Maybe the animation never sends the contact event. Maybe the collision query doesn't include the target.

| Layer | Example assertion |
|---|---|
| Rule | Damage 12 against 30 health leaves 18 |
| Integration | Valid contact reaches the damage owner once |
| Scene | Attack reaches the target using real collision |
| Manual playtest | The wind-up gives a readable dodge opportunity |

These tests answer different questions. A direct rule test is fast and precise, but doesn't prove the input, animation or collision path works. A full scene test catches more integration problems, but takes longer to set up and can be harder to diagnose.

> [!TIP] Make a failure useful
> Record the starting fixture, build, action, observed value and expected value. If randomness matters, record the seed and relevant inputs. A seed alone may not reproduce a run when event ordering changes.

Start by testing the smallest layer that owns the rule, then add scene coverage for the supported gameplay routes. Epic Games' [*Automation Test Framework* documentation](https://dev.epicgames.com/documentation/en-us/unreal-engine/automation-test-framework-in-unreal-engine) distinguishes several kinds of automated tests in Unreal Engine. Use [[Game Design/Technical Game Design/Debugging Gameplay Behavior\|debug traces]] and [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA\|acceptance criteria]] to connect the tests to a feature contract.

For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].

## Preserve a small set of integration fixtures

The relay from [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise#Production variant: take Signal Crossing into a playable build\|the Signal Crossing production variant]] needs more than a successful example in one test map. Keep a few known layouts and initial states so later changes can be compared against the same requirements.

| Fixture | Reason to keep it |
|---|---|
| Relay with one charge | Rejection provides a recoverable state |
| Relay with two charge | Valid completion spends charge once |
| Interruption path | Leaving range can cancel without a spend |
| Two independent relay instances | Authoring does not share state by accident |
| Broken exit reference | Invalid configuration can be identified |

Store expected behavior and the relevant configuration version with the fixture. Prefer maintained test tools and let the implementation owner and QA agree on how to execute checks. A functional regression can establish whether state changed correctly, but it cannot measure whether players enjoy the feature.

Content designers should be able to place a supported fixture or example without reconstructing the whole setup. Test this workflow along with the gameplay. See [[Game Design/Game Design Production and Collaboration/Feature Handoff and Release Readiness#Hand off the second placement\|the content authoring check]] and [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA#Exercise: build a relay acceptance matrix\|the acceptance matrix]].

## Copy-ready fixture manifest

```
Fixture identifier and version:
Rule or contract under test:
Starting data and world state:
Required objects and ownership:
Action sequence:
Expected state and observable feedback:
Forbidden side effects:
Reset procedure:
Random seed and relevant event order (if used):
Integration coverage still needed:
```

> [!NOTE] A fixture is not the whole game
> A room that proves a relay's spending rule does not prove that players can find the relay in the finished level. Keep the rule test and a representative route test.

## Test independent invariants as well as expected examples

A resource transfer moves units from a source inventory into a destination with limited capacity. The design allows partial acceptance. Example tests with known answers are useful, but several different starting conditions should also obey the same general rules.

For a valid request of q units, source quantity s and destination free capacity f, the accepted quantity is the minimum of q, s and f. All three are nonnegative integers in this model. The source loses exactly the accepted quantity, and the destination gains it.

| Source | Free capacity | Requested | Accepted |
|---:|---:|---:|---:|
| 8 | 3 | 5 | 3 |
| 2 | 9 | 5 | 2 |
| 8 | 9 | 5 | 5 |
| 8 | 0 | 5 | 0 |
| 0 | 9 | 5 | 0 |

Enumerate values from zero through five for each input. This produces 216 combinations. For each, verify that acceptance is bounded by the request, source and free capacity; neither inventory violates its limits; and total quantity is conserved. Use the explicit examples to anchor the intended behavior rather than relying on conservation alone. A system that always moves zero would conserve quantity but still be incorrect.

A fixture can check a relationship across many cases without requiring the designer to manually write each expected state. It remains a model of a particular contract, not proof of runtime behavior.

> [!TIP] Keep a failing input
> If a generated case exposes a bug, record the exact input and starting state. Add it to the permanent regression suite so future changes don't depend on rediscovering it.

See [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces|feature contracts]] for the distinction between all-or-nothing and partial transfers.

## Record the conditions that make a failing test reproducible

A generated encounter fixture fails once in 50 runs. Repeating the test with the same named encounter does not reproduce the failure because the generator selected a different enemy composition.

Capture enough information to recreate the relevant conditions. A seed may be useful, but it does not by itself guarantee identical results after a generator change or when other systems consume random values in a different order.

| Condition | Example |
|---|---|
| Fixture revision | encounter_test_v3 |
| Generator revision | composition_rules_v2 |
| Input and seed | budget 12, seed 42 |
| Resolved content | IDs and counts of selected enemies |
| Execution conditions | Starting state and relevant update ordering |
| Failure | Expected maximum 12, actual cost 13 |

Keep a fixed resolved fixture for the failing composition as well as the generated test. The resolved fixture isolates the downstream behavior, while the generated test can exercise the selection rules that produced it.

If a failure depends on timing, concurrency or another uncontrolled condition, record that limitation. A reproducible logical model and a nondeterministic runtime defect require different investigation methods.

The [same Automation Test Framework guide](https://dev.epicgames.com/documentation/en-us/unreal-engine/automation-test-framework-in-unreal-engine) documents engine-specific automation and recommends tests that do not assume a particular starting editor or game state. This supports the fixture isolation principle, not a guarantee of deterministic runtime execution.

A retry that passes should not erase the original failing evidence. Report the instability separately, then determine whether the fixture, the implementation or the execution environment is responsible.

See [[Game Design/Design Tooling and Data-Driven Design/Gameplay Debug Visualization|diagnostic recording]] for evidence that can help isolate the failure.

## Exercise: retain a generated failure

Record a fictional generator revision, seed, budget 12 and resolved encounter costs 5, 4 and 4. Predict the failure against the budget contract. Keep both the generated test and a fixed fixture containing those exact costs. Change the generator revision and repeat. Even if the same seed now produces a valid encounter, the fixed fixture should still report cost 13 and an excess of 1. Decide which layer should reject or repair the invalid composition before writing the expected result.
