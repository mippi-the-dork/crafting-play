---
{"dg-publish":true,"permalink":"/game-design/puzzle-design/puzzle-accessibility/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on separating the intended puzzle challenge from avoidable access barriers.

A puzzle asks the player to work out which circuits connect. The only way to distinguish the circuits is red versus green wiring. Color recognition has become a requirement even though the intended challenge is following the connections. [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations\|Accessibility design]] provides broader methods for examining the barriers that can arise across the entire game.

Change the presentation before changing the logic.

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

## Further reading

- Microsoft, [*Xbox Accessibility Guidelines*](https://docs.xbox.com/build/game-principles/accessibility/xbox-accessibility-guidelines), [103](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-103-additional-cues) (Additional channels for visual and audio cues), [107](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-107-input) (Input), and [108](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-108-difficulty-options) (Game difficulty options).
