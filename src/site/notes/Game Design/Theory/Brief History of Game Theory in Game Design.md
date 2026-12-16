---
{"dg-publish":true,"permalink":"/game-design/theory/brief-history-of-game-theory-in-game-design/","dg-note-properties":{}}
---

> **Status: Needs Polish.** The historical notes and design examples are a starting point for study. Several early chronology entries still require primary-source review.

Game theory didn't start as a way to make video games. It developed through problems in law, mathematics, economics and biology. Those problems give us useful tools for analyzing choices in games today.

This timeline follows two threads: the history of mathematical [[Game Design/Theory/Game Theory\|Game Theory]] and examples of strategic interaction in video games. A game can illustrate a theory without its developers having deliberately used that theory.

## The Convergence of Game Theory and Video Game Design

A designer and a game theorist can look at the same system and ask different questions. The designer might ask whether trading resources creates interesting decisions. The theorist might ask whether players have an incentive to honor a trade agreement. Neither question replaces the other.

## The Evolutionary Path of Game Theory in Gaming

The early mathematical work addresses specific problems, such as dividing an estate or choosing an unpredictable move in a card game. Later research gives us models for multiple players, incomplete information, bargaining and interactions that repeat over time. The video game examples below show where these ideas can help us reason about play.

## The Impact of Game Theory on Game Design

Start with a real design problem. What can each player do, what does each player know, and what do they stand to gain or lose? [[Game Design/Theory/Game Theory in Video Game Design - An Overview of Importance\|Game theory in video game design]] explains how to build a small model without confusing its predictions with the results of a playtest.

## Through the Years: Chronology of Game Theory

The chronology by Paul Walker (2012 version), listed in Further Reading, provides a useful starting point for reading the history of the field. The examples and explanations below include later developments and applications to design.

### Ancient to 1700s: Early Strategic Concepts

Long before mathematical game theory existed, people had to decide how to settle competing claims and share limited resources.

#### Late Antiquity: The Babylonian Talmud and the Marriage Contract Problem

The Babylonian Talmud preserves discussions of Jewish law, including a problem involving claims on an estate that cannot pay everyone in full. Its compilation took place over several centuries in late antiquity.

#### The Talmudic Marriage Contract Problem

Three marriage contracts give three wives claims of 100, 200 and 300 units against a deceased husband's estate. The total claim is 600, but the available estate is smaller.[^bankruptcy]

| Estate | First claim (100) | Second claim (200) | Third claim (300) |
|---:|---:|---:|---:|
| 100 | 33 1/3 | 33 1/3 | 33 1/3 |
| 200 | 50 | 75 | 75 |
| 300 | 50 | 100 | 150 |

Notice how the allocation rule changes with the available resources. Equal shares work for the smallest estate, while the largest case uses proportional shares. The middle case doesn't follow either simple rule.

#### Modern Interpretation as Cooperative Game Theory

Robert Aumann and Michael Maschler showed in 1985 that the allocations correspond to the nucleolus of an appropriately constructed bankruptcy game. The nucleolus is a solution concept that compares the shortfalls of every possible coalition. It minimizes the largest shortfall first, then the next largest, and so on, subject to the allocation constraints.

For a designer, think of a guild splitting an insufficient reward among members with competing claims. [[Game Design/Theory/Cooperative vs. Non-Cooperative Games\|Cooperative game theory]] gives us tools for checking whether a proposed split is stable or how it treats competing groups. A mathematical allocation doesn't tell us on its own whether players will consider it fair.

### 1700s: The Beginnings of Mathematical Strategy

Card games gave mathematicians a small, manageable setting in which both chance and an opponent's decisions mattered.

#### 1713: Waldegrave's Contribution to Game Theory

A solution attributed to Waldegrave appears in correspondence from 1713 concerning the card game Le Her. Historical accounts differ on details of Waldegrave's identity, so treat the first-name attribution with care.

#### Waldegrave and the Card Game "le Her"

In Le Her, two players decide whether to keep or exchange cards under specific rules. At certain card values, always making the same choice leaves a player open to an opponent's best response. The question is how often to make each choice.

#### The First Known Minimax Mixed Strategy Solution

Waldegrave's solution is commonly cited as an early example of a minimax mixed strategy. A mixed strategy is a probability distribution over pure strategies, not simply reacting differently whenever you feel like it. In a zero-sum game, the minimax approach protects a player against the opponent's most damaging response.

