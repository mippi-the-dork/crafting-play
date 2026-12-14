---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/designing-with-game-audio/","dg-note-properties":{}}
---

> **Status: In Progress.** Original working chapter with practical examples; further review and presentation verification pending.

Audio is part of gameplay communication and experience, not simply something added once the rules work. A footstep can reveal an approaching character, a changing engine note can help a player judge acceleration, and a musical transition can change the perceived tension of a space.

The game designer needs to define what the player should understand, feel or decide. Audio specialists own the sound design, mix and audio implementation choices appropriate to their discipline. Agree on the boundary early rather than prescribing a particular sound whenever an interaction is unclear.

## Identify the job of the sound

| Job | Example | Useful design question |
|---|---|---|
| Confirm input | Button response | Did the system acknowledge the attempt? |
| Confirm outcome | Successful crafting cue | Has the item actually been granted? |
| Warn | Approaching threat | How much time does the player need to respond? |
| Convey state | Changing machinery rhythm | Can the player distinguish operating conditions? |
| Support atmosphere | Distant activity | What should the environment suggest without promising a mechanic? |
| Shape pacing | Music transition | Should the transition follow a rule change, a dramatic beat or both? |

Several sounds can contribute to the same experience. They don't all need to communicate the same fact independently, but essential gameplay information needs an appropriate accessible alternative.

See [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication|feedback and state communication]] and [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations|accessibility and accommodations]].

## Specify the event, not the waveform

For a charged attack, document when charging begins, when it becomes eligible, when the action commits, when contact resolves and when it is canceled. A sound marking eligibility should not also imply that damage was applied.

| Event | Gameplay meaning | Audio requirement to discuss |
|---|---|---|
| Charge begins | Action is in progress | Establish ongoing state. |
| Ready threshold | Release can produce charged attack | Communicate readiness distinctly. |
| Release accepted | Action committed | Confirm accepted release. |
| Contact resolved | Target actually affected | Represent the confirmed result. |
| Cancel | Charge ended without attack | Stop or transition ongoing feedback. |

Give the audio team the intended timing relationships and the cases where they can change. They can decide whether a cue uses layers, transitions, parameter changes or another approach. Test the integrated result with animation and gameplay rather than approving each contribution in isolation.

## Review competing signals in context

A warning may be perfectly audible in an empty test map but hard to perceive under music, repeated weapon feedback and environmental noise. Establish which information is important to the current decision and which sounds can become less prominent. The audio team can determine the appropriate mix behavior.

A numerical limit on simultaneous cues may be useful for a fixture, but it does not establish intelligibility by itself. Test recognition in the actual encounter. Avoid solving every communication problem by asking for more volume.

## Exercise: distinguish a gameplay delay from a feedback delay

In a hypothetical action, input is accepted at 50 ms, contact resolves at 180 ms and the player hears the contact cue at 260 ms. The difference between contact and its audio confirmation is 80 ms. That doesn't prove the entire action is too slow.

Compare three versions while holding the rules constant: the original timing, a contact cue aligned to resolution and a cue that intentionally begins before contact as anticipation. Ask players which event they believe each sound communicates. An anticipatory sound should not be mistaken for a confirmed result.

Review the same action with competing sounds and with sound disabled. Use [[Game Design/Core Mechanics and Systems Design/Game Feel and Responsiveness|game feel]] and [[Game Design/Camera Movement and Traversal Design/Animation and Gameplay Integration|animation integration]] to distinguish the relevant timing and presentation contracts.

## Copy-ready audio handoff

```
Player task:
Required information or intended feeling:
Gameplay event and meaning:
Timing window:
Repeat, cancellation and interruption behavior:
Competing signals:
Accessible alternative for required information:
Representative test situation:
Audio owner and design reviewer:
```

This is a discussion aid, not an audio implementation specification. Use [[Game Design/Game Design Production and Collaboration/Cross-Disciplinary Collaboration|cross-disciplinary collaboration]] to agree on the shared result and leave craft decisions with the appropriate owner.

For the study path, see [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration|Game Design Production and Collaboration]].

For the corresponding visual communication contract, see [[Game Design/Game Design Production and Collaboration/Designing with Visual Effects|Designing with Visual Effects]].

## Communicate which signals may be interrupted

A player is operating a machine while an enemy approaches. The machine plays a repeating work sound, the environment has an ambient layer, and the approaching enemy emits a warning. Each may be appropriate on its own, but their information priorities differ.

| Signal | Intended player interpretation | Example requirement |
|---|---|---|
| Machine loop | Work is still in progress | Stop or transition when work ends or cancels |
| Ambient layer | Establish place and mood | May yield when necessary information competes |
| Enemy warning | A threat requires attention | Remain identifiable in the representative encounter |
| Completion cue | Work has actually succeeded | Do not play for a rejected or cancelled action |

Do not dictate a fixed mixing level for each sound in the design specification. The audio owner can evaluate ducking, spatialization, spectral separation and other appropriate techniques. Design supplies the priority, meaning, timing and conditions under which the information matters.

Test the same event with overlapping machine sounds, interruption before completion and audio disabled. Provide a suitable alternative for required information where audio is unavailable. Verify the final experience together rather than judging a sound in isolation.

See [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations|accessibility]] and [[Game Design/Game Design Production and Collaboration/Designing with Visual Effects|visual effects collaboration]].
