---
{"dg-publish":true,"permalink":"/game-design/theory/case-studies/upcoming-case-studies/the-legend-of-zelda-breath-of-the-wild-game-theory/","dg-note-properties":{}}
---

> **Status: Polished.** This case study examines The Legend of Zelda: Breath of the Wild (Nintendo, 2017) as a single-player systemic adventure. It distinguishes strategic interaction from decision-making against an environment.

# The Legend of Zelda: Breath of the Wild

A player approaches a camp and notices a fire, several enemies, loose objects and nearby terrain. They can choose a direct fight, look for a different route or experiment with how objects interact. Shared world rules make several of those approaches plausible. Compare experimentation with shared rules in the [[Game Design/Theory/Case Studies/Minecraft - Game Theory\|Minecraft case study]], including contexts where other players introduce strategic interaction.

Nintendo's official features overview describes player-directed exploration. Takuhiro Dohta, Hidemaro Fujibayashi and Satoru Takizawa discuss convention-breaking design changes in their GDC 2017 presentation, [*Change and Constant: Breaking Conventions with The Legend of Zelda: Breath of the Wild*](https://www.gdcvault.com/play/1024562/Change-and-Constant-Breaking-Conventions-with-The-Legend-of-Zelda-Breath-of-the-Wild). That does not establish that the game's systems are formal game theory implementations.

Nintendo's [official features overview](https://zelda.nintendo.com/features/) describes surveying terrain from high points and choosing one's own route; its [2016 E3 announcement](https://www.nintendo.com/en-gb/News/2016/June/Nintendo-gives-players-unprecedented-freedom-of-adventure-in-The-Legend-of-Zelda-Breath-of-the-Wild-1113442.html) describes exploration without a predetermined path. These are documented player-facing opportunities, not evidence of the enemy-state probabilities in the scouting exercise.

## Decision theory and systemic play

Most exploration and puzzle solving is not automatically game theory. Choosing a path while managing stamina, equipment, time and environmental conditions is a decision problem. Using an opponent's expected response to decide whether to attack or retreat can be modeled as a strategic interaction if the opponent is represented as an agent with actions and payoffs.

For an enemy with a fixed AI policy, a decision tree or a planning model may be more useful than assuming it independently optimizes a utility function. See [[Game Design/Genre Dissection/Game Genres/Sandbox - Open World\|Sandbox - Open World]] and [[Game Design/Frameworks & Models/DORK Model/Consistent World Logic - Nurturing Player Engagement\|Consistent World Logic - Nurturing Player Engagement]].

## Worked example: Choose an approach under uncertainty

Imagine a small fictional camp with a direct route and an alternate route. A player knows an enemy may be alerted, but doesn't know its current state. The numbers describe hypothetical utility based on time, resources and safety.

| Player choice | Enemy unaware | Enemy alerted |
|---|---:|---:|
| Direct | 5 | -3 |
| Alternate | 3 | 2 |

Suppose the alerted state has a 25% probability. The direct route has expected utility 3, calculated as 0.75 times 5 plus 0.25 times -3. The alternate route has expected utility 2.75.

If the alerted state is instead 50% likely, the direct route has expected utility 1 while the alternate route has expected utility 2.5. The preferred choice changes with the estimated state. This is decision theory, not a Nash equilibrium. It does not describe actual enemy probabilities.

Information has value when it might change the player's decision. A viewpoint, sound cue or observation can help a player form a more useful estimate before committing.

## Strategic NPC interactions

In a more complex model, the enemy could choose to guard a route or search an area in response to the player's approach. Define those choices and payoffs explicitly before analyzing best responses. Real game AI may instead use authored states, detection logic and reactions. Do not infer a game-theoretic algorithm from observable behavior.

## Design exercise

Greybox a camp with two entry routes, a movable object and a shared interaction rule. Test a direct approach and an alternate approach, then let players discover a third way.

| Question | Evidence |
|---|---|
| Are rules reusable? | Whether the object behaves consistently in a new location |
| Does information matter? | Whether observing the camp changes the approach |
| Are options meaningful? | Differences in time, resources and exposure |
| Does failure teach? | What the player can explain after an unsuccessful attempt |

Read [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]], [[Game Design/Frameworks & Models/Elemental Tetrad Model/Elemental Tetrad Model\|Elemental Tetrad Model]] and [[Game Design/Frameworks & Models/Emotioneering Model/Prioritizing Player Agency\|Prioritizing Player Agency]] for related design considerations.

## Put a value on scouting

In the previous route model, let $p$ be the estimated probability that the enemy is alerted. The expected utilities are:

