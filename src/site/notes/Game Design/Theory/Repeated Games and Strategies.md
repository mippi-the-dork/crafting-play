---
{"dg-publish":true,"permalink":"/game-design/theory/repeated-games-and-strategies/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This page covers repeated games in mathematical game theory, followed by applications to repeated play, learning and long-term strategy.

If you expect to meet the same player tomorrow, a decision that earns you an advantage today may cost you tomorrow. That is a different design problem from simply playing the same level ten times. [[Game Design/Multiplayer Design/Social Systems and Player Behavior\|Social systems]] considers the relationships and obligations that can form around repeated play.

Repeated-game theory studies a sequence of interactions in which a stage game is played again. A stage game is the set of players, strategies and payoffs for one interaction. Strategies in the repeated game can depend on what happened in earlier rounds. What players can observe, whether they recognize each other and whether they expect to meet again all matter.

Replayability is a broader design concept. Retrying a platforming level may improve player skill, but it isn't automatically a repeated strategic game in the mathematical sense. Games where earlier choices change the rules, resources or state of later interactions may be better modeled as dynamic or stochastic games. Stochastic here means that some transitions involve chance.

## Understanding Repeated Games

The central question is how future consequences change the value of a decision now.

### Definition and Significance

A repeated game can have a fixed number of rounds, an unknown end, or an indefinitely continuing horizon. Payoffs can be summed across rounds or discounted so that later outcomes count less. A strategy describes how a player responds to relevant histories, not just what they do in the first round.

#### Repeated Game Dynamics

Consider two players who can share supplies or keep them. This is the same hypothetical prisoner's dilemma structure discussed in [[Game Design/Theory/Cooperative vs. Non-Cooperative Games\|Cooperative vs. Non-Cooperative Games]].

| A vs. B | B shares | B keeps |
|---|---|---|
| A shares | (3, 3) | (0, 5) |
| A keeps | (5, 0) | (1, 1) |

Keeping is better for each player regardless of the opponent's choice in one round. A and B keeping is the unique stage-game Nash equilibrium. Yet A and B sharing earns 3 each instead of 1.

In a repeated version, the same two players encounter this choice again. A player can choose to share when both have shared previously and switch to keeping if someone defects. Defection here means choosing the self-serving alternative to the cooperative action. The future consequences may make sharing worthwhile.

Conditions matter. With a known finite number of rounds, perfect observation and the usual common-knowledge rationality assumptions, backward induction gives keeping in every round as the unique subgame-perfect outcome for this stage game. Start with the last round, then work backward. Real people may still cooperate for other reasons, and finite repeated games with different stage equilibria can behave differently.

#### Long-Term Strategy Development

For an infinitely repeated game, suppose future rewards are discounted by a factor d that is at least 0 and less than 1. A value near 1 means future payoffs matter a lot relative to current payoffs.

Compare two strategies under perfect monitoring: cooperate while both have cooperated, then always defect after any defection (often called grim trigger).

- Continuing to share gives 3 + 3d + 3d² + ... = 3/(1-d).
- Defecting now gives 5, followed by 1 per round: 5 + d/(1-d).
- Sharing is at least as good as defecting when d is at least 0.5.

For d = 0.6, continuing cooperation is worth 7.5. A one-time deviation followed by the punishment gives 6.5. In this simple example the punishment is credible because keeping is a stage-game best response to keeping. Under the stated assumptions, both using grim trigger can be a subgame-perfect equilibrium for d ≥ 0.5. This is one possible equilibrium, not a prediction that everyone will cooperate.

Other history-dependent strategies include always cooperating, always defecting, and tit-for-tat (begin by cooperating, then copy the opponent's previous move). Tit-for-tat can respond to exploitation without requiring permanent punishment, but accidental mistakes can trigger alternating retaliation. Test what happens when observations are noisy or players disconnect.

The discounted payoff comparison uses the same matrix and perfect-monitoring assumptions. The bars show continued sharing, the line shows a one-time deviation followed by keeping. Each value is a hypothetical total over an infinite horizon, not data about players.

| Discount factor d | Continue sharing | Deviate once |
|---:|---:|---:|
| 0 | 3 | 5 |
| 0.25 | 4 | 5.3333 |
| 0.5 | 6 | 6 |
| 0.75 | 12 | 8 |

```mermaid
xychart-beta
    title "Discounted payoffs"
    x-axis "Discount factor" [0, 0.25, 0.5, 0.75]
    y-axis "Payoff" 0 --> 14
    bar [3, 4, 6, 12]
    line [5, 5.3333, 6, 8]
```

The threshold above belongs to this payoff matrix. Don't use it as a universal tuning target.

For a symmetric prisoner's dilemma, let T be the temptation payoff for defecting against cooperation, R the reward for mutual cooperation, P the punishment payoff for mutual defection and S the payoff for cooperating against defection. Assume T > R > P > S, perfect observation and no rewards outside the modeled rounds. Comparing R/(1 - d) with T + dP/(1 - d) gives the grim-trigger condition

$$
d\geq\frac{T-R}{T-P}
$$

If the game instead continues after each round with a constant probability q independent of the players' actions, and the players discount any next-round payoff by a factor b, the effective discount factor is d = qb. For q = 0.8 and b = 0.75, d = 0.6, which satisfies the condition in the sharing example. This assumes risk-neutral expected payoff accounting and d < 1. Don't use continuation rules to pressure people into staying in a session.

### Impact on Player Behavior

Players can learn mechanics, infer other people's strategies or change relationships over time. These are different processes. A better understanding of an opponent may change choices even if the payoff structure stays constant.

#### Learning and Adaptation

In Dark Souls, a player can learn an enemy's attack timing from failed attempts. In StarCraft, repeated matches can help a player compare build orders. Portal introduces mechanics through puzzles that require increasingly involved use of them. In League of Legends, players can review the consequences of a failed engagement.

Those are examples of learning through repeated play. Formal repeated-game effects require attention to how the strategic interaction and history affect choices. A tutorial that teaches the next puzzle is not itself a repeated-game model.

#### Reputation and Trust Building

In [Among Us](https://www.innersloth.com/games/among-us/), the classic mode assigns impostor and crewmate roles. A group playing several matches together may remember how someone acted in previous matches, even though their roles can change. This is a possible social effect, not an assertion that the game measures trust. In Civilization, players may remember whether an ally kept an agreement. In Dota 2, teammates may learn each other's preferred roles if they play together again.

Persistent identities and reliable history make reputation possible. Anonymous matchmaking and changing opponents can weaken direct reputation effects. Community reputation can extend beyond a single opponent, but also creates risks of harassment, mistaken identification and exclusion. Design reporting and appeal systems with moderation rather than turning player suspicion into punishment.

## Analyzing Strategy and Decision-Making

Ask whether past events give players useful information, change available actions, or create future incentives. Don't treat those mechanisms as interchangeable.

### Influence of Previous Outcomes

A previous outcome can reveal an opponent's habits, provide evidence about a tactic or change the current state of the game.

#### Strategy Adjustment Based on Outcomes

A Civilization player may revisit the cost of war after losing units and trading opportunities. A StarCraft player may alter a production sequence after discovering it leaves them vulnerable. In The Sims, repeated play may teach someone how to manage time, needs and resources more efficiently.

The last example is mostly learning and state management. Within a strategy campaign, prior actions can alter capabilities, so the game may not be a sequence of identical stage games.

#### Predicting Opponent Behavior

A chess player may study another player's preferred openings. A Poker player may remember betting patterns from earlier hands, though cards are random and stack sizes can change. A League of Legends team may examine opponents' preferred champions and approaches.

Avoid treating one previous choice as a reliable prediction. In a competitive game, someone may deliberately vary their behavior. Mixed strategies use probabilities over choices, while empirical opponent modeling estimates patterns from evidence. A designer should distinguish the two.

### Game Design Considerations

Decide what you want players to learn and how the next session is affected. Repeating the same challenge can support mastery. Keeping everything unpredictable can make useful learning impossible.

#### Balancing for Repeated Play

Use variety where it creates different decisions, rather than simply creating more content.

| Example | Repeated-play feature | Design question |
|---|---|---|
| [No Man's Sky](https://www.nomanssky.com/about/) | Procedurally generated places to explore | Do variations create new opportunities, or repeat the same decision? |
| Tetris and Candy Crush Saga | Increasing demands or varied puzzle layouts, depending on mode and level | Can players apply prior knowledge to the next challenge? |
| Left 4 Dead | AI Director changes encounter pacing and population | Are players given time to recover, and can they still understand the threats? |
| Civilization | Different civilizations, maps and strategies | Are several approaches worth exploring under different conditions? |

A director system is not automatically a game-theoretic opponent. The Left 4 Dead example concerns dynamic pacing, not a claim that the system calculates optimal strategies or scales difficulty directly based on player skill.

#### Feedback Mechanisms

Feedback turns a repeated attempt into an opportunity to learn. Give a player enough information to understand why the action worked.

- Immediate feedback in Call of Duty and many RPGs includes damage information, hit cues, health indicators and objective status. Which of those are exposed depends on the title and mode.
- Post-match information in League of Legends and Dota 2 can help players examine builds, objectives and performance. Numbers need context.
- Tutorial progression in The Legend of Zelda games and Portal can prepare players to recognize more complex variations of familiar rules.
- Minecraft communities share creations, approaches and lessons. Community tools support learning without needing to be part of the formal stage game.

See [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|Mastering Clear Action Feedback]] and [[Game Design/Frameworks & Models/DORK Model/Progression Transparency\|Progression Transparency]] for feedback design.

## Examples of Repeated Game Strategies in Popular Games

The games below illustrate different kinds of repeated play. Some allow direct repeated-game analysis when the same players meet under sufficiently stable rules. Others primarily illustrate learning, dynamic state or replayability.

### Games with Effective Repeated Play Dynamics

| Game | What players may learn or change | Modeling caution |
|---|---|---|
| Counter-Strike series | Opponent tendencies, routes and economy decisions | Rounds can carry equipment and cash across them. |
| Mario Kart series | Courses, timing and item decisions | Item uncertainty and race modes change the model. |
| Dota 2 and League of Legends | Team strategies and character interactions | Matchmaking and drafts often change players or rules. |
| Dark Souls series | Attack timing and navigation | Practice against a scripted system is not necessarily a multi-player repeated game. |
| Rainbow Six Siege | Operator choices, destructible spaces and routes | Different maps, objectives and operators change the stage. |
| Hearthstone | Deck construction and opponent patterns | Hidden information and changing decks matter. |
| Fortnite | Positioning, map knowledge and loot decisions | Seasons, modes and participants can change. |
| Chess | Openings and opponent preferences | A sequence of matches can support history-dependent choices. |
| Call of Duty: Warzone | Positioning, equipment and squad coordination | Rules, modes and maps vary. |
| Among Us | Communication, deception and recurring group behavior | Roles are typically reassigned between games. |
| StarCraft II | Build orders, scouting and responses | Economy changes within a match. |
| Rocket League | Team rotations, timing and reads | Different team compositions alter interactions. |
| Street Fighter series | Opponent reads and tactical adaptations | Match formats and carryover effects vary. |
| Civilization series | Diplomacy, resource management and war | Evolving state makes a dynamic model useful. |

### Analysis of Repeated Game Strategies

Compare the information that persists with the information that resets. A repeated match with a fresh state is different from a campaign where every choice changes the next encounter.

#### Risk Management in Poker

Poker illustrates strategic interaction under hidden information. Opponents may vary their actions to avoid becoming predictable, and observed patterns can affect later decisions. Memory is useful only if the evidence is relevant. Cards, players, rules and chip stacks can change from hand to hand.

A model of repeated hands with fixed stakes and identical players is a simplification. A tournament with changing stacks, blinds and elimination is a changing-state problem. The example is about how designers represent information and incentives, not gambling advice.

#### Economic Strategies in StarCraft

In StarCraft, allocating minerals and gas to economy, units and technology affects later choices. Investing in expansion can improve future income while leaving fewer resources for immediate defense.

Scouting changes what a player knows about an opponent. If the player sees an early production structure, they may revise a build order rather than follow a rigid plan. The ability to respond depends on the available time, resources and information.

Within a match, investments alter the state and payoffs. Across repeated matches, players may learn to predict opponents. Test whether scouting has a meaningful cost and whether the game provides enough response time for the information to be useful.

## Best Practices for Designing Repeated Games

Design for useful return visits and understandable strategic changes. Not every game needs indefinite replayability or a recurring relationship between players.

### Creating Engaging Repeated Play Experiences

Identify why someone would want another attempt: mastery, discovery, social play, expression or another objective. Avoid assuming that repetition is itself a reward.

#### Variability and Freshness

Procedural environments in No Man's Sky, alternative story outcomes in Until Dawn, run variation in Hades and The Binding of Isaac, and day-night cycles in Minecraft all vary how a player might approach the next task. None guarantees a unique or enjoyable session.

Randomize variables that affect decisions. Preserve enough consistency for players to build expertise. If changing weather removes a viable route, give players a way to recognize the change and respond.

#### Reward Systems for Long-Term Play

Unlocks can introduce new strategies, ranks can show relative performance, and cosmetic rewards can support expression. Examples include rankings and achievements in some Call of Duty modes and cosmetic systems in Fortnite.

Check whether rewards encourage learning or merely encourage more hours. Don't punish players for taking a break. If power unlocks affect competition, evaluate advantages for new and returning players separately.

#### Balancing for Skill Disparity

Matchmaking can group players by estimated skill where appropriate. It also has to consider latency, queue time, population and party restrictions. Games like League of Legends and Dota 2 involve additional team-level considerations.

Adjustable AI difficulty and practice modes can help learners. Handicaps can support mixed-ability private play if their rules are clear. Separately test formal competitive settings where consistent rules matter.

### Encouraging Strategic Depth

Give players a reason to reconsider a choice when the situation changes. A large decision tree isn't automatically deep.

#### Complex Decision Trees

Branching choices in Life is Strange, strategic planning in Civilization and XCOM, consequential narrative decisions in The Witcher 3, and risks in Dark Souls all involve decisions with later effects. These do not automatically qualify as repeated games.

For a formal model of a changing-state decision, identify which state variables carry forward, what information is observed and how each action alters future options. [[Game Design/Frameworks & Models/DORK Model/Narrative Branching\|Narrative Branching]] discusses the production cost of alternate story paths.

#### Player Feedback and Analytics

Use replays, post-match statistics and immediate feedback to support learning. Examples include Dota 2 and League of Legends stats, Call of Duty HUD cues, and replay review in Counter-Strike: Global Offensive. Minecraft community discussion can help players discover different approaches.

For a prototype, run the same two-player supply-sharing problem under two conditions:

| Condition | Change | Observe |
|---|---|---|
| A | One encounter with an anonymous partner | Sharing, keeping and stated reasons |
| B | Several encounters with the same recognizable partner | Whether past behavior affects later choice, and when cooperation breaks |

Keep rewards and task rules fixed. If you add a reputation score or persistent resources at the same time, you won't know which variable caused the change. Record the expected horizon, what each player can observe, and the differences between player reports and the payoff prediction. Use that evidence to decide what to change next. [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook\|Concept Stress-Test Workbook]] provides a way to record assumptions and tests.

In actual multiplayer design, cooperation depends on communication, state and context as well as the payoff model. See [[Game Design/Social and Community Systems Design/Interdependence and Shared Agency\|Interdependence and Shared Agency]] and [[Game Design/Social and Community Systems Design/Sportsmanship and Competitive Social Design\|Sportsmanship and Competitive Social Design]].

## What happens when a punishment is triggered by mistake?

A strategy that never forgives a defection is easy to describe. It can also react badly to unreliable information.

Suppose two players in the earlier sharing game cooperate every round, but one monitoring system has a 10% chance per round of incorrectly reporting a defection. Assume these errors are independent. Under a permanent punishment policy, the first false report ends cooperation.

| Rounds completed | Chance of no false report |
|---:|---:|
| 1 | 90% |
| 5 | 59.0% |
| 10 | 34.9% |
| 20 | 12.2% |

The probability of avoiding a false report for n rounds is 0.9 raised to the power n. Even though each round has a low chance of error, the permanent penalty becomes increasingly likely to trigger over time.

```mermaid
xychart-beta
    x-axis "Rounds" [1, 5, 10, 20]
    y-axis "No false report (%)" 0 --> 100
    bar [90, 59, 34.9, 12.2]
```

This is a model of an unreliable observation process, not a prediction of player misconduct. In a multiplayer prototype, a missed contribution could come from lag, a misunderstanding or an intentional choice. If the game treats all three the same way, the rule may punish players who are trying to help.

Compare a permanent penalty, a temporary penalty and an opportunity to repair the relationship. Record how often cooperation resumes after an error and whether people can exploit the repair rule. See [[Game Design/Social and Community Systems Design/Social Design Practice Exercise\|social design practice exercise]] and [[Game Design/Mathematics for Game Designers/Probability and Random Events\|probability]].

## Compare an immediate gain with continued cooperation

Suppose two fictional traders can both earn 3 credits per round by honoring an agreement. Breaking the agreement earns 5 credits once, after which the other trader refuses to deal and both earn 1 credit per round.

If both players value each future round equally and there are $n$ rounds remaining, including the current round, the two possible returns to the first trader are

$$
V_{honor}=3n
$$

$$
V_{break}=5+(n-1)
$$

| Rounds remaining | Honor | Break |
|---:|---:|---:|
| 1 | 3 | 5 |
| 2 | 6 | 6 |
| 3 | 9 | 7 |
| 5 | 15 | 9 |

```mermaid
xychart-beta
    x-axis "Rounds" [1, 2, 3, 4, 5]
    y-axis "Credits" 0 --> 15
    line [3, 6, 9, 12, 15]
    line [5, 6, 7, 8, 9]
```

The faster-growing line is honoring the agreement. The lines meet at two rounds. This is a comparison under a declared response policy, not a proof of an equilibrium. If traders can easily find new partners or don't know who broke the agreement, retaliation may not be a feasible response.

> [!TIP] Test the final exchange
> If a player has nothing to gain from future cooperation, breaking the agreement may become attractive. Check whether your reputation, matchmaking or persistence rules create the future consequence you're assuming.

## Does knowing the final round change the strategy?

The earlier comparison between honoring and breaking an agreement assumed a particular punishment policy. What if both players are free to choose their strategies anew, including whether to carry out that punishment?

Consider a fictional two-player trading game. Each round, both choose simultaneously and observe the result before the next round. The payoffs are transferable credits, and players maximize their own total credits.

| A / B | Honor | Break |
|---|---:|---:|
| Honor | (3, 3) | (0, 5) |
| Break | (5, 0) | (1, 1) |

Breaking is strictly dominant in the one-round game: it earns more regardless of the other player's action. The pair would earn more together by honoring, but each has an individual incentive to break.

Now play exactly three identical rounds, with no reward outside these rounds, common knowledge of payoffs and rationality, and no binding agreements.

| Round | Reasoning |
|---|---|
| 3 | No future round remains, so both prefer breaking. |
| 2 | Round 3 play can't credibly change to honoring as a reward for good behavior. Both prefer breaking now. |
| 1 | The same reasoning applies to round 2. Both prefer breaking. |

Backward induction predicts breaking in all three rounds in the subgame-perfect equilibrium. The total is three credits per player rather than the nine each would receive if they both honored throughout.

This result concerns a finite repetition of this specific game with a unique stage-game equilibrium. It doesn't say that people never cooperate on the final round of a real game. They may care about their reputation outside the match, enjoy helping others, have incomplete information about their partner or value something beyond credits.

### Change the last decision rather than hiding it

Try adding an individual settlement bonus of three credits for honoring in the final round, regardless of what the other player does. In that round the honor payoffs become 6 against honor and 3 against break. The break payoffs remain 5 and 1 respectively. Honoring now strictly dominates breaking in the final round.

Does this fix the first two rounds? Not by itself. The settlement bonus doesn't depend on the earlier history, so the same backward reasoning still predicts breaking in the first two rounds.

A different feature could make the final reward contingent on both players' recorded fulfillment of an earlier commitment. Model the accounting and what players can observe before selecting a bonus. The reward needs to matter when someone is deciding whether to defect, not merely after they have committed.

> [!TIP] Run a final-round playtest
> Play the same three exchanges under three conditions: known final round, an uncertain continuation, and a known final round with a history-dependent settlement reward. Tell people the actual continuation rule. Compare choices immediately before the end and ask what they expected from their partner.

An uncertain continuation is not the same as an infinite guaranteed session. A designer must also consider real session length, opt-outs and the player's ability to leave.

See [[Game Design/Theory/Nash Equilibrium#A threat can appear stable until someone tests it|subgame perfection]] and [[Game Design/Multiplayer Design/Multiplayer Session Design|session design]].

## Further Reading

- Osborne, Martin J., and Ariel Rubinstein (1994). [*A Course in Game Theory*](https://mitpress.mit.edu/9780262650403/a-course-in-game-theory/). MIT Press. See chapter 8, including the treatment of infinitely and finitely repeated games. The [authors' book site](https://www.economics.utoronto.ca/osborne/cgt/) provides authorized electronic access and a [table of contents](https://www.economics.utoronto.ca/osborne/cgt/TOC.html). See sections 8.3 and 8.9 for definitions and discounted subgame-perfect equilibrium. For a more introductory treatment, see Osborne's [introductory textbook contents](https://www.economics.utoronto.ca/osborne/igt/toc.html), sections 14.8 and 15.2.
- Axelrod, Robert (1984). *The Evolution of Cooperation*. Basic Books. The [author’s research archive](https://public.websites.umich.edu/~axe/CC/ECHome.html) provides related materials and the second tournament rules. See also his original tournament paper, [*Effective Choice in the Prisoner’s Dilemma*](https://doi.org/10.1177/002200278002400101) (1980). Results depend on the tournament rules and submitted strategies. The [author's retrospective commentary](https://public.websites.umich.edu/axe/research/ECCitationClassic.htm) explains the motivation for the computer tournament; the [research archive](https://public.websites.umich.edu/~axe/archives.html) includes second-round strategies. Neither establishes how players will behave in a particular multiplayer game.
- Flood, Merrill M. (1952). [*Some Experimental Games*](https://www.rand.org/pubs/research_memoranda/RM789-1.html). RAND Research Memorandum RM-789-1-PR. Early experimental work on strategic interaction.
- Valve. [*The AI Systems of Left 4 Dead*](https://cdn.fastly.steamstatic.com/apps/valve/2009/ai_systems_of_l4d_mike_booth.pdf) (Michael Booth, AIIDE 2009). See the account of dramatic pacing and the AI Director.

The game examples are design interpretations. Specific rules and features vary by edition and mode.

## Distinguish a remembered interaction from a repeated strategic game

A player encounters a different anonymous teammate in each match. The activity repeats, but a strategy that punishes a particular teammate in the next match may not be implementable because the same participant is unlikely to return.

A persistent group can support different incentives because participants may anticipate future interactions with one another. A reputation system can also carry information between encounters, but it introduces questions about accuracy, visibility and recovery from mistakes.

Before applying a repeated-game model, specify who interacts again, what they observe and whether future actions can depend on the relevant history. Don't assume that a long-running game creates the same incentives as an indefinitely repeated interaction between fixed participants.

See [[Game Design/Social and Community Systems Design/Reputation and Commendation Systems|reputation]] and [[Game Design/Social and Community Systems Design/Guilds and Persistent Communities|persistent communities]].

## A temporary punishment needs to change the original decision

Return to the supply-sharing game with mutual cooperation worth 3, unilateral defection against cooperation worth 5, and mutual defection worth 1. Suppose a detected defection triggers exactly k rounds of mutual defection before the players resume cooperation. Assume perfect monitoring, a constant discount factor d, and an indefinite horizon.

Compare cooperating now with defecting once and then following the prescribed recovery policy. The immediate gain from defecting is 2. During each punishment round the player loses 2 relative to uninterrupted cooperation. The discounted loss from those k rounds is:

$$
L_k=2\sum_{j=1}^{k}d^j
$$

At d = 0.75, the comparison becomes:

| Punishment rounds | Discounted loss | Immediate gain | Is this one-time deviation profitable? |
|---:|---:|---:|---|
| 1 | 1.5 | 2 | Yes |
| 2 | 2.625 | 2 | No |
| 3 | 3.46875 | 2 | No |

This is an incentive check for a deviation during cooperation, not by itself a complete equilibrium proof. A full strategy must specify what happens if someone deviates during punishment, and what happens when a new violation occurs during recovery. Under the original stage payoffs, keeping is a best response to keeping, but the continuation rules can introduce additional incentives.

A longer punishment is not automatically a better design. The earlier false-report example shows why permanent punishment can be costly when observations are unreliable. In your prototype, separately measure whether the consequence discourages intentional defection, whether innocent players can recover, and whether the next useful opportunity to cooperate is readable. Keep the actual session exit available regardless of the modeled incentive.

See [[Game Design/Social and Community Systems Design/Reputation and Commendation Systems|reputation systems]] and [[Game Design/Theory/Nash Equilibrium#A threat can appear stable until someone tests it|credible threats]].
