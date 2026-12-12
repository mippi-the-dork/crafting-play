---
{"dg-publish":true,"permalink":"/game-design/combat-design/combat-game-feel/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working guide to the perceived response and impact of combat interactions.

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

### Communicate the outcome without relying on intensity alone

A fictional pulse can produce four distinct outcomes: ordinary damage, blocked contact, immune contact and a miss. Giving every outcome a large flash and loud impact may make the action seem powerful while making the result difficult to understand. The player needs to know whether the effect changed the target's state and whether they should repeat the same action.

| Outcome | Information to preserve |
|---|---|
| Damage | A valid effect changed integrity. |
| Block | Contact occurred but protection reduced or prevented the effect. |
| Immune | The selected effect could not affect this target under the current rule. |
| Miss | No eligible contact occurred. |

Establish a recognizable feedback vocabulary before adding variation. Different sound, pose and effect combinations can communicate each outcome. Don't make color alone carry an important distinction. Check the selected cues with optional camera motion reduced, audio disabled where relevant, and effects reduced.

In a controlled comparison, replay the same accepted event with different presentation configurations. If the player misidentifies a blocked hit as damage, inspect the cue and the state display rather than increasing damage. If the player understands the effect but describes it as weak, investigate timing and impact presentation without changing the action's rules.

A single fixture cannot prove accessibility. Work with the audio, VFX, animation and accessibility owners to establish equivalent information channels for the intended audience.

## Preserve control and access

Some players are sensitive to camera motion, flashes, dense effects or sharp changes in audio. Consider adjustable camera shake, impact effects and cue channels. Test whether the options preserve information about damage, attacks and state changes. See [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing\|accessibility testing]] and [[Game Design/Combat Design/Telegraphing and Combat Readability\|combat readability]].

The designer doesn't need to implement every part of the audio or animation system. They do need to tell those teams what the interaction should communicate and where its timing matters.

## Exercise

Build a single fictional attack with temporary shapes. Confirm the collision rules and accepted timing first. Then add one feedback element at a time. Ask players whether the contact feels clearer, stronger or merely noisier. Record input, contact and reaction times to separate perceived delays from actual ones.

## Design the impact vocabulary

A hit reaction communicates more than damage. It can tell the player whether the attack was blocked, glanced off armor, staggered a target or broke its guard. Start by writing what needs to be understood, then work out how to communicate it.

| Result | Possible presentation | Rule to preserve |
|---|---|---|
| Miss | Follow-through, movement sound | No accepted contact |
| Block | Defensive sound, guarded pose | Protection rule applied |
| Light hit | Brief pose change and contact cue | Actual damage resolved |
| Stagger | Readable interruption and stronger reaction | Stagger permission and duration |
| Guard break | Distinct cue and recovery opening | New defensive state is real |

Don't let the intensity of the effect imply a stagger if the enemy is still able to attack. Player-facing meaning comes before spectacle.

## Decide which clock hit stop affects

Suppose an attack contacts at 200 ms and normally becomes ready again at 400 ms. Consider an illustrative 50 ms hit stop at contact. If only presentation pauses, readiness is still 400 ms on the gameplay clock. If the attack's gameplay clock also pauses for 50 ms, readiness moves to 450 ms of wall time under this simple model. The opponent, input buffer and other actors might use different clocks.

| Policy | Readiness (wall time) |
|---|---:|
| No stop | 400 ms |
| Presentation stop only | 400 ms |
| Attack gameplay clock paused | 450 ms |

```mermaid
xychart-beta
    title "Time until next action"
    x-axis ["None", "Visual", "Gameplay"]
    y-axis "Milliseconds" 0 --> 500
    bar [400, 400, 450]
```

The values are not prescriptions. An animation pause might make the pose imply the action is still locked even when the rules allow a new input. Decide whether a new command interrupts the visual hold, whether the buffer lifetime uses wall or gameplay time, whether repeated impacts extend the pause and how cues behave when targets die. In multiplayer, don't silently freeze everyone because one local player landed a hit.