$$
U_D=5(1-p)-3p=5-8p
$$

$$
U_A=3(1-p)+2p=3-p
$$

The two are equal at $p=2/7$, or about 28.6%. Below that threshold, the direct route is preferred under these assumptions. Above it, the alternate is preferred.

Suppose p is 25%. Without more information, the direct route has an expected payoff of 3, compared with 2.75 for the alternate route.

Now give the player a scouting action that reveals the enemy's state without changing it. If the information is perfect, they can take the direct route when the enemy is unaware and the alternate route when alerted.

Expected payoff with scouting = 0.75 × 5 + 0.25 × 2 = 4.25.

The extra information is worth 1.25 payoff units before accounting for its cost. If scouting costs more than that in the same units, a risk-neutral player who trusts the model would be better off choosing directly.

In a game, scouting might cost time, a consumable or exposure. The warning signs might be imperfect too. Test what players actually learn from your environment, whether they can act on it, and what happens when the information is outdated.

Try building an encounter with a readable lookout position and a riskier shortcut. Use [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] to assess the cues and the [[Game Design/Level and Encounter Design/Level Design Practice Exercise\|level design practice exercise]] to test route decisions.

## Scouting doesn't have to be perfect

Return to the earlier direct-or-alternate route example. Rather than learning the enemy's state with certainty, imagine a lookout gives a warning cue that occurs 80% of the time when enemies are alerted and 20% when they're unaware. Keep the original 25% prior probability of alert.

| Actual state | Warning | No warning |
|---|---:|---:|
| Alerted | 0.20 | 0.05 |
| Unaware | 0.15 | 0.60 |

These numbers are joint probabilities. Given a warning, the probability of alert is $0.20/0.35$, or 57.1%. Without a warning, it's $0.05/0.65$, or 7.7%. The first estimate exceeds the earlier 28.6% route threshold; the second doesn't.

A player who trusts this model chooses the alternate route after a warning and the direct route otherwise. Expected utility is:

$$
\begin{aligned}
E[U]&=0.20(2)+0.15(3)\\
&\quad+0.05(-3)+0.60(5)\\
&=3.70
\end{aligned}
$$

Compared with the best uninformed choice worth 3, the imperfect information is worth 0.70 utility units before its cost. Perfect information was worth 1.25. A cue can be useful without being certain.

> [!TIP] Give the player a reason to believe the cue
> A warning can be ambiguous by design, but it needs a readable relationship to the game state. If a cue becomes stale or the state can change during observation, your original probability model no longer describes the choice.

In a fictional encounter, compare a reliable cue, an ambiguous cue and no cue. Keep the underlying enemy state fixed for matched tests. Measure whether players recognize the cue, whether it changes their choice, and whether they can explain why. Use [[Game Design/Mathematics for Game Designers/Probability and Random Events|probability]] and [[Game Design/Puzzle Design/Puzzle Clue Design and Information|clue design]] to plan the test.

## Check whether information remains useful when the player commits

Return to the imperfect scouting example. A warning gives a 4/7 probability of an alerted enemy; no warning gives a 1/13 probability. The direct route is preferable below an alert probability of 2/7.

Suppose the enemy state can change between observation and commitment. In a fictional model, an unaware enemy becomes alerted with probability 0.30, while an alerted enemy remains alerted with probability 0.80. These transition probabilities apply regardless of the observed cue or intended route.

The updated probability of alert at commitment is 0.30 + 0.50p, where p is the probability of alert at observation.

| Observation | Alert at observation | Alert at commitment |
|---|---:|---:|
| Warning | 57.1% | 58.6% |
| No warning | 7.7% | 33.8% |

Both updated estimates exceed the route threshold. The alternate route is preferable in either case. Without scouting, the updated prior is 42.5%, also favoring the alternate route. Under these assumptions the old cue no longer improves the route decision, even though it still carries information about the enemy.

This is a fictional state-transition model, not an account of Breath of the Wild AI. Scouting may still be useful for other decisions. In your prototype, vary the time between observation and commitment while preserving the underlying cue reliability. Record which state was observed, when it changed, and whether the player could obtain an updated observation. See [[Game Design/Mathematics for Game Designers/Probability and Random Events|probability]] and [[Game Design/AI and NPC Behavior Design/AI Decision Making and Behavior Architecture|AI behavior]].

### References

Nintendo, [*The Legend of Zelda: Breath of the Wild* official features overview](https://zelda.nintendo.com/features/). Dohta, Fujibayashi and Takizawa (2017), GDC presentation named above. The numerical decision model is a fictional teaching example.