#### Impact and Recognition

This was a solution to a particular game, not a general minimax theorem. For a modern example of the same reasoning, a dueling game might make it costly to always attack from one direction. The defender can exploit that pattern. See [[Game Design/Theory/Zero-Sum and Non-Zero-Sum Games\|zero-sum games]] for the formal assumptions.

### 1800s: Economic Models and Evolutionary Theory

Economics and biology introduced problems in which the payoff from a choice depends on what other participants do.

#### 1838: Augustin Cournot's Economic Theories

In *Researches into the Mathematical Principles of the Theory of Wealth* (1838), Augustin Cournot modeled competition between two producers. Each firm chooses how much to produce, and its profit depends on both firms' output through the market price.

A Cournot equilibrium occurs when each firm's output is a best response to the other's. This is a specific example of what we now call a [[Game Design/Theory/Nash Equilibrium\|Nash equilibrium]], more than a century before Nash's general formulation. Cournot didn't invent the modern term or the general theory.

#### 1871: Charles Darwin and Evolutionary Game Theory

Charles Darwin discussed sex ratios and selection in *The Descent of Man* (1871). The idea that the success of a reproductive strategy can depend on how common alternatives are is relevant to later evolutionary reasoning. The modern sex-ratio argument and formal evolutionarily stable strategies were developed later.

John Maynard Smith and George R. Price formalized the evolutionarily stable strategy (ESS) idea in *The Logic of Animal Conflict* (1973). An ESS resists invasion by sufficiently rare alternative strategies under the model's conditions.[^ess] This is different from saying that a strategy is permanently unbeatable in every situation.

Consider a competitive game's population of builds. If a build is everywhere, a good counter to it may become more valuable. That's an analogy to frequency-dependent payoffs, not evidence that a game's build distribution will necessarily reach an ESS.

### Late 1800s and Early 1900s: Foundational Theories

Work on exchange and chess helped establish mathematical ways to think about agreements and plans that respond to future moves.

#### 1881: Francis Ysidro Edgeworth's "Mathematical Psychics"

In *Mathematical Psychics* (1881), Francis Ysidro Edgeworth studied exchange and bargaining. His contract curve represents allocations where parties cannot improve one person's position without worsening another's, under the assumptions of the exchange model. The modern Edgeworth box is a useful way to visualize these allocations.

Efficiency and fairness are separate questions. Two guild members might reach an efficient trade of crafting materials even if one member thinks the split is unreasonable.

#### 1913: Ernst Zermelo and Zermelo's Theorem

Ernst Zermelo's 1913 paper addressed mathematical questions about chess, including when a player can force a win. The modern result often associated with his name says that in a finite deterministic two-player game with perfect information and win/draw/loss outcomes, one side can force a win or both sides can guarantee at least a draw.

Historical accounts distinguish Zermelo's original results from this later textbook formulation. The existence of such a strategy doesn't identify it, establish which chess outcome is correct, or make the strategy cheap to compute.

#### Contribution to the Evolution of Game Theory

Edgeworth's bargaining problem and Zermelo's chess problem illustrate two different questions. In one, which allocations can people agree on? In the other, what can one player guarantee against every response? Keep those questions separate when choosing a model.

### 1920s-1930s: Formalization of Game Theory

The next publications made the language of strategy, probability and bargaining more formal.

#### 1921-27: Emile Borel's Contributions to Game Theory

Between 1921 and 1927, Emile Borel published work on games and mixed strategies, including solutions for some zero-sum games. A pure strategy specifies what a player will do in every situation in which that player needs to act. A mixed strategy randomizes over those full plans. In a one-move game, that reduces to randomizing over available actions.

Borel obtained results for limited classes of games. The general finite two-player zero-sum result came with von Neumann's work.

#### 1928: John von Neumann's "On the Theory of Games of Strategy"

