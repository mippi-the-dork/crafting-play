---
{"dg-publish":true,"permalink":"/game-design/playtesting-iteration-and-evidence/research-questions-and-design-hypotheses/","dg-note-properties":{}}
---

> **Status: Polished.** Practical notes on turning design uncertainty into a testable question.

"We need to playtest the level" isn't a useful research question. You could run ten sessions and come away with forty unrelated observations without knowing what to change. A narrative hypothesis might concern what players believe a choice will accomplish. [[Game Design/Narrative and Quest Design/Narrative Playtesting\|Narrative playtesting]] offers ways to investigate that belief. The [[Game Design/Puzzle Design/Puzzle Playtesting\|puzzle playtesting chapter]] offers examples of more specific questions about clue interpretation and attempted solutions.

Start with a decision the team needs to make. Maybe you're deciding whether the exposed crossing needs a stronger warning, a different layout or a cheaper energy cost.

## From intent to evidence

| Piece | [[Game Design/Level and Encounter Design/Level Design Practice Exercise\|Relay Annex]] example |
|---|---|
| Intent | The player weighs time against energy when choosing a route. |
| Assumption | Players recognize both costs before commitment. |
| Research question | Can first-time players describe the trade-off at the junction? |
| Hypothesis | Presenting costs beside the route names will improve their understanding. |
| Prediction | More participants will identify both costs without help. |
| Evidence | First route choice, explanation, invalid requests and moderator help. |
| Decision | Keep the change, revise the presentation or investigate another cause. |

A hypothesis is a provisional explanation or prediction that evidence could challenge. You can ask an exploratory question without having a specific hypothesis yet. If you don't know why players get lost, an observational session may give you candidates to test.

## Make the terms observable

"Players understand the rules" is too broad. Decide what behavior would indicate understanding. In [[Game Design/Level and Encounter Design/Level Design Practice Exercise\|Relay Annex]], a player might correctly explain that the yard is faster but consumes more energy before they commit to it. They might also recognize that the exit requires the relay.

That evidence supports a particular claim about comprehension. It doesn't prove they'll remember it ten minutes later, or that the decision is satisfying. Test transfer if remembering and applying rules later matters. See [[Game Design/Level and Encounter Design/Teaching Mechanics Through Level Design\|teaching mechanics]].

## Choose useful criteria before testing

A target is a decision rule, not a universal truth. For a formative session, you might decide to investigate any reproducible blocker of a mandatory objective. For a larger evaluation, the team might agree on a completion threshold, an uncertainty interval and which participants count in the denominator.

Avoid changing the target after seeing the result just to make a candidate look successful. You can change a design goal in response to new evidence, but record that as a new decision.

| Question | Evidence that could change your mind |
|---|---|
| Does the route cue help? | Players still choose based on an incorrect understanding of costs. |
| Is energy too scarce? | Players understand the route but consistently cannot reach the exit with reserves. |
| Is the gate state unclear? | Players can explain the condition but can't tell whether activation has occurred. |

These questions need different fixes. [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes\|Diagnosis]] helps keep them separate.

### Separate the measure from the decision

Suppose the goal is that players can compare two routes before commitment. A fictional test has four required answers: time and energy for each route. Define a correct answer before the test, allow equivalent wording and retain partial answers.

For a first exploratory round, you might investigate a cue if two or more participants independently confuse the columns. This is a team decision rule for investigating the problem, not a statistically established threshold. If no one confuses the columns but players still choose a route they can't afford, investigate affordability and action feedback instead. If they deliberately choose the costly route with enough resources, don't mark the choice wrong.

## Record the limits

Write down which build, task, player types and situations are in scope. A test of a first-time tutorial doesn't tell you how expert players will use the mechanic during a long campaign. A paper prototype can't establish camera comfort or reaction timing.

For the next round, note what finding would make you revise the hypothesis. This is useful even if the first test is small and informal.

## Exercise: convert an opinion into a test

Take a statement like "the combat feels slow." Ask what decision is at stake. Is the team considering faster movement, shorter recovery or a change to enemy positioning? Define one observable prediction for each explanation, then choose the smallest test that can distinguish them.

Use [[Game Design/Playtesting Iteration and Evidence/Prototype Validation\|prototype validation]] to select a test that actually represents the question.

## Test the promise instead of the pitch

The Marsh Warden pitch promises that a player can feel like a capable field specialist. Asking testers whether they like that description won't establish whether the prototype delivers it.

Start with a specific prediction: players can learn how a creature behaves in one encounter and apply that knowledge in a different layout. This tests a part of the promise that depends on the player's own judgment.

| Version | Change | Question |
|---|---|---|
| A | Clues and tool suggestions reveal the answer | Can players learn why the approach works? |
| B | Clues communicate behavior without revealing the answer | Can players choose an approach from the information provided? |
| Follow-up | New layout, same creature and tool rules | Can players apply the learned behavior? |

Use comparable starting knowledge, device resources and controls. Decide how to handle hints before running the sessions. If one group receives more help from a moderator, the results may tell you about that help rather than the design difference.

