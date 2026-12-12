---
{"dg-publish":true,"permalink":"/game-design/combat-design/telegraphing-and-combat-readability/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working guide to making combat information usable under pressure.

The enemy raises its arm before attacking. If that same animation sometimes means a fast strike, sometimes a grab and sometimes nothing, the player can't use it to choose a response unless the ambiguity is part of a learnable pattern. [[Game Design/Game UX UI and Accessibility Design/Visual Hierarchy and Information Density\|Visual hierarchy]] considers whether vital cues remain readable alongside other signals.

A telegraph is information that lets a player anticipate an upcoming action. It can be an animation, sound, pose, movement, environmental cue or other signal.

## Give the cue a job

| Information | Possible presentation |
|---|---|
| What is the threat? | Distinct pose and attack shape. |
| Where will it affect? | Character orientation, projected area or positional cue. |
| When does it resolve? | Wind-up rhythm, animation progression and sound. |
| What response is possible? | Consistent behavior indicating a blockable, avoidable or interruptible threat. |
| What happened? | Hit reaction, damage feedback, clear blocked or missed response. |

A telegraph doesn't need to spell out the best choice. It needs to support the amount of prediction the game promises. A surprise attack can be intentional, but don't confuse that with an attack that cannot be perceived because the camera obscures it.

## Protect readability when things get busy

A cue that's obvious in a test room can disappear behind several characters or effects. Test the smallest character scale, representative lighting, clutter, camera angles and audio mix. Stack several threats in the encounter and see whether the player can tell which is about to resolve.

Give the most important information enough visual and audio priority. Redundant cues are useful when they communicate the same state through different channels. Don't rely on color alone or assume everyone can hear a particular sound. Microsoft's Xbox Accessibility Guidelines 103 and 107 discuss multiple cue channels and input access. Test with the people who actually need those options.

### Budget time from the identifying cue

A fictional attack begins at 0 ms and contacts at 600 ms. Its first motion is visible at 0 ms, but the attack type can only be distinguished at 280 ms. A defensive action requires 180 ms between acceptance and protection. The latest acceptance time is 420 ms if simultaneous protection is resolved before contact. The time from the identifying cue to that deadline is 140 ms.

If the controller adds a fixed 50 ms delay between a valid request and acceptance, the latest request moves to 370 ms and the available interval shrinks to 90 ms. These are design model values, not measured reaction times or recommended accessibility thresholds.

| Landmark | Time from attack start |
|---|---:|
| First motion | 0 ms |
| Identifying cue | 280 ms |
| Latest request with controller delay | 370 ms |
| Latest acceptance | 420 ms |
| Contact | 600 ms |

The request and acceptance landmarks describe the latest legal times in this fixture. The player may act earlier. If contact wins ties, the exact 420 ms acceptance boundary is no longer valid.

Test players who know the attack and those seeing it for the first time. If the first motion provides only a generic warning, don't count the entire windup as time available to choose the correct defense. If another cue identifies the attack earlier, measure when that cue becomes useful. Separate the time to identify, decide, request and execute rather than assigning every failure to slow reactions.

## Handle misleading threats carefully

A feint can be a good combat mechanic if the player can learn its relationship to the real attack. An enemy that repeatedly breaks established rules without information makes the player's experience less reliable. Define whether a telegraph can be cancelled, whether the danger area can rotate and when the target locks.

Use [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] to establish a shared combat language. [[Game Design/Combat Design/Attack Timing and Commitment\|Attack timing]] defines how much time the cue provides, when the action changes and when a response stops being possible.

## Exercise

Design three attacks with different appropriate responses. Show the earliest cue for each without final art. Ask a participant to distinguish the threats and describe what the game is asking them to do. Then test those cues while they are performing another action. Separate cue recognition from the ability to execute the response.

## Measure recognition separately from response

A warning might begin 600 ms before contact, but the part that identifies the type of attack becomes distinct only 250 ms before contact. If the player's chosen response needs 150 ms to become effective, the usable interval between identification and the latest start is 100 ms under those assumptions. The 600 ms figure overstates the decision window.

| Landmark | Example time |
|---|---:|
| First visible motion | 0 ms |
| Distinct attack cue | 350 ms |
| Latest start of a 150 ms response | 450 ms |
| Contact | 600 ms |

```mermaid
xychart-beta
title "Time available before contact"
    x-axis ["Motion","Identify","Start","Contact"]
    y-axis "Milliseconds left" 0 --> 600
    bar [600,250,150,0]
```

Identify marks the distinct cue. Start marks the latest response initiation. The difference is 100 ms. The bars describe the hypothetical fixture, not measured reaction time.

The fixture assumes protection resolves at contact if initiated in time. It excludes display delay, player recognition time and any existing commitment. It doesn't establish a suitable human reaction-time target.

Use two different tests. First show a few attack clips and ask people what each cue predicts. Then put the cues in an actual fight with movement and other threats. A cue that works in the first test might disappear under camera occlusion or overlapping effects.

Identify the minimum information a player needs to act. If a sound and a pose both communicate the threat, reducing one shouldn't remove the other's meaning. Be careful with a warning indicator that communicates the attack category but not where it will land. Microsoft's [Xbox Accessibility Guideline 103](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/103) covers representing important cues through multiple sensory channels. Check that each supported cue communicates the information needed to respond, not merely that another effect plays.

The [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] provides a way to think about consistency and information density. Use [[Game Design/Camera Movement and Traversal Design/Camera Framing and Composition\|camera framing]] to verify whether the cue is actually available when the player needs it.

## Read the attack before choosing the defense

Imagine a fictional enemy called the Foundry Guard. It raises a hammer before committing to a sweeping attack. The intended decision is whether the player blocks, retreats or moves around the swing, not whether the player recognizes a particular particle effect.

In a first integrated test, the attack begins doing damage before the hammer appears dangerous. A proposal to make the attack slower may help, but it risks changing the combat rhythm. First compare the declared gameplay hit window with the read of the animation, audio and effects.

| Partner | Problem to solve |
|---|---|
| Combat design | Define attack commitment, defense options and intended counterplay |
| Animation | Communicate windup, sweep and recovery |
| Audio and VFX | Reinforce the attack's meaning without hiding other threats |
| Engineering | Ensure actual hit tests match approved timing and space |
| QA | Reproduce the timing and hit behavior |
| Research | Investigate whether players can recognize and respond |

Measure timing from a shared gameplay reference. If the hit window is correct but unreadable, improve presentation and test it without changing damage or the window. If the intended response is impossible even when the attack is understood, revise the gameplay rule. See [[Game Design/Combat Design/Attack Timing and Commitment#Review one attack across disciplines\|the timing example]] and [[Game Design/Combat Design/Combat Playtesting#Separate recognizing an attack from defending against it\|the test example]].

## Interactive exercise: budget time from the identifying cue

The first visible movement may not identify which defense the player needs. Set the time when the attack becomes identifiable, the hit time, and assumed recognition and response durations. The margin is the hit time minus the cue time and both assumed durations.

```play-lab
cue-budget
```

With a hit at 700 ms, identifying cue at 250 ms and two assumed durations of 200 ms, the remaining margin is 50 ms. Move the identifying cue later by 100 ms without changing the hit. The margin becomes negative. These are hypothetical durations, not universal human reaction times. Positive margin alone does not establish readability, accessibility or fairness. Use playtests to examine recognition and execution separately.

For a VFX-facing contract covering warning, active and residual presentation, see [[Game Design/Game Design Production and Collaboration/Designing with Visual Effects|Designing with Visual Effects]].

## Check whether a cue is available while the player is committed

A readable warning does not guarantee a usable response. Consider a fictional pulse that resolves at 800 ms. Its identifying cue is available at 300 ms. For this paper fixture, assume recognition and decision together require 150 ms, and the chosen defensive action requires 120 ms from acceptance to protection. Requests are accepted immediately when legal; there is no input buffer in this fixture.

| Current action becomes ready at | Earliest defense start | Earliest protection | Margin before pulse |
|---:|---:|---:|---:|
| 400 ms | 450 ms | 570 ms | 230 ms |
| 600 ms | 600 ms | 720 ms | 80 ms |
| 700 ms | 700 ms | 820 ms | -20 ms |

Recognition can occur while the player is committed, so the earliest defense start is the later of the completed decision and action readiness. Do not add both waiting intervals together when they overlap.

If the identifying cue is hidden until 550 ms, the first two cases instead become protective at 820 ms. In the third case, the same late identification also produces protection at 820 ms. Moving the cue earlier can help the first two cases, but cannot resolve the third while the commitment remains unchanged.

The model assumes attention is available during commitment. An actual player may be aiming, inspecting feedback or looking elsewhere. Test a warning in the context of the actions that precede it. Record cue availability, recognition, input request, acceptance and protection separately. When a defense cannot fit even under the assumed ideal conditions, investigate the action contract rather than treating the problem as purely visual.

See [[Game Design/Combat Design/Attack Timing and Commitment|attack commitment]] and [[Game Design/Game UX UI and Accessibility Design/Cognitive Load and Attention|cognitive load and attention]].

## Further reading

- Microsoft, [*Xbox Accessibility Guidelines*](https://learn.microsoft.com/en-us/xbox/accessibility/guidelines), [103](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/103) (Additional channels for visual and audio cues), [107](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/107) (Input) and [108](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/108) (Game difficulty options).
- Adam Oliver, [*Breaking Barriers: Combat Accessibility in 'God of War Ragnarok'*](https://gdcvault.com/free/gdc-23/play/1028726/Breaking-Barriers-Combat-Accessibility-in), GDC (2023).

[[Game Design/Camera Movement and Traversal Design/Camera Framing and Composition\|Camera framing]] affects whether the telegraph is available in time for the player to act.

[[Game Design/AI and NPC Behavior Design/AI Perception and Awareness\|Perception and awareness]] and [[Game Design/AI and NPC Behavior Design/Stealth Detection and Search\|stealth detection]] distinguish internal information from the cues available to players.

## Exercise: locate the consumed timing budget

The timing tool now displays the cue, recognition and response phases along one timeline with the hit marked independently. At the default values, the assumed response completes at 650 ms, leaving 50 ms before the hit.

Move the cue to 350 ms. The assumed response completes at 750 ms, fifty milliseconds too late. Moving the cue earlier or delaying the hit changes the budget, but neither guarantees players will identify the cue.

If the cue itself occurs after the hit, the available time is negative before recognition even begins. Test that boundary deliberately. The model describes assumed sequential durations, not measured reaction times.
