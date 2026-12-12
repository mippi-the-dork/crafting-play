---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/camera-collision-and-occlusion/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on maintaining useful visibility around geometry and other subjects.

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

A camera update first resolves a legal position, then evaluates useful framing. The actual implementation may combine checks, but both requirements need to hold. Recheck legality after changing the pose and bound the number of candidate attempts. If no candidate meets all requirements, use a defined fallback without violating hard constraints.

```mermaid
%%{init: {"flowchart":{"nodeSpacing":12,"rankSpacing":24,"padding":7}}}%%
flowchart TD
    A["Desired camera pose"] --> B{"Legal pose?"}
    B -->|No| C["Find legal fallback"]
    B -->|Yes| D["Check subject<br/>visibility"]
    C --> D
    D --> E{"Useful framing?"}
    E -->|Yes| F["Present view"]
    E -->|No| G["Evaluate<br/>alternate framing"]
    G --> H{"Permitted candidate<br/>available?"}
    H -->|Yes| B
    H -->|No| I["Use defined fallback"]
```

## Don't use one ray as proof of visibility

A line to the character's chest might be clear while the feet and landing surface are hidden. A ray to the camera center may miss a nearby corner that intersects the view's near plane. Engineering can evaluate sweeps, multiple samples or other solutions. The design needs to define which subjects must remain visible and what acceptable fallback behavior looks like.

When the camera moves inward to avoid collision, returning to full distance instantly can produce distracting motion. A slower return may help, but smoothing must not carry the camera through an obstacle or leave an important obstruction unresolved. Define the constraints before tuning the smoothing.

### Specify what visibility means for the current action

A wall can block the lower half of a character without making exploration impossible. The same obstruction during a precision jump may hide the only useful landing cue. Define visibility in relation to the task rather than requiring every point of the character to be visible at all times.

Use three candidate camera poses in a fictional jump fixture. Each has been checked for physical clearance. Pose A shows the character's torso but hides the landing edge. Pose B shows the torso and landing edge. Pose C shows both and also reveals an enemy behind an opaque wall that is intended to conceal it.

| Pose | Result |
|---|---|
| A | Legal position, inadequate landing information |
| B | Legal and useful |
| C | Useful framing, violates information rule |

Choose B under this fixture's rules. If B becomes unavailable, a fallback could use an alternate permitted angle or a landing cue. Do not automatically choose C because it has a higher visibility score. A forbidden information exposure is a constraint, not a small penalty that can be outweighed by composition.

Have engineering expose the candidate rejection reasons. QA can then distinguish a collision failure, a readability failure and an information-permission failure even when all three cause the same visible camera snap.

## Test awkward spaces

Test tight corners, wall-hugging, overhead beams, stairs, moving doors, narrow tunnels, large characters and cameras on both shoulders. Include entering and backing out. Test what happens when the camera starts invalid after a respawn or teleport.

Remember that camera-to-target visibility doesn't establish an attack line or an interaction's permission. Those are separate rules. See [[Game Design/Camera Movement and Traversal Design/Third-Person Camera Design\|third-person camera design]], [[Game Design/Level and Encounter Design/Spatial Metrics and Gameplay Geometry\|spatial metrics]] and [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|level integration]].

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].

[[Game Design/Mathematics for Game Designers/Geometry Bounds and Intersection Tests\|Geometry and bounds]] explains the shapes behind spatial checks. [[Game Design/Design Tooling and Data-Driven Design/Gameplay Debug Visualization\|Debug visualization]] helps show what the actual camera collision query resolved.

## Give collision and recovery different rules

Consider a camera that wants to sit 3 m behind the character. A wall permits a distance of only 1 m after the collision probe and clearance have been resolved. Retract it to a safe pose. If the next update permits 3 m again, a gradual extension is often less disruptive than a full pop outward.

For a hypothetical return speed of 4 m/s with an unobstructed path, recovering the 2 m takes 0.5 s. That's a fixed-speed return model, not a spring. Each intermediate pose still needs clearance checks. A moving door can close again during recovery.

| Condition | Expected priority |
|---|---|
| Desired pose intersects wall | Resolve legal position immediately. |
| Obstruction remains | Maintain a legal pose, seek useful framing. |
| Clearance returns briefly | Avoid repeated outward pops. |
| Clear path is sustained | Recover toward the desired composition. |
| No useful legal pose | Apply a defined close view or other fallback. |

Use hysteresis when a boundary flickers. That means the rule for leaving a state differs from the rule for entering it. For example, safety retraction happens immediately but optional outward recovery waits for stable clearance. Don't delay an inward correction to achieve a smooth transition.

Test the camera against thin posts, foliage, low ceilings and other characters. A collision sweep around the camera origin doesn't guarantee that the near clipping plane avoids every visible surface. Keep collision legality, target visibility and unintended information exposure as separate tests. See [[Game Design/Camera Movement and Traversal Design/Camera Framing and Composition\|composition]].

## Test retraction independently from extension

In the following paper model, the desired rig length is 3 m. The collision query provides a maximum legal length for the current rig path, already accounting for clearance. The camera retracts immediately when necessary. It extends by at most 0.4 m per update, and only when clearance has been continuous for two successive updates. Use a 0.1 s update interval.

| Update | Legal length | Resolved length |
|---:|---:|---:|
| Start | 1 m | 1 m |
| 1 | 3 m | 1 m |
| 2 | 3 m | 1.4 m |
| 3 | 1.2 m | 1.2 m |
| 4 | 3 m | 1.2 m |
| 5 | 3 m | 1.6 m |

Any update without full 3 m clearance resets the consecutive clearance count, even when it does not require retraction. For this particular fixture, full 3 m clearance is required to count an update toward extension. A game could permit extension to a partial legal distance instead. Specify the policy explicitly.

This is a scalar length test along a fixed path. It doesn't establish that a rotating rig or the swept recovery path is collision-free. If no valid pose exists on the current rig path, use the fallback policy rather than hiding the problem inside the interpolation. The fallback must itself be checked for legality or use an explicitly supported alternate presentation.

In the debug capture, show the requested rig, legal length, resolved pose and visibility tests separately. A visible camera position isn't proof that an enemy, exit or landing is readable. Use [[Game Design/Camera Movement and Traversal Design/Camera Framing and Composition|framing checks]] to test that second requirement.

## Check what happens when the camera recovers at a junction

A camera can satisfy collision clearance while moving through a pose that temporarily hides the next decision. Consider a character emerging from a narrow passage into a room with an enemy on the left and a mandatory exit on the right. A fast extension may reveal both quickly but produce a distracting change in framing; a slow extension may preserve comfort while delaying visibility.

Construct two recovery variants using the same collision rules, character path and exit placement. Capture the moment the character clears the passage, the first frame each relevant subject is visible and the first moment the player can act on that information.

Evaluate visibility before changing recovery speed. If the exit remains hidden even after the camera reaches its desired pose, the issue may be composition or level geometry instead.

See [[Game Design/Camera Movement and Traversal Design/Camera Framing and Composition|camera framing]] and [[Game Design/Level and Encounter Design/Wayfinding and Environmental Communication|wayfinding]].
