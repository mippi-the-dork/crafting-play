---
{"dg-publish":true,"permalink":"/game-design/theory/case-studies/call-of-duty-game-theory/","dg-note-properties":{}}
---

> **Status: Polished.** This case study uses Call of Duty: Modern Warfare III (2023) multiplayer as its main reference. Other titles, modes and patches can change the rules.

Call of Duty is a useful study of how information, positioning and reward structures affect competitive play. The question isn't whether its developers explicitly used game theory. It's whether a designer can use [[Game Design/Theory/Game Theory\|Game Theory]] to examine the strategic consequences of the game's rules. The [[Game Design/Theory/Case Studies/Upcoming Case Studies/Fortnite - Game Theory\|Fortnite case study]] examines related positioning decisions under a shrinking play area, rather than a fixed team objective.

## Game Overview: The Structural Arena

### 1. Team-Based Elimination and Slaying Modes

Team Deathmatch rewards team eliminations, and individual fights contribute to the match goal. A player's best choice is affected by teammates, opponent positions, remaining score and exposure. A teammate's actions may create an opening even when that teammate doesn't get the elimination.

### 2. Objective-Based Tactical Modes

In Modern Warfare III's [Domination](https://www.callofduty.com/guides/multiplayer-modes/call-of-duty-modern-warfare-iii-play-modes-guides-domination), teams earn periodic points for controlled flags. [Hardpoint](https://www.callofduty.com/guides/multiplayer-modes/call-of-duty-modern-warfare-iii-play-modes-guides-hardpoint) uses a rotating scoring objective. [Search and Destroy](https://www.callofduty.com/guides/multiplayer-modes/call-of-duty-modern-warfare-iii-play-guides-modes-search-destroy) uses round-based plant and defuse objectives with one life per player in a round. These rules change the value of time, location and survival.

### 3. Loadout Customization and Asymmetric Variables

Weapons, equipment and perks change range, mobility, information and available responses. A loadout isn't inherently dominant just because it has a strong result in one encounter. It needs to be tested against varied maps, opposing loadouts and team compositions.

### 4. Temporal Resource Decay and Recharge Economies (Field Upgrades)

Field Upgrades recharge according to their rules. Some provide temporary utility, including Trophy Systems that intercept certain incoming threats. Killstreaks and Scorestreaks use different qualifying actions. These are distinct resources. Don't assume identical recharge behavior across titles or that every explosive is intercepted.

### 5. Map Architecture and Spatial Dynamics

A map can be represented as a graph of spaces and routes, with different travel times and exposure. Lanes, junctions, cover and higher positions create different opportunities. Three-lane structures are common comparisons, not a requirement.

Respawn rules can change available routes and the pressure on a position. Players can influence spawn patterns through their movement, but a stock claim about exact spawn-flip behavior doesn't establish the game's algorithm.

### 6. Information Asymmetry and Fog of War Mechanics

A player rarely knows every opponent's position. Sound, sightlines, minimap rules, equipment and recon effects can reveal some of that information. Suppressors and firing indicators behave differently across franchise entries. Specify which rules are active before analyzing a stealth or information advantage. See [[Game Design/Genre Dissection/Game Genres/Shooter#Tactical Shooter\|tactical shooters]].

# Game Theory Analysis (Nash Equilibrium and Dynamic Equilibria)

## Game Theory Analysis of Call of Duty

### Nash Equilibrium in Call of Duty

A [[Game Design/Theory/Nash Equilibrium\|Nash equilibrium]] describes mutual best responses under a particular payoff model. Common tactics, frequent weapon choices or rapidly changing strategies aren't proof of equilibrium. The two strategy categories below are possible responses, not established equilibria.

#### 1. Aggressive / Rushing Strategy

Early pressure may deny the enemy a useful position and create information. But it can also expose the player or leave an objective undefended. If the opponent's response changes, so does the value of rushing.

#### 2. Defensive / Holding Strategy

Defending a position may create an advantage through cover, familiar angles and teammates. If the opponent can rotate to a different objective, use equipment or take another route, holding is not automatically optimal.

