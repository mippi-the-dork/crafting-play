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

For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].
