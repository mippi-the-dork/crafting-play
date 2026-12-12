---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/interiors-exteriors-and-vertical-worlds/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on connecting spaces that differ in scale, access and orientation.

A city street may connect to a shop, an underground tunnel and a rooftop. These are different spaces, but players understand them as one place if the connections make sense.

The world graph needs to represent vertical and layered relationships as well as horizontal roads. Two rooms that appear adjacent on a map may not connect if one is above the other.

## Plan thresholds

| Connection | Common issue |
|---|---|
| Street to building | Door interaction, camera transition, NPC access. |
| Stairs or elevator | Orientation, access state, interrupted movement. |
| Underground route | Map layer, return route, communication of depth. |
| Rooftop access | Character capabilities, sightlines and fallback routes. |

A physical entrance can be a continuous walk, a loading transition or an abstract selection. Each creates different expectations. If a player exits a building through a door they entered, preserve the expected return location and context.

### Treat an exit as a directed connection

Imagine a building with a street entrance and an upper terrace. The street door connects to the ground floor in both directions. Stairs connect the ground floor and terrace. A drop from the terrace leads to a separate courtyard, but the player cannot climb back up from that courtyard.

```mermaid
flowchart TD
    S[Street] <--> G[Ground floor]
    G <--> T[Terrace]
    T -->|Drop| C[Courtyard]
```

This is a connection diagram, not an elevation drawing. The arrows describe allowed travel. The courtyard needs a supported exit if the player is expected to continue exploring after the drop.

A two-dimensional map may place the courtyard close to the terrace, but proximity does not establish a legal return route. Use floor identity and connection direction when generating route guidance or choosing a companion's destination.

Test entering from the street, leaving through the terrace, returning to the street by an alternative route, and saving in the courtyard. If no alternative route exists in the actual level, the drop is either an intentional terminal connection or an accessibility problem that needs resolution.

The threshold also has a presentation contract. A player should be able to distinguish a permanent one-way drop from a ledge they can climb. Check the actual camera, available traversal abilities and readable landing area before approving the connection.

## Keep the space understandable

Use vertical landmarks, floor identifiers and views between layers where possible. A map can show several levels, but labeling them badly may make navigation worse than no map.

Check camera collision and movement clearance at thresholds. The character may fit through a narrow entrance but the view may be obstructed. Agree which NPCs can use each link, whether companions follow and what happens when a chase crosses it.

See [[Game Design/Camera Movement and Traversal Design/Camera Collision and Occlusion\|camera obstruction]], [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|movement metrics]] and [[Game Design/World Design and Environmental Systems/World Streaming and Simulation Boundaries\|streaming boundaries]].

## Keep position, floor and exit identity separate

A mill has a ground floor, an upper loading platform and a flooded basement. A map marker at the same horizontal coordinates could refer to any of those spaces.

| Connection | Access | What to validate |
|---|---|---|
| Street to ground floor | Open door | Camera clears frame, return leads to street. |
| Ground floor to platform | Stairs | Wide enough for supported characters. |
| Ground floor to basement | Pump active | Obstruction and navigation agree. |
| Platform to street | Drop only | Safe landing, no accidental reverse route. |

Use a stable floor or space identifier in addition to a map position. If a player enters the mill through a loading transition, record which entrance was used instead of assuming the front door is the correct exit for every transition.

A vertical shortcut can be obvious to a spectator using a free camera but difficult to read at normal player height. Check the drop from the platform and the landing zone with the actual camera. If a companion can't use the drop, decide whether it follows by stairs, waits or reunites under a documented rule.

Try reaching the same objective from the upper platform and ground floor. The objective marker should not imply there's a path straight through the ceiling. See [[Game Design/Mathematics for Game Designers/Coordinate Systems and Reference Frames\|Coordinate Systems and Reference Frames]], [[Game Design/Camera Movement and Traversal Design/Camera Collision and Occlusion\|Camera Collision and Occlusion]] and [[Game Design/AI and NPC Behavior Design/AI Navigation and Movement\|AI Navigation and Movement]].

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].

## Test a destination on the same horizontal position

Create a three-floor greybox with a maintenance room directly above an entrance. The target is on floor 3, the player arrives on floor 1 and a broken lift prevents direct travel. The stairs connect floor 1 to floor 2, and an exterior ladder connects floor 2 to floor 3.

```mermaid
flowchart TD
    A[Floor 1: entrance] --> B[Stairs]
    B --> C[Floor 2: landing]
    C --> D[Ladder]
    D --> E[Floor 3: target]
```

A map that shows only horizontal direction can place the target marker on top of the player. The destination is close in horizontal distance but still requires a route through two floor transitions. Make the floor identity and the next reachable route leg understandable.

| Test | Expected information |
|---|---|
| Same horizontal position | Target is on floor 3 |
| Lift broken | Show alternate access |
| Arrive on floor 2 | Confirm floor change |
| Reach ladder | Identify where it leads |
| Return after repair | Show newly available lift |

Ask testers to find the maintenance room without a floating waypoint. If they can describe the destination but cannot find the first transition, the route information may be insufficient. If they reach floor 3 and continue searching on floor 2, inspect floor identity and map behavior.

Then repair the lift and test a player returning from the target, including someone who chooses to descend the ladder first. The new shortcut should be understandable from both sides. Use [[Game Design/World Design and Environmental Systems/Landmarks and Large-Scale Navigation\|Landmarks and Large-Scale Navigation]] for orientation and [[Game Design/World Design and Environmental Systems/Macro Progression and World Gating\|Macro Progression and World Gating]] for return-route viability.


## Verify that a layer transition preserves entrance identity

A fictional mill has two exterior entrances: West Yard and East Street. Each leads through a loading transition to the same interior room. From that room, an ordinary Leave interaction is meant to return the player through the entrance they used. A separate roof exit always leads to East Street.

| Arrival entrance | Ordinary Leave | Roof exit |
|---|---|---|
| West Yard | West Yard | East Street |
| East Street | East Street | East Street |

Both arrivals have the same interior room identifier and may even use the same internal spawn position. They are different gameplay states because the expected ordinary exit differs.

If the save records only the room identifier, an ordinary exit cannot reliably reconstruct the intended destination. Defaulting to West Yard produces a correct result for one arrival and an incorrect result for the other. Record the entrance context as part of the supported transition contract, or represent the doors as distinct explicit exits if that better fits the game.

Test entry from each side, save and restore inside, ordinary departure, and the independent roof exit. After leaving via the roof and entering from East Street, ordinary Leave must use the new entrance context, not the original West Yard arrival.

This fixture assumes an entrance-relative exit. A seamless building with physically distinct doors may not need that policy. Coordinate with engineering on how the context is retained, and with level design on what the player sees when arriving or returning. See [[Game Design/World Design and Environmental Systems/World Streaming and Simulation Boundaries|streaming boundaries]] and [[Game Design/Technical Game Design/Game State Across Saves and Sessions|save contracts]].
