---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/motion-comfort-and-accessibility/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on reducing avoidable barriers in movement, camera behavior and controls.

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

Microsoft's [*Xbox Accessibility Guidelines*](https://docs.xbox.com/build/game-principles/accessibility/xbox-accessibility-guidelines) discuss motion-related settings and input access. Use relevant guidance with your accessibility specialists, not as a substitute for testing with people who have different access needs.

## Separate presentation and authoritative gameplay

Camera shake might be purely visual or it might move the actual aim direction. If you promise a reduced-shake option, make sure you know what part of the movement it changes. Don't accidentally reduce a player's damage or change targeting in an undisclosed way.

If a camera effect communicates a hazard, provide another readable cue when that effect is disabled. Preserve the rule and the information while allowing different ways to perceive it. See [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|feedback and state communication]] and [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations\|accessibility design]].

### Verify settings at the point where they affect the experience

Create a small fixture containing a sprint, a landing, a camera handoff and a scripted reveal. List which optional visual motions each event can introduce. Test with the player's settings already selected before the fixture begins, then repeat after loading a saved session.

| Event | Condition to check |
|---|---|
| Sprint | Reduced bob remains reduced during acceleration and steady movement |
| Landing | Reduced impact motion doesn't remove essential contact feedback |
| Camera handoff | New mode inherits the selected comfort policy |
| Scripted reveal | A supported alternate view or skip still communicates required information |

A settings menu can report the correct value while the active camera uses a different configuration. Capture the resolved effect and the active mode, not only the saved setting. Distinguish the stored preference from the effective value after temporary mode-specific restrictions; ending a temporary restriction must not overwrite the preference. Include combinations of settings when they modify the same motion.

Don't use this fixture to rank people by tolerance. Participants should be free to stop, choose their own settings and describe what was difficult without repeating an uncomfortable sequence. The fixture verifies intended behavior and helps identify questions for accessibility specialists. It doesn't establish that the game is comfortable for everyone.

## Test the settings as part of the game

Use scenes with repeated movement, rapid direction changes, obstacles and transitions between camera modes. Check that settings persist, don't get overridden by a cinematic or respawn and don't make important cues unavailable. Don't ask players to continue a test if they experience discomfort. Offer breaks, clear stop options and ways to give feedback without continuing the activity.

Work with UX, accessibility and engineering on the specific hardware and implementation needs. Virtual reality and other immersive displays need specialist comfort and input design beyond the scope of this chapter.

## Preserve meaning when players reduce effects

Test with screen shake disabled, camera bob removed, motion blur reduced, vibration off and audio muted where relevant, separately and in combination. First establish which cues and optional effects remain; then check recognition before a consequential action is required. A camera shake effect that carries the only indication of a guard break may become an access barrier when disabled.

If reducing a camera effect also changes actual aim, treat that as a gameplay rule and discuss it with the accessibility and technical owners. Prefer a design where controllable presentation motion is separate from the information and authority required to play. Don't ask a participant to tolerate an uncomfortable effect to finish a test.

Microsoft's [*Xbox Accessibility Guidelines*](https://docs.xbox.com/build/game-principles/accessibility/xbox-accessibility-guidelines) [117](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-117-visual-distractions-motion) (Visual distractions and motion settings) and [110](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-110-haptic-feedback) (Haptic feedback) offer useful checks. See [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|Feedback and State Communication]] and [[Game Design/Camera Movement and Traversal Design/Vehicle Handling and Game Feel\|Vehicle Handling and Game Feel]] for preserving readable motion and impact.

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].

When testing a wider world, include long travel, [[Game Design/World Design and Environmental Systems/Landmarks and Large-Scale Navigation\|navigation]] and region transitions rather than just a movement gym.

## Check the whole presentation with settings enabled

A camera shake slider doesn't help much if a sprint animation still moves the horizon constantly. Split optional visual motions into named effects and decide which can be reduced independently. Microsoft's [*Xbox Accessibility Guidelines*](https://docs.xbox.com/build/game-principles/accessibility/xbox-accessibility-guidelines), guideline [117](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-117-visual-distractions-motion) (Visual distractions and motion settings), is useful for planning the range of options.

| Effect | Check after reducing it |
|---|---|
| Bob and sway | Aim and contact stay readable. |
| Shake | Impacts still have clear visual, audio or other feedback. |
| Automatic camera rotation | Players can still navigate without constant manual correction. |
| Motion blur | Important movement cues stay visible. |
| FOV adjustment | Reticle, viewmodel and information layout remain usable. |

Check how the options interact. A wide FOV may improve peripheral awareness while making distant targets smaller. Reduced camera lag might make a follow camera respond faster but increase abrupt motion. Give players an understandable preview where possible, and preserve their choices through mode transitions. Avoid forcing a potentially uncomfortable effect merely to preview or select its reduction.

For [[Game Design/Camera Movement and Traversal Design/Second-Person Camera Design\|observer-driven views]], separate the observer's essential orientation from decorative head motion. Consider a stable alternate camera or reduced observer motion mode if the mechanic can support it. In a test session let participants choose settings before movement begins and stop without penalty. Don't use discomfort as a difficulty measurement.

Work with [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing\|accessibility testing]] to plan sessions and preserve participant choice.

## Test the information that survives a settings change

Imagine a melee prototype where a successful guard break produces a camera shake, a distinct enemy stagger pose and an optional sound. The shake is presentation only. The same attack, stagger duration and recovery permissions apply regardless of presentation settings.

| Configuration | What to verify |
|---|---|
| Shake on, audio on | Guard break and recovery can be recognized. |
| Shake off, audio on | Stagger remains visible; sound remains available. |
| Shake off, audio off | Stagger or another visible cue is still readable. |
| Reduced automatic motion | Cue remains available in the resulting view. |

Don't interpret this list as proof of accessibility for every player. A player who cannot rely on the visible cue needs another usable method. Test cue recognition with the intended audience and available access options. Record whether the person could recognize the state before needing to act, rather than only whether the settings toggle worked.

> [!tip]
> Let players change a motion setting before the first scene that needs it. Verify the selected setting after respawn, camera transitions, pause, loading a save and a new session. A setting that works only in the menu preview hasn't been fully tested.

Use [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production|the shared 3Cs contract]] to identify which presentation effects may change without altering the action's authoritative rules.

For preference scope and temporary overrides, see [[Game Design/Game UX UI and Accessibility Design/Game Settings and Player Preferences|Game Settings and Player Preferences]].