John von Neumann proved the minimax theorem for finite two-player zero-sum games in 1928. With mixed strategies allowed, the largest payoff the maximizing player can guarantee equals the smallest upper bound the minimizing player can impose. This shared number is the value of the modeled game. The original German paper is *Zur Theorie der Gesellschaftsspiele* ([Springer publication and purchase record](https://link.springer.com/article/10.1007/BF01448847)). The English title above refers to a later translation.

Don't apply the theorem unchanged to non-zero-sum games. A resource trade in which both players gain, for instance, doesn't have the same opposing-payoff structure.

#### 1930: F. Zeuthen's "Problems of Monopoly and Economic Warfare"

Frederik Zeuthen examined bargaining in *Problems of Monopoly and Economic Warfare* (1930). His approach compares each party's willingness to risk a breakdown rather than accept the other party's terms. It anticipates ideas associated with later bargaining solutions.

When designing negotiations, ask what happens when agreement fails. A player with a safe fallback option may have a very different incentive to compromise from one who stands to lose everything.

### 1940s-1950s: Game Theory Expansion

Game theory developed into a more organized field, with explicit mathematical models and laboratory experiments.

#### 1944: John von Neumann and Oskar Morgenstern's "Theory of Games and Economic Behavior"

Von Neumann and Morgenstern's *Theory of Games and Economic Behavior* (1944) established a broad mathematical framework for studying strategic interactions and their economic applications. It covers utility, strategies, expected outcomes, zero-sum games and coalition-based analysis. The framework makes assumptions explicit rather than claiming to predict every human choice. Princeton University Press offers a [commemorative edition for purchase](https://press.princeton.edu/books/paperback/9780691130613/theory-of-games-and-economic-behavior).

#### 1950-1951: John Nash's "Non-Cooperative Games"

Nash introduced his equilibrium result in [*Equilibrium Points in N-Person Games*](https://doi.org/10.1073/pnas.36.1.48) (1950) and developed non-cooperative games in his 1950 doctoral thesis. The journal paper, *Non-Cooperative Games*, was published in 1951. The bibliographic entry in Further Reading identifies the publication.

A [[Game Design/Theory/Nash Equilibrium\|Nash Equilibrium]] is a strategy profile where no player can improve their own expected payoff by changing strategy alone, given the other players' strategies. Every finite game has at least one Nash equilibrium when mixed strategies are available.

A Nash equilibrium needn't be fair, efficient or unique. It's a stability concept under specified assumptions. Learn how these models differ from coalition-based approaches in [[Game Design/Theory/Cooperative vs. Non-Cooperative Games\|Cooperative vs. Non-Cooperative Games]].

#### 1952: Merrill M. Flood's "Some Experimental Games"

Merrill Flood and Melvin Dresher conducted an experiment in 1950 involving the payoff structure now associated with the Prisoner's Dilemma. Flood reported experimental games in a 1952 RAND memorandum, [*Some Experimental Games*](https://www.rand.org/pubs/research_memoranda/RM789-1.html), followed by a 1958 journal publication of the same title.[^flood]

The dilemma highlights a conflict between individual incentives and collective outcomes. Both players can be better off if both cooperate, even though defection is individually advantageous regardless of the other's action in the standard one-shot game. [[Game Design/Theory/Repeated Games and Strategies\|Repeated games]] explain why future interactions can change the incentives.

#### 1956: Melvin Dresher's "Theory of Games of Strategy"

Dresher helped develop mathematical and experimental work on games at RAND. [*Theory of Games of Strategy*](https://www.rand.org/pubs/papers/P994.html) is a 1956 RAND paper (P-994), available through RAND's public archive.

His connection to the Prisoner's Dilemma is especially relevant to the study of cooperation under individual incentives. That doesn't make the dilemma a formal cooperative game, and the paper shouldn't be cited as the origin of coalition theory. For mathematical coalition analysis, start with von Neumann and Morgenstern and the later work of Lloyd Shapley.

### 1960s: Empirical Studies and Applications

Researchers increasingly compared mathematical predictions with decisions people actually made in controlled experiments.

#### 1960: Lester B. Lave's "An Empirical Description of the Prisoner's Dilemma Game"

Lester B. Lave's 1960 RAND report, *An Empirical Description of the Prisoner's Dilemma Game*, investigates this problem experimentally. His later journal article, *An Empirical Approach to the Prisoners' Dilemma Game*, appeared in 1962 ([publisher record](https://academic.oup.com/qje/article-abstract/76/3/424/1886515)). These are distinct bibliographic entries. An authorized public copy of the 1960 report hasn't been verified, so its bibliographic entry is retained without a download link.

#### Background on Lester B. Lave

Lave was an economist whose research used empirical methods, including work in environmental and energy economics. Here the relevant contribution is his study of strategic behavior.

#### The Significance of "An Empirical Description of the Prisoner's Dilemma Game"

The dilemma gives us a clear prediction under specified payoff and rationality assumptions. Experiments give us evidence about what people actually choose. Cooperation, conflict, expectations and prior interactions can affect observed behavior. Don't assume a particular experimental finding without checking the conditions and data.

#### Contribution to Game Theory and Economics

Designers face a similar problem when players ignore an apparently optimal option. Maybe they misunderstand the payoff, value their social reputation more than a reward, or expect to play together tomorrow. Use a model to identify the assumption, then run a playtest that can distinguish those explanations.

### 1970s-1980s: Game Theory in Video Game Design

As video games became more widespread, their mechanics offered more settings for studying choice and competition.

#### Introduction of Strategy Elements in Early Video Games

The following games are illustrations of strategic concepts. Their inclusion isn't a claim that their developers used formal game-theoretic models during production.

#### Pong and the Emergence of Competitive Strategy

Pong (1972) pits two players against each other in a simple paddle-and-ball contest. Paddle positioning, angles and anticipating the opponent create decisions even with a very small action set. A designer can model the opposing interests of the players without claiming that the full physics system reduces to a simple payoff matrix.

#### Space Invaders and the Evolution of Strategy in Gaming

Space Invaders (1978) asks a solo player to manage movement, timing, cover and targeting as the enemy formation advances. The player makes meaningful tactical decisions, but the scripted alien behavior isn't evidence of a strategic opponent using game-theoretic reasoning. Planning against fixed rules is different from planning against an agent choosing a best response.

#### Broader Implications for Video Game Design

The difference matters when analyzing a game. If an opponent cannot change its attack policy in response to you, a pattern may simply be solvable. If another player can anticipate and punish your choice, the solution depends on both players' plans.

### 1990s: Rise of Strategy-Based Video Games

Strategy games provided more room for long-term plans, diplomacy and asymmetric competition.

#### Civilization: A Strategic Evolution in Gaming

Civilization (1991) lets players invest in military, economic and technological development while dealing with competing civilizations. Resource allocation alone is an optimization problem. Diplomacy becomes a strategic interaction when another player evaluates whether to cooperate, trade or attack based on your choices.

A useful model isolates one decision, such as whether two neighbors should honor a peace agreement, instead of trying to put the entire game into a payoff table.

#### StarCraft: Strategic Complexity in Real-Time

StarCraft (1998) gives Terran, Zerg and Protoss different tools and timings. Balance doesn't mean that every unit has an equivalent in every faction. Scouting, production choices and counterplay change the expected value of an opening.

An equilibrium analysis would require defining available strategies, information, payoffs and assumptions about opponents. A popular build order, balanced win rates, or repeated strategic adaptation isn't sufficient evidence of a Nash equilibrium.

### 2000s: Online Gaming and Complex Dynamics

Online worlds make the same players interact across many sessions. Decisions can affect reputation, trade and access to future groups.

#### World of Warcraft and the Expansion of MMOs

World of Warcraft (2004) brings PvE (player versus environment), PvP (player versus player), player-run guilds and trading into a persistent world. A raid group shares an objective, but members may still disagree about loot, schedules and who takes responsibility for a difficult role.

#### Game Theory Applications in World of Warcraft

Consider an auction house seller setting a price. The profitable choice depends partly on the prices other sellers choose and what buyers value. In a guild, members may agree to share scarce resources to support the next raid. A player's willingness to uphold that plan may depend on the prospect of future raids.

These are different modeling problems. A market can be modeled as strategic competition. Binding agreements over joint rewards fit a coalition model. Trust without binding enforcement can be analyzed through individual incentives and repeated interaction.

#### Broader Implications for Gaming and Game Theory

Persistent worlds can provide valuable data about social and economic behavior, but their rules affect who participates, which actions are visible and what can be measured. Players of an MMO aren't automatically representative of people outside the game. Nor does collaboration in a raid by itself establish a formal cooperative game.

### 2010s: Behavioral Insights in Gaming

Competitive multiplayer games give designers a setting where balance, coordination, learning and changing strategies interact.

#### League of Legends: Strategic Complexity and Balance

League of Legends launched in 2009. Champion choices, team composition, lane matchups and item choices affect the value of each player's strategy.

Players don't simply pick the strongest champion in isolation. A team may need a way to start a fight, protect an ally or respond to an opponent's composition. Competitive teams study the evolving meta, meaning the patterns of play and counterplay that players currently favor. A meta can change after a patch, or because players discover a new tactic.

#### Dota 2: Advanced Strategy and Game Theory Application

Dota 2 (2013) offers similar modeling opportunities through hero drafts, item builds and decisions during a match. An item that looks weak in aggregate might be extremely useful in a specific matchup.

Test balance across contexts, not just across global averages. A high-level competitive scene may reveal a dominant tactic that is rarely executed successfully in ordinary matches. This is a question about incentives, execution difficulty and available counters, not necessarily an equilibrium calculation.

#### Broader Implications for Gaming

For both games, the design task is to preserve meaningful options against real opponents. A payoff model can help explore counterplay, but telemetry and playtests are needed to understand what players discover, learn and execute. Competitive results reflect more than the rules, including player skill and team coordination.

### 2020s and Beyond: Advanced AI and Machine Learning

Research on AI agents has opened up ways to study strategic decisions in complex video games. It helps to separate demonstrated research systems from ordinary production AI.

#### AI and Machine Learning in Gaming

Machine learning can identify patterns in player data or train agents from experience. Adaptive difficulty, meanwhile, can be implemented with simple rules without machine learning or formal game theory. The right tool depends on the problem.

A difficulty adjustment system might reduce pressure after repeated failures. Before building a predictor, establish what the player needs and what a useful adjustment would look like. A game shouldn't silently undo the value of learning.

#### Game Theory's Influence on AI and ML

Multi-agent learning can investigate how policies interact with other agents. AlphaStar, described by Vinyals and colleagues in 2019, used a population-based training approach to learn competitive StarCraft II strategies. It is a documented research example, not evidence that the original StarCraft game AI used that system.

Strategic NPCs, simulated economies, AI opponents and coaching tools can benefit from modeling incentives. Fixed behavior trees, utility scoring and search can also solve many production problems. An AI agent that plays well isn't necessarily fun to play against.

#### Future Prospects: AI, ML, and Game Theory in Gaming

There are practical research directions for automated playtesting, balancing, strategy discovery, coaching and content generation. Treat each as a separate production decision rather than assuming that adding AI gives a better game.

- Define the behavior you need to test before selecting an AI method.
- Keep the balance between challenge, accessibility and readable feedback visible in playtests.
- Use only the player data needed for the task, with appropriate consent, safeguards and retention limits.
- Check whether a trained agent finds exploits that human players would ignore, or misses problems that human playtesters notice.

### Key Nobel Prizes and Academic Recognitions

The economics prize recognized several researchers whose work helps explain strategic decisions. Their contributions answer different questions.

#### [1994 Nobel Prize in Economic Sciences](https://www.nobelprize.org/prizes/economic-sciences/1994/press-release/)

John Nash, John Harsanyi and Reinhard Selten received the 1994 prize for their work on equilibria in non-cooperative games.

- **John Nash**
  - Contribution: Equilibrium in non-cooperative games
  - Design question it can help frame: Can a player improve their outcome by changing strategy alone?

- **John Harsanyi**
  - Contribution: Games with incomplete information, including uncertainty about player types and payoffs
  - Design question it can help frame: What does a player believe about an opponent's privately known capabilities or objectives?

- **Reinhard Selten**
  - Contribution: Subgame perfection and trembling-hand perfection
  - Design question it can help frame: Is a threat credible when the time comes to carry it out? Is the solution robust to small probabilities of mistakes?


Selten's refinements address different weaknesses of basic equilibrium analysis. Perfect Bayesian equilibrium is a separate concept and shouldn't be attributed to Selten alone.

#### [2005 Nobel Prize in Economic Sciences](https://www.nobelprize.org/prizes/economic-sciences/2005/popular-information/)

Robert Aumann and Thomas Schelling received the 2005 prize for their work on conflict and cooperation.

Aumann's research on repeated games helps explain how the prospect of future interactions can support different outcomes from one-shot play. His correlated equilibrium concept also allows players' choices to be coordinated through shared signals or recommendations, when following those recommendations is an equilibrium.

Schelling studied bargaining, threats, deterrence, commitments and coordination. A focal point (also called a Schelling point) is a choice people may coordinate on without explicit agreement because it stands out to them. Think of two separated teammates choosing to meet at the most recognizable landmark. A focal point can help people coordinate, but a credible promise or threat depends on whether carrying it out will actually make sense.

## Which historical ideas belong in your design toolkit?

The development of mathematical game theory wasn't driven solely by games as entertainment. Many of the tools came from research into economics, negotiation and conflict, then became useful for examining the decisions players make.

| Research direction | Question you might ask in game design |
|---|---|
| Von Neumann's minimax (1928) | What can an opponent force regardless of my choice? |
| Nash's equilibrium (1950-1951) | Can either player improve by changing their own strategy? |
| Selten's subgame perfection (1965) | Would a planned threat still be worth carrying out when the time comes? |
| Harsanyi's games of incomplete information (1967-1968) | What can a player infer about another agent's unknown preferences or type? |
| Repeated interaction | Does today's decision change how others respond tomorrow? |

Selten's work matters when the timing of decisions matters. A player might threaten to destroy a valuable structure after an opponent defects, but if that would hurt the player making the threat more than leaving it intact, the threat may not be credible when executed.

Harsanyi's work helps distinguish uncertainty about the game itself, such as another player's type or payoff, from uncertainty about moves already made. These are different ways a strategic model can represent missing information.

For the historical and formal context, see Reinhard Selten, *Spieltheoretische Behandlung eines Oligopolmodells mit Nachfrageträgheit* (1965), and John C. Harsanyi, *Games with Incomplete Information Played by "Bayesian" Players*, Parts I-III (1967-1968). [Harsanyi’s prize lecture](https://www.nobelprize.org/uploads/2018/06/harsanyi-lecture.pdf) discusses incomplete information, and [Aumann’s prize lecture](https://www.nobelprize.org/uploads/2018/06/aumann-lecture.pdf) provides context for Bayesian and perfect equilibrium.

Try reading [[Game Design/Theory/Nash Equilibrium\|Nash equilibrium]] and [[Game Design/Theory/Repeated Games and Strategies\|repeated games]] with the question of timing in mind, then compare [[Game Design/Theory/Case Studies/Among Us - Game Theory\|hidden roles in Among Us]].

## Choose a model based on the interaction

A player in a fictional salvage game decides whether to open a container. If the chance of a reward depends only on the previously defined loot table, this is a decision under uncertainty. If a rival chooses whether to intercept the player, the payoff now depends on the rival's strategy.

```mermaid
flowchart TD
    A[Define decision] --> B[Identify participants]
    B --> C[Describe information]
    C --> D[Assign outcomes]
    D --> E[Choose model]
```

| What changes the outcome? | Useful starting point |
|---|---|
| A random draw | Expected value |
| A rival's response | Strategic game |
| Moves in sequence | Game tree |
| Achievable group agreements | Coalition model |

Read [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions\|expected value]] before modeling random outcomes, or [[Game Design/Theory/Cooperative vs. Non-Cooperative Games#Compare the reward for leaving a coalition\|the coalition reward example]] for agreements. The historical sequence is useful for learning why these tools differ. It is not a list of steps every game must implement.

## Separate a historical source from a design interpretation

A theorem can be useful long before a developer adopts it explicitly. Keep those claims separate when writing a design analysis.

| Claim | Evidence required |
|---|---|
| A mathematical result was published | Original paper or verified publication record |
| A rule appears in a game | Official rules, documentation or reproducible observation |
| The rule resembles a formal model | The writer's stated assumptions and reasoning |
| Developers used that model | A direct developer account or production evidence |

A payoff matrix you build for a game is your interpretation. Showing that a mechanic creates the same incentives as a mathematical example doesn't prove how that mechanic was originally designed.

## Check the evidence behind a historical claim

Consider the claim that a particular game used a minimax model. A game manual might establish that both players can choose from a set of opposing actions. That supports an analysis of the rules. It doesn't establish that the developers calculated a minimax value.

Create two records for the same example. In the first, write the observed rules, your assumed payoffs and what an opponent can change. In the second, record any direct account describing the team's design process. If you have only the first record, describe your analysis as an application of the theory, not evidence of its adoption.

For a worked distinction between a rule and a model, see [[Game Design/Theory/Case Studies/Upcoming Case Studies/Chess - Game Theory|the chess case study]].

## Further Reading

- Paul Walker, *A Chronology of Game Theory* (2012 version).
- Robert J. Aumann and Michael Maschler, *Game Theoretic Analysis of a Bankruptcy Problem from the Talmud* (1985).
- Augustin Cournot, *Researches into the Mathematical Principles of the Theory of Wealth* (1838).
- Charles Darwin, *The Descent of Man, and Selection in Relation to Sex* (1871).
- Francis Y. Edgeworth, *Mathematical Psychics* (1881).
- Ulrich Schwalbe and Paul Walker, [*Zermelo and the Early History of Game Theory*](https://www.sciencedirect.com/science/article/pii/S0899825600907942) (2001). A [University of Canterbury working paper](https://ageconsearch.umn.edu/record/263784/) is available through the University of Minnesota repository.
- John von Neumann, *On the Theory of Games of Strategy* (1928).
- Frederik Zeuthen, *Problems of Monopoly and Economic Warfare* (1930).
- John von Neumann and Oskar Morgenstern, *Theory of Games and Economic Behavior* (1944).
- John F. Nash, [*Equilibrium Points in N-Person Games*](https://doi.org/10.1073/pnas.36.1.48) (1950) and *Non-Cooperative Games*, Annals of Mathematics 54(2), pp. 286-295 (1951).
- Merrill M. Flood, *Some Experimental Games* (1952 RAND memorandum, 1958 journal article).
- Melvin Dresher, *Theory of Games of Strategy* (1956 RAND paper).
- Lester B. Lave, *An Empirical Description of the Prisoner's Dilemma Game* (1960 RAND paper) and *An Empirical Approach to the Prisoners' Dilemma Game* (1962).
- John Maynard Smith and George R. Price, *The Logic of Animal Conflict* (1973).
- Thomas C. Schelling, *The Strategy of Conflict* (1960).
- Oriol Vinyals et al., [*Grandmaster Level in StarCraft II Using Multi-Agent Reinforcement Learning*](https://www.nature.com/articles/s41586-019-1724-z) (2019).
- The Royal Swedish Academy of Sciences, Economic Sciences prize information (1994 and 2005), linked in the chronology. The official prize material is retrospective historical context, not a substitute for original papers.
- Osborne, Martin J., and Ariel Rubinstein (1994). [*A Course in Game Theory*](https://www.economics.utoronto.ca/osborne/cgt/). The authors' [introduction](https://www.economics.utoronto.ca/osborne/cgt/INTRO.html) discusses the scope and applications of the formal models. Use it to distinguish modern definitions from historical terminology.

[^bankruptcy]: Aumann and Maschler (1985), [*Game Theoretic Analysis of a Bankruptcy Problem from the Talmud*](https://www.sciencedirect.com/science/article/pii/0022053185901024), Journal of Economic Theory 36(2), pp. 195-197, Table I. The three allocations are reported there. Sections 3-6 explain the general rule and its connection to the nucleolus.

[^ess]: Maynard Smith and Price (1973), [*The Logic of Animal Conflict*](https://doi.org/10.1038/246015a0), Nature 246, pp. 15-18, particularly p. 17. The population model and payoff comparisons are the basis of this distinction.

[^flood]: Merrill M. Flood (1958), [*Some Experimental Games*](https://doi.org/10.1287/mnsc.5.1.5), Management Science 5(1), pp. 5-26. The journal article reports the experimental games and discusses behavior under repeated trials.

## Use historical models without attributing modern ideas to their authors

The chronology above describes how formal ideas developed over time. You can use a modern model to explain an older problem, but label the reconstruction as yours.

For example, consider an invented market in a crafting game. Two workshops independently choose a nonnegative production quantity. The selling price is 12 minus their combined production, floored at zero. Each unit costs 3 to produce. Restrict the exercise to quantities where the unfloored price is nonnegative.

If the other workshop produces 3 units, producing 2, 3 or 4 units gives the following profit:

| Own production | Price | Own profit |
|---:|---:|---:|
| 2 | 7 | 8 |
| 3 | 6 | 9 |
| 4 | 5 | 8 |

Within this continuous model, profit against a rival producing 3 is q(6 - q), maximized at q = 3. Both workshops producing 3 is therefore a mutual best response. This is a modern teaching example of quantity competition inspired by the Cournot entry above, not a reproduction of Cournot's original numerical example or terminology.

An economy designer would still need to establish whether players actually choose production quantities, whether unsold goods persist, and how the market sets prices. A mathematically convenient price rule is not evidence that a particular game uses it.

When documenting a historical example, record the original publication date, the version or translation you consulted, and which terminology belongs to later analysis. Preserve the distinction between priority of publication, development of a general theorem and an application to a particular game. See [[Game Design/Theory/Nash Equilibrium|Nash equilibrium]] and [[Game Design/Advanced Systems and Economy Design/Economy Balance and Inflation|economy balance]].
