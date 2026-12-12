---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/utility-based-ai/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on selecting between competing actions using scores.

A wounded guard wants to heal, defend its post and fight the player. A fixed priority can make one behavior dominate every situation. Utility selection can express how attractive the eligible choices are under current conditions.

A utility score is a designer-defined value used for comparison. It isn't a measured probability or a player's satisfaction.

## Compare a simple example

Let health deficit H and threat T range from 0 to 1. These are authored inputs, not physical measurements.

| Action | Eligibility | Example score |
|---|---|---|
| Heal | Healing item available | 0.8 × H |
| Retreat | Reachable safe destination | 0.6 × T + 0.3 × H |
| Defend | Post reachable | 0.5 × (1 - H) + 0.2 × T |

If H = 0.75 and T = 0.5, scores are Heal 0.60, Retreat 0.525, Defend 0.225. Heal wins if eligible. If no item is available, exclude Heal rather than accidentally choosing an impossible action because its score is high.

Scores from the example above, assuming all actions are eligible. These are authored scores. They are not probabilities.

```mermaid
xychart-beta
    title "Utility score"
    x-axis ["Heal", "Retreat", "Defend"]
    y-axis "Score" 0 --> 1
    bar [0.6, 0.525, 0.225]
```

### Define eligibility before comparing utility

Consider an independent example with two activities, Rest and Continue. Let fatigue F range from zero to one. Rest scores F and Continue scores 1 minus F. Assume both are initially eligible and ties retain the current activity.

At fatigue 0.4, Continue scores 0.6 while Rest scores 0.4. At 0.6, Rest scores 0.6 while Continue scores 0.4. The crossover is at 0.5.

Now require a competing activity to exceed the current score by more than 0.2 before switching. If Continue is active, Rest must satisfy F greater than 0.6. If Rest is active, Continue wins only when F is less than 0.4. Exact equality does not switch under this policy.

| Fatigue | Rest score | Continue score |
|---:|---:|---:|
| 0.3 | 0.3 | 0.7 |
| 0.5 | 0.5 | 0.5 |
| 0.7 | 0.7 | 0.3 |

This creates a range where the current activity persists. It helps prevent frequent switches as fatigue fluctuates near the crossover.

Now remove the only eligible resting place. Rest cannot win merely because fatigue is high. The switching margin applies to eligible activities and should not retain an activity that can no longer legally execute. Define a fallback for the case where neither normal activity is available. Test the score boundaries, invalidation and emergency overrides independently.

## Avoid unstable choices

Scores that cross back and forth can cause an agent to constantly switch actions. Consider a minimum commitment period, a switching cost or a threshold difference before interrupting. Define an override for urgent changes.

Normalize inputs deliberately, document weights and identify which score terms matter. A response curve can make healing much more attractive at low health without making minor damage dominate every decision. Specify tie rules and whether the system ever chooses randomly among options.

Bill Merrill's [*Building Utility Decisions into Your Existing Behavior Tree*](https://www.gameaipro.com/) and Kevin Dill's [*Dual-Utility Reasoning*](https://www.gameaipro.com/) (respectively *Game AI Pro*, chapter 10, and *Game AI Pro 2*, chapter 3) are further reading. See [[Game Design/AI and NPC Behavior Design/AI Decision Making and Behavior Architecture\|decision architecture]] for combining approaches.

## Find the switching point before playtesting it

Using the earlier three-action example, fix threat T at 0.5 and assume all actions are eligible. As health deficit H increases, compare the scores.

| Deficit H | Heal | Retreat | Defend | Highest |
|---:|---:|---:|---:|---|
| 0 | 0 | 0.3 | 0.6 | Defend |
| 0.25 | 0.2 | 0.375 | 0.475 | Defend |
| 0.5 | 0.4 | 0.45 | 0.35 | Retreat |
| 0.6 | 0.48 | 0.48 | 0.3 | Tie |
| 0.75 | 0.6 | 0.525 | 0.225 | Heal |
| 1 | 0.8 | 0.6 | 0.1 | Heal |

At H = 0.6, the guard has 40% health left if deficit is one minus normalized health. Heal and Retreat are tied. Decide what happens at that boundary and what should interrupt an action already underway.

A designer might require a challenger to beat the current action by at least 0.05 before switching. With Retreat active, that means Heal needs H of at least 0.7 in this particular example, assuming no other changes and exact arithmetic. If the current action becomes ineligible, abandon it regardless of that margin.

Save the score terms, eligibility and chosen action in a timeline, rather than logging only the winner. Use [[Game Design/Mathematics for Game Designers/Functions Curves and Graphs\|Functions Curves and Graphs]] and [[Game Design/AI and NPC Behavior Design/AI Authoring and Debugging\|AI Authoring and Debugging]] to identify the input causing unexpected choices.

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].

