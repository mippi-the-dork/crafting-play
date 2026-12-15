---
{"dg-publish":true,"permalink":"/game-design/genre-dissection/game-genres/strategy/","dg-note-properties":{}}
---

# Strategy

> **Status: Needs Polish.** This page is a living reference. The categories overlap and the examples are starting points for further study.

Strategy games ask players to make decisions about competing goals, resources and future consequences. Tactical decisions tend to concern the immediate situation, while strategic decisions shape the conditions under which later situations happen. Most games contain some mixture of both. [[Game Design/Advanced Systems and Economy Design/Scarcity and Resource Management\|Scarcity and resource management]] looks at the economic pressures that make competing plans matter. When decisions depend on other people, [[Game Design/Multiplayer Design/Competitive Game Mechanics\|competitive mechanics]] and [[Game Design/Multiplayer Design/Cooperative Game Mechanics\|cooperative mechanics]] offer ways to specify the relationship.

Start with the resource or capability that makes choosing necessary. If the player can afford every army, upgrade and expansion at once, they have little reason to plan. Time, information, territory, production capacity, actions and money can all serve as constraints. Give each choice a meaningful opportunity cost, which is what the player gives up by taking one option over another. The [[Game Design/Theory/Case Studies/Upcoming Case Studies/Civilization - Game Theory\|Civilization case study]] explores long-term allocation and rival responses, while [[Game Design/Theory/Case Studies/Upcoming Case Studies/Chess - Game Theory\|the chess case study]] examines a much more constrained perfect-information contest.

Make the relationship between a decision and its outcome visible. A loss after twenty minutes is difficult to learn from if nothing indicates where the plan failed. Provide useful forecasts, status feedback, history or post-match information without solving the game for the player. See [[Game Design/Theory/Game Theory in Video Game Design - An Overview of Importance\|game theory]] for reasoning about interacting decisions.

Test different openings, recovery paths and late-game states. A small economic advantage can grow into a decisive lead. Sometimes that's the intended reward for good planning, but players need to understand when a comeback remains possible.

### Prototype the decision economy

| Variable | What to investigate |
|---|---|
| Resource flows | Are income, spending and timing understandable? |
| Information | What can the player reasonably predict about the opponent or environment? |
| Action economy | Which decisions compete for the same turn, time or attention? |
| Snowballing | How quickly does an advantage become difficult to reverse? |
| Win conditions | Are alternative strategies meaningful, or is one goal always dominant? |

Build a small map with two resource sites, three unit roles and one objective. Compare an early attack with an economic opening and a defensive opening. Play from both sides, then change starting resources or visibility. If one opening always wins, investigate the timing windows and opportunity costs before adding more units.

For further study, Subset Games' [official Into the Breach description](https://subsetgames.com/itb.html) identifies telegraphed enemy attacks as a central feature. Study the game itself for how limited actions, movement and visible intent interact. See [[Game Design/Genre Dissection/Genre Glossary\|Genre Glossary]] and [[Game Design/Genre Dissection/The Genre Execution and Scoping Blueprint\|genre scope planning]].

**Games to study**

**StarCraft II: Wings of Liberty (2010)**: Resource gathering, production, scouting and army control connect immediate execution with economic planning.

**Sid Meier's Civilization VI (2016)**: Districts, technologies, diplomacy and victory goals create long-term decisions about how to grow an empire.

**Age of Empires II: Definitive Edition (2019)**: Town economies, age advancement, unit counters and map control create competing investments in growth and defense.

## Make the opportunity cost visible before the result

In a fictional settlement defense game, the player starts a round with six construction units. A wall costs four units and slows an incoming threat. A workshop costs three and produces two additional units after each completed round. The player cannot buy both in round one.

```mermaid
flowchart TD
    A["Read next threat"] --> B["Plan construction"]
    B --> C["Resolve round"]
    C --> D["Update defenses<br/>and resources"]
    D --> A
```

An allocation is the immediate decision. Each round reveals the consequences of previous spending. The campaign loop is the changing relationship between capacity, risk and long-term objectives.

| Opening | Remaining units | Main consequence |
|---|---:|---|
| Wall | 2 | Better immediate delay |
| Workshop | 3 | Higher future production |
| Save | 6 | More flexibility, no immediate improvement |

Prototype three rounds. Keep the incoming threats known in the first test. If building the workshop always wins, compare the information the player had and the immediate threat. It might be better to change round composition so investment is a conditional choice, rather than arbitrarily lowering workshop yield.

Then vary the announced threat while retaining identical costs. Test whether decisions change with conditions and whether players can explain what they sacrificed. Avoid treating an equal selection rate as proof of balance. A good strategy may deliberately be common when the situation calls for it.

Read [[Game Design/Advanced Systems and Economy Design/Scarcity and Resource Management\|scarcity and resource management]] and use [[Game Design/Advanced Systems and Economy Design/Economy Design Practice Exercise\|the economy design practice exercise]]. Compare [[Game Design/Genre Dissection/Game Genres/Simulation\|Simulation]] for resource production and [[Game Design/Genre Dissection/Game Genres/Role-playing\|Role-playing]] for persistent development choices.

