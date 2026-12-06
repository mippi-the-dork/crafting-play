---
{"dg-publish":true,"permalink":"/game-design/theory/case-studies/upcoming-case-studies/mario-kart-game-theory/","dg-note-properties":{}}
---

> **Status: Under Review.** First draft. This case study focuses on Mario Kart 8 Deluxe (Nintendo, 2017), particularly ordinary races. Battle modes, custom item configurations and other Mario Kart titles have different rules.

# Mario Kart

Mario Kart combines racing with items that can affect the driver or other competitors. A player's route, speed and timing influence their position. The actions of nearby opponents can quickly change the value of a particular item or opportunity. Use [[Game Design/Theory/Analysis of Successful Game Designs\|the case study index]] to compare how other genres handle player skill, uncertainty and recovery.

Nintendo's *Beginner Basics for Mario Kart 8 Deluxe* and multiplayer guide describe items, racing techniques and configurable rules. We can study those visible rules without claiming we know the exact item selection algorithm or every probability.

## Strategic interdependence

Driving a fast lap in Time Trials is primarily a performance and optimization problem. Racing against other players introduces strategic interaction. An item held for protection may be valuable when a threat approaches but less useful than an offensive option when catching a rival.

The value of that choice depends on the rules, what another racer has available and the state of the race. See [[Game Design/Genre Dissection/Game Genres/Racing#Kart Racing\|kart racing]].

## Worked example: Spend an item or retain it?

Two hypothetical racers face a simplified encounter. A decides whether to use an offensive item or save it. B decides whether to maintain a defensive item or attempt an offensive action. The numbers represent local opportunity, not in-game points or estimated positions.

| A / B | Defend | Attack |
|---|---:|---:|
| Use | (0, 2) | (4, 0) |
| Save | (2, 1) | (1, 3) |

A prefers Save when B defends and Use when B attacks. B prefers Defend when A uses, and Attack when A saves. There is no pure-strategy Nash equilibrium in this hypothetical. A mixed strategy is possible in the model, but it is not a recommendation about when to use any particular item.

The design point is counterplay. If one choice did better against every response, players might have less reason to pay attention to opponents.

## Comeback opportunities and perceived fairness

Item systems can create opportunities for changes in position. The important questions are how often those opportunities arise, whether players can respond and whether skill still matters. Competitive and casual audiences may prefer different trade-offs.

Nintendo documents configurable item rules, including changes to which items occur. Test rules separately rather than describing one fixed balance for every match. A mechanism that helps trailing racers does not automatically make the game fair, nor does it imply every player prefers close races.

A terminal ranking can be modeled as constant sum if it distributes fixed points. Enjoyment, progression and team goals may have different payoff structures. See [[Game Design/Theory/Zero-Sum and Non-Zero-Sum Games\|Zero-Sum and Non-Zero-Sum Games]].

## Design exercise

Build a short track with an approach to a corner and one fictional temporary item. Test races with and without the item, then vary warning time and availability.

| Question | Evidence |
|---|---|
| Does an item create counterplay? | Responses available to the affected racer |
| Is driving skill meaningful? | Lap performance and position changes across settings |
| Does recovery work? | Time lost and viable opportunities after a setback |
| Does the match feel fair? | Player explanations of what happened and why |

See [[Game Design/Theory/Nash Equilibrium\|Nash Equilibrium]] and [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|Mastering Clear Action Feedback]].

## Work out how often a threat is worth using

The earlier use-or-save matrix has no pure strategy equilibrium. You can still solve for a mixed strategy, a plan that selects between options with particular probabilities.

Let q be the probability that the defender chooses Defend. The attacker's expected payoff from Use is 4(1 - q), while Save earns 2q + 1(1 - q), or 1 + q. These are equal when q = 0.6.

For the defender, let p be the probability of Use. Defend earns 2p + 1(1 - p), while Attack earns 3(1 - p). These are equal when p = 0.5.

| Role | First option | Second option |
|---|---:|---:|
| Item holder | Use 50% | Save 50% |
| Other racer | Defend 60% | Attack 40% |

The equilibrium depends on simultaneous decisions and the exact fictional payoffs. If the defender can see an incoming item and react in time, you'd need a different model.

In your racing or combat prototype, examine how much time separates a threat cue from the moment a defensive action must be taken. A player may pick the right response but have no chance to execute it. Conversely, a defense that can always wait until the threat is confirmed may leave little reason to attack.

See [[Game Design/Theory/Nash Equilibrium\|mixed strategies]] and [[Game Design/Combat Design/Combat Design Practice Exercise\|combat design practice exercise]].

### References

Nintendo, [*Beginner Basics for Mario Kart 8 Deluxe: Fundamental Techniques for Getting the Lead on Your Rivals*](https://www.nintendo.com/jp/ichikara/aabpa/index_en.html) and *How to Start a Local or Online Multiplayer Game (Mario Kart 8 Deluxe)*. The payoff matrix is original and hypothetical.