[[Game Design/Mathematics for Game Designers/Functions Curves and Graphs\|Functions and graphs]] help compare utility score shapes. [[Game Design/Design Tooling and Data-Driven Design/Authoring Defaults and Validation Rules\|Validation]] can reject invalid score inputs and unsupported eligibility configurations.

## Shape a response rather than adding a new branch for every value

A guard's interest in cover may depend on exposure to danger. Normalize an authored exposure measure x to the range 0 to 1. One curve uses x directly. A second uses x squared, reducing the influence of smaller values while keeping both endpoints unchanged.

| Exposure | Linear score | Squared score |
|---:|---:|---:|
| 0 | 0 | 0 |
| 0.25 | 0.25 | 0.0625 |
| 0.5 | 0.5 | 0.25 |
| 0.75 | 0.75 | 0.5625 |
| 1 | 1 | 1 |

```mermaid
xychart-beta
    title "Example response curves"
    x-axis ["0", ".25", ".5", ".75", "1"]
    y-axis "Score" 0 --> 1
    line [0, 0.25, 0.5, 0.75, 1]
    line [0, 0.0625, 0.25, 0.5625, 1]
```

The upper curve is linear, the lower curve is squared. These are fictional scores. If choosing cover only competes with other options at high exposure, the squared curve may be useful. Check the actual competing score ranges before selecting it.

## Make the scores explainable

A score of 0.8 doesn't mean an 80% chance to choose the action. It only becomes a probability if your selection policy explicitly converts scores to a distribution.

Eligibility comes first. An unavailable cover point shouldn't receive a high score simply because it offers excellent protection. A valid point may still be undesirable because of travel time, exposure or commitment.

Show designers the raw input, normalized value, curve output, weighted contribution and final score for each candidate. Check ties and near-ties when the agent is already committed to an action. Kevin Dill and Dave Mark's GDC 2010 session [*Improving AI Decision Modeling Through Utility Theory*](https://www.gdcvault.com/play/1012410/Improving-AI-Decision-Modeling-Through) discusses using response curves and other utility-based techniques. Use [[Game Design/Design Tooling and Data-Driven Design/Parameters Units and Tuning Ranges\|Parameters Units and Tuning Ranges]] for authoring controls.


## Compare candidate scores without rewarding the same input twice

A maintenance drone chooses between Repair and Recharge. Let fault severity F and battery deficit B range from zero to one. The initial authored scores are Repair = 0.6 × F + 0.4 × B and Recharge = B. The designer intended battery deficit to encourage charging, but also added it to Repair as a general urgency term.

Compare this with Repair = F and Recharge = B, holding eligibility constant.

| F | B | Original repair | Revised repair | Recharge | Original winner | Revised winner |
|---:|---:|---:|---:|---:|---|---|
| 0.8 | 0.6 | 0.72 | 0.8 | 0.6 | Repair | Repair |
| 0.4 | 0.8 | 0.56 | 0.4 | 0.8 | Recharge | Recharge |
| 0.6 | 0.6 | 0.6 | 0.6 | 0.6 | Tie | Tie |

The winner does not change in these cases. In exact arithmetic, the original difference between Repair and Recharge is 0.6 × (F minus B), so both versions have the same ordering for every pair of inputs. The original version compresses the difference between the scores.

Now require a challenger to exceed the current score by at least 0.15. At F = 0.8 and B = 0.6, the original Repair advantage is 0.12; the revised advantage is 0.2. With Recharge active, only the revised version switches.

A score term can change switching behavior without changing the highest-scoring candidate. Test the score difference as well as the winner, especially when introducing commitment thresholds or combining several correlated inputs. Use [[Game Design/Mathematics for Game Designers/Functions Curves and Graphs|score curves]] and [[Game Design/AI and NPC Behavior Design/AI Authoring and Debugging|decision traces]] to inspect contributions before tuning weights.
