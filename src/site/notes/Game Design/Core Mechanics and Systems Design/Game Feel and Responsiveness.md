---
{"dg-publish":true,"permalink":"/game-design/core-mechanics-and-systems-design/game-feel-and-responsiveness/","dg-note-properties":{}}
---

> **Status: Polished.** Notes on the interaction between controls, motion and feedback.

A mechanic can follow the correct rules and still feel wrong. The character might take too long to react, the camera might hide the landing spot or the game might fail to communicate that a hit connected. Before tuning damage or jump height, work out which part of the interaction is causing the problem. [[Game Design/Level and Encounter Design/Spatial Metrics and Gameplay Geometry\|Spatial metrics]] helps separate a movement tuning problem from a geometry or camera problem. [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing\|Accessibility testing]] helps identify input or feedback barriers that a standard control test may miss. [[Game Design/Combat Design/Combat Game Feel\|Combat game feel]] looks specifically at input, accepted contact, hit reactions and the perceived force of an action. [[Game Design/Game UX UI and Accessibility Design/Input Design and Control Schemes\|Input design]] covers mapping, buffering and differences in input needs.

Steve Swink's [*Game Feel*](https://www.routledge.com/Game-Feel/Swink/p/book/9780123743282) examines the experience of real-time control and simulated motion, including the contribution of polish. Here we're using game feel to discuss how the player experiences an action through response, movement and feedback.

A useful way to isolate a movement problem is to work through [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|the 3Cs]] and use [[Game Design/Camera Movement and Traversal Design/Movement Tuning and Playtesting\|movement tuning and playtesting]] to compare input, character behavior and camera information separately.

## Follow the action from input to feedback

| Stage | What to inspect |
|---|---|
| Input | Which device input was received and when? |
| Interpretation | Which action does the game think the player requested? |
| Permission | Was the action available in that state? |
| Response | What happens immediately and what happens later? |
| Motion | How do acceleration, speed, direction and stopping behave? |
| Feedback | How does the player know what happened and why? |

A player says the jump feels sluggish. That could describe a delayed start, slow upward acceleration, a long landing recovery, an animation that doesn't match the motion or a problem with the input path. Don't change all of them at once.

Start with [[Game Design/Frameworks & Models/DORK Model/Creating Intuitive Controls - A Deliberate Approach\|intuitive controls]] and [[Game Design/Core Mechanics and Systems Design/Designing Player Actions and Interactions\|the action design]]. Then test the response in a representative level.

## Forgiveness and commitment

An input buffer remembers an input for a short time so it can execute when the action becomes legal. If the player presses jump just before landing, the buffer can allow a jump immediately after contact. Coyote time allows a jump for a short period after leaving a valid surface, even though the character is no longer standing on it.

These are two different rules. Both help reconcile the player's intent with the timing of the simulation.

| Parameter | Starting experiment | Failure to watch for |
|---|---|---|
| Jump buffer | Try 0.12 seconds before landing | A jump fires after the player has changed their mind |
| Coyote time | Try 0.10 seconds after stepping off a ledge | Characters appear to jump from empty space |
| Landing recovery | Compare no recovery with a short recovery | Movement feels unresponsive or actions lose their weight |
| Acceleration | Compare immediate motion with a gradual ramp | Movement feels slippery or lacks character |

These values are illustrative starting points, not recommended standards. A 0.12-second interval is about 7.2 frames at 60 frames per second and 3.6 at 30. Actual input sampling, simulation ticks and display timing can differ. Define timing in units that match the design intent and verify behavior on the target platform.

Not every action should respond by executing instantly. A heavy attack might commit the player to a wind-up. A deliberate commitment can be satisfying when the game makes its timing and consequences clear. Even when execution is delayed, the response to a valid input can communicate immediately that it was accepted.

## Feedback supports the mechanic

A hit can be communicated through motion, sound, impact effects, a change in the affected object's state and controller vibration. A designer can adjust their timing and relative strength without changing the damage calculation.

Throwing effects at a weak mechanic won't fix it. If an enemy's attack reaches the player before its animation communicates the threat, more sparks after impact won't make that attack readable.

[[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|Action feedback]] and [[Game Design/Frameworks & Models/Emotioneering Model/Visual and Audio Representation in Emotional Design\|visual and audio design]] cover the communication side. The [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] connects it to consistent rules and shared cues.

## Tune in representative conditions

A movement prototype in an empty room can get acceleration and braking into a useful range. It can't tell you whether the character runs into door frames, whether turning is readable near a wall or whether camera motion is uncomfortable during combat.

Build a small test course with corners, slopes, narrow gaps, moving targets and the actions that commonly interrupt one another. For a turn-based game, test selection, confirmations, reversals and transition timing instead. Response quality matters even without real-time movement.

Check different input devices and supported frame rates. Test with motion effects reduced and with audio muted where relevant. A player needs an alternative way to perceive information that matters. Don't make camera shake or a particular sound the sole signal for an important state.

## Exercise: isolate the feel problem

