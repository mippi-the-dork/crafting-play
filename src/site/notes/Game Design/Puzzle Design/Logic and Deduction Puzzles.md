---
{"dg-publish":true,"permalink":"/game-design/puzzle-design/logic-and-deduction-puzzles/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on designing puzzles around deductions from stated or discoverable constraints.

Three marked containers hold a key, a battery and a map. Each holds one item. The player knows the key isn't in the left container, the map is to the right of the battery, and the battery isn't in the middle container. That gives them enough information to eliminate possibilities instead of guessing.

## Work through the constraints

Name the containers L, M and R, ordered left to right.

| Constraint | Consequence |
|---|---|
| The battery isn't M. | Battery is L or R. |
| The map is to the right of the battery. | Battery cannot be R, so battery is L. |
| Each container holds exactly one item. | The key and map occupy M and R. |
| The key isn't L. | Already satisfied. |

The puzzle as written has two valid arrangements: battery, key, map and battery, map, key. The last clue is redundant. If the intent was to produce one answer, we haven't done that.

Change the last clue to "The key isn't in the right container." Now the key must be M, and the map must be R. All three constraints are satisfied.

Don't stop once you've found an answer. Check whether any other answers satisfy the rules.

## Think about the expected reasoning

A candidate is a possible value for a variable. Constraint propagation means eliminating candidates when another fact rules them out. Some puzzles require considering a hypothetical choice and following its consequences.

A solver can sometimes find a solution by trying every arrangement. That doesn't mean you have a good deduction puzzle. If you want players to derive the answer step by step, identify which information supports each intended deduction.

A clue can be redundant without being useless. It might confirm an inference or provide another route to an insight. But a clue that seems to matter and never does may create unnecessary work.

For a language-based problem, verify that the wording means what you intend. "Before" could refer to spatial order, chronological order or display order. Localization can change the constraints, so have the localized puzzle checked independently.

Use [[Game Design/Puzzle Design/Puzzle Rules Constraints and Solution Spaces\|Puzzle Rules Constraints and Solution Spaces]], [[Game Design/Puzzle Design/Puzzle Clue Design and Information\|Puzzle Clue Design and Information]] and [[Game Design/Puzzle Design/Puzzle Hint Systems\|Puzzle Hint Systems]] to formalize the puzzle and its assistance.

## Check the clue set, not just the answer

With the revised container puzzle, Battery must be left, Key middle and Map right. Remove one clue at a time and count the arrangements that still satisfy the remaining clues.

| Removed clue | Remaining valid arrangements |
|---|---:|
| No clue removed | 1 |
| Battery isn't middle | 2 |
| Map is right of Battery | 3 |
| Key isn't right | 2 |

These counts assume exactly one item per container. Each revised clue now contributes to the uniqueness of the answer.

A clue can still be worth keeping when it is logically redundant. It might establish the intended reasoning path or confirm an important inference. But you should know what happens when you remove it, especially if a generator chooses clues independently.

Write the correct arrangement, enumerate possible alternatives and inspect which clues eliminate them. If a puzzle is meant to be solvable without guessing, also trace what a player can deduce from the clues they have actually found. See [[Game Design/Puzzle Design/Puzzle Clue Design and Information\|Puzzle Clue Design and Information]] and [[Game Design/Puzzle Design/Puzzle Rules Constraints and Solution Spaces\|Puzzle Rules Constraints and Solution Spaces]].

## Exercise: count the valid arrangements

Use the original three-container puzzle. Let B, K and M stand for battery, key and map. Each row is a distinct left-to-right arrangement. Before looking at the answer, mark which rows satisfy both of these clues:

- The battery is not in the middle.
- The map is to the right of the battery.

There are $3! = 6$ arrangements when every item is distinct and each container holds exactly one.

| Arrangement | Valid? |
|---|---|
| B K M | |
| B M K | |
| K B M | |
| K M B | |
| M B K | |
| M K B | |

> [!example]- Show the reasoning
> Only B K M and B M K satisfy both clues. K B M fails the first clue. K M B fails the second. M B K fails both. M K B fails the second. The clue that the key isn't in the left container doesn't distinguish the remaining arrangements.
>
> Add the clue that the key isn't in the right container. B K M remains and B M K is eliminated. The puzzle now has exactly one valid arrangement.

If the lock accepts either of the first two assignments before giving the extra clue, the puzzle may be perfectly valid as an open-ended task. If the lock accepts only B K M, the player needs enough evidence to reject B M K. Otherwise they're guessing which of two valid configurations the designer had in mind.

### Check the number of solutions under partial information

Distinguish the full clue set from the set a player can find before operating the lock. If the discriminating clue is inside the locked container, the puzzle is circular unless another valid route makes it available. Test a player who bypasses optional rooms and one who encounters the clues in reverse order.

For a generated puzzle, enumerating all solutions is feasible for this tiny case. Larger puzzles may need a more efficient solver. Have the generator report zero solutions, one solution or multiple solutions according to the design contract. Uniqueness alone doesn't prove that the puzzle can be solved through an enjoyable reasoning process.

## Exercise: test a clue that is true but unhelpful

Use the revised three-container puzzle. Instead of giving every clue at the start, reveal that the map is to the right of the battery, then that the battery isn't in the middle. At that point there are two valid arrangements. The final clue that the key isn't on the right leaves one.

| Information available | Candidate arrangements |
|---|---:|
| No clues | 6 |
| Map right of battery | 3 |
| Battery not middle as well | 2 |
| Key not right as well | 1 |

If you exchange the final clue for the original clue that the key isn't on the left, the number remains two. Decide whether that clue is a useful confirmation or an unnecessary distraction. If it is the only remaining clue, the lock needs to accept both arrangements or the puzzle needs more evidence.

Use [[Game Design/Puzzle Design/Puzzle Clue Design and Information#Check whether the clues eliminate the alternatives|clue sufficiency]] to trace the information available before each commitment. Don't confuse the number of candidates with measured player difficulty.

## Distinguish a unique answer from a forced next deduction

Three switches each have a binary setting. Exactly one must be on, and switch A must be off. The valid assignments are now B alone on or C alone on. A third clue says B and C differ.

That third clue is true of both remaining assignments. It does not establish which switch should be on.

| Candidate | Exactly one on | A off | B differs from C |
|---|---|---|---|
| A only | Yes | No | No |
| B only | Yes | Yes | Yes |
| C only | Yes | Yes | Yes |

Replace the third clue with B is off and only C remains. The clue set now determines a unique answer under the stated rules.

However, a unique answer doesn't guarantee that the intended deduction sequence is available at every step. A larger logic puzzle might require comparing several clues before any individual value is forced. The designer needs to decide whether that kind of inference belongs at the current difficulty level.

When reviewing a puzzle, enumerate candidates consistent with the information available at each stage. A fact is forced if it has the same value in every remaining candidate. A clue that removes no candidates can still confirm a player's reasoning or establish a useful interpretation, but it should not be mistaken for additional logical constraint.

See [[Game Design/Puzzle Design/Puzzle Clue Design and Information|clue sufficiency]] and [[Game Design/Puzzle Design/Puzzle Difficulty and Sequencing|sequencing]].

```play-lab
clue-sufficiency
```

## Exercise: distinguish a redundant clue from a necessary clue

The candidate display now shows all three possible single-switch assignments, including those eliminated by the active clues. Enable A is off and B and C differ. Both clues eliminate A under the rule that exactly one switch is on. Neither eliminates B or C.

Disable A is off. The candidate set remains B and C. Enable B is off to force C. Now disable B and C differ: A becomes possible again. A clue can be redundant in one collection and necessary in another.

For a larger puzzle, remove each clue independently and enumerate remaining solutions. Record whether the clue is necessary for uniqueness, useful for an earlier deduction, or simply confirms a conclusion. Those are different jobs. See [[Game Design/Puzzle Design/Puzzle Clue Design and Information|clue design]].

## Verify that clues are available before their consequences are required

Four distinct symbols A, B, C and D occupy four positions from left to right. Each symbol occurs once. The designer supplies three clues: A is before B; C is immediately after A; D is before A.

There are 24 initial arrangements. The first clue leaves 12. Adding the second leaves three: D A C B, A C B D and A C D B. Adding the third leaves only D A C B.

| Available information | Valid arrangements |
|---|---:|
| None | 24 |
| A before B | 12 |
| Both first and second clues | 3 |
| All three clues | 1 |

Suppose the third clue is awarded after entering the unique correct arrangement at the lock. The complete clue set is sufficient, but the accessible clue set leaves three possible answers. If the lock accepts only D A C B, the player must choose among three arrangements without the final evidence.

Move the clue to an accessible location, accept all arrangements consistent with the available information if the design allows, or revise the puzzle so that a different available fact resolves the ambiguity. A solver that verifies only the full clue set will miss this problem.

Use [[Game Design/Puzzle Design/Puzzle Clue Design and Information|clue design]] and [[Game Design/Puzzle Design/Puzzle Rules Constraints and Solution Spaces|solution verification]] to record the clue availability state independently of the answer.
