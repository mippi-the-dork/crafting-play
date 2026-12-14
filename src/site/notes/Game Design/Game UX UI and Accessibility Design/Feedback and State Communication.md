---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/feedback-and-state-communication/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on communicating action results and changes in game state.

The player presses the button to open a chest. The button prompt disappears, but the chest stays shut. Did the game accept the action? Is the chest locked? Is a server response pending? The player has no way to know.

Feedback is information about what the system is doing or what happened because of an action. A good response makes the current state understandable.

## Define the action states

| State | Example feedback |
|---|---|
| Available | The interaction is recognizable and the action can be attempted. |
| Unavailable | The chest is locked, with a readable reason. |
| Pending | The request has been sent but isn't confirmed yet. |
| In progress | The opening animation or other process is underway. |
| Complete | The chest opened and the new contents are available. |
| Rejected | The attempt didn't succeed, with useful information about why. |

These states are examples, not an implementation template. Some interactions are immediate and need no pending view. Others can transition between several states or be interrupted.

Don't play the same success cue when a request is merely received and when the effect is confirmed. A networked game might show a local prediction before the authoritative result arrives. If the prediction is corrected, the player needs a readable result, not silent resource duplication or disappearance.

An action can be eligible, rejected, in progress or resolved. Feedback should reflect the actual state of the request instead of assuming success.

```mermaid
flowchart TD
    A["Request"] --> B{"Accepted?"}
    B -->|"No"| R["Rejection<br/>feedback"]
    B -->|"Yes"| P["In progress<br/>feedback"]
    P -->|"Completed"| S["Confirmed<br/>result"]
    P -->|"Interrupted"| C["Cancellation<br/>feedback"]
```

## Make feedback match the consequence

An empty weapon click tells the player the shot didn't happen, but it may need a visual or haptic equivalent. A resource spending animation can show which resource changed and by how much. A door's movement, sound and indicator can help the player understand which switch affected it.

Too much feedback can be as unhelpful as too little. A reward animation that covers a threat cue may make the next decision harder. Prioritize according to the player's current task.

Test failure and interruption states, not just successful interactions. Does the player know whether they can retry? Does the interface show the updated condition if another system changes it?

See [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|Mastering Clear Action Feedback]], [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]], [[Game Design/Multiplayer Design/Network-Aware Game Design\|Network-Aware Game Design]] and [[Game Design/Game UX UI and Accessibility Design/Error Prevention and Recovery\|Error Prevention and Recovery]].

### Keep event feedback and persistent state distinct

A fictional relay consumes one charge when restoration commits. A short animation acknowledges the completed action, while the restored relay remains powered afterward. The player may be looking away when the animation occurs.

| Information | Delivery purpose |
|---|---|
| Request accepted | Acknowledge that work began |
| Restoration committed | Communicate the completed change |
| Relay currently powered | Provide inspectable world state |
| Charge remaining | Support the next resource decision |

A brief completion cue is useful at the moment of transition. It cannot be the only way to discover the current state later. Conversely, a persistent powered indicator does not necessarily communicate who performed the restoration or whether a new request was accepted.

Test a participant who sees the entire interaction and another who returns after it has completed. Both should be able to determine whether the relay is powered. Only the first necessarily witnesses the completion event. A returning player may need a different acknowledgment from someone who just performed the work.

For a networked version, distinguish pending feedback from the confirmed world result. Replaying a missed animation should not repeat the associated resource spend or reward. The presentation consumes the event and reads the state rather than owning the transaction.

Build a feedback specification around these meanings before choosing animation, audio and UI treatments. That gives each discipline room to develop appropriate presentation while preserving one consistent explanation of what happened.

## Design feedback by meaning and channel

A success cue needs to be recognizable in the middle of real play. Start with its meaning, then give each available channel a job.

| Meaning | Visual | Audio or haptic alternative |
|---|---|---|
| Request received | Small state change | Brief neutral tick |
| Action pending | Progress or waiting state | Optional periodic cue |
| Contact confirmed | Target reaction | Contact sound or pulse |
| Rejected | Readable state and reason | Distinct alert |
| Recovered | Available action cue | Optional short confirmation |

These are examples, not a requirement that every state makes a sound. Repetition can bury the most important signals. If a dozen projectiles hit at once, protect the cues that communicate a change of state or an immediate threat. Confirmed success should stay distinguishable from a local prediction.

Microsoft's [*Xbox Accessibility Guidelines*](https://docs.xbox.com/build/game-principles/accessibility/xbox-accessibility-guidelines) [103](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-103-additional-cues) and [110](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-110-haptic-feedback) discuss alternatives across sensory channels and haptic settings. Not every controller supports vibration and not every player can feel it. Use [[Game Design/Combat Design/Combat Game Feel\|Combat Game Feel]] and [[Game Design/Core Mechanics and Systems Design/Game Feel Practice Exercise\|Game Feel Practice Exercise]] to test signal timing and intensity separately.

## Design a hierarchy for competing feedback

A player collects a key during a combat encounter. A large reward notification appears while an enemy begins an unblockable attack. Both cues are correct, but the reward covers the information the player needs to survive.

Make a distinction between urgency and importance. A key may be important to progression but doesn't require covering a threat at that exact moment. A short pickup cue can acknowledge ownership and a quieter journal entry can preserve the information until the player has time to inspect it.

