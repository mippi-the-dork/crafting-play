---
{"dg-publish":true,"permalink":"/game-design/combat-design/telegraphing-and-combat-readability/","dg-note-properties":{}}
---

> **Status: Under Review.** Working guide to making combat information usable under pressure.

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

The fixture assumes protection resolves at contact if initiated in time. It excludes display delay, player recognition time and any existing commitment. It doesn't establish a suitable human reaction-time target.

Use two different tests. First show a few attack clips and ask people what each cue predicts. Then put the cues in an actual fight with movement and other threats. A cue that works in the first test might disappear under camera occlusion or overlapping effects.

Identify the minimum information a player needs to act. If a sound and a pose both communicate the threat, reducing one shouldn't remove the other's meaning. Be careful with a warning indicator that communicates the attack category but not where it will land.

The [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] provides a way to think about consistency and information density. Use [[Game Design/Camera Movement and Traversal Design/Camera Framing and Composition\|camera framing]] to verify whether the cue is actually available when the player needs it.

## Further reading

- Microsoft, *Xbox Accessibility Guidelines*, 103 (Additional channels for visual and audio cues), 107 (Input) and 108 (Game difficulty options).
- Adam Oliver, *Breaking Barriers: Combat Accessibility in 'God of War Ragnarok'*, GDC (2023).

[[Game Design/Camera Movement and Traversal Design/Camera Framing and Composition\|Camera framing]] affects whether the telegraph is available in time for the player to act.

[[Game Design/AI and NPC Behavior Design/AI Perception and Awareness\|Perception and awareness]] and [[Game Design/AI and NPC Behavior Design/Stealth Detection and Search\|stealth detection]] distinguish internal information from the cues available to players.
