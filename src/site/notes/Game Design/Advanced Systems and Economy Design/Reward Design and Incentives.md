---
{"dg-publish":true,"permalink":"/game-design/advanced-systems-and-economy-design/reward-design-and-incentives/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working notes on rewarding player behavior without reducing motivation to a payout.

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

### Account for the complete activity when comparing rewards

A fictional survey pays twelve credits and requires three minutes of field work plus one minute of return travel. A delivery pays eighteen credits and requires five minutes of work plus one minute of return travel. Both activities are repeatable and have no other costs or failures in this simplified model.

| Activity | Reward | Complete cycle | Credits per minute |
|---|---:|---:|---:|
| Survey | 12 | 4 min | 3 |
| Delivery | 18 | 6 min | 3 |

The delivery has the larger displayed reward but not the larger rate. If the player can chain surveys without returning, the cycle becomes three minutes and its rate increases to four credits per minute. The change comes from the activity structure rather than the reward value.

Rates are useful for detecting unintended incentives. They are not a complete definition of value. Players may prefer a longer activity because it is enjoyable, offers useful information or creates a different kind of challenge.

Test the actual repeatable loop, including preparation, recovery, travel and any resource expenses. Compare the result with the nominal reward shown in the interface. If one activity becomes the obvious way to earn every progression resource, decide whether that is intentional before adjusting its payout.

The designer's goal is not necessarily equal reward rates. It is a reward relationship that supports the intended activities without unintentionally making an unrelated routine the dominant way to progress.

## Consider the activity itself

A reward can draw attention to an activity, but that doesn't establish that the activity is enjoyable. [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS]] gives us a way to ask whether play supports competence, autonomy and relatedness. A player who feels compelled to repeat an unwanted activity for its payout may have a very different experience from someone who chooses it because they enjoy getting better.

Don't assume that raising the payout fixes boredom. First observe what happens when the player isn't chasing the reward. Emmanuel Guardiola's [*The Gameplay Loop: a Player Activity Model for Game Design and Analysis*](https://colognegamelab.de/research/publications/conference-proceedings/) (publication listing and DOI) (2016) offers a way to examine the player's activity and the states available to them. Map what they actually do between receiving and spending the reward, not just the points they accumulate.

## Handle uncertain rewards

Imagine an activity drops a useful part with an independent 25% chance per successful completion. The expected number of completions until the first part is four, but that isn't a guarantee.

For a fixed independent success chance $p$ over $n$ completions, the probability of no part is

$$
P(\text{no part})=(1-p)^n
$$

> [!note] A probability is not a guarantee
> At $p=0.25$ and $n=4$, this is $0.75^4\approx0.316$. Nearly a third of independent four-attempt sequences have no part under those assumptions. If the item is required for progression, this creates a substantial spread in progress times.

Consider guaranteed alternatives, a known maximum number of attempts or a deterministic reward where reliability matters. [[Game Design/Core Mechanics and Systems Design/Randomness Uncertainty and Fairness\|Randomness and fairness]] covers the relationship between uncertainty and player expectations. This example concerns earned in-game rewards, not paid chance-based products.

## Exercise

List five rewards in a prototype and the behaviors that earn them. Observe a player who already owns the rewards. Which activities remain interesting? Identify a payout that encourages an activity you didn't intend, and compare changing the reward against improving the activity.

## Reward the job rather than the incidental action

Marsh Warden is about using field judgment to make a crossing safe. Suppose a designer adds experience points for every tool deployed. The player may earn more by repeatedly deploying devices than by resolving the danger efficiently.

| Reward rule | Behavior it might encourage |
|---|---|
| Five points for each deployment | Using tools regardless of usefulness |
| Ten points for a safe crossing | Completing the actual job |
| Additional optional evidence from a new observation | Investigating unfamiliar behavior where it is useful |

The points are fictional values for a comparison test. A player who enjoys experimenting should be free to learn from using a tool. The design problem is when repetitive deployment becomes the most reliable way to progress and pushes players away from the activity they chose the game for.

Compare rewards that depend on tool usage with rewards that depend on the job outcome. Keep the encounter rules and available equipment identical. Record deployment count, job completion and whether players can explain their approach. Look for the intentions behind repeated use. It could be experimentation, misunderstanding or pursuit of a reward.

The settlement's visible change can also be a consequence without being currency. Seeing residents cross a safe bridge is evidence that the player's work mattered. Avoid assuming that adding a second payout necessarily makes that result more meaningful.

See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Worked example: Marsh Warden\|Marsh Warden example]] and [[Game Design/Advanced Systems and Economy Design/Economy Design Practice Exercise\|the economy design practice exercise]].

