---
{"dg-publish":true,"permalink":"/game-design/design-tooling-and-data-driven-design/gameplay-debug-visualization/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Show the gameplay rule, not just its visual effect.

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


## A detection cone isn't a detection result

A guard's range is 5 meters and its half-angle is 45 degrees. A target at displacement (4, 3) from a guard facing (1, 0) is exactly 5 meters away. Its normalized dot product is 0.8, above the approximate cone threshold of 0.7071.

If a wall blocks the sightline, range and angle pass while obstruction fails. Drawing the cone alone doesn't communicate why the guard failed to see the target.

| Overlay detail | Example |
|---|---|
| Range test | Passed, distance 5 m, inclusive boundary. |
| Angular test | Passed, dot 0.8. |
| Obstruction | Failed, nearest blocking surface marked. |
| Awareness result | No confirmed sight under the example rules. |

Capture the values used by the actual query, including the simulation time. A screenshot drawn from a later character pose can make the trace appear wrong.

Test a target exactly at the range boundary, just outside the angle and behind a wall. See [[Game Design/Mathematics for Game Designers/Dot Product and Directional Tests\|Dot Product and Directional Tests]] and [[Game Design/AI and NPC Behavior Design/AI Perception and Awareness\|AI Perception and Awareness]].

## Build a replayable view of a short-lived error

An attack occasionally hits a target outside the visible range. By the time you pause, both actors have moved. Drawing their current attack radius only shows their current positions.

Capture a short history around the hit with the attack instance ID, simulation time, source transform, target transform and result. Keep the recorded hit geometry separate from the live actor geometry so you can see which one the rules actually used.

| Display mode | Useful question |
|---|---|
| Live | What is happening now? |
| Frozen sample | What did this specific check see? |
| Timeline | What changed before the unexpected result? |
| Comparison | Does prediction match resolved behavior? |

Use a small bounded history rather than retaining every query forever. Allow selection by actor, attack or timestamp. Include an explicit legend and text labels so the result isn't encoded solely in red and green.

Epic Games' [*Using the Gameplay Debugger*](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-the-gameplay-debugger-in-unreal-engine) documentation illustrates runtime inspection and custom diagnostic data. Some of its code examples use older engine interfaces; consult the API documentation for your engine version before implementing them. The same principle works in a smaller custom test tool.

See [[Game Design/Technical Game Design/Debugging Gameplay Behavior\|first divergence]] and [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries\|simulation timing]] to establish which state to capture.

For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].

## Display why a value was resolved, not just its final number

A designer expects an enemy to move at 6 meters per second, but the runtime inspector reports 3.6. The character could be using a different definition, a local override or an active status effect. A final number alone doesn't distinguish those possibilities.

For this fictional movement model, the base speed is 6 m/s, a placed encounter override sets it to 5 m/s, a slow multiplies it by 0.8 and a terrain effect multiplies it by 0.9.

| Resolution step | Value |
|---|---:|
| Definition | 6 m/s |
| Encounter override | 5 m/s |
| Slow | 4 m/s |
| Terrain | 3.6 m/s |

The inspector should show the source and ordering of the applied values, including their active lifetime where relevant. If a modifier is rejected or inactive, distinguish that from a modifier whose numerical contribution happens to be zero.

Select the actual runtime instance, not merely the asset in the content browser. Show its definition identity and relevant data revision so two otherwise identical actors can be compared. If the tool reconstructs the calculation from current inputs instead of recording the original resolution, label it as a reconstruction.

A captured result from before a status expired may legitimately differ from a current calculation. Display the simulation tick or another relevant ordering marker to keep comparisons meaningful.

Test removal of each modifier independently and compare the displayed chain with the authoritative gameplay result. A debug view must not apply the modifiers again just to display them. See [[Game Design/Technical Game Design/Debugging Gameplay Behavior|debugging gameplay behavior]] and [[Game Design/Design Tooling and Data-Driven Design/Data-Driven Gameplay Definitions|definition resolution]].

## Keep the evidence attached to the decision

An encounter director rejects a spawn request because its capacity is full. By the time a designer pauses the game, an enemy has disappeared and the current capacity display shows room for another spawn.

A live overlay alone can make the rejection look incorrect. A short event record should preserve the requested action, relevant capacity at evaluation, result and ordering marker. The current overlay can then be compared with the historical record without confusing the two.

| Field | Recorded evaluation | Current state |
|---|---|---|
| Active enemies | 4 | 3 |
| Capacity | 4 | 4 |
| Spawn request | Rejected | Not evaluated |

This distinction applies to collision, AI decisions, resource transactions and animation notifications. Avoid recording every internal value indiscriminately; choose the values needed to explain the feature's contract. Engineering owns the instrumentation and retention cost. Design owns which outcomes must be understandable.

See [[Game Design/Technical Game Design/Debugging Gameplay Behavior|debugging behavior]].

## Indicate when the evidence is incomplete

A combat overlay shows that an attack was rejected because the target was outside range. The target's position is available, but the tool did not capture the attack origin at the moment of evaluation. Drawing a line from the attacker's current position could make the explanation appear more certain than the recorded evidence supports.

Distinguish the values that were observed from those that are reconstructed.

| Evidence | Presentation |
|---|---|
| Captured evaluation position | Recorded value |
| Position inferred from nearby samples | Estimated value |
| Missing origin or target identity | Unknown |
| Current actor position | Live state, not historical evidence |

When the origin is missing, the tool can still show the recorded rejection reason. It cannot independently establish the distance calculation from that record. A reconstructed origin may be useful for investigation, provided the reconstruction is identified.

Consider a bounded debug recording that drops older events when it fills. Indicate the recording window and missing event count if available. A missing event is not proof that an action did not occur.

Create a fixture with a moving attacker and deliberately omit its evaluation position from the recording. Verify that the overlay does not present the current position as the original evidence.

Use [[Game Design/Playtesting Iteration and Evidence/Telemetry and Gameplay Analytics|event identity and observation windows]] when deciding what the debug record needs to retain.

## Exercise: classify a diagnostic record

Create a record with evaluation position missing, target position recorded, rejection reason recorded and current attacker position available. Label each field as recorded, estimated, live or unknown before drawing an overlay. Write one supported conclusion and one conclusion the record cannot establish. The rejection reason is supported as a reported result; its geometric correctness cannot be independently established without the missing origin or equivalent evidence.
