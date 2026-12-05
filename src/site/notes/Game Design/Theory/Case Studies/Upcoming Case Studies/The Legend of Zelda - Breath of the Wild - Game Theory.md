---
{"dg-publish":true,"permalink":"/game-design/theory/case-studies/upcoming-case-studies/the-legend-of-zelda-breath-of-the-wild-game-theory/","dg-note-properties":{}}
---

> **Status: Under Review.** First draft. This case study examines The Legend of Zelda: Breath of the Wild (Nintendo, 2017) as a single-player systemic adventure. It distinguishes strategic interaction from decision-making against an environment.

# The Legend of Zelda: Breath of the Wild

A player approaches a camp and notices a fire, several enemies, loose objects and nearby terrain. They can choose a direct fight, look for a different route or experiment with how objects interact. Shared world rules make several of those approaches plausible. Compare experimentation with shared rules in the [[Game Design/Theory/Case Studies/Minecraft - Game Theory\|Minecraft case study]], including contexts where other players introduce strategic interaction.

Nintendo's official features overview describes player-directed exploration. Takuhiro Dohta, Hidemaro Fujibayashi and Satoru Takizawa discuss convention-breaking design changes in their GDC 2017 presentation, *Change and Constant: Breaking Conventions with The Legend of Zelda: Breath of the Wild*. That does not establish that the game's systems are formal game theory implementations.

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

### References

Nintendo, *The Legend of Zelda: Breath of the Wild* official features overview. Dohta, Fujibayashi and Takizawa (2017), GDC presentation named above. The numerical decision model is a fictional teaching example.