Take one action and record input, detection, acceptance, movement onset and the first feedback event. Change one timing parameter. Have a player perform the action repeatedly in context, without telling them which version they are using. Ask what they're trying to do and which behavior gets in their way. Keep the measured data and their description together.

For the next pass, use [[Game Design/Core Mechanics and Systems Design/Balancing and Tuning Mechanics\|balancing and tuning]] to compare the variants.

## Diagnose the response before changing the feel

Separate physical input, the game's interpretation of that input, the state change and the feedback that reaches the player. A pose beginning late and a legal action beginning late feel similar, but fixing them requires different work.

| Time | Example events in one recorded trial |
|---:|---|
| 0 ms | Input event arrives at the game |
| 16 ms | Simulation accepts the action and updates movement |
| 32 ms | First rendered response is visible in a capture |
| 120 ms | Authored impact becomes eligible |
| 136 ms | Confirmed impact becomes visible |

These numbers are fictional timestamps from one common clock, not a target latency budget. The action begins 16 ms after the recorded input event, while impact is intentionally later. Physical button press and display scanout can add time outside the software trace.

```mermaid
flowchart TD
    A["Input arrives"] --> B["Interpret and accept"]
    B --> C["Update gameplay state"]
    C --> D["Render and present"]
    D --> E["Player senses response"]
    E --> A
```

Measure the exact event you intend to tune. A high-speed camera recording the physical switch and display can help estimate end-to-end response, while instrumented events isolate stages inside the game. Comparing a capture at one refresh rate to a game event stamped on another clock requires a common time reference. Test several repetitions and record the range, not just the best result.

## Define a feel target for each verb

"Snappy" isn't a specification. For a light tool, define immediate acknowledgment, fast redirection and short recovery. For a heavy tool, preserve anticipation, committed motion and a readable return to control. A deliberately slow action can feel responsive if the player can tell their input mattered and when it will resolve.

| Layer | Useful question | Potential change |
|---|---|---|
| Control | Did I get the action I intended? | Mapping, priority, buffer or dead zone |
| Motion | Does it travel and stop as expected? | Acceleration, braking, turn limits |
| Contact | Does the world react consistently? | Collision rules, timing, target selection |
| Presentation | Can I sense the result and relative force? | Pose, sound, haptics, effects |
| Next decision | Am I able to continue when expected? | Recovery or cancel permission |

Give the team a testable target and a small repeatable scene rather than a request to add more juice. Juice is informal shorthand for exaggerated or satisfying presentation. It can help communicate a mechanic, but can't repair broken eligibility. See [[Game Design/Camera Movement and Traversal Design/Animation and Gameplay Integration\|Animation and Gameplay Integration]] for synchronization and [[Game Design/Core Mechanics and Systems Design/Game Feel Practice Exercise\|Game Feel Practice Exercise]] for isolating timing from presentation.

For further study, Seth Coster's GDC session [*Forgiveness Mechanics: Reading Minds for Responsive Gameplay*](https://gdcvault.com/play/1026606/Forgiveness-Mechanics-Reading-Minds-for) looks at input allowances that support intended actions.

## Diagnose the same symptom in different genres

| Player complaint | Platformer | Turn-based tactics |
|---|---|---|
| It didn't do what I wanted | Jump request expired before contact | Target focus changed before confirmation |
| It feels slow | Motion accelerates too gradually | Confirmation animation prevents the next choice |
| It feels inconsistent | Landing cue disagrees with support | Legal action preview differs from the resolved rule |

The problem doesn't have to involve real-time movement. In a tactics game, the player may need time to consider a choice but shouldn't have to wait through the same cosmetic animation every time they confirm a familiar action. Separate time spent deciding from time spent waiting for the system. Use [[Game Design/Core Mechanics and Systems Design/Game Feel Practice Exercise\|Game Feel Practice Exercise]] to isolate eligibility and presentation delay, then adapt the test to the genre.

## Test feedback without changing the rule

