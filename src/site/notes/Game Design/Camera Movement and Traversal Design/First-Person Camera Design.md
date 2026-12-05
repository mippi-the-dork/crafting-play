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
