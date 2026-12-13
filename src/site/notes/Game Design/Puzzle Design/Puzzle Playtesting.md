---
{"dg-publish":true,"permalink":"/game-design/puzzle-design/puzzle-playtesting/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on testing puzzle comprehension, actions, recovery and evidence.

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

## Separate the assistance record from the completion record

Imagine eight synthetic first attempts in a puzzle test. Three players complete without help, two complete after a hint, one abandons and two reach the session limit without completing. These are invented results for practicing analysis.

| Outcome | Attempts |
|---|---:|
| Independent completion | 3 |
| Assisted completion | 2 |
| Abandoned | 1 |
| Session limit without completion | 2 |

Five of eight completed under the permitted test conditions. Three of eight completed independently. Reporting five completions as independent puzzle understanding would conceal the assistance. Excluding the three incomplete attempts would produce a misleading completion rate.

Record the state where the first hint was given and the player's next unprompted prediction. A correct action after being told which button to press isn't evidence that the player can apply the rule elsewhere. Use [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding|Testing Player Understanding]] and [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|measurement limits]] to plan the next test.

### Copy-ready attempt record

```text
Puzzle variant and entry state:
Prior exposure:
Predicted rule and evidence:
Action and result:
First assistance (if any):
Reset or retry:
Final outcome:
Transfer prediction:
Next test:
```

## Record the hypothesis behind repeated attempts

A player turns a dial several times before solving a puzzle. The final action trace shows six attempts. That count does not establish whether they were guessing randomly, systematically eliminating candidates or adjusting an already correct understanding.

Use an observation record that distinguishes the action from the evidence it produces.

| Attempt | Observed action | Result | Player account if available |
|---|---|---|---|
| 1 | Set dial to 2 | Receiver inactive | Expected matching symbol |
| 2 | Set dial to 3 | Receiver inactive | Testing adjacent value |
| 3 | Set dial to 4 | Receiver active | Believes number is offset by two |

This is invented illustrative data. The account is not inferred from the action trace. In a real session, it might be obtained through a neutral question or retrospective review.

A later transfer puzzle can test whether the player applies the proposed offset rule to a different symbol. If they succeed, that provides additional evidence of learning. If they fail, the first solution may have depended on a narrower interpretation.

Avoid interrupting every experiment with a question. Doing so may change the reasoning experience. Decide beforehand which observations require an immediate prediction and which can be discussed afterward.

Use [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior|observation]] and [[Game Design/Playtesting Iteration and Evidence/Player Interviews and Feedback|interviews]] to keep behavior, reported reasoning and designer interpretation separate.

## Compare completion time without losing the unsuccessful attempts

Consider two hypothetical puzzle variants, each tested by six first-time players under an eight-minute session limit. The numbers below are invented examples, not participant measurements.

| Variant | Completion times in minutes | Did not complete |
|---|---|---:|
| A | 2, 3, 4 | 3 |
| B | 3, 4, 5, 6, 7 | 1 |

The mean time among completers is three minutes for A and five for B. If that were the only reported measure, A would appear faster. However, only three of six players complete A, compared with five of six for B.

At four minutes, three players in A and two in B have completed. At the session limit, three in A and five in B have completed. These are cumulative completion counts from all six attempts in each group, not just from the successful attempts.

Do not assign an exact eight-minute completion time to someone who never completed. If a player abandons early, distinguish that from someone still attempting the puzzle when the session ends. The two outcomes might require different investigations.

Before collecting data, decide whether the question concerns recognition, execution, completion, persistence or another aspect of the experience. Record assistance and prior exposure separately. A faster completion among successful players does not establish a better puzzle for the entire group.

See [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|measurement limits]] and [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration|controlled iteration]].
