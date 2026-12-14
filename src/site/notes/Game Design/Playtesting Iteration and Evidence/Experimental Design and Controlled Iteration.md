---
{"dg-publish":true,"permalink":"/game-design/playtesting-iteration-and-evidence/experimental-design-and-controlled-iteration/","dg-note-properties":{}}
---

> **Status: Polished.** Practical notes on comparing design variants and learning from controlled changes.

If you change a weapon's damage, reload speed, sound and enemy placement in the same build, you may end up with better combat. But you won't know which change caused the improvement, or whether one change compensated for another. When participants affect one another, use [[Game Design/Multiplayer Design/Multiplayer Playtesting\|multiplayer playtesting]] to consider the group as part of the test conditions. For a small puzzle model where you can isolate one rule change, try [[Game Design/Puzzle Design/Puzzle Design Practice Exercise\|Switchyard Nine]]. [[Game Design/Procedural Content Design/Playtesting Procedural Experiences\|Procedural playtesting]] covers comparing changing generator settings across fixed and new inputs.

Controlled iteration is about making comparisons that help explain the result. You don't need a large formal experiment for every prototype. You do need to know how much your comparison can tell you.

## Establish a baseline and a candidate

A baseline is the version you are comparing against. A candidate is the version with a proposed change. Record the design question, versions, starting conditions, differences and measures before testing. [[Game Design/Advanced Systems and Economy Design/Economy Design Practice Exercise\|Foundry Dispatch]] includes a controlled income change to compare valid action sequences without changing prices or the objective. [[Game Design/Combat Design/Combat Design Practice Exercise\|Clearance Drill]] provides a deterministic example of changing one damage parameter and inspecting the resulting valid strategies.

| Element | [[Game Design/Level and Encounter Design/Level Design Practice Exercise\|Relay Annex]] example |
|---|---|
| Baseline A | Original rules table |
| Candidate B | Same rules table plus a concise route comparison at the junction |
| Outcome of interest | Correct understanding of route costs and exit requirement |
| Other outcomes | Independent completion, help, rejection and reported route preference |
| Held constant | Graph, starting resources, costs, objective and task instructions |

Both versions contain the same rules. The candidate presents already available information at the decision point. The test doesn't change the balance.

## Between-participant and within-participant tests

In a between-participant design, each participant experiences one version. Random assignment, when feasible, helps reduce systematic differences between groups. It doesn't guarantee they will be identical, particularly when the sample is small.

In a within-participant design, each participant experiences multiple versions. This can help compare preferences and reduce some differences between people. It introduces learning, fatigue and carryover effects. Counterbalancing the order can help with some order effects, but it cannot make a player forget a puzzle they already solved.

For first-time comprehension, use fresh participants when possible. For comparing practiced movement, repeated tests can be useful if you consider learning and fatigue.

## Confounds and interaction effects

A confound is a factor that makes it difficult to attribute a difference to the change you're studying. If version B is only played by experts and version A only by beginners, experience and version are tangled together.

An interaction effect is different. A wider doorway might help controller players but make little difference for mouse users. The effect of geometry depends on another factor. You may need a structured experiment that tests combinations rather than changing only one parameter forever.

In online multiplayer tests, players sharing a match can affect one another. Randomizing individual players into different versions may contaminate the comparison if their behavior changes their opponents' experiences. Choose the unit of assignment and analysis to match the structure of the game.

### Compare combinations when two changes interact

Suppose a wider doorway and a longer camera offset are candidates. The following is an invented fixture with ten attempts per combination, not a real study.

| Doorway | Short offset | Long offset |
|---|---:|---:|
| Narrow | 4 of 10 | 5 of 10 |
| Wide | 5 of 10 | 9 of 10 |

The longer offset improves the observed success fraction by 10 percentage points in the narrow doorway and 40 in the wide one. The difference between those improvements is 30 percentage points. The result suggests an interaction worth investigating. It doesn't establish one in the population without an appropriate design and analysis.

Testing only the doorway with the short offset could miss the combination. Testing only both changes together would hide which combinations contributed. Keep the outcome and starting conditions defined for all four cells. If the same player makes repeated attempts, don't treat those attempts as ten independent players.

## Don't overclaim

Random assignment, appropriate sample size, comparable measurement and reliable implementation help support causal conclusions. A small informal comparison can still identify a promising design change, but it doesn't automatically establish causality or generalize to every player.

Predefine the main outcome and what will inform the decision. Avoid repeatedly checking results and stopping as soon as the numbers look good. Monitor unintended harm and stop for safety or serious defects when needed.

## Exercise: compare a cue

Use [[Game Design/Playtesting Iteration and Evidence/Playtesting Practice Exercise\|the playtesting exercise]] to compare the route cost presentation. Keep everything except the cue unchanged. If you can recruit fresh participants, assign them without selecting which version you think each person will prefer. Compare the observations, including disconfirming cases. If the sample is small, describe the finding as exploratory.

## Example: compare a layout change without confusing it with practice

