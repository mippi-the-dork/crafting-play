---
{"dg-publish":true,"permalink":"/game-design/playtesting-iteration-and-evidence/testing-player-understanding/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on observing what players have learned rather than assuming that completion establishes understanding.

A player finishes a tutorial without making a mistake. Was it because they understood the rules, because they followed the prompts, or because the tutorial prevented every other action?

If the design depends on players learning a rule, test that rule in a situation where remembering the last answer doesn't solve the problem.

## Decide what counts as evidence

| Evidence | What it can tell us |
| --- | --- |
| Completion with prompts | The player could follow the instructions in that situation. |
| Correct prediction before acting | They may understand the relationship or have guessed correctly. |
| Unprompted action in a different layout | They may be applying learned knowledge to a changed situation. |
| Explanation or demonstration of the rule | Helps identify which information and assumptions guided their decision. |
| Application after a delay | Can help investigate whether knowledge persists under the tested conditions. |

These observations are not scores on a universal knowledge scale. Look for agreement across them. A player might understand a rule without being able to describe it in your preferred vocabulary. Let them demonstrate it, point at the relevant information or show how their plan works.

## Exercise: Relay Workshop transfer test

For a related analytical lens, see [[Game Design/Frameworks & Models/GEB Model/GEB Model\|GEB Model]]. Separate completing an activity from demonstrating the intended understanding in a new situation. The framework is a way to frame the question, not a substitute for testing the feature.

Read the rules in [[Game Design/Core Mechanics and Systems Design/Player Learning and Mental Models\|Relay Workshop]] first if you're facilitating the exercise. Keep the answer key out of the participant's view. A learner can use the tables independently to practice making predictions, but won't be a useful first-time playtest participant afterward.

Record what the player has been shown. Use the same control and feedback rules throughout. Reset the board to the listed state for each case.

| Case | Active machines (load) | Attempt | Prediction before action |
| --- | ---: | --- | --- |
| 1 | One (1) | Add the two-unit machine | |
| 2 | Two (2) | Add the three-unit machine | |
| 3 | Three (3) | Add the one-unit machine | |
| 4 | One and three (4) | Add a machine not already on | |
| 5 | None (0) | In workshop two, activate both two-unit machines | |
| 6 | None (0) | In workshop two, activate the four-unit machine, then either other machine | |

Cases 1-4 use the original workshop (loads 1, 2 and 3). Case 4 can start with the one-unit and three-unit machines on, leaving the two-unit machine off. Cases 5-6 change the load values, not the capacity. Record predictions for each action before resolving it.

> [!EXAMPLE]- Answer key for the facilitator
> | Case | Result | Ending load |
> | --- | --- | ---: |
> | 1 | Accept | 3 |
> | 2 | Reject | 2 |
> | 3 | Accept | 4 |
> | 4 | Reject | 4 |
> | 5 | Accept both | 4 |
> | 6 | Accept four, reject two | 4 |
>
> The rule is a maximum combined load of four, including an exact match. A rejected action doesn't change any previously active machine. In every case, switching an active machine off is allowed.

Don't show all the cases as a continuous test if practice effects will compromise your question. For example, if you need to know what players infer from the first two demonstrations, collect their initial prediction before showing the rejection. Then collect later predictions after they have had a chance to learn.

The transfer cases are deliberately close to the lesson. A delayed or more structurally different task would test different claims. If there is only one gate to open in an actual game, consider how much evidence you really need before adding a formal test.

### Add a case where the wrong explanation predicts success

Start workshop one with the two-unit machine active. Ask whether the three-unit machine can be activated. Someone who believes the generator allows up to two machines may predict success, while someone using the four-unit capacity rule should predict rejection.

Now turn off the two-unit machine and request the three-unit machine. With it active, request the one-unit machine. Both are valid and the final load is four. This distinguishes a failed request caused by load from a belief that the three-unit machine is broken or always forbidden.

Record the first prediction before showing any result. The later answers are evidence of learning during the test, not evidence that the player knew the rule at entry.

## Compare two teaching versions

A design question: Does readable feedback after the rejection help first-time players predict the next valid combination?

Build versions A and B from the [[Game Design/Core Mechanics and Systems Design/Productive Failure and Experimentation\|failure feedback example]]. Assign different new players to the versions, with similar starting knowledge or a way to account for that difference. Give each the same initial demonstrations and opportunity to attempt the rejected combination. Record the prediction before displaying its result.

On a later case with different machine loads, compare correct unprompted predictions and the reasons players give. Record hints, incomplete attempts and access barriers separately. Don't interpret every wrong answer as a misconception. A player may misread a label or misunderstand the question.

Use [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|Experimental Design and Controlled Iteration]] for choosing how to assign participants. [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior\|Observing Player Behavior]] covers the difference between observation and interpretation.

