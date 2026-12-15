---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/dork-model/crafting-clarity-the-art-of-clear-feedback-mechanisms/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This page applies the communication and consistency principles of the [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK Model]] and [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] to feedback across the game.

The player restores power to a station. They hear a generator start, see the lights come on and watch a nearby door unlock. They have a reason to understand that the state of the world changed. See [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|feedback and state communication]] for the states an interaction may pass through.

Now imagine the same interaction with a large electrical effect and a loud impact sound, but no indication of what received power. The response might feel satisfying for a moment, yet leave the player unable to plan their next action.

Feedback is information the game communicates about a change, action, result or ongoing state. Good feedback gives players the information they need when they need it. It doesn't need to explain every internal detail. The [[Game Design/Frameworks & Models/SSM Framework/SSM Framework\|SSM Framework]] helps explain what happens when this information gives players a different mental model from the state the game actually simulates.

## Different jobs for feedback

Use this chapter when the same information must remain understandable across several features. For the timing and result of one action, start with [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|action feedback]].

| Purpose | Example |
| --- | --- |
| Confirm an action | A lever moves and produces a mechanical sound when operated. |
| Communicate a result | The connected gate unlocks when the circuit receives power. |
| Communicate an ongoing state | A health indicator shows the player's current health. |
| Explain a rejected action | A usable door signals that power is unavailable. |
| Communicate an environmental change | Weather, lighting and relevant indicators reveal that conditions have changed. |

[[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|Mastering Clear Action Feedback]] focuses on the sequence from player input to outcome. This page focuses on the shared feedback language that applies to actions and ongoing world states.

## Build a consistent feedback language

Decide what each cue means before choosing how intense it should be. A hit sound that plays when a weapon strikes a surface shouldn't be confused with a cue that specifically confirms damage dealt to an enemy.

| State or event | Information to communicate | Possible presentation |
| --- | --- | --- |
| Puzzle solved | The puzzle condition is satisfied and something has changed. | A mechanism locks into place, a gate opens, or a recognizable confirmation plays. |
| Successful attack | The attack connected, and possibly whether it affected the target. | Impact animation, distinct material or damage sound, suitable optional indicators. |
| Low health | The character is in a vulnerable state. | Readable indicator, accessible alternate signal and optional atmospheric treatment. |
| Environmental transition | Nightfall or a weather change has altered relevant conditions. | Lighting, ambience and state information where necessary. |
| Long-running action | Work is in progress rather than complete. | A continuing animation, progress display or characteristic sound. |

The same meaning can have different presentations that suit the world. A magical door and a powered door don't need identical sound effects, but their unavailable and successful states should be distinguishable using conventions the player can learn.

See [[Game Design/Frameworks & Models/DORK Model/Creating and Maintaining Consistent Visual Language\|Creating and Maintaining Consistent Visual Language]] and [[Game Design/Frameworks & Models/DORK Model/Consistent World Logic - Nurturing Player Engagement\|Consistent World Logic - Nurturing Player Engagement]].

## Timing and competition between cues

Provide acknowledgment promptly when a player's action is recognized. If the response takes time, indicate what is happening and reserve the completion cue for the actual result.

A storm can approach gradually. A player doesn't need a notification every time the weather value changes, but environmental changes that affect their decisions need to be perceptible before the information becomes useless.

Feedback also competes for attention. During combat, a warning about an imminent threat may matter more than a reward notification. Review the timing, contrast, mix and placement of signals in actual encounters rather than looking at each cue in isolation.

Art, audio, UX and gameplay should agree on signal meaning and priority. See [[Game Design/Frameworks & Models/Emotioneering Model/Visual and Audio Representation in Emotional Design\|Visual and Audio Representation in Emotional Design]].

## Multiple sensory channels and accessibility

Visual, auditory and tactile feedback can complement each other. Don't assume that using more channels automatically makes a signal clearer. Each should serve a purpose, and some players may not perceive a particular channel at all.

Microsoft's Xbox Accessibility Guideline 103 recommends additional ways to communicate gameplay-relevant visual and audio information. Apply that principle in context, including nonvisual alternatives where needed.

