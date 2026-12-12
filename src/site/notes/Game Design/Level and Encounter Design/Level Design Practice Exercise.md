---
{"dg-publish":true,"permalink":"/game-design/level-and-encounter-design/level-design-practice-exercise/","dg-note-properties":{},"title":"Level Design Practice Exercise"}
---

> **Status: Polished.** Original level design exercise for Crafting Play. Its paper rules and route calculations have been checked. It has not been validated with human playtests or a playable engine build.

Relay Annex builds on [[Game Design/Core Mechanics and Systems Design/Systems Design Practice Exercise\|Signal Station]], but the problem changes. Instead of choosing abstract cache actions, you're designing a small space with routes, an objective, a hazard and a detour. It's a new scenario with its own rules. Don't carry over Signal Station's resource values. The [[Game Design/Playtesting Iteration and Evidence/Playtesting Practice Exercise\|playtesting exercise]] uses this same paper game to compare two presentations of the route information.

## Design brief

A technician enters a damaged station to restore a relay before the storm arrives. They can cross an exposed yard or travel through a protected service hall. The optional storage room contains salvage. The technician must activate the relay and reach the exit.

The intended experience is choosing a route based on time, energy and the optional goal. In the paper version, the exposed crossing has a fixed energy cost. In the blockout version, you'll investigate ways of turning that cost into an observable spatial challenge.

## Paper layout

```mermaid
flowchart TD
    E["E: Entry"] --- J["J: Junction"]
    J --- Y["Y: Yard"]
    J --- H["H: Service hall"]
    Y --- R["R: Relay"]
    H --- R
    H --- S["S: Store"]
    R -->|Active relay| X["X: Exit"]
```

The diagram is schematic, not a scale drawing. The table defines the actual graph: E connects to J, J to Y and H, Y and H to R, H to S, and R to X. All connections are bidirectional except R to X, which ends the game. No other connections exist.

Start at E with 10 time units, 5 energy units, relay inactive and salvage uncollected. The maximum energy is 5. Travel costs apply in either direction where permitted.

| Connection | Time cost | Energy cost |
|---|---:|---:|
| E to J | 1 | 0 |
| J to Y | 1 | 0 |
| Y to R | 2 | 3 |
| J to H | 2 | 0 |
| H to R | 2 | 1 |
| H to S | 1 | 0 |
| R to X | 1 | 1 |

At R, activating the relay costs one time unit and no energy. It can only happen once and remains active when you leave. At S, collecting the optional salvage costs one time unit and no energy. It can only happen once. The exit is available only after relay activation. Entering X wins and ends play. Salvage is a separate optional achievement, not a win requirement.

Choose a legal action and pay its full costs before changing state. If you can't pay, nothing changes. You may end an action with zero time or energy. If no sequence of legal actions can reach the exit, you lose even if other actions are still legal. For a paper session, stop at that point if it can be established, or when the player chooses to give up or cannot perform another legal action. Record voluntary stops separately from known losses. All rules and costs are public.

## Verify the routes

Try the paper rules in the interactive model. Changing the starting time resets the attempt. Enable solution analysis to inspect remaining successful histories.

```play-lab
relay-annex
```


Remaining resources are listed as (time, energy).

| Route | Resources left | Salvage | Result |
|---|---|---|---|
| E, J, Y, R, Activate, X | (4, 1) | No | Win |
| E, J, H, R, Activate, X | (3, 3) | No | Win |
| E, J, H, S, Collect, H, R, Activate, X | (0, 3) | Yes | Win |
| E, J, Y, R, Activate, H, S, Collect, H, R, X | Impossible | N/A | Cannot pay all required costs |

The exposed route saves one time but consumes two more energy than the hall route. Neither is strictly better if reserves are considered separately. If the only goal is to win, both succeed. The store is accessible from the sheltered route within the budget. The return trip after reaching the relay from the yard cannot be completed within the original time budget.

Try to find other legal winning sequences and identify actions that are permitted but make victory impossible. A route graph alone doesn't establish solvability because travel consumes resources and the exit depends on objective state.

### Check a valid action that spends the winning margin

