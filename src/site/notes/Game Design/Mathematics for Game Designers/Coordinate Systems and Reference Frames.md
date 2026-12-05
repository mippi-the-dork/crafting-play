---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/coordinate-systems-and-reference-frames/","dg-note-properties":{}}
---

> **Status: Under Review.** Understand where a position or direction is measured.

A character walks forward while the camera rotates. Forward relative to the character might no longer be forward relative to the camera. Both directions are valid. They describe different reference frames.

A coordinate system describes positions relative to an origin and axes. A reference frame defines the origin and orientation used to interpret a value. Units and axis conventions must be stated too.

| Space | Typical question |
|---|---|
| World | Where is the object in the level? |
| Object local | Where is the weapon socket relative to the character? |
| Camera | Where is the target relative to the viewpoint? |
| Screen | Where should a marker appear on the display? |

In a 2D world with +x right and +y up, a character at (4, 2) with no rotation or scaling has a socket at local (1, 0). The socket's world position is (5, 2). If the character is rotated 90 degrees counterclockwise around its origin, that socket moves to (4, 3). The socket's local position didn't change.

## State the convention

A 3D engine may use different axes for forward and up than another engine. It may use a different handedness, which describes how its axes relate to orientation. A screen coordinate system often has y increasing downward. Don't copy a rotation or movement formula without checking these differences.

A position includes the origin. A direction doesn't. Translating a camera changes where it is, not which way it points. Scaling can affect a displacement's length. When you only want a facing direction, use the appropriate orientation and normalize if needed.

See [[Game Design/Mathematics for Game Designers/Vectors Direction and Distance\|vectors]], [[Game Design/Mathematics for Game Designers/Transforms Matrices and Rotations\|transforms]] and [[Game Design/Camera Movement and Traversal Design/Control Design for Play\|control design]] for camera-relative movement and reference frame choices.

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].
