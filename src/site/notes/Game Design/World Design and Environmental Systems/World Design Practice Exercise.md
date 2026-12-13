---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/world-design-practice-exercise/","dg-note-properties":{},"title":"World Design Practice Exercise"}
---

> **Status: Needs Polish.** Original paper exercise on route graphs, gates, shortcuts and persistent world state.

## Tidebreak Basin

The player arrives by boat at a small industrial basin. Their goal is to activate a beacon and return to the dock. A pump drains the lower tunnel and opens the beacon's access gate. The ridge offers another route and a bridge that can be repaired.

Use paper tokens or a spreadsheet. The exercise uses a finite weighted graph, not actual geometry or player behavior.

## 1. Draw the places and connections

| ID | Place | Purpose |
|---|---|---|
| D | Dock | Start, return and recovery. |
| S | Square | Orientation and route choice. |
| M | Mill | Pump control. |
| R | Ridge | High route and bridge repair. |
| G | Gatehouse | Access to beacon. |
| B | Beacon | Objective. |

All movement edges are bidirectional while available. Costs are abstract travel units, not measured seconds.

| Edge | Cost | Condition |
|---|---:|---|
| D to S | 2 | Always |
| S to M | 2 | Always |
| S to R | 4 | Always |
| R to G | 2 | Always |
| G to B | 2 | Pump active |
| M to G | 2 | Pump active |
| M to R | 1 | Bridge repaired |

The initial map has these connections:

```mermaid
flowchart TD
    D[Dock] ---|2| S[Square]
    S ---|2| M[Mill]
    S ---|4| R[Ridge]
    R ---|2| G[Gatehouse]
    B[Beacon: initially inaccessible]
```

After repair, M and R connect for cost 1. When the pump is active, M and G connect for cost 2 and G and B connect for cost 2. The table is authoritative.

The complete route graph, including conditional connections. Edge labels are travel costs and access conditions. All open connections are two-way, and the table above is the authority.

```mermaid
flowchart TD
    D["Dock"] ---|"2"| S["Square"]
    S ---|"2"| M["Mill"]
    S ---|"4"| R["Ridge"]
    R ---|"2"| G["Gatehouse"]
    M ---|"2, pump active"| G
    G ---|"2, pump active"| B["Beacon"]
    M ---|"1, bridge repaired"| R
```

## 2. Define state changes

Track the player's location and three Boolean facts: P (pump active), Q (bridge repaired), L (beacon lit). Initially location D, all facts false.

- At M, activate the pump for cost 1 if P is false. Set P true.
- At R, repair the bridge for cost 1 if Q is false. Set Q true.
- At B, light the beacon for cost 1 if P is true and L is false. Set L true.
- All three changes persist and are irreversible in this exercise.
- Movement changes location only. Invalid moves or repeated actions are unavailable, not free state changes.
- The objective is complete when the beacon is lit and the player returns to D.

This distinguishes where an object is from whether it can be used. The map isn't enough to establish a route to B until the pump is active.

## 3. Compare journeys

Find a route to complete the objective with the lowest total cost. Then find a route that includes repairing the bridge. Record all travel and action costs.

> [!EXAMPLE]- Reveal the worked journey costs
>
> | Route | Cost |
> |---|---:|
> | D, S, M, activate pump, G, B, light beacon | 10 |
> | Return B, G, M, S, D | 8 |
> | Complete baseline objective | 18 |
> | D, S, R, repair bridge, M, activate pump, G, B, light beacon, G, M, S, D | 22 |
> | D, S, M, activate pump, G, B, light beacon, G, R, repair bridge, M, S, D | 20 |
>
> The 22-cost route repairs the bridge on the outbound journey. The 20-cost route repairs it on the return journey. Repairing the bridge doesn't have to be part of the mandatory objective. It can pay off later in play. From R to M the original shortest route costs 6 through S (before the pump) and afterward a repaired bridge costs 1. A player may value that even if it isn't necessary for the beacon.

## 4. Check every reachable state

Use a list of discovered states. Start with the initial state. For every state, add all new states reachable by one valid movement or action. Repeat until no new states appear.