Take E to J, H and S, collect salvage, then return to H. At H you have 4 time and 5 energy, the relay is inactive and salvage is collected. Reaching R, activating and exiting costs exactly 4 time and 2 energy. The direct plan can still win.

Returning from H to J is legal and costs 2 time, but leaves only 2 time. Even the shortest route from J to an active exit costs 5 time while the relay is inactive. The player has entered a losing state despite having several legal actions left. Record the difference between an invalid action and a legal action that removes the last winning route.

Use [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability|Graphs Paths and Reachability]] to model remaining resources and objective state, not just room connections.

## Build the blockout

Use the character and camera from a prototype or an engine's basic controller. You can also draw it on graph paper with tokens if you don't have an engine yet.

| Area | Function |
|---|---|
| Entry | Establish the station and give the player a view or indication of the relay |
| Junction | Communicate the two approaches and their differences |
| Yard | Exposed route with a readable hazard and at least one opportunity to observe it |
| Service hall | Longer, sheltered route with more corners or distance |
| Store | An optional branch that returns to the hall |
| Relay | Required interaction and clear feedback when activated |
| Exit | Confirm the objective and allow completion |

Measure the controller before choosing dimensions. A starting target of twenty meters for a major crossing is simply a test value. Adjust the space to fit actual movement, camera and interaction behavior. See [[Game Design/Level and Encounter Design/Spatial Metrics and Gameplay Geometry\|spatial metrics]].

For the first digital version, represent each graph connection with its paper cost, charged once on crossing a clearly marked boundary in either allowed direction. A player should know the cost before committing, and invalid requests shouldn't charge resources. The paper time counter is an action budget, not elapsed real time. This keeps the digital rules comparable to the paper version.

Once that version works, test a second version in which the yard contains a visible scanner that only detects exposed players during its sweep. Decide whether detection consumes energy, time or both. Remove the original fixed energy charge if the scanner is replacing it. Define the scanner's states, warning and recovery before implementing it. The original paper route results no longer apply to this variant.

## Run the first tests

| Test | Expected |
|---|---|
| Reach junction | Both routes can be located and compared |
| Attempt exit with inactive relay | Rejected without resource deduction |
| Activate twice | Second request does not spend time |
| Collect salvage twice | Second request does not spend time or duplicate salvage |
| Finish with exactly zero time | Victory if the exit is reached with active relay |
| Attempt unpaid travel | No movement or resource change |
| Return from store | The hall remains accessible if the costs can be paid |

In a playtest, observe the first choice at the junction, whether the yard threat is understood, whether the player can identify the relay and whether the detour is understood as optional. Record their route and state changes.

## Change the layout, not the numbers

Keep the graph costs and rules the same. In one blockout, let the player see the yard before reaching the junction. In another, hide it around a corner until they approach the entrance. Compare what players know when they choose. Next, test a layout where the store entrance is easy to recognize from the hall against one where it requires exploration.

If players always choose the same route, don't automatically make it more expensive. First find out whether they noticed the alternatives and understood the costs. If the alternatives are clear but one has no useful role, return to [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs\|meaningful decisions]].

## Deliver the exercise

Save a layout, the progression graph, a metrics record, a short encounter specification, an annotated playtest record and at least one before-and-after blockout. Use [[Game Design/Level and Encounter Design/Level Design Documentation\|level design documentation]] and [[Game Design/Level and Encounter Design/Playtesting and Iterating on Levels\|level playtesting]] as guides. The goal is a playable level you can explain and improve, not a polished environment.

## Turn the paper exercise into a greybox handoff

The route table is a rule model, not a mandate that every route have the same length in the engine. After building the route, mark the points where travel starts and ends, the first point where the player can see the relevant cue and the point where the route actually becomes available.

| Fixture | Acceptance check |
|---|---|
| Start to junction | Both intended choices can be discovered |
| Route edge | Player can complete the segment with the approved controller |
| Relay interaction | Route eligibility changes only when the relay is confirmed |
| Return trip | The player can infer what changed without relying on memory alone |
| Exit blocked | No false completion or invisible passage |

Compare the measured travel time to the paper cost table. If they disagree, decide whether the paper model or the physical space needs revision. Do not quietly change a movement metric just to make one room fit. Use [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|Movement Metrics and Level Integration]] and [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|3Cs Specifications and Production]].

