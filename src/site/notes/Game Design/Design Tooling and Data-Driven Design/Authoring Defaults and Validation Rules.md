---
{"dg-publish":true,"permalink":"/game-design/design-tooling-and-data-driven-design/authoring-defaults-and-validation-rules/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Give authors useful defaults and actionable errors.

An encounter spawner has a minimum wave size of 6 and a maximum of 3. Both fields may individually be within their allowed ranges, but the combination doesn't make sense.

Validation checks whether data satisfies a contract. Checking one value at a time is only part of the job.

## Separate validation types

| Check | Example |
|---|---|
| Type | Spawn count is an integer. |
| Range | Count is between 0 and 20. |
| Relationship | Minimum count is no greater than maximum count. |
| Reference | Enemy definition exists. |
| Context | The spawn location supports the selected movement type. |
| Global | Every mandatory objective is reachable under the applicable rules. |

Defaults should produce a meaningful starting configuration. Don't assume default validity ensures every copied or edited configuration is valid. Run checks at import, while authoring where practical, and at the appropriate build or test stage.

Use errors for cases the system cannot accept, warnings for suspicious but permitted cases, and ordinary information for useful observations. Include the object, field, actual value, expected rule and a suggested correction when one is clear.

The tool shouldn't silently change the designer's intent. Automatically repairing a reversed minimum and maximum might hide a real misunderstanding. Offer an explicit fix or report why the import was rejected.

Use [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|fixtures]] to test the validator itself. [[Game Design/Procedural Content Design/Generation Validation and Repair\|procedural validation]] extends the same idea to generated content, and [[Game Design/Design Tooling and Data-Driven Design/Designer-Facing Tool UX\|tool UX]] covers how authors experience these checks.

## Validate a definition at the point where it becomes usable

A spawn definition contains an enemy ID, a minimum and maximum count, and a spawn interval in seconds. An editor can check the local values while an author types, but it may not know whether the chosen enemy fits the level yet.

| Stage | Example check |
|---|---|
| Edit | Minimum and maximum are nonnegative integers in the supported range. |
| Apply | Minimum is not greater than maximum and interval is positive. |
| Place in level | Spawn points support the enemy's collision and movement requirements. |
| Build | Required referenced definitions are available in the intended build. |

Choose when an error needs to block saving or publishing. An incomplete draft might be acceptable in the editor. An invalid definition that the running game is about to consume is a different problem.

Report the first actionable reason without hiding independent failures. For example: Wave_05, minimum count 6 exceeds maximum 3. Never silently swap the numbers just to make the validator pass. The intended minimum might really be 2.

Test the validator with valid boundaries, invalid relationships and missing data. See [[Game Design/Design Tooling and Data-Driven Design/Data-Driven Gameplay Definitions\|Data-Driven Gameplay Definitions]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|Design Test Fixtures and Regression Checks]].

## Make warnings actionable without stopping exploration

A patrol author places 12 guards in a small room. The game supports that number, but the encounter may be hard to read. That's different from a reference to an enemy definition that doesn't exist.

Don't put those two conditions behind the same red error icon.

| Diagnostic | Authoring behavior |
|---|---|
| Enemy ID missing | Block activation or publishing |
| Guard capacity exceeds measured safe limit | Block or require a supported fallback |
| Guard count exceeds recommended density | Warn, allow deliberate exception |
| Guard count differs from preset | Inform, no action required |

A good warning explains what the tool knows and what it doesn't. If it only knows the count, don't claim the fight will be unfair. Show the count, the recommended threshold and a way to inspect the room.

> [!TIP] Separate defaults from constraints
> A default count of 4 isn't a maximum. A designer should be able to build an unusual encounter without fighting a tool, provided it remains inside the supported rules.

Track acknowledged warnings against the rule and relevant data revision if your team supports exceptions. Changing the affected data should trigger another evaluation. Don't hide all future warnings just because one was intentional.

Use [[Game Design/Technical Game Design/Performance-Aware Gameplay Design\|measured runtime limits]] and [[Game Design/Level and Encounter Design/Encounter Design and Composition\|encounter design]] to decide which rules belong in a validator and which need review.

For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].

## Validate the dependencies affected by a change

A designer edits a weapon definition from a range of 20 meters to 12 meters. The new value is inside the allowed tuning range. Several enemies use that weapon, however, and one encounter expects the enemy to threaten a platform 16 meters away.

The definition passes its local numeric rule but may no longer satisfy a dependent encounter contract. That doesn't make the new weapon range inherently invalid.

| Validation scope | Example check |
|---|---|
| Field | Range is a finite positive number |
| Record | Preferred distance does not exceed usable range |
| Reference | Enemy refers to an existing weapon |
| Dependent content | Required encounter target is within the authored threat range |

A tool can evaluate affected dependents using a reference graph. If the graph contains a weapon, three enemies that use it and five encounters that place those enemies, inspect the reachable dependents instead of checking only the changed weapon. Deduplicate encounters reached through several enemies.

> [!WARNING] A warning is not proof of a broken encounter
> Actual reachability may depend on movement, collision and AI behavior. A static check can identify a suspicious relationship without establishing how the finished encounter plays.

Test a change to an unrelated weapon as a negative case. Its edit shouldn't create warnings for encounters that don't reference it. Test a shared dependency used in more than one place and ensure the report identifies each affected encounter once. If reference indexing is incomplete, report that limitation rather than claiming a clean result.

Use [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration|stable references]] to maintain the dependency information and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks|regression fixtures]] to cover the supported checks.

## Interactive exercise: validate an authored definition

A fictional ability definition contains a minimum, maximum, default value and required reference. This project's policy blocks inverted ranges, defaults outside valid ranges and missing references. A default exactly on a valid boundary produces a warning, not an error.

```play-lab
authoring-validation
```

Try minimum 3, maximum 12 and default 8. Then move the default to 12, remove the required reference, and invert the range. Notice how the diagnostics identify the actual problem rather than merely reporting invalid content. An inverted range makes the default comparison meaningless, so this model avoids reporting a second derived range error. The policy is intentionally small; production validation also needs stable references, context, units and meaningful authoring guidance.

## Show the supported range before the author publishes

The validation exercise now shows a number line for the configured range and default. An inverted range is marked as invalid rather than drawn as a meaningful interval.

Set minimum to 3, maximum to 12 and default to 8. Move the default to 12 and inspect the boundary warning. Move it to 13 and inspect the error. Remove the required reference while the range is valid: the numeric values can be correct while the definition is still unusable.

A production tool should identify the field and explain the correction without changing the authored value silently. If an automatic repair is offered, make its consequences visible and reversible. See [[Game Design/Design Tooling and Data-Driven Design/Designer-Facing Tool UX|tool UX]].