For a weighted shortest route, track total cost and revisit a state if a cheaper path is found. Do not assume the path with the fewest edges is cheapest.

Check the following.

| Assertion | Expected |
|---|---|
| B reachable before pump | No |
| L true before pump | No |
| D reachable from every reachable state | Yes |
| Objective completion reachable from every reachable state | Yes |
| Lowest complete cost | 18 |
| Lowest complete cost with bridge repaired | 20 |

The 20-cost route shown above is a cheapest route with bridge repair. The graph can have other routes of equal cost. Record them if your search finds them.

## 5. Change the design

Try one variant at a time. Increase the cost of the lower tunnel. Change the bridge repair cost. Add a timed flood that can close a route.

The last variant requires extra rules for time, waiting, player position when a closure occurs and whether the beacon stays lit. Don't assume the baseline safety checks still apply. Make a new state model and check that the player can recover.

Use [[Game Design/World Design and Environmental Systems/World Topology and Spatial Organization\|topology]], [[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|persistence]] and [[Game Design/World Design and Environmental Systems/World Design Playtesting and Validation\|validation]] to prepare the model for a prototype. The [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Practice Exercise\|Gatehouse Watch]] exercise adds a separate NPC decision model inspired by the same basin without changing the route costs.

Build the locations in a greybox if you want to test travel time, hidden routes, landmarks, camera views, player understanding and whether the journey is interesting. The graph only proves the behavior of its defined rules.

### Exercise: increase the cost of repairing the bridge

Return to the original untimed Tidebreak Basin model. Change only the bridge repair action at R from cost 1 to cost 4. The repaired M-to-R connection still costs 1 per crossing. Pump activation, beacon activation and all other movement costs remain unchanged.

Predict the cheapest complete objective with and without a requirement to repair the bridge. Use the same initial state and completion condition. Do not introduce the repeating flood window from the following section.

> [!EXAMPLE]- Reveal the worked result
>
> The cheapest ordinary objective still costs 18. Repair is optional, and increasing its cost does not change the baseline route through the Mill and Gatehouse.
>
> A cheapest complete journey that also repairs the bridge now costs 23. One route is D, S, M, activate pump, G, B, light beacon, G, R, repair bridge, M, S, D. The original version of this journey costs 20. The additional repair cost is 3.
>
> The set of reachable states is unchanged because the action is still available under the same conditions and no deadline exists in this untimed model. The weighted cost of reaching some states changes.

The new repair cost affects more than the objective comparison. Before pump activation, traveling between M and R through S costs 6. Repairing the bridge and immediately using it costs 5, assuming the player is already at R. After pump activation the M-to-G-to-R route costs 4, so repairing for one crossing costs more than using the existing route. Repeated crossings can still justify the investment.

Try explaining the difference without showing the player exact travel units. Which environmental cues would help them understand the benefit of a permanent shortcut? Which future journeys make the repair relevant? Verify the graph result first, then use a playable prototype to determine whether players value that possibility.

## 6. Add a repeating flood window

Keep all baseline rules, including permanent pump activation and bridge repair. Introduce a clock that starts at 0. Every movement and interaction advances the clock by its stated cost. Waiting at any of the six places costs 1 and changes no other facts. These are abstract time units for this variant, not seconds.

Only the Mill-to-Gatehouse tunnel gains a new restriction. The pump must be active and the clock's phase, calculated as elapsed time modulo 6, must be 0, 1 or 2 when the player starts crossing. Phases 3, 4 and 5 block new crossings in both directions. Once a crossing starts, it completes at cost 2 even if the phase changes. The Beacon gate still requires the pump alone.

| Elapsed time in first cycle | Tunnel entry if pump active |
|---:|---|
| 0 | Allowed |
| 1 | Allowed |
| 2 | Allowed |
| 3 | Closed |
| 4 | Closed |
| 5 | Closed |
| 6 | Allowed again |

Give players a readable indication of the cycle at both ends. The model doesn't simulate hazards during a crossing. A version that does would need an explicit in-transit state and recovery rule.

