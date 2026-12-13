---
{"dg-publish":true,"permalink":"/game-design/puzzle-design/puzzle-accessibility/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on separating intended puzzle challenges from avoidable access barriers.

A puzzle asks the player to work out which circuits connect. The only way to distinguish the circuits is red versus green wiring. Color recognition has become a requirement even though the intended challenge is following the connections. [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations\|Accessibility design]] provides broader methods for examining the barriers that can arise across the entire game.

==Change the presentation before changing the logic.==

## Identify every demand

| Demand | Design options |
|---|---|
| Distinguish objects or states | Shape, pattern, labels, audio, narration or haptic cues as appropriate. |
| Inspect small details | Zoom, readable text, scalable interface, stable camera. |
| Memorize information | Notes, persistent clue records or revisit options. |
| Perform precise input | Remapping, input alternatives, adjustable tolerances. |
| Act within a time limit | Adjustable time limits or separate untimed reasoning mode where appropriate. |
| Interpret language | Plain instructions, localization and review of wordplay. |

An alternate sensory cue needs to communicate the relevant information, not just confirm that something is there. A vibration alone might not tell the player which of several circuits changed. Use meaningful cue distinctions and test them.

## Preserve the challenge you intended

Consider a puzzle about identifying sounds. Replacing every sound with an explicit answer removes the learning task, but a visual representation of the sound pattern could preserve the reasoning. Work with UX, audio and accessibility specialists and test with relevant players. Some puzzles may need fundamentally different presentations.

Keep difficulty settings separate where possible. A player may want harder logic problems with more generous input timing. Another might prefer simplified clue text without changing the arrangement of the puzzle. Avoid treating difficulty or accessibility as one switch that changes everything.

Offer hints, undo and reset in ways that respect player choice. Don't require people to endure a punishment screen or disclose a disability to access support.

For a puzzle with hidden information, evaluate whether accessibility features accidentally expose information earlier than intended, then provide equivalent access to what other players can perceive.

Use [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing\|Accessibility Testing]], [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]], [[Game Design/Puzzle Design/Puzzle Hint Systems\|Puzzle Hint Systems]] and [[Game Design/Puzzle Design/Puzzle Difficulty and Sequencing\|Puzzle Difficulty and Sequencing]].

## Preserve the information when replacing a cue

In [[Game Design/Puzzle Design/Puzzle Design Practice Exercise\|Switchyard Nine]], gate access depends on Circle or Triangle mode. A player needs to know the current mode and which gates are open, not merely whether a switch was activated.

Use distinct shapes and text labels, supported by other appropriate cues. If the mode is announced through narration, name the new mode and, where useful, which group of gates changes. A sound that merely acknowledges a button press isn't equivalent information.

Test the puzzle without color, without audio and with the available accessible controls. Don't assume that adding a second cue automatically makes the entire puzzle accessible. The navigation, symbol size, input and feedback all matter.

Keep any optional route preview or assisted planning separate from the basic mode representation. A player should be able to perceive the same rules without being given an optimal solution. See [[Game Design/Puzzle Design/Puzzle Design Practice Exercise\|Puzzle Design Practice Exercise]] and [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|Feedback and State Communication]].

## Build a cue equivalence matrix

