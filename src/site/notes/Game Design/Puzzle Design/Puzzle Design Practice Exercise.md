---
{"dg-publish":true,"permalink":"/game-design/puzzle-design/puzzle-design-practice-exercise/","dg-note-properties":{},"title":"Puzzle Design Practice Exercise"}
---

> **Status: Polished.** Original paper exercise. Its finite-state model and worked solutions have been checked. It has not yet been tested with human participants.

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

Choose a cell using the movement buttons. The selected action limit resets the attempt. Solution analysis is optional.

```play-lab
switchyard-nine
```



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

### Check the remaining action budget at a decision

Follow A, D, G, H, E in the nine-action variant. Four actions have been spent, the southern seal is collected, and the player is at the switch in Circle mode. Five actions remain.

Toggling here, then moving F, C, F, I wins at the limit. Moving from E back to D instead spends one action without collecting the other seal or changing mode. There is no route to completion within the four remaining actions from D.

> [!NOTE] A valid move can end the attempt's prospects
> The move to D is allowed. It doesn't become an invalid move just because the remaining budget makes the puzzle impossible. Keep the legal action, the loss condition and the reset behavior separate.

This check assumes the nine-action variant, not the unlimited baseline. Use [[Game Design/Puzzle Design/Puzzle Rules Constraints and Solution Spaces|solution spaces]] to include the remaining budget when evaluating a state.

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

