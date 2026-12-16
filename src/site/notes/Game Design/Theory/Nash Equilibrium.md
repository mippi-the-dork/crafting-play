---
{"dg-publish":true,"permalink":"/game-design/theory/nash-equilibrium/","dg-note-properties":{}}
---

> **Status: Polished.** This page covers the basic concept, worked examples and applications in game design.

## **Understanding Nash Equilibrium**

Imagine you're balancing a two-player game. Both players have settled on a strategy. You offer either player a chance to change their approach while the other player sticks to theirs. Neither can improve their result. Try the small payoff example in [[Game Design/Multiplayer Design/Competitive Game Mechanics\|competitive mechanics]] to compare equilibrium with other design goals.

That's a Nash equilibrium.

It doesn't mean the game is balanced, that both players are happy or that they've found the best outcome together. It means that nobody has a better strategy given what everyone else is doing.

This distinction is one of the reasons [[Game Design/Theory/Game Theory\|game theory]] can be useful to a designer. It helps you examine the incentives your rules create, even when those incentives lead to behavior you didn't intend.

John Nash introduced the concept in his 1950 paper, [*Equilibrium Points in N-Person Games*](https://doi.org/10.1073/pnas.36.1.48), and developed it further in [*Non-Cooperative Games*](https://www.jstor.org/stable/1969529) (1951).

## The Concept of Nash Equilibrium

### **Definition and Key Characteristics**

A Nash equilibrium is a strategy profile (one strategy for each player) in which each player's strategy is a best response to the strategies chosen by everyone else.

A few terms matter here.

| Term | Meaning in the model |
|---|---|
| Player | An agent making decisions. This could be a person, a team acting as one unit or an AI. |
| Action | A choice available at a particular moment. |
| Strategy | A plan that specifies what choices the player makes in the situations represented by the model. |
| Payoff | A number representing how much the player values a modeled outcome. It could represent score, survival, resources or something else, depending on the question. |
| Best response | A strategy that gives the player the highest expected payoff given the other players' strategies. Ties are allowed. |

If we call the strategy of player i $s_i$, the strategies of everybody else $s_{-i}$, and the payoff of player i $u_i$, then a strategy profile $s^*$ is a Nash equilibrium if, for every player i and every alternative strategy $s_i$,

$$
u_i(s_i^*, s_{-i}^*) \geq u_i(s_i, s_{-i}^*)
$$

For mixed strategies, these are expected payoffs. In plain English, nobody can do better by changing their strategy alone. They may be able to do equally well with a different strategy.

### **Expanding the Understanding**

**Mutual Best Response**

Players don't have to deliberately work out the math to behave in a way that matches an equilibrium. They might arrive at a strategy through practice, imitation or trial and error. The equilibrium describes the relationship between their choices, not how they found them.

**Stability and No Incentive to Deviate**

Consider a hypothetical co-op resource game where two players can either Gather supplies for the team or Hoard supplies for themselves. The numbers below are invented payoffs, not data from a shipped game. Higher numbers are better and the first number in each cell belongs to Player A.

| Player A / Player B | Gather | Hoard |
|---|---:|---:|
| Gather | (3, 3) | (0, 5) |
| Hoard | (5, 0) | (1, 1) |

If B gathers, A gets 5 by hoarding instead of 3 by gathering. If B hoards, A gets 1 by hoarding instead of 0 by gathering. B has the same incentive.

Both hoarding is the only Nash equilibrium in this model. Neither benefits by switching alone. And yet both would be better off if they gathered together, moving from (1, 1) to (3, 3).

This is a version of the prisoner's dilemma. If you want the players to help each other, examine the rules that make hoarding worthwhile. A stable result can be a design problem.

**Predictability in Strategic Interactions**

An equilibrium gives you a candidate outcome to investigate. It doesn't tell you that real players will find it, how long it will take or whether they will value the payoff the way you modeled it. A player who wants to help a friend may treat the same reward very differently to a player trying to maximize their own inventory.

**Multiple Equilibria and Symmetric Games**

Consider another hypothetical encounter. Two players must choose a route through a dungeon without knowing the other's choice.

| Player A / Player B | Left | Right |
|---|---:|---:|
| Left | (4, 4) | (0, 0) |
| Right | (0, 0) | (3, 3) |

Both choosing Left and both choosing Right are pure-strategy equilibria. Neither player benefits from moving alone. Left gives them a better shared result, but if they expect each other to go Right, neither has a reason to switch. This example is symmetric, meaning swapping the players doesn't change the payoff structure. Symmetry itself doesn't guarantee multiple equilibria.

There is also a mixed equilibrium. If B chooses Left with probability p, A expects 4p from Left and 3(1 - p) from Right. Equating them gives p = 3/7. If A uses the same probability, both are best responding and each expects 12/7. The mixed result is worse for both than either coordinated pure equilibrium. Randomizing isn't always a desirable solution to a coordination problem.

**Coordination and Conflict**

The two examples show why competitive and cooperative behavior can both be analyzed with the same concept. What matters is the modeled incentive to change. See [[Game Design/Theory/Cooperative vs. Non-Cooperative Games\|cooperative and non-cooperative games]] for the distinction between teamwork in gameplay and the mathematical meaning of those terms.

**Equilibrium in Mixed Strategies**

A pure strategy doesn't involve randomizing over alternatives. A mixed strategy assigns probabilities to pure strategies. A finite game has at least one Nash equilibrium when mixed strategies are allowed, even if no pure-strategy equilibrium exists.

Take a hypothetical penalty kick game. The shooter chooses Left or Right, and the keeper chooses which way to dive. Assume they act simultaneously, with no reaction advantage. The shooter wins 1 for scoring and loses 1 for being saved. The keeper gets the opposite payoff.

| Shooter / Keeper | Left | Right |
|---|---:|---:|
| Left | (-1, 1) | (1, -1) |
| Right | (1, -1) | (-1, 1) |

Neither player can stick to a predictable pure strategy without giving the other an incentive to switch. But if each independently chooses Left and Right with equal probability, neither can improve their expected payoff by changing that distribution alone. Each expects 0.

Real penalties aren't necessarily symmetric, but this example shows why a mixed strategy can make sense even when the rules themselves contain no random event. It's also a [[Game Design/Theory/Zero-Sum and Non-Zero-Sum Games\|zero-sum game]] in the specified payoffs.

**Dynamic Nature in Game Play**

When decisions happen over time, strategies may depend on previous actions, available information and what happens next. A single encounter model might miss revenge, reputation or opportunities to cooperate in later rounds. [[Game Design/Theory/Repeated Games and Strategies\|Repeated games]] examine those relationships under specific assumptions. A balance patch changes the game being modeled.

**Impact on Game Design and Player Experience**

Use equilibrium analysis to investigate what your rules reward. Don't use the presence of an equilibrium as an acceptance criterion for fun, fairness or AI difficulty. Those need their own design goals and tests.

## Nash Equilibrium in Video Games

### **Applications and Implications**

The following applications are ways to model a design problem. They aren't claims that the named kinds of games have known equilibria.

### Strategic Multiplayer Games

In a competitive battle arena, character selection can be modeled as a strategic interaction if we specify the available characters, teams, draft order and modeled payoff. A balanced-looking lineup isn't enough. What matters is whether a player would improve their result by switching, given the other selections.

In a turn-based strategy game, you might compare two opening unit compositions. Define the full opening plan, what each side knows and the evaluation period before estimating payoffs. A move that looks weak in isolation may be strong as part of a longer strategy.

### AI Design in Games

A chess opponent can be modeled as another strategic player, but the goal of most game AI isn't to play perfectly. It may need to be readable, make believable mistakes, or give the player opportunities to recover.

A game-theoretic model can identify patterns a strong AI would exploit. Dynamic difficulty adjustment is a separate design technique. If you adjust the AI's reaction time or accuracy, you're changing the rules or behavior of the opponent. That doesn't automatically produce an equilibrium or the right challenge.

### Economic and Resource Management Games

In a trading game, a stable market price doesn't by itself establish a Nash equilibrium. You need to know what buyers and sellers can do, which outcomes they value, and whether an individual can gain by changing their offer while the rest stay the same.

A real-time strategy game gives you similar questions about resource allocation. If a player invests in economy rather than defense, does that pay off against each likely opening? A payoff table can help you reason about the incentives before a full simulation is available. Read [[Game Design/Genre Dissection/Game Genres/Strategy\|Strategy]] for related resource and timing problems.

### Cooperative and Team-Based Games

Consider a survival game where one player gathers food while another watches for enemies. Sharing the work might be best for the team. But if personal rewards favor gathering, the lookout may have a reason to abandon their role.

Model both the team goal and the individual incentives. The result can change depending on whether you treat the team as a single player or model each member individually.

### Puzzle and Logic Games

A conventional single-player logic puzzle doesn't need a Nash equilibrium to explain its solution. A best sequence of moves can be an optimization problem with no strategic opponent.

A competitive puzzle game, or a co-op puzzle where players make interdependent choices, can be analyzed as a strategic game. Define what each participant can choose and how the choices affect both outcomes.

### Game Theory in Narrative Choices

A player deciding how to respond to a faction's ultimatum may care about how that faction will respond. If the faction is modeled as a decision-making agent with objectives and possible responses, game theory can help explore that interaction.

A scripted dialogue tree alone isn't proof of an equilibrium. [[Game Design/Frameworks & Models/DORK Model/Narrative Branching\|Narrative Branching]] covers choices, consequences and state changes from a narrative design perspective.

### Implications for Game Design

An equilibrium can involve pure strategies, mixed strategies or both across the players. A dominant strategy is a best response regardless of what the other players choose. Neither route in the coordination example is dominant. If one loadout crowds out every other interesting option, investigating its incentives can help. The designer still has to decide what strategic diversity, counterplay and fairness mean for the game.

## Designing for Nash Equilibrium

### **Strategies and Best Practices**

You don't have to model an entire game. Start with a specific interaction that is producing a problem or that you expect to be strategically interesting.

### Identifying Potential Equilibria

- Define the participants, choices, timing, available information and what each participant values.
- Estimate or calculate the payoffs for a small set of representative situations. Mark guesses as guesses.
- Check every unilateral deviation against the other players' fixed strategies.
- Record which strategies are best responses and where they overlap.

Player behavior, surveys and comparable games can inform your assumptions. They don't replace the deviation check.

### Balancing Multiplayer Dynamics

Viable choices need a reason to exist. Different classes might be strong at different ranges or against different opposing compositions. Counterplay is an opportunity to respond to an opponent's choice. It doesn't necessarily require all strategies to have identical win rates.

Before you tune numbers, decide whether the problem is the payoff, the cost, the information available to players or the execution needed to reach the desired outcome.

### Test and Iterate

Record the game version, matchup, player familiarity, time limit and outcome. Watch what strategies people choose and what they give up by choosing them. Compare the behavior with your model. If players keep avoiding an apparently strong option, investigate whether its execution cost or perceived risk is missing from the payoff.

The [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check Workbook]] provides a way to investigate problems during production.