# Real-Time Strategy

Real-time strategy (RTS) games allow processes and actions to unfold continuously. Production, combat, economy and movement may all demand attention at the same time. Time spent issuing an order has a cost even when the game doesn't charge a resource for it.

Separate strategic decision-making from the control overhead required to carry out that decision. Control groups, readable queues, sensible unit behaviors and clear alerts let players focus attention where they intend. High execution demands can be part of the skill ceiling, but test whether the interface is causing avoidable errors.

Scouting and fog of war create incomplete information. Tune how quickly players can identify and respond to a threat, and how much economic investment they must sacrifice to do so.

**Games to study**

**StarCraft II: Wings of Liberty (2010)**: Unit production, supply, scouting and army control reward both planning and real-time execution.

**Age of Empires II: Definitive Edition (2019)**: Villager allocation, age advancement and varied civilizations create decisions about economy and military timing.

**Command & Conquer: Red Alert 2 (2000)**: Base building, distinctive factions, superweapons and authored campaign presentation illustrate how large strategic threats can shape priorities.

# Turn-Based Strategy

Turn-based strategy (TBS) separates decisions into turns or phases. Players usually have more time to inspect options, although timed turns and simultaneous resolution also exist.

Define the action economy. How many actions can a unit take, which movement or attacks are mutually exclusive, and in what order do effects resolve? Give readable previews of range, cover, probability and other important information. Uncertainty may be intentional, but ambiguous rules undermine planning.

Turns can become tedious as the number of units increases. Consider group orders, automation and readable event logs. Test how much actual decision-making each additional unit contributes.

**Games to study**

**XCOM 2 (2016)**: Action points, concealment, cover and permanent soldier losses connect tactical risk with long-term campaign investment.

**Sid Meier's Civilization VI (2016)**: City districts, diplomatic goals and limits on military stacking shape planning across turns and map tiles.

**Into the Breach (2018)**: Visible enemy intents, displacement and limited actions make preventing damage a spatial problem.

# 4X

4X stands for explore, expand, exploit and exterminate. The label describes a strategic structure centered on discovering territory, growing control, developing resources and competing with other powers. Extermination need not be literal or mandatory. Diplomatic, economic and scientific victories are possible in many games.

Design the relationship between settlement, resources, technology and competition. Early expansion should have costs in defense, administration or development. Different maps and nearby opponents should change which plan is attractive.

Watch for compounding advantages and late-game busywork. A game that asks the player to repeat dozens of already solved decisions per turn may need better automation or fewer repetitive actions. Make alternative victory paths interact with the same shared world rather than operate as unrelated minigames.

**Games to study**

**Sid Meier's Civilization (1991)**: Exploration, cities, technology, diplomacy and warfare establish a long-horizon empire-building loop.

**Endless Legend (2014)**: Asymmetric factions, territories and resource systems give empires different reasons to expand or compete.

**Sid Meier's Civilization VI (2016)**: District placement, adjacency, technology and multiple victory routes connect local terrain decisions to empire goals.

# Grand Strategy

Grand strategy games focus on governing or directing large political entities over extended periods. Diplomacy, economy, military affairs, population, law, succession and historical or fictional events may all interact. They overlap with 4X and simulation but usually place greater weight on the interconnected state of the world.

Design interdependent systems around decisions the player can understand. A policy choice may affect taxation, military capacity and public support. Explain immediate effects and give the player ways to investigate later changes. Complex simulations benefit from readable tooltips, ledgers and alerts rather than making every system visible at once.

Consider the player's role. Controlling a dynasty creates different incentives from controlling a nation or a species. Design long-term failure and recovery around that role.

**Games to study**

**Europa Universalis IV (2013)**: Monarch power, trade networks, diplomacy and coalitions interact with territorial ambitions.

**Crusader Kings III (2020)**: Titles, dynasties, character stress, relationships and succession make political control personal.

**Stellaris (2016)**: A 4X and grand strategy hybrid combines galaxy exploration, empire ethics, diplomacy and population development. Specify the version when discussing rules that have changed over time.

# Tower Defense

Tower defense games ask players to protect a target by placing, upgrading or operating defenses against incoming threats. Paths, enemy movement, attack coverage and resource constraints make the placement important.

Design a relationship between enemy traits and tower roles. A slow, high-damage tower may handle armored enemies while a fast area attack handles groups. If one tower answers every enemy equally well, placement and upgrade decisions shrink. Preview upcoming threats enough for players to prepare.

On maps with player-created routes, make pathfinding rules clear and test for unreachable goals or stall exploits. On fixed paths, use intersections, range coverage and timing to create placement trade-offs.

**Games to study**

**Bloons TD 6 (2018)**: Tower upgrade paths, heroes and Bloon properties create different answers to incoming waves.

**Kingdom Rush (2011)**: Tower placement, barracks, spells and enemy types combine advance preparation with direct intervention.

**Defense Grid: The Awakening (2008)**: Power cores, fixed or player-influenced routes and tower range make path length and defensive coverage valuable.

# MOBA

Multiplayer online battle arenas (MOBAs) often put teams of individually controlled heroes into a shared map with objectives, lanes, AI-controlled units and progression inside the match. Not every MOBA follows the same lane or economy structure.

