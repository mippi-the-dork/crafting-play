---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/skill-ratings-and-uncertainty/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

A skill rating is an estimate of how someone will perform under a particular rule set. It isn't the person's true skill, an entitlement to win or a measure of their character. New accounts may have less reliable estimates than experienced ones.

## Distinguish score, rank and estimate

| Term | Design role |
|---|---|
| Match score | Result measured within a match |
| Rating | Estimate updated using chosen observations |
| Uncertainty | How much the estimate can plausibly vary |
| Rank | Player-facing progression or competitive position |
| Match quality | Estimated suitability under multiple constraints |

Ralf Herbrich, Tom Minka and Thore Graepel describe a Bayesian rating model in *TrueSkill: A Bayesian Skill Rating System* (2007). It tracks uncertainty and supports team outcomes and draws. This isn't a claim that TrueSkill solves every game. A rating model still needs validation for the actual competition.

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
