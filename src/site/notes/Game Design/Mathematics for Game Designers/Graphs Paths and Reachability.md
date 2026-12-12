---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/graphs-paths-and-reachability/","dg-note-properties":{}}
---

> **Status: Polished.** Use nodes and connections to reason about routes and dependencies.

A level designer wants to know which doors are reachable after the player gets a key. Drawing the whole world in detail isn't necessary to answer the connectivity question.

A graph is a collection of nodes and edges. A node can represent a room, a quest state or a technology. An edge represents a relationship. Some edges go both ways. Others have a direction or a condition.

## A weighted route example

| Connection (two-way) | Cost |
|---|---:|
| A to B | 2 |
| A to C | 5 |
| B to C | 1 |
| B to D | 7 |
| C to D | 2 |

The fewest connections from A to D is two, via B or C. The cheapest route is A, B, C, D with cost 5. Counting connections alone would miss it. A to B to D costs 9, and A to C to D costs 7. A to B to C to D costs 2 + 1 + 2 = 5.

Breadth-first search visits nodes in order of their distance measured in edges, making it useful for reachability and shortest paths when edge costs are equal. Dijkstra's algorithm finds minimum cost routes with nonnegative edge weights. A* can use a heuristic, an estimate of remaining cost, to guide the search. For minimum-cost paths with nonnegative edge weights, use a nonnegative heuristic that never overestimates the remaining cost and is zero at the goal. Allow a node to be reopened when a cheaper path to it is found, or use a consistent heuristic if the implementation never reopens closed nodes. Stop when the goal is removed from the minimum-priority queue, not when it is first discovered. A heuristic is consistent when its estimate at a node is no greater than the cost of any outgoing edge plus the estimate at its destination.

The same weighted graph as the table. The heavier connections show the cheapest route, A to B to C to D. It costs 5, even though it takes more edges than the two-edge routes. All five connections are two-way.

```mermaid
flowchart TD
    A ---|2| B
    A ---|5| C
    B ---|7| D
    C ---|2| D
    B ---|1| C
    linkStyle 0,3,4 stroke-width:3px
```

## Represent the actual rules

A locked door might require a key. Reaching a room while holding the key is a different state from reaching the same room without it. Add the relevant state to the graph if it changes what transitions are available. For prerequisite chains, a directed cycle of mandatory unmet prerequisites can prevent any member of the cycle from unlocking. A cycle in a movement graph, or an alternative prerequisite that breaks the dependency, need not cause this problem.

A graph doesn't prove a route is physically traversable or enjoyable. Check the geometry and player abilities in the prototype. See [[Game Design/World Design and Environmental Systems/World Topology and Spatial Organization\|world topology]], [[Game Design/AI and NPC Behavior Design/AI Navigation and Movement\|AI navigation]] and [[Game Design/World Design and Environmental Systems/World Design Practice Exercise\|Tidebreak Basin]]. Amit Patel's *Red Blob Games* has interactive explanations of graph search and grids.

## The same room can have different reachable futures

Build a small route model with three places: Entry, Supply and Exit. Entry connects to Supply, where the player can collect a key. Exit can only be reached from Entry while holding the key.

```mermaid
flowchart TD
    A["Entry, no key"] --> B["Supply, no key"]
    B --> C["Supply, key"]
    C --> D["Entry, key"]
    D --> E["Exit, key"]
```

This diagram shows one valid solution through the state graph, not every possible movement edge. Returning from Supply without collecting the key is also possible. It leads back to the original Entry state.

If a reachability tool marks Entry as visited without recording key possession, it might never explore Entry with the key. The tool could report that Exit is unreachable even when the design is fine. A visited state needs to identify every aspect of the world that changes the available transitions or whether the goal is satisfied. For a least-cost search, retain the best known cost to that state as well.

Think about consumable keys, switches, unlocked shortcuts and one-way drops the same way. Don't represent irrelevant details that make the state space enormous. See [[Game Design/World Design and Environmental Systems/Macro Progression and World Gating\|Macro Progression and World Gating]], [[Game Design/AI and NPC Behavior Design/Goal-Oriented Planning\|Goal-Oriented Planning]] and Amit Patel's Introduction to the A\* Algorithm (Red Blob Games) for the underlying graph search.

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].

## Test a graph against the state changes it represents

