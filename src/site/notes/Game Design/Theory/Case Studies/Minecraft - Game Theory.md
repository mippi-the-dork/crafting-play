---
{"dg-publish":true,"permalink":"/game-design/theory/case-studies/minecraft-game-theory/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This case study separates vanilla Minecraft rules from optional server economies, faction systems and hypothetical models. Server plugins, rules, editions and versions can change the conclusions.

Minecraft (Mojang Studios, full release 2011) lets players decide what they want to accomplish. Two players may use the same resource to build a house together, compete for a scarce material or trade for something they cannot easily acquire. That's where [[Game Design/Theory/Game Theory\|Game Theory]] becomes useful: the outcome of one player's choice depends on what other players choose. The [[Game Design/Theory/Case Studies/Upcoming Case Studies/The Legend of Zelda - Breath of the Wild - Game Theory\|Breath of the Wild case study]] considers systemic experimentation in a single-player environment, where many choices do not need a competitive payoff model. [[Game Design/Multiplayer Design/Shared Objectives and Resources\|Shared objectives and resources]] provides a practical way to specify ownership in a shared game. For the design of generated spaces themselves, see [[Game Design/Procedural Content Design/Procedural Level and World Design\|procedural level and world design]].

Not every survival decision is a game-theoretic problem. Choosing a safe route through a cave alone may be ordinary risk assessment. Choosing whether to share a mine with a competing group is a strategic interaction. This case study analyzes those distinctions rather than claiming Mojang implemented formal economic models.

## Game Overview: The Sandbox Economic Arena

### 1. Survival Mode (Cooperative and Competitive PvE/PvP)

Players gather resources, craft tools, manage threats and build structures. Mining takes time that could have been spent farming or exploring. In multiplayer, resource ownership, cooperation and conflict add competing goals. Vanilla Survival does not require factions, private land claims or a universal market currency.

### 2. Creative Mode (Pure Sandbox Optimization)

Creative mode provides broad access to blocks and tools without the ordinary Survival acquisition loop. Space, time, building skill and player goals can still constrain projects. Cooperation on a large construction can be strategic even when obtaining blocks isn't the main problem.

### 3. Hardcore and Asymmetric Multiplayer Modes

Hardcore restricts continued active play after death; the official [game modes help page](https://help.minecraft.net/hc/en-us/articles/360058743992-Minecraft-Differences-Between-Creative-Survival) describes spectator access after death. Ordinary Survival death and inventory treatment depend on settings. BedWars and Hunger Games-style servers add separate rules and win conditions. Don't treat their competitive systems as vanilla Minecraft.

### 4. Procedural Architecture and Biome Economics

The generated world distributes materials, structures and environments across space. Worlds are extremely large but have boundaries. Diamonds, ancient debris, strongholds and villages create different reasons for travel, preparation or access. A nearby resource may be valuable even when the same material exists elsewhere because gathering it takes time.

### A Note on Scope: Multiplayer Factions vs. Solo Play

This analysis uses a hypothetical persistent multiplayer Survival server. References to faction territory, currency, protection, markets and diplomacy describe possible server configurations, not features every Minecraft player encounters. See [[Game Design/Genre Dissection/Game Genres/Sandbox - Open World\|Sandbox - Open World]] and [[Game Design/Genre Dissection/Game Genres/Simulation\|Simulation]].

### Nash Equilibrium in Minecraft

A [[Game Design/Theory/Nash Equilibrium\|Nash equilibrium]] describes mutual best responses. An established economy or common automation technique isn't enough to demonstrate one. Specify who can change their strategy and what they value.

#### 1. Cooperative Resource Gathering and Tragedy of the Commons

A communal tree farm can be harvested and replanted or harvested without replacement. Players sharing a nearby resource may face a tension between immediate output and future availability.

**Hypothetical one-period payoffs:** A and B value their own output across the modeled period. The higher number is better. The units include the value of keeping enough nearby trees for the next gathering trip, not just the number harvested today. Neither can see the other's decision before choosing.

| A / B | Replant | Take only |
|---|---:|---:|
| Replant | (3, 3) | (0, 5) |
| Take only | (5, 0) | (1, 1) |

Taking without replanting is a best response against either alternative. Both taking is the only Nash equilibrium under these invented numbers, even though both replanting gives a better combined result. If the server adds shared rewards, harvesting rules or credible consequences for repeated depletion, that model might change. Privatization is one potential arrangement, not a required solution.

#### 2. Automated Industrialization and Economic Equilibrium

Redstone machines, crop farms and iron farms can reduce the time required per unit of output. They still have construction, space, processing, maintenance and server-performance costs. When automation is permitted, cheaper supply may change which goods players value. Whether a market settles, becomes concentrated or encourages specialization depends on the actual rules and demand.

## Mechanism Design and Incentive Compatibility (Server Architecture)

### 1. Reverse Game Engineering in Multiplayer Sandboxes

Mechanism design asks how rules can be chosen to produce a desired outcome when people pursue their own objectives. Incentive compatibility has a more precise meaning than simply making cooperative play appealing: the prescribed behavior must be consistent with the mechanism's strategic requirements.

A server administrator might reward maintaining communal infrastructure, allow private land claims or create a permissions system. Rather than assuming a rule eliminates griefing, examine whether players can benefit by violating or working around it. See Eric S. Maskin (2007), [*Mechanism Design: How to Implement Social Goals*](https://www.nobelprize.org/uploads/2018/06/maskin_lecture.pdf), and the [[Game Design/Frameworks & Models/DDE Model/DDE Model\|DDE Model]] for a separate approach to tracing design choices to player experience.

### 2. Player Expectation and Rule Transparency

If an area is protected, communicate the boundary and permitted actions before a conflict occurs. Make transfers, restrictions and recovery rules understandable. The [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] helps assess how server rules are communicated across spaces, tools and interactions.

## Elinor Ostrom’s Common-Pool Resource (CPR) Management Principles

### 1. Governing the Commons Without Central Enforced Privatization

Common-pool resources are difficult to exclude people from and diminish when someone uses them. A nearby forest, public farm or limited mining area can approximate this problem. A resource that can be renewed or acquired elsewhere may have different constraints.

Elinor Ostrom, [*Governing the Commons*](https://www.cambridge.org/core/books/governing-the-commons/A8BB63BC4A1433A50A3FB92EDBBB97D5) (1990, publisher record), studied how real communities manage shared resources through arrangements beyond a simple choice between state control and private ownership. Her findings suggest questions for server design, not mandatory conditions for every virtual community.

| Governance consideration | Possible server application |
|---|---|
| Defined boundaries | Who can access the communal farm and where? |
| Locally appropriate rules | Are harvesting and maintenance requirements workable? |
| Collective choice | Can the users revise the rules together? |
| Monitoring | Can participants identify resource use without intrusive surveillance? |
| Graduated consequences | Can incidents be handled proportionately? |
| Conflict resolution | Is there a clear way to challenge an unfair decision? |
| Recognition of the right to organize | Can players agree on local rules within server policy? |
| Nested organization | Can local projects coordinate with wider server groups? |

### 2. Collective-Choice Arrangements and Local Governance

A group may agree on replacing harvested resources or contributing materials to a shared build. The rule works only if participants understand it, can follow it and have practical ways to settle disagreements. Compare community agreements, administrative permissions and open-access alternatives instead of assuming one arrangement works everywhere.

## Zero-Sum and Non-Zero-Sum Dynamics

### 1. Zero-Sum Aspects (Territorial Competition and PvP)

In a two-team elimination minigame, scoring a win +1 and a loss -1 produces a zero-sum terminal model. In ordinary territorial conflict, destruction may leave both teams worse off. A transfer of blocks is not automatically a zero-sum transfer of subjective utility.

### 2. Non-Zero-Sum Elements (Cooperative Economies and Specialization)

Two players can both benefit from specializing and exchanging resources, sharing tools or building infrastructure. A trade may benefit both even if the items transferred are worth different amounts to each participant. See [[Game Design/Theory/Zero-Sum and Non-Zero-Sum Games\|Zero-Sum and Non-Zero-Sum Games]].

## Cooperative vs. Non-Cooperative Gameplay

### 1. Cooperative Play Among Factions and Builders

A miner, builder and farmer may each contribute to a shared goal. Agreeing on division of work reduces duplicated effort while creating dependencies. Test whether each role provides meaningful play rather than assigning someone repetitive maintenance.

### 2. Non-Cooperative / Griefer and Raiding Play

Raiding can be allowed competition under faction rules. Griefing is disruptive behavior, often against an agreed rule or expectation. Non-cooperative game theory can model either cooperative or hostile actions, depending on whether binding agreements are part of the model. See [[Game Design/Theory/Cooperative vs. Non-Cooperative Games\|Cooperative vs. Non-Cooperative Games]].

## The Iterated Prisoner’s Dilemma in Faction Politics

### 1. The Temptation to Defect vs. Long-Term Cooperation

Repeated interactions can make future trade, assistance or retaliation matter more than a single opportunity to take resources. The earlier replanting matrix is a prisoner's dilemma model. Repeating it changes the strategy space because players can condition their next action on past events.

### 2. Tit-for-Tat and Reputation Enforcement

Tit-for-tat begins with cooperation and then mirrors the other player's previous action. Axelrod and Hamilton (1981), [*The Evolution of Cooperation*](https://doi.org/10.1126/science.7466396), examine repeated cooperation using particular assumptions. Such a policy can also create retaliatory cycles when people misinterpret accidents. Real communities need proportionate responses, forgiveness and dispute resolution. See [[Game Design/Theory/Repeated Games and Strategies\|Repeated Games and Strategies]].

## Signaling Theory and Costly Signaling in Faction Diplomacy

### 1. The Problem of Cheap Talk and Credible Deterrence

A promise to defend a trade route costs little to make. Other players may evaluate whether the speaker has reason and ability to follow through. A signal is informative when it helps distinguish relevant types or intentions, not merely because it looks impressive. Michael Spence (2001), [*Signaling in Retrospect and the Informational Structure of Markets*](https://www.nobelprize.org/uploads/2018/06/spence-lecture.pdf), provides a reference for the economic theory.

### 2. Architectural Projections and Resource Displays as Deterrence

A visible defended settlement may suggest that its owner invested time and materials. But appearance need not reveal actual strength. In a hypothetical signaling model, test whether a weaker group can cheaply mimic the same display. Cost alone doesn't establish credibility. Design feedback and permissions through the [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] rather than relying on players to infer every rule.

## Macroeconomic Inflation and Fiat Currency Evolution

### 1. The Transition from Barter to Commodity Currencies

Vanilla trades and player-made exchanges can use items as a medium of exchange. Some servers adopt commodities such as diamonds, while others use plugin-based currencies. The value of an item depends on supply, usefulness and expectations.

### 2. Fiat Currencies, Central Banking, and Hyperinflationary Risks

A server currency can be created or removed through configured systems. Inflation concerns a general rise in prices measured in that currency, not simply an increase in the number of currency units. Output, demand, circulation and incentives matter. Don't assume every server has a central bank or that a large supply automatically produces hyperinflation. Display transaction costs and rules through the [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]].

## Stackelberg Leadership Model and First-Mover Advantage in Server Economies

### 1. Sequential Game Dynamics and Early Server Openings

In a Stackelberg-style model, a leader commits to an action first and a follower responds after observing it. Early investment in a farm may fit a sequential model if the commitment is observable and changes the follower's choices. Simply joining a server first is not enough. See Heinrich von Stackelberg (1934), [*Market Structure and Equilibrium*](https://link.springer.com/book/10.1007/978-3-642-12586-7) (publisher record for the English translation), for the original economic model.

### 2. Monopolizing Supply Chains and Market Capture

Suppose a leader builds public infrastructure before a second group decides whether to duplicate or trade for its output. Model the follower's response to each possible investment, then evaluate the leader's choices. If resources are widely available or other suppliers can enter easily, early investment may not create enduring market power. The result is a hypothesis about a configured server.

## Evolutionarily Stable Strategies (ESS) and Macro-Automation

### 1. The Shift from Manual Labor to Automated Optima

Automation can spread through imitation when players see its benefits. Efficiency alone does not prove that a strategy is evolutionarily stable. An ESS is a strategy that, under the specified fitness and interaction assumptions, performs better than any sufficiently rare alternative in the resulting mixed population.

### 2. Population-Level Convergence and Macro-Server Stabilization

To make an evolutionary model, define what reproduction, imitation or strategy adoption means for this player population. Compare the performance of a common strategy against a small group using an alternative. Without those assumptions and payoffs, widespread automation is observed adoption, not proof of an ESS. See John Maynard Smith and George R. Price (1973), [*The Logic of Animal Conflict*](https://www.nature.com/articles/246015a0).

## Spatial Information Asymmetry and Chunk-Level Fog of War

### 1. Large Voxel Worlds and Hidden Architectures

World size and hidden underground structures can create incomplete knowledge. Chunks organize the world technically, but they aren't a formal fog-of-war system. Visibility, travel, map items, permissions and access to information all affect what players know. Use the [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] to separate intended uncertainty from unclear interaction feedback.

### 2. Information Warfare and Coordinate Obscuration

Faction negotiations may involve incomplete information about resources, intentions and locations. Server design should define which world information is public, private or accessible through legitimate play. Avoid encouraging out-of-game tracking, account compromises or harassment. Investigate what information creates interesting decisions rather than treating secrecy as inherently beneficial.

## Repeated Game Strategies

### 1. Learning and Adaptation

Players learn survival, engineering and shared rules through experimentation and others' examples. A repeated game model requires repeated interactions with defined stage payoffs. Not every instance of learning or improvement is a repeated game.

### 2. Reputation and Server Lobby Dynamics

Persistent identities can make previous behavior relevant to subsequent exchanges, but reputations can be mistaken or unfair. Support clear standards and ways to correct disputes rather than relying on informal punishment alone.

## Prospect Theory and Asymmetric Loss Aversion

### 1. The High-Stakes Penalty of Death in Sandbox Environments

Kahneman and Tversky (1979), *Prospect Theory: An Analysis of Decision under Risk*, model choices relative to reference points. A player who expects to keep equipment may view losing it differently from simply not acquiring it. The theory doesn't specify a universal ratio for how a Minecraft player feels. See [Kahneman’s prize lecture](https://www.nobelprize.org/uploads/2018/06/kahnemann-lecture.pdf), particularly the discussion of reference-dependent preferences.

In ordinary Survival, dropped inventory may be recoverable, with exceptions and settings. Hardcore has different consequences for death. The value at stake is shaped by preparation, recoverability and the player's personal goals.

### 2. Emotional Cascades, Vendettas, and the Emotioneering Model

A lost build may be upsetting because the player spent time creating it, while another player may enjoy rebuilding. Treat these as possible experiences. Use the [[Game Design/Frameworks & Models/Emotioneering Model/Emotioneering Model\|Emotioneering Model]] to plan emotional objectives without interpreting retaliation as an inevitable response.

## Risk and Reward in Minecraft

### 1. Risks and Rewards for Deep Exploration and Resource Hunting

Nether travel, End exploration and underground mining introduce different threats and preparation decisions. Elytra, Netherite gear and other resources change available routes and abilities, but have costs and limitations. Test the consequences of an unsuccessful expedition and the chances to recover items.

### 2. Risks and Rewards for Structural and Industrial Investment

A large build trades time and materials for future output, convenience, expression or social value. Whether a raid or server reset is possible depends on the server. A sunk cost is an investment already made that cannot be recovered, not necessarily a reason to continue the project.

## Decision Trees and Strategic Planning

### 1. Exploration vs. Fortification Decisions

Compare available supplies, known threats and the cost of postponing each goal. Build safety first when it creates a useful opportunity, not simply because the model assumes exploration is always dangerous.

### 2. Industrial Automation Trade-offs

Compare manual output with construction time and expected useful lifetime. If players will only use an installation briefly, the investment may not pay off. Include the server's performance and rule constraints.

### 3. Territorial Defense and Expansion

In a faction-enabled server, control of additional territory may increase access to supplies while increasing defense and administrative costs. Use these costs as variables in a decision tree, not guaranteed predictions of conflict.

## Ensuring Fair Play and Server Competitiveness

Land-claim tools such as WorldGuard or GriefPrevention are optional third-party server tools, not vanilla systems. The [WorldGuard region documentation](https://worldguard.enginehub.org/en/latest/regions/) describes configurable regions, membership and flags; it does not establish which policies a specific server enables. Protection, moderation and anti-cheat implementations differ by server. Coordinate with engineering and moderation teams, define expected behavior and test legitimate edge cases before restricting player actions. See [[Game Design/Analysis/Cheating & How Game Design Can Help Prevent It\|Cheating & How Game Design Can Help Prevent It]].

## Influence of Player Behavior and Psychology

Players can value building, exploration, friendship, wealth or competition differently. Do not assume all participants maximize resources or seek territorial dominance. A shared project can be emotionally meaningful even if it provides no material advantage. Use the [[Game Design/Frameworks & Models/Emotioneering Model/Emotioneering Model\|Emotioneering Model]] when considering loss and recovery.

## Player Engagement Through Interactive Design

Immediate block interaction, crafting, advancement, construction and experimentation can support different goals. The strength of the sandbox is that shared rules make many goals possible. The designers still need visible feedback, sensible defaults and an understandable path into those systems.

## Feedback Mechanisms and Learning

Advancements, recipes, environmental cues and community tutorials can help players learn. They don't establish that a player understands every system. For the hypothetical server, test the same shared resource with three arrangements: unrestricted access, a communal agreement and a protected plot.

| Question | Evidence |
|---|---|
| Does the resource remain accessible? | Supply, depletion and recovery over time |
| Do players understand the rules? | Explanations after allowed or rejected actions |
| Can newcomers participate? | Entry time, trade access and participation |
| Are conflicts manageable? | Disputes, resolution and repeat incidents |

### Prototype a shared resource before you tune the server rules

Imagine a custom server with a renewable resource pool, not a rule from vanilla Minecraft. The pool starts with 12 units. Each of two players takes either 2 or 4 units per round, provided enough stock remains for both requests. Four units regenerate after each round, up to the cap of 12.

| A takes | B takes | Stock after first round | Change |
|---:|---:|---:|---:|
| 2 | 2 | 12 | 0 |
| 2 | 4 | 10 | -2 |
| 4 | 4 | 8 | -4 |

If both players repeatedly take four units, the pool reaches 4 after the second round. At that point it can't fulfill two requests for four units. You need a rule for distributing scarce stock, not just a regeneration rate. For example, you could allocate an equal share of the remaining stock when demand exceeds supply.

```mermaid
flowchart TD
    S["Shared stock"] --> H["Players harvest"]
    H --> R["Remaining stock"]
    R --> G["Regenerate up to cap"]
    G --> S
```

In this setup, harvesting more benefits you immediately but reduces future availability. Whether restraint is worthwhile depends on how much future access matters, what other players do and whether players can coordinate.

Test a visible stock meter, an enforced quota and a voluntary agreement separately. Record how soon scarcity occurs and who loses access when it does. See [[Game Design/Advanced Systems and Economy Design/Resource Sources and Sinks\|resource sources and sinks]], [[Game Design/Advanced Systems and Economy Design/Economy Exploits and Resilience\|economy resilience]] and [[Game Design/Social and Community Systems Design/Social Design Practice Exercise\|social design practice exercise]].

## Test a shared resource rule in a small model

Imagine a fictional shared garden that produces 6 harvest units between collection periods. Two players can each gather up to 4 units if stock permits. If both consistently take 3, the reserve stays constant. If both attempt 4, their combined request exceeds new production by 2.

```mermaid
flowchart TD
    A[Produce resources] --> B[Players collect]
    B --> C[Update reserve]
    C --> D[Observe shortage]
    D --> A
```

The model is independent of Minecraft's actual crop growth. Compare a version with visible shared stock against one where players cannot see the reserve. Then compare a collection limit with a voluntary agreement. Decide whether the desired activity is negotiation, individual planning or simply harvesting. The [[Game Design/Advanced Systems and Economy Design/Economy Modeling and Simulation#Reproduce the balance model in a spreadsheet\|resource balance model]] helps examine the rate mismatch before adding player decisions.

## When a first move becomes a commitment

Imagine an optional server economy with two suppliers. One supplier can build a large workshop or a small one. A second supplier observes the completed investment, then decides to trade with the first or build a competing workshop. Assume the investment can't be undone before the second decision.

| First supplier | Second supplier | Payoffs (first, second) |
|---|---|---:|
| Large | Trade | (6, 3) |
| Large | Compete | (1, 1) |
| Small | Trade | (2, 2) |
| Small | Compete | (3, 4) |

Work backward. After a large investment, the second supplier prefers trade (3 over 1). After a small investment, competition is preferable (4 over 2). Knowing these responses, the first supplier chooses the large workshop for a payoff of 6 rather than 3.

This is a sequential game solved by backward induction under specified assumptions. It's a simplified commitment example, not the full Stackelberg quantity competition model. The numbers are invented and don't represent vanilla Minecraft prices.

If the first supplier can dismantle the workshop at no cost before the choice is resolved, or if the second supplier can't see the investment, the model needs to change. Moving first alone doesn't establish an advantage.

Test the same allocation with visible and hidden commitment. Record what the second player knew, whether the first player's decision was reversible, and whether new information changed the response. See [[Game Design/Theory/Game Theory|Game Theory]] and [[Game Design/Multiplayer Design/Shared Objectives and Resources|Shared Objectives and Resources]].

## Check the communal stock before changing the rules

For a fictional shared farm, start each day with 20 mature trees. Two players harvest 6 trees each. At the next measurement, 8 trees have matured. The stock is now 16. If harvest and regrowth stay fixed, the second day ends with 12. Those figures are a stock ledger, not a prediction of Minecraft tree growth.

| Day | Opening | Taken | Matured | Closing |
|---|---:|---:|---:|---:|
| 1 | 20 | 12 | 8 | 16 |
| 2 | 16 | 12 | 8 | 12 |

When fewer than 12 trees remain, the harvest rule must change or the attempt fails. Compare a shared harvest limit, individual plots and a communal replanting agreement. Measure opening stock, actual harvest, regrowth and whether new players can obtain resources. The governance question is who can make or enforce the rule. The simulation question is whether the resource recovers.

See [[Game Design/Advanced Systems and Economy Design/Scarcity and Resource Management|Scarcity and Resource Management]] for resource conservation and recovery.

## Specify who receives resources when demand exceeds supply

Return to the fictional renewable pool with a capacity of 12, four units of regeneration after each round and two players requesting four units each. After two unrestricted rounds, four units remain at the start of the third round.

Consider three allocation policies for that third round, assuming requests arrive in A-then-B order.

| Policy | A receives | B receives | Stock after regeneration |
|---|---:|---:|---:|
| First accepted request has priority | 4 | 0 | 4 |
| Equal share of available stock | 2 | 2 | 4 |
| Reserve two units for each participant | 2 | 2 | 4 |

The policies produce the same closing stock but different access guarantees. Equal sharing in this example assumes requests can be collected before settlement. A reservation rule instead establishes an entitlement in advance. Specify whether unused reservations can be claimed by someone else.

Now consider a round with opening stock of four in which A requests only one unit and B requests four. A reservation rule with no redistribution allocates one to A and two to B, leaving one unused before regeneration and five afterward. A work-conserving rule that releases unused reservations to unmet requests allocates one to A and three to B, leaving four after regeneration. Neither rule creates extra resources; the difference is how much of the available stock is used.

For the prototype, track requested quantities, accepted quantities, unused reservations and opening and closing stock. Specify whether allocation occurs simultaneously or in an ordered transaction, how partial requests are handled and what happens if a participant leaves before settlement. Test repeated rounds and new participants rather than judging a policy from one distribution alone.

These are hypothetical server rules, not vanilla Minecraft behavior. The design team owns the allocation policy and communication of resource access; engineering determines how to enforce settlement reliably. See [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles|state ownership]] and [[Game Design/Advanced Systems and Economy Design/Scarcity and Resource Management|scarcity and resource management]].

### References

Mojang Studios, [*All Game Modes in Minecraft*](https://help.minecraft.net/hc/en-us/articles/360058743992-Minecraft-Differences-Between-Creative-Survival) and [*Spawning and Dying in Minecraft*](https://www.minecraft.net/en-us/article/spawning-and-dying). Elinor Ostrom (1990), *Governing the Commons*, and (2009), *Beyond Markets and States: Polycentric Governance of Complex Economic Systems*. John Nash (1950), [*Equilibrium Points in N-Person Games*](https://doi.org/10.1073/pnas.36.1.48). Robert Axelrod and William D. Hamilton (1981), [*The Evolution of Cooperation*](https://doi.org/10.1126/science.7466396). John Maynard Smith and George R. Price (1973), [*The Logic of Animal Conflict*](https://www.nature.com/articles/246015a0). Daniel Kahneman and Amos Tversky (1979), [*Prospect Theory: An Analysis of Decision under Risk*](https://doi.org/10.2307/1914185), Econometrica 47(2), 263-291. The server scenarios and numerical payoffs are original illustrative models.
