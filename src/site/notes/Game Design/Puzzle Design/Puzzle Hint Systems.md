---
{"dg-publish":true,"permalink":"/game-design/puzzle-design/puzzle-hint-systems/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on optional guidance that helps players recover without unnecessarily solving the puzzle for them.

Someone's been looking at the right door for several minutes. They know it needs power, but they haven't realized that two sockets share the same circuit. A message telling them to "find a power source" isn't useful. They already know that. [[Game Design/Game UX UI and Accessibility Design/Cognitive Load and Attention\|Cognitive load]] helps identify whether a player needs a reasoning hint or a more readable presentation of information they already have.

The hint needs to address the missing piece of understanding.

## Design a hint ladder

A hint ladder is a sequence of increasingly specific guidance. The player chooses how far along it to go. For the circuit example:

| Level | Hint |
|---|---|
| Orientation | Inspect both sides of the power panel. |
| Relationship | The diagram connects the two sockets to the same circuit. |
| Rule reminder | Either socket can power the door, but only one can be active at a time. |
| Next action | Try moving the battery from the lift socket to the door socket. |
| Solution | Give the full sequence, if requested and appropriate. |

Not every puzzle needs every level. The earlier hints should help someone continue thinking, not merely repeat the objective or tell them a position they can already see.

## Base the hint on the current state

A canned hint telling someone to place an object on a switch may be wrong if they've already done that. Check the player's actual progress against the conditions the hint assumes. In a multi-solution puzzle, guidance should be valid for the current arrangement or clearly explain how to return to a known state.

Make hints available on demand when possible. Time-based prompts can help some players, but time spent looking at a puzzle is not evidence of being stuck. They may be planning, away from the controls or using an accessibility tool. Let them disable or delay unsolicited help.

Write short hints with a clear referent. Test whether they reveal enough to produce a useful next action. A hint that names a different object than the player-facing UI introduces another problem.

If players regularly need the first hint to recognize a required object, fix the object or presentation rather than treating the hint as the solution to that design problem.

See [[Game Design/Puzzle Design/Puzzle Clue Design and Information\|Puzzle Clue Design and Information]], [[Game Design/Puzzle Design/Puzzle Playtesting\|Puzzle Playtesting]] and [[Game Design/Puzzle Design/Puzzle Accessibility\|Puzzle Accessibility]].

## Give a hint for the player's current state

In [[Game Design/Puzzle Design/Puzzle Design Practice Exercise\|Switchyard Nine]], a player who hasn't collected either seal might need help recognizing that Circle mode leaves the southern seal accessible. A player who already has that seal needs a different hint.

| Current state | Possible next hint |
|---|---|
| Circle, neither seal | Check which seal can be reached in Circle mode. |
| Circle, southern seal collected | Inspect the switch. |
| Triangle, southern seal collected | Check which northern gates are now available. |
| Both seals collected | Find an open route to the exit. |

These hints assume the baseline puzzle and unlimited actions. They don't claim to provide the shortest route from every cell. If the player has used a different collection order, evaluate that state rather than selecting a message from an assumed walkthrough.

A solver can find a legal next step, but a useful hint may instead identify the relationship that player hasn't noticed. Offer a direct next action only when the requested assistance calls for it.

See [[Game Design/Puzzle Design/Puzzle Clue Design and Information\|Puzzle Clue Design and Information]] and [[Game Design/Puzzle Design/Puzzle Design Practice Exercise\|Puzzle Design Practice Exercise]].

## Give the smallest hint that repairs the missing knowledge

A player might need to know where to look, which relationship matters or how to carry out a step. Those are different hints. In Relay Workshop, a first hint could point out the load labels. A stronger one could ask what the active loads add up to. Only the last hint needs to identify a valid combination.

After a hint, offer another situation that uses the same rule without the hint. Don't count completing the suggested move as independent understanding. See [[Game Design/Core Mechanics and Systems Design/Player Learning and Mental Models\|Relay Workshop]] and [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding\|Testing Player Understanding]].

## Further reading

- Randy Smith, *Helping Your Players Feel Smart: Puzzles as User Interface*, GDC (2009).
