---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/procedural-level-and-world-design/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on generating playable layouts, world structure and spatial relationships.

A dungeon generator connects ten rooms. The map is connected, but a required doorway is too narrow for the character, a key is beyond the lock it opens and the only return route requires jumping farther than the player can jump.

Connected isn't the same as playable.

## Design the structure before the geometry

A graph represents locations as nodes and connections as edges. A room graph might describe which locations connect without specifying their exact sizes or positions. A mission graph might describe which objectives depend on other objectives. These graphs can inform one another, but they aren't interchangeable.

| Layer | What to define |
|---|---|
| Progression | Required objectives, prerequisite abilities and routes. |
| Topology | Connections, branches, loops and dead ends. |
| Geometry | Distances, clearances, slopes, sightlines and physical boundaries. |
| Content | Encounters, resources, clues and interactive objects. |
| Presentation | Landmarks, visual continuity, atmosphere and readable cues. |

Validate each layer and the relationships between them. A path in a room graph doesn't guarantee that a character using the actual movement mechanics can travel it. A route might also be valid initially but become blocked after a door closes.

### Separate socket compatibility from route feasibility

A generated maintenance route has an entrance, a preparation room, a crossing and an exit. Every neighboring socket has a compatible position and orientation. The crossing requires a character capable of climbing, but the selected preparation room supplies only a tool for operating a powered door.

```mermaid
flowchart TD
    A[Entrance] --> B[Preparation]
    B --> C[Crossing]
    C --> D[Exit]
```

The graph is connected as an abstract spatial structure. It is not a proof that the selected player can traverse it. The crossing must also satisfy its capability requirement.

Build the route graph using the capabilities relevant to the intended starting state. If the preparation room grants an ability, the graph search needs to include that acquisition in its state. Do not assume a connection is usable merely because an editor can place two compatible pieces beside one another.

Now introduce an optional shortcut that bypasses the crossing. It could make the objective reachable, but it may also bypass an authored learning activity. Decide whether completing the crossing is mandatory or whether the intended goal allows an alternate route.

Validate three separate properties: module assembly, traversable connections and required progression. Then build a greybox with representative character dimensions, movement and cameras. A route graph can identify a missing logical connection. It cannot establish that a socket has sufficient clearance or that the player recognizes a usable path.

## Build around useful pieces

When authoring room modules, define entrance and exit sockets, collision clearance, traversable height changes and usable space. Include the room's gameplay purpose. A connector leading directly into a recovery room has different pacing implications from one leading into another encounter.

For a streaming world, decide what remains stable when the player returns. A generated bridge may need to retain its state after an objective uses it, even if decorative foliage regenerates. Work with engineering on persistence, streaming and navigation rather than relying on proximity alone.

Test more than the critical route. Can players understand their location, return from optional areas and recover if their equipment or route changes?

See [[Game Design/Level and Encounter Design/Level and Encounter Design\|Level and Encounter Design]], [[Game Design/Level and Encounter Design/Spatial Metrics and Gameplay Geometry\|Spatial Metrics and Gameplay Geometry]], [[Game Design/Level and Encounter Design/Wayfinding and Environmental Communication\|Wayfinding and Environmental Communication]], [[Game Design/Level and Encounter Design/Critical Paths and Optional Exploration\|Critical Paths and Optional Exploration]] and [[Game Design/Procedural Content Design/Generation Validation and Repair\|Generation Validation and Repair]].

## Generate a route without losing its return path

An authored room contains a one-way drop into a lower chamber. The generator chooses the preceding and following rooms. A connection check that treats every socket as bidirectional could report a route back to the start that doesn't exist.

```mermaid
flowchart TD
    A["Upper approach"] --> B["One-way drop"]
    B --> C["Lower objective"]
    C --> D["Return staircase"]
    D --> A
```

Treat the drop as a directed connection. If the return staircase is optional content, the generator must still supply a valid exit if the player can enter the chamber.