### Encouraging Strategic Diversity

Multiple equilibria may produce different patterns of play, but players might all settle on one through convention or imitation. Likewise a single mixed-strategy equilibrium can involve several useful choices.

Scenario variation, maps, objectives and resource layouts can change what works. Test whether those variations produce meaningful decisions instead of forcing a different loadout through arbitrary restrictions.

### Adapting AI Strategies

Decide whether the AI is meant to win, teach, surprise, entertain or represent a character. A best-response policy can be a useful benchmark, but it might be too strong for the intended encounter. Vary behavior, reaction time and tactical options with those goals in mind. Test the resulting challenge rather than assuming stronger AI means better play.

### Dynamic Game Environments

Weather, changing resource locations and world events can alter available information or tactical value. That creates new decisions if players can respond to those changes. Random events that invalidate a plan with no possible response may simply make the result feel arbitrary.

## Challenges and Considerations

### **Overcoming Common Pitfalls**

#### Avoiding Predictability and Monotony

A stable strategy isn't automatically dull. It might give experienced players a reliable foundation for deeper decisions. Vary goals, contexts or opposing approaches when they serve the intended play, not simply to break stability.

#### Balancing for All Skill Levels

A strategy that works for an expert may demand execution a beginner hasn't learned. Represent skill and execution costs explicitly if they matter to the model. Matchmaking and difficulty settings can change who encounters whom or which challenge they face, but neither guarantees strategic balance.

