---
{"dg-publish":true,"permalink":"/game-design/puzzle-design/puzzle-playtesting/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on testing puzzle comprehension, actions, recovery and evidence.

A tester spends eleven minutes in a room, then opens the door. Was the puzzle successfully designed? They might have worked out the rules, or they might have tried every switch until something happened.

Watch how they get there.

## Test without supplying the answer

Give first-time players the intended entry conditions. Avoid explaining how to solve it. If you need to provide a prompt to keep the session moving, record the prompt and when you gave it. That attempt is now assisted.

| Observation | Possible investigation |
|---|---|
| Player doesn't investigate the required object | Can they recognize it as interactive? |
| Player repeats the same failed action | Is the feedback readable, and what do they believe it means? |
| Player tries a valid alternative theory | Do the clues distinguish that theory from the intended one? |
| Player completes the puzzle by chance | Can they apply the rule in a different arrangement? |
| Player knows the solution but can't execute it | Is the input demand part of the intended challenge? |
| Player resets repeatedly | Is recovery poorly communicated or the error cost too high? |

These are observations to investigate, not automatic diagnoses.

## Record the attempt

For a small puzzle, note the initial state, actions and feedback, observed pauses, hint requests, resets and result. Ask the player after the attempt what they thought the rules were and which information helped them.

Thinking aloud can expose useful reasoning but can also interrupt planning and change the experience. Choose whether to use it based on the question you're trying to answer. An uninterrupted attempt followed by a discussion may be a better test of natural pacing.

A time-to-solve average can hide players who quit. Record completion, assisted completion, abandonment and no result separately. Compare first attempts with later attempts rather than combining them. A player solving the revised version after seeing the earlier puzzle has different knowledge.

## Test the machine too

Run valid routes, boundary actions, alternate solutions, missing objects, resets and saving/loading. For a finite model, use automated exploration where practical. It finds some failures that playtesting may never reach, while players reveal comprehension failures a solver can't detect.

Use [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior\|Observing Player Behavior]], [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses\|Research Questions and Design Hypotheses]], [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|Metrics and Measurement Limits]], [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|Experimental Design and Controlled Iteration]] and [[Game Design/Puzzle Design/Puzzle Design Practice Exercise\|Puzzle Design Practice Exercise]].

## Compare two layouts without accidentally teaching the answer

The [[Game Design/Puzzle Design/Puzzle Design Practice Exercise\|Switchyard Nine]] variants all have the same minimum solution length. Test whether a relocated switch changes first-time reasoning.

Give one group the baseline layout first and another group a variant first. Keep the written rules, mode cues and starting state equivalent. Observe the first meaningful choice, unsuccessful gate attempts, switch use and hint requests. If players play both, keep first-attempt and repeat-attempt results separate.

Ask players afterward why they changed modes at a particular moment. Someone may complete the puzzle by following a familiar route without understanding the gate relationship. Someone else may understand it but choose a longer path.

A shortest-path solver verifies a different property than a first-time player test. Use both. See [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|Experimental Design and Controlled Iteration]] and [[Game Design/Puzzle Design/Puzzle Difficulty and Sequencing\|Puzzle Difficulty and Sequencing]].

## Separate remembering the answer from learning the rule

Record whether the player has seen the puzzle before. If you're testing a new clue, repeating the same arrangement may let them use yesterday's solution even if the clue is worse. Create an equivalent arrangement that requires the same knowledge but a different answer, and test whether it remains equivalent in the ways that matter.

The [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding\|Relay Workshop transfer test]] includes concrete predictions that distinguish a device-count rule from a total-load rule. A correct attempt is more informative when you also know which result the player expected.