Imagine the playable relay from [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise#Production variant: take Signal Crossing into a playable build\|the Signal Crossing production variant]]. The player holds the input for the required duration, but the first visible response is the finished animation. The designer reports that the control feels unreliable. Reducing the required hold from 1.2 to 0.6 seconds may help, but it also changes commitment time. That is a different test from making the initial response readable.

Compare three small versions:

| Version | Difference |
|---|---|
| A | Existing gameplay rule and feedback |
| B | Same rule with an immediate accepted cue |
| C | Same feedback as B with a shorter hold |

Compare A with B to investigate the onset of feedback, then B with C to investigate commitment time. Keep the interaction range, resource cost and layout fixed. Observe early releases, repeated attempts and whether the player can anticipate completion. Don't use these invented variants as evidence that one duration is always better.

Design owns the target interaction feel and decision cost. Audio, animation and UX propose ways to communicate acceptance and progress. Engineering measures when the request is accepted and when the result commits. See [[Game Design/Camera Movement and Traversal Design/Animation and Gameplay Integration#Separate the contact pose from the committed result\|animation and commitment]] and [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses#Write a testable prediction\|the prediction card]].

## Isolate a delay with event pairs

A single input-to-feedback number can't tell you whether the action is slow or the presentation is late. Consider these two hypothetical captures, using the same simulation and presentation clock.

| Event | Trial A | Trial B |
|---|---:|---:|
| Request arrives | 0 ms | 0 ms |
| State commits | 20 ms | 60 ms |
| Confirmation appears | 80 ms | 80 ms |

Both show confirmation at 80 ms. In A, the state-to-confirmation interval is 60 ms. In B, it's 20 ms. Reducing animation or rendering delay won't repair the longer request-to-commit interval in B. Changing eligibility in A won't necessarily improve the late cue.

When you run this test, also record rejected requests and input events that never arrived. An average calculated only from accepted presses excludes the very failures that may make the action feel unreliable. Use the [[Game Design/Core Mechanics and Systems Design/Game Feel Practice Exercise|Signal Bench]] model to separate those cases.


## Compare feedback that communicates intention with feedback that communicates impact

A melee attack begins when the player presses a button, but its damaging contact occurs later. A strong response at the beginning of the action can make the weapon feel responsive. A strong response at contact can communicate weight and consequence. These are not necessarily the same response.

Consider a fictional attack accepted immediately at simulation time zero, contacting at 180 ms and recovering at 420 ms.

| Event | Appropriate information to communicate |
|---|---|
| Action accepted | The character has begun the intended attack |
| Windup | The attack is preparing to make contact |
| Confirmed hit | A target was struck |
| Confirmed miss | The swing occurred without a successful hit |
| Recovery ends | The relevant next actions become available |

An impact sound at acceptance would make a missed attack communicate a false result. Delaying every visible response until contact would conceal the accepted action for 180 ms.

Test the same attack with different acknowledgment and impact feedback while preserving the actual contact and recovery rules. A player might prefer stronger feedback without needing faster damage resolution.

When tuning animation, VFX and audio, agree on the gameplay events those disciplines are communicating. Don't assume that changing a clip's length should change the accepted attack window.

Record input, acceptance, contact and presentation separately in a development build. The values above are illustrative simulation timings, not universal responsiveness targets.

See [[Game Design/Core Mechanics and Systems Design/Game Feel Practice Exercise|Signal Bench]] and [[Game Design/Camera Movement and Traversal Design/Animation and Gameplay Integration|animation integration]].

For a designer-facing audio handoff and cue timing example, see [[Game Design/Game Design Production and Collaboration/Designing with Game Audio|Designing with Game Audio]].

## Further reading

- Steve Swink, [*Game Feel: A Game Designer's Guide to Virtual Sensation*](https://www.routledge.com/Game-Feel/Swink/p/book/9780123743282) (publisher edition copyright 2009).
- Don Norman, [*The Design of Everyday Things*](https://www.hachettebookgroup.com/titles/donald-a-norman/the-design-of-everyday-things/9780465050659/?lens=basic-books), revised edition (2013).

[[Game Design/Mathematics for Game Designers/Interpolation Easing and Smoothing\|Interpolation and smoothing]] and [[Game Design/Mathematics for Game Designers/Rates Time and Frame Independence\|frame independence]] support consistent motion and feedback, but they still need playtesting.

## Separate responsiveness from commitment at the boundary between actions

An attack has a recovery period because choosing when to attack is meant to matter. A player presses dodge before recovery ends. Delaying the dodge until it is eligible may preserve the intended commitment, but ignoring the input entirely may make the controls feel unreliable.

Consider a fictional action that becomes eligible at 400 ms, with an input buffer lasting 100 ms. The buffer retains a request through its inclusive expiry boundary. Assume no other eligibility restrictions.

| Dodge input time | Buffer expiry | Expected outcome |
|---:|---:|---|
| 280 ms | 380 ms | Expires before eligibility |
| 300 ms | 400 ms | Accepted at 400 ms |
| 350 ms | 450 ms | Accepted at 400 ms |
| 410 ms | 510 ms | Accepted immediately at 410 ms |

This is a simulation-time example, not a recommended universal buffer duration. A real implementation also needs to establish how input sampling, simultaneous events, held inputs and interruptions affect eligibility.

Compare a buffered version with an unbuffered version while keeping attack recovery and dodge movement unchanged. Record whether the player requested a dodge, whether it was retained and when it was accepted. Ask whether players can deliberately perform the transition when they intend to.

A longer buffer may help someone anticipate an opening, but it can also execute an action the player no longer wants. Establish whether new input replaces a pending request, whether cancellation is available and which transitions clear pending intent.

The goal is not to remove all commitment. It's to distinguish the cost of choosing an action from the cost of communicating that choice to the game.

Use [[Game Design/Core Mechanics and Systems Design/Game Feel Practice Exercise|Signal Bench]] for controlled timing experiments and [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation|mechanic contracts]] to document the boundary policy.

## Practice the action boundary

Use [[Game Design/Core Mechanics and Systems Design/Game Feel Practice Exercise|Signal Bench]] to compare request expiry with action eligibility and confirmation delay. The bench uses a finite legal window in ticks, rather than the open-ended 400 ms example above. Predict the accepted tick before changing the buffer, then compare the acceptance delay with the confirmation delay. No new tool is needed to explore that distinction.