#### Encouraging Strategic Experimentation

Make alternatives understandable. Players can't evaluate a counter if they don't know why their last attempt failed. [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|Clear action feedback]] can help them connect an outcome to their decision. Rewards for experimentation can also encourage trial, but check that they don't pay players to ignore the actual objective.

#### Ensuring Game Longevity

A patch, new map or mechanic can change the strategic relationships of an existing game. Track those changes and the communities that have learned the older rules. Frequent disruption can make a game harder to learn or undermine earned mastery.

#### Addressing Player Frustration

When players complain about an overpowered option, determine whether it is too effective, difficult to read, inaccessible to counter, or simply unfamiliar. Tutorials may help with the last two, while tuning may help with the first. Listen to feedback and observe actual play before choosing a fix.

#### Designing for Multiple Player Types

Some players prefer safe, consistent choices. Others seek difficult, high-reward plays. Model those differences if they influence the decision. Equal expected rewards do not mean players experience equal risk or enjoyment.

## **Leveraging Nash Equilibrium for Engaging Game Design**

### Enhancing Strategic Depth

Look for decisions where the best response changes based on what other players can do. Meaningfully different plans can create opportunities for anticipation, deception and adaptation. Several paths to victory aren't necessarily several equilibria. Check individual deviations.

### Supporting Player Engagement

