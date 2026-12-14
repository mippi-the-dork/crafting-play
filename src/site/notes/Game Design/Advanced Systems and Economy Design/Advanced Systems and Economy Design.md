---
{"dg-publish":true,"permalink":"/game-design/advanced-systems-and-economy-design/advanced-systems-and-economy-design/","dg-note-properties":{}}
---

> **Status: In Development.** Working study path for interconnected systems, resources and progression. Specialist combat, multiplayer markets and large-scale live economy studies will need deeper coverage.

A player has 50,000 gold and nothing they care to buy. A new player of the same game runs out of money after repairing their starting equipment. Both problems can exist at once. Changing the price of everything won't necessarily help either player.

An economy is part of the game whether or not anyone spends money on it. Ammunition, cards, inventory slots, turn opportunities and character abilities can all be resources. Economy design is about what players can acquire, what they give up to use it and how those decisions change as the game progresses. [[Game Design/Combat Design/Combat Design\|Combat design]] develops the action, threat and encounter side of resource decisions such as stamina and ammunition.

Start with [[Game Design/Core Mechanics and Systems Design/Core Mechanics and Systems Design\|mechanics and systems]] if you're new to game design. This section builds on the [[Game Design/Core Mechanics and Systems Design/Resource Flows and Feedback Loops\|stock and flow model]] and takes it into production.

## Study path

| Chapter | What you'll learn to do |
|---|---|
| [[Game Design/Advanced Systems and Economy Design/Game Economy Fundamentals\|Game Economy Fundamentals]] | Define the economic boundary, resources and player decisions. |
| [[Game Design/Advanced Systems and Economy Design/Resource Sources and Sinks\|Resource Sources and Sinks]] | Track creation, removal, transfer and conversion. |
| [[Game Design/Advanced Systems and Economy Design/Scarcity and Resource Management\|Scarcity and Resource Management]] | Make limitations support decisions without trapping players. |
| [[Game Design/Advanced Systems and Economy Design/Currencies Prices and Exchange\|Currencies Prices and Exchange]] | Give currencies a purpose and evaluate exchange costs. |
| [[Game Design/Advanced Systems and Economy Design/Progression Curves and Gates\|Progression Curves and Gates]] | Map the pace of growth, unlocks and access. |
| [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives\|Reward Design and Incentives]] | Connect rewards to behavior and player motivation. |
| [[Game Design/Advanced Systems and Economy Design/Inventory and Itemization\|Inventory and Itemization]] | Design item roles, capacity, loot and equipment decisions. |
| [[Game Design/Advanced Systems and Economy Design/Crafting and Conversion Systems\|Crafting and Conversion Systems]] | Design recipes and the production chains they create. |
| [[Game Design/Advanced Systems and Economy Design/Upgrade Systems\|Upgrade Systems]] | Compare investments, timing and diminishing returns. |
| [[Game Design/Advanced Systems and Economy Design/Character Builds and Specialization\|Character Builds and Specialization]] | Support distinct play styles and meaningful commitment. |
| [[Game Design/Advanced Systems and Economy Design/Economy Balance and Inflation\|Economy Balance and Inflation]] | Diagnose accumulation, market prices and purchasing power. |
| [[Game Design/Advanced Systems and Economy Design/Economy Exploits and Resilience\|Economy Exploits and Resilience]] | Test invariants, repeated requests and unintended loops. |
| [[Game Design/Advanced Systems and Economy Design/Responsible Monetization Design\|Responsible Monetization Design]] | Separate game economy decisions from spending real money. |
| [[Game Design/Advanced Systems and Economy Design/Economy Modeling and Simulation\|Economy Modeling and Simulation]] | Build a ledger, spreadsheet and repeatable model. |
| [[Game Design/Advanced Systems and Economy Design/Economy Design Practice Exercise\|Economy Design Practice Exercise]] | Work through an original production and trade example. |

### Trace the economy from a decision to a measurable result

Start with a workshop where the player can spend material on immediate delivery, reserve it for a required repair kit or invest in future production. Before tuning prices, establish which decisions the economy should create and which resources make those decisions mutually exclusive.

```mermaid
flowchart TD
    A[Define player activity] --> B[Identify scarce resources]
    B --> C[Specify transactions]
    C --> D[Model outcomes]
    D --> E[Test player decisions]
    E --> F[Revise rules]
    F --> C
```

Use [[Game Design/Advanced Systems and Economy Design/Game Economy Fundamentals|economy fundamentals]] to define the boundary of the model. [[Game Design/Advanced Systems and Economy Design/Resource Sources and Sinks|sources and sinks]] establishes where resources enter and leave it, while [[Game Design/Advanced Systems and Economy Design/Scarcity and Resource Management|scarcity]] addresses competing uses and recovery.

