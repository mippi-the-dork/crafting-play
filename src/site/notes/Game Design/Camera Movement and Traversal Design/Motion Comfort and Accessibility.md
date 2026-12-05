---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/motion-comfort-and-accessibility/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on reducing avoidable barriers in movement, camera behavior and controls.

Some players can enjoy a fast game but can't play for long when the camera shakes, swings or moves with every step. Others can track the scene but struggle with the precise stick motions required to keep the camera and character pointed in useful directions.

These are design constraints worth investigating before the intended camera behavior is baked into every level.

## Give players useful options

| Setting or alternative | What it may address |
|---|---|
| Adjustable look sensitivity and inversion | Difficulty matching deliberate look input to camera rotation. |
| Reduce or disable camera shake, bob and sway | Unwanted secondary camera motion. |
| Adjustable field of view where appropriate | Differences in comfort and useful peripheral information. |
| Reduce motion blur or other moving effects | Difficulty tracking or reading the scene. |
| Manual recenter or adjustable automatic follow | Difficulty managing repeated look inputs. |
| Remapping, toggle alternatives and digital input options | Physical barriers to simultaneous, repeated or sustained input. |

No setting guarantees comfort for every person. A wider FOV may help one player and make another uncomfortable. Different game modes and hardware also create different constraints.

Microsoft's *Xbox Accessibility Guidelines* discuss motion-related settings and input access. Use relevant guidance with your accessibility specialists, not as a substitute for testing with people who have different access needs.

## Separate presentation and authoritative gameplay

Camera shake might be purely visual or it might move the actual aim direction. If you promise a reduced-shake option, make sure you know what part of the movement it changes. Don't accidentally reduce a player's damage or change targeting in an undisclosed way.

If a camera effect communicates a hazard, provide another readable cue when that effect is disabled. Preserve the rule and the information while allowing different ways to perceive it. See [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|feedback and state communication]] and [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations\|accessibility design]].

## Test the settings as part of the game

Use scenes with repeated movement, rapid direction changes, obstacles and transitions between camera modes. Check that settings persist, don't get overridden by a cinematic or respawn and don't make important cues unavailable. Don't ask players to continue a test if they experience discomfort. Offer breaks, clear stop options and ways to give feedback without continuing the activity.

Work with UX, accessibility and engineering on the specific hardware and implementation needs. Virtual reality and other immersive displays need specialist comfort and input design beyond the scope of this chapter.

## Preserve meaning when players reduce effects

Test with screen shake disabled, camera bob removed, motion blur reduced, vibration off and audio muted where relevant, separately and in combination. A camera shake effect that carries the only indication of a guard break may become an access barrier when disabled.

If reducing a camera effect also changes actual aim, treat that as a gameplay rule and discuss it with the accessibility and technical owners. Prefer a design where controllable presentation motion is separate from the information and authority required to play. Don't ask a participant to tolerate an uncomfortable effect to finish a test.

Microsoft's *Xbox Accessibility Guidelines* 117 (Visual distractions and motion settings) and 110 (Haptic feedback) offer useful checks. See [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|Feedback and State Communication]] and [[Game Design/Camera Movement and Traversal Design/Vehicle Handling and Game Feel\|Vehicle Handling and Game Feel]] for preserving readable motion and impact.

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].

When testing a wider world, include long travel, [[Game Design/World Design and Environmental Systems/Landmarks and Large-Scale Navigation\|navigation]] and region transitions rather than just a movement gym.
