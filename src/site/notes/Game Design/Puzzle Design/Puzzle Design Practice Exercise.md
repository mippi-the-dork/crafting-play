---
{"dg-publish":true,"permalink":"/game-design/puzzle-design/puzzle-design-practice-exercise/","dg-note-properties":{},"title":"Puzzle Design Practice Exercise"}
---

> **Status: Under Review.** Original paper exercise. The complete finite-state model and worked solutions have been checked. The exercise has not yet been tested with human participants.

## Switchyard Nine

A technician must collect two seals and reach the exit of a small switchyard. A central switch changes which gates are open. The challenge is to work out a route, not to move quickly.

Draw this grid on paper. Use one marker for the technician, two for the seals and one for the gate mode.

| | | |
|---|---|---|
| A (Start) | B | C (Seal) |
| D | E (Switch) | F |
| G (Seal) | H | I (Exit) |

### Rules

- Start at A in Circle mode, with neither seal collected.
- Move between orthogonally adjacent cells through open gates. Each move costs one action. No diagonal moves.
- All orthogonal connections are open except the four conditional gates in the table below. Gates work in both directions.
- At E only, you can spend one action to toggle the mode. You stay at E.
- Entering C or G collects its seal automatically. Each seal can be collected once, and remains collected even when the mode changes.
- Entering I without both seals does not finish the puzzle. Entering I with both seals completes it immediately. There are no further actions in a completed run.

A request to move through a closed gate or toggle away from E is rejected. It leaves the state unchanged and doesn't count as a legal action. The baseline has no action limit or cost for rejecting a request. Record the number of legal actions if you're trying to improve your route.

| Gate | Open in Circle mode | Open in Triangle mode |
|---|---|---|
| B to C | No | Yes |
| C to F | No | Yes |
| D to G | Yes | No |
| G to H | Yes | No |

Use symbols as well as labels to distinguish the two modes. All gate conditions are available to the player from the start.

Try the puzzle before reading the worked routes.

## Worked routes (spoilers)

> [!EXAMPLE]- Reveal two shortest routes
>
> The initial Circle mode allows the southern seal at G to be reached. The northern seal at C requires Triangle mode. To change modes, the player must visit E.
>
> | Action | Route A | Route B |
> |---:|---|---|
> | 0 | A, Circle | A, Circle |
> | 1 | D | D |
> | 2 | G (collect) | G (collect) |
> | 3 | D | H |
> | 4 | E | E |
> | 5 | Toggle to Triangle | Toggle to Triangle |
> | 6 | B | F |
> | 7 | C (collect) | C (collect) |
> | 8 | F | F |
> | 9 | I (complete) | I (complete) |
>
> Both routes end at I with both seals and Triangle mode. There are four shortest action sequences, not four different final arrangements. The four combinations come from choosing D or H between G and E, and B or F between E and C. After collecting C, go through F to I.

If you want to return to Circle mode before finishing, the shortest legal route takes 12 actions. Try finding one.

## Verify the state model

Represent a state with three fields: current cell, gate mode and the set of collected seals. There are at most 9 x 2 x 4 = 72 combinations, but not all are reachable. Each legal move or toggle is a directed connection to another state. Treat completed states as terminal.

A breadth-first search, starting with the initial state, gives these results:

| Property | Result |
|---|---:|
| Reachable states, including completed states | 60 |
| Distinct reachable completed states | 2 |
| Minimum actions to complete | 9 |
| Shortest action sequences | 4 |
| Minimum actions to complete in Circle mode | 12 |
| Shortest sequences ending in Circle mode | 32 |

To reproduce the checks, place the starting state in a queue with distance zero and one path. Remove the next state, apply every legal action, and record newly reached states with distance one greater. If another route reaches a state at its recorded shortest distance, add that route's path count. Don't expand completed states. Continue until no unvisited state remains.

These counts describe the model, not how people perform in a playtest.

## Change one rule

Disable the switch at E. Keep the starting mode, seal locations and gate conditions the same. C is now inaccessible, so the puzzle cannot be completed. The number of reachable states drops to 15 and there are no completed states.