Competitive balance is a design goal, not something an equilibrium proves. Ask players whether they recognize their options, whether counterplay makes sense, and whether improving their decisions changes their outcomes. [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS]] offers a separate lens on player motivation and experienced competence.

### Creating Adaptive Challenges

Changing the rules over time can create new strategic situations. Before adding a mechanic intended to disrupt a stale strategy, prototype where it changes available actions or payoffs. Check whether the change brings other problems with it.

### Encouraging Exploration and Innovation

Give players enough useful information to try an unfamiliar approach. A controlled practice encounter, a clear comparison of trade-offs or a different objective might help. Reward discovery when it fits the game, without making experimentation compulsory.

### Building Community and Learning

Community strategy guides, challenges and discussions help players discover what works. They can also amplify a popular strategy before its alternatives are understood. A designer should distinguish popularity from modeled effectiveness.

### Designing for Long-Term Engagement

As players learn, what counts as an interesting tactical decision may change. Progression and complexity can support learning when introduced at the right time. Revisit your model using playtest observations and analytics, and check whether changes in behavior reflect incentives, understanding, skill or something you haven't modeled yet.

For a finite pure-strategy payoff table, test each possible unilateral change by a player while the other strategies stay fixed. A mixed-strategy analysis needs expected payoffs instead.

```mermaid
flowchart TD
    A["Choose strategy profile"] --> B["Hold others fixed"]
    B --> C["Check each player"]
    C --> D{"Any better payoff?"}
    D --> F["Yes: not Nash<br/>No: Nash equilibrium"]
```

## Try it yourself

Return to the dungeon coordination table. Suppose you want players to choose Left more often.

1. Is increasing the payoff for both choosing Left from 4 to 6 enough to eliminate the Right/Right equilibrium?
2. What if one player who changes from Right to Left gets a payoff of 4 even when their partner stays Right?
3. How could you change the information available to the players without changing the reward?

**Check your reasoning:** The first change doesn't eliminate Right/Right. A player still drops from 3 to 0 by switching alone. In the second case, if switching alone gives a player 4 instead of 3, Right/Right is no longer an equilibrium. Communication or a shared route signal could help players coordinate in the third case, but the strategic model would need to specify how they use that information.

## Solve a mixed equilibrium with unequal route values

Suppose an attacker can enter from either the north or south, and a defender can guard one route. This fictional zero-sum model gives the attacker 3 for an unguarded north entry and 1 for an unguarded south entry. A guarded entry is worth -1. The defender receives the negative of each payoff.

| Attacker / Defender | Guard north | Guard south |
|---|---:|---:|
| Enter north | -1 | 3 |
| Enter south | 1 | -1 |

If the defender guards north with probability q, entering north gives an expected payoff of 3 - 4q. Entering south gives -1 + 2q. Equating them gives q = 2/3.

If the attacker enters north with probability p, guarding north leaves the attacker an expected payoff of 1 - 2p. Guarding south leaves them 4p - 1. Equating these gives p = 1/3.

The equilibrium attacker payoff is 1/3. The defender's is -1/3. The attacker enters north less often despite its higher unguarded value because the defender has a stronger incentive to protect it.

> [!example]- Try a different payoff
> Change the unguarded north entry from 3 to 5. Keeping every other payoff the same, the defender must guard north with probability 3/4 to make the attacker indifferent. The attacker enters north with probability 1/4 to make the defender indifferent.

Don't treat these frequencies as target usage rates. They rely on the payoffs being accurate, the players optimizing the stated objective and neither player observing the other's decision before committing. Real route frequency can vary with map knowledge, skill and equipment.

