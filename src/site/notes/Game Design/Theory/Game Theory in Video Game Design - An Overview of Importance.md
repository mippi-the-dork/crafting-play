---
{"dg-publish":true,"permalink":"/game-design/theory/game-theory-in-video-game-design-an-overview-of-importance/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This page introduces mathematical game theory as a design tool. Start here if you haven't studied it before.

A team has two ways to attack a capture point. The shortest route is easy to defend, and the longer route has better cover. Which should the attackers take? It depends on the defenders. And where should the defenders go? That depends on what the attackers do. See [[Game Design/Multiplayer Design/Competitive Game Mechanics\|competitive mechanics]] for how these choices fit into a playable match.

Game theory gives us a way to model that interaction. It doesn't tell us how to design the level, how to make moving feel good, or how to ensure the players enjoy it. It helps us reason about the incentives and information that shape their decisions.

## A small design model

Suppose attackers pick the north or south entrance, while defenders choose which entrance to guard. They choose simultaneously, neither knowing the other's choice. The attackers receive +1 if they enter unguarded and -1 if caught. The defenders receive the opposite payoff.

| Attackers vs. defenders | Guard north | Guard south |
|---|---|---|
| Enter north | (-1, +1) | (+1, -1) |
| Enter south | (+1, -1) | (-1, +1) |

Each cell lists attacker payoff first. The numbers are invented for this exercise. No fixed choice works against every opponent choice. Under these symmetric assumptions, each side independently choosing either entrance with equal probability is a mixed-strategy [[Game Design/Theory/Nash Equilibrium\|Nash Equilibrium]]. Neither side can improve its expected payoff by unilaterally changing its probabilities.

Now imagine the north route takes half as long. Or one side can hear footsteps before making a decision. The assumptions have changed. So have the incentives. A useful model begins with those details, not a claim about how real people must behave.

Use the [[Game Design/Theory/Game Theory\|Game Theory]] study map to explore the formal concepts and their applications.

### Defining Game Theory in the Gaming World

Game theory is the study of strategic interaction between decision-makers. The value of a player's decision depends in part on the choices of other decision-makers. It is not a theory of everything that happens in games.

#### Strategic Interaction and Decision-Making

A strategic game is usually described by players, available strategies and payoffs. In a game that unfolds over time, the order of moves and what each player knows are also important.

##### Core Principles of Strategic Interaction

A strategy is a complete plan for acting in the relevant situations. It may involve a single decision in a simple model or a conditional plan for many decisions in a longer game. A payoff represents a player's preferences under the model's assumptions, not necessarily points, money or enjoyment.

In the entrance example, an attacker might choose based on the defender's expected location. In chess, a plan specifies how to respond to an opponent's possible moves. Identify where the other decision-maker can influence the outcome.

##### Decision-Making Under Uncertainty

Uncertainty may come from hidden information, chance events or not knowing an opponent's choice. It doesn't always mean the same thing.

A player who knows a loot table but not the next result is dealing with chance. A player who doesn't know an opponent's private objectives or capabilities may face incomplete information about their type or payoffs. A player who doesn't observe an opponent's previous move or a hidden event may have imperfect information about the history of play. Different models handle these situations differently.

When analyzing a risk, list the relevant outcomes, their values and any justified probability assumptions. Don't invent probabilities simply to make a spreadsheet work.

##### Multiplayer Dynamics and Game Theory

A multiplayer game can contain shared objectives, opposed objectives and partly aligned interests at the same time. A [[Game Design/Theory/Nash Equilibrium\|Nash Equilibrium]] is a strategy profile in which no player can improve their expected payoff by changing strategy alone. A dominant strategy is at least as good as every alternative against all relevant opponent strategies (strictly better in the strict case). Dominance and equilibrium aren't the same thing.

[[Game Design/Theory/Cooperative vs. Non-Cooperative Games\|Cooperative vs. Non-Cooperative Games]] and [[Game Design/Theory/Zero-Sum and Non-Zero-Sum Games\|Zero-Sum and Non-Zero-Sum Games]] explain separate ways to classify models.

##### Impact of Player Decisions on Game Narrative

A branching story isn't automatically a game-theory problem. It may be a single-person decision problem if the alternatives and consequences are fixed. If another character independently chooses whether to make a deal, resist or betray the player, a strategic model may help analyze the interaction.

A choice can affect later resources or relationships without requiring formal game theory. [[Game Design/Frameworks & Models/DORK Model/Narrative Branching\|Narrative Branching]] is useful for thinking through branches, persistent state and production costs.

#### Predictive Modeling of Player Behavior

A mathematical model predicts outcomes under specific assumptions about preferences, knowledge and available strategies. A behavioral model or playtest investigates how real people actually make decisions. Both can inform design.

##### The Role of Game Theory in Predicting Player Actions

Don't interpret equilibrium as a psychological prediction that everyone behaves optimally. A player may value experimentation, social status, learning or keeping a promise more than winning the round.

Write down assumptions about player goals. Compare predicted responses with observed ones. A disagreement could mean the incentives are different from what you modeled, the player didn't understand a rule, or the model omitted something they value.

##### Modeling Player Interactions

A strategic model can help reason about potential alliances, competition or trade. An agent simulation can explore how specified behaviors interact, but isn't a substitute for validating those behaviors against people.

NPCs can act as modeled decision-makers if their possible actions and objectives matter to the analysis. An AI state machine, behavior tree or reactive script is not automatically game-theoretic. Choose the method needed for the feature, and work with engineering on how to implement it.

##### Enhancing Game Balance and Fairness

A payoff model can expose an option that pays better than every alternative or an incentive to exploit a shared objective. It can't establish fairness by itself.

Suppose two teams both receive a global win rate near 50%, but one starting position wins most matches when teams do not swap sides. Aggregate balance has hidden a local problem. Define the fairness question before comparing results.

##### Tailoring Challenges to Player Preferences

Different players may value different outcomes. A player looking for discovery may ignore the highest-paying activity. A player interested in mastery may prefer a harder route.

Use data and interviews to learn what matters to the audience. Adaptive challenges, optional goals and alternate routes are design techniques, not necessarily game-theory applications. Make a game-theoretic model only where another decision-maker's strategy matters.

### The Role of Game Theory in Video Game Design

The useful part of game theory is that it makes an incentive argument explicit. If a model doesn't help answer the design question, use a simpler tool.

#### Enhancing Depth and Engagement

Strategic depth comes from decisions that remain meaningful as circumstances and opponents change. A large number of possible actions alone doesn't establish depth.

##### Creating Strategic Depth Through Game Theory

Consider a resource spent on offense or defense. The best investment may depend on whether the opponent is likely to attack or prepare for later play. If offense always produces a better payoff, the defense option may be irrelevant. If its value changes with the opponent's approach, there may be room for a meaningful read and response.

##### Enhancing Player Engagement

Challenge can come from having to understand another player's intentions and choose a response. A successful strategic decision may feel satisfying, but that is a separate experience hypothesis. Watch whether players understand the costs, alternatives and outcomes rather than waiting for a numerical model to prove something is fun.

##### Sustaining Long-Term Interest

Repeated matches, varied opponents and changing conditions can give familiar rules new meaning. [[Game Design/Theory/Repeated Games and Strategies\|Repeated Games and Strategies]] explains why future encounters sometimes affect present choices. Replayability can also come from mastery or exploration without a repeated-game model.

An adaptive opponent can help someone practice a new strategy, but constant countering may prevent them from learning a consistent rule. Ask what the player should take away from the encounter.

#### Balancing and Fairness in Game Mechanics

Balance and fairness are design objectives that need their own definitions. A stable equilibrium can be tedious or unfair, and a game can be interesting without an equilibrium that players can easily discover.

##### Essential Role of Balance in Game Design

Find the important matchups, resource constraints and opportunities to respond. Identify strongly dominant options and check whether they support the intended experience. Sometimes a dominant action in a specific situation is desirable, such as taking obvious cover under fire. The problem is an option that makes the intended decision disappear.

##### Implementing Fairness in Gameplay

Identical starts are one way to reduce unintended advantage. Asymmetric teams may be balanced through different strengths, costs, objectives or side-swapping. Predicting how players exploit an asymmetry is useful, but the fairness criterion still belongs to the design.

Dynamic balancing can change the rules while people are playing. Decide whether the game benefits from that, and explain the relevant behavior. A competitive mode may require different constraints from a casual party mode.

##### Game Theory in Competitive Fairness

Matchmaking, scoring and reward rules have incentives of their own. A ranking reward may encourage quitting or exploiting a weak opponent. Matchmaking also depends on latency, population, team composition and estimates of skill.

Review data, observe matches and ask what players believe happened. Design owns the intended player-facing incentives. Engineering, QA, production and moderation help solve implementation, testing and integrity problems.

#### Driving Innovation and Creativity

Use the model to investigate unusual interactions, not to generate a feature list for its own sake.

##### Exploring Creative Game Dynamics

Modify what players know, what they can commit to, or how outcomes affect each participant. A negotiation system might introduce a reliable way to enforce promises, creating new strategic options. Nonlinear or emergent behavior can arise from simple interacting rules, but more states or outcomes don't automatically make it useful.

##### Encouraging Unique Narrative Structures

Consider a scenario in which two factions want the same resource but can form an agreement. The available choices, information and consequences provide a possible strategic model. Branching dialogue or changing a world state alone is not enough to establish strategic interaction. See [[Game Design/Frameworks & Models/SSM Framework/SSM Framework\|SSM Framework]] for the relationship between world and system state.

##### Promoting Strategic Depth and Complexity

A resource choice can create depth when it changes future options and other players' responses. For a risk-reward problem, write down the outcomes and costs. Compare different assumptions about what the player or opponent values. Avoid treating a high-risk choice as automatically more interesting.

##### Catalyzing Technological and Conceptual Advances

Game theory can inform research into multi-agent planning, competition and coordination. AI, VR and AR are technologies with many uses that do not involve strategic modeling. A designer may experiment with new forms of interaction, but establish the problem first and use a prototype to evaluate the technology's cost and benefit.

#### Catering to Diverse Player Preferences

Players have different preferences, contexts and abilities. A model that assumes everyone values the same thing may miss important behavior.

##### Understanding Player Motivations and Behaviors

Bartle's player types (achievers, explorers, socializers and killers) are a model developed in the context of MUDs, not categories generated by game theory or a universal personality test. Use them as possible questions about motivation. [[Game Design/Frameworks & Models/Emotioneering Model/Understanding Player Archetypes for Tailored Gaming Experiences\|Understanding Player Archetypes for Tailored Gaming Experiences]], [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS Model]] and [[Game Design/Frameworks & Models/6-11 Framework/6-11 Framework\|6-11 Framework]] discuss different ways to investigate what players seek.

##### Designing Flexible Game Systems

Optional routes, alternate builds and adjustable support can let players approach the same problem differently. Adaptive difficulty and procedural content are not by themselves game theory. Test whether the different approaches genuinely support the intended skill or experience, and whether they introduce avoidable production costs.

##### Inclusive Game Design

Competition, cooperation, exploration and puzzles can appeal to different preferences. You don't need all of them in one project. Shared objectives may still involve individual conflicts, and competitive games can include teams. Use the model to understand relevant incentives, not to decide which people belong in a genre.

##### Enhancing Accessibility

Accessibility concerns whether people can understand and operate the game and participate in the intended experience. Remappable controls, captions, readable feedback and optional assists may remove unrelated barriers without removing the strategic decision. Consult accessibility specialists and test with representative users. Game theory doesn't replace this work.

#### Creating Dynamics and Adaptive Environments

A changing game world can introduce new strategic decisions. Identify whether a change comes from the rules, chance, player action or another decision-maker.

##### Dynamic Game Worlds Shaped by Player Actions

A weather change, destructible barrier or evolving ecosystem may change available routes. That is dynamic state. A faction that acts according to its own objectives can be part of a strategic model. Narrative choices may affect state even when the world isn't modeled as a strategic player.

##### Real-Time Adaptation to Strategies

An AI can adapt to repeated behavior using rules, learning algorithms or game-theoretic methods. Select the approach based on the desired player experience, not the sophistication of the method. Dynamic difficulty adjustment is a separate technique and need not model strategic interaction.

##### Interactive and Evolving Game Elements

Crafting, resource changes and faction control can create different game states over time. In a multiplayer game, the changed state may alter incentives for several players. A dynamic game model can represent those consequences if transitions and payoffs are defined. Don't assume an evolving mechanic automatically provides depth.

##### Enhanced Player Agency and Immersion

Meaningful consequences can support player agency. The player may value different outcomes, so communicate what is known and uncertain. Personalization can support a chosen experience, but should not silently remove meaningful choices or claim to infer a player's emotions from behavior alone. Read [[Game Design/Frameworks & Models/Emotioneering Model/Prioritizing Player Agency\|Prioritizing Player Agency]] for the wider design concern.

### The Power of Game Theory in Crafting Successful Games

Use game theory where it helps investigate a specific design problem. It is one tool among many.

#### Predicting Trends and Player Responses

A strategic model can give conditional predictions about how a player might respond to changed incentives. It cannot forecast market evolution or predict the popularity of a game on its own. Compare the prediction with actual playtest behavior and use other research for market and audience questions.

#### Enhancing Player Retention and Satisfaction

A clear progression path, interesting decisions and player relationships may help someone stay with a game, but retention is not proof that a strategic model is correct. Some games are intended to be played once. Measure the experience you promised rather than optimizing a single engagement number.

#### Facilitating Long-Term Success

Try the entrance example in a small greybox. Test three conditions with the same two-player objective:

| Condition | Rule change | Question |
|---|---|---|
| A | Both routes take the same time and are equally readable | Does either route dominate due to an unmodeled advantage? |
| B | North is shorter but more exposed | Do players use different routes or discover one obvious answer? |
| C | Defenders receive a readable cue before choosing | Does additional information change attacker choices? |

Record strategy choices, timing, actual outcomes and what players understood. Compare them with the model, then revise either the rules or your assumptions. Don't change every parameter at once. The [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook\|Concept Stress-Test Workbook]] provides a structure for the next test, and the [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check Workbook]] can help when examining an existing system.

## Decide when a choice becomes irreversible

Take the two-route attacker and defender matrix from earlier. The simultaneous model assumes neither side knows which route the other will choose. Under its symmetric payoffs, randomizing equally between routes prevents the other side from exploiting a predictable choice.

Change one rule. In a theoretical prototype, let the defender see the attacker's route after the attacker commits, but before choosing which route to guard. The defender can always guard the chosen route, and the attacker receives -1 either way.

```mermaid
flowchart TD
    A["Attacker commits"] --> B["Route revealed"]
    B --> C["Defender guards it"]
    C --> D["Attacker payoff -1"]
```

Reverse the order so the attacker can see the defender's irreversible commitment. Now the attacker can always take the unguarded route, earning +1.

None of the terminal payoffs changed. The order of decisions and the information available changed the strategic problem. An actual combat or stealth system might allow both sides to revise their choices, introduce travel time or make the information imperfect.

Before adjusting damage or score, draw a short timeline showing when each player receives information, chooses an action and can no longer cancel it. If one player always gets the last useful decision, test whether that advantage is intentional.

See [[Game Design/Theory/Nash Equilibrium\|equilibrium]], [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] and [[Game Design/Combat Design/Defense and Counterplay\|defense and counterplay]].

## Make a decision with incomplete information

Suppose a rival may be carrying a heavy shield or light equipment. The rival knows their own loadout. The player doesn't, but can see a silhouette that sometimes resembles a shield. Unlike a hidden coin flip, the rival has their own decisions and objectives. Modeling the player's belief is one step toward modeling the strategic interaction.

Assume 40% of rivals have shields. In a controlled visibility test, the shield-like cue is seen 75% of the time against shielded rivals and 25% of the time against light rivals.

| Actual loadout | Encounters out of 100 | Shield-like cue |
|---|---:|---:|
| Shield | 40 | 30 |
| Light | 60 | 15 |
| Total | 100 | 45 |

Among encounters where the cue appears, 30 out of 45 actually involve a shield. The probability of a shield given the cue is therefore two-thirds. This is Bayes' rule expressed as counts.

$$
P(S\mid C)=\frac{P(C\mid S)P(S)}{P(C)}
$$

The probability of observing the cue includes both possible loadouts.

$$
\begin{aligned}
P(C)&=P(C\mid S)P(S)\\
&\quad+P(C\mid\neg S)P(\neg S)
\end{aligned}
$$

Here $S$ means the rival has a shield and $C$ means the cue was observed.

Say a direct attack earns -3 payoff against a shield and +6 against light equipment. A cautious flank costs time but earns +1 regardless of the loadout. Before looking for the cue, the direct attack has expected payoff $0.4(-3)+0.6(6)=2.4$. After seeing the shield-like cue, the expected payoff becomes $\frac23(-3)+\frac13(6)=0$. The flank now has greater expected payoff.

> [!EXAMPLE]- What if the cue is absent?
> There are 10 shield encounters without a cue and 45 light encounters without a cue. The probability of a shield is 10/55, or about 18.2%. The expected payoff of attacking is approximately 4.36. Under these assumptions it beats flanking.

This isn't a full Bayesian game solution. It treats the rival's loadout distribution and response as fixed. If rivals can choose their equipment, disguise a silhouette or adapt after seeing the approach, those actions and incentives must enter the model. The probability of the cue may change because of strategy, not just visibility.

Test whether players see the cue, interpret it and have time to use it. A mathematically useful cue that nobody understands doesn't provide practical counterplay.

## Record the assumptions before solving

Use this model card for one specific interaction. Keep it small enough to revise after a playtest.

```text
Interaction:
Players and objectives:
Choices each player can make:
Order of commitment:
Information each player has:
Payoff units and sources:
Rules that enforce agreements:
Can the same players meet again?
Assumptions about behavior:
Predicted decision and reason:
Observation that would challenge it:
```

Start by testing the prediction, not by asking players to validate your equation. Record what they thought was at stake and which alternatives they considered. If the best option in the model wasn't even visible to them, change the information design or the model before tuning the payoff.

See [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions#Expected value after receiving new information|conditional expected value]] and [[Game Design/Theory/Game Theory#Pick a model based on the problem you're trying to solve|model selection]].

## Further Reading

- Osborne, Martin J. (2004). [*An Introduction to Game Theory*](https://www.economics.utoronto.ca/osborne/igt/). Oxford University Press. Author's companion page and introductory reading guidance.
- Osborne, Martin J., and Ariel Rubinstein (1994). [*A Course in Game Theory*](https://mitpress.mit.edu/9780262650403/a-course-in-game-theory/). MIT Press. The [authors' book site](https://www.economics.utoronto.ca/osborne/cgt/) provides authorized electronic access and a [table of contents](https://www.economics.utoronto.ca/osborne/cgt/TOC.html). Section 2.6 introduces Bayesian strategic games; chapter 6 treats sequential decisions with perfect information. The shield example in this chapter is a conditional decision model, not a solved Bayesian game.
- Nash, John F. (1950). [*Equilibrium Points in N-Person Games*](https://doi.org/10.1073/pnas.36.1.48). Proceedings of the National Academy of Sciences, 36(1), 48-49.
- Bartle, Richard (1996). [*Hearts, Clubs, Diamonds, Spades: Players Who Suit MUDs*](https://mud.co.uk/richard/hcds.htm). Journal of MUD Research, 1(1). The author-hosted text discusses MUD play styles; it is not a validation of a universal player taxonomy.
- Fullerton, Tracy (2024). [*Game Design Workshop: A Playcentric Approach to Creating Innovative Games*](https://www.routledge.com/Game-Design-Workshop-A-Playcentric-Approach-to-Creating-Innovative-Games-Fifth-Edition/Fullerton/p/book/9781032607009). 5th edition. CRC Press. Separate player-centered design and testing methods.

## Find out whether information is worth its cost

Return to the shield example. Let p be the probability that the rival carries a shield. The expected payoff from attacking directly is 6 - 9p. Flanking returns 1. Attacking is preferable when p is less than 5/9; flanking is preferable above that threshold. At the threshold, the two choices have equal modeled value.

The prior shield probability is 0.4, so attacking without checking the cue is worth 2.4 units. Now suppose the player can inspect the cue before committing.

| Observation | Probability | Preferred action | Conditional expected payoff |
|---|---:|---|---:|
| Shield-like cue | 0.45 | Flank | 1 |
| No shield-like cue | 0.55 | Attack | 48/11 |

The expected payoff of following this policy is 0.45(1) + 0.55(48/11) = 2.85. Compared with attacking without the cue, the information is worth 0.45 utility units before its cost. If examining the cue costs 0.5 units, the net value becomes 2.35, below the original 2.4. If it costs 0.2 units, the net value is 2.65.

These results assume the cue is available before commitment, the payoff scale includes comparable costs, the underlying probabilities stay fixed and inspecting the cue doesn't otherwise change the situation. If the rival can notice the inspection and change equipment, the calculation no longer describes the entire interaction.

For a prototype, vary the time required to inspect a cue without changing its reliability. Record whether players notice it, understand it, and can act on it before commitment. Don't infer from the theoretical value that players will choose to inspect it. See [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions|expected value]] and [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model|Clarity]].