### Trace a complete journey

| Action | Elapsed time | Location |
|---|---:|---|
| Start | 0 | Dock |
| Move | 2 | Square |
| Move | 4 | Mill |
| Activate pump | 5 | Mill |
| Wait | 6 | Mill |
| Move | 8 | Gatehouse |
| Move | 10 | Beacon |
| Light beacon | 11 | Beacon |
| Move | 13 | Gatehouse |
| Move | 15 | Mill |
| Move | 17 | Square |
| Move | 19 | Dock |

The pump becomes active at time 5, when the tunnel is closed for one more unit. Waiting until time 6 allows entry. On the return, time 13 has phase 1, so the tunnel is available.

### Check the expanded state space

Track location, pump, bridge, beacon and phase together. Absolute elapsed time isn't needed in the state identity because all new access rules repeat every six units. Keep accumulated cost separately when searching for a cheapest route.

| Assertion | Baseline | Timed variant |
|---|---:|---:|
| Reachable states | 34 | 204 |
| Reachable states without a path to completion | 0 | 0 |
| Minimum complete cost | 18 | 19 |
| Minimum complete cost with bridge repaired | 20 | 21 |

The timed variant can be solved by enumerating the reachable states and using a minimum-cost graph search. The trace shown above is one minimum-cost journey. To reproduce the 21-unit repair route, follow it until returning to the Gatehouse at time 13, then travel to the Ridge, repair the bridge, and return via the Mill and Square.

Try removing waiting from the model or changing which phase allows entry. Recalculate the reachable states and recovery routes rather than assuming the same results. Also try taking the high route when the tunnel closes. A shorter route on a static map isn't necessarily the cheapest route when departure time matters.

See [[Game Design/World Design and Environmental Systems/Time Weather and Environmental Cycles\|Time Weather and Environmental Cycles]], [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability\|Graphs Paths and Reachability]] and [[Game Design/World Design and Environmental Systems/Environmental Hazards and Conditions\|Environmental Hazards and Conditions]]. If you build a greybox, measure whether players understand the closing condition, recognize the alternate route and know they can finish a crossing they have already started.

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].


## Exercise: distinguish timed inconvenience from a progression failure

Use the baseline and repeating flood variants above. Keep the state and movement rules unchanged except where a row explicitly says otherwise. Treat completed objective states as successful states in the reachability graph; continuing to explore after completion is allowed for this enumeration.

Predict what happens if waiting is removed, or if the tunnel becomes available during only one phase, or during no phase at all. In each case, check both the minimum complete cost and whether every reachable state retains a path to a successful objective.

> [!EXAMPLE]- Reveal the graph search results
>
> | Variant | Reachable states | Minimum complete cost | Minimum with repair |
> |---|---:|---:|---:|
> | Untimed baseline | 34 | 18 | 20 |
> | Untimed, repair costs 4 | 34 | 18 | 23 |
> | Timed, original entry window | 204 | 19 | 21 |
> | Timed, no waiting action | 153 | 24 | 24 |
> | Timed, entry at phase 2 only | 204 | 23 | 23 |
> | Timed, tunnel never available | 204 | 24 | 24 |
>
> In all six variants, every reachable state has a path to a lit beacon and return to Dock. None permits reaching Beacon or lighting it before activating the pump. The high route remains available even when the lower tunnel never opens.

Removing waiting changes which phase and location combinations are reachable. Closing the tunnel permanently does not change the reachable state count in this timed fixture because waiting and the other connections still provide access to the same combinations. It does change the minimum cost.

Use the search to distinguish a route losing its value from the complete objective becoming impossible. If the intended activity requires using the tunnel, rather than merely lighting the beacon and returning, the objective predicate needs to represent that requirement. A passing test for the wrong objective can conceal a design defect.

See [[Game Design/World Design and Environmental Systems/World Design Playtesting and Validation|world validation]] and [[Game Design/World Design and Environmental Systems/Traversal Networks and Shortcuts|route value]] for the distinction between reachable objectives, useful connections and the experience of traveling through them.