Design for interdependence without making teamwork the only way to perform basic actions. Distinct roles, vision, resource allocation and objectives should create reasons to coordinate. A player who falls behind needs to understand what contributions remain useful.

Test hero combinations, map sides, timing of objectives and repeated advantages. A winning fight may lead to additional resources and stronger equipment, increasing the advantage. Tune the degree of snowballing against match length and opportunities for recovery. See [[Game Design/Genre Dissection/The Hybridization Collision Matrix\|The Hybridization Collision Matrix]].

**Games to study**

**Defense of the Ancients (DotA, 2003 origins)**: The Warcraft III mod and subsequent variants established a hero-focused team contest within a strategy-game framework. Specify the version when studying particular objectives or rules.

**League of Legends (2009)**: Champion roles, lanes, items and neutral objectives connect individual progression with coordinated map decisions.

**Dota 2 (2013)**: Hero abilities, items, vision and team objectives create interdependent timing and positioning decisions.

# Autobattler

Autobattlers divide play between preparation and largely automated combat. Players recruit, arrange and improve units or teams, then observe the consequences of those choices. The preparation phase is the main opportunity for deliberate input.

Give players enough information to connect a combat outcome with their prior decisions. Trait combinations, targeting priorities, placement and item effects should produce understandable patterns. Some uncertainty can encourage adaptation, but players need reasons to believe a different choice could help.

Shop probabilities, upgrades, rerolls and economy create a second system of risk management. Test whether saving resources or committing early is viable under different conditions. Automated battles also need timing and speed options that respect the player's attention.

**Games to study**

**Dota Auto Chess (2019)**: A shared unit pool, recruitment, upgrades and formation decisions combine economic planning with automated encounters.

**Teamfight Tactics (2019)**: Traits, items, shop decisions and version-specific mechanics such as augments or the carousel create changing preparation problems.

**Super Auto Pets (2021)**: Team lineup, ordering, purchases and triggered abilities illustrate a compact approach to automated combat, including asynchronous play.

[[Game Design/AI and NPC Behavior Design/AI Decision Making and Behavior Architecture\|Game AI decision architecture]] offers approaches for designing agent behavior in strategy games.

## Test the opportunity cost of a commitment

In a fictional strategy prototype, a player has 6 supply and earns another 2 at the beginning of the next round. They can spend 4 on a unit now, or save for an upgrade that costs 7.

| Decision | Supply next round before spending | Upgrade available? |
|---|---:|---|
| Recruit now | 4 | No |
| Save | 8 | Yes |

The unit may prevent losses immediately, but buying it delays the upgrade. The spreadsheet arithmetic only establishes when each option becomes available. It doesn't determine which choice is strategically better.

```mermaid
flowchart TD
    A[Current supply] --> B[Choose purchase]
    B --> C[Resolve pressure]
    C --> D[Receive income]
    D --> E[Review options]
```

Test one scenario where immediate defense is important and another where the player has time to invest. If saving wins both scenarios, the unit may not justify its opportunity cost. If recruitment is compulsory in both, the upgrade may exist only on paper.

## Exercise: test whether a planning decision survives contact with the game

Create a small turn-based encounter with one defensive purchase and one investment that increases future income. Give the player enough information to compare the next threat with the investment's delayed benefit.

Test an early threat, a delayed threat and a threat whose timing is explicitly uncertain. Record whether the player can explain the reason for their choice before resolving the turn.

A purchase that dominates all three situations may leave little strategic judgment. But an option can legitimately be a beginner-friendly default if the wider game supports more expressive alternatives.

Use [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs|trade-offs]] and [[Game Design/Advanced Systems and Economy Design/Economy Modeling and Simulation|economy modeling]] to separate numerical affordability from the value of the choice.


## Determine when an investment pays back its opportunity cost

A fictional turn-based settlement game begins with eight supplies. The player can spend six on a workshop that adds two supplies at the end of every subsequent round. Alternatively, they can retain the six supplies for immediate needs. Assume the workshop is completed before the first income event, ordinary income is identical between plans, and there are no maintenance costs.

| Completed income events | Extra supplies generated | Net advantage relative to saving |
|---|---:|---:|
| 0 | 0 | -6 |
| 1 | 2 | -4 |
| 2 | 4 | -2 |
| 3 | 6 | 0 |
| 4 | 8 | +2 |

The investment recovers its initial cost after three income events. It does not become strictly more profitable until the fourth. If the settlement must purchase a four-supply defense before the first income event, the workshop leaves only two supplies and prevents that purchase.

Compare an early threat with a later threat while retaining the same income rules. If the workshop is always the better choice despite the initial restriction, reconsider the significance of immediate spending. If players never survive long enough to benefit, reconsider the investment's role rather than merely advertising its eventual return.

Use [[Game Design/Advanced Systems and Economy Design/Economy Modeling and Simulation|economy modeling]] to extend the calculation with upkeep and uncertain production and [[Game Design/Genre Dissection/The Hybridization Collision Matrix|the collision matrix]] to investigate how other reward loops affect the decision.
