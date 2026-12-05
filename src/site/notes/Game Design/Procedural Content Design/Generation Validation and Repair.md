---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/generation-validation-and-repair/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on checking generated content and deciding what to do when it fails.

A generator places a mandatory objective behind a door without generating a way to open the door. The design team adds a repair that spawns a key beside the entrance. Now the mission is technically completable, but the intended search for the key disappears.

A repair has to respect the experience, not just remove the error.

## Check the output against the contract

| Check | Example |
|---|---|
| Structural validity | Every connection uses a compatible socket. |
| State reachability | Required objectives can be reached with available actions. |
| Resource validity | Costs, supplies and rewards stay within intended limits. |
| Sequence validity | Prerequisites appear before the activity that needs them. |
| Presentation requirements | Important clues and interactive targets can be perceived. |
| Runtime and performance | Content fits relevant memory, loading and generation budgets. |

Some of these can be automated with a rule model. Others require simulation, engine tests or human review. The validator's abstraction matters. A graph check may not detect a collision problem, and a simulation may not detect an unclear clue.

Generation, validation and repair are separate operations. Bound retries so an impossible constraint doesn't turn into an endless generation loop.

```mermaid
flowchart TD
    G["Generate candidate"] --> V{"Valid under rules?"}
    V -->|"Yes"| A["Accept"]
    V -->|"No"| B{"Retry or repair allowed?"}
    B -->|"Yes"| R["Repair or regenerate"]
    R --> V
    B -->|"No"| F["Report failure or use valid fallback"]
```

## Choose a failure policy

| Policy | What it does | Risk |
|---|---|---|
| Reject and retry | Discard the candidate and try another. | Slow or unbounded retries if few candidates qualify. |
| Backtrack | Undo earlier choices and try other options. | Search can become expensive. |
| Repair | Change the candidate to satisfy the broken rules. | May change pacing or bias which content appears. |
| Fallback | Use a known valid candidate for the relevant input. | Players may see it too often. |
| Fail explicitly | Stop and report that no valid output was found. | Runtime needs an appropriate player-facing response. |

Set an attempt or time budget. If no candidate meets the requirements, handle that state deliberately. Don't quietly relax a progression requirement in order to return something that looks valid.

Record the reason for rejection, any repair applied, and the final output. Revalidate after repair rather than assuming one fixed condition means the others still hold. If repairs are common, investigate which constraints and selection choices produce the failures.

See [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|Mechanic Specifications and System Validation]], [[Game Design/Puzzle Design/Puzzle Rules Constraints and Solution Spaces\|Puzzle Rules Constraints and Solution Spaces]], [[Game Design/Procedural Content Design/Seeds Randomness and Reproducibility\|Seeds Randomness and Reproducibility]] and [[Game Design/Procedural Content Design/Procedural Content Design Practicum\|Procedural Content Design Practicum]].

The [[Game Design/World Design and Environmental Systems/World Design Practicum\|Tidebreak Basin]] exercise gives a small weighted state graph for testing access and recoverability.

Use [[Game Design/Design Tooling and Data-Driven Design/Authoring Defaults and Validation Rules\|authoring validation]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|regression fixtures]] to test input data, generated output and repairs separately.
