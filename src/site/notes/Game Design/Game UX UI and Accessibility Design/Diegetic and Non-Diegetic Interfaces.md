---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/diegetic-and-non-diegetic-interfaces/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on where interface information exists relative to the world and fiction.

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

## Test the presentation while the camera moves

A device attached to the character may become obscured by animation, field of view or lighting. An objective marker in world space can overlap enemies or disappear behind geometry. These problems don't automatically mean the concept is wrong, but they need a recovery or alternative.

Record the player task and what must be perceived before choosing the interface style. Use [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|3Cs Specifications and Production]], [[Game Design/Game UX UI and Accessibility Design/HUD Design\|HUD Design]] and [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations\|Accessibility Design and Accommodations]] to check the result.

## Further reading

- Erik Fagerholt and Magnus Lorentzon, *Beyond the HUD: User Interfaces for Increased Player Immersion in FPS Games* (2009), master's thesis.
