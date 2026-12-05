---
{"dg-publish":true,"permalink":"/game-design/advanced-systems-and-economy-design/reward-design-and-incentives/","dg-note-properties":{}}
---

> **Status: Under Review.** Working notes on rewarding player behavior without reducing motivation to a payout.

If a game pays twice as much for repeating the first mission as it does for trying the second, don't be surprised when players keep repeating the first. They may even tell you they dislike it. The reward system has made that behavior attractive. [[Game Design/Procedural Content Design/Procedural Mission Design\|Procedural mission design]] covers how generated objectives and rewards remain consistent with the world state. [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|Feedback and state communication]] covers how players can understand which reward was actually received.

A reward is something the player receives or experiences after an action or event. An incentive is something that makes a behavior more attractive in anticipation of its consequences. The same reward can be an incentive before the action and feedback afterward.

## What are we rewarding?

Start with the intended behavior. Is the player learning to use a tool, exploring the world, taking an interesting risk or cooperating with someone? Then consider what makes that activity satisfying apart from the reward. [[Game Design/Combat Design/Combat Loops and Decision Making\|Combat loops]] connects repeated combat decisions to longer-term incentives.

| Reward | Possible function | Watch for |
|---|---|---|
| New ability | Expand what the player can do | Too many abilities at once |
| Equipment | Change available strategies | A single dominant item |
| Currency | Let the player choose what to acquire | Stockpiling with no useful purchases |
| Story response | Recognize what the player did | Response contradicts the choice |
| Cosmetic | Support expression or collection | Making participation depend on payment |
| Acknowledgment | Communicate growth or accomplishment | Empty praise that ignores performance |

The reward doesn't have to be a possession. A route opens, a character trusts the player or a mechanic becomes easier because the player learned it. Those changes can be more meaningful than an extra number.

## Consider the activity itself

A reward can draw attention to an activity, but that doesn't establish that the activity is enjoyable. [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS]] gives us a way to ask whether play supports competence, autonomy and relatedness. A player who feels compelled to repeat an unwanted activity for its payout may have a very different experience from someone who chooses it because they enjoy getting better.

Don't assume that raising the payout fixes boredom. First observe what happens when the player isn't chasing the reward. Emmanuel Guardiola's *The Gameplay Loop: a Player Activity Model for Game Design and Analysis* (2016) offers a way to examine the player's activity and the states available to them. Map what they actually do between receiving and spending the reward, not just the points they accumulate.

## Handle uncertain rewards

Imagine an activity drops a useful part with an independent 25% chance per successful completion. The expected number of completions until the first part is four, but that isn't a guarantee.

The chance of no part in four completions is 0.75^4, about 31.6%. Nearly a third of independent four-attempt sequences have no part under those assumptions. If the item is required for progression, this creates a substantial spread in progress times.

Consider guaranteed alternatives, a known maximum number of attempts or a deterministic reward where reliability matters. [[Game Design/Core Mechanics and Systems Design/Randomness Uncertainty and Fairness\|Randomness and fairness]] covers the relationship between uncertainty and player expectations. This example concerns earned in-game rewards, not paid chance-based products.

## Exercise

List five rewards in a prototype and the behaviors that earn them. Observe a player who already owns the rewards. Which activities remain interesting? Identify a payout that encourages an activity you didn't intend, and compare changing the reward against improving the activity.

## Further reading

- Richard M. Ryan, C. Scott Rigby and Andrew Przybylski, *The Motivational Pull of Video Games: A Self-Determination Theory Approach* (2006).
- Ian Schreiber and Brenda Romero, *Game Balance* (2021).
- Emmanuel Guardiola, *The Gameplay Loop: a Player Activity Model for Game Design and Analysis* (2016).

For random reward tables, use [[Game Design/Mathematics for Game Designers/Weighted Random Selection\|weighted selection]] and [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions\|outcome distributions]]. A fixed expected value doesn't guarantee a predictable individual experience.
