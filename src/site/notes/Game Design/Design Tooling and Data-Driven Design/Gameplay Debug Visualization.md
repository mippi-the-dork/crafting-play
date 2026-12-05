---
{"dg-publish":true,"permalink":"/game-design/design-tooling-and-data-driven-design/gameplay-debug-visualization/","dg-note-properties":{}}
---

> **Status: Under Review.** Show the gameplay rule, not just its visual effect.

An enemy appears to detect the player through a wall. Drawing a large sphere around the NPC doesn't prove what the perception system checked. The tool needs to show the actual rays, candidate targets, conditions and decision result.

A debug visualization makes hidden information visible during development. It can display navigation paths, attack volumes, trigger boundaries, collision shapes, current state or predicted movement.

## Match the overlay to the question

| Question | Useful display |
|---|---|
| Why did the hit miss? | Resolved hit volume, timestamp and collision result. |
| What can the guard sense? | Range, angle, obstruction and selected target. |
| Why can't I place this prop? | Valid placement surface, bounds and blocked rule. |
| Where will the jump land? | Predicted trajectory, model assumptions and actual landing trace. |

Label world space and local space. Include the time or simulation step for transient events. If the display is only a prediction, show the actual outcome separately. A debug drawing that uses the editor's current values instead of the values actually used in the simulation can send a developer chasing the wrong problem.

Add filtering, selection and pause or capture controls for crowded scenes. Don't draw every possible primitive every frame on a large map. Make persistent history optional, and clean up overlays when objects disappear.

See [[Game Design/Technical Game Design/Debugging Gameplay Behavior\|gameplay debugging]], [[Game Design/AI and NPC Behavior Design/AI Authoring and Debugging\|AI debugging]] and [[Game Design/Mathematics for Game Designers/Vectors Direction and Distance\|vectors]] for the mathematics behind some of the spatial displays.

## Compare prediction with recorded behavior

For a jump preview, draw the modeled trajectory and the actual recorded character position as two distinguishable traces. Label each trace with its source and time. If collision stops the character early, mark the collision event instead of silently shortening the prediction to match.

| Overlay | Source |
|---|---|
| Predicted arc | Launch values, gravity and reference model assumptions. |
| Actual positions | Recorded simulation samples. |
| Collision marker | Actual resolved collision event. |
| Current character capsule | Collision shape used for the check. |

Disable debug painting temporarily if it obscures the original problem or affects performance. A tool may show accurate geometry but still mislead if it mixes timestamps. See [[Game Design/Camera Movement and Traversal Design/Jump Design and Trajectories\|jump trajectories]] and [[Game Design/Mathematics for Game Designers/Kinematics Speed and Acceleration\|kinematics]] for the idealized motion model.


For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].