**Hypothetical model:** Two teams choose how to allocate a limited group near a Hardpoint rotation. Values represent fictional expected local scoring opportunities, not telemetry. Each row is Team A's choice, each column Team B's.

| A / B | Rotate early | Stay late |
|---|---:|---:|
| Rotate early | (2, 2) | (5, 1) |
| Stay late | (1, 5) | (3, 3) |

Rotating early is a best response against either opposing choice in this model. Both rotate early is the only pure Nash equilibrium, despite both teams getting 3 rather than 2 if they stay late. This hypothetical exposes a possible incentive problem: each team's effort to secure a new objective may leave an existing scoring opportunity underused. Change the rewards or travel times and see whether the result changes. It isn't an estimate of the real game's equilibrium.

### Zero-Sum and Non-Zero-Sum Dynamics

#### 1. Zero-Sum Aspects (Head-to-Head & Match Outcomes)

If victory is +1, defeat -1 and a draw 0 for each team, the outcome is zero-sum. Total kills, earned score, individual progression and enjoyment don't necessarily have that property.

#### 2. Non-Zero-Sum Elements (Squad Collaboration)

Two teammates can benefit from covering different routes or coordinating equipment. These complementary actions may improve both their modeled outcomes, even though they compete against another team.

### Cooperative vs. Non-Cooperative Gameplay

#### 1. Cooperative Play Among Teams

A player covering an approach can help someone else score on the objective. Communication supports coordination, but the level and interface should communicate useful opportunities even when players aren't using voice.

#### 2. Non-Cooperative / Individualist Play

A player may value personal statistics differently from team results. The formal meaning of [[Game Design/Theory/Cooperative vs. Non-Cooperative Games\|non-cooperative]] concerns whether binding agreements are modeled, not whether a player behaves selfishly.

# Repeated Game Strategies, Risk/Reward, and Decision Trees

### Repeated Game Strategies

#### 1. Learning and Adaptation

Repeated engagements reveal opponent tendencies and allow players to learn routes, equipment use and counters. A short sequence of fights within one match is not necessarily a repeated game with identical stage rules.

#### 2. Reputation and Lobby Dynamics

Players who repeatedly encounter the same group can form expectations about coordination and reliability. Matchmaking, party formation and changing opponents limit what reputation information carries between matches. See [[Game Design/Theory/Repeated Games and Strategies\|Repeated Games and Strategies]].

### Risk and Reward in Call of Duty

#### 1. Risks and Rewards for Aggressive Play

Fast entry can create a timing advantage. The cost may be exposure, an isolated teammate or loss of a useful streak. Don't tune aggressive play solely by elimination count. Include time, positioning and the objective state.

#### 2. Risks and Rewards for Objective Play

Standing inside a scoring zone may be necessary, but other teammates can support it from nearby positions. A player who protects an approach is doing objective-related work even without spending time on the point.

### Decision Trees and Strategic Planning

#### 1. Engagement Decisions

When an enemy is identified, consider range, cover, available allies and the cost of waiting. Attack, reposition or disengage are meaningful options only when the rules and map give them different consequences.

#### 2. Killstreak and Field Upgrade Deployment

Decide whether deploying an available resource changes the current encounter or a later objective. A resource's cooldown, opportunity cost and possible counters all matter. Compare the official Modern Warfare III loadout and Hardpoint guides for examples.

#### 3. Objective vs. Slaying Trade-offs

A player may take a fight to protect an objective, or pursue an elimination that contributes little to the team goal. Scorestreaks can reward objective actions as well as eliminations, depending on the mode and settings. If the reward interface emphasizes one activity while the team needs another, inspect that incentive mismatch.

# Ensuring Fair Play, Player Psychology, and Interactive Design

### Ensuring Fair Play and Competitiveness

Balance changes require mode-specific evidence. Measure performance by map, loadout, input, skill and party composition instead of interpreting all statistics as weapon balance. Engineering should own network implementation and anti-cheat, while design defines expected outcomes, fairness and abuse cases. See [[Game Design/Analysis/Cheating & How Game Design Can Help Prevent It\|Cheating & How Game Design Can Help Prevent It]].