## Variant: shorten the time budget without changing the routes

Return to the original Relay Annex graph, costs and objective rules. Change only starting time from ten to eight units. Energy remains five. Salvage remains optional and the exit still requires an active relay.

Before enumerating the routes, predict which of the original direct approaches remain viable and whether collecting salvage is still possible.

> [!EXAMPLE]- Reveal the direct route comparison
>
> | Route | Time spent | Energy spent | Result with eight time |
> |---|---:|---:|---|
> | E, J, Y, R, Activate, X | 6 | 4 | Win, two time left |
> | E, J, H, R, Activate, X | 7 | 2 | Win, one time left |
> | E, J, H, S, Collect, H, R, Activate, X | 10 | 2 | Cannot win with salvage |
>
> Both direct approaches remain available. The cheapest winning route that collects salvage requires ten time, so the optional achievement is now impossible, not merely more demanding.

### Compare several budgets

Enumerate legal successful action sequences, including travel in either direction where permitted. Stop each sequence at the exit. Do not count rejected requests, voluntary stops or repeat activation and collection as additional paths. Every accepted action spends positive time, so this enumeration is finite.

| Starting time | Ordered winning sequences | Winning sequences with salvage |
|---:|---:|---:|
| 5 | 0 | 0 |
| 6 | 1 | 0 |
| 7 | 2 | 0 |
| 8 | 4 | 0 |
| 9 | 7 | 0 |
| 10 | 13 | 1 |

The counts include backtracking that remains affordable. They are counts of ordered action sequences, not distinct visual routes or probabilities of player behavior.

### Evaluate the design consequence

If the intended experience includes choosing whether to pursue the optional achievement, the eight-time variant removes that choice from every winning playthrough. Making the store more visible cannot restore feasibility. The designer needs to revisit the budget, the detour cost or the topology if that choice is important.

Test the original and revised budget separately. Verify that exact-cost exits remain legal and that an inactive relay cannot permit exit. In a playable version, investigate whether players can recognize the reduced margin before committing to the detour.

See [[Game Design/Level and Encounter Design/Critical Paths and Optional Exploration|optional exploration]] and [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability|state-based reachability]].

## Distinguish a legal move from a useful continuation

With starting time eight, take the route from Entry through Junction to Hall and Store. Inspect the solution analysis before collecting salvage. The optional achievement cannot be completed within this budget, even though visiting Store and collecting salvage are legal actions.

The analysis now identifies whether a winning continuation exists separately from whether a continuation with salvage exists. These are properties of the current state, not a rating of the route the player already took. Disable analysis for a test of unaided planning.


## Variant: preserve a winning continuation after an optional commitment

Return to the original ten-time, five-energy fixture. You reach Store through Entry, Junction and Hall, then collect salvage. At that moment you have five time and five energy remaining. The relay is inactive.

The remaining winning sequence is return to Hall, travel to Relay, activate it and exit. Its costs are five time and two energy. Any additional accepted action before that sequence finishes spends time that the plan cannot spare.

| State | Remaining time | Remaining energy | Minimum time to win |
|---|---:|---:|---:|
| Store after collection | 5 | 5 | 5 |
| Hall after returning | 4 | 5 | 4 |
| Junction after returning from Hall | 2 | 5 | 5 |

Now change only starting time to eleven. At Hall after collecting salvage and returning, five time remains. The direct continuation still costs four. The player has one unit of slack, but returning to Junction still spends two units and leaves three, insufficient for the five-unit winning continuation.

A resource margin is not necessarily an available alternative. An extra unit can absorb only actions or costs that fit within it. Before adding an optional detour, calculate the actual return commitment rather than treating any positive remaining budget as enough for exploration.

Test the two budgets in the existing Relay Annex model. Compare the remaining winning continuations at Store, Hall and Junction. Then build a greybox in which the player can recognize that the return to Junction is a costly commitment, without requiring them to memorize an invisible ledger. Keep the paper rules unchanged for this comparison.

See [[Game Design/Level and Encounter Design/Level Design Documentation|level documentation]] for recording the commitment and [[Game Design/Level and Encounter Design/Spatial Pacing and Intensity|pacing]] for evaluating repeated travel.