Use [[Game Design/Design Tooling and Data-Driven Design/Spreadsheets and Balance Models\|spreadsheet models]] to change one payoff at a time and compare equilibria. For a related exercise, see [[Game Design/Theory/Case Studies/Upcoming Case Studies/Fortnite - Game Theory\|the Fortnite route model]].

## Payoff changes can move the equilibrium without improving the game

Consider this fictional two-player route game. The payoff units represent each player's own objective. Both choose at the same time, and each receives the stated payoff.

| A / B | Short route | Long route |
|---|---:|---:|
| Short route | (1, 1) | (4, 3) |
| Long route | (3, 4) | (2, 2) |

If the other takes the short route, taking the long route earns 3 instead of 1. If the other takes the long route, taking the short route earns 4 instead of 2. There are two pure Nash equilibria, where players choose different routes.

Suppose the designer adds a bonus of 3 to every player who takes the short route.

> [!example]- Work out the new best responses
> | A / B | Short route | Long route |
> |---|---:|---:|
> | Short route | (4, 4) | (7, 3) |
> | Long route | (3, 7) | (2, 2) |
>
> Taking the short route now pays more regardless of the other player's choice. Both choosing it is the only equilibrium. If the goal was to spread players across the map, the bonus works against that design goal.

A mathematical equilibrium describes resistance to unilateral changes under stated assumptions. It doesn't tell you whether the resulting activity is fun, fair, varied or technically feasible. Check what the designer needs players to do before deciding that one equilibrium is better than another.

See [[Game Design/Multiplayer Design/Competitive Game Mechanics\|competitive mechanics]] and [[Game Design/Theory/Repeated Games and Strategies\|repeated interactions]].

## A threat can appear stable until someone tests it

Nash equilibrium applies to complete strategies, including actions a player would take in situations that don't occur on the equilibrium path. In a sequential interaction, that can admit a threat the player wouldn't actually want to carry out.

Imagine an attacker choosing to approach a checkpoint or take a bypass. The defender chooses whether to block or allow passage only if the attacker approaches. Payoffs are fictional utilities, with the attacker's listed first.

```mermaid
flowchart TD
    A{Attacker} -->|Bypass| B["(2, 1)"]
    A -->|Approach| C{Defender}
    C -->|Block| D["(0, 0)"]
    C -->|Allow| E["(4, 3)"]
```

The block costs the defender so much that allowing passage is preferable after an approach. However, the attacker might take the bypass if they believe the defender will block.

Write the same interaction as a strategic-form table. The defender's strategy specifies what they'd do *if* the attacker approaches.

| Attacker / Defender | Block if approached | Allow if approached |
|---|---:|---:|
| Bypass | (2, 1) | (2, 1) |
| Approach | (0, 0) | (4, 3) |

Bypass and block is a Nash equilibrium: the attacker can't improve by approaching, and the defender's choice has no effect if the attacker bypasses. Approach and allow is another pure-strategy Nash equilibrium. There are mixed-strategy Nash equilibria too: if the attacker always bypasses and the defender plans to block with probability at least 1/2, approaching is worth at most 2. Only approach and allow is subgame perfect.

### Solve from the last decision first

Subgame-perfect equilibrium requires the strategy profile to be a Nash equilibrium in every subgame, including those that aren't reached during play. For this finite game with perfect information, backward induction gives the result:

1. At the defender's decision, allowing gives 3 rather than 0.
2. The attacker anticipates that response and compares approaching (4) with bypassing (2).
3. The attacker approaches and the defender allows passage.

A defender's stated intention to block isn't credible under these payoffs. Changing the block payoff for the defender from 0 to 4 would make blocking preferable after an approach. The attacker would then rationally bypass.

> [!EXAMPLE]- Can a threat be enforced by the game?
> Suppose the defender can lower a barrier before the attacker chooses a route. Once lowered, it can't be raised during that encounter. This is a different game: it introduces a commitment action and changes the order of decisions. Give lowering the barrier a cost and determine whether the defender prefers committing to it before any approach occurs. Don't reuse the original equilibrium without constructing the new decision tree.

When designing a deterrent, test the situation where an opponent ignores it. A threat that relies on a player accepting an excessive cost might deter inexperienced opponents and fail against experienced ones. If you need a binding commitment, make it a real rule rather than a prediction about what players will do.