Imagine a playtest comparing two gate locations. Six participants try version A first and six try B first. Everyone tries both, using equivalent but not identical tasks where possible. Record discovery, attempts to use the correct gate and time to first successful route. The first layout should not always be the easier one simply because the player has already learned the controls.

If B improves discovery but slows traversal, report both outcomes. A small group can help find problems and generate hypotheses, but it doesn't establish a universal effect size. Document assignment, missing observations, device configuration and changes made during testing. See [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|Metrics and Measurement Limits]] and [[Game Design/Playtesting Iteration and Evidence/Prototype Validation\|Prototype Validation]].

## Account for knowledge that carries between builds

Teaching version A can change the starting knowledge of a player who later sees version B. Counterbalancing the order can help when order effects are manageable, but it won't restore a first-time player to their original knowledge. For an unprompted first-use comparison, consider separate groups of new players. If you reuse participants, choose a different question and record which rules they're now familiar with.

The [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding\|Relay Workshop transfer test]] provides matched examples for investigating the same rule in a changed context. Matching the rule alone doesn't guarantee equal difficulty. Check layout, cues and the number of plausible actions as well.


## Compare pooled results with results inside relevant groups

A team compares two tutorial versions using a fictional dataset. Version A is disproportionately tested with experienced players, while Version B is disproportionately tested with newcomers.

| Prior experience | A successes / starts | B successes / starts |
|---|---:|---:|
| Experienced | 18 / 20 | 5 / 5 |
| Newcomers | 1 / 5 | 8 / 20 |
| Combined | 19 / 25 | 13 / 25 |

Inside both groups, B has a higher observed success rate: 100% versus 90% for experienced players and 40% versus 20% for newcomers. Combined, A appears higher at 76% versus 52%.

```mermaid
xychart-beta
    title "Observed success by experience"
    x-axis ["Experienced","Newcomers","Combined"]
    y-axis "Percent" 0 --> 100
    bar [90,20,76]
    line [100,40,52]
```

Bars represent A and the line represents B; the connected marks are discrete group summaries, not a continuous relationship. The reversal is caused by the different group composition in this invented example. It illustrates why pooling data without checking relevant differences can be misleading.

The small subgroup counts do not establish that B is truly better. Nor does adjusting for prior experience eliminate every possible confound. Use a suitable assignment procedure before testing, report subgroup sizes and avoid selecting groups after seeing results merely to obtain a preferred conclusion.

See [[Game Design/Playtesting Iteration and Evidence/Recruiting and Selecting Playtesters|recruitment and assignment]] and [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|measurement limits]].

## Further reading

- NIST/SEMATECH, [*e-Handbook of Statistical Methods*](https://www.nist.gov/publications/handbook-151-nistsematech-e-handbook-statistical-methods), [Choosing an experimental design](https://itl.nist.gov/div898/handbook/pri/section3/pri3.htm).
- Ron Kohavi, Diane Tang and Ya Xu, [*Trustworthy Online Controlled Experiments: A Practical Guide to A/B Testing*](https://doi.org/10.1017/9781108653985) (2020).
- Steve Bromley, [*How To Be A Games User Researcher*](https://www.stevebromley.com/blog/2021/02/09/how-to-be-a-games-user-researcher-book-out-now/) (2021).

During full production, changes can affect the work of several departments. [[Game Design/Game Design Production and Collaboration/Iterative Design in Production\|Iterative design in production]] describes ways to contain experiments and retest shared behavior.

A controlled test with live players also needs an exposure plan and a safety stop. See [[Game Design/Live Game Design and Operations/Live Experimentation and Guardrails\|Live Experimentation and Guardrails]] and [[Game Design/Live Game Design and Operations/Feature Rollouts and Compatibility\|Feature Rollouts and Compatibility]].

## Check whether the average improvement hides an interaction

A fictional experiment compares two warning presentations and two attack recovery durations. The outcome is the number of independent successful defenses among ten participants assigned to each configuration. Each participant contributes one eligible first attempt.

| Warning | Short recovery | Long recovery |
|---|---:|---:|
| Original | 3 / 10 | 4 / 10 |
| Revised | 4 / 10 | 8 / 10 |

Under short recovery, the revised warning corresponds to an increase of ten percentage points. Under long recovery, the increase is forty points. The difference between those two contrasts is thirty percentage points in this invented dataset.

If the team tests only the original/short and revised/long configurations, it observes a fifty-point difference but cannot attribute it to one change. Even with all four configurations, these small counts do not establish a reliable population effect.

Define the outcome carefully: for example, a successful defense followed by a legal counterattack within the recovery opportunity. If recovery cannot influence the specified outcome, revise the measure or the experimental question before testing.

Record assignment, exclusions, assistance and uncertainty. Consider whether a smaller formative study could identify the most useful next experiment without requiring all four configurations.

See [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses|testable predictions]] and [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|measurement limits]].

## Interactive exercise: Experimental Comparison Lab

```play-lab
factorial-comparison
```

The default counts reproduce the four-condition warning/recovery example: 10 and 40 percentage point warning contrasts, with a 30-point difference between contrasts. Change the observed counts independently. Each configuration represents ten fictional participants. This is descriptive arithmetic, not a statistical test.
