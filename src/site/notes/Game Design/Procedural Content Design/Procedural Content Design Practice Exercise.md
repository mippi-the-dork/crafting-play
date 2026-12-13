---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/procedural-content-design-practice-exercise/","dg-note-properties":{},"title":"Procedural Content Design Practice Exercise"}
---

> **Status: Needs Polish.** Original paper exercise for designing a small mission generator. Every candidate and selection policy has been checked. The activity has not yet been playtested with human participants.

## Field Station

A technician must reach an observation station, activate its beacon and extract. You want some variety in how the technician reaches the beacon and leaves. The beacon is an authored moment that always appears after the challenge and before extraction.

The generator chooses one module for each of three slots. All modules connect to their neighboring slots in this abstract model. The challenge is selecting compatible activities, not building physical geometry.

Draw this sequence on paper:

Entry, Approach, Challenge, Beacon, Extraction, Exit.

Entry, Beacon and Exit are fixed. Assign a pressure value of zero to those three. The beacon activation is always possible once the challenge is completed.

### Author the modules

| Approach | Code | Pressure | Grants |
|---|---|---:|---|
| Survey | S | 1 | Key |
| Ravine | R | 2 | Nothing |
| Cache | C | 0 | Supply kit |

| Challenge | Code | Pressure | Requires |
|---|---|---:|---|
| Locked gate | L | 2 | Key |
| Patrol | P | 3 | Nothing |
| Flooded passage | F | 2 | Supply kit |

| Extraction | Code | Pressure | Requires |
|---|---|---:|---|
| Bridge | B | 2 | Nothing |
| Tunnel | T | 1 | Key |
| Haul lift | H | 1 | Supply kit |

A module's requirement is checked against the item granted by the approach. Items are retained, not consumed. The technician starts with neither item. No module grants other items, and the fixed beacon adds no requirement. Each module is assumed completable if its requirement is satisfied. These rules model mission feasibility, not combat or movement execution.

### Set the contract

- [ ] Each slot contains exactly one module from its own list.
- [ ] Challenge and extraction requirements must be satisfied.
- [ ] The total pressure of the three selected modules must not exceed 5.
- [ ] The beacon remains between challenge and extraction.

Pressure is an authored estimate, not measured difficulty. The goal of the validator is to enforce the stated requirements, not prove that the resulting mission is enjoyable.

## Generate the candidates

There are 3 x 3 x 3 = 27 possible combinations.

Assign each module its zero-based index in its table. A candidate ID from 0 to 26 identifies a unique combination. Encode a combination as approach index times 9, plus challenge index times 3, plus extraction index. To decode an ID, find the matching combination or use integer division by 9 and 3 with remainders. For example, ID 23 means approach 2 (Cache), challenge 1 (Patrol), extraction 2 (Haul lift). This is an enumeration scheme, not a pseudorandom generator.

You can list candidates with pencil and paper or use a spreadsheet. Calculate pressure and check both item requirements independently. Don't stop checking at the first failure, since a candidate may violate several rules.

| ID | Candidate | Pressure | Result |
|---:|---|---:|---|
| 0 | S L B | 5 | Accept |
| 1 | S L T | 4 | Accept |
| 4 | S P T | 5 | Accept |
| 10 | R L T | 5 | Reject, both requirements unmet |
| 12 | R P B | 7 | Reject, over budget |
| 21 | C P B | 5 | Accept |
| 23 | C P H | 4 | Accept |
| 24 | C F B | 4 | Accept |
| 26 | C F H | 3 | Accept |

These are all seven accepted candidates plus two rejected examples. The complete enumeration yields:

| Check | Count |
|---|---:|
| Candidates | 27 |
| Accepted | 7 |
| Rejected | 20 |
| Challenge requirement fails | 12 |
| Extraction requirement fails | 12 |
| Pressure budget fails | 6 |

Failure counts overlap. There are 20 rejected candidates, not 30. Notice that no accepted candidate contains Ravine. Although the designer authored three approaches, one never appears in a valid mission.

## Compare two selection policies

Policy A builds the accepted list and selects one of its seven entries uniformly. Each appears with probability 1/7 if the selection is truly uniform.

