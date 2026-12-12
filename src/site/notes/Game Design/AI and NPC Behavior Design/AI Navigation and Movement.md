---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/ai-navigation-and-movement/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on separating route selection from locomotion and local avoidance.

An NPC wants to reach a door but gets stuck beside a chair. Its goal may be correct. The problem could be the navigation data, the path, local avoidance, collision or the locomotion controller.

## Separate the work

| Layer | Responsibility |
|---|---|
| Destination selection | Decide where the agent wants to go. |
| Pathfinding | Find a route through available connections. |
| Path following | Convert the route into movement requests. |
| Local avoidance | Respond to nearby obstacles and agents. |
| Locomotion | Resolve motion and character capabilities. |

A navigation mesh represents areas an agent can traverse, often with polygonal surfaces. A graph can represent paths, regions and special links. Pathfinding algorithms operate on these representations. A* can find a least-cost path under suitable assumptions, including a suitable heuristic and search implementation. It doesn't make a character follow the path or establish that every edge is physically usable.

### Compare route validity with route cost

Use a small navigation graph with a start S and destination T. One route passes through a gate at cost two, followed by a corridor at cost two. A second route goes around a wall at cost seven. A third route requires a climb at cost three, followed by a short walk at cost two. Costs are abstract authored units, not necessarily meters.

| Agent condition | Eligible lowest-cost route |
|---|---|
| Gate open, no climb capability | Gate, cost 4 |
| Gate closed, no climb capability | Around wall, cost 7 |
| Gate closed, climb permitted | Climb, cost 5 |

The gate route should be excluded when the gate cannot be traversed. Assigning a large finite penalty to an impossible traversal is not equivalent to excluding it: if all other routes disappear, the invalid route might still win.

Now close the gate after the agent has selected the first route. The movement system must respect the actual obstruction even if the decision system has not yet updated its belief. Report the failed route segment and allow a new route request under the agreed policy.

Use this fixture to separate capability failures, world-state changes and cost tuning. If an NPC repeatedly attempts the same closed gate, increasing the cost of walking may not address the cause. Work with engineering to identify which navigation data and action requirements are authoritative.

## Design for agent capabilities

A small NPC may fit through a passage that a larger one can't. A guard might open doors but not mantle the player's ledges. A companion might need an alternate link to follow the player.

Specify clearance, speed, special traversal, path constraints and failure behavior. If a destination is unreachable, don't repeatedly request the same invalid path indefinitely. Choose an alternate destination, wait for a relevant change or safely reset under a documented rule.

Test dynamic obstacles and changing access. A restored bridge needs a usable navigation connection, or agents may continue using a much longer route. Coordinate with [[Game Design/World Design and Environmental Systems/Traversal Networks and Shortcuts\|traversal networks]], [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|movement metrics]] and [[Game Design/AI and NPC Behavior Design/AI and World System Integration\|world state integration]].

## Diagnose a guard that won't walk through a doorway

The guard's debug goal is on the other side of the door. Before changing the AI's decision logic, establish which layer is refusing the request.

| Observation | Investigate |
|---|---|
| No destination selected | Goal requirements or action eligibility. |
| Destination selected, no complete route | Navigation connectivity, agent clearance, locks. |
| Route ends at the door | Link requirement or path is only partial. |
| Route goes through, movement stops | Collision, avoidance, animation or locomotion. |
| Agent reaches the doorway and never completes | Arrival tolerance or interaction state. |

Suppose the doorway requires a door-opening interaction before traversal. The path can include a conditional link, but the guard still has to execute the opening action and wait until the passage is usable. If the door locks during that wait, the navigation layer needs a useful failure result.

Make a fixture with an open door, closed unlocked door and closed locked door. Run it using at least two agent sizes. Display the requested destination, actual path status, next waypoint and movement result at the same time.

If the navmesh route is valid but an animation prevents the character from moving, adjusting the pathfinding cost won't fix it. See [[Game Design/AI and NPC Behavior Design/AI Affordances and Smart Objects\|AI Affordances and Smart Objects]] and [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|Feature Contracts and Gameplay Interfaces]].

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].

[[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability\|Graph search]] distinguishes abstract paths from physical movement. [[Game Design/Mathematics for Game Designers/Vectors Direction and Distance\|Vectors]] and [[Game Design/Mathematics for Game Designers/Cross Product and Surface Orientation\|surface orientation]] help describe movement in space.

## Author costs and traversal requirements

Imagine an agent at S needs to reach a station T. It has two possible routes. The short route uses a locked gate, and the longer route goes around a wall.

| Route | Edges and costs | Total |
|---|---|---:|
| Gate route | S to G (2), G to T (3) | 5 |
| Wall route | S to W (4), W to T (4) | 8 |

For an agent able to open the gate, the gate route may be cheapest. If it can't use the gate, remove that connection from its eligible route search. Assigning a higher cost to a physically impossible edge isn't the same as forbidding it.

If opening the gate adds four cost units, the gate route costs 9 and the wall route costs 8. The agent may prefer the longer distance if cost represents travel and interaction effort. Keep the meaning and units of cost consistent across routes.

## Define arrival as part of the action

Reaching a point near a chair doesn't mean an NPC is ready to sit. The action may need a specific position, facing and free slot. Design approach points that support movement and animation for the actual agent sizes, especially around corners and tight furniture.

Craig Reynolds' [*Steering Behaviors For Autonomous Characters*](https://www.red3d.com/cwr/steer/gdc99/) (GDC 1999) separates steering from higher-level goals and lower-level locomotion. A route, movement request and physical motion are distinct responsibilities.

Build a small navigation fixture with a narrow passage, a conditional door, a blocked goal and two agents approaching from opposite directions. Record route status, movement status and the final action result. Use [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|Movement Metrics and Level Integration]] and [[Game Design/AI and NPC Behavior Design/AI Affordances and Smart Objects\|AI Affordances and Smart Objects]].


## Account for the time spent waiting at a conditional link

A station attendant must reach a service counter. The direct route requires two seconds of travel to a gate, a wait for the gate to open and one second of travel after it opens. The alternate route takes six seconds from the starting position. Both routes are initially discoverable; the attendant may wait at the gate.

Assume the gate's opening time is known and measured from departure. Passing becomes legal at that exact time. There are no other delays.

| Gate opens at | Direct arrival | Alternate arrival | Earlier arrival |
|---:|---:|---:|---|
| 1 s | 3 s | 6 s | Direct |
| 4 s | 5 s | 6 s | Direct |
| 5 s | 6 s | 6 s | Tie |
| 8 s | 9 s | 6 s | Alternate |

The direct arrival time is the later of gate arrival and opening time, plus the remaining travel time. Waiting and approach travel can overlap in the calculation because the gate may open while the attendant is still approaching.

Now suppose the opening time is unknown rather than merely late. Do not invent a guaranteed arrival estimate. Specify whether the attendant tries the gate with a bounded wait, takes the known alternate or requests updated information. If it changes route after reaching the gate, recalculate from that position rather than reusing the six-second departure estimate.

The route search is only one part of the problem. Interaction duration, gate availability, agent clearance and arrival tolerance all contribute to whether the service can actually begin. Use [[Game Design/Level and Encounter Design/Spatial Metrics and Gameplay Geometry|spatial metrics]] and [[Game Design/AI and NPC Behavior Design/AI Affordances and Smart Objects|interaction requirements]] to establish a representative test.
