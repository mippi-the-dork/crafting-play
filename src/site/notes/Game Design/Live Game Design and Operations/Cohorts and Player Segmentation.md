---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/cohorts-and-player-segmentation/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

A cohort is a group defined by a shared starting event or period, such as accounts that first played during a week. A segment is a group defined by a condition, such as having completed the tutorial. People can move between segments.

| Question | Useful grouping |
|---|---|
| Did the tutorial help? | First-play week and tutorial version |
| Is a weapon hard to use? | Players who unlocked it, split by experience |
| Are returning players lost? | Time since last eligible session |
| Does an event reach its audience? | Accounts eligible at event start |

Don't compare a one-day-old cohort with one that's had a month to progress. Define the window, version, eligibility and unit of analysis. If someone moves into a segment because they completed a challenge, that segment can hide the people who gave up.

## Avoid unfair targeting

Use segments to understand experience and provide useful content, not to exploit vulnerability, spending habits or personal traits. Minimize stored personal data. Aggregate small groups or avoid reporting them in a way that might identify individuals.

Imagine 80 of 100 experienced players finish an event and 10 of 50 new players finish it. Combined, 90/150 = 60%. Separate rates are 80% and 20%. They suggest different problems, but don't prove experience caused the difference. Access, rewards and skill requirements may differ.

Write a hypothesis for each group. Use [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|Experimental Design and Controlled Iteration]] or [[Game Design/Live Game Design and Operations/Live Experimentation and Guardrails\|Live Experimentation and Guardrails]] to investigate. See [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|Metrics and Measurement Limits]].

## When the aggregate tells the wrong story

Imagine comparing completion before and after a tutorial update. All observations come from completed windows. The audience mix changed after the update.

| Group | Before | After |
|---|---:|---:|
| New players | 20/100 (20%) | 30/100 (30%) |
| Experienced players | 720/900 (80%) | 85/100 (85%) |
| Combined | 740/1000 (74%) | 115/200 (57.5%) |

Both groups improved, but the combined rate fell because the later sample contains a larger proportion of new players. This is an example of Simpson's paradox, where a pattern within groups can reverse when they're combined. It doesn't prove the tutorial caused an improvement.

When you investigate live data, preserve the population snapshot used to evaluate the change. If you define an experienced player by completing the activity being measured, you're using the outcome to determine membership. That can hide failures in the very group you're trying to understand.

A useful segment has a clear design reason. For example, compare players who entered with the required tool equipped versus those who didn't. Avoid slicing the population into dozens of categories until an exciting difference turns up. Use [[Game Design/Live Game Design and Operations/Live Experimentation and Guardrails\|Live Experimentation and Guardrails]] and [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|Metrics and Measurement Limits]] to assess a finding before changing rules.

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.

## Compare the same population mix

The tutorial example above tells us what happened in the two observed populations. It does not tell us what would have happened if both versions had been played by the same mix of new and experienced players.

For a second comparison, choose a fixed reference population with 50% new and 50% experienced players. This is a hypothetical reference population, not a claim about the actual player base.

Let $p_N$ and $p_E$ be each group's completion rates, and $w$ the reference share of new players. Express proportions from zero to one.

$$
p_{\mathrm{ref}}=wp_N+(1-w)p_E
$$

Use the same $w$ for both versions. Here $w=0.5$.

| Measure | Before | After |
| --- | ---: | ---: |
| New player rate | 20% | 30% |
| Experienced rate | 80% | 85% |
| Equal-weight estimate | 50% | 57.5% |

The calculation for the first version is 0.5 × 20% + 0.5 × 80% = 50%. The second is 0.5 × 30% + 0.5 × 85% = 57.5%. The difference is 7.5 percentage points for this particular reference mix.

```mermaid
xychart-beta
    title "Completion rates"
    x-axis ["Raw pre", "Raw post", "Ref pre", "Ref post"]
    y-axis "Completed (%)" 0 --> 100
    bar [74, 57.5, 50, 57.5]
```

Raw rates use the observed mix. Ref rates use the equal-weight reference mix. Pre and post mean before and after the change. The bars compare the same completion outcome under different weighting rules.

Change the weights to match the original population, 10% new and 90% experienced. The before estimate is 74% and the after estimate is 79.5%. Both are useful answers to different questions. Neither removes all possible differences between the groups.

> [!TIP] Keep actual counts beside adjusted rates
> A weighted estimate is a model of a population mix. Do not replace observed counts with it. Record which weights were chosen, why, and how much evidence supports each group.

### Define cohort membership before measuring the outcome

