---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/seeds-randomness-and-reproducibility/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on deterministic generation, random choices and reproducible failures.

A tester finds an extraction route that leads into an unreachable room. By the time engineering opens the level, it has generated a different route. The original failure is gone.

Reproducing the candidate is part of testing the system.

A seed initializes a pseudorandom number generator, which produces a sequence of values according to its algorithm. If the procedure, seed, inputs and relevant execution order are identical, a deterministic implementation can repeat its output. The seed alone doesn't guarantee the same world after a content update or a change in the generation algorithm.

## Save the inputs that matter

| Record | Why it matters |
|---|---|
| Seed and random algorithm | Helps repeat generated choices. |
| Generator and rules version | Identifies the procedure used. |
| Content library version | Identifies which modules and assets were available. |
| Designer parameters | Captures the configuration used. |
| World and player inputs | Captures prerequisites or state that affected generation. |
| Generated result or identifier | Useful when replaying the procedure isn't enough. |

Separate random streams when independent subsystems need stable outputs. A new decorative random draw shouldn't necessarily change the mission layout. Engineering needs to establish how those streams are initialized and whether changes elsewhere can affect them.

## Weighted choices

If a generator chooses from three equally eligible rooms with weights 2, 3 and 5, and selects proportionally to weight, the probabilities are 20%, 30% and 50%. Remove the room with weight 5 from eligibility, and the remaining probabilities become 40% and 60%.

That doesn't mean the final generated levels have those proportions. Validation, later constraints and repair can change the distribution. Record final output frequencies, not merely the configured weights.

Test a fixed collection of seeds when comparing versions. Also test new seeds so the team doesn't tune every setting around known examples. A given numeric seed may no longer produce comparable content after a version change, so inspect the actual generated differences.

See [[Game Design/Core Mechanics and Systems Design/Randomness Uncertainty and Fairness\|Randomness Uncertainty and Fairness]], [[Game Design/Procedural Content Design/Generation Validation and Repair\|Generation Validation and Repair]] and [[Game Design/Procedural Content Design/Playtesting Procedural Experiences\|Playtesting Procedural Experiences]].

[[Game Design/Mathematics for Game Designers/Probability and Random Events\|Probability]] and [[Game Design/Mathematics for Game Designers/Weighted Random Selection\|weighted selection]] establish the assumptions behind a draw. A known seed cannot substitute for checking the rule and the generator.

### Test weighted eligibility with fixed random values

A selector considers three eligible modules in a stable order, A, B and C, with weights two, three and five. It maps a random value u in the half-open interval from zero to one onto cumulative normalized weight intervals. A occupies [0, 0.2), B occupies [0.2, 0.5), and C occupies [0.5, 1).

| Fixed value | All modules eligible | C excluded |
|---:|---|---|
| 0.10 | A | A |
| 0.20 | B | A |
| 0.40 | B | B |
| 0.50 | C | B |
| 0.90 | C | B |

When C is excluded, the remaining weights are normalized again. A now occupies [0, 0.4) and B occupies [0.4, 1). The same random value can legitimately select different content when the eligible list changes.

The half-open intervals establish an explicit boundary policy. This fixture uses prerecorded values to test selection semantics rather than the quality of a pseudorandom number generator. Decide how zero-weight and empty eligible sets are handled. A selection cannot be made from a total weight of zero under proportional selection.

Record the ordered eligible IDs, weights and selected ID when investigating a reproduced result. A seed alone cannot explain a changed output if content identity, ordering or eligibility rules have changed. Preserve the version and relevant input state as part of the reproducibility contract.

## Separate layout variation from decoration

A room generator first chooses an approach, then a challenge, then an extraction. Suppose the decoration system begins requesting random numbers between each of those selections. Adding a new decorative object could now change the mission even with the same seed.

One option is to assign separate deterministic random streams to layout and decoration. The layout stream is consumed only by layout choices. Decoration can then change without affecting those choices, provided the input contract and implementation also remain the same.

Record enough information to reproduce a rejected candidate. For [[Game Design/Procedural Content Design/Procedural Content Design Practice Exercise\|Field Station]], a candidate ID identifies an exact combination, but the rules version determines whether it is valid. A seed identifies a sequence under a particular generator, not the meaning of every resulting room.

Use [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|Design Test Fixtures and Regression Checks]] and [[Game Design/Mathematics for Game Designers/Weighted Random Selection\|Weighted Random Selection]]. When upgrading a generator, decide whether existing saved worlds retain their actual layouts or must reconstruct them with their original version.

## Compare a stream change with a content change

Use a deliberately small fictional selector to isolate two sources of change. The stored layout stream contains the values 0.25 and 0.75 in that order. A draw selects index floor(value times eligible count), with zero-based indices. These values are prerecorded fixtures, not a production pseudorandom algorithm.

The first choice is an approach from Survey, Ravine and Cache. The second choice is a challenge selected from Gate and Patrol. In this fixture the selector is intentionally independent of the validator, so a selected combination may be rejected.

| Input or change | Selected result |
|---|---|
| Baseline: 3 approaches, 2 challenges | Survey, Patrol |
| Repeat same stream and input order | Survey, Patrol |
| Approach order changed to Cache, Ravine, Survey | Cache, Patrol |
| Challenge order reversed | Survey, Gate |

The same draws produce different content when the index-to-module mapping changes. A separate decorative stream does not change either selection if the layout stream and its eligible lists are unchanged. A shared stream that consumes a new decoration draw may change later selections even with identical eligible lists.

```text
Fixture: layout-01
Layout stream: [0.25, 0.75]
Approach order: Survey, Ravine, Cache
Challenge order: Gate, Patrol
Expected selected modules: Survey, Patrol
Rules version:
Content manifest:
```

For each production fixture, store the generator and rules versions, stable content identifiers, seed or random state, stream identity and order of draws where needed. If replay across engine versions or platforms is a requirement, verify it rather than assuming it follows from identical seeds.

When comparing revisions, first replay the original fixture on its original build to establish a baseline. Then replay with the new build. Test the output invariants separately. A different route may be an intentional result of new content. A route that cannot reach the objective is a failure regardless of whether the seed changed.

Use [[Game Design/Procedural Content Design/Playtesting Procedural Experiences\|Playtesting Procedural Experiences]] for the corresponding regression record.

## Compare final output frequencies with the proposed distribution

A fictional selector proposes modules A, B and C independently on each attempt with probabilities 50%, 30% and 20%. For a fixed player state, A and C always pass validation and B always fails. Assume fresh independent draws and no repair.

| Module | Proposal probability | Probability among accepted results |
|---|---:|---:|
| A | 50% | 5/7 |
| B | 30% | 0 |
| C | 20% | 2/7 |

The probability of accepting one attempt is 70%. If selection stops after two attempts, the probability that both fail is 9%. A fixed fallback F used only after both attempts fail therefore appears in 9% of completed generations. Across all completed generations, A appears in 65%, C in 26% and F in 9%.

The accepted-result proportions assume successful proposals only; the final proportions include fallback. Those are different denominators. The fallback may also represent a different gameplay experience from the ordinary candidates, so record it separately.

This calculation depends on constant eligibility and independent proposals. If failed attempts change the candidate list or trigger repairs, reconstruct the actual selection procedure before estimating the distribution.

See [[Game Design/Mathematics for Game Designers/Probability and Random Events|probability]] and [[Game Design/Procedural Content Design/Generation Validation and Repair|failure policies]].
