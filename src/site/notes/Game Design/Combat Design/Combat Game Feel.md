---
{"dg-publish":true,"permalink":"/game-design/combat-design/combat-game-feel/","dg-note-properties":{}}
---

> **Status: Under Review.** Working guide to the perceived response and impact of combat interactions.

A player hits an enemy, the health bar decreases and they say the weapon feels weak. The damage value may be fine. The hit could lack a readable reaction, the sound might arrive late or the animation might look like it never made contact. See [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|feedback and state communication]] for matching the cue to the actual result of an action.

Combat game feel is the player's experience of controlling actions and seeing, hearing or otherwise sensing their consequences. It involves the rules and timing as much as the presentation.

## Break down the interaction

| Stage | What to inspect |
|---|---|
| Input | Did the game receive and interpret the requested action? |
| Start | Is there an immediate response or a readable reason for delay? |
| Motion | Does the action move and turn in the expected way? |
| Contact | Does the apparent hit correspond to the accepted result? |
| Reaction | Does the target show the appropriate consequence? |
| Recovery | Can the player tell when another action is available? |

Steve Swink's *Game Feel* discusses real-time control, simulated motion and polish as contributors to virtual sensation. These relationships are useful when a combat mechanic meets its specification but doesn't feel right in the player's hands.

## Use impact feedback to clarify the result

A hit reaction, sound, particle effect, camera motion or short hit stop can help establish contact and relative force. Hit stop is a brief pause or slowdown associated with impact. Different systems may pause different actors, animation or simulation clocks. Define what is actually paused.

A short pause may accentuate impact, but it can also affect subsequent inputs and timing. In multiplayer, a local presentation effect and authoritative game time may need to be treated separately. Work with the relevant technical owner.

Feedback must match the actual event. A blocked hit should not look and sound identical to a full damaging hit if the distinction matters to the player. Don't apply the same heavy camera shake to every small contact and expect important moments to stand out.

## Preserve control and access

Some players are sensitive to camera motion, flashes, dense effects or sharp changes in audio. Consider adjustable camera shake, impact effects and cue channels. Test whether the options preserve information about damage, attacks and state changes. See [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing\|accessibility testing]] and [[Game Design/Combat Design/Telegraphing and Combat Readability\|combat readability]].

The designer doesn't need to implement every part of the audio or animation system. They do need to tell those teams what the interaction should communicate and where its timing matters.

## Exercise

Build a single fictional attack with temporary shapes. Confirm the collision rules and accepted timing first. Then add one feedback element at a time. Ask players whether the contact feels clearer, stronger or merely noisier. Record input, contact and reaction times to separate perceived delays from actual ones.

## Further reading

- Steve Swink, *Game Feel: A Game Designer's Guide to Virtual Sensation* (2009 copyright edition).
- Microsoft, *Xbox Accessibility Guidelines*, 103 (Additional channels for visual and audio cues).

The [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|3Cs]] connect combat response to the character, the input path and the view of threats.