Then compare actual alternatives with [[Game Design/Advanced Systems and Economy Design/Economy Modeling and Simulation|economy modeling]]. A useful model must account for timing, capacity, legal actions and the objective. It should not assume every resource can be converted into another at a constant rate.

Use [[Game Design/Advanced Systems and Economy Design/Economy Exploits and Resilience|resilience]] to review transaction invariants before expanding the content library. A mathematically valid model and a correctly implemented transaction are necessary, but neither proves the economy creates enjoyable decisions.

The [[Game Design/Advanced Systems and Economy Design/Economy Design Practice Exercise|Foundry Dispatch exercise]] provides a small shared fixture for these questions. Treat it as a study project, not a prescribed economy architecture.

## Pick the right scale

A puzzle may need a model of three consumable items. A strategy game may need a model of connected production chains. A shared online world may need a population model, trade data and a coordinated plan for changing the live economy.

Don't add a currency just because other games have one. Every resource adds another relationship to teach, tune and maintain. Use [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] to make those relationships readable and [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK]] to connect them to the experience you're designing.

## Explore the numerical rules

Use [[Game Design/Advanced Systems and Economy Design/Economy Modeling and Simulation#Interactive exercise: inspect a resource balance\|the resource balance model]] to compare sources and spending, [[Game Design/Mathematics for Game Designers/Weighted Random Selection#Interactive exercise: change the reward table\|weighted rewards]] to check the chances in a small loot table, and [[Game Design/Mathematics for Game Designers/Growth Curves and Diminishing Returns#Interactive exercise: compare investment and effective health\|diminishing returns]] to examine marginal gains. Each isolates one rule, not a complete economy. Use the existing workbooks when the decision depends on player behavior or development cost.

## Further reading

- Ernest Adams and Joris Dormans, [*Game Mechanics: Advanced Game Design*](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273) (2012).
- Vili Lehdonvirta and Edward Castronova, [*Virtual Economies: Design and Analysis*](https://mitpress.mit.edu/9780262027250/virtual-economies/) (2014).
- Ian Schreiber and Brenda Romero, [*Game Balance*](https://www.routledge.com/Game-Balance/Romero-Schreiber/p/book/9781498799577) (2021).

Changes to shared economy rules can affect every reward and price. See [[Game Design/Game Design Production and Collaboration/Managing Design Changes\|managing design changes]] before committing a change to production.

[[Game Design/World Design and Environmental Systems/Settlements and Points of Interest\|Settlements]] and [[Game Design/AI and NPC Behavior Design/NPC Routines and Schedules\|NPC schedules]] connect resource access to the world and its inhabitants.

[[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Game mathematics]] provides useful foundations for [[Game Design/Mathematics for Game Designers/Growth Curves and Diminishing Returns\|growth]], [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions\|expected outcomes]] and [[Game Design/Design Tooling and Data-Driven Design/Spreadsheets and Balance Models\|balance models]].

## Diagnose the bottleneck before adjusting the economy

A salvage game has a repair station that players rarely use. The team proposes doubling credit income. That may solve an affordability problem, but it won't solve a lack of access to the station, an inventory restriction or a repair that provides little benefit.

Follow a representative player through the complete activity.

| Observation | Question to investigate |
|---|---|
| Player reaches station without enough credits | Can the intended activity earn the required amount? |
| Player has credits but cannot reach station | Does the route or unlock condition restrict access? |
| Player can buy repairs but chooses not to | Is repair worth its opportunity cost? |
| Player buys repairs but still cannot continue | Does the repair restore the capability needed? |

The same low purchase rate can arise from different problems. Record the available resources, reachable purchases and actual decisions before changing a shared rate. Start with a small deterministic fixture, then compare representative player histories.

See [[Game Design/Advanced Systems and Economy Design/Game Economy Fundamentals|economy boundaries]], [[Game Design/Advanced Systems and Economy Design/Economy Modeling and Simulation|simulation]] and [[Game Design/Advanced Systems and Economy Design/Scarcity and Resource Management|recovery routes]].

## Practice economy decisions interactively

- [[Game Design/Advanced Systems and Economy Design/Economy Design Practice Exercise#Playable exercise: Foundry Dispatch|Foundry Dispatch]]: Play the existing eight-shift contract.
- [[Game Design/Advanced Systems and Economy Design/Crafting and Conversion Systems#Interactive exercise: Crafting Batch Planner|Crafting Batch Planner]]: Compare whole-batch capacity and acceptance policies.
- [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives#Interactive exercise: Reward Distribution Explorer|Reward Distribution Explorer]]: Compare equal means and recovery probability.
