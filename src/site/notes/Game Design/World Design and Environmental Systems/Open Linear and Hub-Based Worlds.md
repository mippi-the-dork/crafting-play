---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/open-linear-and-hub-based-worlds/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on choosing world structure around player activity and production needs.

An open world isn't a requirement for exploration. A narrow route can still contain discoveries, hidden doors and meaningful decisions. Conversely, a world with no gates can feel repetitive if every route leads to the same activity.

## Compare structures

| Structure | What it makes easier | What to watch for |
|---|---|---|
| Linear sequence | Reliable ordering, authored pacing, progressive teaching. | Limited route choice and difficult backtracking. |
| Hub and spokes | Familiar recovery place and distinct expeditions. | Repetitive journeys through the same entrance. |
| Interconnected regions | Return routes, shortcuts and discovery of relationships. | Complex access states and navigation. |
| Open network | Choosing goals and approaching them in different orders. | Experience variance, content spread and objective dependencies. |
| Discrete destinations | Strong control of local spaces without building every connection. | Travel may feel disconnected from the fiction. |

Most games combine structures at different scales. The world may contain open regions linked by a linear progression. A hub can contain free exploration. Physical openness doesn't prove that players have many useful choices. If the only rewarding destination is the highlighted quest, the practical route might still be linear.

### Compare structures through the cost of revisiting places

Use four abstract locations: a hub H and destinations A, B and C. Each spoke in a hub layout costs two travel units in either direction. A player visiting all three destinations and returning to H travels twelve units: six spoke crossings.

Now add connections A to B and B to C, each costing one unit. The player can take H, A, B, C, H for six units. The original hub routes still exist. The new layout changes the value of planning a circuit rather than returning after every visit.

| Layout | Example complete circuit cost |
|---|---:|
| Hub and spokes | 12 |
| Hub with cross-connections | 6 |

This calculation assumes every connection is available and the player has no requirement to recover or deposit supplies between destinations. If each visit fills a limited carrying capacity, returning to the hub may remain valuable despite the shorter circuit.

Use the comparison to decide whether repeated returns support the intended loop. A familiar hub can provide orientation, social continuity and recovery. Removing every return journey might undermine those purposes. Conversely, forcing a return through an unchanged corridor after every small activity can add travel without creating a new decision.

Prototype the same activities using both structures before expanding the map. Compare what players plan, which routes they remember and where they want to stop. The cheapest graph route is a useful reference, not a definition of the most enjoyable journey.

## Match the structure to the promise

If players are meant to master a route and find shortcuts, a compact interconnected space may be a better fit than a vast open map. If they're supposed to plan journeys and discover alternate regions, give them information that makes the decision meaningful. A map with twenty icons won't automatically communicate which places connect or which require preparation.

Account for content and testing costs. A highly open region must accommodate arrivals from different directions and at different stages. An authored sequence can assume more about what the player has already learned. Use [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility\|scoping]] and [[Game Design/World Design and Environmental Systems/Macro Progression and World Gating\|world progression]] to decide what variation your game can actually support.

## Compare structures using the same amount of content

Say you have a dock, a mill, a ridge and a beacon. You want players to understand the industrial basin and restore its signal.

| Layout | Connection idea | Likely design pressure |
|---|---|---|
| Linear | Dock to mill to ridge to beacon | Easy teaching order, limited return choice. |
| Hub and spokes | Dock connects to three destinations | Familiar origin, repeated trip through hub. |
| Interconnected | Dock and square, multiple conditional routes | Meaningful shortcuts, more access-state tests. |
| Open | Several approaches to the objectives | Flexible order, a greater need to support alternate arrivals. |

Keep the same four locations and compare sketches before building. A hub doesn't need a loading screen. An open region can still contain a carefully sequenced activity once the player enters it.

For a production estimate, list the entrances that can reach each required activity and the progression states the activity must support. That will reveal where you need alternate cues, quest logic or encounter setup. It isn't a promise that effort scales exactly with the number of combinations.

Philippe Bergeron's GDC 2016 presentation [*Level Design Workshop: 360 Approach for Open World Mission Design*](https://www.gdcvault.com/play/1023140/Level-Design-Workshop-360-Approach) is relevant further reading. Use [[Game Design/World Design and Environmental Systems/World Topology and Spatial Organization\|World Topology and Spatial Organization]] and [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility\|Feature Scoping and Feasibility]] to choose a layout that fits how the game is meant to play.

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].

## Exercise: count the required arrival conditions

Use the dock, mill, ridge and beacon example. Assume each of the mill and ridge teaches a different prerequisite and the beacon requires both. In a linear structure, the designer can guarantee the teaching order. In an open structure, test mill first, ridge first, and arriving at the beacon before either.

```mermaid
flowchart TD
    A["Dock"] --> B["Mill first"]
    A --> C["Ridge first"]
    B --> D["Both prerequisites"]
    C --> D
    D --> E["Beacon available"]
    A --> F["Early beacon visit"]
    F --> G["Communicate missing prerequisites"]
```

Do not count the two valid orders as two distinct levels unless the content actually differs. The important cost is supporting the information and state contracts of each arrival. See [[Game Design/Narrative and Quest Design/Quest States and Dependencies|quest dependencies]].


## Compare the value of a hub return under different carrying capacities

Return to the hub-and-spokes example with destinations A, B and C. Each destination grants one survey sample on its first visit. Samples must be deposited at H. Each spoke costs two travel units; the connected variant also provides A-to-B and B-to-C links costing one unit in either direction. The player starts and finishes at H, and a deposit clears all carried samples without travel cost.

| Carrying capacity | Spokes only: minimum travel | Cross-connections: minimum travel |
|---:|---:|---:|
| 1 sample | 12 | 12 |
| 2 samples | 12 | 9 |
| 3 samples | 12 | 6 |

With capacity one, the player must deposit after each collection before collecting another sample. Cross-connections cannot shorten the minimum journey. With capacity two, a combined trip to A and B costs five units, followed by a separate four-unit trip to C. With capacity three, the six-unit circuit becomes possible.

This model permits passing through previously visited locations and allows travel without collecting a sample. The goal is to deposit all three unique samples, not merely visit every destination.

The benefit of the open connection depends on the activity carried across it. If the design requires frequent hub returns for social interactions or recovery, evaluate that relationship before changing carrying capacity or adding shortcuts. A route that looks redundant in one resource configuration may become valuable after an upgrade.

See [[Game Design/World Design and Environmental Systems/Traversal Networks and Shortcuts|route networks]] and [[Game Design/Advanced Systems and Economy Design/Resource Sources and Sinks|resource flow]] for the related design contracts.
