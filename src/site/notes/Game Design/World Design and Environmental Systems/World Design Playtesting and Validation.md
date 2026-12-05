---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/world-design-playtesting-and-validation/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on testing connectivity, progression, pacing and player interpretation.

A world can be technically connected and still be impossible to navigate without a quest marker. Another world can be easy to navigate but have a route that becomes inaccessible after the wrong state change.

Separate these questions before testing.

## Check the model

| Test | What it can establish |
|---|---|
| Graph reachability | A route exists under defined access conditions. |
| State transitions | Actions create allowed changes. |
| Dependency checks | Required goals and recovery routes remain accessible. |
| Weighted route comparison | Costs under the model's assumptions. |
| Content data validation | References and required properties are present. |

A graph test doesn't establish that the actual level has a usable path. Follow it with physical traversal, camera, collision and interaction tests.

## Observe the player

Ask players to find destinations, return to a familiar region and investigate optional opportunities. Record wrong turns, missed cues, actual travel time and what people expected to find. Different approaches are often valuable information rather than errors.

Test state changes and arrival from several directions. Include a player who skips the optional activities, one who explores extensively and one who returns after a long break. These are test scenarios, not claims about fixed player types.

Use [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior\|observation]], [[Game Design/Camera Movement and Traversal Design/Movement Tuning and Playtesting\|movement playtesting]] and [[Game Design/AI and NPC Behavior Design/AI Playtesting and Verification\|AI testing]]. Nicholas Routhier's GDC 2018 session about monitoring and validation of world design data in Assassin's Creed Origins is further reading on validation at production scale.

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].
