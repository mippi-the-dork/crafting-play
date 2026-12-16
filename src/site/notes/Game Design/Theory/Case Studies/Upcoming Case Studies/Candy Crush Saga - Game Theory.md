---
{"dg-publish":true,"permalink":"/game-design/theory/case-studies/upcoming-case-studies/candy-crush-saga-game-theory/","dg-note-properties":{}}
---

> **Status: Polished.** It focuses on ordinary single-player level play, with a separate note on social and commercial systems. The numerical examples are teaching models, not measurements of the live game.

# Candy Crush Saga

Candy Crush Saga (King, 2012) gives the player a board, a limited number of moves and an objective. The player chooses a swap, the board resolves matching pieces and new pieces may appear. Level goals differ, and special candies and boosters can alter the board in different ways. For a contrast with strategic interaction under perfect information, see the [[Game Design/Theory/Case Studies/Upcoming Case Studies/Chess - Game Theory\|chess case study]]. Both involve planning on a board, but one doesn't require an adversary making choices.

King's help articles [*Controls: How to Switch and Match Candies*](https://candycrush.zendesk.com/hc/en-us/articles/360000750278-Controls-how-to-switch-and-match-candies), [*Which Game Modes Will I Find?*](https://candycrush.zendesk.com/hc/en-us/articles/360000754897-Which-game-modes-will-I-find) and [*What Are Boosters?*](https://candycrush.zendesk.com/hc/en-us/articles/360000750998-What-are-Boosters) describe the player-facing rules. The controls guide documents matching, refill and the move budget; the booster guide distinguishes pre-level and in-level assistance and notes that availability can vary by level. Neither establishes the board-generation algorithm or the probabilities in our examples.

## Where game theory applies

Most ordinary level play is a decision problem against uncertainty, not a strategic interaction between opponents. A random refill isn't a player choosing a best response. This distinction matters because a Nash equilibrium isn't the right tool for every game with choices.

