---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/retention-and-healthy-engagement/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

Retention tells you whether members of a defined group return. It can't tell you by itself whether they had a good time, felt pressured to return or just opened the game to collect a reward.

## Measure return behavior accurately

For exact-day retention, define day zero and its cohort first. Suppose day zero is a player's first recorded eligible session. Day 7 retention is the proportion of that cohort with a qualifying session on day 7. Use the same time-bucket convention for all groups. Count only players whose day 7 observation window has completed.

| Day after first session | Eligible cohort | Returned | Exact-day retention |
|---|---:|---:|---:|
| 1 | 100 | 45 | 45% |
| 7 | 100 | 20 | 20% |
| 30 | 100 | 10 | 10% |

```mermaid
xychart-beta
    title "Example exact-day retention"
    x-axis ["Day 1", "Day 7", "Day 30"]
    y-axis "Returned (%)" 0 --> 100
    bar [45, 20, 10]
```

These are fictional counts from one fully observed cohort. The bars compare separate return windows rather than a continuous slope. Exact-day retention need not decrease monotonically. Rolling retention and active-user counts answer different questions.

## Design for a reason to return

An optional challenge, a new place to explore or the chance to play with friends can make returning worthwhile. A streak that destroys progress when someone takes a break can create pressure without improving play.

Read [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS]] for motivation and [[Game Design/Core Mechanics and Systems Design/Core Gameplay Loops and Progression\|core loops]] for repeatable activities. Pair retention with feedback, session quality, safety signals and progression outcomes.

Compare two events with the same return rate. One leaves players satisfied and the other makes them complain about chores. What evidence would justify calling either a success? See [[Game Design/Live Game Design and Operations/Cohorts and Player Segmentation\|Cohorts and Player Segmentation]] and [[Game Design/Live Game Design and Operations/Live Metrics and Telemetry\|Live Metrics and Telemetry]].

## Distinguish someone leaving satisfied from someone giving up

Imagine two versions of a 20-minute activity. Version A ends cleanly with a reward and a natural stopping point. Version B leaves a nearly complete progress bar that resets at midnight. Both may bring people back tomorrow, but B adds a cost to leaving.

Don't treat that cost as evidence of enjoyment. Check whether players feel free to take a break, know how to resume and still have interesting decisions after the reward is gone.

| Signal | What to ask |
|---|---|
| Shorter sessions | Are people finishing efficiently or leaving frustrated? |
| More frequent sessions | Is there more enjoyable play or more required check-ins? |
| Higher activity completion | Did difficulty, clarity or reward pressure change? |
| Fewer returns after completion | Did people get what they came for? |

Compare return patterns against a clearly defined population and the reason for the activity. A story game designed to be finished doesn't need the same retention objectives as a persistent cooperative world.

In a playtest, let participants choose when to stop. Give them an option to continue with no extra reward and ask what they would choose and why. That's not a substitute for live data, but it can uncover motivations a return rate can't explain. See [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS]] and [[Game Design/Playtesting Iteration and Evidence/Player Interviews and Feedback\|Player Interviews and Feedback]].

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.

## Read a cohort grid

Consider three fictional first-play cohorts. Every cell contains the count of unique accounts with at least one qualifying session in that exact day window. A dash means the observation window has not finished.

| Cohort | Eligible | Day 1 | Day 7 | Day 30 |
| --- | ---: | ---: | ---: | ---: |
| A | 100 | 50 | 25 | 12 |
| B | 80 | 44 | 24 | - |
| C | 60 | 30 | - | - |

For day 7, both A and B have complete windows. The combined observed day 7 rate is (25 + 24) / (100 + 80) = 27.2%. Cohort C is excluded because it has not reached that window. Including C would report 49/240 = 20.4%, incorrectly treating unobserved return opportunities as absences.

==A blank window is not zero.==

For a selected return day $d$, let $C_d$ contain only cohorts with a complete observation window. Let $R_c$ be qualifying returns on that day and $N_c$ the eligible accounts in cohort $c$.

$$
r_d=\frac{\sum_{c\in C_d}R_c}{\sum_{c\in C_d}N_c}
$$

Multiply by 100 to report a percentage. If the denominator is zero, the rate is undefined.

