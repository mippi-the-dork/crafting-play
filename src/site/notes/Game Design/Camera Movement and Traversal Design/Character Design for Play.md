---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/character-design-for-play/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on the character as the player's means of acting in the game.

A character's personality can be expressed by how they move as much as by what they say. A heavy character who stops instantly may feel different from one who needs space to brake. Neither behavior is inherently better. Which one serves the game?

This is the Character part of [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|the 3Cs]], not a replacement for [[Game Design/Narrative and Quest Design/Character Goals and Motivations\|narrative character design]].

## Define playable capabilities

Start with verbs and conditions. A verb is an action the player can take. Walk, steer, jump, mantle, push, aim and interact are examples.

| Capability | Design decisions |
|---|---|
| Translate | Speed, acceleration, available directions, surface restrictions. |
| Rotate | Facing direction, turn rate, turning while stationary or moving. |
| Occupy space | Collision width and height, posture, stance, clearances. |
| Interact | Range, angle, target selection and interruption. |
| Commit | Actions that restrict steering or other actions, duration and recovery. |
| Recover | Landing, stagger, falling, out-of-bounds and checkpoint behavior. |

Body dimensions and the rendered model don't always match the actual collision bounds. Keep gameplay reach, collision, animations and cues in agreement at the places that matter. A humanoid's arm may visibly reach a lever while the interaction test requires them to be closer. That's a player-facing inconsistency worth investigating.

### Specify a capability envelope rather than a single number

Imagine two playable explorers sharing the same levels. Explorer A has a collision radius of 0.35 m and B has a radius of 0.55 m. In a simplified straight passage between parallel walls, require 0.05 m of clearance on either side of the collision shape. A requires at least 0.80 m of width and B requires at least 1.20 m. A 1 m passage meets the approved clearance requirement for A but not B under this contract. Physical fit and the additional design margin are separate conditions. These dimensions don't account for turns, other obstacles or a larger swept shape during an animation.

Don't automatically widen every opening. The difference might be a useful character capability if the level provides a meaningful alternative. If both characters are meant to use the critical route, however, either the geometry or the capability contract has to change.

| Fixture | Expected interpretation |
|---|---|
| Common doorway | Both explorers can enter. |
| Narrow optional opening | Only A fits, with a readable reason. |
| Shared interaction beyond opening | Each explorer has a supported route to it. |
| Character switch near opening | Validate the incoming body's position before committing the switch; define rejection or a permitted relocation if it cannot fit. |

A character selection feature needs to account for these differences during level production, not just during balance. Give the level team the approved collision envelope and give animation the required contact landmarks. Test whether players can recognize the difference from the characters' silhouettes and environmental cues.

## Which part is in charge of motion?

Animation can follow simulated movement, or a system can take motion from an animation and apply it to the character. The latter is often called root motion when a character uses movement extracted from an animated root. See [Epic Games' root motion documentation](https://dev.epicgames.com/documentation/unreal-engine/root-motion-in-unreal-engine) for one engine's implementation. Some games mix these methods. For example, walking can respond continuously to movement input while a mantle uses an authored motion with a specific start and end.

Decide which source determines position and facing in each state, who can interrupt the action, whether collision may shorten it and how the animation responds. Don't let the animation and controller both apply full movement to the same action.

## Character feel is part of the promise

A speedy character can still feel deliberate if attacks require commitment. A slow character can feel responsive if starting and stopping are predictable. Use the [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|player fantasy]] to decide what matters and [[Game Design/Camera Movement and Traversal Design/Player Movement Fundamentals\|movement fundamentals]] to start tuning.

Distinguish character facing, movement direction and look direction. They may be independent while strafing. A turn-in-place animation can represent a change in facing without producing translation. A vehicle may be unable to move sideways at all. These rules affect the [[Game Design/Camera Movement and Traversal Design/Control Design for Play\|controls]] and how the [[Game Design/Camera Movement and Traversal Design/Camera Design Fundamentals\|camera]] follows the subject.

Test the base character with actual inputs and representative geometry before finalizing animation coverage. Let the animator and technical owner help decide where authored transitions are needed. The designer needs dependable gameplay behavior, not a demand that every transition take a particular implementation approach.

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].

## Build a body players can judge

Treat collision, visible silhouette and action reach as three related shapes. A character with a long coat doesn't need collision for every fold. But a player should be able to judge whether their body fits through a doorway and whether their attack reaches a target.

| Shape | Used for |
|---|---|
| Movement collision | Legal body positions and contact with world geometry. |
| Interaction volume | Candidate objects the action can reach or select. |
| Rendered body | Pose, silhouette, cues and perceived size. |

Draw these shapes temporarily over the character in a development build. Walk near a wall, reach toward an object and rotate in place. Find where the visible body implies an action the gameplay shape won't allow.

A large playable character may need a wider turn radius, longer anticipation or different step behavior. Don't equate size with slowness automatically. Start from the fantasy and the decisions the character is intended to make.

If two playable characters have different heights, record the camera target height separately from eye height and collision height. A shared camera offset may frame one character well and hide the other behind scenery. See [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|movement metrics]] and [[Game Design/Camera Movement and Traversal Design/Camera Framing and Composition\|framing]]. Verify these dependencies before building enough character-specific assets that changing the metric becomes expensive.

## Test an action where motion authority changes

Consider a character controlled by simulation during walking and by authored motion during a short mantle. At the top of the ledge, the player must regain steering. Choose when that handoff happens and which gameplay state permits it.

| Test | Expected in this example |
|---|---|
| Mantle begins | Walking movement stops supplying displacement |
| Obstruction halfway through | Collision prevents penetration and enters recovery |
| Authored motion finishes normally | Grounded state resumes and steering becomes available if the destination and support are valid |
| Motion is interrupted | No second completion from the abandoned action |

Test holding the movement stick all the way through the mantle and releasing it before the end. The current continuous stick state may need to be evaluated immediately on returning to walking, rather than inheriting a direction recorded at mantle start. Discrete buffered actions still follow their own expiry and context rules.

The designer supplies the expected states and transition behavior. Animation and engineering choose how to deliver the motion without applying it twice. See [[Game Design/Camera Movement and Traversal Design/Locomotion States and Transitions|state transitions]].

## Express expertise through capability and limitation

A playable specialist doesn't need to move like an action hero to feel capable. A character who can safely approach a restless creature, climb to a useful observation point and place a tool precisely may communicate expertise through those capabilities alone.

In Marsh Warden, the first playable character can walk, crouch, climb a short ledge and place a device. Decide which actions should be reliable when performed correctly and which should involve a deliberate commitment.

| Character behavior | Reason to include it |
|---|---|
| Controlled crouch movement | Let the player choose a quiet approach |
| Stable climb to an observation ledge | Provide a predictable way to gather information |
| Tool deployment that can be interrupted before confirmation | Let players reconsider when a creature changes behavior |

Test these actions with the same terrain and creature behavior. If the player is supposed to be deliberate, sluggish control that forces them to fight the interface is not a substitute for decisions about commitment.

Animation and audio can make the character's actions feel practiced, but the gameplay still needs to respond consistently. A placement animation that shows the device leaving the hand before the action resolves might communicate a result that hasn't occurred.

Give the animation team a clear action state and determine what the player can do during each part. Test an interrupted deployment before authoring variations.

See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Worked example: Marsh Warden\|Marsh Warden example]] and [[Game Design/Camera Movement and Traversal Design/Animation and Gameplay Integration\|animation and gameplay integration]]. Use [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Practice Exercise\|the traversal practice exercise]].
