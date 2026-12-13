---
{"dg-publish":true,"permalink":"/game-design/puzzle-design/puzzle-rules-constraints-and-solution-spaces/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on puzzle state, legal actions, constraints and solution verification.

A player pushes a box onto a plate. Does the door stay open after they move the box? Can two objects activate the plate together? Do heavy objects count differently from light ones? For generated puzzles, [[Game Design/Procedural Content Design/Rules Constraints and Content Grammars\|content constraints]] and [[Game Design/Procedural Content Design/Generation Validation and Repair\|validation]] apply similar reasoning to whole families of candidates.

Those aren't details to settle when the puzzle is being dressed. They're the rules players are trying to understand.

## Describe the state

A state contains enough information to determine the relevant options and consequences. For a small puzzle, that might mean the position of each object, the door's condition and which switches are active. If the same arrangement behaves differently depending on past actions, store the relevant history as part of the state.

A state transition is the result of applying an action to a state. Separate an invalid request from a valid action that happens to produce no useful progress. See [[Game Design/Core Mechanics and Systems Design/Mechanics Rules and Game State\|Mechanics Rules and Game State]].

| Term | Meaning |
|---|---|
| Initial state | The configuration before the player acts. |
| Legal action | An action permitted by the current rules. |
| Reachable state | A configuration that can be reached through legal actions. |
| Goal state | Any configuration satisfying the success conditions. |
| Dead end | A non-goal state from which success is no longer reachable under the current rules. |
| Solution path | A valid sequence of actions from the initial state to a goal state. |

## Check reachability independently of presentation

Consider a marker on A, B or C. The player can move along A-B-C, one step at a time. Reaching C wins. The shortest solution takes two actions. Walking from A to B and back to A is legal, but it hasn't changed the set of reachable states.

In a more complex puzzle, you can represent each distinct state as a node and each action as a directed connection. A breadth-first search explores states in increasing action count, which gives the shortest path by number of actions if each action has equal cost. If actions have different positive costs, use a suitable cost-based search instead.

Don't confuse several kinds of uniqueness. A puzzle might have one final arrangement but many legal routes to it. If you promise a unique solution, specify whether that means a unique arrangement, shortest action sequence or something else.

For a finite model with completely specified rules, exhaustive search can establish whether a goal is reachable. It doesn't establish that a person can discover the solution from the available evidence. For physics or large continuous systems, exhaustive enumeration may not be practical. Use bounded tests and state what they cover.

Try these ideas with [[Game Design/Puzzle Design/Puzzle Design Practice Exercise\|Switchyard Nine]], then use [[Game Design/Puzzle Design/Unintended Solutions and Puzzle Exploits\|Unintended Solutions and Puzzle Exploits]] to decide which legal alternate solutions to keep.

## Distinguish reachable goals from recoverable states

Consider a simple puzzle with a start room, a switch and a goal. From the start, the player can reach the switch, but they can also take a one-way drop into a chamber with no exit.

```mermaid
flowchart TD
    A["Start"] --> B["Switch"]
    B --> C["Goal"]
    A --> D["Dead end"]
```

The puzzle is solvable because at least one route reaches the goal. It isn't recoverable from every reachable state. A generator that only searches for one valid solution will accept this output.

For a finite state graph, find the states reachable from the initial state. Then search backward from all goal states along reversed legal connections. States found in the first search but not the second cannot reach a goal under the modeled rules.

If failure is an intended part of the puzzle, include the documented reset or retry policy in the analysis where appropriate. Don't silently treat reset as a normal solution step. See [[Game Design/Puzzle Design/Puzzle Failure Recovery and Reset\|Puzzle Failure Recovery and Reset]] and [[Game Design/Procedural Content Design/Generation Validation and Repair\|Generation Validation and Repair]].

### Check what the state representation leaves out

In Switchyard Nine, reaching E in Circle mode with no seals and reaching E in Circle mode with the southern seal collected are different states. Their legal movement choices may be identical, but the same route to the exit doesn't necessarily win from both.

Start at E in Circle mode. Ask what happens if the player toggles, moves to F, C, F and I. If the southern seal is already collected, that five-action sequence completes the puzzle. If not, the sequence reaches I with only one seal and play continues.

Now add a nine-action limit to the original exercise. The same location, mode and collected seals can have different prospects depending on how many actions remain. Include that remaining budget in the state when checking whether an attempt can still win. Don't reuse the unlimited-action graph to label every state recoverable.

The [[Game Design/Puzzle Design/Puzzle Design Practice Exercise#Verify the state model|Switchyard Nine state model]] and [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability|Graphs Paths and Reachability]] explain how to search the modeled states.

## Account for the next decision after a random outcome

A fictional puzzle has a limited number of actions remaining. One action can resolve in two different ways, changing the set of available moves. A path in a deterministic solution graph is no longer sufficient to describe the player's plan. The plan must also state what to do after each outcome.

| First result | Legal follow-up | Completion possible? |
|---|---|---|
| Bridge opens | Cross bridge | Yes |
| Bridge stays closed | Use alternate route | Yes |
| Both routes blocked | Reset (if permitted) | No, without reset |

Test the legal choices after each modeled resolution. If you record only successful paths, you won't discover that a plausible random outcome removed all progress opportunities. If probabilities matter, enumerate them where practical and distinguish completion probability from reachability. See [[Game Design/Theory/Case Studies/Upcoming Case Studies/Candy Crush Saga - Game Theory|the Candy Crush Saga case study]] for an illustrative calculation.

## Measure the distance to a goal from each state

A puzzle can have a reachable goal while offering several routes that differ greatly in their remaining cost. A single shortest solution from the initial state doesn't tell the designer what happens after the player makes a mistake.

For a finite deterministic puzzle with unit-cost actions, construct its directed state graph. Begin a breadth-first search at all reachable completed states and follow the reversed edges. The recorded distance is the minimum number of additional actions needed to reach a goal from each state.

```mermaid
flowchart TD
    A["Enumerate reachable states"] --> B["Record legal directed transitions"]
    B --> C["Reverse transitions"]
    C --> D["Search from all goals"]
    D --> E["Minimum remaining actions"]
```

A state without a recorded distance cannot reach a goal under the modeled rules. If the puzzle has an action budget, compare the remaining budget with the recorded minimum. The graph must contain any other state facts that affect legal actions or completion.

For a small example, A can reach B or C in one action. B can reach the goal in one action. C must return to A before it can reach the goal. The distances are two from A, one from B and three from C. With two actions remaining at A, choosing C is legal but removes the possibility of winning within the budget.

This is a useful distinction for designing recovery, hints and optional mastery conditions. It doesn't establish whether a player knows the optimal route. If actions have different costs, use an appropriate weighted search instead of treating every transition equally.

Apply the method to [[Game Design/Puzzle Design/Puzzle Design Practice Exercise|Switchyard Nine]] and compare the result with [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability|graph reachability]].

## Reusable worksheet: Puzzle recovery margin

[Download the puzzle recovery margin worksheet (CSV)](/downloads/puzzle-recovery.csv).

Open it in a spreadsheet application that supports CSV formulas. Keep the original row positions, edit the labeled input values in column B, and inspect the calculated results beginning at row 9. CSV does not preserve cell styles or validation; save a copy in your preferred workbook format before adding sheets or formatting. If your import treats formulas as text, use the formula bar to activate the trusted formulas in the output rows.

Use a verified shortest-path distance from the current state. This sheet does not enumerate states.

Use the default values as a small fixture before replacing them with values from your own project. These are illustrative assumptions, not measured player data.

## Distinguish an optimal solution from a unique completed state

Consider a finite deterministic puzzle with five states. At Start, the player may activate a left relay or a right relay for one action. Either relay permits a separate Finish action costing one action. The two routes reach the same completed state. There is also a Detour action from Start, which costs one action and leads to a state from which returning to Start costs one action. Completion ends the attempt.

| Route | Actions | Final state |
|---|---:|---|
| Left, Finish | 2 | Complete |
| Right, Finish | 2 | Complete |
| Detour, Return, Left, Finish | 4 | Complete |
| Detour, Return, Right, Finish | 4 | Complete |

Treat the detour as repeatable. Under a two-action limit there are exactly two successful sequences. Under a four-action limit there are four successful sequences of at most four actions. Without an action limit, there are infinitely many successful sequences because the detour can be repeated arbitrarily often before finishing.

The model has one completed state, two shortest action sequences and infinitely many unrestricted successful action sequences. These are different answers to the question of uniqueness. If the player needs to find any valid solution, the second relay need not be removed. If mastery requires a specific technique, an action-count threshold alone cannot distinguish the two relay routes.

When comparing solutions, specify whether you count terminal states, action sequences, minimum-cost routes or mechanically distinct strategies. Use [[Game Design/Puzzle Design/Unintended Solutions and Puzzle Exploits|unintended solutions]] and [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability|graph reachability]] to decide what to enumerate.
