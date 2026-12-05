---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/locomotion-states-and-transitions/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on defining valid movement states, permissions and interruptions.

A player jumps, catches a ledge, presses attack and then gets hit by an enemy. Which system controls their movement at that point? Can they fall? Can they attack again before landing?

Locomotion states help answer these questions. A state is a meaningful condition that changes what rules are active. Avoid treating every animation clip as a separate gameplay state unless it actually changes behavior.

## Example state contract

| State | Movement behavior | Exit conditions |
|---|---|---|
| Grounded | Use ground acceleration and braking. | Jump accepted, support lost, mantle accepted, forced interruption. |
| Airborne | Apply air steering and gravity. | Valid landing, ledge caught, out-of-bounds or forced interruption. |
| Hanging | Hold the character at an accepted grip. | Climb accepted, drop, grip lost or interruption. |
| Mantling | Follow agreed traversal motion and collision rules. | Complete, blocked, interrupted or invalid support. |
| Recovering | Apply restricted movement and communicate recovery. | Recovery ends or an explicit interrupt occurs. |

This is a possible state design, not a complete controller. Define priority when conditions happen together. If a mantle command arrives on the same update as a hit, does the hit interrupt it before it starts or after? Which state is entered if a mantle fails and there is no ground under the character?

## Avoid unnecessary state explosion

Sprinting, aiming and being slowed by mud may be independent properties rather than mutually exclusive locomotion states. Separate the base movement mode from modifiers where their rules permit it. Otherwise you end up with states like sprinting-aiming-slowed-grounded and have to specify every combination.

This doesn't mean all modifiers can simply stack. Define how they combine and what wins when they conflict. If aiming restricts sprinting, say so in the action permission rules.

## Design the transition, not just the state

Animation changes, camera modes and control contexts need to agree about when a transition begins and ends. A character may show a crouch animation before the collision shape changes, or vice versa. During that interval, make sure the player can't appear to fit somewhere they cannot actually traverse.

Keep a record of accepted or rejected transition events. It's useful when QA reports that a character occasionally gets stuck after a ledge grab. See [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|mechanic specifications]], [[Game Design/Camera Movement and Traversal Design/Climbing Mantling and Vaulting\|climbing and mantling]] and [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|3Cs specifications]].

## Specify what happens halfway through a transition

A transition is not necessarily an atomic switch from walking to sprinting. The character can be in a visual blend while gameplay already uses sprint rules. Make that distinction explicit. Decide what happens if a new input arrives during acceleration, if ground disappears during a stop animation or if a stun interrupts a turn.

| Layer | Example ownership |
|---|---|
| Gameplay | Current movement permission and speed limit |
| Controller | Legal trajectory and collision result |
| Animation | Pose, blend and foot placement |
| Camera | View and transition behavior |

An animation transition can be interrupted without reverting the gameplay state. Conversely, a gameplay interruption can require a new pose immediately. Document the fallback when the authored transition cannot finish. See [[Game Design/Camera Movement and Traversal Design/Animation and Gameplay Integration\|Animation and Gameplay Integration]] for root motion, warping and event ownership.

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].
