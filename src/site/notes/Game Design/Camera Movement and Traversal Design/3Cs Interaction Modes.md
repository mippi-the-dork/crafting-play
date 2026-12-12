---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/3cs-interaction-modes/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on coordinating the 3Cs when gameplay changes interaction modes.

The normal movement controller may be excellent, but the character stops obeying it when aiming, climbing or interacting. That's often where 3Cs problems become visible. The game changes what a player can do, what they can see and what their input means at the same time.

An interaction mode is a combination of rules active during a particular activity. You don't need one giant state machine that owns all three Cs. You do need a clear agreement about which system has authority over each behavior.

## Example: third-person exploration

Consider a single-player exploration game with free movement, aiming, mantling and short authored sequences. The following mode records illustrate one possible design. It isn't a standard configuration.

- **Explore**
  - Character: Facing follows requested movement when moving.
  - Camera: Free orbit, with collision handling.
  - Controls: Move relative to camera yaw, look independently.

- **Aim**
  - Character: Facing follows aim yaw, movement can strafe.
  - Camera: Shoulder framing, reduced optional follow.
  - Controls: Move relative to aim yaw, look changes aim.

- **Mantle**
  - Character: Authored traversal motion, collision checked.
  - Camera: Follow destination and keep landing readable, preserve allowed manual look.
  - Controls: No normal movement until completion, an explicit cancel or interruption.

- **Authored sequence**
  - Character: Motion is fixed by the sequence.
  - Camera: Authored framing within safety constraints.
  - Controls: Movement disabled, skip or cancel if supported.

- **Recover**
  - Character: Resume appropriate movement state once safe.
  - Camera: Restore legal view and the current framing policy.
  - Controls: Restore valid context, clear requests that no longer belong.


Define exactly which input means cancel during a mantle. If cancel is permitted only during its approach phase, say so. When the character is in the air after cancellation, normal grounded motion isn't automatically available.

### Resolve a conflict before applying any side effects

Suppose a character is exploring with a free camera. On one simulation update, the player requests a mantle and an enemy hit arrives. The candidate ledge is valid, but the forced hit has priority. The mantle should never acquire motion authority or consume an action resource if acceptance hasn't committed.

```mermaid
flowchart TD
    A[Collect requests] --> B{Forced hit?}
    B -->|Yes| C[Enter recovery]
    B -->|No| D{Valid mantle<br/>requested?}
    D -->|Yes| E[Commit mantle]
    D -->|No| F[Remain exploring]
```

The diagram describes arbitration for these two requests only. It doesn't specify the entire controller. If a mantle has already committed on an earlier update, the hit interrupts an active action instead. That distinction matters when a charge has already been spent or an interaction has already changed the world.

Ask QA to capture the initial mode, requests, winning event, resource change, camera authority and final control context. Verify that the losing request didn't briefly start a camera blend or trigger a completion cue. A correct final character state can still conceal an incorrect intermediate effect.

## Establish how the mode changes

For this example:

- Aim can enter from Explore when the player requests it and the character is grounded. Release returns to Explore. In this fixture, loss of ground also exits Aim; the underlying support state determines the resulting locomotion rules.
- Mantle can enter from Explore or Aim when a valid candidate is selected and the required clearance exists. Entering Mantle leaves Aim.
- A forced interruption takes priority over a mantle request or completion on the same update. It exits the active movement mode into recovery, then the movement system resolves support.
- An authored sequence can start from Explore only when the game is in a safe state. Completion or a supported skip restores a legal camera and Explore if the current state permits it, or Recover if the exit is invalid. Airborne support alone is not an invalid state unless the activity contract requires ground.
- After any transition, an old press intended for a different context is not reinterpreted as a new action.

These are deliberately limited rules. An actual game needs decisions about requests such as entering a sequence during a mantle, target loss, simultaneous inputs and other exceptional conditions. If a transition isn't specified, don't assume it's allowed.

```mermaid
flowchart TD
A["Explore"] -->|Aim requested| B["Aim"]
    B -->|Release| A
    A -->|Valid mantle| C["Mantle"]
    B -->|Valid mantle| C
    C -->|Forced interruption| D["Recover"]
```

This is a subset of the transitions, focused on leaving Aim for Mantle and interruption. Sequence entry, normal mantle completion and recovery resolution still need their own tests.

## Test the handoff between the Cs

| Test | Expected behavior under this example |
|---|---|
| Hold movement, enter Aim | Requested direction uses the defined aim basis, facing changes to aim and strafe remains legal. |
| Aim, then accept Mantle | Aim ends, normal steering is restricted, the view follows the mantle policy. |
| Mantle, then take a forced hit | Interruption wins, motion and camera restore through recovery, no unexpected extra attack or jump. |
| Hold an action through an authored sequence | Old input does not automatically become a new press when control returns. |
| Exit Aim next to a wall | Camera returns toward a valid exploration pose without crossing geometry. |