### Influence of Player Behavior and Psychology

A player may take more risks after falling behind or avoid a risky fight near a streak reward. These are hypotheses about behavior, not a measured universal psychological law. Observe when players change decisions and ask what they believed was at stake.

### Emotional Cascades and Meta-Stability (The Macro-Loop)

Success can generate resources or position that make later success easier. Losses can change confidence, morale or willingness to cooperate. Distinguish a mechanical feedback loop from a hypothesis about emotion. A feedback loop does not establish an equilibrium. See [[Game Design/Frameworks & Models/Emotioneering Model/Emotioneering Model\|Emotioneering Model]] and [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Pacing - Crafting Dynamic Player Experiences\|emotional pacing]].

### Player Engagement Through Interactive Design

Give combatants ways to understand why a position matters and what they can do next. Spawn, camera, threat cues, objective indicators and equipment feedback combine into a readable play experience. See [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|Mastering Clear Action Feedback]].

### Feedback Mechanisms and Learning

Match summaries and observable local feedback should help players distinguish positioning errors from misunderstood rules. A kill/death ratio tells only part of the story in objective modes.

### Systemic Synthesis & Design Takeaways

#### The Core Design Pillars of Tactical Shooters

| Design lever | Test |
|---|---|
| Space | Can either team create a useful alternate approach? |
| Time | Does a resource or objective timing window produce a meaningful decision? |
| Information | Do players understand which cues reveal enemies or objectives? |
| Incentives | Does rewarding personal performance undermine team goals? |
| Recovery | Can the losing side create a valuable opportunity without relying entirely on randomness? |

Greybox a small map with two approaches, one objective and a limited utility resource. Test a rush and a hold against each other, then alter travel time or resource availability. Record objective contribution separately from eliminations. Reference [[Game Design/Genre Dissection/Game Genres/Shooter\|Shooter]], [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] and [[Game Design/Genre Dissection/The Hybridization Collision Matrix\|The Hybridization Collision Matrix]] when comparing competing incentives.

## When personal scoring works against the objective

Imagine you're tuning a fictional team shooter and a player can either hold an objective or leave it to chase eliminations. In this snapshot, holding the objective generates 10 personal points and raises the team's chance of winning from 40% to 60%. Chasing eliminations earns 30 personal points on average.

Now add a personal reward of W points for a team win. Assuming the player values points linearly, the expected personal reward is:

- Hold: 10 + 0.6W
- Chase: 30 + 0.4W

Those rewards are equal when W = 100. Below that value, chasing is the better personal scoring choice in this example. Above it, holding is better.

This isn't a recommendation to pay everyone for standing in a capture zone. Someone may need to leave the objective to intercept an opponent, and a player collecting points in safety may contribute very little. The win probabilities here are assumptions about a specific situation, not measured Call of Duty behavior.

Try separating the events you reward from the events you measure. Record objective time, successful rotations, support actions and match outcomes. Examine the footage to see whether the player was doing useful work or simply following the scoring rules. See [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives\|reward design]], [[Game Design/Multiplayer Design/Multiplayer Design Practice Exercise\|multiplayer design practice exercise]] and [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|controlled iteration]].

## Measure local advantage against the objective

In a fictional team objective prototype, one player can defend the capture area or pursue an enemy. Eliminating an enemy might be valuable, but a successful pursuit can still leave the objective exposed.

| Action | Local outcome | Team outcome to check |
|---|---|---|
| Stay near the point | Fewer opportunities to pursue | Objective remains protected |
| Pursue opponent | Possible elimination | Another player may need to defend |
| Rotate to cover | Less immediate combat | Teammate gains a safer route |

Record the objective state before the decision and after the engagement. Counting eliminations without recording what the team needed at that moment may reward the wrong behavior in the design review. See [[Game Design/Multiplayer Design/Shared Objectives and Resources\|shared objectives and resources]].

## Work backward from the objective rotation

