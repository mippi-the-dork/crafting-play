---
{"dg-publish":true,"permalink":"/game-design/puzzle-design/spatial-and-environmental-puzzles/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on puzzles that use geometry, movement, objects and environmental state.

A gate is visible from a balcony. The switch that operates it is on the floor below, and the player must somehow reach the balcony again before the gate closes. The same rule would be a completely different puzzle if the switch were right next to the gate.

Space is part of the rule set.

## Build the relationship before dressing the room

A spatial puzzle can depend on reachability, line of sight, orientation, distance, elevation, occlusion or physical arrangement. Write down which relationship matters. If the puzzle depends on seeing two objects from one position, test that view before anyone builds final art.

| Spatial relationship | Example | What to validate |
|---|---|---|
| Reachability | Carry a battery through a route that changes when powered. | All required routes are physically available. |
| Orientation | Rotate a mirror to redirect a beam. | Alignment and acceptance thresholds are readable. |
| Line of sight | Observe a pattern through a particular opening. | Camera and viewpoint make the intended view possible. |
| Distance | Move a weight close enough to a sensor. | Activation range and movement controls are consistent. |
| Timing and movement | Reach a door before a counterweight returns. | Travel time, response windows and recovery are tested. |

Use [[Game Design/Level and Encounter Design/Spatial Metrics and Gameplay Geometry\|spatial metrics]] and [[Game Design/Level and Encounter Design/Greyboxing and Blockouts\|greyboxing]] to prototype these relationships. Don't make a timing puzzle until you know how long it takes the player to traverse the actual space.

## Let the player inspect the problem

If the player needs to understand a large arrangement, give them a useful observation position. They might see the exit above them, the bellows powering a lift and the path to a nearby control. That's information, not a solution.

Test the space from each approach. Can a player see a required object from the route they actually took? Can they manipulate it without the camera obscuring the result? Does the player have to backtrack simply because the game hides the connection between two objects?

A door and switch need not always be visible at the same time. Depending on the game, a stable indicator, audible change or recognizable circuit can communicate the relationship. Give the player an accessible way to confirm it.

See [[Game Design/Level and Encounter Design/Wayfinding and Environmental Communication\|Wayfinding and Environmental Communication]], [[Game Design/Puzzle Design/Puzzle Clue Design and Information\|Puzzle Clue Design and Information]] and [[Game Design/Puzzle Design/Puzzle Failure Recovery and Reset\|Puzzle Failure Recovery and Reset]].

## Calculate the travel requirement before adding a timer

A switch opens a gate for 6 seconds. The clear route from switch to gate is 20 meters. A player who travels at 4 m/s with no acceleration or turning losses reaches the gate in 5 seconds.

That leaves one second in the ideal model. Interacting with the switch, turning, acceleration, obstacles and camera adjustments may consume that margin. Determine when the timer begins and whether the player must cross the threshold or clear the entire gate before it closes.

If the intended challenge is finding the route, not executing precise movement, give the player a suitable timing allowance or avoid the timer altogether.

Prototype the exact geometry before tuning the duration. Test with supported movement settings and input devices. See [[Game Design/Mathematics for Game Designers/Kinematics Speed and Acceleration\|Kinematics Speed and Acceleration]] and [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|Movement Metrics and Level Integration]].

### Define the threshold and the timing margin

For the six-second gate example, suppose the player must travel 20 meters to enter the gate and another meter to clear it. At a constant 4 m/s, clearing it takes 5.25 seconds. If the timer starts before a 0.5-second turn, with no other losses, the total is 5.75 seconds and the remaining margin is 0.25 seconds.

| Requirement | Ideal elapsed time |
|---|---:|
| Reach entrance | 5 s |
| Clear gate | 5.25 s |
| Turn and clear gate | 5.75 s |

If a real controller needs more time than the assumed turn or acceleration, the route may not work. Specify the closing rule at exactly six seconds and test obstruction and recovery separately. If the gate waits for the player to clear it safely, document that behavior rather than treating the gate's visible position as the only condition.

