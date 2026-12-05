---
{"dg-publish":true,"permalink":"/game-design/puzzle-design/logic-and-deduction-puzzles/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on designing puzzles around deductions from stated or discoverable constraints.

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
