---
{"dg-publish":true,"permalink":"/game-design/playtesting-iteration-and-evidence/metrics-and-measurement-limits/","dg-note-properties":{}}
---

> **Status: Polished.** Introduction to interpreting quantitative evidence. Examples are invented and not industry benchmarks.

Numbers are useful when they describe something you care about. They become dangerous when you start treating the number as the experience. [[Game Design/Advanced Systems and Economy Design/Economy Balance and Inflation\|Economy balance]] applies distribution and cohort comparisons to currency stocks and purchasing power. In multiplayer, [[Game Design/Multiplayer Design/Matchmaking and Skill Differences\|matchmaking]] is one example of why a single average can hide very different player experiences. For puzzles, [[Game Design/Puzzle Design/Puzzle Playtesting\|puzzle playtesting]] distinguishes completion, hints, abandoned attempts and evidence of understanding. [[Game Design/Procedural Content Design/Meaningful Variation and Repetition\|Meaningful variation]] considers why the number of generated outputs is not a measure of how differently people play them. In [[Game Design/Game UX UI and Accessibility Design/Game Usability Testing\|usability testing]], completion time and input count need to be interpreted alongside the intended decisions and observed problems.

A high completion rate might mean a tutorial teaches the game well. It might also mean that the tutorial automatically completes itself. Before celebrating the number, ask what was required of the player. [[Game Design/Combat Design/Combat Playtesting\|Combat playtesting]] applies denominator definitions to accepted attack attempts and hit outcomes.

## Define what you're measuring

A metric is a defined measurement, not a judgment by itself. Include the population or sample, unit, denominator, observation window and rules for handling missing or repeated observations.

| Metric | Definition in a particular test |
|---|---|
| Independent completion | Eligible first-time sessions ending in success without moderator help, divided by eligible first-time sessions |
| Assisted completion | Sessions ending in success after a specified intervention, divided by eligible sessions |
| Time to completion | Elapsed time from defined start to success, among sessions that complete |
| Rejection frequency | Invalid requests per opportunity or per session, with the unit made explicit |
| Route comprehension | Participants who accurately describe both costs and the exit condition, divided by those assessed |

Don't silently remove people who didn't complete the task when reporting completion. For completion time, explain that the values exclude failures and may therefore represent a different mix of players between versions. Missing observations need their own accounting.

## Read distributions, not just averages

Five players finish a task in 20, 22, 24, 26 and 108 seconds. The mean is 40 seconds. The median, the middle value when sorted, is 24 seconds. The range is 20 to 108.

```mermaid
xychart-beta
    title "Five completion times"
    x-axis "Sorted observation" [1, 2, 3, 4, 5]
    y-axis "Seconds" 0 --> 120
    bar [20, 22, 24, 26, 108]
    line [24, 24, 24, 24, 24]
```

Bars are the individual times and the line is the median of 24 seconds. The long completion time is visible rather than averaged away.

All three are correct. The mean is affected by the long session. The median describes a typical observed middle but hides the exceptional difficulty. Look at individual values or distributions when a few severe issues matter.

## Small samples and uncertainty

Suppose three of six participants complete a task in one version and five of six complete it in another. The observed rates are 50% and about 83%. That's an increase of roughly 33 percentage points in this sample, not proof that the population completion rate increased by that amount.

Even in a hypothetical independent random sample, the uncertainty for a proportion based on six observations is large. A 95% Wilson interval for 5 successes in 6 trials is roughly 44% to 97%. This is an interval calculated by a procedure designed to cover the true proportion in about 95% of repeated samples under its assumptions. It isn't a 95% probability claim about the particular fixed population value. It also cannot repair biased recruitment, missing data or dependence among observations.

For exploratory sessions, report actual counts and context. If an important decision needs reliable quantitative inference, plan the sample and statistical method before collecting results with a qualified researcher.

### Check the denominator before comparing speed

Consider two invented sets of ten attempts with the same task limit. In version A, eight players finish in 30 seconds each. In B, four finish in 20 seconds each. The others don't finish within the limit.

| Measure | A | B |
|---|---:|---:|
| Completion by the limit | 8 of 10 | 4 of 10 |
| Mean time among finishers | 30 s | 20 s |

B has a lower completion time among finishers and a lower completion rate. Those finishers may be a different mix of players. The figures don't establish that B made the task faster for everyone. Report both outcomes, investigate why people didn't finish, and don't assign an invented completion time to those who never reached the goal.

## A metric is not the target experience

A change that increases time spent in a level may improve exploration or make wayfinding worse. Lowering difficulty may improve completion while removing a satisfying challenge. Increased retention isn't evidence of improved well-being, and pressure to return can harm the player experience.

Select measures that relate to the design intent and monitor trade-offs. The [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|success metrics]] page focuses on emotional objectives. [[Game Design/Playtesting Iteration and Evidence/Telemetry and Gameplay Analytics\|Telemetry]] explains how to collect the underlying events.

## Exercise: compare two summaries

Take the invented data in [[Game Design/Playtesting Iteration and Evidence/Playtesting Practice Exercise\|the exercise]]. Report independent completion counts, assisted completion and route comprehension separately. Write one statement supported by those data and one stronger statement that is not. Then identify what additional information would make the stronger statement testable.

## Example: separate failure from abandonment