Activision's Hardpoint guide recommends learning the rotation order rather than relying solely on the ten-second advance notice described in that guide. The following fictional greybox example demonstrates why that knowledge can matter. It isn't an estimate of travel times or scoring rates in a real Call of Duty map.

Assume the current point expires in 12 seconds. A teammate needs eight seconds to travel to the next location and three seconds to get into a useful defensive position.

$$t_{	ext{latest departure}}=12-8-3=1\ 	ext{s}$$

| Leave after | Position ready after | Relative to rotation |
|---:|---:|---|
| 0 s | 11 s | 1 s early |
| 1 s | 12 s | On time |
| 4 s | 15 s | 3 s late |

The player who leaves immediately might surrender useful time on the old point; the one who stays might arrive too late to establish a defense. A teammate holding the old point can change that decision. These are readiness times, not predicted control seconds or guaranteed score.

> [!TIP] Test both ends of a rotation
> Record the control state at the old and new objectives, the time each role reaches its useful position and the cost of leaving. A faster rotation isn't automatically a better team decision.

Greybox two routes with different exposure and travel times. Run the same objective configuration twice, changing only the travel time of one route. Ask whether the team can still split its attention between finishing the old objective and preparing the new one.

## Compare readiness probability rather than average travel time

Extend the earlier fictional objective rotation. The next point activates in 12 seconds, and positioning takes three seconds after arrival. Two routes offer different travel-time distributions.

| Route | Possible travel times | Probability of each time |
|---|---|---|
| Direct | 6 or 12 seconds | 50% each |
| Covered | 9 seconds | 100% |

Both routes average nine seconds of travel, so both average twelve seconds including preparation. If the player leaves immediately, however, the direct route produces readiness at either nine or fifteen seconds. The covered route produces readiness at exactly twelve seconds.

| Leave after | Direct: ready by activation | Covered: ready by activation |
|---:|---:|---:|
| 0 seconds | 50% | 100% |
| 2 seconds | 50% | 0% |
| 4 seconds | 0% | 0% |

The covered route has greater modeled reliability when the player leaves immediately. Two seconds later it no longer meets the deadline, while the direct route retains a chance of arriving in time. The same average travel time can therefore support different choices depending on the remaining time.

This does not establish that a route is safer, produces more score or is the best choice overall. The probabilities are fictional and fixed for this exercise. Opponent decisions, teammate coverage, available recovery options and the value of the old objective can alter the result.

In a greybox, hold objective timing constant while varying travel-time uncertainty. Record departure, arrival, readiness and actual scoring separately. A player arriving on time but unable to influence the objective has a different problem from a player who misread the deadline. Compare how clearly the game communicates route commitments and remaining time. See [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions|outcome distributions]] and [[Game Design/World Design and Environmental Systems/Traversal Networks and Shortcuts|traversal networks]].

### References

Activision, official Modern Warfare III (2023) guides: [Multiplayer: How to Play](https://www.callofduty.com/guides/training/call-of-duty-modern-warfare-III-training-multiplayer-how-to-play), [Hardpoint](https://www.callofduty.com/guides/multiplayer-modes/call-of-duty-modern-warfare-iii-play-modes-guides-hardpoint), [Domination](https://www.callofduty.com/guides/multiplayer-modes/call-of-duty-modern-warfare-iii-play-modes-guides-domination), [Search & Destroy](https://www.callofduty.com/guides/multiplayer-modes/call-of-duty-modern-warfare-iii-play-guides-modes-search-destroy), [Weapons and Loadouts](https://www.callofduty.com/guides/multiplayer-pre-game/call-of-duty-modern-warfare-III-campaign-play-guides-weapons-loadouts), and [In-Game Terms](https://www.callofduty.com/guides/getting-started/call-of-duty-modern-warfare-iii-play-guides-getting-started-in-game-terms). The [official MWIII guide index](https://www.callofduty.com/guides/modernwarfare3) groups documentation by mode, map and equipment. The mode guides and glossary support the described objective structures, not the illustrative probabilities, scoring utilities or internal algorithms.