Use [[Game Design/Level and Encounter Design/Level Design Documentation|level design documentation]] to record the geometry, timer start, arrival condition and tests. The numbers above are a simplified paper fixture, not a tested movement profile.


## Verify visibility and physical access separately

A player must place a reflective object so that a beam reaches a receiver. From the entrance the receiver is visible, but the only valid placement position is behind a low wall. The player's camera can see the position from one angle even though the character cannot reach it while carrying the reflector.

Distinguish several spatial relationships.

| Relationship | Required evidence |
|---|---|
| Receiver visibility | The player can discover the target |
| Placement visibility | The player can identify a plausible object position |
| Character access | The controller can reach the position |
| Object clearance | The carried object fits along the route |
| Beam connection | The actual beam rule accepts the arrangement |

A designer can verify the beam geometry on paper and still produce an impossible playable puzzle because the carrying mechanic changes collision or movement permissions.

Build a small fixture with representative character and object bounds. Test the intended route in both directions, including any required rotation at a corner. If the object can be dropped or thrown, specify whether those alternatives are supported and whether they preserve the intended reasoning.

A visible placement preview should not imply that the object can reach the location unless that guarantee is part of its contract. Decide whether the puzzle is about finding a valid alignment, physically transporting the object or both.

See [[Game Design/Level and Encounter Design/Spatial Metrics and Gameplay Geometry|spatial metrics]] and [[Game Design/Core Mechanics and Systems Design/Designing Player Actions and Interactions|interaction contracts]].

## Exercise: account for the object's full transport path

A player must carry a large crate through a narrow doorway and rotate it onto a pressure plate. The crate fits through the opening in one orientation, and its final placement is valid. However, the space beyond the doorway may not permit the necessary turn.

Test the object's occupied space throughout the transport and rotation, including the character's required access. If the game allows dropping, sliding or repositioning the crate, specify which operations are intended.

A valid start and end transform do not establish a valid path between them. Use [[Game Design/Mathematics for Game Designers/Geometry Bounds and Intersection Tests|geometry and intersection tests]] to establish useful paper estimates before verifying the actual interaction.

## Further reading

- Jolie Menzel, [*Level Design Workshop: Solving Puzzle Design*](https://gdcvault.com/play/1023139/Level-Design-Workshop-Solving-Puzzle), GDC (2016).

[[Game Design/Camera Movement and Traversal Design/Jump Design and Trajectories\|Jump design]] and [[Game Design/Camera Movement and Traversal Design/Traversal Mechanics and Abilities\|traversal abilities]] help specify the physical rules that a spatial puzzle depends on.

## Test the clearance of an entire rotation

A rectangular object is two units long and one unit wide. The player must rotate it through 90 degrees about its center inside a square staging area. Assume the object stays horizontal, its center stays fixed at the center of the area, and touching the boundary is allowed.

At an angle of zero degrees, the object's axis-aligned width and height are two and one. At 45 degrees, both are three divided by the square root of two, or approximately 2.121 units. At 90 degrees, they are one and two.

| Square area side | Start fits? | End fits? | Entire centered rotation fits? |
|---:|---|---|---|
| 2.00 | Yes | Yes | No |
| 2.15 | Yes | Yes | No |
| 2.24 | Yes | Yes | Yes |

The maximum width during the rotation occurs at approximately 26.565 degrees, not 45 degrees. The maximum height occurs at approximately 63.435 degrees. Both maxima equal the square root of five, approximately 2.236 units. Checking just the endpoints and the halfway angle would incorrectly approve the 2.15-unit area.

This is a rigid rectangle in an idealized two-dimensional fixture. It does not account for character clearance, collision margins, translation during rotation or the way the actual interaction chooses a pivot. Allowing a different maneuver may change feasibility.

Specify which maneuver is intended and whether alternative maneuvers should work. Verify the actual swept volume in a greybox rather than treating this estimate as proof of collision behavior. See [[Game Design/Mathematics for Game Designers/Geometry Bounds and Intersection Tests|bounds and intersection tests]] and [[Game Design/Level and Encounter Design/Spatial Metrics and Gameplay Geometry|spatial metrics]].
