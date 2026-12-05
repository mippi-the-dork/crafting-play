---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/top-down-side-scrolling-and-fixed-cameras/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on constrained views, screen-relative movement and authored framing.

Giving players a free camera isn't always useful. A puzzle might work because everyone sees the same relationships. A platformer might need an automatic view that leaves room ahead of the character.

A restricted camera can reduce the work the player needs to do, as long as it keeps the necessary information available.

## Choose the projection and follow behavior separately

| Camera approach | Common design problem |
|---|---|
| Top-down orthographic | Overlapping objects and height relationships may be hard to judge. |
| Angled perspective | Distant objects appear smaller and screen directions may not align with world axes. |
| Side-scrolling | Follow behavior may hide landing spots or upcoming threats. |
| Fixed room view | Transitions can change the apparent direction of held inputs. |
| Authored rail | Progress may outpace the planned camera framing. |

Top-down does not imply orthographic projection, and a side-scrolling game can use 3D geometry. Choose the presentation that supports the required actions and information.

## Use camera windows and look-ahead

Instead of following every tiny motion, a side-scrolling camera can allow the character to move within a region before it follows. This is often called a camera window or dead zone. It differs from an input dead zone. One affects camera motion, the other ignores small input values.

A camera can also place more of the view in the direction of intended movement. If it switches immediately whenever the player taps the other direction, the view may jerk back and forth. Use a rule that reflects meaningful movement direction, intentional inspection or a short delay.

Don't assume that centering the character is always the right framing. Test ascent, descent, reverse movement and enemies approaching from behind. Itay Keren's *Scroll Back: The Theory and Practice of Cameras in Side-Scrollers* (2015) discusses examples of camera windows, forward focus and other techniques tailored to gameplay.

## Manage changes in view

In a game with fixed camera rooms, walking across a boundary might trigger a cut to the next view. If the input is screen-relative, establish whether a held direction keeps its old world meaning until the player releases it. A cut shouldn't unexpectedly redirect the character into danger.

In a shared-screen multiplayer game, determine how far apart characters can move, whether the camera expands, and what happens if one player reaches the edge. See [[Game Design/Multiplayer Design/Multiplayer Session Design\|multiplayer session design]] and [[Game Design/Camera Movement and Traversal Design/Control Design for Play\|control reference frames]].

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].