If a day 7 window is complete with no qualifying returns, zero is valid. If data collection failed, mark the count unavailable and investigate.

### Compare return frequency with a useful stopping point

A fictional activity has five optional encounters. Players can complete an encounter, keep its earned reward and leave. A proposed version instead requires all five encounters to be completed in one visit to receive the same total reward.

The first version supports stopping after any completed encounter. The second makes continuing part of the reward contract. That may serve a deliberately uninterrupted challenge, but it also changes the cost of leaving.

| Question | Evidence to collect |
|---|---|
| Did players have a useful place to stop? | Completed milestones at departure |
| Did they understand the reward contract? | Comprehension before entry |
| Could they resume later? | Reentry and saved-state tests |
| Did they want to return? | Voluntary follow-up behavior and reported reasons |

Longer sessions under the second version would not establish that players enjoyed the activity more. Some may continue because leaving forfeits earned work. Conversely, a shorter visit under the first version may reflect a satisfying completion.

Test the versions with participants who have different amounts of time available. Keep the activity and its relevant rewards comparable while examining the stopping policy. Where the design intentionally requires a continuous commitment, communicate its expected duration and consequences before acceptance.

The goal is to provide a reason to return, not to make leaving unnecessarily costly. Measure return behavior alongside evidence about the experience that produced it.

## Choose a second measure that tests the design intent

For a related analytical lens, see [[Game Design/Frameworks & Models/Octalysis Framework/Octalysis Framework\|Octalysis Framework]]. Investigate whether an incentive supports the reasons players want to return or adds unwanted pressure. The framework is a way to frame the question, not a substitute for testing the feature.

An activity designed to give players a satisfying place to stop might reduce repeated check-ins while improving satisfaction. Imagine 30 of 100 participants return the next day under each of two versions. In one version, players describe a desire to try another route. In the other, they describe fear of losing earned progress. The identical rate cannot distinguish those motivations.

Ask what happened when people stopped, whether rewards are durable, and whether their next session begins with interesting choices. When surveying, record who responded. People who no longer play may be less reachable.

> [!TIP] Measure the choice, not just the return
> A player who finishes an experience and chooses not to play again can be a successful outcome. Define the type of game and the reason to return before choosing the metric.

See [[Game Design/Live Game Design and Operations/Live Metrics and Telemetry#Practice example: make a small funnel\|the sample event dataset]] for event quality and [[Game Design/Playtesting Iteration and Evidence/Player Interviews and Feedback\|the interview chapter]] for evidence about motivations.

## Check whether a shorter session still accomplishes the player's goal

A fictional expedition takes twenty minutes in the current version. The next update removes an unnecessary return trip, so a successful expedition takes twelve minutes. The intended improvement is to give players a useful stopping point sooner, not to make them play more expeditions.

In a paper comparison, observe one hundred players in each version for a complete window. Assume each completed expedition takes exactly the stated time and that the following counts concern distinct people. In this fixture everyone who starts completes once.

| Observation | Original | Revised |
|---|---:|---:|
| Players starting an expedition | 100 | 100 |
| Players completing an expedition | 100 | 100 |
| Total successful expedition time | 2,000 min | 1,200 min |
| Players returning the next day | 40 | 40 |

Successful activity time decreases by 40%, while the number of completed expeditions and exact-day returns remain unchanged. This does not establish improved satisfaction. It does show why a decrease in play time is not automatically a failure of an efficiency improvement.

If the team expected players to use the saved time for another expedition, that is a different hypothesis. Record voluntary additional activities separately. Do not add an artificial delay merely to restore the old session length.

Investigate whether the removed trip contained a useful decision, a chance to socialize or a moment of anticipation. If so, the shorter route might remove something valuable. If the trip was simply a repeated traversal after the decisions were settled, the player may prefer the shorter version.

Compare completion, understanding, optional continuation and reported reasons for stopping. Include participants who do not return in the follow-up research where feasible. See [[Game Design/Live Game Design and Operations/Live Game Design Fundamentals|Live Game Design Fundamentals]] for transferred costs and [[Game Design/Live Game Design and Operations/Live Experimentation and Guardrails|Live Experimentation and Guardrails]] for a controlled comparison.