A useful model for a limited-move puzzle is sequential decision-making. An action changes the board, which changes the next available actions. Chance enters when the board refills. The player can plan a few steps ahead, but may have to revise their plan based on what appears. See [[Game Design/Genre Dissection/Game Genres/Puzzle#Match-3 Puzzles\|match-3 puzzles]].

## Worked example: Immediate match or future opportunity?

Suppose a fictional board has two moves left in its move budget. The player must clear three blockers. Both choices below have been simplified to expected results across two moves. The probabilities are invented, not based on Candy Crush Saga's implementation.

| Choice | Clear 3 | Clear 1 | Mean clear |
|---|---:|---:|---:|
| A: Direct match | 50% | 50% | 2 |
| B: Set up a chain | 60% | 40% | 2.2 |

B has the higher expected number of blockers cleared and the higher probability of meeting the objective in this example. But the two measures needn't always agree.

If the goal instead required at least one blocker, both choices would satisfy it in this model. The point is that the payoff must match the actual objective, not an appealing statistic such as the total number of candies cleared.

## Where strategic interdependence can appear

King describes the [Episode Race](https://candycrush.zendesk.com/hc/en-us/articles/360001846038--Episode-Race) as a competition to finish an episode ahead of other participants, with rewards for performance. That adds a time-based objective to the level completion problem. It does not establish that opponents are reacting to one another in real time. Specify the event and its rules before using [[Game Design/Theory/Game Theory\|Game Theory]]. A leaderboard with fixed submitted scores is different from a timed competition in which people react to one another.

The commercial system changes the available choices. King explains in [How do lives work?](https://candycrush.zendesk.com/hc/en-us/articles/360000750878-How-do-lives-work) that after running out of moves a player can acquire extra moves or retry using a life. Players can also send lives to friends without spending their own lives. The booster guide identifies both free sources and purchases using Gold Bars. These are separate rules from the swap and refill problem. A design analysis should examine how costs, disclosures and available alternatives affect player autonomy. Do not assume a purchase is necessary or that a failure was intentionally engineered to cause spending.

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

| Move | Results | Mean clear | Win chance |
|---|---|---:|---:|
| Guaranteed clear | 2 (100%) | 2 | 0% |
| Cascade attempt | 4 (45%); 0 (55%) | 1.8 | 45% |

The reliable move clears more on average. It can't win this board. The cascade attempt is the better choice if completion is the only goal and there are no other rewards at stake.

This is why tuning around average tile removal alone is misleading. The value of a move depends on the objective and how much time remains. A move that would be sensible with five turns left may be useless on the last turn.

In your puzzle prototype, record the remaining moves, the remaining objective and the options available before a player commits. Compare the completion chance for each option, not just the expected damage or clearance. If you find that the risky move is always necessary, check whether your board generator has left room for deliberate planning.

See [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions\|expected value and variance]] and try the [[Game Design/Puzzle Design/Puzzle Design Practice Exercise\|puzzle design practice exercise]].

## Plan a move after seeing the result

A move in a match-3 puzzle can create a different board depending on how pieces fall and refill. The decision isn't just which swap to make now. It's what you'll do once you can see the result.

In a fictional two-move board, a setup move produces one of two possible board states. The probabilities below describe the first resolution. The success chances describe the best remaining move in each state.

| Board state | Chance | Win chance next move |
|---|---:|---:|
| Blockers exposed | 60% | 75% |
| Blockers covered | 40% | 25% |

The chance of winning with this plan is:

$$P(\text{win})=0.6(0.75)+0.4(0.25)=0.55$$

A different first move gives a 40% completion chance. The setup plan is better under these assumptions. That doesn't mean a large cascade always improves the board. The calculation depends on the remaining choices and the actual level objective.

> [!TIP] Don't count a setup that the player can't recognize
> If players can't identify the useful follow-up after a cascade, the board may technically offer a solution without providing a readable decision. Test recognition separately from mathematical solvability.

### Test a fixed sequence against a variable sequence

Build a small fictional board and record the states before and after each swap. First replay an identical refill sequence, then use several controlled sequences. Keep the move limit and objective unchanged.

- Record whether the player identifies the goal and anticipates the first change.
- Record the follow-up choice before showing its outcome.
- Calculate completion separately for each starting state and sequence.
- Check whether at least one recognizable alternative exists when the first plan fails.

A fixed seed helps reproduce a defect. It isn't a representative sample of every possible board. For a production fixture, see [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks|test fixtures and regression checks]].

## A race changes what counts as a useful move

Assume a fictional event in which two players race to clear the same number of levels. One player can start a difficult board now or spend time practicing a similar board first. Their choice depends on the time remaining, their own completion prospects and the rival's progress. If race progress isn't visible, the player is making a decision under incomplete information. If the rival cannot react to the player's choice, a model of independent completion times may be more useful than a simultaneous payoff matrix.

Test puzzle difficulty separately from the event deadline. A player who understands the board may still feel pressured to take a less deliberate action when the timer is short. Record moves, retries and the time left at each decision, rather than using the final race position as a measure of puzzle skill.

### Separate the extra-move offer from the puzzle

In a paper prototype, let a completed attempt cost one life. After a failed attempt, offer two extra moves for a fictional currency cost of 5, allow a new attempt using a life, or let the player leave without an additional cost. Write the outcome of each option before asking someone to select it.

| Option | What the player needs to know |
|---|---|
| Extra moves | Cost, number of moves and remaining objective |
| Retry | What resets and how another life is used |
| Leave | What progress is lost or retained |

Use identical failed board states when comparing the presentation of these options. Check whether players understand the cost and can decline the offer without confusion. Don't mistake offer acceptance for evidence that the puzzle is enjoyable or fairly tuned. See [[Game Design/Advanced Systems and Economy Design/Responsible Monetization Design|Responsible Monetization Design]].

This exercise tests a design hypothesis. It doesn't estimate King’s commercial outcomes or establish how its board generator works.

## Measure whether the player can recognize the useful follow-up

Return to the two-move setup example. The first move exposes blockers with probability 0.6 and leaves them covered with probability 0.4. The best follow-up succeeds with probability 0.75 in the exposed state and 0.25 in the covered state.

Suppose each state also offers a less useful but plausible follow-up with a completion probability of 0.10. Assume players identify the better follow-up with probability r in either state. The completion probability becomes:

$$
P(\text{win})=0.55r+0.10(1-r)
$$

| Recognition rate | Completion probability |
|---:|---:|
| 0% | 10% |
| 50% | 32.5% |
| 75% | 43.75% |
| 100% | 55% |

The earlier direct plan has a completion probability of 40%. The setup plan exceeds that value only when recognition is greater than two-thirds, assuming the direct plan's success rate remains unchanged.

This separates the mathematical value of the best available action from the player's ability to find it. These probabilities are fictional, not measurements of Candy Crush Saga boards or player behavior.

In a paper prototype, present the same resolved board with and without a useful goal cue. Record which legal action the player selects before resolving the move. Separate failure to recognize the opportunity from bad luck after selecting it. A more generous refill distribution might increase completion without addressing the recognition problem. See [[Game Design/Puzzle Design/Puzzle Clue Design and Information|clue design]] and [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior|behavior observation]].

### References

King, official Candy Crush Saga Help Center articles linked throughout the chapter, including the [Episode Race rules](https://candycrush.zendesk.com/hc/en-us/articles/360001846038--Episode-Race) and [lives and retry guidance](https://candycrush.zendesk.com/hc/en-us/articles/360000750878-How-do-lives-work). The documented retry and purchase options should be distinguished from the fictional costs in the paper exercise. These describe player-facing features, which can vary by event and account. The probabilities and payoff models are fictional teaching examples.
