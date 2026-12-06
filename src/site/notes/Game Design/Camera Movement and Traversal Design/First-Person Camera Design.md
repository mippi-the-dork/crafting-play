---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/first-person-camera-design/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on first-person viewing, aiming and perception.

A first-person camera usually puts the viewpoint close to the character's eyes. The player gets a direct view of the world but has less information about their own body, feet and nearby surroundings.

This changes how you design interactions. A player looking at a ledge may have no visible reference for where their feet actually are.

## Align view, action and body

| Feature | Design question |
|---|---|
| Look input | How quickly and accurately can the player orient the view? |
| Eye height | What does crouching, climbing or uneven ground do to the view? |
| Aim | Does the center of the view match the actual intended hit direction? |
| Weapon or hands | Do they communicate actions without covering essential information? |
| Physical body | Can the player understand collision, reach and available space? |
| Recoil | Which movement is gameplay aim displacement and which is presentation? |

The rendered weapon may not be located at the physical origin of a projectile. A camera may have a clear view of a target while the weapon muzzle is blocked by a nearby object. Establish how aiming, collision and feedback work together. See [[Game Design/Combat Design/Ranged Combat Design\|ranged combat design]].

## Make vertical space readable

Give players references for landing, stairs, low doorways and interaction distance. A floor marker or visible part of the body can help, but don't rely on a single presentation method. Use animation, sound and predictable movement rules to communicate contact and posture.

A camera tightly attached to an animated head may inherit every small rotation and vertical movement. That can make it difficult to aim or uncomfortable to play. Separate the intended gameplay view from optional presentation motion where appropriate. Define which components can be reduced independently.

## Field of view and sensitivity

A wider FOV may reveal more surroundings but reduce apparent object size and change perceived motion. A narrower one may help focus but hide nearby threats. Specify the FOV axis and supported aspect ratios rather than relying on an unexplained number.

Test look sensitivity across devices and aim states. Aiming may use a separate sensitivity setting. Avoid designing critical interactions that require a specific camera setting unless it's an intentional and justified restriction.

See [[Game Design/Camera Movement and Traversal Design/Motion Comfort and Accessibility\|motion comfort]] for settings, [[Game Design/Camera Movement and Traversal Design/Camera Collision and Occlusion\|camera collision]] for near-wall behavior, and [[Game Design/Camera Movement and Traversal Design/Control Design for Play\|control design]] for look input and reference frames.

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].

## Make the body legible without seeing all of it

A player can see a doorway directly ahead but not the width of their collision shape or the edge underneath their feet. This affects ledges, crouching, stepping over obstacles and interacting at close range. The viewmodel (the hands, weapon or other body parts drawn for the player's view) isn't proof of what the collision or attack system can reach.

Use a simple test lane with an opening barely wider than the collision shape, a waist-high barrier, a slope and a low ceiling. Make sure the player can tell whether the action failed because the body didn't fit or because the camera indicated the wrong target.

| Test | Problem to check |
|---|---|
| Aim while pressed against a wall | Eye or crosshair sees a target while the weapon's path is obstructed. |
| Crouch under a beam, release | Camera rises before standing clearance is actually available. |
| Walk to a ledge looking forward | Foot position and distance to the edge are unreadable. |
| Turn while using a wide weapon | Viewmodel and authoritative contact disagree. |

If aiming uses a ray through the center of the view followed by a shot from the muzzle, make both checks explicit. The first identifies intended aim, the second determines whether the shot has a clear path. Decide how a blocked muzzle is communicated before the player wastes a shot.

## Separate look sampling from movement

Mouse displacement and stick deflection are different signals. A mouse reports movement over an interval, while a held stick commonly requests angular velocity. Don't multiply a mouse delta that's already accumulated for the frame by the frame duration again. A stick commanding 120 degrees per second at full deflection takes 0.75 s for a 90-degree turn, ignoring acceleration and limits.

Check sensitivity across target refresh rates, FOV settings and supported aim modes. Keep the pitch limits and camera offsets clear in the [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|contract]]. If considering an alternative view through another character, see [[Game Design/Camera Movement and Traversal Design/Second-Person Camera Design\|second-person camera design]] rather than treating it as a first-person offset.