A solvable puzzle is not necessarily interesting. A longer solution is not necessarily harder in a useful way. Playtest the reasoning, not just completion. Patrick Traynor's GDC session [*System-Centric Puzzle Design in 'Patrick's Parabox'*](https://www.gdcvault.com/play/1034415/System-Centric-Puzzle-Design-in) discusses mechanic iteration and puzzle playtesting. See [[Game Design/Playtesting Iteration and Evidence/Prototype Validation\|Prototype Validation]].

## Generate a small family of valid layouts

Keep the baseline rules of Switchyard Nine, including the Circle starting mode and both seal locations. Change only the switch location. It can now be placed at B, D, E, F or H. The selected switch is the only cell where toggling is legal.

Before testing, define the generator contract. A valid layout must have a reachable completion state, and every reachable nonterminal state must have a route to completion under the unlimited-action rules.

Use the same breadth-first state search as the baseline. To find states with no route to success, reverse the legal transitions and search backward from every completed state. Compare that result with the states reachable from the start.

All five candidates meet the contract. Each has 60 reachable states, including two terminal goal states, no dead ends and a minimum solution length of nine actions. Only the number of shortest sequences varies.

| Switch position | Shortest sequences |
|---|---:|
| B | 3 |
| D | 3 |
| E (baseline) | 4 |
| F | 3 |
| H | 3 |

The comparison doesn't count invalid movement requests as actions.

The five layouts share the same shortest solution length, but the set of shortest sequences changes. A player might find the switch easier to notice or more convenient to reach in one version. Those differences are not captured by the shortest-path calculation.

Pick a layout, draw it on paper and hide the table of shortest solutions from the player. Compare their first attempts with the baseline. Preserve the same gate cues and seal rules so you're testing the switch location rather than changing the puzzle's visual language.

This is a small example of Highly Designed Proceduralism. The designer defines the core problem and selects what can vary. The generator has a bounded family of layouts and an explicit validation contract. It doesn't need to invent new puzzle rules each time.

See [[Game Design/Procedural Content Design/Generation Validation and Repair\|Generation Validation and Repair]], [[Game Design/Procedural Content Design/Designer Intent and Creative Control\|Designer Intent and Creative Control]] and [[Game Design/Puzzle Design/Puzzle Playtesting\|Puzzle Playtesting]].

## Variant: evaluate recovery margins for bounded attempts

Return to baseline Switchyard Nine, with the switch at E and the original gates and seal positions. Add an action limit of 10, 11 or 12. As in the existing nine-action variant, rejected requests do not consume actions and a completed run ends immediately.

Count every ordered legal action sequence that completes at or before each limit. Do not expand completed states. Unlike a count of states, this count includes different histories that reach the same state.

| Limit | Completing exactly at limit | Completing at or before limit | Circle-mode completions at or before limit |
|---:|---:|---:|---:|
| 9 | 4 | 4 | 0 |
| 10 | 0 | 4 | 0 |
| 11 | 108 | 112 | 0 |
| 12 | 32 | 144 | 32 |

The original nine-action minimum remains unchanged. A larger budget admits additional successful histories, including backtracking and, at twelve actions, a completion in Circle mode. This is a measure of the modeled solution space, not an estimate of success probability or human difficulty.

### Inspect the remaining margin

Follow A, D, G, H, E. The player has spent four actions, collected the southern seal and remains in Circle mode. The shortest remaining completion requires five actions.

Now move from E to D. This is legal, but the shortest remaining route from that new state requires six actions. The detour therefore costs two actions relative to the original optimal completion: one to leave E and one to return.

| Total action limit | Remaining after moving to D | Can still complete? |
|---:|---:|---|
| 9 | 4 | No |
| 10 | 5 | No |
| 11 | 6 | Yes |
| 12 | 7 | Yes |

> [!TIP] Define what mastery means
> A nine-action limit tests whether the player can execute a shortest sequence. An eleven-action limit allows this particular mistake to be corrected. Neither establishes the amount of reasoning a player needs.

Use a reverse search from completed states to calculate minimum remaining actions. Then enumerate bounded histories independently to check the completion counts. Verify the original four shortest sequences before using the modified budget.

See [[Game Design/Puzzle Design/Puzzle Rules Constraints and Solution Spaces|remaining-action distances]], [[Game Design/Puzzle Design/Puzzle Hint Systems|budget-aware hints]] and [[Game Design/Puzzle Design/Puzzle Failure Recovery and Reset|recovery design]].

## Inspect the budget margin without changing the rules

Enable solution analysis and choose an eleven-action limit. Follow A, D, G, H, E. Four actions have been spent and five remain necessary, leaving two spare actions. Move to D and inspect the new margin: zero. The move costs one action and increases the minimum remaining route by one.

The analysis now distinguishes remaining budget from spare actions after a shortest completion. Unlimited mode does not have a finite spare-action margin. Leave analysis disabled when testing whether a player can discover the solution independently.

## Exercise: remove a connection without introducing a dead end

Return to the unlimited baseline with the switch at E. Keep every other rule intact. In each separate variant below, remove exactly one normally open bidirectional connection. Do not remove all three together.

Before looking at the results, predict whether each modification changes the shortest solution, the number of shortest sequences or recoverability. Use the original 60-state, nine-action, four-shortest-sequence baseline as your control.

> [!EXAMPLE]- Reveal the verified results
>
> | Removed connection | Reachable states | Minimum actions | Shortest sequences | Dead ends |
> |---|---:|---:|---:|---:|
> | None | 60 | 9 | 4 | 0 |
> | A-B | 60 | 9 | 4 | 0 |
> | A-D | 60 | 11 | 8 | 0 |
> | E-F | 59 | 9 | 2 | 0 |
>
> Each variant retains two reachable completed states. Dead ends here exclude completed states and refer to the unlimited-action contract.

Removing A-B leaves the shortest solutions unchanged. Removing A-D increases the minimum by two actions while increasing the number of shortest sequences. Removing E-F reduces the number of shortest sequences and changes the reachable state count without increasing the minimum.

Now apply the nine-action limit to each variant. A-D makes completion impossible, whereas the other two modifications still permit completion. The unlimited recovery contract and the bounded mastery contract need separate checks.

The existing interactive exercise represents the baseline; use a paper grid or your own state model for these connection-removal variants. A route modification that preserves solvability does not necessarily preserve the intended experience. Ask what new decision the removed connection creates before choosing a variant for production.

Use [[Game Design/Puzzle Design/Unintended Solutions and Puzzle Exploits|alternate solution review]] and [[Game Design/Puzzle Design/Puzzle Difficulty and Sequencing|sequencing]] to evaluate the resulting differences.
