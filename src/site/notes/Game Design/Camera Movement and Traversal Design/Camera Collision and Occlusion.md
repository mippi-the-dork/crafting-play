---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/camera-collision-and-occlusion/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on maintaining useful visibility around geometry and other subjects.

The character fits through a doorway, but the camera doesn't. When the player tries to turn, the view snaps into the character's back and hides the exit.

Camera collision and character collision solve different problems. Occlusion means something blocks the view of a useful subject even if the camera itself isn't colliding.

## Check the desired camera pose

A camera's intended position may be inside a wall or behind an obstruction. Define how it finds a legal alternative and how it returns to the desired position when the space clears.

| Response | Useful case | Trade-off |
|---|---|---|
| Shorten the camera distance | Wall behind the camera. | Character may fill the view and hide nearby threats. |
| Reposition or rotate | Another angle preserves visibility. | Automatic movement may fight player input. |
| Fade selected foreground geometry | Object blocks an important subject. | Can reveal unintended information or confuse spatial boundaries. |
| Change to a close view | Tight corridor with insufficient space for a distant camera. | Changes framing, and sometimes control expectations. |

Define which geometry can obstruct the camera and which can fade. A transparent fence may block the camera physically if it has collision, yet not block the player's perception of an enemy. A decorative plant may hide the character visually without blocking movement.

A camera update first resolves a legal position, then evaluates useful framing. The actual implementation may combine checks, but both requirements need to hold.

```mermaid
flowchart TD
    A["Desired camera pose"] --> B{"Legal pose?"}
    B -->|No| C["Find legal fallback"]
    B -->|Yes| D["Check subject visibility"]
    C --> D
    D --> E{"Useful framing?"}
    E -->|Yes| F["Present view"]
    E -->|No| G["Evaluate alternate framing"]
```

## Don't use one ray as proof of visibility

A line to the character's chest might be clear while the feet and landing surface are hidden. A ray to the camera center may miss a nearby corner that intersects the view's near plane. Engineering can evaluate sweeps, multiple samples or other solutions. The design needs to define which subjects must remain visible and what acceptable fallback behavior looks like.

When the camera moves inward to avoid collision, returning to full distance instantly can produce distracting motion. A slower return may help, but smoothing must not carry the camera through an obstacle or leave an important obstruction unresolved. Define the constraints before tuning the smoothing.

## Test awkward spaces

Test tight corners, wall-hugging, overhead beams, stairs, moving doors, narrow tunnels, large characters and cameras on both shoulders. Include entering and backing out. Test what happens when the camera starts invalid after a respawn or teleport.

Remember that camera-to-target visibility doesn't establish an attack line or an interaction's permission. Those are separate rules. See [[Game Design/Camera Movement and Traversal Design/Third-Person Camera Design\|third-person camera design]], [[Game Design/Level and Encounter Design/Spatial Metrics and Gameplay Geometry\|spatial metrics]] and [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|level integration]].

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].

[[Game Design/Mathematics for Game Designers/Geometry Bounds and Intersection Tests\|Geometry and bounds]] explains the shapes behind spatial checks. [[Game Design/Design Tooling and Data-Driven Design/Gameplay Debug Visualization\|Debug visualization]] helps show what the actual camera collision query resolved.
