---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/world-design-practicum/","dg-note-properties":{}}
---

> **Status: Under Review.** Original paper exercise on route graphs, gates, shortcuts and persistent world state.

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

```text
D --2-- S --2-- M
        |
        4
        |
        R --2-- G        B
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

| Route | Cost |
|---|---:|
| D, S, M, activate pump, G, B, light beacon | 10 |
| Return B, G, M, S, D | 8 |
| Complete baseline objective | 18 |
| D, S, R, repair bridge, M, activate pump, G, B, light beacon, G, M, S, D | 22 |
| D, S, M, activate pump, G, B, light beacon, G, R, repair bridge, M, S, D | 20 |

The 22-cost route repairs the bridge on the outbound journey. The 20-cost route repairs it on the return journey. Repairing the bridge doesn't have to be part of the mandatory objective. It can pay off later in play. From R to M the original shortest route costs 6 through S (before the pump) and afterward a repaired bridge costs 1. A player may value that even if it isn't necessary for the beacon.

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

Use [[Game Design/World Design and Environmental Systems/World Topology and Spatial Organization\|topology]], [[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|persistence]] and [[Game Design/World Design and Environmental Systems/World Design Playtesting and Validation\|validation]] to prepare the model for a prototype. The [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Practicum\|Gatehouse Watch]] exercise adds a separate NPC decision model inspired by the same basin without changing the route costs.

Build the locations in a greybox if you want to test travel time, hidden routes, landmarks, camera views, player understanding and whether the journey is interesting. The graph only proves the behavior of its defined rules.

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].
