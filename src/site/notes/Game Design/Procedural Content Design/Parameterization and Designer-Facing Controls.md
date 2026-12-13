---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/parameterization-and-designer-facing-controls/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on exposing generation controls that are understandable, useful and testable.

A designer wants more opportunities to scout before combat. The generator has a dozen weights, three noise settings and a density value. Changing any of them affects the rooms, but none clearly addresses the requested change. [[Game Design/Game UX UI and Accessibility Design/Information Architecture for Games\|Information architecture]] helps organize controls according to the task rather than the underlying data.

The controls don't match the design task.

[[Game Design/Design Tooling and Data-Driven Design/Parameters Units and Tuning Ranges\|Parameter choices]] and [[Game Design/Design Tooling and Data-Driven Design/Data-Driven Gameplay Definitions\|definitions]] explain how to expose design intent and keep derived values consistent.

## Name controls for what they change

A parameter is an input to a procedure. It might be a numeric value, a category, a range, a set of allowed pieces or a rule switch.

| Parameter | Meaning to the designer |
|---|---|
| Required route length | Number of required connections or activity steps. |
| Branch count | Number of optional routes allowed in the structure. |
| Encounter budget | Maximum configured cost of threats for a particular space or sequence. |
| Recovery spacing | Required or preferred spacing of low-pressure activities. |
| Allowed module tags | Which content families may be selected. |
| Pinned content | Specific pieces or relationships that must survive regeneration. |

Explain the units, scope, default and limits. If two parameters interact, expose the relationship. A designer who asks for five branches within a three-room layout needs to know whether that setting is impossible, gets clamped or creates a different structure.

### Show why a slider can produce a discontinuous result

A fictional encounter generator can place one or two training drones. Each costs three pressure units. The designer's budget slider accepts integer values from zero to six, and there are no other constraints in this example.

| Budget | Maximum eligible drone count |
|---:|---:|
| 0 to 2 | 0 |
| 3 to 5 | 1 |
| 6 | 2 |

Increasing the budget from three to four changes nothing about the maximum eligible count. Increasing it from five to six introduces a new possibility. A continuous-looking control can govern a discrete selection space.

If at least one drone is mandatory, budgets zero through two produce no valid encounter. That should be visible in the preview rather than interpreted as an empty but successful combat room.

Show the accepted candidate count and the capacity that remains unused. If the designer expects a smooth change in intensity, a budget slider may be the wrong abstraction for this content library. Other controls might adjust the duration of an activity or the probability of choosing an eligible variant, provided the game supports those relationships.

Use boundary fixtures at two, three, five and six. Verify that the tool's displayed limits agree with the actual candidate set. The parameter contract should communicate what changes, what stays fixed and what happens when no output is possible.

## Make adjustment a useful loop

Provide a preview showing the output and relevant measurements. Let the designer hold the seed and inputs constant while changing one parameter. Then test across a larger collection of seeds to see whether the change affects more than one example.

Bounds protect the tool from unusable inputs. They don't replace checking that the output works. A legal value for each individual control can still produce an impossible combination.

Aim for a few meaningful high-level inputs with detail where the task requires it. Advanced controls can remain available without forcing every designer to understand the underlying algorithm.

Use [[Game Design/Procedural Content Design/Procedural Content Authoring Tools\|Procedural Content Authoring Tools]], [[Game Design/Procedural Content Design/Designer Intent and Creative Control\|Designer Intent and Creative Control]] and [[Game Design/Core Mechanics and Systems Design/Balancing and Tuning Mechanics\|Balancing and Tuning Mechanics]].

## Expose a useful pacing constraint instead of a mystery slider

[[Game Design/Procedural Content Design/Procedural Content Design Practice Exercise\|Field Station]] has a maximum total pressure of 5. A designer lowering it to 4 should see that the accepted candidate list shrinks from seven to four, not merely receive a less intense mission.

| Control | Preview or explanation |
|---|---|
| Maximum total pressure | Accepted count and rejected combinations. |
| Allowed approaches | Which challenge and extraction requirements remain satisfiable. |
| Pinned challenge | Compatible approach and extraction pairs. |
| Selection policy | Expected frequencies for the accepted output list. |

Show impossible configurations before attempting generation where the tool can establish them. A pinned Locked Gate with Cache as the only allowed approach is impossible under the baseline item rules, regardless of the pressure limit.

For a large generator, a complete count may be expensive. The tool can expose a bounded sample and label it as a sample rather than claiming an exhaustive result.

Work with tools engineering on responsive previews and the designer workflow. See [[Game Design/Design Tooling and Data-Driven Design/Authoring Defaults and Validation Rules\|Authoring Defaults and Validation Rules]] and [[Game Design/Design Tooling and Data-Driven Design/Designer-Facing Tool UX\|Designer-Facing Tool UX]].

## Give an encounter slider a contract