## Copy-ready first-time learning record

```text
Rule being tested:
Knowledge assumed at entry:
What was demonstrated:
Prediction before acting:
Action taken:
Observed result:
Next prediction:
Help or hint given:
New situation:
Evidence of understanding:
Other possible explanations:
Next test:
```

A single player can reveal a design problem worth investigating. They don't establish the proportion of your audience who will have that problem. Judge the strength of the evidence against the decision you're trying to make.

## Check whether a player understands an exception to a rule

A game teaches that a powered door can be opened with a keycard. A later door has an additional security requirement. The designer wants players to understand both the general rule and the exception rather than merely memorize which objects can be used.

Create three small situations with clear information about the relevant requirements.

| Situation | Keycard | Security clearance | Expected result |
|---|---|---|---|
| Ordinary door | Yes | No | Opens |
| Secure door | Yes | No | Remains locked |
| Secure door | Yes | Yes | Opens |

Ask for a prediction before the action, then record the player's explanation after the result. A player who predicts all three correctly may have understood the distinction, or may have learned a superficial visual pattern. Introduce a new secure door with different presentation but equivalent communicated requirements to investigate transfer.

Keep the exception legible. If the secure door looks and behaves like the ordinary door until the interaction fails, an incorrect prediction may be a reasonable interpretation of the available information rather than a failure to learn.

Do not teach the answer through the assessment question itself. Ask what the player expects to happen and why. If the moderator points out the clearance indicator, record the assistance.

The test should help establish whether the player can use the rule in an unfamiliar situation, not whether they can repeat its wording. See [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior|observation]] and [[Game Design/Core Mechanics and Systems Design/Player Learning and Mental Models|mental models]].

## Separate a correct prediction from a correct explanation

A player predicts that a blue switch opens a gate. They are correct, but their explanation is that every blue object opens every gate. The intended rule is that switches affect gates connected by a visible cable.

Build a second fixture where a blue switch is connected to a different gate and a differently colored switch controls the target. Ask for a prediction before the player acts and record the explanation.

A disagreement between prediction and explanation is useful evidence, not necessarily a failure of the player. The first environment may have unintentionally taught color as the important relationship. Compare the communicated rule before adding more instruction.

See [[Game Design/Game UX UI and Accessibility Design/Onboarding and First-Time Player Experience|onboarding]].

## Separate retained knowledge from support available at the moment

A tutorial teaches that a relay activates only when two connected switches are powered. During teaching, an indicator explicitly highlights the required switches. A subsequent task uses the same rule in a different layout.

Compare three assessment conditions: the original supported task, an unfamiliar task with equivalent assistance and an unfamiliar task without the teaching highlight but with ordinary gameplay information intact.

| Condition | What success may support |
|---|---|
| Original with teaching support | Use of the taught interaction in its original context |
| Unfamiliar with equivalent support | Application when the same assistance is available |
| Unfamiliar without teaching highlight | Independent application using ordinary gameplay information |

Do not remove information that the normal game is supposed to provide merely to make the test harder. The objective is to assess the intended mental model, not memory of arbitrary hidden facts.

Record the player's prediction before action and their explanation afterward. A correct result after trial and error does not necessarily establish correct initial understanding.

If the same participant sees all conditions, earlier tasks can teach the later answer. Account for that exposure or use independent groups where appropriate. Keep the claim narrow: immediate transfer does not establish retention after a long absence.

See [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration|carryover]] and [[Game Design/Game UX UI and Accessibility Design/Onboarding and First-Time Player Experience|teaching design]].
