---
{"dg-publish":true,"permalink":"/game-design/core-mechanics-and-systems-design/game-feel-and-responsiveness/","dg-note-properties":{}}
---

> **Status: Under Review.** Working notes on the interaction between controls, motion and feedback.

A mechanic can follow the correct rules and still feel wrong. The character might take too long to react, the camera might hide the landing spot or the game might fail to communicate that a hit connected. Before tuning damage or jump height, work out which part of the interaction is causing the problem. [[Game Design/Level and Encounter Design/Spatial Metrics and Gameplay Geometry\|Spatial metrics]] helps separate a movement tuning problem from a geometry or camera problem. [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing\|Accessibility testing]] helps identify input or feedback barriers that a standard control test may miss. [[Game Design/Combat Design/Combat Game Feel\|Combat game feel]] looks specifically at input, accepted contact, hit reactions and the perceived force of an action. [[Game Design/Game UX UI and Accessibility Design/Input Design and Control Schemes\|Input design]] covers mapping, buffering and differences in input needs.

Steve Swink's *Game Feel* examines the experience of real-time control and simulated motion, including the contribution of polish. Here we're using game feel to discuss how the player experiences an action through response, movement and feedback.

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

## Further reading

- Steve Swink, *Game Feel: A Game Designer's Guide to Virtual Sensation* (2008).
- Don Norman, *The Design of Everyday Things*, revised edition (2013).

[[Game Design/Mathematics for Game Designers/Interpolation Easing and Smoothing\|Interpolation and smoothing]] and [[Game Design/Mathematics for Game Designers/Rates Time and Frame Independence\|frame independence]] support consistent motion and feedback, but they still need playtesting.