Imagine a designer-facing control named Threat Budget. It accepts values between 0 and 12, inclusive, and defaults to six. A skirmisher costs two budget units and a guard costs four. Budget limits the sum of placed enemies, not their actual combat difficulty. An additional constraint allows at most three enemies in this encounter because of space and readability.

| Setting | Intended rule |
|---|---|
| Units | Authored threat units |
| Range | Integers 0 to 12 |
| Default | 6 |
| Enemy cap | 3 |
| Zero | No enemies required |
| Unspent budget | Allowed |

A budget of six can produce three skirmishers or one guard and one skirmisher. A budget of one cannot purchase either enemy, so an empty encounter is legal under these rules. If another requirement mandates at least one enemy, the same value is invalid and the author needs an explanation.

For a budget of twelve, three guards fit both constraints. Six skirmishers have the same cost but violate the count cap. A control that reports only budget usage would conceal that failure.

### Parameter contract card

```text
Parameter name:
Player-facing consequence:
Unit and numeric type:
Legal range and default:
Meaning of zero:
Coupled constraints:
Unspent capacity policy:
Error and fallback behavior:
Boundary test values:
Preview properties:
```

Test -1, 0, 1, 6, 12 and 13. Verify that out-of-range inputs are rejected with a useful message, and that legal input doesn't imply a candidate exists if other constraints conflict. Link the preview to the actual generator and report accepted enemy count and used budget rather than displaying only the configured target.

Use [[Game Design/Design Tooling and Data-Driven Design/Parameters Units and Tuning Ranges\|Parameters, Units and Tuning Ranges]] for spreadsheet validation of the individual parameters. The generator still needs to test their combined effects.

## Interactive exercise: Filter before weighted selection

Three fictional room types have weights six, three and one. Toggle eligibility and compare the normalized probability of each remaining type. Ineligible candidates have effective weight zero.

```play-lab
eligible-weights
```

Disable Common: Rare becomes 75% and Special 25%. Disable all candidates: no sample is possible. A high configured weight does not override a hard constraint. A real generator may also need backtracking or repair when a locally eligible choice leaves no valid completion.

## Further reading

- Gillian Smith, Jim Whitehead and Michael Mateas, *Tanagra: A Mixed-Initiative Level Design Tool* (2010). [research group publication record](https://expressiveintelligence.github.io/publications/).

## Exercise: distinguish configured weight from accepted frequency

Enable all three rooms in the weighting exercise. Common, Rare and Special have probabilities 60%, 30% and 10%. Disable Common and the other two become 75% and 25%. Re-enable Common but disable Special: the two eligible probabilities become approximately 66.7% and 33.3%.

Now imagine that only half of Rare selections pass a later validation rule, while every Common and Special selection passes. With all three enabled, the expected accepted mass per independent proposal is 0.60, 0.15 and 0.10. Conditional on acceptance, the proportions are approximately 70.6%, 17.6% and 11.8%.

This additional calculation assumes independent proposals, constant acceptance probabilities and no repair. The interactive tool only demonstrates eligibility before sampling, not the later validation stage. Distinguish the two when evaluating whether a designer-facing weight produces the intended content frequency.

See [[Game Design/Procedural Content Design/Generation Validation and Repair|validation and repair]] and [[Game Design/Mathematics for Game Designers/Weighted Random Selection|weighted selection]].

## Show how one parameter changes the feasible range of another

A room authoring tool exposes minimum cover count and minimum enemy count. Each cover object consumes two placement units and each enemy consumes three. The room has twelve placement units. Assume the two object types use the same capacity, and no other spatial restrictions apply to this paper fixture.

| Minimum cover count | Remaining capacity after required cover | Maximum feasible minimum enemy count |
|---:|---:|---:|
| 0 | 12 | 4 |
| 1 | 10 | 3 |
| 2 | 8 | 2 |
| 3 | 6 | 2 |
| 4 | 4 | 1 |

Both controls may accept their own legal integer ranges. A minimum of three cover objects and three enemies is nevertheless impossible: it requires fifteen units. Two cover objects and two enemies require ten units, leaving two unused.

When a designer increases the minimum cover count while keeping a previously selected minimum enemy count, the tool should communicate the new feasible bound. It can retain the conflicting values and explain the conflict, or offer an explicit adjustment. Don't silently reduce an independently authored minimum. If the two controls are preferences rather than requirements, document which preference yields first and show the actual generated counts.

A capacity calculation is a necessary test, not proof that objects fit in the real room. Geometry, traversal and sightlines may impose additional constraints. When the preview cannot establish exact feasibility, distinguish an upper bound from a verified solution count.

Use [[Game Design/Design Tooling and Data-Driven Design/Designer-Facing Tool UX|tool UX]] and [[Game Design/Procedural Content Design/Rules Constraints and Content Grammars|constraint scope]] to specify the feedback and validation policy.