Masahiro Sakurai's [*Eight Hit Stop Techniques*](https://www.youtube.com/watch?v=tycbMSjDDLg) is a useful further-study example of deliberately authored hit stop. See [[Game Design/Camera Movement and Traversal Design/Animation and Gameplay Integration\|Animation and Gameplay Integration]] and [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries\|Gameplay Timing and Simulation Boundaries]] for the rule and clock boundaries.

## Audit feedback without changing the underlying action

A combat action feels weak. Before adding a bigger explosion, try capturing the same accepted hit with three feedback configurations. Keep damage, collision, recovery and reaction rules unchanged.

| Variant | Presentation |
|---|---|
| A | Baseline |
| B | Stronger contact sound and clearer impact pose |
| C | Same contact cues as B, plus a short optional visual pause |

Compare whether the player can identify the hit, estimate its strength and tell when they have control again. If the visual pause also changes gameplay time, it is no longer a presentation-only variant. Record that separately.

At 60 fixed simulation updates per second, a pause lasting three updates represents 50 ms. If the entire simulation pauses while real time continues, a real-time input buffer may expire during the pause even though the character never progressed through recovery. If it uses simulation time instead, that buffer could remain available. Decide which result you want and test it. Don't let hit stop quietly change an attack's commitment.

Make a short capture with contact, state changes and first visual or audio confirmation marked. The work of a designer is to specify what the impact communicates and how it affects play. Let the animation and audio owners work out the performance and mix with you.

See [[Game Design/Core Mechanics and Systems Design/Game Feel and Responsiveness\|game feel fundamentals]], [[Game Design/Camera Movement and Traversal Design/Animation and Gameplay Integration\|animation timing]] and [[Game Design/Camera Movement and Traversal Design/Motion Comfort and Accessibility\|motion settings]]. Microsoft's [Xbox Accessibility Guideline 117](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/117) is a useful reference when reviewing optional shake or other motion effects.

For separating gameplay effect requirements from artistic implementation, see [[Game Design/Game Design Production and Collaboration/Designing with Visual Effects|Designing with Visual Effects]].

## Preserve the player's next input during impact feedback

A fictional attack contacts at 200 ms of wall time and normally completes at 400 ms. A 50 ms impact hold freezes the attack's gameplay clock but does not freeze incoming input. The next action may start at 450 ms of wall time. A buffered request arrives at 350 ms, after the hold has ended.

| Buffer lifetime | Expiry time | Available at readiness? |
|---:|---:|---|
| 80 ms | 430 ms | No |
| 100 ms | 450 ms | Depends on expiry priority |
| 120 ms | 470 ms | Yes |

These cases use wall-time expiry. The middle case needs a declared boundary rule: if the request expires at the exact readiness time, does consumption or expiry resolve first? If the buffer uses a half-open validity interval, it has already expired.

Without the gameplay hold, readiness is at 400 ms and all three requests remain valid. The hold has changed the opportunity to execute the next action, not just the impact's appearance. A visual-only hold does not change the readiness landmark, but it can still make that landmark difficult to read.

Capture the accepted input, contact, hold start and end, action readiness and buffer consumption. Compare those events with the rendered pose and audible cues. Test the reduced-motion configuration separately, particularly if disabling the hold also changes the gameplay clock. If an option changes the action contract, record that difference rather than treating it as presentation-only.

See [[Game Design/Camera Movement and Traversal Design/Input Buffering and Forgiving Mechanics|input buffering]] and [[Game Design/Combat Design/Attack Timing and Commitment|attack commitment]].

## Further reading

- Steve Swink, [*Game Feel: A Game Designer's Guide to Virtual Sensation*](https://www.routledge.com/Game-Feel/Swink/p/book/9780123743282) (2009 copyright edition).
- Microsoft, [*Xbox Accessibility Guidelines*](https://learn.microsoft.com/en-us/xbox/accessibility/guidelines), [103](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/103) (Additional channels for visual and audio cues).

The [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|3Cs]] connect combat response to the character, the input path and the view of threats.
