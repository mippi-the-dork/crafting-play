---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/procedural-level-and-world-design/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on generating playable layouts, world structure and spatial relationships.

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

## Further reading

- David Pittman, *Level Design in a Day: Procedural Level Design in Eldritch*, GDC (2015).
- Joris Dormans and Sander Bakkes, *Generating Missions and Spaces for Adaptable Play Experiences* (2011).
- Brian Hess, *Plot and Parcel: Procedural Level Design in XCom 2*, GDC (2018).

A generated route needs more than connectivity. Use the actual [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|movement metrics]] and [[Game Design/Camera Movement and Traversal Design/Camera Collision and Occlusion\|camera constraints]] when validating traversable geometry.

[[Game Design/World Design and Environmental Systems/World Topology and Spatial Organization\|World topology]] establishes access relationships to preserve when generating a region. [[Game Design/World Design and Environmental Systems/World Design Playtesting and Validation\|World validation]] connects route tests to actual play.