Now restore the switch and introduce a limit of eight legal actions. A player who uses all eight without completing the puzzle loses the attempt and can restart. The original nine-action minimum makes that version impossible. Test a nine-action limit instead. It requires a shortest route, and 4 of the 11,832 legal action histories of length nine complete the puzzle. This is not an estimated probability of success.

## Run a small player test

Start with the baseline and let players inspect the whole grid. Record where they move, when they change modes and whether they understand what the switch changes. If they visit C's closed gates first, see whether the blocked movement communicates why it failed. Watch whether they try to return to G after changing modes.

The designer's question is whether the decision about when to collect each seal is interesting, not whether the player can count to nine. Try a second layout using the same rules, without giving the player the first solution again.

Use [[Game Design/Puzzle Design/Puzzle Rules Constraints and Solution Spaces\|Puzzle Rules Constraints and Solution Spaces]], [[Game Design/Puzzle Design/Puzzle Difficulty and Sequencing\|Puzzle Difficulty and Sequencing]], [[Game Design/Puzzle Design/Puzzle Failure Recovery and Reset\|Puzzle Failure Recovery and Reset]] and [[Game Design/Puzzle Design/Puzzle Playtesting\|Puzzle Playtesting]] to plan the next test.

## Review a new variant before adding it to the puzzle set

Choose one legal movement rule from the existing exercise and propose a change. Before making a bigger puzzle, identify what new decision the rule creates. Compare the original and modified state graphs from the same starting position.

| Comparison | What to record |
|---|---|
| Reachability | Is at least one goal state reachable? |
| Shortest solution | Number of legal actions in a shortest route |
| Recovery | Which reachable states cannot reach a goal? |
| Redundancy | Does the new rule create new choices or just extra steps? |
| Explanation | Can a player infer why the new action works? |

A solvable puzzle is not necessarily interesting. A longer solution is not necessarily harder in a useful way. Playtest the reasoning, not just completion. Patrick Traynor's GDC session *System-Centric Puzzle Design in 'Patrick's Parabox'* discusses mechanic iteration and puzzle playtesting. See [[Game Design/Playtesting Iteration and Evidence/Prototype Validation\|Prototype Validation]].

## Generate a small family of valid layouts

Keep the baseline rules of Switchyard Nine, including the Circle starting mode and both seal locations. Change only the switch location. It can now be placed at B, D, E, F or H. The selected switch is the only cell where toggling is legal.

Before testing, define the generator contract. A valid layout must have a reachable completion state, and every reachable nonterminal state must have a route to completion under the unlimited-action rules.

Use the same breadth-first state search as the baseline. To find states with no route to success, reverse the legal transitions and search backward from every completed state. Compare that result with the states reachable from the start.

| Switch position | Reachable states | Dead ends | Minimum actions | Shortest sequences |
|---|---:|---:|---:|---:|
| B | 60 | 0 | 9 | 3 |
| D | 60 | 0 | 9 | 3 |
| E (baseline) | 60 | 0 | 9 | 4 |
| F | 60 | 0 | 9 | 3 |
| H | 60 | 0 | 9 | 3 |

All five candidates meet the contract. The comparison includes both terminal goal states when counting reachable states. It doesn't count invalid movement requests as actions.

The five layouts share the same shortest solution length, but the set of shortest sequences changes. A player might find the switch easier to notice or more convenient to reach in one version. Those differences are not captured by the shortest-path calculation.

Pick a layout, draw it on paper and hide the table of shortest solutions from the player. Compare their first attempts with the baseline. Preserve the same gate cues and seal rules so you're testing the switch location rather than changing the puzzle's visual language.

This is a small example of Highly Designed Proceduralism. The designer defines the core problem and selects what can vary. The generator has a bounded family of layouts and an explicit validation contract. It doesn't need to invent new puzzle rules each time.

See [[Game Design/Procedural Content Design/Generation Validation and Repair\|Generation Validation and Repair]], [[Game Design/Procedural Content Design/Designer Intent and Creative Control\|Designer Intent and Creative Control]] and [[Game Design/Puzzle Design/Puzzle Playtesting\|Puzzle Playtesting]].