Suppose 20 players enter a tutorial room. Twelve complete it, five leave the room without completion and three are still attempting when observation ends. They are known not to have completed by the cutoff, but their eventual outcomes remain unresolved. Counting them as eventual failures would pretend those outcomes were observed.

| Observed status | Count |
|---|---:|
| Complete | 12 |
| Left without completion | 5 |
| Still attempting | 3 |

The observed completion fraction by the cutoff is 12 of 20, or 60%. Among the 17 resolved observations, 12 completed, about 70.6%. Neither number alone gives the eventual completion rate for all 20. Unlike the recording-failure example below, their status at the cutoff is known. Keep the observation window and unresolved cases visible. Use [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|Experimental Design and Controlled Iteration]] and [[Game Design/Playtesting Iteration and Evidence/Player Interviews and Feedback\|Player Interviews and Feedback]] to understand why people stopped.

## A higher report rate can mean several things

A fictional online game receives 40 distinct reports concerning 2,000 eligible matches before a reporting interface change and 60 concerning another 2,000 afterward. The number of matches with any report isn't known; multiple reports may concern the same match.

| Measure | Before | After |
|---|---:|---:|
| Reports per 100 eligible matches | 2 | 3 |
| Matches with a confirmed violation | Unknown | Unknown |

Reports per 100 matches increased by one, or 50% relative to the earlier value. That doesn't establish an increase in violations. The new interface may be easier to use, the populations may differ, or the incidence of disruptive play may have changed.

Distinguish the number of reports, number of distinct reported incidents, number reviewed, number confirmed and number corrected. For confirmed incidents, distinguish the reporting window from the resolution window; an incident still under review isn't a negative result.

See [[Game Design/Analysis/Cheating & How Game Design Can Help Prevent It#A report isn't a finding|the example of false flags]] for a separate measurement problem involving the rate of actual violations.


## Separate incomplete outcomes from known failures

Suppose 20 players start a tutorial. Twelve complete it within the defined session limit, five have recorded non-completions and three have no usable final outcome because of a recording failure.

The complete-case completion fraction is 12 out of 17, approximately 70.6%. The documented completion fraction relative to all starts is 12 out of 20, or 60%. Neither establishes what happened to the three missing participants.

If the missing participants could each have completed or not completed, the actual completion fraction for this particular group lies between 60% and 75%.

| Assumption about missing outcomes | Completions | Fraction of all starts |
|---|---:|---:|
| None completed | 12 | 60% |
| One completed | 13 | 65% |
| Two completed | 14 | 70% |
| All completed | 15 | 75% |

This is a missing-outcome bound, not a confidence interval or an estimate of the wider player population. It assumes the recorded outcomes are correct and that all 20 starts belong to the defined group.

Investigate why outcomes are missing. If a particular device loses records when the tutorial crashes, missingness may itself point to a problem. Don't automatically assume complete records represent everyone who started.

Report the count of missing outcomes alongside the summary. If comparing two candidates, ask whether the decision would change under plausible assumptions about missing results. See [[Game Design/Playtesting Iteration and Evidence/Playtesting Practice Exercise|the practice exercise]] and [[Game Design/Playtesting Iteration and Evidence/Telemetry and Gameplay Analytics|telemetry]].

```play-lab
missing-outcomes
```

## Further reading

- NIST/SEMATECH, [*e-Handbook of Statistical Methods*](https://www.nist.gov/publications/handbook-151-nistsematech-e-handbook-statistical-methods), [Confidence intervals for proportions](https://itl.nist.gov/div898/handbook/prc/section2/prc241.htm) and exploratory data analysis.
- Anders Drachen, Pejman Mirza-Babaei and Lennart E. Nacke (editors), [*Games User Research*](https://academic.oup.com/book/26677) (2018).

[[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions\|Expected value and distributions]] explains why averages don't capture every meaningful outcome. Keep modeled expectations distinct from observed samples.

Return-rate comparisons need an explicit eligible cohort and complete observation windows. See [[Game Design/Live Game Design and Operations/Retention and Healthy Engagement\|Retention and Healthy Engagement]] and [[Game Design/Live Game Design and Operations/Cohorts and Player Segmentation\|Cohorts and Player Segmentation]].

## Reusable worksheet: Playtest outcomes

[Download the playtest outcomes worksheet (CSV)](/downloads/playtest-analysis.csv).

Open it in a spreadsheet application that supports CSV formulas. Keep the original row positions, edit the labeled input values in column B, and inspect the calculated results beginning at row 9. CSV does not preserve cell styles or validation; save a copy in your preferred workbook format before adding sheets or formatting. If your import treats formulas as text, use the formula bar to activate the trusted formulas in the output rows.

Fractions are not confidence intervals. Unknown outcomes are distinct from observed failures.

Use the default values as a small fixture before replacing them with values from your own project. These are illustrative assumptions, not measured player data.

## Exercise: make the unknown outcomes visible

The missing-outcomes model now displays the known completion fraction and the additional fraction that could be completed if every unknown outcome were a success.

Set recorded completions to 12 and missing outcomes to 3. Of 20 starts, five are known non-completions. The possible completion fraction is 60% to 75%, while the complete-case rate is 12/17, approximately 70.6%.

Set completions to zero and missing outcomes to 20. The possible range is 0% to 100%, and the complete-case rate is undefined. There is no evidence for a particular completion rate in that group.

These bounds describe the recorded group under extreme assignments of missing outcomes. They do not account for sampling uncertainty or establish a population estimate.
