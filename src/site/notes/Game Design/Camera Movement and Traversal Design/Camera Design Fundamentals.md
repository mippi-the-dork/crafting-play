---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/camera-design-fundamentals/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on the camera as the player's source of spatial information.

The camera is a gameplay system. It determines what the player has a chance to notice, how they judge distances and whether their next action makes sense.

If a player falls into a pit they didn't know was there, increasing the jump distance may fix the symptom while leaving the real problem untouched.

## Define the camera's job

The camera is the second C in [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|the 3Cs]]. Its job depends on the actions the game asks the player to take.

| Activity | Information the camera should help make available |
|---|---|
| Precision platforming | Takeoff edge, landing target, vertical clearance and next obstacle. |
| Close combat | Character, nearby threats, attack cues and escape space. |
| Exploration | Route options, landmarks, interactables and obstacles. |
| Driving | Upcoming turns, road boundaries and changing hazards. |
| Strategy | Unit relationships, objectives and relevant terrain. |

Not all information needs to be visible at once. An intentional surprise can be part of the experience. The camera shouldn't accidentally hide information the player needs to make an informed decision.

## Separate camera concepts

- Viewpoint is where the camera is positioned.
- Orientation determines the direction it looks.
- View target is the subject or point the camera tracks.
- Field of view (FOV) is the angular extent of a perspective view. Specify whether it is horizontal or vertical.
- Projection determines how the world is mapped onto the screen. A perspective projection makes distant objects appear smaller. Orthographic projection keeps scale independent of depth.
- Framing is the placement and relative size of subjects within the view.

Moving a perspective camera backward and increasing its field of view may both reveal more of the scene, but they don't have the same perspective or occlusion consequences. Orthographic view size is a different parameter from perspective FOV.

For a perspective camera with horizontal field of view f, a plane perpendicular to its forward axis at distance d has a visible width of 2 × d × tan(f/2), assuming a centered symmetric projection. Convert degrees if your math function expects radians. This does not describe the visible width on angled ground or through obstacles.

## Define player and system authority

A camera can be player-controlled, authored, automatic or a combination. Decide which source controls orientation and position under each condition. If the player turns the camera to inspect a door, an automatic recentering system shouldn't immediately defeat that intention. See [[Game Design/Camera Movement and Traversal Design/Camera Assistance and Player Control\|camera assistance]].

Build the camera with representative character speed and level geometry. A camera that works on an open plain may be unusable in a hallway. John Nesky's *50 Camera Mistakes* (GDC, 2014) is further reading on camera problems including visibility, spatial judgment and comfort. Itay Keren's *Scroll Back* (2015) explores camera behavior in side-scrolling games.

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].
