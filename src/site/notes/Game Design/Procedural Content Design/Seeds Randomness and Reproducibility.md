---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/seeds-randomness-and-reproducibility/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on deterministic generation, random choices and reproducible failures.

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

## Separate layout variation from decoration

A room generator first chooses an approach, then a challenge, then an extraction. Suppose the decoration system begins requesting random numbers between each of those selections. Adding a new decorative object could now change the mission even with the same seed.

One option is to assign separate deterministic random streams to layout and decoration. The layout stream is consumed only by layout choices. Decoration can then change without affecting those choices, provided the input contract and implementation also remain the same.

Record enough information to reproduce a rejected candidate. For [[Game Design/Procedural Content Design/Procedural Content Design Practice Exercise\|Field Station]], a candidate ID identifies an exact combination, but the rules version determines whether it is valid. A seed identifies a sequence under a particular generator, not the meaning of every resulting room.

Use [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|Design Test Fixtures and Regression Checks]] and [[Game Design/Mathematics for Game Designers/Weighted Random Selection\|Weighted Random Selection]]. When upgrading a generator, decide whether existing saved worlds retain their actual layouts or must reconstruct them with their original version.
