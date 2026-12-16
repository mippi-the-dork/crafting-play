---
{"dg-publish":true,"permalink":"/game-design/theory/zero-sum-and-non-zero-sum-games/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This page introduces the formal distinction between zero-sum and non-zero-sum payoff models and applies it to game design.

Two players fight for the last health pickup. One gets it and the other doesn't. Is that a zero-sum game? Maybe. It depends on what we're measuring, and which players and outcomes are part of the model. The payoff example in [[Game Design/Multiplayer Design/Competitive Game Mechanics\|competitive mechanics]] shows why competing over an objective need not make every payoff zero-sum.

Game theory studies decisions where the outcome depends on more than one decision-maker. A payoff is a number representing how much a player values an outcome under the assumptions of the model. Payoffs aren't necessarily the same as score, currency, damage or real-world enjoyment.

In a zero-sum model, the total of all players' payoffs is zero for every possible outcome. In a constant-sum model the total is always the same number. We can convert a constant-sum model to a zero-sum one by subtracting fixed amounts that add up to the total. A constant total other than zero is literally non-zero-sum before that conversion, but strategically equivalent to zero-sum. In this chapter, we'll group constant-sum models with zero-sum models and use non-constant-sum for models whose total varies across outcomes. The sign of the total can be positive or negative.

This distinction is different from whether the game allows cooperation, or whether the players happen to cooperate. See [[Game Design/Theory/Cooperative vs. Non-Cooperative Games\|Cooperative vs. Non-Cooperative Games]] for that separate distinction.

### Definition and Examples

Here's a simple hypothetical two-player contest for a resource. Each cell lists the payoff to Player A, followed by Player B.

| A vs. B | B claims left | B claims right |
|---|---|---|
| A claims left | (+1, -1) | (0, 0) |
| A claims right | (0, 0) | (-1, +1) |

Every total is zero. The unequal outcomes in the two contested locations could represent different advantages in this invented model. The players' interests are exactly opposed under these payoffs. In a two-player zero-sum game, A's maximin strategy maximizes the minimum expected payoff A can guarantee. B's minimax strategy minimizes the maximum expected payoff A can obtain. In this table A can guarantee zero by always choosing Left, and B can hold A to zero by always choosing Right. These choices form a Nash equilibrium. In finite two-player zero-sum games, allowing mixed strategies makes the maximin and minimax values equal. That doesn't mean each input or point exchange must be equal and opposite.

A match that pays one point for a win, zero for a loss and half a point each for a draw has a constant total of one point. Subtract half a point from each payoff to represent the same preferences as zero-sum.

#### Detailed Examples and Application:

| Example | What can be modeled as zero-sum | What that leaves out |
|---|---|---|
| Street Fighter or Mortal Kombat | A two-player match using win/loss payoff | Damage, enjoyment, character learning and separate reward systems |
| [Chess](https://handbook.fide.com/chapter/E012023) or Checkers | Win +1, draw 0, loss -1 | Clock use, ratings and learning |
| [Risk](https://instructions.hasbro.com/en-us/instruction/risk-game) | A hypothetical fixed prize assigned to the sole winner | Alliances, diplomacy and individual preferences |
| Basketball, soccer or tennis | A two-team win/loss payoff with a defined draw rule | Actual game scores do not necessarily sum to a constant |
| Trading simulation | A closed transfer of a fixed quantity between the modeled participants | New value, costs and other economic changes |
| Poker | Net chip transfers between players with no fees or outside contributions | Rake, tournament structures and other rewards |

The chess payoffs in the table are a modeled utility scale. FIDE's usual scoring is one point for a win, half a point for a draw and zero for a loss (Article 10.1). The utility model subtracts half a point from each score and doubles the result. The fixed prize for Risk is a modeling assumption, not an actual prize awarded by its rules.

Choose the payoff measure before classifying the interaction. Real stock markets are not generally zero-sum, and a poker hand with a fee paid to an outside party reduces the total for the players. A fixed fee makes the total a negative constant, while a fee that varies with the outcome can make the total non-constant.

### Design Strategies

A zero-sum payoff structure tells us about incentives, not fairness. A match can be zero-sum and wildly unbalanced.

#### Balancing Competition

- **Character balance:** Compare matchups across skill levels, maps and team compositions. Equal abilities aren't necessary if different strengths have meaningful costs and counterplay.
- **Resource allocation:** Decide whether starting positions or resource distributions create asymmetric opportunities. Test the intended asymmetry rather than assuming identical quantities are required.
- **Rule clarity:** Show enough information for players to understand what can happen and how to respond. Hidden information can be an intentional rule, not automatically unfair.

#### Rewarding Skill and Strategy

- **Skill:** Identify what the game rewards, such as aiming, timing, planning or bluffing. A win alone doesn't isolate the contribution of each skill.
- **Strategy:** A strategy is a plan for what to do under the relevant circumstances. Look for dominant options and meaningful counterplay. [[Game Design/Theory/Nash Equilibrium\|Nash Equilibrium]] explains a formal test for unilateral deviations.
- **Feedback:** Replays, damage breakdowns and practice tools can help players discover why a choice succeeded or failed.
- **Variety:** Consider alternate viable approaches. Not every strategy must be equally effective against every opponent.

## Exploring Non-Zero-Sum Games

A non-zero-sum game has payoffs whose total changes depending on the outcome. Players might benefit together, suffer together or have partially conflicting interests.

### **Collaborative and Complex Interactions**

Cooperation is possible, but not guaranteed. Some non-zero-sum interactions create a strong incentive to exploit the other player, even when both would benefit from cooperation.

### Definition and Detailed Examples

Consider two players who can contribute to a shared generator or keep their resources. Each successful joint contribution yields a benefit to both, but a lone contributor pays the cost while the other benefits. The numbers below are hypothetical utility values, not measured fun.

| A vs. B | B contributes | B keeps resources |
|---|---|---|
| A contributes | (3, 3) | (0, 5) |
| A keeps resources | (5, 0) | (1, 1) |

The totals are 6, 5, 5 and 2. This is a non-zero-sum prisoner's dilemma model. Keeping resources is individually better regardless of the other player's choice, but both contributing produces a better shared outcome than both keeping. The model shows why adding a shared objective alone doesn't guarantee cooperation.

[Pandemic](https://www.zmangames.com/game/pandemic/) offers a shared win or loss for a cooperative board-game group, as described in the publisher's [series overview](https://www.zmangames.com/universe/pandemic-universe/). RPG parties and MMO guilds may produce rewards for several players through shared effort, trading or information. RTS alliances may make cooperation useful for a time while leaving incentives to defect. In each case define the participants and payoffs before classifying the interaction.

### Design Strategies for Non-Zero-Sum Games

Design rules that make working together useful, understandable and reasonably safe. Don't assume a cooperative mode lacks conflicting incentives.

#### **Encouraging Teamwork and Cooperation**

Give players complementary abilities, shared objectives and ways to communicate. Make each contribution visible. For example, a player repairing a generator should receive appropriate feedback and recognition even when another player lands the final hit. Inspect whether the reward rules accidentally favor leaving the group or withholding resources.

#### **Multiple Pathways to Success**

Offer meaningful roles and multiple approaches where the project supports them. Let a team solve a problem through different combinations of abilities or routes. Branching objectives and dynamic environments can broaden options, but add testing and content costs. A flexible solution space matters more than the sheer number of paths.

## Balancing Zero-Sum and Non-Zero-Sum Elements

A single game can contain several payoff models at different scales. A team-vs-team match can use zero-sum win/loss utilities between teams, while cooperation within each team produces shared benefits.

### **Creating Diverse Gaming Experiences**

Decide which subsystem you are modeling: a round, a team objective, a resource exchange, or progress over several sessions. Changing that boundary may change the classification.

### Hybrid Approaches in Detail

Consider an extraction game in which two squads compete for a single objective, then decide whether to share supplies or avoid one another. The contest for the objective may have fixed payoffs, while other interactions allow different total benefits.

#### **Mixed Gameplay Mechanics**

Competitive and cooperative phases can create different incentives. PvP and PvE describe who or what players interact with, not mathematical payoff categories. A PvP match can offer variable participation rewards, and a PvE task can have fixed opposed payoffs if modeled that way. If resources carry across modes, consider whether one mode becomes an obligatory grind or creates an unfair advantage.

#### **Dynamic Player Relationships**

Temporary alliances can be interesting when players understand the benefits, commitments and costs of breaking them. Test whether joining an alliance is always optimal, and what happens when a player refuses. Fiction can explain why a truce exists without changing the underlying incentives. [[Game Design/Theory/Repeated Games and Strategies\|Repeated Games and Strategies]] examines how future encounters affect choices.

## Game Theory and Player Psychology

Game theory models incentives under stated assumptions. Player psychology concerns why real people value outcomes and how they make decisions. The two are related but not interchangeable.

### **Understanding Player Motivations**

A player may value winning, learning, helping a friend or expressing a character. Losing a match can still be a satisfying experience. [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS Model]] and [[Game Design/Frameworks & Models/6-11 Framework/6-11 Framework\|6-11 Framework]] offer other ways to discuss motivation.

### Zero-Sum and Competitive Drive

A head-to-head contest may appeal to players who enjoy comparing skill, adaptation and mastery. None of those motivations follows automatically from a zero-sum payoff model.

#### **Appeal to Competitive Players**

Competitive ranks, tournament results and leaderboards make relative performance visible. They can also obscure improvement, amplify frustration or encourage players to exploit ranking rules. Use multiple forms of feedback, test perception across skill groups and inspect how the system rewards behavior.

### Non-Zero-Sum and Community Building

Shared goals can encourage coordination and relationships. General-sum games can also produce conflict, free-riding and unequal outcomes.

#### **Building a Sense of Community**

Cooperative missions, support roles, guilds and persistent groups can give players reasons to help one another. Make contributions visible and don't require everyone to play the same role. Include communication tools, boundaries and moderation so players can participate without accepting abuse. Shared achievement is a design goal, not an automatic result of the payoff structure.

## Challenges and Opportunities in Design

Start with the desired interaction, then choose a payoff structure that supports it. Do not choose one solely because it is zero-sum or non-zero-sum.

### **Striking the Right Balance**

A competitive game need not serve every player, and a cooperative game need not avoid all conflict. Decide what experiences the game supports well.

### Designing for Diverse Audiences

Research relevant play preferences rather than classifying people as casual or competitive based on demographics. Consider skill range, accessibility, session length and the cost of multiple modes. Adjustable difficulty can be appropriate when it doesn't undermine a shared match's rules.

### Evolving Game Dynamics

New characters, levels, world changes or adaptive opponents can alter incentives. Check for new dominant options and unintended feedback loops after updates. Monitor behavior and ask why it changed. In narrative systems, track which player choices affect state and which only express a preference.

### Integrating Zero-Sum Elements for Competitive Thrill

Establish the competition rules and relevant skill demands. Test fair matchmaking assumptions across population size, latency and queue time. Ranked rewards should acknowledge achievement without encouraging players to abuse the system. Involve engineering and moderation in implementation and integrity.

### Leveraging Non-Zero-Sum Elements for Collaborative Engagement

Use shared goals and complementary roles to make cooperation useful. Give players ways to coordinate, share information and contribute. Test whether the payout encourages support or merely rewards the final action. Consider narrative context, guilds or clans only if they fit the intended social experience.

### Balancing Both Elements for a Diverse Experience

Offer flexible approaches where they fit the core game and budget. Consider mode transitions and relationships between competitive and shared progression. For each proposed system, list possible outcomes, assign provisional payoffs and ask which actions players might prefer. Then prototype and test those predictions.

The key design question isn't whether the sum is zero. It's whether the incentives support the decisions and relationships you intend.

## Measure the match and the progression system separately

Imagine a two-player match where the winner earns one ranking point and the loser earns none. The ranking reward sums to one, so it's constant-sum. Subtracting 0.5 from each payoff gives an equivalent zero-sum model for those ranking points.

Now introduce a separate progression reward of 20 experience points for completing the match. A player who quits early receives none, and the other player still receives the completion reward.

| Outcome | Total ranking points | Total experience |
|---|---:|---:|
| A wins, both finish | 1 | 40 |
| B wins, both finish | 1 | 40 |
| A wins after B quits | 1 | 20 |

The ranking payoff remains constant-sum, but the total experience awarded varies. If players value experience as well as ranking, their incentives may change. A player who's unlikely to win could still benefit from completing the match.

That doesn't make the competitive match less competitive. You're measuring different things at different levels of the game. Don't combine ranking points and experience into a single utility number without deciding how players trade one for the other.

When you investigate quitting or win trading, specify which rewards players can earn together and which rewards require someone else to lose. See [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives\|reward design]], [[Game Design/Advanced Systems and Economy Design/Economy Exploits and Resilience\|economy exploits]] and [[Game Design/Multiplayer Design/Multiplayer Design Practice Exercise\|multiplayer design practice exercise]].

## Check a payoff model before classifying it

For an outcome $o$, let $u_i(o)$ denote player $i$'s payoff. For $n$ players, the total is

$$
S(o)=\sum_{i=1}^{n}u_i(o)
$$

If $S(o)=0$ for every outcome in the model, it is zero-sum. If $S(o)=c$ for a fixed constant $c$, subtract $c/n$ from each player's payoff to create a zero-sum representation. If the total differs across outcomes, that transformation cannot make every total zero.

> [!EXAMPLE]- Can both players benefit?
> Two rival prospectors each earn 3 credits if they work separately. Sharing a tool gives both 4 credits. Stealing the tool gives the thief 6 and the other player 1. The totals are 6, 8 and 7. This is a non-constant-sum model even though theft creates a competitive advantage. The credits are fictional payoffs, not measured player satisfaction.

When modeling a game with several reward currencies, write the payoff unit beside each table. If you don't have a defensible conversion between currency, reputation and time, show separate payoff tables rather than inventing a combined score.

## Include the cost of competing

A game can transfer a fixed prize without producing a constant total payoff once costs are included. Consider two players contesting a four-credit salvage cache. Each can contest or yield. If both contest, they each spend three credits and split the cache. If only one contests, that player takes the cache without spending anything. If neither contests, the cache remains unclaimed.

| A / B | Contest | Yield |
|---|---:|---:|
| Contest | (-1, -1) | (4, 0) |
| Yield | (0, 4) | (0, 0) |

Both players contesting the cache destroys more resources than it distributes. The total net payoffs are -2, 4, 4 and 0. This is neither zero-sum nor constant-sum.

If the prize itself were allocated fully in every outcome and nothing else changed hands, its allocation would sum to four credits. The net economy is a different model. The salvage cache also has a different owner before collection, so specify whether unclaimed salvage is in the world inventory or belongs to a third party.

> [!NOTE] Transfer versus removal
> If the three-credit cost is paid to an NPC vendor, it leaves the player economy but may remain in the wider economy. If it is destroyed on use, it leaves both. Write down the boundary before describing a resource as lost.

### Compare individual incentives and combined results

If B contests, A prefers yielding (0 instead of -1). If B yields, A prefers contesting (4 instead of 0). Each has the same incentives in reverse. The two outcomes where one contests and the other yields are pure-strategy Nash equilibria. There is also a symmetric mixed equilibrium. If B contests with probability p, A expects 4(1 - p) - p from contesting and zero from yielding. These are equal when p = 4/5. If both use that probability independently, neither can improve their expected payoff by changing their own distribution.

Both are better in total credits than the fight, but this doesn't mean the player who yields is satisfied with the result. If the cache can be split without fighting, (2, 2) improves both players' payoffs relative to (-1, -1). This is a Pareto improvement over the fight: someone gains and nobody loses. It isn't a Pareto improvement over (4, 0), since the player receiving four would lose two.

Try allowing a negotiated split in a prototype. Is the offer binding once accepted? Can someone steal the cache while the other is reading the offer? If negotiation exposes one player to an attack, the new decision has costs missing from the original table.

> [!TIP] Use a net ledger
> Record the prize, ammunition consumed, repair cost and travel cost separately. Combine only values in compatible units. A positive total net currency return isn't evidence of fairness or enjoyment.

Use [[Game Design/Theory/Cooperative vs. Non-Cooperative Games#An agreement is only useful if the players can carry it out|agreement enforcement]] and [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives|reward incentives]] to investigate the resulting decisions.

## Further Reading

- Nash, John F. (1950). [*Equilibrium Points in N-Person Games*](https://doi.org/10.1073/pnas.36.1.48). Proceedings of the National Academy of Sciences, 36(1), 48-49.
- Osborne, Martin J., and Ariel Rubinstein (1994). [*A Course in Game Theory*](https://mitpress.mit.edu/9780262650403/a-course-in-game-theory/). MIT Press. See chapters 2 and 3 for strategic games and equilibrium, including zero-sum games. The [authors' book site](https://www.economics.utoronto.ca/osborne/cgt/) provides authorized electronic access and a [table of contents](https://www.economics.utoronto.ca/osborne/cgt/TOC.html). Use the formal treatment of strategic and mixed strategies rather than treating a fixed prize as sufficient evidence of opposed utilities.
- Osborne, Martin J. (2004). [*An Introduction to Game Theory*](https://www.economics.utoronto.ca/osborne/igt/toc.html). Oxford University Press. A more introductory route through strategic, extensive and coalitional games.

## Exercise: classify the payoff, not the activity name

Two players compete for a single match point. Awarding the winner +1 and the loser -1 produces a zero-sum payoff. Awarding the winner 1 and the loser 0 produces a constant-sum payoff that is strategically equivalent under a fixed additive shift.

Now suppose either player may spend two persistent currency units to improve their chances. The combined net currency payoff can change depending on whether one, both or neither spends. That broader currency model is not constant-sum merely because the match has one winner.

Keep the match score and persistent resource ledger separate. If you combine them into a utility model, explain how players value each outcome rather than adding incomparable units by default.

See [[Game Design/Advanced Systems and Economy Design/Resource Sources and Sinks|resource accounting]].

## Separate a change in the ledger from a change in strategic incentives

Return to the four-credit salvage cache. In the original model, contesting together costs each player three credits and awards each two. Now imagine a rule that charges both players one credit for entering the encounter, regardless of which action they take.

| A / B | Contest | Yield |
|---|---:|---:|
| Contest | (-2, -2) | (3, -1) |
| Yield | (-1, 3) | (-1, -1) |

Each player's payoff has decreased by one in every cell. Their best responses are unchanged: yield against contest, and contest against yield. The two pure equilibria remain, and the symmetric mixed equilibrium still has a contest probability of 4/5. The total net credits differ from the original table, but the preference between actions in this fixed encounter does not.

Now make the fee conditional on contesting instead. The payoff table changes differently.

| A / B | Contest | Yield |
|---|---:|---:|
| Contest | (-2, -2) | (3, 0) |
| Yield | (0, 3) | (0, 0) |

If the other player contests with probability p, contesting now yields 3(1 - p) - 2p = 3 - 5p. Yielding yields zero. The symmetric mixed equilibrium moves to p = 3/5, while both asymmetric pure equilibria remain.

These two changes are not equivalent. One changes every payoff by the same amount for a given player; the other changes the relative value of their actions. The first fee could still change whether players enter the encounter at all if skipping it is an option. In that broader model it is no longer a fixed cost across all strategies.

When tuning costs, specify when the resource is committed, whether it is refundable, and whether avoiding the activity is a feasible choice. See [[Game Design/Advanced Systems and Economy Design/Resource Sources and Sinks|resource sources and sinks]] and [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs|meaningful decisions]].