| Cue | Time sensitivity | Presentation choice |
|---|---|---|
| Incoming threat | Immediate | Protect a readable channel |
| Accepted key pickup | Short-term | Brief confirmation, persistent inventory record |
| New optional task | Can wait | Queue or show in a suitable moment |
| Failed critical action | Immediate if a response is needed | Explain the state and recovery |

## Keep feedback grounded in the actual result

If a door opens while the player is looking away, a sound may communicate the change. If several nearby doors use the same sound, players may not know which one opened. Pair the event with an appropriate directional cue or persistent state that can be inspected.

Microsoft's [*Xbox Accessibility Guidelines*](https://docs.xbox.com/build/game-principles/accessibility/xbox-accessibility-guidelines), particularly [XAG 103](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-103-additional-cues), describe alternatives for important visual and audio information. Don't assume a different visual shape is enough for someone who can't see the display, or that a vibration alone communicates the same detailed meaning.

Use [[Game Design/Game UX UI and Accessibility Design/HUD Design\|HUD Design]] and [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations\|Accessibility Design and Accommodations]] to prioritize signals and test them with sound disabled, camera motion and overlapping events.

## Communicate an attempt separately from success

The relay's accepted cue should say that an action has begun. Its committed cue should say the world has changed. When the two cues are indistinguishable, players may assume they already paid the charge cost and can leave.

Use [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise#Production variant: take Signal Crossing into a playable build\|the Signal Crossing production variant]] to compare the feedback states. Start with temporary cues that are distinct in meaning. Then ask the audio, art and UX owners to choose a coherent treatment.

| Event | Information needed |
|---|---|
| Ready but short of charge | Missing resource and how to recover |
| Restoring | Attempt underway and progress |
| Cancelled | Attempt ended, charge still available |
| Committed | Relay restored, exit available |

The HUD is not a second authority for these states. It should not display success because its own progress animation reached the end. Confirm the state from the gameplay result. Audio can support recognition without being the only way a player learns the result.

If a tester interprets the cue incorrectly, ask what they thought happened before prescribing a treatment. The problem may be the sequence, the priority of competing cues or the player's understanding of the rule. See [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations#Keep the gameplay meaning available without sound\|the accessibility example]] and [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes#Copy-ready diagnosis worksheet\|the diagnosis card]].

## Show the evidence behind a rejected action

For a related analytical lens, see [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]]. Translate a shared information contract into observable feedback and test whether its meaning transfers between features. The framework is a way to frame the question, not a substitute for testing the feature.

For a shared-load generator, distinguish which machine is currently active, how much capacity remains and how much the attempted machine requires. A generic rejection means the action didn't happen. It doesn't help the player distinguish an overloaded generator from a broken switch.

If the design depends on discovering the exact reason, preserve the evidence through the attempt, and provide a safe way to repeat it. The [[Game Design/Core Mechanics and Systems Design/Productive Failure and Experimentation\|rejection feedback comparison]] separates whether useful information is available from the cost of trying again.

## Represent uncertainty without presenting an unconfirmed outcome as fact

A player requests a purchase while the result is pending. The interface can immediately acknowledge the input without showing a permanent item grant.

```mermaid
flowchart TD
    A["Request sent"] --> B["Pending: acknowledge input"]
    B --> C{"Result confirmed?"}
    C -->|Success| D["Show granted item"]
    C -->|Rejected| E["Show reason and next action"]
    C -->|Unknown| F["Reconcile; avoid duplicate purchase"]
```

A timeout is not necessarily a rejection. If the outcome remains unknown, communicate that distinction and avoid encouraging another independent purchase until the result can be reconciled.

Test the presentation with immediate, delayed, rejected and unknown results. Design the observable states with engineering rather than requiring a specific network implementation. See [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces|feature contracts]].

## Prevent an older result from replacing a newer confirmed state

A fictional equipment bench allows the player to submit a change and then another change. The authoritative game resolves the first request by equipping A and the second by equipping B. Each result has a revision identifying the resulting equipment state.

| Message received by interface | Confirmed equipment revision | Displayed equipment |
|---|---:|---|
| Initial state | 10 | C |
| Second result arrives first | 12 | B |
| Delayed first result arrives | 12 | B |
| Duplicate second result arrives | 12 | B |

The first result describes a real earlier success at revision 11. It does not describe the current equipment after revision 12 has been confirmed. Under this example contract, the interface does not replace a newer confirmed state with an older one.

A notification about a completed earlier request may still be relevant. Distinguish that historical event from persistent state. If the notification would imply the player currently has A equipped, suppress it or describe its meaning accurately.

This fixture assumes revisions are comparable within one equipment state stream. A different system may use a different identity or reconciliation mechanism. Do not compare unrelated counters or infer authoritative ordering from the order in which animations finish.

Test reversed delivery, identical retries, rejection of the second request and a missing result. For the rejection case, the actual confirmed equipment may remain A; the interface must not assume that the latest requested item always wins.

The gameplay designer establishes which state and consequences must be understandable. Engineering owns authoritative revisions and message handling. See [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering|Events Messages and Gameplay Ordering]] for ordering and [[Game Design/Game UX UI and Accessibility Design/Error Prevention and Recovery|Error Prevention and Recovery]] for uncertain outcomes.