A fictional event offers an optional delivery activity. The team wants to compare completion between players who had previously used the delivery mechanic and players encountering it for the first time. Classify participants using their history before their first eligible event exposure.

Suppose twenty previously experienced players and thirty first-time players enter the observation window. Eighteen experienced players and twelve first-time players complete the event. Completion is 90% and 40% respectively. The overall rate is 30/50, or 60%.

Do not move a first-time player into the experienced cohort after they complete the activity. That would use the outcome to change the group being measured. Later attempts may need a different classification, but that is a separate research question.

| Question | Appropriate unit |
|---|---|
| First-exposure completion | Account classified before exposure |
| Improvement over repeated attempts | Ordered attempts within an account |
| Participation over several events | Account and event occurrence |

The observed difference is not evidence that prior experience alone caused completion. The groups may also differ in available equipment, familiarity with the area or time available to play.

Keep the cohort definition and observation window in the analysis record. Use another controlled test to investigate a plausible design explanation. This makes segmentation a way to locate an experience problem rather than a mechanism for assigning permanent labels to players.

## Plan the comparison before collecting results

- [ ] Define the question, eligible population and observation window.
- [ ] Freeze segment membership at a relevant point before the outcome.
- [ ] Choose and record any reference weights.
- [ ] Keep numerator, denominator and missing data visible.
- [ ] Review small groups with the privacy and data owners before reporting them.
- [ ] Record alternative explanations and what evidence would test them.

A small segment may be too sparse to interpret or report safely. There is no universal safe group size. Limit access and choose aggregation rules with the responsible specialists.

See [[Game Design/Live Game Design and Operations/Live Experimentation and Guardrails#Choose the unit and the decision\|the experiment decision plan]] before treating differences between cohorts as evidence of causation.

## Interactive exercise: compare population composition

Two fictional tutorial versions have fixed completion rates. A completes at 80% for experienced players and 20% for new players; B completes at 90% and 30% respectively. Change the population mix in each version, then compare both versions using one common reference mix.

```play-lab
cohort-mix
```

With 80% experienced players in A and 20% in B, the observed aggregate rates are 68% and 42%. At a common 50% experienced mix, standardized rates are 50% and 60%. The aggregate reversal comes from composition in this constructed example. It does not establish causation in observational data. Real comparisons require denominators, uncertainty, missing outcomes and a justified reference population.

## Exercise: compare the versions using the same composition

In the population tool, set both experienced shares to 50%. The observed rates become 50% for A and 60% for B. Now set A to 80% and B to 20%. The observed comparison reverses, even though B is ten percentage points higher within each group.

The tool now reports the observed and standardized differences as signed percentage-point values (B minus A). In the second configuration they are -26 and +10 respectively.

Change the reference share while leaving the observed populations unchanged. Because the fictional within-group differences are equal, the standardized difference remains ten points. That need not hold with other rates.

The exercise illustrates composition bias, not causal identification. A real comparison needs appropriate denominators and uncertainty estimates.

## Distinguish a moving segment from a changing experience

A fictional game classifies players as either learning or experienced. The experience threshold is completion of a training mission. The team measures the proportion of people starting an optional challenge in each of two complete observation windows.

There are one hundred eligible accounts throughout. At the beginning of the first window, sixty are learning and forty are experienced. Before the second window, twenty of the original learners complete training. No accounts enter or leave the population.

| Original group | Accounts | Challenge starters in window 1 | Challenge starters in window 2 |
|---|---:|---:|---:|
| Still learning at second window | 40 | 8 | 8 |
| Complete training between windows | 20 | 12 | 12 |
| Already experienced | 40 | 24 | 24 |

The table groups accounts by their observed training history for this retrospective explanation; it is not a randomized comparison. Every subgroup has the same number of challenge starters in both windows.

Under the moving membership definition, the learning segment changes from 20/60 starters to 8/40, or from about 33.3% to 20%. The experienced segment changes from 24/40 to 36/60, remaining at 60%. The overall count stays at forty-four.

Using membership frozen before the first window, both original groups instead retain their original participation rates. The two reports answer different questions. The moving definition describes current audiences; the frozen definition follows the same original groups.

Do not label the decline among current learners as evidence that the challenge became less attractive. Movement between groups can change the rate even without a change in subgroup participation counts. These counts also do not establish that the same individuals started each time.

Keep the two classifications distinct in the analysis record. Use a longitudinal account identifier under the approved privacy policy when the question requires individual transitions. See [[Game Design/Live Game Design and Operations/Retention and Healthy Engagement|Retention and Healthy Engagement]] for observation windows and [[Game Design/Live Game Design and Operations/Live Metrics and Telemetry|Live Metrics and Telemetry]] for the event definitions.
