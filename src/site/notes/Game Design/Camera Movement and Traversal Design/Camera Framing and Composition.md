---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/camera-framing-and-composition/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on helping players see the information relevant to their next decision.

A camera can make a game look beautiful and still be wrong for play. The player needs room to anticipate movement, see threats and understand where they are.

## Frame around the action

For a precision jump, show both the takeoff and landing area early enough that the player can adjust their approach. For close combat, keep the most immediate threats and useful movement options readable. For exploration, allow the player to inspect landmarks without forcing the view back toward an objective too quickly.

| Tool | How it helps | Watch for |
|---|---|---|
| Look-ahead | Shows more of the space in a likely travel direction. | Losing visibility behind the character. |
| Offset framing | Gives important subjects more room in the image. | Hiding threats on the opposite side. |
| Camera window | Avoids following minor changes in position. | Important subject approaching an edge of the screen. |
| Zoom or distance changes | Includes more subjects in the view. | Loss of readable detail or unexpected motion. |
| Authored view | Reveals a particular landmark or spatial relationship. | Fighting the player's look input or hiding current danger. |

For a simplified straight path, suppose a hazard is first visible 4 m ahead and the character is moving at 4 m/s. The player has at most one second before reaching it, assuming they maintain speed. If braking requires 0.8 m of travel and the response to a stop command is immediate, only 3.2 m remains for recognition and decision-making before braking must begin. At 4 m/s that is 0.8 seconds, before any additional clearance margin. The real available time also depends on recognizing the cue, input processing, other obstacles and reaction.

Work backward from the decision the camera needs to support. A visible object isn't necessarily a recognized target. Test scale, contrast and movement in the actual scene.

### Decide what must remain readable when the image gets crowded

Imagine a combat arena where a close attacker, an approaching hazard and an optional reward all compete for camera space. The first two require an imminent response. The reward can wait. Trying to place all three in the same composition may reduce the attacker's silhouette so far that the player cannot distinguish the attack.

Create a framing requirement per activity. Specify the relevant subject, the information the player must extract, when it must become available and what alternate cue can carry that information when the subject is obscured.

| Subject | Required information |
|---|---|
| Attacker | Direction and type of imminent attack |
| Hazard | Boundary of unsafe space |
| Reward | Location, when safe to inspect |

Don't use screen coverage alone as evidence that information is readable. Two attack poses might be individually visible but indistinguishable at the displayed scale. Capture the scene at the smallest supported display size and ask players to identify the next action before they execute it. Compare recognition and response, rather than grading only the final outcome.

## Framing can change with context

A camera might need different framing during aiming, sprinting or entering a narrow passage. Specify transitions and what happens if multiple requests compete. If the camera moves for cinematic composition while the player still has movement control, test whether the player's intended direction remains understandable.

Use [[Game Design/Level and Encounter Design/Wayfinding and Environmental Communication\|wayfinding]] for environmental cues and [[Game Design/Game UX UI and Accessibility Design/Visual Hierarchy and Information Density\|visual hierarchy]] for competing information. The [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Practice Exercise\|Switchback Yard]] exercise compares centered and forward-offset framing using a simple measurable view.

## Example: reveal the decision before the turn

A corridor ends at a left turn and a right turn. The left route has a visible hazard and the right has a resource. If the camera only reveals both after the player has committed to forward movement, the choice becomes a reaction test rather than a route decision.

Place a marker at the intended decision point. Then test an approach at walking and sprinting speeds, with the camera at the minimum and maximum supported distance. Record the first moment each route is identifiable and the earliest safe point for changing direction. A wide view might reveal the hazard sooner but reduce the size of the details players need. A narrower view may support atmosphere while requiring another cue. See [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|Movement Metrics and Level Integration]] and [[Game Design/Camera Movement and Traversal Design/Camera Assistance and Player Control\|Camera Assistance and Player Control]].

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].

[[Game Design/Mathematics for Game Designers/Trigonometry Angles and Circles\|Trigonometry]] gives an ideal reference for camera coverage, while [[Game Design/Mathematics for Game Designers/Transforms Matrices and Rotations\|transforms]] help reason about world, camera and screen relationships.

## Set a screen-space expectation

Screen space means positions expressed relative to the displayed image rather than world coordinates. Here we use normalized screen coordinates, with horizontal zero at the left edge and one at the right; some engine APIs use pixels or other origins instead. A target at 75% of the screen width is three quarters of the way across the image, regardless of the display resolution. Use this to communicate framing constraints without depending on the designer's monitor.

For a side-scroller prototype, try keeping the character between 25% and 45% of screen width while moving right. Reserve more room ahead than behind. These are trial values. At reversal, the camera shouldn't swing across the whole scene for every tiny movement input. Check the last meaningful direction, speed and time since a deliberate turn.

| Activity | Framing check |
|---|---|
| Approach a jump | Landing boundary and takeoff surface visible before commitment. |
| Aim during combat | Reticle and threat cues aren't hidden by the avatar. |
| Move toward an intersection | Both meaningful route choices shown before braking is required. |
| Retreat | View offers enough rearward information to escape. |

Keep the character's visible size as another variable. Zooming out to show every enemy may reduce each attack tell to a handful of pixels. Record the actual image at the smallest supported output size and compare recognition with the intended audience.

In a [[Game Design/Camera Movement and Traversal Design/Second-Person Camera Design\|second-person view]], the observer's behavior becomes part of composition. If the observed character moves out of frame, the answer may be a change to observer behavior rather than a new camera offset.

## Budget distance for the next decision

Return to the straight-path example. Assume a flat unobstructed route, instantaneous response to the brake command, constant movement speed before braking and constant braking magnitude of 10 m/s². Give the player a trial decision interval of 0.5 s between first seeing a recognizable cue and issuing that brake command.

| Approach speed | Distance before braking | Braking distance | Minimum cue distance |
|---:|---:|---:|---:|
| 4 m/s | 2 m | 0.8 m | 2.8 m |
| 6 m/s | 3 m | 1.8 m | 4.8 m |

Add the two distances to estimate the latest acceptable reveal point. Measure from the relevant collision boundary and include any additional response or clearance budget not already modeled. A cue visible 4 m ahead meets the first condition but not the second under these assumptions. The 0.5 s interval is a prototype test condition, not a measured human reaction time or an accessibility standard.

If the camera can't reveal a hazard early enough, consider geometry, look-ahead, advance audio or another readable cue, or a lower approach speed. Increasing visibility without maintaining recognizable detail doesn't solve the problem.

See [[Game Design/Camera Movement and Traversal Design/Acceleration Deceleration and Momentum|braking estimates]] and [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration|movement metrics]] to check the actual controller.
