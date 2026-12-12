---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/third-person-camera-design/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on follow, orbit, shoulder and target-aware cameras.

A third-person camera lets the player see the character and nearby space. That can make movement and combat easier to read, but it introduces another moving object that needs to fit into the world.

Start with the player activities rather than picking a fixed distance behind the character.

## Common third-person arrangements

| Arrangement | Useful for | Risk |
|---|---|---|
| Orbit | Inspecting surroundings independently of facing. | Camera rotation changes movement direction if controls are camera-relative. |
| Follow | Moving along routes with less camera management. | The camera can lag behind an important turn. |
| Over-the-shoulder | Aiming and interacting at a useful scale. | Blind side, wall interference and mismatch between aim and muzzle. |
| Target-aware | Keeping character and threat in view. | Losing target, hiding other threats or moving the view too aggressively. |
| Authored zone | Showing particular spaces or events. | Control changes and disorientation at boundaries. |

These arrangements can overlap. A free orbit camera might shift to an over-the-shoulder view while aiming.

## Design the camera rig

Establish a pivot point, camera offset, desired distance, rotation limits, follow behavior and obstruction response. The pivot is the point around which the camera orbits or from which its desired offset is calculated. It doesn't need to sit at the character's exact center.

Separate the desired position from the solved position after collision. A common approach uses a collision sweep (checking a shape along the proposed path) to keep the camera outside geometry. The designer needs to define what happens when the desired distance can't be achieved, rather than prescribing a particular engine component.

A shoulder switch may reveal more around an obstruction, but it also shifts sightlines and possibly aiming. Test near walls on both sides. If the crosshair moves across the target, decide whether to preserve aim or preserve the new framing.

## Lock-on and movement

When a target is locked, the camera may frame both the character and target. The character may face the target while strafing. If the target passes behind the character, the camera and control basis may rotate rapidly. Specify how fast the camera can follow, how to cancel and what happens when the target becomes occluded or invalid.

Use [[Game Design/Combat Design/Defense and Counterplay\|defense and counterplay]] to decide which threats need to remain readable. Use [[Game Design/Camera Movement and Traversal Design/Camera Assistance and Player Control\|camera assistance]] and [[Game Design/Camera Movement and Traversal Design/Camera Collision and Occlusion\|obstruction handling]] to define how automatic behavior interacts with manual input.

Walk through narrow passages, close walls, large enemies, moving platforms and rapid reversals. A third-person camera that feels great in a test arena may fail the moment the player enters a small room.

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].

### Define target retention separately from acquisition

Suppose a lock-on mode acquires targets within 10 m of the character's position and within 35 degrees of the camera's forward direction, measured from the camera to the target. Use the same origins for retention in this fixture. Once acquired, a target can remain locked up to 12 m and 50 degrees, provided it remains valid under the game's visibility rule. These are fictional inclusive thresholds. The wider retention region avoids switching lock state whenever a target moves slightly across the acquisition boundary.

| Target distance and angle | Acquire? | Retain existing lock? |
|---|---|---|
| 9 m, 30 degrees | Yes | Yes |
| 11 m, 30 degrees | No | Yes |
| 10 m, 45 degrees | No | Yes |
| 12.1 m, 20 degrees | No | No |

The table assumes that each candidate satisfies the applicable non-geometric eligibility rules. Target validity is a separate condition. A destroyed or no longer permitted target must not remain locked just because it satisfies the geometric limits. Specify whether temporary occlusion is tolerated and for how long, whether the camera can follow a target behind the player, and how manual cancellation wins over automatic acquisition.

Test two targets crossing in screen space while the player strafes. Target identity should not silently change merely because the other target is closer. If automatic switching is intended, give it an explicit rule and a readable cue.

## Keep aim, facing and travel separate

The avatar may face the reticle, travel sideways and be viewed from an offset behind a shoulder. Those are three different directions. If an animation or camera recentering rule changes one of them, don't assume the other two should follow.

A shoulder camera aims at a point just to the left of a door frame. The camera has an unobstructed line to that point, but the weapon muzzle is behind the frame. Test the actual shot path from the character and give the player a readable obstruction cue. This is a consequence of parallax, the difference between sightlines from two positions.

| View change | Preserve or redefine deliberately |
|---|---|
| Swap shoulders | Aim target, collision solution and new offset |
| Enter lock-on | Target identity, facing rules and move basis |
| Lose lock-on | Manual look orientation and pending requests |
| Camera retracts | Aim mapping and visibility priorities |
| Cut to observer view | Controlled body and direction basis |

That last case can become a [[Game Design/Camera Movement and Traversal Design/Second-Person Camera Design\|second-person view]] when another subject now supplies the view rather than an external rig.

## Tune offset and lag in a real room

Build a corner with a narrow entry, a target just beyond the corner and a wall behind the player. Compare two shoulder offsets with the same FOV and input sensitivity. Enter from both sides, strafe against the near wall and switch shoulders while tracking the target.

Use the same path at walking and sprinting speed. A 0.2 s pure follow delay at a constant 6 m/s would leave the tracked reference point 1.2 m behind its current position along a straight path, after the delay has elapsed. This is additional to the authored rig offset. A smoothed follow rig isn't generally a pure delay, so measure the actual lag during turns and starts instead of assuming this equation describes it. Epic Games' [*Camera Components* documentation](https://dev.epicgames.com/documentation/en-us/unreal-engine/camera-components?application_version=4.27) (Unreal Engine 4.27) describes spring arm retraction and lag as separate tools. They need separate tuning and a policy for [[Game Design/Camera Movement and Traversal Design/Camera Collision and Occlusion\|obstruction]].

## Choose what a shoulder swap preserves

Suppose an external camera is 0.5 m to the right of its centered position. It looks straight forward. A target lies 10 m ahead of the centered position. To center the target, the camera needs to turn about 2.86 degrees left from that straight orientation. After switching to a 0.5 m left offset, it needs to turn about 2.86 degrees right. These are ideal horizontal angles on a plane with no obstruction.

| Policy during swap | Consequence |
|---|---|
| Preserve world aim point | Adjust the view direction toward the existing point. |
| Preserve view rotation | The center ray is translated sideways by 1 m without changing its direction; its intersection with a target surface can change. |
| Preserve target identity | Track the target if still valid; define target-loss behavior. |

None of these policies guarantees that a projectile has a clear muzzle path. A shoulder swap can also be blocked by geometry. Test the swap while standing at each side of a door, aiming at a moving target, and retracting the camera. Verify that a refused swap doesn't silently move the reticle or change the active shoulder.

See [[Game Design/Camera Movement and Traversal Design/First-Person Camera Design|first-person aim alignment]] and [[Game Design/Camera Movement and Traversal Design/Camera Assistance and Player Control|camera priorities]].