Give players ways to adjust intensity, duration or presentation of feedback where appropriate. For example, disabling controller vibration or reducing screen shake shouldn't make an important warning impossible to recognize. If captions convey sounds, include the relevant meaning or direction where it is necessary to act.

## Review the system

Check each important state in a representative playable situation.

- Can players distinguish the change from background presentation?
- Can they recognize what caused it and what it means for their next decision?
- Do overlapping signals communicate compatible information?
- Do settings, alternate inputs and disabled sensory channels preserve access to essential meaning?
- Does the feedback reflect the actual state, including delayed, rejected or interrupted actions?

Prototype the cue and test it with players. Avoid fixing a misleading rule by making its feedback louder. Sometimes the problem is what the game is doing, not how it's telling the player about it.

## Design feedback for interrupted actions

A player holds interact to repair a broken generator. The animation starts, the progress bar fills and the generator eventually powers another system. What happens if the player releases the button halfway through, receives damage or loses power while interacting?

Define the action lifecycle before designing the effects.

```mermaid
%%{init: {"flowchart":{"nodeSpacing":12,"rankSpacing":24,"padding":7}}}%%
flowchart TD
    A["Request repair"] --> B{"Eligible?"}
    B -->|No| C["Explain rejection"]
    B -->|Yes| D["Repair in progress"]
    D --> E["Interrupted"]
    D --> F["Complete"]
    E --> G["Communicate<br/>retained progress"]
    F --> H["Confirm<br/>powered state"]
```

The start of the animation should confirm that the interaction has begun, not that the generator is repaired. The completion cue should respond to the authoritative gameplay result. If progress is lost on interruption, that should be clear. If retained, the player should know where they'll resume.

Design and engineering should agree on which events are emitted by the interaction state and which cues are purely decorative. Art and audio can then respond to those events without inventing different completion rules for each generator.

Test rejected requests, interruptions at the final frame, restarting and reloading a saved state where applicable. A successful repair test alone won't expose a cue that plays when the action has already been cancelled.

See [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles\|gameplay state ownership]] and [[Game Design/Technical Game Design/Technical Design Practice Exercise\|the technical design practice exercise]] for the state contract. Use [[Game Design/Core Mechanics and Systems Design/Game Feel Practice Exercise\|the game feel practice exercise]] for timing and responsiveness.

## Test the meaning of feedback across a family of features

Suppose restoring a generator, unlocking a gate and connecting a pump all produce a similar confirmation sound. The sound establishes that something changed, but it may not tell the player which system changed or what became possible.

Create a shared feedback contract for the family of features.

| Information | Generator | Gate | Pump |
|---|---|---|---|
| Request accepted | Repair starts | Unlocking starts | Connection begins |
| Authoritative result | Power restored | Access enabled | Water removal enabled |
| Relevant consequence | Connected devices can receive power | Passage is available | Water can begin draining |
| Incomplete or rejected | Explain the remaining condition | Explain the access requirement | Explain the missing connection |

The pump enabling water removal is not the same as the water already being drained. The generator restoring power is not necessarily the same as every connected device becoming operational. Communicate the actual dependency and state rather than letting a common effect imply an outcome that has not occurred.

Test the first feature with instruction, then present another without repeating the instruction. Ask what changed, what is now possible and where the player would go next. Distinguish knowledge of the common signal from knowledge of the particular system.

This is a family-level communication problem. Use [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback|action feedback]] to inspect the timing of an individual interaction and [[Game Design/Frameworks & Models/DORK Model/Creating and Maintaining Consistent Visual Language|visual language]] to specify its visual conventions.

## Further reading

- Norman, Don. [*The Design of Everyday Things*](https://www.hachettebookgroup.com/titles/don-norman/the-design-of-everyday-things/9780465050659/). Revised and expanded edition, 2013.
- Microsoft. [*Xbox Accessibility Guideline 103: Additional Channels for Visual and Audio Cues*](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-103-additional-cues). Xbox Accessibility Guidelines.
