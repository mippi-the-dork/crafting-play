---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/generation-validation-and-repair/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on checking generated content and deciding what to do when it fails.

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
%%{init: {"flowchart":{"nodeSpacing":12,"rankSpacing":25,"padding":8}}}%%
flowchart TD
    G[Generate] --> V{Valid?}
    V -->|Yes| A[Accept]
    V -->|No| B{Retry allowed?}
    B -->|Yes| R[Repair or retry]
    B -->|No| F[Fail or fallback]
```

Check the resulting candidate again after each repair or regeneration. Any fallback must also satisfy the applicable rules.

### Validate again after each accepted repair

Imagine a generated route with a missing key, an extraction requirement and a pressure limit. A local repair inserts a key cache before the locked gate. The gate requirement now passes, but the cache adds two pressure units and occupies the only recovery space before the beacon.

The repair has solved one problem while potentially introducing two others. Validation needs to examine the resulting complete candidate, not just the rule that motivated the edit.

```mermaid
flowchart TD
    A[Validate candidate] --> B{All rules pass?}
    B -->|Yes| C[Accept]
    B -->|No| D{Repair available?}
    D -->|Yes| E[Apply bounded repair]
    E --> A
    D -->|No| F[Explicit failure]
```

The repair budget is part of the fixture. For example, allow at most two repair operations per candidate. If the second repair still leaves an invalid result, return failure or use a separately approved fallback. Do not keep alternating between removing and restoring a module indefinitely.

Record the original candidate, the violated requirements, each repair and the final result. A previously passing requirement must be checked again if the repair can affect it.

Test a candidate whose repair succeeds, one whose repair violates another rule and one where no permitted repair exists. The designer should be able to explain why the final output was accepted without assuming that the repair operation itself guarantees validity.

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

## Record why each candidate failed

In Field Station, candidate 10 selects Ravine, Locked Gate and Tunnel. It has pressure five, which is within budget, but the approach grants no key. Both the challenge and extraction fail their requirements. A single Boolean rejection doesn't tell the designer which combination caused the problem.

| Check | Candidate 10 |
|---|---|
| Local connection | Pass |
| Gate requirement | Fail, no key |
| Tunnel requirement | Fail, no key |
| Pressure limit | Pass, 5 |
| Beacon order | Pass |

If the approach isn't pinned, replacing Ravine with Survey creates candidate 1. Survey grants the required key and the new pressure is four. Both dependencies pass. If Ravine is pinned, replacing only the gate with Patrol still leaves the tunnel inaccessible and raises total pressure to six. The repair must be rejected after revalidation.

```mermaid
%%{init: {"flowchart":{"nodeSpacing":12,"rankSpacing":25,"padding":8}}}%%
flowchart TD
    A[Candidate] --> B[Check rules]
    B --> C{Valid?}
    C -->|Yes| D[Accept]
    C -->|No| E[Log failures]
    E --> F{Repair allowed?}
    F -->|Yes| G[Repair and retry]
    F -->|No| H[Conflict]
```

Track the number of attempts against a declared limit, including repeated candidates. If repair reaches an already visited state, stop or choose an unvisited candidate. A repair that alternates between two invalid layouts is still a failure even if each step fixes one of the previous problems.

Maintain separate totals for original passes, repaired passes, rejected candidates and fallback outputs. Keep the original candidate record so that the author who owns the module can reproduce the failure.

> [!tip] Validate the repaired output from the beginning
> A change to a room may repair a key dependency while invalidating the route, pressure, narrative order or another module's requirement.

The [[Game Design/Procedural Content Design/Rules Constraints and Content Grammars\|grammar exercise]] offers another small finite space for testing a failure policy.

## Measure what the repair policy selects

Suppose a generator produces 100 candidates of each of two room families. Family A passes validation 80 times and Family B passes 20 times. If you discard every invalid candidate, the accepted set contains 80% A and 20% B despite equal candidate counts.

| Family | Candidates | Accepted directly | Repaired successfully | Final accepted |
|---|---:|---:|---:|---:|
| A | 100 | 80 | 10 | 90 |
| B | 100 | 20 | 40 | 60 |

In the hypothetical repaired set, A represents 60% of accepted outputs instead of 80%. Repair changes the resulting distribution as well as the success rate.

Track the original family, final family and repair outcome when a repair can change the content category itself. A high acceptance rate doesn't prove that generated experiences match the intended distribution. Review actual accepted outputs for meaningful variation and challenge.

See [[Game Design/Procedural Content Design/Meaningful Variation and Repetition|meaningful variation]] and [[Game Design/Procedural Content Design/Playtesting Procedural Experiences|procedural playtesting]].

## Check whether a repair preserves the decisions that were pinned

Consider Field Station candidate 10: Ravine, Locked Gate, Tunnel. Its pressure is five but both item requirements fail. Under the baseline rules a replacement may change any unpinned slot, but the beacon and the pressure limit remain fixed. Define repair distance as the number of variable slots changed, with every changed slot costing one.

If no slot is pinned, candidate 1 (Survey, Locked Gate, Tunnel) is a valid one-slot repair. If Ravine is pinned, no valid repair exists anywhere in the baseline candidate space. If only Tunnel is pinned, candidates 1 and 4 are valid repairs; they change one and two slots respectively.

| Protected selection | Valid replacements | Minimum changed slots |
|---|---|---:|
| None | All seven baseline valid candidates | 1 |
| Ravine | None | Not feasible |
| Tunnel | 1, 4 | 1 |
| Locked Gate | 0, 1 | 1 |
| Locked Gate and Bridge | 0 | 2 |

The final row represents a designer changing the requested extraction from Tunnel to Bridge while retaining the original challenge. Count changes relative to the original candidate in every row, including that requested change. A different reference point would give a different repair distance.

A minimum-distance repair is not automatically the best design. Replacing an approach could remove a deliberately authored navigation activity, even if it changes only one slot. Establish which relationships are hard requirements before ranking permissible repairs. Return a conflict when the protected choices cannot coexist.

Use [[Game Design/Procedural Content Design/Procedural Content Design Practice Exercise|Field Station]] to enumerate the replacements and [[Game Design/Procedural Content Design/Procedural Content Authoring Tools|authoring tools]] to communicate the difference between an available repair and a requested change that cannot be satisfied.
