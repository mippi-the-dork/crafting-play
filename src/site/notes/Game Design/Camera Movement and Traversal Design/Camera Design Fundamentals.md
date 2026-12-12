---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/camera-design-fundamentals/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on the camera as the player's source of spatial information.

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

For a perspective camera with horizontal field of view $f$, distance $d$ along its forward axis and a centered symmetric projection, the visible width $W$ on a perpendicular plane is

$$
W=2d\tan\left(\frac{f}{2}\right)
$$

Use the same distance unit for $d$ and $W$. The distance must be positive and the horizontal field of view must be between 0 and 180 degrees, excluding both ends. Convert degrees if your math function expects radians. This does not describe the visible width on angled ground or through obstacles.

### Compare zoom with moving the camera

A perspective camera looking at a 2 m tall subject entirely within the view on a perpendicular plane 5 m away with a vertical field of view of 60 degrees sees a plane height of approximately 5.77 m. The subject fills about 34.6% of image height. Move the camera to 10 m and keep the field of view fixed: the subject occupies about 17.3%. Alternatively, stay at 5 m and widen the vertical FOV until the visible height doubles. This is a zoom out, not a change in viewpoint. The new FOV is about 98.2 degrees.

The two wider compositions agree about the size of that one subject, but they don't show the same spatial relationships. An object at a different depth changes apparent size differently when the viewpoint moves. A camera placed farther back may also encounter a wall or reveal foreground objects that were previously behind the viewpoint.

Compare the two approaches with a character, a nearby column and a distant exit. Keep the character's projected size matched while testing the player's ability to judge distance and approach. Record which cue is lost rather than selecting a camera purely because the composition looks good in a screenshot.

## Define player and system authority

A camera can be player-controlled, authored, automatic or a combination. Decide which source controls orientation and position under each condition. If the player turns the camera to inspect a door, an automatic recentering system shouldn't immediately defeat that intention. See [[Game Design/Camera Movement and Traversal Design/Camera Assistance and Player Control\|camera assistance]].

Build the camera with representative character speed and level geometry. A camera that works on an open plain may be unusable in a hallway. John Nesky's [*50 Camera Mistakes*](https://www.gdcvault.com/play/1020460/) (GDC, 2014) is further reading on camera problems including visibility, spatial judgment and comfort. Itay Keren's [*Scroll Back*](https://www.gamedeveloper.com/design/scroll-back-the-theory-and-practice-of-cameras-in-side-scrollers) (2015) explores camera behavior in side-scrolling games.

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].

## Perspective and control aren't the same decision

First-person and third-person are familiar game camera terms. Here we use second-person as a working term for a separate observer supplying the view while the player controls another subject. Usage varies. These labels don't define the input system or camera projection.

| View | Controlled subject | Source of view |
|---|---|---|
| [[Game Design/Camera Movement and Traversal Design/First-Person Camera Design\|First-person]] | A | A's approximate eye or sensor position |
| [[Game Design/Camera Movement and Traversal Design/Second-Person Camera Design\|Second-person]] | A | Another subject B observing A |
| [[Game Design/Camera Movement and Traversal Design/Third-Person Camera Design\|Third-person]] | A | External observer camera |
| Remote possession | B | B's viewpoint |
    
A game that switches control into B is no longer demonstrating the split between A's actions and B's viewpoint in that last example. A front-facing shot of A is still an external view. A story written in second person is a different use of the term.

## Budget visibility before tuning camera distance

Say an approaching enemy must remain in view at a perpendicular plane 5 m from the camera. At a horizontal FOV of 60 degrees the ideal visible width on that plane is about 5.77 m. At 90 degrees it's 10 m. That's a useful comparison, but widening the view also makes the enemy smaller on screen for a fixed camera distance.

| Horizontal FOV | Ideal width at 5 m |
|---:|---:|
| 60 degrees | 5.77 m |
| 75 degrees | 7.67 m |
| 90 degrees | 10.00 m |

```mermaid
xychart-beta
    title "Visible width at 5 m"
    x-axis "Horizontal FOV (deg)" [60, 75, 90]
    y-axis "Width (m)" 0 --> 12
    line [5.77, 7.67, 10]
```

These are three sampled widths on a plane perpendicular to the viewing direction. This is not a measurement of screen readability or visibility through walls.

A wider image may preserve awareness but lose the detail needed to read an attack. Test both the presence of the enemy and whether its wind-up is recognizable at the target display size. See [[Game Design/Camera Movement and Traversal Design/Camera Framing and Composition\|framing]] and [[Game Design/Mathematics for Game Designers/Trigonometry Angles and Circles\|trigonometry]].

## Check the aspect ratio as part of the camera contract

If the game holds vertical FOV fixed, changing the aspect ratio changes the horizontal coverage. Imagine a symmetric perspective camera with a vertical FOV of 60 degrees, looking at a perpendicular plane 5 m away. Its visible height is about 5.77 m.

| Aspect ratio | Visible width |
|---|---:|
| 4:3 | 7.70 m |
| 16:9 | 10.26 m |
| 21:9 | 13.47 m |

These values are width-to-height ratios multiplied by the visible height, assuming the entire viewport uses the centered projection. The horizontal FOV is 2 × atan(aspect ratio × tan(vertical FOV / 2)); multiplying the vertical angle itself by aspect ratio is not generally correct. If the game instead keeps horizontal FOV fixed, the vertical coverage changes. Letterboxing, split-screen and safe areas can change the usable view again.

Don't approve a camera only at the aspect ratio you happen to use in the editor. Put a relevant exit, threat or landing point near each edge and test what players can see on supported displays.

Capture the intended camera transform, solved transform and any visibility fallback separately in your debug build. If players lose the enemy, you'll know whether the original composition was wrong or collision displaced a good camera.
