---
{"dg-publish":true,"permalink":"/game-design/design-tooling-and-data-driven-design/authoring-defaults-and-validation-rules/","dg-note-properties":{}}
---

> **Status: Under Review.** Give authors useful defaults and actionable errors.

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

For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].
