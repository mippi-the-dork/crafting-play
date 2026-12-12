---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/world-topology-and-spatial-organization/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on mapping connections, dependencies and meaningful routes.

Before you decide where the forest goes, decide what it connects. A route from the town to a mine can be short on a map but long in play if it crosses a bridge, climbs a cliff and requires a detour.

Topology describes connectivity rather than exact geometry. A graph is a set of nodes (places or states) and edges (connections). A road between two towns might be an edge in both directions. A drop into a cave may only work one way.

[[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability\|Graphs and path costs]] expands the basic graph model with edge weights, search and state-dependent access.

## Draw a route graph

| Node | Role |
|---|---|
| Town | Recovery and information. |
| Ridge | Overlook and route choice. |
| Mine | Objective and discovery. |
| Tunnel | Unlockable return shortcut. |

Draw the connections and label their conditions, direction and expected costs. A route might take two minutes when dry and be unavailable when flooded. Distinguish travel time from risk, resource cost or difficulty. If you combine them into one cost score, explain what that score represents.

A route graph models connections, not geometry. The optional route provides an alternate way back after a shortcut opens.

```mermaid
flowchart TD
    A["Start"] --- B["Fork"]
    B --- C["Main objective"]
    B --- D["Optional room"]
    D ---|"Shortcut opened"| C
```

### Test the loss of a connection rather than the appearance of a map

Use four abstract places: Dock, Square, Mill and Ridge. The initial connections are Dock to Square, Square to Mill and Mill to Ridge. Each connection is bidirectional and costs one unit.

```mermaid
flowchart TD
    D[Dock] --- S[Square]
    S --- M[Mill]
    M --- R[Ridge]
    S -.- R
```

The dotted connection represents a proposed alternative between Square and Ridge, also costing one unit. Without it, closing Square-to-Mill separates both Mill and Ridge from Dock. With the alternative available, the player can travel Dock, Square, Ridge, Mill for three units.

The original shortest route from Dock to Mill costs two. The alternate increases the minimum cost after closure to three but preserves access. If the design needs the closure to create isolation, the new connection may undermine that purpose. If the closure is only meant to encourage adaptation, the alternate can be useful.

Test each connection in isolation and then test the combinations the world can actually produce. A graph that survives any single closure may fail when two environmental conditions overlap. Include directed links where a drop or gate permits movement only one way.

This example is deliberately topological. It doesn't establish that the alternate path fits the environment, that the player recognizes it, or that the journey supports the intended pacing. Those are separate questions for the greybox.

## Look for consequences

A bottleneck connects otherwise separate parts of the graph. It can focus an encounter or establish a gate, but if it becomes unavailable the player might lose access to everything beyond it. A loop gives players another way around and may create a useful return route. A dead end can reward curiosity, act as a landmark or create a trap. None is inherently good or bad.

A graph can reveal missing reverse routes and unreachable objectives. It cannot establish whether a path has sufficient clearance for the character or whether the player recognizes that it exists. Follow the graph with blockouts and [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|movement metric checks]].

Start with the [[Game Design/World Design and Environmental Systems/World Design Practice Exercise\|Tidebreak Basin]] exercise for a small weighted graph with changing access. For authored and generated graph validation, see [[Game Design/Procedural Content Design/Generation Validation and Repair\|generation validation and repair]].

Shared routes can create opportunities to meet without making interaction compulsory. See [[Game Design/Social and Community Systems Design/Social Spaces and Encounter Topology\|Social Spaces and Encounter Topology]] and [[Game Design/Social and Community Systems Design/Social Affordances and Consent\|Social Affordances and Consent]].

## Compare a bridge connection with a loop

A dock connects to a square, which connects separately to a mill and a ridge. In this model, each line is bidirectional.

```mermaid
flowchart TD
    A["Dock"] --- B["Square"]
    B --- C["Mill"]
    B --- D["Ridge"]
    C ---|"Optional bridge"| D
```

Without the optional bridge, removing the square disconnects the dock, mill and ridge from one another. Adding the mill-to-ridge connection gives those two locations an alternate route, but the dock still depends on the square. The bridge doesn't eliminate every bottleneck.

In graph terminology, an articulation point is a node whose removal increases the number of connected components in an undirected graph. A bridge edge is an edge with the same property when removed. Don't confuse the graph term with a physical bridge. The optional physical bridge in this example is not a bridge edge when all connections shown are usable.

You can use this to locate places where changing one condition might isolate several destinations. Test individual edge closures separately, then combinations that the game actually permits. A connection that's one-way or conditionally available needs a directed or state-dependent model.

See [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability\|Graphs Paths and Reachability]] and [[Game Design/World Design and Environmental Systems/Macro Progression and World Gating\|Macro Progression and World Gating]].

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].

## Exercise: compare connectivity with useful travel

Two regions are connected by a direct route costing eight minutes and a route through a hub costing three minutes on each leg. The direct route has fewer edges but takes longer.

Now add a four-minute queue at the hub. The indirect trip costs ten minutes and the direct route becomes preferable. If the queue occurs only on the first visit, the preferred path depends on visit history.

Record travel cost, eligibility and whether the cost is paid once or on every traversal. A graph of connections alone cannot establish which route is useful. Use [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability|graph and path modeling]] to distinguish unweighted reachability from cost-aware routing.


## Check whether a one-way route preserves a way home

A fictional region has three locations: Camp, Lookout and Basin. Camp and Lookout connect in both directions. A drop permits travel from Lookout to Basin, but not the reverse. From Basin, the player can open a return lift to Camp. The player begins at Camp with the lift closed.

| Connection | Direction | Condition |
|---|---|---|
| Camp to Lookout | Both directions | Always |
| Lookout to Basin | One way | Always |
| Basin to Camp | One way | Lift opened |

Opening the lift is a separate interaction available only at Basin. It changes the world state and does not change the player's location.

```mermaid
flowchart TD
    C[Camp] <--> L[Lookout]
    L -->|Drop| B[Basin]
    B -->|Open lift first| C
```

There are six reachable combinations of location and lift state. In the baseline, every reachable combination has a continuation to Camp. Now change only the lift interaction so that it requires a tool the player does not possess. With no other way to obtain the tool, the open-lift states are unreachable. Basin with the lift closed becomes a state from which return is impossible.

The important test is not simply whether Camp and Basin appear on the same connected map. It is whether the player's actual arrival state permits the required next journey. A deliberate one-way chapter transition may not require return, but an expedition whose objective includes returning to camp does.

Use [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability|state-dependent reachability]] and [[Game Design/World Design and Environmental Systems/Macro Progression and World Gating|access requirements]] to identify these states before building the route.
