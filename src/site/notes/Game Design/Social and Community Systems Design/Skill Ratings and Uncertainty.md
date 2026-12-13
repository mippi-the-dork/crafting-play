---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/skill-ratings-and-uncertainty/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

A skill rating is an estimate of how someone will perform under a particular rule set. It isn't the person's true skill, an entitlement to win or a measure of their character. New accounts may have less reliable estimates than experienced ones.

## Distinguish score, rank and estimate

| Term | Design role |
|---|---|
| Match score | Result measured within a match |
| Rating | Estimate updated using chosen observations |
| Uncertainty | How much the estimate can plausibly vary |
| Rank | Player-facing progression or competitive position |
| Match quality | Estimated suitability under multiple constraints |

Ralf Herbrich, Tom Minka and Thore Graepel describe a Bayesian rating model in [*TrueSkill: A Bayesian Skill Rating System*](https://www.microsoft.com/en-us/research/publication/trueskilltm-a-bayesian-skill-rating-system/) (2007). It tracks uncertainty and supports team outcomes and draws. This isn't a claim that TrueSkill solves every game. A rating model still needs validation for the actual competition.

## A simple estimate comparison

Suppose four players have the following fictional estimates. The uncertainty column represents an illustrative spread, not a TrueSkill match quality formula.

| Player | Estimated skill | Uncertainty |
|---|---:|---:|
| A | 1000 | 30 |
| B | 1000 | 200 |
| C | 1040 | 35 |
| D | 1100 | 30 |

A and B share a central estimate, but B's estimate has much greater uncertainty. A versus C may offer a more predictable challenge than A versus B. That doesn't prove who will win. Team composition, map, roles and performance variation also matter.

Calibrate against held-out match results. Check whether predicted outcomes match observed rates across relevant conditions. Consider uncertainty, new players, returning players and smurfing without making accusations from an estimate alone.

See [[Game Design/Social and Community Systems Design/Matchmaking Constraints and Search\|Matchmaking Constraints and Search]], [[Game Design/Mathematics for Game Designers/Probability and Random Events\|Probability and Random Events]] and [[Game Design/Multiplayer Design/Competitive Integrity\|Competitive Integrity]].

See [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] for related chapters.

## Compare a prediction with actual outcomes

A rating model predicts the chance of winning a match between two teams. Over a set of fictional matches, group predictions by their estimated win probability for a consistent reference side.

| Predicted chance | Matches | Expected wins | Observed wins |
|---|---:|---:|---:|
| 50% | 100 | 50 | 52 |
| 70% | 100 | 70 | 65 |
| 90% | 100 | 90 | 78 |

The high-probability group won fewer matches than the model expected. That's a reason to investigate whether predictions are overconfident in those conditions, not proof that each individual prediction was bad. Account for uncertainty, sample size and repeated appearances of players or teams.

A well-calibrated model should predict outcomes that line up with observed frequencies over enough comparable matches. It doesn't guarantee that any one match will feel fair. A close score can still come from frustrating gameplay, and a lopsided match can happen even when estimates were reasonable.

Track performance by mode, map, party size and experience where those factors are relevant. Avoid comparing training data with predictions made on that same data as if it were an independent test. Read [[Game Design/Social and Community Systems Design/Matchmaking Constraints and Search\|Matchmaking Constraints and Search]] and [[Game Design/Multiplayer Design/Competitive Integrity\|Competitive Integrity]].

## Walk through a small rating model

Start with a deliberately simplified Elo-style learning rule for a head-to-head game. It is not TrueSkill or a production matchmaking formula. The model only exists to show the difference between an estimate and confidence in that estimate.

A new player starts at rating 1000 with a provisional label. All four opponents are held at rating 1000 for this exercise. Against each opponent the model computes an expected score using:

$$
E = \frac{1}{1+10^{(R_o-R)/400}}
$$

Here $R$ is the current rating and $R_o$ is the opponent's fixed rating. A win has score $S=1$, a loss has $S=0$. The next estimate is $R'=R+K(S-E)$. Set $K=40$ for the first three matches, then $K=20$ for the fourth. Keep intermediate values unrounded and round only for display.

| Match | Result | Rating before | Rating after |
| --- | --- | ---: | ---: |
| 1 | Win | 1000.0 | 1020.0 |
| 2 | Win | 1020.0 | 1038.8 |
| 3 | Loss | 1038.8 | 1016.6 |
| 4 | Win | 1016.6 | 1026.1 |

The provisional label is a design choice in this toy model, not a computed uncertainty. The smaller update factor makes the estimate less responsive. It doesn't prove the player is now understood accurately. To see why, imagine the player returns after changing input devices or after a long absence. Their performance may change while the estimate lags.

A real uncertainty-aware rating model chooses a representation for uncertainty and updates it with evidence. Herbrich, Minka and Graepel's [*TrueSkill: A Bayesian Skill Rating System*](https://www.microsoft.com/en-us/research/publication/trueskilltm-a-bayesian-skill-rating-system/) (2007) models uncertainty and team results. Minka, Cleven and Zaykov's [*TrueSkill 2: An Improved Bayesian Skill Rating System*](https://www.microsoft.com/en-us/research/publication/trueskill-2-improved-bayesian-skill-rating-system/) (2018) describes a different model using additional match information. Neither is the update rule above.

## An estimate can become more certain without changing its center

For a different toy model, assume matches are independent against a fixed opponent with an unknown but constant win probability. Start with a uniform Beta(1, 1) prior on that probability. After observing $w$ wins and $l$ losses, the posterior is Beta($1+w$, $1+l$).

| Observations | Posterior | Mean win probability | Standard deviation |
| --- | --- | ---: | ---: |
| None | Beta(1, 1) | 50% | 28.9 points |
| 3 wins, 1 loss | Beta(4, 2) | 66.7% | 17.8 points |
| 39 wins, 19 losses | Beta(40, 20) | 66.7% | 6.0 points |

For a Beta distribution with parameters $a$ and $b$, the mean is $a/(a+b)$ and the standard deviation is:

$$
\sqrt{\frac{ab}{(a+b)^2(a+b+1)}}
$$

The last two estimates have the same mean but different uncertainty.

```mermaid
xychart-beta
    title "Uncertainty in win probability"
    x-axis "Matches observed" [0, 4, 58]
    y-axis "SD (percentage points)" 0 --> 40
    bar [28.9, 17.8, 6.0]
```

Each bar shows the posterior standard deviation for the corresponding observation set, not an estimate of overall player skill.

The standard deviation describes spread, not a prediction interval or a guarantee of accuracy. If the opponent or the player's ability changes, the constant-probability assumption no longer describes the situation. A real matchmaking model must account for that possibility.

This is an illustration of uncertainty about a binary outcome probability, not a model of general player skill or the TrueSkill algorithm.

### Compare probability calibration with match selection

A fictional rating model makes predictions for eight matches. In four matches it assigns the same reference side a win probability of 0.75. That side wins three. In the other four matches it assigns a probability of 0.25. That side wins one. Assume there are no draws in this fixture.

| Predicted probability | Matches | Reference side wins | Observed frequency |
|---:|---:|---:|---:|
| 0.75 | 4 | 3 | 0.75 |
| 0.25 | 4 | 1 | 0.25 |

The predicted and observed frequencies agree in these two small groups. That does not establish that the model is well calibrated across the entire population, nor does it establish that these matches were enjoyable. The sample is deliberately small.

For a binary outcome y and predicted probability p, the Brier score for one prediction is the squared difference between p and y. A perfect prediction has zero error.

$
B=\frac{1}{N}\sum_{i=1}^{N}(p_i-y_i)^2
$

In this fixture, six outcomes agree with the more probable result and two do not. The average score is 0.1875. Predicting 0.5 for every match would produce 0.25. Lower values are better under this scoring rule.

Compare the model on held-out matches and inspect calibration within relevant cohorts. Do not select a production rating model from eight synthetic results. A model can predict unequal contests accurately while a matchmaking policy still needs to decide whether those contests should occur. Prediction quality and experience suitability are separate design questions.

## Evaluate the experience as well as the estimate

Check the predicted win rates against held-out matches, separated by relevant modes and groups. Look for changes in performance after a break, new players with highly uncertain estimates, and cases where equal skill estimates do not lead to suitable matches.

Ask players whether they understood why the match was made, whether it offered useful decisions and whether the outcome felt recoverable. A calibrated model and a good experience are separate requirements.

See [[Game Design/Social and Community Systems Design/Matchmaking Constraints and Search\|the matchmaking constraints chapter]] and [[Game Design/Live Game Design and Operations/Live Experimentation and Guardrails#Choose the unit and the decision\|the experiment decision plan]] for evaluation.

## Inspect aggregate calibration and the conditions it hides

Suppose a fictional match prediction model assigns the reference side a 60% win probability in 100 matches. Sixty reference sides win. At that probability, the aggregate observed rate matches the prediction exactly.

Now separate those same matches by a declared mode characteristic. The first group consists of solo-only matches; the second contains premade groups. There are no draws in this exercise.

| Group | Matches | Expected wins | Observed wins | Observed frequency |
|---|---:|---:|---:|---:|
| Solo-only | 50 | 30 | 40 | 80% |
| Contains premades | 50 | 30 | 20 | 40% |
| Combined | 100 | 60 | 60 | 60% |

The solo-only group exceeds the prediction by twenty percentage points, and the premade group falls short by twenty. These deviations cancel in the aggregate. A calibration report that only includes the combined result hides the difference.

The numbers are invented for instruction. They do not demonstrate that premade groups perform worse in actual games, nor that party composition caused the discrepancy. The reference side must be selected consistently, and other factors such as map, role and opponent composition may differ.

Ask what decision depends on the estimate. If a matchmaking policy uses the same predicted probability to accept both types of match, a systematic conditional error could result in different experiences even when the aggregate metric appears healthy.

Compare prediction and observed outcome within relevant conditions on held-out data. Record sample sizes and uncertainty; small or repeatedly sampled groups can produce misleading differences. Avoid endlessly subdividing the population until a striking result appears. Establish important comparisons in advance with the analytics team.

See [[Game Design/Social and Community Systems Design/Matchmaking Constraints and Search|Matchmaking Constraints and Search]] for match selection and [[Game Design/Social and Community Systems Design/Community Health Measurement|Community Health Measurement]] for interpreting aggregate evidence.
