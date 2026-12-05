---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/feedback-and-state-communication/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on communicating action results and changes in game state.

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
    B -->|"No"| R["Rejection feedback"]
    B -->|"Yes"| P["In progress feedback"]
    P -->|"Completed"| S["Confirmed result"]
    P -->|"Interrupted"| C["Cancellation feedback"]
```

## Make feedback match the consequence

An empty weapon click tells the player the shot didn't happen, but it may need a visual or haptic equivalent. A resource spending animation can show which resource changed and by how much. A door's movement, sound and indicator can help the player understand which switch affected it.

Too much feedback can be as unhelpful as too little. A reward animation that covers a threat cue may make the next decision harder. Prioritize according to the player's current task.

Test failure and interruption states, not just successful interactions. Does the player know whether they can retry? Does the interface show the updated condition if another system changes it?

See [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|Mastering Clear Action Feedback]], [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]], [[Game Design/Multiplayer Design/Network-Aware Game Design\|Network-Aware Game Design]] and [[Game Design/Game UX UI and Accessibility Design/Error Prevention and Recovery\|Error Prevention and Recovery]].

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

Microsoft's *Xbox Accessibility Guidelines* 103 and 110 discuss alternatives across sensory channels and haptic settings. Not every controller supports vibration and not every player can feel it. Use [[Game Design/Combat Design/Combat Game Feel\|Combat Game Feel]] and [[Game Design/Core Mechanics and Systems Design/Game Feel Practicum\|Game Feel Practicum]] to test signal timing and intensity separately.