Record whether players observe the creature before using a tool, whether they predict the effect and how they respond if the plan fails. Ask them to explain one specific choice after the encounter. If they complete the job but cannot describe why their approach worked, distinguish successful instruction from learning.

The prediction is supported only by the evidence you gather. A small early test might justify improving the prototype, not a claim that all players will enjoy the entire fantasy.

See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Worked example: Marsh Warden\|Marsh Warden example]] and [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|controlled iteration]]. Use [[Game Design/Playtesting Iteration and Evidence/Playtesting Practice Exercise\|the playtesting practice exercise]] to record the observations and next question.

## Write a testable prediction

Use this when someone says a feature will be more fun, more readable or more satisfying. What would a player do differently if the claim were true? What would make the team change its mind?

```markdown
### Prediction card
- Decision:
- Hypothesis:
- Alternative explanation:
- Prediction if hypothesis is right:
- Prediction if alternative is right:
- Comparable starting conditions:
- Observable measure:
- Result needed for the next decision:
- Limits:
```

Example: a better creature reaction cue should help players explain the grazer's movement after placing the lure. If the problem is instead a misunderstood sound rule, players may see the reaction but predict the wrong movement before using the device. Record both predictions and design the test to distinguish them.

A prediction isn't a target to chase by excluding inconvenient observations. If the sample is small, the outcome can inform another test without establishing a population-wide effect. Use [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior#Copy-ready observation record\|the observation record]] to capture events and [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes#Copy-ready diagnosis worksheet\|the diagnosis worksheet]] if the result is ambiguous.

## Decide before changing the prototype

| Observation | Next decision |
|---|---|
| Correct prediction, missed feedback | Improve the response cue, then repeat the test. |
| Incorrect prediction, noticed feedback | Test how the rule is taught or communicated before commitment. |
| Correct prediction and response understood | Check transfer to a new situation before assuming the rule is learned. |
| Unclear prediction or inconsistent observation | Gather more evidence or improve the task. |

These are possible decisions for the fictional lure example, not automatic diagnoses. Record alternative explanations such as distraction or moderator assistance.

Use [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior#Record a prediction without leading the player\|prediction recording]] to avoid giving away the rule when asking what the creature will do.


## Define what would count against your preferred explanation

A designer believes that players miss a weak point because its visual effect is too subtle. Increasing its brightness is a plausible candidate change, but the team should identify observations that would make that explanation less convincing.

Suppose players are asked to describe what they noticed before attacking a creature. Some identify the glowing weak point accurately yet still choose another target. Others attack the weak point without being able to explain its purpose.

| Possible explanation | Prediction in a targeted test |
|---|---|
| Weak point is hard to see | A clearer cue improves recognition |
| Weak point is visible but its function is unclear | Recognition improves without an equivalent improvement in target selection |
| Players understand it but prefer another tactic | Players explain the trade-off and deliberately choose another target |

These predictions are not mutually exclusive. Different players may encounter different problems, and changing a cue can influence several parts of the experience.

Record the evidence that would make you reconsider the proposed explanation before running the test. If the team only records observations that support the preferred change, almost any outcome can be presented as confirmation.

Keep the claim narrow enough to evaluate. Improving recognition in a controlled encounter does not establish that the weak-point system is enjoyable across the game.

> [!TIP] Write the competing prediction
> Before a review, ask another designer to propose a different explanation for the same observed behavior. Define one observation that would help distinguish the two.

Use [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes|diagnosis]] and [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding|understanding tests]] to select a useful follow-up.

## Further reading

- Steve Bromley, [*How To Be A Games User Researcher*](https://www.stevebromley.com/blog/2021/02/09/how-to-be-a-games-user-researcher-book-out-now/) (2021).
- Anders Drachen, Pejman Mirza-Babaei and Lennart E. Nacke (editors), [*Games User Research*](https://academic.oup.com/book/26677) (2018).

## Define an inconclusive result before testing

A team expects a revised objective marker to help players find a required exit. They plan to compare two otherwise equivalent tutorial builds. The decision is whether to keep the revised marker for the next iteration, not whether to approve the entire tutorial.

A useful plan describes several possible results.

| Observed pattern | Next decision |
|---|---|
| Players identify the exit sooner and navigate independently | Retain candidate for further testing |
| Players identify the exit but cannot reach it | Investigate route access separately |
| Players follow the marker without understanding the objective | Investigate transfer to an unmarked situation |
| Technical interruptions prevent meaningful comparison | Repair the study and repeat the affected observation |

Define what qualifies as identifying the exit and what counts as moderator assistance. A faster arrival time alone cannot distinguish recognition from a lucky route or prior knowledge.

The final row matters. Not every study produces evidence strong enough to choose between alternatives. An inconclusive comparison should not automatically favor the current build or the proposed change.

Record the decision owner, relevant constraints and conditions for another test. If the team needs to proceed despite uncertainty, label that choice as a production decision rather than a confirmed research finding.

See [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding|transfer evidence]] and [[Game Design/Playtesting Iteration and Evidence/Prioritizing Design Changes|decision records]].
