---
{"dg-publish":true,"permalink":"/game-design/theory/case-studies/upcoming-case-studies/candy-crush-saga-game-theory/","dg-note-properties":{}}
---

> **Status: Under Review.** First draft. It focuses on ordinary single-player level play, with a separate note on social and commercial systems. Further playtesting and source coverage are planned.

# Candy Crush Saga

Candy Crush Saga (King, 2012) gives the player a board, a limited number of moves and an objective. The player chooses a swap, the board resolves matching pieces and new pieces may appear. Level goals differ, and special candies and boosters can alter the board in different ways. For a contrast with strategic interaction under perfect information, see the [[Game Design/Theory/Case Studies/Upcoming Case Studies/Chess - Game Theory\|chess case study]]. Both involve planning on a board, but one doesn't require an adversary making choices.

King's help articles [*Controls: How to Switch and Match Candies*](https://candycrush.zendesk.com/hc/en-us/articles/360000750278-Controls-how-to-switch-and-match-candies), [*Which Game Modes Will I Find?*](https://candycrush.zendesk.com/hc/en-us/articles/360000754897-Which-game-modes-will-I-find) and [*What Are Boosters?*](https://candycrush.zendesk.com/hc/en-us/articles/360000750998-What-are-Boosters) describe the player-facing rules. The exact board-generation implementation, probabilities and commercial systems aren't established by those descriptions.

## Where game theory applies

Most ordinary level play is a decision problem against uncertainty, not a strategic interaction between opponents. A random refill isn't a player choosing a best response. This distinction matters because a Nash equilibrium isn't the right tool for every game with choices.

A useful model for a limited-move puzzle is sequential decision-making. An action changes the board, which changes the next available actions. Chance enters when the board refills. The player can plan a few steps ahead, but may have to revise their plan based on what appears. See [[Game Design/Genre Dissection/Game Genres/Puzzle#Match-3 Puzzles\|match-3 puzzles]].

## Worked example: Immediate match or future opportunity?

Suppose a fictional board has two legal moves remaining. The player must clear three blockers. Both choices below have been simplified to expected results across two moves. The probabilities are invented, not based on Candy Crush Saga's implementation.

| Choice | Chance of clearing 3 blockers | Chance of clearing 1 blocker | Expected blockers cleared |
|---|---:|---:|---:|
| A: Direct match | 50% | 50% | 2 |
| B: Set up a chain | 60% | 40% | 2.2 |

B has the higher expected number of blockers cleared and the higher probability of meeting the objective in this example. But the two measures needn't always agree.

If the goal instead required at least one blocker, both choices would satisfy it in this model. The point is that the payoff must match the actual objective, not an appealing statistic such as the total number of candies cleared.

## Where strategic interdependence can appear

Events with competition or cooperation between players may introduce strategic interactions. Specify the event and its rules before using [[Game Design/Theory/Game Theory\|Game Theory]]. A leaderboard with fixed submitted scores is different from a timed competition in which people react to one another.

A developer's decision to sell a booster and a player's decision whether to acquire it can also be modeled as interacting incentives, but that is a commercial system rather than ordinary puzzle solving. A design analysis should examine how costs, disclosures and available alternatives affect player autonomy. Do not assume a purchase is necessary or that a failure was intentionally engineered to cause spending.

## What to test in a prototype

Build one small matching board with an objective, a fixed move limit and a controlled refill sequence. Offer a reset before adding any progression or commercial system.

| Design question | Evidence |
|---|---|
| Can players identify progress toward the actual goal? | Actions that remove blockers compared with actions chosen solely for score |
| Does a failed move teach something? | Explanations of how a match or cascade resolved |
| Does chance overwhelm planning? | Results across fixed and varied refill sequences |
| Is the difficulty fair? | Available legal moves, success across seeds and availability of meaningful alternatives |

The [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] is useful for communicating goals and cascade results. [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|Defining Success Metrics]] can help separate completion, mastery and perceived fairness.

## When the average is the wrong goal

Imagine you're testing a board with four blockers left and one move remaining. You have two ways to resolve that move.

| Move | Possible results | Average cleared | Chance of winning |
|---|---|---:|---:|
| Guaranteed clear | Clear two every time | 2 | 0% |
| Cascade attempt | Clear four 45% of the time, none otherwise | 1.8 | 45% |

The reliable move clears more on average. It can't win this board. The cascade attempt is the better choice if completion is the only goal and there are no other rewards at stake.

This is why tuning around average tile removal alone is misleading. The value of a move depends on the objective and how much time remains. A move that would be sensible with five turns left may be useless on the last turn.

In your puzzle prototype, record the remaining moves, the remaining objective and the options available before a player commits. Compare the completion chance for each option, not just the expected damage or clearance. If you find that the risky move is always necessary, check whether your board generator has left room for deliberate planning.

See [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions\|expected value and variance]] and try the [[Game Design/Puzzle Design/Puzzle Design Practice Exercise\|puzzle design practice exercise]].

### References

King, official Candy Crush Saga Help Center articles named above. The probabilities and payoff model are fictional teaching examples.