See [[Game Design/Theory/Game Theory in Video Game Design - An Overview of Importance#Decide when a choice becomes irreversible|decision order]] and [[Game Design/Multiplayer Design/Competitive Game Mechanics#Check whether a threat is credible|credible counterplay]].

## References

- Osborne, Martin J., and Ariel Rubinstein (1994). [*A Course in Game Theory*](https://www.economics.utoronto.ca/osborne/cgt/). The authors provide authorized electronic access. See the [table of contents](https://www.economics.utoronto.ca/osborne/cgt/TOC.html): sections 2.2 and 2.4 for definition and existence, 3.1 for mixed strategies, 3.3 for correlated equilibrium, and 6.2 for subgame perfection.

- Nash, John F., Jr. (1950). [*Equilibrium Points in N-Person Games*](https://doi.org/10.1073/pnas.36.1.48). Proceedings of the National Academy of Sciences, 36(1), 48-49.
- Nash, John (1951). [*Non-Cooperative Games*](https://www.jstor.org/stable/1969529). Annals of Mathematics, 54(2), 286-295.

- Aumann, Robert J. (1974). [*Subjectivity and correlation in randomized strategies*](https://doi.org/10.1016/0304-4068(74)90037-8). Journal of Mathematical Economics, 1(1), 67–96. Original publication record for the distinction between independent and correlated strategies; see also Osborne and Rubinstein, section 3.3.

The game design examples and payoff tables on this page are illustrative Crafting Play applications, not findings reported by Nash.

Use payoff models to examine social incentives, not to predict friendship. See [[Game Design/Social and Community Systems Design/Social Design Fundamentals\|Social Design Fundamentals]] and try [[Game Design/Social and Community Systems Design/Social Design Practice Exercise\|Social Design Practice Exercise]].

## Exercise: identify an equilibrium that is not the best joint outcome

Consider two players deciding independently whether to contribute to a shared defense or conserve their resources. The illustrative payoffs below are ordered (A, B), and each player prefers a larger personal payoff.

| A / B | Contribute | Conserve |
|---|---|---|
| Contribute | (3, 3) | (0, 4) |
| Conserve | (4, 0) | (1, 1) |

For either action by the other player, conserving gives the larger personal payoff. Both conserving is therefore the unique Nash equilibrium of this one-shot game. Both contributing gives each player a better payoff, but either could improve their individual result by deviating alone.

Change the mutual contribution payoff to (5, 5), leaving the other entries unchanged. Both contributing becomes another pure-strategy equilibrium, while both conserving remains one. The revised game also has a mixed equilibrium; identifying pure equilibria alone is not a complete solution.

The design question is whether the incentives support the intended team behavior, not whether an equilibrium exists. See [[Game Design/Theory/Repeated Games and Strategies|repeated games]] and [[Game Design/Multiplayer Design/Shared Objectives and Resources|shared resources]].

## A mixed equilibrium is not a target selection rate

Return to the route-splitting example where the two pure equilibria put players on different routes. If the other player chooses Short with probability p, the expected payoffs are:

- Short: 1p + 4(1 - p) = 4 - 3p.
- Long: 3p + 2(1 - p) = 2 + p.

Equating them gives p = 1/2, and either action earns an expected 2.5. When both players independently randomize this way, half of the outcomes put both on the same route.

Compare that with a group that uses a shared signal to assign opposite routes with equal frequency. Each player still selects Short half the time across encounters, but the group never chooses the same route. Under the stated payoffs, each player averages 3.5 rather than 2.5. Each recommended action is a best response to the other player's assigned action.

| Behavior | Short usage per player | Both on same route | Expected payoff per player |
|---|---:|---:|---:|
| Independent equal randomization | 50% | 50% | 2.5 |
| Shared complementary assignment | 50% | 0% | 3.5 |

Identical marginal selection rates can therefore conceal different joint behavior. This second example depends on a reliable shared assignment signal and corresponds to a correlated strategy rather than independent mixing. It isn't a prediction that real players will follow the signal.

When analyzing a multiplayer prototype, record paired choices in the same encounter, not just separate selection totals. Test the signal's readability, the opportunity to deviate and the cost of coordinating. See [[Game Design/Multiplayer Design/Shared Objectives and Resources|shared objectives]] and [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|measurement limits]].

In the shared-defense exercise above, the revised mutual contribution payoff of 5 creates an additional mixed equilibrium. Contributing yields 5p and conserving yields 4p + 1(1 - p) = 1 + 3p, where p is the other player's contribution probability. They are equal at p = 1/2. Both pure equilibria still exist. Raising the shared reward has introduced an incentive to coordinate, but hasn't removed the incentive to conserve when the other player conserves.
