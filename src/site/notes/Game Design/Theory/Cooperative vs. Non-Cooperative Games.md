---
{"dg-publish":true,"permalink":"/game-design/theory/cooperative-vs-non-cooperative-games/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This page explains cooperative and non-cooperative game theory, then applies the distinction to cooperative and competitive gameplay.

Two players are trying to survive a raid. One can spend their last medkit saving the other. They share an objective, but the resource belongs to one player. Should they help? For practical ways to support teammates, see [[Game Design/Multiplayer Design/Cooperative Game Mechanics\|cooperative mechanics]]. That chapter uses cooperation in the everyday gameplay sense.

A designer would call this a co-op game. A game theorist could model it as a non-cooperative game: each player makes their own decision, and the consequences depend on what the other does. The words mean different things in these contexts.

Learn to separate three questions:

| Question | Formal distinction | Design use |
|---|---|---|
| What can players commit to together? | Cooperative or non-cooperative model | Agreements, enforcement and coalition rewards |
| How are outcomes valued? | [[Game Design/Theory/Zero-Sum and Non-Zero-Sum Games\|Zero-Sum and Non-Zero-Sum Games]] | Conflicting, shared or mixed incentives |
| How do people play together? | Co-op, competitive or hybrid gameplay | Roles, communication, encounters and relationships |

A cooperative game-theory model focuses on what groups of players can achieve together and how that value might be allocated. A non-cooperative model specifies individual strategies, their interactions and the resulting payoffs. It can model cooperation, even binding agreements if their enforcement is explicitly included in the rules. The distinction is about the model, not whether players are friendly or playing on a team.

The rest of this page distinguishes the formal ideas and the practical design of shared-goal and competitive experiences.

## Definitions and Key Concepts

Start by identifying the decision-makers, what they can do alone or together, and what outcomes they value. For a small model with a shared objective, the individual player may be a decision-maker. For a match-level analysis, a team may be treated as one decision-maker. Say which choice you've made.

### Cooperative Games

In a formal cooperative model, a coalition is a subset of the players who can act together. A common model with transferable utility assigns a value v(S) to each coalition S. That value can be divided among its members. Not every cooperative model assumes that utility can be transferred.

#### Characteristics

Imagine three expedition characters, A, B and C. Alone, each can earn 2 units of an invented reward. Two together can earn 7, and all three can earn 12. The value is available for allocation, rather than a prediction of enjoyment.

| Coalition | Value |
|---|---:|
| Nobody | 0 |
| A, B or C alone | 2 |
| Any pair | 7 |
| All three | 12 |

An allocation of (4, 4, 4) gives each player more than working alone, and any pair receives 8, more than it could earn by leaving. The total is 12. Under these assumptions, no coalition can improve the payoff of all its members by separating. This is an example of an allocation in the core, the set of feasible full-coalition allocations no coalition can block. In this transferable-utility model, a coalition blocks an allocation if it can divide its own value so that every member receives strictly more. An allocation of (8, 2, 2) is unstable by this test because B and C could earn 7 together instead of 4.

This does not tell us what a real party will agree on. It helps inspect the incentives. Other solution concepts, including the Shapley value (which averages marginal contributions over orders of joining), answer different questions. Real games often include rewards that cannot be divided, such as a unique item, status or story choice.

In co-op gameplay, shared objectives and interdependent actions are common. The following design variables are separate from the formal definition.

| Design variable | What to inspect |
|---|---|
| Shared objectives | Do players understand the same success condition? |
| Teamwork and communication | Can players exchange the information needed to act? |
| Joint strategy | Can the team agree on a plan and revise it? |
| Roles and abilities | Does each person have useful decisions? |
| Collective rewards | Can someone gain by ignoring the group? |
| Conflict resolution | Who makes a decision if the team disagrees? |
| Scalability and flexibility | What changes when a player leaves or joins? |
| Shared resources | Who spends limited supplies and who benefits? |
| Problem solving | Is information distributed in useful ways? |
| Support mechanics | Can players meaningfully help one another? |
| Group dynamics | Is one player making all the decisions? |
| Accessibility | Can everyone participate in a meaningful role? |

#### Examples of Cooperative Games

These games are examples of shared-goal gameplay. Their rules can also be analyzed using a non-cooperative model, if individual decisions are the focus. The publisher descriptions for Pandemic and Overcooked establish their cooperative format. The [Keep Talking and Nobody Explodes official press kit](https://keeptalkinggame.com/presskit/sheet.php) documents the distinct Defuser and Expert roles and the separate manual. The design lessons in the table are interpretations, not measured effects of those mechanics.

| Game | Shared task | Design lesson |
|---|---|---|
| [Pandemic](https://www.zmangames.com/game/pandemic/) | Players use distinct roles to contain disease outbreaks and discover cures. | Limited actions and a shared state make prioritization a group problem. |
| [Overcooked](https://www.team17.com/games/overcooked) | Prepare and serve meals under time pressure. | Chopping, cooking and delivering can become bottlenecks for one another. |
| [Forbidden Island](https://gamewright.com/product/Forbidden-island) | Retrieve four treasures and escape before the island floods. | A changing shared environment makes timing and resource use meaningful. |
| [Gloomhaven](https://cephalofair.com/pages/the-world-of-gloomhaven) | Tactical scenarios within a cooperative campaign, with distinct character abilities and personal quests. | Shared success can coexist with individual incentives, such as fulfilling a character’s retirement condition. |
| [Keep Talking and Nobody Explodes](https://keeptalkinggame.com/how-to-play-remotely/) | The defuser sees a bomb while experts use a separate manual. | The separation of information makes communication part of the challenge. |
| [Spirit Island](https://shop.greaterthangames.com/products/spirit-island) | Spirits with different powers oppose invaders and protect the island. | Complementary abilities create decisions about where and when to combine effects. |

Watch out for a common co-op pitfall: a skilled player can turn every other participant into a pair of hands. Give people decisions, not just tasks.

### Non-Cooperative Games

A non-cooperative game specifies players, available strategies and the payoffs from their combined choices. It assumes that strategies are chosen by individuals, rather than directly selecting an allocation for a coalition. People can still coordinate, communicate, trade and support each other.

Here is an invented one-round example. Two players decide whether to guard an objective or pursue personal loot.

| Player A vs. Player B | B guards | B loots |
|---|---|---|
| A guards | (3, 3) | (0, 5) |
| A loots | (5, 0) | (1, 1) |

For both players, looting is better regardless of the other's choice. Both looting is a [[Game Design/Theory/Nash Equilibrium\|Nash Equilibrium]], even though both guarding would give each more. This is a prisoner's dilemma. It is non-cooperative as modeled, non-zero-sum in payoffs, and occurs inside a co-op gameplay setting. The designer could change the reward for guarding, enforce a shared goal, or change the information and future consequences instead of just telling players to cooperate.

#### Characteristics

Competitive gameplay commonly asks players to pursue their own success. A non-cooperative model does not require opposition or a winner and loser. Compare these concerns when building direct competition.

| Design variable | What to test |
|---|---|
| Individual objectives | Is the objective actually opposed to others' objectives? |
| Independent decisions | Who chooses and what do they know at that point? |
| Competitive strategy | Does positioning, prediction or counterplay matter? |
| Individual reward | Does the score encourage the action intended? |
| Payoff structure | Is the measured payoff really zero-sum? |
| Adaptability | Can players respond to another player's approach? |
| Risk and reward | Are the costs and possible outcomes understandable? |
| Elimination | What does an excluded player do until the next match? |
| Direct or indirect interaction | Can players affect one another through shared state? |
| Bluffing and feints | Does uncertainty serve the game without encouraging personal abuse? |
| Emergent play | Which unexpected strategies arise from interacting rules? |
| Mastery | Which skills matter, and how can players learn them? |

#### Examples of Non-Cooperative Games

| Game | What the model might capture | Caveat |
|---|---|---|
| [Chess](https://handbook.fide.com/chapter/E012023) | Two opposing players choose moves with a win/draw/loss payoff. | It is zero-sum under the usual normalized outcome payoffs, not necessarily under every measure of enjoyment or skill. |
| Fortnite | Battle royale positioning, looting and combat against other parties. | Squad modes contain cooperation within teams. Win rewards and individual progression need not have the same payoff structure. |
| [Monopoly](https://instructions.hasbro.com/en-in/instruction/monopoly-game) | Players compete for property and trade. | The official rules give players money from the bank when passing GO and return money to the bank through taxes. Player-held cash is not conserved. |
| StarCraft | Resource allocation, scouting and unit choices against an opponent. | Asymmetric factions can still be balanced. |
| The Elder Scrolls V: Skyrim | A single player explores, fights and chooses quests. | Playing alone is not the formal definition of a non-cooperative game. An AI opponent can be modeled as a strategic player only if it has meaningful modeled choices and objectives. |
| Street Fighter | Two players choose attacks, defenses and responses to openings. | The win/loss payoff does not describe the value of every interaction. |

## Design Principles

The following sections use the industry meanings of cooperative and competitive design. Use the formal distinctions above when constructing a mathematical model.

### Cooperative Game Design

Make cooperation useful and understandable. A common failure is a shared mission with individual scoring that makes helping a teammate a bad choice.

#### Encouraging Teamwork

Begin with an objective that gives each person a useful contribution. Then test whether players naturally coordinate, rather than relying on instructions to tell them to work together.

##### Collaborative Tasks and Challenges

A task can involve parallel work, a sequence of handoffs, or simultaneous actions. For instance, a player raises a bridge while another carries a heavy object across it. If holding the switch makes the first player wait for an entire encounter, design another decision or a shorter handoff.

- **Complexity and interdependence:** Give each person an understandable part of the problem.
- **Sequential and concurrent tasks:** Test timing and what happens when one action fails.
- **Environmental challenges:** Make shared manipulation, navigation or divided information part of the problem where appropriate.

##### Interdependent Roles

Complementary roles work when different abilities create options together. A healer may protect a scout who reveals a route, but don't make either role useful only when another player is available unless the game can reliably supply that partner.

A heist might give players choices between hacking, scouting and diversion. Let them solve more than one problem, and consider flexible tools or role switching when a specialist is absent. A role-specific story can explain why the character belongs in the team without forcing a single solution.

#### Communication Channels

Give people the means to exchange useful information at the right time. More chat features don't automatically mean better communication.

##### Effective In-Game Communication Tools

Text and voice can serve different situations. Contextual pings can identify a threat or point of interest when speaking isn't practical. Test unclear targets, incorrect pings and whether essential information is accessible without relying on color or sound alone. Non-verbal local gestures may work where a full chat interface is unnecessary. Provide mute, block and report tools for public communication.

##### Encouraging Strategy Discussions

Consult the level layout and pacing. A safe room can give players time to regroup. A route choice can establish a decision junction. A shared map or planning board can show a proposed path, and a scout can relay threats that other roles cannot see.

You don't always need a discussion system. A visible marker and a short window for agreement may be enough. Test what happens if players disagree, move ahead or do not speak the same language.

#### Balancing Difficulty

Scale the problem, not just the health of enemies. Adding a fourth player may improve coverage, damage output and recovery in different proportions.

##### Scalable Challenges

Automatic difficulty adjustment is one option, not a requirement. Design modular tasks and encounters that accommodate the supported group sizes. A puzzle might need fewer active switches with two players, while a combat encounter might change enemy positions rather than hit points. Manual difficulty options can be useful, especially in private co-op. Test joining, leaving, reconnecting and mixed skill levels.

##### Rewarding Teamwork

Reward the behavior you want. If the best rewards go to whoever lands the final hit, players may compete over kills in a shared encounter.

| Reward | Possible failure | Alternative to test |
|---|---|---|
| Team achievement | Free-riding or forced participation | Shared success with meaningful individual roles |
| Shared unlock | Players who miss a session fall behind | Join-in-progress or personal catch-up |
| Individual contribution | Players farm a measured action instead of helping | Recognition for relevant support and objective progress |
| Assist bonus | Repeated low-value actions earn points | Cap or validate context-sensitive credit |

For a more detailed model of progression feedback, see [[Game Design/Frameworks & Models/DORK Model/Progression Transparency\|Progression Transparency]].

### Non-Cooperative Game Design

Competitive design involves meaningful opposition and opportunities to respond. The goal isn't necessarily identical starting situations or an equal chance to win for every player regardless of skill.

#### Competitive Balance

Test competitive balance at the level of individual matchups, starting conditions, maps, team compositions and skill ranges. A global 50% win rate can hide an extreme matchup.

##### Equal Starting Conditions

Equal resources and mirrored starting positions can simplify analysis. Asymmetric roles, maps or factions can also be fair if differences produce workable trade-offs or matched opportunities across rounds. Define the fairness criterion. For example, a map may deliberately favor one side, while a match switches sides to compensate.

##### Skill-Based Advancement

Ranking and progression should measure what the competition is intended to reward. A rank based on wins doesn't measure every individual skill. Test whether new unlocks confer unintended competitive advantages. Replays and practice tools can help players improve.

Luck is not automatically a design flaw. A random card draw can reward risk management. The question is whether players have enough useful decisions around uncertainty, not whether randomness exists.

#### Individual Strategy Development

Give players ways to approach a problem, then check whether an option has become unconditionally better than the alternatives. A strategy is a plan for how to act in the relevant situations, not just a button press.

##### Diverse Strategic Options

Distinct characters, equipment and builds can support different approaches. Make the costs and opportunities matter. More options won't add depth if one choice wins in every situation. A customization system may support expression without needing to be part of the competitive balance. See [[Game Design/Theory/Nash Equilibrium\|Nash Equilibrium]] for the formal difference between best responses, equilibrium and dominance.

##### Dynamic Game Environments

Destructible terrain, changing objectives, factions, environmental events and interactive traps can change which strategy is useful. Players need enough information to adapt rather than simply being surprised by arbitrary changes. Separate the consequences of player decisions from random events and scripted updates when analyzing a match.

#### Reward Systems

Reward structures are part of the strategy space. Players may optimize reward systems rather than the intended match objective. Model the actual rewards alongside the win condition.

##### Incentivizing Individual Performance

Scoring, leaderboards, titles and achievements can recognize performance, but test whether the measurement has become a substitute goal. A score for healing can encourage meaningless healing, and rank rewards can encourage abandoning matches that appear lost. Unlocks may offer new content, cosmetics or abilities. Check whether they distort the competition.

##### Variable Reward Structures

Different strategies can justify different rewards if their costs and contributions are understood. Random loot, surprise rewards and optional challenges may add variety, but communicate relevant odds where applicable and avoid pressure to purchase or play excessively. Test rewards for exploration, diplomacy and risky experiments without making every style equally profitable in every context.

## Impact on Gameplay and Player Experience

A formal model predicts incentives under assumptions. It cannot tell you how the interaction feels to a person in the moment.

### Cooperative Games

Shared success can create attachment, relief and pride. It can also produce frustration when a teammate doesn't act as expected. Observe how groups plan, handle failure, include less experienced players and recover from mistakes. Check that helping another player doesn't require surrendering all personal agency. [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS Model]] and [[Game Design/Frameworks & Models/Emotioneering Model/Emotioneering Model\|Emotioneering Model]] offer other perspectives on player experience.

### Non-Cooperative Games

Direct competition can reward skill development, strategic flexibility, anticipation and mastery. It can also expose players to uneven matches, anxiety or abuse. Winning doesn't prove a player enjoyed the match. Losing doesn't prove the game is unfair. Gather evidence about what choices players value and what prevented them from acting.

## Best Practices and Considerations

Use these checks to move from broad design intent to a specific prototype or live balancing decision.

### Designing Cooperative Games

Identify why a group needs one another and why each person wants to contribute.

#### Clear Shared Objectives

Establish a readable shared goal and the shorter tasks that support it. Increase complexity as players gain competence. Consider changing objectives when the world or team actions make that change meaningful. Give clear feedback about progress, blockers and the next useful action. Don't rely on a quest marker to explain a complex team decision.

#### Diverse Roles and Abilities

Test role importance, role progression, flexibility and opportunities to try another role. Narrative can give a character a reason to contribute, but the actual rules must provide that contribution. Look for a role that has too much responsibility for failure or too little interesting work. Support replacement or recovery when a team member is absent.

### Designing Non-Cooperative Games

Define the kind of competition the game is aiming for before choosing the balancing rules.

#### Fair Play Mechanics

Use match data, direct observation and feedback to examine balance. Communicate relevant rules and changes. Catch-up mechanics may suit a party racer but undermine a competitive time trial. AI adjustments can support practice, but should not silently change competitive outcomes. Matchmaking, abuse prevention and network integrity require collaboration with engineering, production and moderation.

#### Varied Competitive Challenges

Provide varied objectives, appropriate skill ranges and environmental challenges where they fit. Practice modes, adjustable difficulty and custom match rules may support different players. Player-authored scenarios add possibilities but introduce moderation and testing costs. Don't expand modes simply to reach every possible audience.

## Applying the Distinction

Choose the review questions that fit the feature you are building.

### Co-op Gameplay: Shared Goals and Coordination

For a team-based feature, identify who can help whom, what it costs and who benefits. Test shared and individual rewards separately. Ask whether a group can handle disagreement and failure without isolating a player.

### Competitive Gameplay: Individual Skill and Competition

For a competitive feature, identify the relevant payoff, information, starting conditions and opponent responses. Check for dominant approaches, exploit incentives and whether meaningful counterplay remains available.

### Crafting Engaging Experiences

Prototype the same raid objective with two reward rules: personal loot only, and objective credit for both players plus an individual contribution signal. Keep the encounter otherwise unchanged. Observe help, abandonment and resource use, then ask what each person was trying to achieve. Compare the result with the payoff model before tuning.

Make sure the experiment serves the wider experience. [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK Model]] can help connect intended behavior to integration, reliability and timing. [[Game Design/Theory/Repeated Games and Strategies\|Repeated Games and Strategies]] examines how a future encounter can change today's incentives.

## What happens when smaller groups become more productive?

Return to the earlier coalition example. A single player can produce 2 units of value, a pair can produce 7, and all three can produce 12. Assume those units can be transferred between members and that agreements are binding.

Now imagine you're tuning a party-size bonus and you increase what any pair can earn without changing the full group's reward.

| Value produced by any pair | Full group value | Can the equal split of (4, 4, 4) satisfy every pair? |
|---:|---:|---|
| 7 | 12 | Yes |
| 8 | 12 | Yes, each pair receives exactly 8 |
| 9 | 12 | No |

At a pair value of 9, can another split of 12 solve the problem? No. Any stable allocation must give at least 9 to A and B combined, at least 9 to A and C, and at least 9 to B and C. Adding the three requirements counts every player's allocation twice. Twice the full reward is 24, but the requirements add up to 27. The core is empty.

If each pair can earn 9, the full group needs to produce at least 13.5 units to make an equal split satisfy all three pair constraints. That's a property of this symmetric, transferable reward model, not a rule for party-size scaling in every game.

You don't have to solve retention solely with a larger reward. Smaller groups may lose access to certain content, take longer to find replacements or have fewer useful abilities. Those differences change the model. Decide which of them you actually want players to care about, then test whether groups of different sizes remain worth forming.

See [[Game Design/Multiplayer Design/Shared Objectives and Resources\|shared objectives and resources]] and [[Game Design/Social and Community Systems Design/Social Design Practice Exercise\|social design practice exercise]].

## Compare the reward for leaving a coalition

Using the three-person example above, the following chart shows the total reward available to a coalition of each size, not each member's share.

```mermaid
xychart-beta
    x-axis "Members" [1, 2, 3]
    y-axis "Total reward" 0 --> 12
    bar [2, 7, 12]
```

For an allocation $(x_A,x_B,x_C)$, the grand coalition distributes 12 units. A two-member coalition can earn 7 by leaving, so each pair must receive at least 7 in the proposed allocation if we want to rule out a profitable departure in this model.

| Allocation | Smallest pair share | Can a pair improve by leaving? |
|---|---:|---|
| (4, 4, 4) | 8 | No |
| (5, 4, 3) | 7 | No |
| (6, 3, 3) | 6 | Yes |

> [!TIP] Test the least rewarded pair
> Examine which players have the weakest reason to remain in the group. A high total reward for the whole team doesn't establish that every member has a reason to stay.

This check assumes members can redistribute their reward freely. If the game gives each role a nontransferable reward, or leaves players unable to communicate and commit, the coalition model needs different assumptions.

## Allocate a reward when each role contributes differently

The earlier model assumes interchangeable players. In a game with specialized roles, different combinations may produce different amounts. Suppose a salvage crew consists of a cutter (A), a hauler (B) and a surveyor (C). All rewards are transferable credits. The crew can agree to a division before working.

| Crew | Value produced |
|---|---:|
| A | 2 |
| B | 1 |
| C | 1 |
| A + B | 7 |
| A + C | 5 |
| B + C | 3 |
| A + B + C | 10 |

The empty crew produces nothing. How much should each member receive? A person's value in isolation doesn't account for what they enable others to do. Nor does counting the last action on a job tell us how much the other roles contributed.

### Calculate the Shapley value

The Shapley value allocates the full coalition's value by averaging each member's marginal contribution over every possible order in which members can join. The join orders are a mathematical device, not a claim about the order of actions during play.

For example, if B and C are already working together, adding A increases their output from 3 to 10. A's contribution to that coalition is 7.

| Join order | A adds | B adds | C adds |
|---|---:|---:|---:|
| A, B, C | 2 | 5 | 3 |
| A, C, B | 2 | 5 | 3 |
| B, A, C | 6 | 1 | 3 |
| B, C, A | 7 | 1 | 2 |
| C, A, B | 4 | 5 | 1 |
| C, B, A | 7 | 2 | 1 |

Average each column:

$$
(x_A,x_B,x_C)=\left(\frac{28}{6},\frac{19}{6},\frac{13}{6}\right)
$$

That gives approximately 4.67, 3.17 and 2.17 credits. The exact fractions sum to 10. The rounded figures sum to 10.01, so a game paying out whole credits or hundredths needs a rounding rule.

If the smallest unit is one hundredth of a credit, first round down to 4.66, 3.16 and 2.16. That leaves two hundredths undistributed. All three exact shares have the same fractional remainder, so use a declared tie-breaking order. Giving the two hundredths to A and B yields (4.67, 3.17, 2.16), which sums to 10. Check that the implemented division still meets the coalition constraints. If jobs repeat, consider rotating the tie-breaking order so that the same role doesn't always lose the fraction.

### Check whether the allocation is stable

A contribution-based allocation and an allocation in the core aren't necessarily the same thing. Compare each coalition's proposed share with what it could produce independently.

| Coalition | Allocated share (approx.) | Independent value |
|---|---:|---:|
| A + B | 7.83 | 7 |
| A + C | 6.83 | 5 |
| B + C | 5.33 | 3 |

Each individual also receives at least their solo value. In this particular model the Shapley allocation is in the core. Don't infer that this holds for every coalition game.

> [!EXAMPLE]- Try increasing the surveyor's solo value
> Change C's solo production to 3 and leave the other entries unchanged. Recalculate the marginal contributions. Compare each member's new allocation with their solo value, then check every pair again. The new allocation is 4.33, 2.83 and 2.83 (rounded). C can earn 3 alone, so the Shapley allocation is no longer in the core.

A live game rarely has reliable measurements of every possible party combination. Start with the small parties players can actually form. Measure useful output, completion time and resource cost rather than damage alone. If a player's benefit can't be transferred between roles, don't pretend the table represents a transferable currency.

## An agreement is only useful if the players can carry it out

A crew agrees that the person who finds salvage will distribute it when they reach camp. What prevents that person from leaving with the entire reward?

Compare three implementations:

| Rule | What each player can rely on |
|---|---|
| Personal promise | The finder can still change their mind. |
| Shared escrow | The system holds the salvage until the agreed distribution. |
| Immediate role payout | Each member receives a share when the job completes. |

The first is a strategic interaction with an unenforced promise. The latter two change the feasible actions and payoffs. They can make an agreement binding. A non-cooperative game model can also represent the enforcement mechanism explicitly. The game being played in a team doesn't determine which formal model is appropriate.

Test departures, disconnections and disagreements over eligibility. The design team specifies who has a claim on the reward, when that claim becomes final and what constitutes cancellation. Engineering determines how to preserve those guarantees.

See [[Game Design/Multiplayer Design/Shared Objectives and Resources#Settle a shared reward after someone leaves|settlement of shared rewards]].

## Further Reading

- Nash, John F. (1951). [*Non-Cooperative Games*](https://www.jstor.org/stable/1969529). Annals of Mathematics, 54(2), 286-295.
- Osborne, Martin J., and Ariel Rubinstein (1994). [*A Course in Game Theory*](https://mitpress.mit.edu/9780262650403/a-course-in-game-theory/). MIT Press. See chapters 13 and 14 for the core and Shapley value. The [authors' book site](https://www.economics.utoronto.ca/osborne/cgt/) provides authorized electronic access and a [table of contents](https://www.economics.utoronto.ca/osborne/cgt/TOC.html). Sections 13.1–13.3 cover transferable payoff and core feasibility; chapter 14's Shapley value discussion begins on page 289.
- Shapley, Lloyd S. (1953). [*A Value for n-Person Games*](https://doi.org/10.1515/9781400881970-018). In *Contributions to the Theory of Games II*, 307-318. Princeton University Press. A [Cambridge University Press reprint record](https://www.cambridge.org/core/books/abs/shapley-value/value-for-nperson-games/1AA9D343DE7A87A97F69E999D329B57A) provides the introduction and identifies the transferable-utility assumptions; the reprint appeared in 1988. The salvage allocations here are original examples.
- Games in the examples are Crafting Play's illustrative design readings, not claims about the developers' use of formal game theory. Exact rules vary by edition and mode.

## Separate contribution-based allocation from coalition stability

Return to the modified salvage example where the surveyor's solo value increases from 1 to 3. The revised Shapley allocation is (26/6, 17/6, 17/6). Its components sum to 10, but the surveyor receives less than the 3 they could earn alone.

That doesn't mean no stable distribution exists. Consider (4, 3, 3).

| Coalition | Allocation | Independent value | Can improve by leaving? |
|---|---:|---:|---|
| A | 4 | 2 | No |
| B | 3 | 1 | No |
| C | 3 | 3 | No |
| A + B | 7 | 7 | No |
| A + C | 7 | 5 | No |
| B + C | 6 | 3 | No |

The allocation distributes all 10 credits and satisfies every coalition constraint. The core is nonempty even though the revised Shapley allocation falls outside it.

This is a useful distinction for game designers. A system that distributes rewards according to modeled contribution and a system that ensures participants have an incentive to remain together are solving different problems. Neither automatically determines what players perceive as fair.

Use the model to compare candidate reward policies before implementing one. In a prototype, record the roles players actually choose, whether groups form, why members leave, and what those members believe their alternatives are. If rewards cannot be transferred or if leaving carries a separate cost, include that in the model rather than silently applying these credit allocations. See [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives|reward design]] and [[Game Design/Multiplayer Design/Team Composition and Player Roles|team roles]].
