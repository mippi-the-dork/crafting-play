---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/diegetic-and-non-diegetic-interfaces/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on where interface information exists relative to the world and fiction.

A character checks a device on their wrist to read the remaining oxygen. Another game presents the same value in the corner of the screen. Both can communicate the resource. Neither is automatically more readable or more immersive.

Diegetic information exists within the game fiction. A character could plausibly perceive a wrist display, warning light or written notice in their world. Non-diegetic information is presented to the player without necessarily existing for the character.

Whether information is drawn in world space or screen space is a separate question.

| Example | Exists in fiction? | Presented in game space? |
|---|---|---|
| Readable gauge on a machine | Yes | Yes |
| Objective marker floating above a door, invisible to characters | No | Yes |
| Health bar drawn over the screen, not part of the fiction | No | No |
| A screen overlay representing the character's helmet display | Yes | No, if rendered as a screen-fixed overlay |

These examples describe independent properties rather than a universal taxonomy. Erik Fagerholt and Magnus Lorentzon explored related dimensions and interface categories in their 2009 thesis on first-person shooters.

## Choose what serves the activity

An in-world display can reinforce the fiction, but a moving object may be difficult to read when the player is under pressure. An overlay can make information easy to find, but persistent display of hidden information may interfere with discovery or suspense.

Think about the source of information, the player's ability to perceive it and the circumstances in which it matters. If a player must turn away from danger to check their oxygen, decide whether that interruption is an intended decision or avoidable friction.

Offer alternative presentation where needed. The same state can be conveyed through an in-world light, a readable overlay and audio narration without changing the underlying rule.

Use [[Game Design/Game UX UI and Accessibility Design/HUD Design\|HUD Design]], [[Game Design/Level and Encounter Design/Environmental Storytelling\|Environmental Storytelling]], [[Game Design/Level and Encounter Design/Wayfinding and Environmental Communication\|Wayfinding and Environmental Communication]] and [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations\|Accessibility Design and Accommodations]].

## Use presentation to support the intended cost of checking information

A survival game shows oxygen on a wrist gauge. Reading the gauge requires raising the character's arm and may block part of the player's view. That can be an intentional decision when checking oxygen competes with looking for a threat. It can also be an unnecessary barrier if the pose is hard to see or perform.

Separate the oxygen rule from its representation. The same authoritative value can be delivered by a gauge, an optional overlay and a spoken status. An alternate presentation shouldn't create a different oxygen balance unless that is an explicit game rule.

| Choice | Design question |
|---|---|
| In-world gauge | Can it be inspected reliably at the required moment? |
| Screen overlay | Does it reveal more than the character is meant to know? |
| Audio cue | Can the meaning be conveyed without conflicting with other sounds? |
| Optional text | Can it communicate the important state without clutter? |

### Separate the source of a fact from its presentation

Imagine a suit that tracks remaining oxygen. The character can inspect a wrist gauge, and the game can optionally display the same quantity as a screen overlay. Both presentations read the same oxygen state.

The original activity makes inspecting the gauge a deliberate choice. The player can check it while stationary, but raising the wrist obscures part of the view. An alternative overlay makes the amount available without that camera obstruction.

| Property | Wrist gauge | Screen overlay |
|---|---|---|
| Oxygen consumption rule | Unchanged | Unchanged |
| Information source | Suit state | Suit state |
| View obstruction during inspection | Possible | Not required |
| Persistent visibility | Depends on pose | Depends on display policy |

The alternate representation does not need its own oxygen balance. If the two displays disagree, the player cannot establish which value to trust.

Decide whether the cost of checking is part of the intended resource-management experience. If uncertainty is important, an overlay might expose only the same information available during a supported inspection rather than providing continuous access. If the inspection pose is an unnecessary barrier, persistent presentation may be more appropriate.

Test the gauge during traversal, camera changes and poor visibility. Test the overlay with other essential HUD information present. Both versions should preserve the relevant meaning of depletion, recovery and critical remaining supply. Neither a fictional presentation nor a conventional overlay guarantees that the information is readable in use.

## Test the presentation while the camera moves

A device attached to the character may become obscured by animation, field of view or lighting. An objective marker in world space can overlap enemies or disappear behind geometry. These problems don't automatically mean the concept is wrong, but they need a recovery or alternative.

Record the player task and what must be perceived before choosing the interface style. Use [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|3Cs Specifications and Production]], [[Game Design/Game UX UI and Accessibility Design/HUD Design\|HUD Design]] and [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations\|Accessibility Design and Accommodations]] to check the result.

## Exercise: preserve information when its source is obscured

A fictional exploration game displays remaining air on a wrist device. The player begins climbing and the wrist disappears from view. Specify whether the air state remains relevant during climbing and whether the player can safely interrupt the action to inspect it.

Compare an optional overlay, an audible low-air warning and a camera change that exposes the wrist. These are different ways to communicate the same underlying fact. The audible warning alone may not serve a player who cannot hear it, and the camera change may interfere with climbing.

Test critical depletion during the obscured state, not only while the character stands still. Preserve the same depletion threshold and recovery rules between presentations.

## Further reading

- Erik Fagerholt and Magnus Lorentzon, [*Beyond the HUD: User Interfaces for Increased Player Immersion in FPS Games*](https://odr.chalmers.se/items/d5fe6889-4cc6-49c2-ba56-0d759e2f37eb/full) (2009), master's thesis available through Chalmers University of Technology's repository.

## Keep equivalent presentations tied to the same gameplay fact

A fictional diving game displays remaining air on an instrument attached to the character. An optional screen overlay and an audible warning communicate the same underlying air supply. The critical warning begins at twenty units or less.

Suppose air decreases from twenty-five units to fifteen while the instrument is hidden by a climbing animation. The overlay becomes visible, and the character's warning plays. When the climbing animation ends, the instrument becomes visible again.

| Air supply | Instrument when visible | Overlay when enabled | Critical warning state |
|---:|---|---|---|
| 25 | 25 | 25 | Inactive |
| 20 | 20 | 20 | Active |
| 15 | 15 | 15 | Active |
| 21 after refill | 21 | 21 | Inactive |

This fixture defines a shared threshold, not a requirement that all presentations use identical graphics or remain visible at all times. The sound may occur once when entering the critical state rather than repeating continuously. Its trigger and reset behavior need their own explicit contract.

Changing presentation settings must not refill air, reset the warning condition or show a cached amount that conflicts with the current supply. If the optional overlay is enabled while air is already critical, it should immediately represent that state rather than waiting for another threshold crossing.

Test changing the presentation during depletion, after a refill and while the instrument is obscured. Verify the same gameplay information is available through the supported alternatives without forcing a camera change or an inspection animation that prevents the intended action.

The designer establishes the meaning and urgency of the underlying fact. UI, audio and accessibility specialists determine appropriate representations. Engineering establishes the shared state and update behavior. See [[Game Design/Game UX UI and Accessibility Design/HUD Design|HUD Design]] and [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication|Feedback and State Communication]].