Policy B selects an initial candidate ID uniformly from 0 to 26. If invalid, advance by one ID (wrap from 26 to 0) until a valid candidate is found. Stop after at most 27 checks. If none is valid, return an explicit failure. This deterministic search is a simple replacement policy rather than a local repair of a module.

| Accepted ID | Starting IDs resolving to it under Policy B |
|---:|---:|
| 0 | 1 |
| 1 | 1 |
| 4 | 3 |
| 21 | 17 |
| 23 | 2 |
| 24 | 1 |
| 26 | 2 |

ID 21 now receives 17 of the 27 possible starting IDs, or about 63%. Policy B always returns a valid candidate under the baseline contract, but it heavily favors one mission. Repeated valid output isn't necessarily good variety.

Under Policy B, candidate 21 receives 17 of the 27 equally likely starting IDs. A deterministic repair policy can create a strong selection bias even when the input IDs are uniform. The table above gives the exact counts.

```mermaid
xychart-beta
    title "Policy B selection counts"
    x-axis "Accepted ID" [0, 1, 4, 21, 23, 24, 26]
    y-axis "Starting IDs" 0 --> 20
    bar [1, 1, 3, 17, 2, 1, 2]
```

## Change one parameter

Lower the pressure budget from 5 to 4. The accepted list becomes IDs 1, 23, 24 and 26. The authored beacon still appears, but three valid missions disappear.

Restore the budget to 5 and find a way to make Ravine appear without allowing a missing item requirement. One option is to change its pressure to zero, making R P B valid because its total pressure becomes 5. That doesn't mean the Ravine activity is actually less demanding. You'd need to redesign or reevaluate it to justify that new value.

### Exercise: add a recovery requirement without adding another module

Return to the original Field Station contract. Keep the maximum pressure at five, the original module grants and requirements, and the three variable slots. Add one new condition: at least one selected module must have pressure zero. For this abstract variant, zero pressure is a required recovery classification, not proof of actual recovery time.

Predict the accepted candidate IDs and which approach families remain represented. Then compare the result with the baseline accepted set.

> [!EXAMPLE]- Reveal the expected results
>
> Only Cache has pressure zero in the original module tables. Therefore every accepted mission must contain Cache.
>
> The new accepted IDs are 21, 23, 24 and 26. The three accepted Survey combinations disappear. Ravine was already absent from the baseline accepted list.
>
> Four of the original 27 candidates now satisfy the complete contract, and 23 are rejected. The new requirement is not equivalent to lowering the pressure limit to four: candidate 21 has pressure five and still passes, while candidate 1 has pressure four but fails the recovery requirement.

The designer may have intended to preserve recovery without restricting the approach family. If so, the new condition exposes a limitation in the module library. Adding an appropriate recovery opportunity to another approach or introducing a dedicated recovery slot could support that intent, but each would change the model and need independent verification.

Compare a uniform selection from the four accepted candidates with the original seven-candidate policy. Explain which decisions and activities have disappeared. Do not describe the new output as automatically better merely because it satisfies an additional rule. In a greybox, check whether the selected zero-pressure module actually provides the intended opportunity and whether it occurs at a useful point in the mission.

## Test the output as a designer

Pick three accepted candidates that use different activities. Sketch one simple room or encounter for each module and walk through the missions. Ask whether the beacon has the breathing room it needs after each challenge. Are the two item-enabled routes different enough to change decisions?

Now inspect the generator's results rather than any one mission. Which authored content never appears? Which module combinations repeat? Can the designer explain why a candidate failed and change its conditions without breaking another constraint?

Use [[Game Design/Procedural Content Design/Rules Constraints and Content Grammars\|Rules Constraints and Content Grammars]], [[Game Design/Procedural Content Design/Generation Validation and Repair\|Generation Validation and Repair]], [[Game Design/Procedural Content Design/Meaningful Variation and Repetition\|Meaningful Variation and Repetition]] and [[Game Design/Procedural Content Design/Playtesting Procedural Experiences\|Playtesting Procedural Experiences]].

## Test the system when a designer edits a constraint

When the generator fails, it's tempting to raise the attempt limit. First check if the constraints still permit any valid output at all. Keep a fixture for a permissive configuration, one with only a single valid candidate and one where no candidate can satisfy the rules.