A test for the camera alone can't tell you whether the transition is good. Check character state, active input context, resolved view and feedback together. Include entry and exit, rapid repeated mode changes, externally forced interruptions and death or respawn.

## Keep shared priorities explicit

If two systems request the same property, decide how they combine. A camera's physical collision constraints may take precedence over an authored position, while an active aim mode decides orientation. Optional camera shake must respect the agreed comfort settings. An animation can suggest facing without taking authority away from the gameplay controller, unless the state intentionally grants it.

This is where the [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity model]] is useful: create reusable patterns for state handoffs instead of solving each authored scene with a special rule. Document intentional exceptions. Use [[Game Design/Camera Movement and Traversal Design/Locomotion States and Transitions\|locomotion states]], [[Game Design/Camera Movement and Traversal Design/Control Design for Play\|control reference frames]], [[Game Design/Camera Movement and Traversal Design/Camera Assistance and Player Control\|camera authority]] and [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|the 3Cs production contract]] to specify each part of the relationship.

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].

## Make entry and exit a matched pair

Treat a mode transition as a series of decisions that need to succeed together. Before handing control back, the character has to be in a valid state, the camera needs a valid pose and the controls need a context that matches both. A mode should not wait forever for an animation event that may never arrive.

Consider a remote observer sequence in which the player continues controlling their original character while seeing through a guard. This is a [[Game Design/Camera Movement and Traversal Design/Second-Person Camera Design\|second-person view]], not a possession mechanic.

| Event | Character | Camera | Controls |
|---|---|---|---|
| Enter observer view | Keep current legal movement | Switch to guard viewpoint | Retain character-relative steering |
| Guard turns | Keep resolving original motion | Follow guard orientation | Keep the same steering basis |
| Guard loses sight | Continue or restrict per mechanic | Defined loss cue | Preserve permitted actions |
| Guard becomes unavailable | Keep original subject legal | Restore valid normal rig | Clear observer-specific requests |
| Forced interruption | Resolve new movement authority | Restore allowed view | Restore matching context |

If the game allows held directional input to transfer but requires fresh button presses, say so instead of clearing everything by default. Test a held direction during entry and exit and a button pressed on the exact transition update.

For any mode that can end unexpectedly, build one debug shortcut that forces the exit. Use it to test interruption before every authored waypoint, including when the original avatar is near geometry. The [[Game Design/Camera Movement and Traversal Design/Locomotion States and Transitions\|movement recovery]] and camera restoration must agree on the first playable update.

## Review the first playable update

- [ ] The character has a legal position and a resolved support state, including airborne if appropriate.
- [ ] The active camera is valid for that position.
- [ ] The input context matches the permitted actions.
- [ ] Held directions and old presses follow the declared handoff policy.
- [ ] A canceled mode cannot restore its old camera or input rules later.

Test the same checks when the mode ends normally, when it is interrupted and when a supported skip ends it.


## Copy-ready mode handoff worksheet

Use one record for each supported transition. Fill in the outgoing and incoming modes before deciding which subsystem handles each part of the handoff.

```markdown
### Mode transition
- From / to:
- Entry request and required conditions:
- Character state and movement authority:
- Camera authority and valid framing:
- Input basis and permitted actions:
- Held direction / buffered action policy:
- Priority on simultaneous requests:
- Normal completion:
- Forced interruption or cancellation:
- First playable update test:
- Owner and unresolved dependencies:
```

Run the same record against a normal exit and a forced interruption. If either case changes the rules, record the difference rather than adding an exception that only exists in code.

## Resolve late events from a mode that already ended

Imagine the mantle animation sends a completion event after a hit has canceled it. If that event restores the exploration camera regardless of the current mode, it could override the recovery camera or even a newly accepted mantle.

For this example, give each accepted mantle a distinct action identity. Completion applies only to the still-active action, and that action must still satisfy its exit conditions. A forced interruption invalidates that identity before choosing the next movement state and camera policy.

| Event | Expected result |
|---|---|
| Accept mantle A | A owns traversal motion. |
| Hit cancels A | Recovery owns motion; A is no longer active. |
| Completion for A arrives | Ignore it. |
| Recover, accept mantle B | B owns traversal motion. |
| Another completion for A arrives | B remains active. |
| Completion for B arrives | Resolve B's valid exit. |

The identity is a way to describe the rule, not a required implementation. The important requirement is that an old callback cannot change a newer action's rules. Have engineering help establish which events can arrive late and expose the active action and mode in the test capture.

Check the corresponding movement transitions in [[Game Design/Camera Movement and Traversal Design/Locomotion States and Transitions|Locomotion States and Transitions]] and define how pending input is treated using [[Game Design/Camera Movement and Traversal Design/Input Buffering and Forgiving Mechanics|input buffering]].

For activity-level modes rather than local 3Cs transitions, see [[Game Design/Core Mechanics and Systems Design/Game Modes and Activity Transitions|Game Modes and Activity Transitions]].
