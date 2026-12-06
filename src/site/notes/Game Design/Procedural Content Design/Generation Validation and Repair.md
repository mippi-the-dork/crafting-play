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
    G["Generate candidate"] --> V{"Valid<br/>under rules?"}
    V -->|"Yes"| A["Accept"]
    V -->|"No"| B{"Retry or repair<br/>allowed?"}
    B -->|"Yes"| R["Repair or<br/>regenerate"]
    R --> V
    B -->|"No"| F["Report failure<br/>or use valid fallback"]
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

See [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|Mechanic Specifications and System Validation]], [[Game Design/Puzzle Design/Puzzle Rules Constraints and Solution Spaces\|Puzzle Rules Constraints and Solution Spaces]], [[Game Design/Procedural Content Design/Seeds Randomness and Reproducibility\|Seeds Randomness and Reproducibility]] and [[Game Design/Procedural Content Design/Procedural Content Design Practice Exercise\|Procedural Content Design Practice Exercise]].

The [[Game Design/World Design and Environmental Systems/World Design Practice Exercise\|Tidebreak Basin]] exercise gives a small weighted state graph for testing access and recoverability.

Use [[Game Design/Design Tooling and Data-Driven Design/Authoring Defaults and Validation Rules\|authoring validation]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|regression fixtures]] to test input data, generated output and repairs separately.

## Keep a repair from destroying the intended challenge

In [[Game Design/Procedural Content Design/Procedural Content Design Practice Exercise\|Field Station]], a selected Locked Gate challenge requires a key. An approach without a key is invalid. If the generator automatically puts a key beside the gate, it solves the dependency but removes the reason to take the approach seriously.

| Repair candidate | Design effect |
|---|---|
| Select a compatible approach | Changes preparation activity. |
| Select another challenge | Changes the problem being solved. |
| Place a free key at the gate | May remove the intended preparation decision. |

No repair is automatically best. Identify which activities are pinned and which parts are allowed to change. If the key-search activity is protected, changing the challenge may also be unacceptable.

Log the original candidate, failing rules, repair choice and revalidated result. Keep the counts before and after repair separate. A validator that only reports final success hides how often the generator fails.

When repair is forbidden or no valid candidate exists, return a meaningful reason instead of just increasing the attempt budget. See [[Game Design/Procedural Content Design/Procedural Content Design Practice Exercise\|Procedural Content Design Practice Exercise]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|Design Test Fixtures and Regression Checks]].