## Test whether a reward changes the choice at the right moment

A two-player delivery task pays each participant four credits on completion. A player can instead abandon their share of the work for a personal pickup worth six. Assume the partner can't finish alone and that there is no other reward. A completion payout of four gives the abandoning player a two-credit advantage when the other person keeps working.

A three-credit completion bonus could make finishing worth seven, but it also raises currency issuance. An alternative rule could allow the partner to finish through a slower route and pay them for doing so.

| Proposed change | Question for the designer |
|---|---|
| Increase completion payout | Does the extra issuance fit the economy? |
| Reserve the personal pickup until delivery | Does this remove a desired temptation? |
| Make delivery recoverable alone | Is extra work an acceptable cost for the remaining player? |
| Record contribution toward a later reward | Does the later reward matter now, and can players understand how to earn it? |

This simplified model assumes the choice to abandon is intentional. Don't use a missed contribution as proof of that intent. A player may have lost connection or misunderstood which job was theirs.

Measure the actual cost to each participant, including the time spent waiting for the partner. If the individual benefit of abandonment disappears but the mechanic becomes frustrating, the change hasn't necessarily improved the experience. See [[Game Design/Theory/Repeated Games and Strategies#Does knowing the final round change the strategy?|final-round incentives]] and [[Game Design/Theory/Zero-Sum and Non-Zero-Sum Games#Include the cost of competing|net payoff accounting]].

## Further reading

- Richard M. Ryan, C. Scott Rigby and Andrew Przybylski, [*The Motivational Pull of Video Games: A Self-Determination Theory Approach*](https://doi.org/10.1007/s11031-006-9051-8) (2006).
- Ian Schreiber and Brenda Romero, [*Game Balance*](https://www.routledge.com/Game-Balance/Romero-Schreiber/p/book/9781498799577) (2021).
- Emmanuel Guardiola, [*The Gameplay Loop: a Player Activity Model for Game Design and Analysis*](https://colognegamelab.de/research/publications/conference-proceedings/) (publication listing and DOI) (2016).

For random reward tables, use [[Game Design/Mathematics for Game Designers/Weighted Random Selection\|weighted selection]] and [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions\|outcome distributions]]. A fixed expected value doesn't guarantee a predictable individual experience.

## Compare equal expected rewards with unequal recovery risk

Two fictional activities take the same amount of time. A reliable activity always grants four supply units. A variable activity grants zero or eight with equal probability. Both grant four units in expectation.

A player needs at least three units to continue after one activity. Starting with no supply, the reliable reward always meets that requirement; the variable reward meets it only half the time.

With two independent variable draws, the chance of receiving no units at all is one quarter. That assumption does not apply to a system with guaranteed outcomes, a pity rule or correlated draws.

| Reward policy | Expected units per activity | Chance of meeting three-unit requirement after one |
|---|---:|---:|
| Reliable | 4 | 100% |
| Variable | 4 | 50% |

The appropriate reward distribution depends on what uncertainty is supposed to contribute to the experience and what happens when a player cannot continue. Check short horizons and recovery paths before equating two rewards by their mean.

See [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions|outcome distributions]] and [[Game Design/Advanced Systems and Economy Design/Scarcity and Resource Management|recovery]].

## Interactive exercise: Reward Distribution Explorer

```play-lab
reward-recovery
```

Compare four guaranteed units per activity with independent equally likely zero/eight-unit draws. The default three-unit requirement is met by the reliable reward every time, but only half the variable outcomes. Add activities and change the threshold; inspect the exact distribution as well as the mean. Filled bars meet the threshold, outlined bars do not. No pity rules, starting resources or other costs are included.
