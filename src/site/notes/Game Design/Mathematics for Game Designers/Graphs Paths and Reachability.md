---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/graphs-paths-and-reachability/","dg-note-properties":{}}
---

> **Status: Under Review.** Use nodes and connections to reason about routes and dependencies.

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

The fewest connections from A to D is two, via B or C. The cheapest route is A, B, C, D with cost 5. Counting connections alone would miss it.

Breadth-first search visits nodes in order of their distance measured in edges, making it useful for reachability and shortest paths when edge costs are equal. Dijkstra's algorithm finds minimum cost routes with nonnegative edge weights. A* can use a heuristic, an estimate of remaining cost, to guide the search. Its optimality depends on details including the heuristic and how revisiting nodes is handled.

The same weighted graph as the table. Going through B and C costs 5, even though it takes more edges than the two-edge routes.

```mermaid
flowchart TD
    A["A"] ---|"2"| B["B"]
    A ---|"5"| C["C"]
    B ---|"1"| C
    B ---|"7"| D["D"]
    C ---|"2"| D
```

## Represent the actual rules

A locked door might require a key. Reaching a room while holding the key is a different state from reaching the same room without it. Add the relevant state to the graph if it changes what transitions are available. For prerequisite chains, directed cycles may mean the unlock requirements can never be satisfied.

A graph doesn't prove a route is physically traversable or enjoyable. Check the geometry and player abilities in the prototype. See [[Game Design/World Design and Environmental Systems/World Topology and Spatial Organization\|world topology]], [[Game Design/AI and NPC Behavior Design/AI Navigation and Movement\|AI navigation]] and [[Game Design/World Design and Environmental Systems/World Design Practicum\|Tidebreak Basin]]. Amit Patel's *Red Blob Games* has interactive explanations of graph search and grids.

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].
