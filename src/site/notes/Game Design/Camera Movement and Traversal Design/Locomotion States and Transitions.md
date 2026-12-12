---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/locomotion-states-and-transitions/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on defining valid movement states, permissions and interruptions.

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

### Separate a movement permission from a speed modifier

Consider a fictional grounded controller with an ordinary maximum speed of 4 m/s and a sprint speed of 6 m/s. A mud volume multiplies the permitted speed by 0.5. Aiming prohibits sprint and limits maximum speed to 2 m/s before environmental modifiers.

| Activity | Dry ground | Mud |
|---|---:|---:|
| Ordinary movement | 4 m/s | 2 m/s |
| Sprint | 6 m/s | 3 m/s |
| Aim | 2 m/s | 1 m/s |

In this example, aim wins over sprint permission, and mud affects the speed permitted by the surviving activity. Entering aim while sprinting in mud changes the requested cap from 3 to 1 m/s. It doesn't necessarily change achieved velocity immediately. The acceleration and braking contract determines how the body reaches the new cap.

Now leave the mud while remaining in aim. The cap becomes 2 m/s, not 6. Release aim while sprint is still held. Decide whether the held sprint request can resume or needs a fresh press; for the latter policy, the player must release and press sprint again. For this fixture, require a fresh press after aim. This prevents a previously suppressed activity from starting unexpectedly.

Check each combination before adding an authored animation for it. The number of poses doesn't need to equal the number of gameplay combinations. Use the active permissions and resolved movement as the basis for animation selection.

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

## Separate support, activity and restrictions

You can be airborne, aiming and affected by a slow status at the same time. Those don't necessarily need a unique locomotion state called AirborneAimSlowed. Track independent facts separately where they don't require exclusive authority over the same behavior.

| Layer | Example values |
|---|---|
| Physical support | Grounded, airborne, attached |
| Active movement authority | Normal, mantle, knockback |
| Modifiers | Slowed, encumbered, acceleration bonus |
| Input context | Exploration, aim, interaction |

This is a design decomposition, not an instruction to implement four state machines. Engineering can decide how to represent it. Design needs to specify which combinations are legal and which source wins a conflict.

Suppose a mantle completes on the same update a knockback is received. If the knockback wins, invalidate the mantle completion request, resolve the character's physical support and evaluate the next legal movement state. Don't restore grounded control simply because the old mantle expected a grounded destination.

Use a state trace with the reason for each transition. If the character is stuck, identify which exit condition never became true. Include targets disappearing, blocked destinations and pause or reset. See [[Game Design/Camera Movement and Traversal Design/3Cs Interaction Modes\|interaction modes]] for the corresponding camera and control restoration rules.

## Test the losing transition too

Consider a simplified controller with Grounded, Airborne, Mantling and Recovering states. A normal mantle completion requires a valid destination and support. A forced hit takes precedence over completion. Recovery ends only after its restriction has cleared; the current support then determines whether normal motion resumes on the ground or in the air.

| Active state | Events or conditions | Next state |
|---|---|---|
| Mantling | Completion, valid destination, no hit | Grounded |
| Mantling | Completion and forced hit | Recovering |
| Mantling | Blocked destination, no hit, no valid support | Airborne |
| Recovering | Restriction ends, ground support | Grounded |
| Recovering | Restriction ends, no support | Airborne |
| Recovering | Restriction still active | Recovering |

For the blocked destination case in this example, the character must be returned to a collision-safe position with no valid support before ordinary airborne motion resumes. If there is no safe airborne position, the game needs a separate recovery policy.

Define effects as well as destinations. The accepted transition out of Mantling releases its motion authority, invalidates pending completion events and updates the camera and controls. A rejected transition must not perform these exit effects. If a different transition wins the same update, only that accepted transition owns the handoff. Test completion followed by a duplicate completion, a hit on the same update and a delayed completion after recovery. Give each mantle attempt an identity so a stale completion from an earlier attempt cannot finish a newly started mantle. See [[Game Design/Camera Movement and Traversal Design/3Cs Interaction Modes|3Cs mode handoffs]] for the corresponding action identity example.

> [!warning]
> Don't use the animation's nominal end time as the only way out of a gameplay state. A canceled or replaced animation may never deliver its expected event. Specify the normal exit, interruption and fallback with the implementation owners.
