---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/ai-navigation-and-movement/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on separating route selection from locomotion and local avoidance.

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

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].

[[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability\|Graph search]] distinguishes abstract paths from physical movement. [[Game Design/Mathematics for Game Designers/Vectors Direction and Distance\|Vectors]] and [[Game Design/Mathematics for Game Designers/Cross Product and Surface Orientation\|surface orientation]] help describe movement in space.