Use the [[Game Design/Puzzle Design/Puzzle Design Practice Exercise#Rules\|Switchyard Nine rules]] as a test fixture. This maze begins in Circle mode, and the switch at E changes the mode. The player collects two seals before exiting at I. The table below describes information the player can already inspect. It doesn't tell them which route to take.

| Information | Visual representation | Alternative representation |
| --- | --- | --- |
| Current mode | Circle or triangle icon and label | Narrated mode name |
| Gate access | Open or closed gate marker | Inspect connection for open/closed state |
| Collected seals | Two distinct seal indicators | Collected count and seal identities |
| Current location | Highlighted cell and identifier | Narrated cell identifier |
| Valid movement | Visible available connections | Inspect adjacent connections and access |

Use the same underlying state for all representations. For example, after switching to Triangle, B-C and C-F are open while D-G and G-H are closed. Other orthogonal connections remain open. The alternate representation should report the same result without revealing the best next move.

An inspection doesn't count as a puzzle action in this model. Toggling the mode at E is a legal action and costs one action, but the player stays in the same cell. A remapped input must invoke the same state change as the original control.

### Verify equivalence

- [ ] Start in Circle mode and inspect the conditional gates.
- [ ] Change mode at E and verify that both forms of feedback update.
- [ ] Enter I before collecting both seals and verify that it does not complete the puzzle.
- [ ] Collect a seal, inspect it and confirm that inspection doesn't change progress.
- [ ] Repeat a known valid sequence using alternate controls and compare states and action count.

The exercise's nine-action minimum should remain unchanged by cue and input substitutions that preserve the rules. That doesn't establish that every player can use the interface. Test with people who use the corresponding access features, including navigation and recovery from an input mistake.

Microsoft's Xbox Accessibility Guidelines 103 and 107 offer useful guidance for cue and input design. Use [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing\|accessibility testing]] to decide what evidence is needed beyond mechanical equivalence.

## Preserve clue equivalence across an interrupted attempt

A pressure-platform puzzle asks the player to judge whether a supported load is sufficient and stable. The relevant information is not just whether a light appears green. The player also needs to know whether the gate has latched or whether the hold timer is still running.

Use three persistent states: insufficient, accumulating and complete. Communicate interruption as a distinct transition back to insufficient, even if it happens between two inspections. Pair the states with visible labels or shapes. If audio is used, provide a non-audio presentation for every state that matters.

| State | Equivalent information |
|---|---|
| Insufficient | Load below threshold |
| Accumulating | Threshold met, timer running |
| Interrupted | Timer reset before completion |
| Complete | Gate latched |

A vibration that plays only when a load first reaches the threshold doesn't distinguish an interrupted attempt from a completed one. An alternative cue needs to communicate the relevant rule transitions, not simply signal that something happened.

Test someone moving the weight just before the timer finishes. Can they tell why the gate stayed closed? Then test someone who cannot perceive the color change or hear the completion sound. They should have equivalent evidence available without requiring a separate solution.

Avoid assuming every accessibility aid removes the challenge. A numeric load display may reveal information intended to be inferred, while a clear threshold indicator preserves that inference. Which presentation is appropriate depends on whether judging the load, composing the objects or timing an action is the intended puzzle.

Use [[Game Design/Puzzle Design/Systemic and Physics-Based Puzzles\|the pressure platform exercise]] and [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|Feedback and State Communication]] to identify each transition. Record which cue conveys each state when other channels are unavailable.

## Preserve equivalent information when settings change

Suppose a player collects the southern seal and reaches E in Circle mode. They enable narration, then toggle to Triangle. The newly enabled channel needs to communicate the settled state immediately as well as future changes. It shouldn't require the player to toggle back just to hear the current mode.

Check the current location, both seal identities, the current mode and each conditional gate. Next, switch the display settings while the player remains at E and verify that the counters and legal moves haven't changed. Entering the exit with one seal must still leave the puzzle incomplete.

The [[Game Design/Puzzle Design/Puzzle Design Practice Exercise#Verify the state model|canonical state model]] is the baseline. An optional route preview that computes an efficient solution is a different form of assistance, not a replacement for perceiving the current state.


## Preserve the relationship between a clue and its location

A spatial puzzle uses a sound that grows louder near the correct receiver. An alternative visual indicator communicates that the signal is strong or weak. If the indicator is placed in a fixed HUD location, it may convey intensity but omit which receiver produced it.

Identify the information necessary for the intended reasoning.

| Information | Audio presentation | Possible visual equivalent |
|---|---|---|
| Signal present | Audible tone | Visible signal icon |
| Relative strength | Tone intensity | Labeled strength indicator |
| Source location | Directional audio | Associated source marker |
| Multiple signals | Distinct sound identities | Distinct labeled markers |

The visual equivalent is a design proposal, not a requirement to add a particular HUD. A world-space marker or accessible inspection interface might be more appropriate for the game.

Test several receivers simultaneously, including a case where two have equal strength. Ensure that the alternative does not merge distinct signals into one ambiguous value. Conversely, avoid revealing an exact solution if the original challenge is to compare signals and an equivalent comparison is possible.

Work with players who use the relevant accommodation. A functional test can establish that an indicator is present and associated with the correct source, but cannot establish the complete accessible experience.

See [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing|accessibility testing]] and [[Game Design/Puzzle Design/Puzzle Clue Design and Information|clue design]].

## Further reading

- Microsoft, [*Xbox Accessibility Guidelines*](https://docs.xbox.com/build/game-principles/accessibility/xbox-accessibility-guidelines), [103](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-103-additional-cues) (Additional channels for visual and audio cues), [107](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-107-input) (Input), and [108](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-108-difficulty-options) (Game difficulty options).

## Preserve the scope of an inspection

A puzzle panel has three receivers, A, B and C. The player can inspect the receiver they are standing beside. Each inspection communicates its current signal strength as Weak or Strong. The goal is to compare the receivers and identify the unique strong signal.

| Receiver | Authored strength | Inspection response |
|---|---|---|
| A | Weak | A: Weak |
| B | Strong | B: Strong |
| C | Weak | C: Weak |

An alternative interface that announces the current receiver and its strength preserves the information provided by an ordinary inspection. An interface that announces every receiver's strength from the entrance changes when the information becomes available. That might be useful as optional navigation assistance, but it is not the same accommodation.

Now change the puzzle so the player can inspect receivers remotely. Both interfaces should support the new inspection rule. Do not retain an unnecessary movement requirement in just one presentation.

Record the facts available through each interaction, the conditions for obtaining them and whether obtaining them changes puzzle state. Test inspection from the entrance, beside each receiver and after a signal changes. If an inspection is free, invoking it through an alternate control must not spend a puzzle action.

The goal is equivalent access to relevant information, not identical presentation or identical physical effort. Some players may need navigation assistance as well as alternate cues. Work with UX and accessibility specialists to distinguish those needs and test the supported combinations. See [[Game Design/Puzzle Design/Puzzle Clue Design and Information|clue availability]] and [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing|accessibility testing]].
