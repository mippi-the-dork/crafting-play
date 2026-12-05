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

## Further reading

- Microsoft, *Xbox Accessibility Guidelines*, 103 (Additional channels for visual and audio cues), 107 (Input), and 108 (Game difficulty options).