Give each module connection metadata for direction, capability, clearance and relevant state. After laying out the geometry, verify that the actual character and camera can use the connections represented by the graph.

Try the timed route in [[Game Design/World Design and Environmental Systems/World Design Practice Exercise\|World Design Practice Exercise]] as an example of why fixed connectivity isn't enough once access changes over time. See [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|Movement Metrics and Level Integration]] and [[Game Design/World Design and Environmental Systems/World Topology and Spatial Organization\|World Topology and Spatial Organization]].

## Exercise: validate a route after choosing its pieces

A generator places three traversable rooms along a mandatory route. Their individual connection tests pass, but the middle room contains a one-way drop. A required objective sends the player back to the first room afterward.

```mermaid
flowchart TD
    A["Entry"] <--> B["Upper room"]
    B --> C["Lower room: objective"]
    C -.->|"Required return unavailable"| A
```

Test the outward and return goals against directed connections after placement. If a return ability is unlocked in the lower room, include that state in the return search. Otherwise reject the layout or provide an intended alternative.

Do not repair a failed route by adding an arbitrary connection if that connection bypasses another required challenge. Validate the repaired result against the same progression contract.

## Further reading

- David Pittman, *Level Design in a Day: Procedural Level Design in Eldritch*, GDC (2015). [official session record](https://www.gdcvault.com/play/1022110/Level-Design-in-a-Day).
- Joris Dormans and Sander Bakkes, *Generating Missions and Spaces for Adaptable Play Experiences* (2011). [institutional record and published paper](https://research.hva.nl/p/en/research-outputs/generating-missions-and-spaces-for-adaptable-play-experiences).
- Brian Hess, *Plot and Parcel: Procedural Level Design in XCom 2*, GDC (2018). [official session record](https://www.gdcvault.com/play/1025213/Plot-and-Parcel-Procedural-Level).

A generated route needs more than connectivity. Use the actual [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|movement metrics]] and [[Game Design/Camera Movement and Traversal Design/Camera Collision and Occlusion\|camera constraints]] when validating traversable geometry.

[[Game Design/World Design and Environmental Systems/World Topology and Spatial Organization\|World topology]] establishes access relationships to preserve when generating a region. [[Game Design/World Design and Environmental Systems/World Design Playtesting and Validation\|World validation]] connects route tests to actual play.

## Validate the same assembled route for different supported characters

A generator assembles an entry, a junction, a required objective and an exit. The junction offers two routes to the objective. The upper route requires a jump of three distance units and costs two travel units. The lower route has no jump requirement and costs four travel units. The objective connects directly to the exit for one travel unit. An optional connector from the objective back to the junction requires a jump of four distance units.

Assume the following independent paper fixture. A Scout can jump four units; a Carrier can jump two. Both can use ordinary walking connections. A jump exactly equal to the character's limit is permitted. Neither character can reverse a directed connection unless an explicit reverse connection exists.

| Character | Upper route | Lower route | Cheapest objective-to-exit journey from junction | Return from objective to junction |
|---|---|---|---:|---|
| Scout | Available | Available | 3 | Available |
| Carrier | Unavailable | Available | 5 | Unavailable |

The Carrier can complete the required outward journey but cannot return to the junction after reaching the objective. If the mission only requires reaching the exit, this is not necessarily a defect. If the design promises access to an optional pickup at the junction after the objective, the same layout violates that promise for the Carrier.

Now remove the lower route. The Scout retains a completion route, but the Carrier cannot reach the objective. A validation pass using only the Scout would approve a layout that fails for another supported character.

Associate each generated layout with its supported capability profiles. Check mandatory completion, promised return access and optional content separately. When a capability can change during play, include that change in the search state. These jump distances are abstract thresholds; actual traversal also depends on approach speed, collision, landing space and movement implementation. Use [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration|movement metrics]] and [[Game Design/World Design and Environmental Systems/World Topology and Spatial Organization|directed world topology]] to turn the paper contract into representative greybox tests.
