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

Craig Reynolds' *Steering Behaviors For Autonomous Characters* (GDC 1999) separates steering from higher-level goals and lower-level locomotion. A route, movement request and physical motion are distinct responsibilities.

Build a small navigation fixture with a narrow passage, a conditional door, a blocked goal and two agents approaching from opposite directions. Record route status, movement status and the final action result. Use [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|Movement Metrics and Level Integration]] and [[Game Design/AI and NPC Behavior Design/AI Affordances and Smart Objects\|AI Affordances and Smart Objects]].