| Fixture | Expected behavior |
|---|---|
| Multiple valid candidates | Applies the declared selection policy |
| Exactly one valid candidate | Returns it if search policy reaches it |
| No valid candidates | Returns a readable failure or declared fallback |
| Identical inputs and seed | Repeats the result under the same implementation |
| Changed rule version | Records the version, does not assume old output remains valid |

A fallback is a design decision. If a failed generator silently returns a route that violates a required progression gate, the output is not acceptable just because it looks complete. See [[Game Design/Procedural Content Design/Parameterization and Designer-Facing Controls\|Parameterization and Designer-Facing Controls]] and [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA\|Acceptance Criteria and Working with QA]].

## Restore a missing approach through design, not relaxed validation

Keep the baseline pressure budget at 5 and give Ravine a key, retained just like the Survey key. In a playable version, the key could be recovered through a different activity, such as navigating the ravine rather than surveying the station. This is a hypothetical new module contract, not just a numerical adjustment.

| Result | Baseline | Ravine grants key |
|---|---:|---:|
| Valid Survey combinations | 3 | 3 |
| Valid Ravine combinations | 0 | 1 |
| Valid Cache combinations | 4 | 4 |
| Total valid combinations | 7 | 8 |

The added candidate is ID 10 (R L T). Its total pressure is 2 + 2 + 1 = 5, and both item requirements are met. Every original accepted candidate remains valid.

Now compare two policies. Draw uniformly from all eight valid combinations, or first draw uniformly from the three eligible approach families and then uniformly within that family's accepted combinations.

| Family | Uniform combination | Uniform family |
|---|---:|---:|
| Survey | 37.5% | 1/3 |
| Ravine | 12.5% | 1/3 |
| Cache | 50% | 1/3 |

The family-first policy makes the single Ravine combination appear frequently. Each Survey combination has probability 1/9, while each Cache combination has probability 1/12. This is an intentional change in the final distribution, not an improvement in the number of accepted candidates.

Choose a policy based on the variety you want the player to encounter. Test whether the new approach actually demands a different plan while preserving the authored beacon moment. See [[Game Design/Procedural Content Design/Meaningful Variation and Repetition\|Meaningful Variation and Repetition]] and [[Game Design/Mathematics for Game Designers/Weighted Random Selection\|Weighted Random Selection]].

## Exercise: compare a bounded replacement policy with the complete search

Return to the baseline Field Station contract. Keep all original module tables, the pressure budget of five and the original candidate IDs. Modify Policy B so that it checks at most three candidate IDs, including the starting ID. It still advances by one ID and wraps at 26. If no valid candidate is found within those three checks, return explicit failure rather than silently relaxing a rule.

Enumerate every starting ID. For each, record the first accepted ID, number of checks and whether the attempt failed. Compare the result with the original complete search.

> [!EXAMPLE]- Reveal the expected results
>
> | Final candidate | Starting IDs resolving to it |
> |---:|---:|
> | 0 | 1 |
> | 1 | 1 |
> | 4 | 3 |
> | 21 | 3 |
> | 23 | 2 |
> | 24 | 1 |
> | 26 | 2 |
> | Explicit failure | 14 |
>
> Thirteen of the 27 starting IDs succeed, and fourteen fail. Exactly seven succeed on the first check, four on the second and two on the third. The failed attempts all consume three checks.
>
> Candidate 21 represents 3/27 of all attempts and 3/13 of successful attempts. The original complete search assigns it 17/27 of all attempts. A smaller search budget changes both reliability and the distribution of successful results.

Now compare an approved fallback that returns candidate 0 whenever the bounded search fails. Under the unchanged baseline contract, every attempt produces valid content. Candidate 0 now appears for fifteen starting IDs, or 15/27. Keep the thirteen successful searches separate from the fourteen fallback results, even when both policies return the same candidate.

Before using this fallback with a changed contract, revalidate it. At pressure budget four, candidate 0 is invalid. The fallback cannot be treated as universally safe merely because it worked in the baseline.

The exercise demonstrates why attempt limits, replacement bias, failure reporting and fallback validity need separate tests. It does not measure the time required to generate geometry or the player's perception of repeated missions. See [[Game Design/Procedural Content Design/Generation Validation and Repair|failure policies]] and [[Game Design/Procedural Content Design/Playtesting Procedural Experiences|distribution and regression testing]].