Consider a mission where the player needs a battery to open the exit. The battery can be used to power a lift or unlock the exit. Each use consumes the single available battery. Being able to reach the lift and exit independently doesn't mean the player can use both.

```mermaid
flowchart TD
    A["Start with battery"] --> B{"Spend on<br/>which device?"}
    B -->|Lift| C["Lift powered,<br/>battery gone"]
    B -->|Exit| D["Exit unlocked,<br/>battery gone"]
    C --> E["Exit still locked"]
    D --> F["Reach exit"]
```

A reachability check should follow transitions from a state containing location, remaining battery and device status. A node representing only a location can't distinguish the two different futures.

| Starting situation | What to verify |
|---|---|
| Battery available | Both spending choices are legal. |
| Lift powered first | Exit can't open unless another valid route or resource exists. |
| Exit powered first | Exit is accessible under the stated rules. |
| Attempt to spend twice | Second action is rejected. |

If the lift route is supposed to lead to the exit, the first choice is a softlock in this simplified model. If failure is intended, provide recovery, communicate the consequence or reset through the game's defined rules.

> [!TIP] Track only state that matters to reachability
> A character's current costume may be irrelevant to route access, while a consumed key changes the available edges.

Amit Patel's [*Introduction to the A\* Algorithm*](https://www.redblobgames.com/pathfinding/a-star/introduction.html) illustrates choosing a graph representation and searching it. See [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|quest states]] and [[Game Design/Level and Encounter Design/Critical Paths and Optional Exploration\|critical paths]] for applying reachability testing to authored content.

## Keep the cost of a route separate from its number of edges

A player can move from Entry to Exit along two directed routes. One route has two edges, each costing four energy. The other has three edges, each costing two energy.

```mermaid
flowchart TD
    E["Entry"] -->|4| A["A"]
    A -->|4| X["Exit"]
    E -->|2| B["B"]
    B -->|2| C["C"]
    C -->|2| X
```

| Route | Edges | Energy cost |
|---|---:|---:|
| Entry, A, Exit | 2 | 8 |
| Entry, B, C, Exit | 3 | 6 |

A breadth-first search over this graph finds a route with the fewest edges, not necessarily the least energy cost. With nonnegative edge costs, a weighted shortest-path search such as Dijkstra's algorithm can find the least-cost route.

If the player starts with seven energy and has no replenishment, only the three-edge route is affordable. A designer testing whether the exit is reachable needs to include resource constraints, not just connectivity.

If an edge restores energy or consumes a key, the search may need to distinguish states with the same location but different remaining resources. A single scalar path cost is not automatically sufficient for every gameplay rule.

> [!EXAMPLE]- Practice problem
> Change the cost of B to C from two to five. Which route costs less?
>
> The three-edge route costs nine, while the two-edge route still costs eight. Neither is affordable with seven energy.

See [[Game Design/Level and Encounter Design/Critical Paths and Optional Exploration|critical paths]] and [[Game Design/Narrative and Quest Design/Quest States and Dependencies|quest dependencies]].

## Check whether an optional reward can strand the player

A route can be connected and its exit reachable from the entrance while still containing a reachable state from which completion is impossible. Consider a player with five fuel, no refills and the following directed routes.

```mermaid
flowchart TD
    S["Start: 5 fuel"] -->|2 fuel| J["Junction"]
    J -->|3 fuel| X["Exit"]
    J -->|1 fuel| R["Optional reward"]
    R -->|1 fuel| J
```

The player can finish by going directly from the junction to the exit. Collecting the reward and returning leaves one fuel, which is insufficient for the exit.

A validation pass should distinguish these questions:

- Can any legal sequence reach the exit?
- Can every reachable nonterminal state still reach the exit?
- If not, does the game clearly communicate and intentionally permit that failure?

Enumerate states as pairs of location and remaining fuel. First enumerate the reachable state graph using legal transitions, including remaining fuel and any relevant reward state. Mark terminal successes, then work backward along its recorded transitions to identify states that can reach a success. Merely reversing the original location edges would ignore fuel consumption. The state (Junction, 1) is reachable but cannot finish. A validator that records only the room name would merge it with (Junction, 3) and miss the problem.

This is not an argument against irreversible decisions. It is a method for distinguishing deliberate consequences from accidental softlocks. See [[Game Design/Level and Encounter Design/Critical Paths and Optional Exploration|critical paths and optional exploration]].
