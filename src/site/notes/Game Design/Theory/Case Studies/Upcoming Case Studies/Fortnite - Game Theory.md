---
{"dg-publish":true,"permalink":"/game-design/theory/case-studies/upcoming-case-studies/fortnite-game-theory/","dg-note-properties":{}}
---

> **Status: Polished.** This study focuses on the Battle Royale format, rather than treating every Fortnite mode as the same game. Rules, items and match structure can change by season.

# Fortnite

Fortnite Battle Royale asks players to survive a match while moving through an area constrained by a closing Storm. Loot, combat, movement, cover and player decisions affect whether they reach the end. Build-enabled and Zero Build modes can present different ways to respond to danger. Compare the fixed objective structure covered in the [[Game Design/Theory/Case Studies/Call of Duty - Game Theory\|Call of Duty case study]]. Use [[Game Design/Multiplayer Design/Competitive Game Mechanics\|competitive mechanics]] to examine the choices created by that format.

Epic's [official Battle Royale description](https://www.fortnite.com/%40epic/battle-royale?lang=en-US) identifies the shrinking Storm and survival objective, and distinguishes Zero Build as a format without building mechanics. The mode description is not a historical record of every season's rules. Specific player counts, item availability and timing rules vary. See [[Game Design/Genre Dissection/Game Genres/Action#Battle Royale\|Battle Royale]].

## Strategic decisions under incomplete information

A player may know the next safe area, their own equipment and nearby terrain, but may not know who else intends to travel through the same space. The value of a route depends in part on whether opponents use it, occupy its exits or encounter other threats.

An early rotation can reduce environmental exposure but cost a good position or opportunity to gather resources. A late rotation may preserve those opportunities but leave less time to respond. Treat these as trade-offs, not universal tactical advice.

## Worked example: Competing routes

Consider two fictional remaining players who can enter a safe area through a direct route or a longer detour. Neither knows the other's choice. Higher utility means a better local survival opportunity, not a measured win rate.

| A / B | Direct | Detour |
|---|---:|---:|
| Direct | (1, 1) | (4, 2) |
| Detour | (2, 4) | (0, 0) |

If B takes Direct, A prefers Detour (2 rather than 1). If B takes Detour, A prefers Direct (4 rather than 0). The same is true for B. There are two pure-strategy Nash equilibria: one takes Direct and the other takes Detour. Both can't guarantee the better direct-route payoff without knowing the other choice.

This is an anti-coordination model. It illustrates how shared routes may create congestion, conflict and opportunities to avoid it. Neither equilibrium establishes a best real Fortnite route.

## Competitive and cooperative incentives

In a solo match, an individual winner is exclusive. With more than two players, assigning each winner +1 and each loser -1 doesn't sum to zero, although a different normalization can make terminal payoffs constant sum. The result depends on what the model counts.

Squads introduce shared goals, information and resource allocation. Players may gain by reviving or protecting a teammate, but those decisions also cost time and exposure. Team coordination is not identical to the formal definition of cooperative game theory. See [[Game Design/Theory/Zero-Sum and Non-Zero-Sum Games\|Zero-Sum and Non-Zero-Sum Games]].

## Design exercise

Create a small map with three entry points and a closing safe region. Vary route length, cover and what players know.

| Test | What to observe |
|---|---|
| Threat of the Storm | Whether players have enough warning to plan |
| Route balance | Whether multiple routes remain viable under different conditions |
| Resource incentives | Whether searching or moving produces a meaningful choice |
| Counterplay | Whether players can respond when a route becomes occupied |
| Team play | Whether supporting allies creates useful contributions |

Use [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] to examine spatial threat communication and [[Game Design/Genre Dissection/The Hybridization Collision Matrix\|The Hybridization Collision Matrix]] when comparing survival, combat and building structures.

## When neither route should become routine

In the route example, the best response to an opponent taking the direct route is to detour. If they detour, you're better off going direct. Imagine neither player can see the other's choice before committing.

Let q be the probability that the other player goes direct. Your expected payoff for each route is:

- Direct: q × 1 + (1 - q) × 4 = 4 - 3q
- Detour: q × 2 + (1 - q) × 0 = 2q

These are equal when q = 0.8. If both players choose the direct route 80% of the time and the detour 20% of the time, neither can improve their expected payoff by changing only their own route probabilities in this model.

That doesn't mean you should tune your map for an 80/20 route split. These numbers came from fictional payoffs. Real players have different equipment, information and objectives, and may be able to change direction after committing.

When you test a shrinking playable area, record route choices by starting equipment, travel time, available cover and what players can see before moving. If a route is too popular, first identify which advantage makes it worth taking. Test a change to that advantage before adding an arbitrary restriction.

See [[Game Design/Theory/Nash Equilibrium\|mixed strategies]] and [[Game Design/Level and Encounter Design/Level Design Practice Exercise\|level design practice exercise]].

## Compare travel time with the time available

A closing playable area creates a deadline. Imagine a fictional map with 18 seconds before a route becomes unsafe. Reaching the same destination takes 10 seconds along an exposed path and 15 seconds through a sheltered passage. The player also needs two seconds after arrival to reach a useful position.

| Route | Travel | Setup | Time left |
|---|---:|---:|---:|
| Exposed | 10 s | 2 s | 6 s |
| Sheltered | 15 s | 2 s | 1 s |

Subtract travel and setup time from the deadline. If a delay of three seconds occurs, the exposed route still has three seconds of margin; the sheltered route is two seconds late.

This doesn't prove the exposed route is safer. It may contain an opponent, and the deadline only models one hazard. The sheltered route could still be the better choice when the player starts earlier or has information about enemy positions. Both routes must be evaluated against their own exposure and recovery options.

### Make the route choice readable

In a greybox, put a recognizable destination at the end of each route. Give the player a clear warning of the deadline without revealing every opponent. Then test three conditions: no known opposition, a visible obstacle and an uncertain report of opposition.

Record the route selected, start time, actual arrival time, position changes and available recovery actions. Don't classify every late arrival as a route balance problem. The player may have misunderstood the countdown, waited deliberately, or been prevented from moving. See [[Game Design/World Design and Environmental Systems/Traversal Networks and Shortcuts|traversal routes]] for the spatial problem and [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior|behavior observation]] for recording decisions.

## Preserve a recovery option before a route becomes irreversible

Return to the fictional shrinking-area exercise with an 18-second deadline, a 10-second exposed route and a 15-second sheltered route. Each route requires two additional seconds of preparation.

Suppose the exposed route has a junction reached after four seconds. At that junction a player can continue along the six-second remainder or switch to a nine-second connector that reaches the same destination. Assume switching itself takes no additional time.

| Choice at junction | Total travel and preparation | Remaining margin |
|---|---:|---:|
| Continue | 12 s | 6 s |
| Switch | 15 s | 3 s |
| Switch after waiting 4 s | 19 s | -1 s |

The connector is useful only while enough time remains. The latest timely switch begins seven seconds after the original departure, including the four seconds already spent reaching the junction. A warning received after that time cannot make the connector a timely recovery option under these assumptions.

This fictional layout is not a Fortnite map or a claim about actual Storm timings. It illustrates how route topology and information timing interact. An alternate path is not meaningful recovery if players learn about it only after its usable window closes.

In a greybox, vary the location of the warning without changing the route lengths. Record whether players notice the connector, when they commit, whether they can still switch, and whether the alternate route changes the outcome. Check the readability of the junction and destination separately from the warning. See [[Game Design/World Design and Environmental Systems/Traversal Networks and Shortcuts|traversal networks]] and [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model|Clarity]].

### References

Epic Games, [official *Fortnite Battle Royale* mode description](https://www.fortnite.com/@epic/battle-royale). The route model is a fictional example, not match data. Record the season, mode and available movement mechanics when collecting observations; the official mode description does not establish the route timings or utilities in the exercise.
