---
{"dg-publish":true,"permalink":"/game-design/genre-dissection/game-genres/simulation/","dg-note-properties":{}}
---

# Simulation

> **Status: Needs Polish.** This is a working genre reference. The categories overlap, and these examples offer starting points for further study.

Simulation games model selected parts of a real or fictional system and let players interact with their consequences. Accuracy is always relative to what is being modeled. The goal may be training, experimentation, storytelling, managing resources or enjoying the sensation of operating a vehicle. [[Game Design/Advanced Systems and Economy Design/Economy Modeling and Simulation\|Economy simulation]] provides a small reproducible model for examining resource stocks and changes over time. See [[Game Design/Puzzle Design/Systemic and Physics-Based Puzzles\|systemic and physics puzzles]] for challenges that depend on understanding simulated behavior.

A simulation is not a copy of reality. It is a collection of rules that produces consequences the player can observe. Decide which relationships matter, then choose an appropriate level of detail. An aircraft trainer needs different fidelity from a farming management game. Adding another variable that produces no new decisions only increases the cost of understanding and maintaining it. Use the [[Game Design/Frameworks & Models/SSM Framework/SSM Framework\|SSM Framework]] to compare the actual model with the information and expectations available to the player. The [[Game Design/Theory/Case Studies/Upcoming Case Studies/The Sims - Game Theory\|Sims case study]] is an example of how a simulation can include scheduling decisions and coordination problems.

### Prototype the model

| Variable | Design question |
|---|---|
| Inputs | Can the player understand which actions affect the system? |
| State | What data persists and what can be observed? |
| Abstraction | Which details can be simplified without defeating the purpose? |
| Feedback | Can the player trace a change to its likely cause? |
| Edge cases | What happens with no resources, extreme inputs or conflicting actions? |

Prototype a small system with one input, two interacting variables and an observable result. Test what happens when changing one variable alone and when changing both. Make the rules consistent across repeated runs. See [[Game Design/Frameworks & Models/Elemental Tetrad Model/Elemental Tetrad Model\|Elemental Tetrad Model]], [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] and [[Game Design/Genre Dissection/Genre Glossary\|Genre Glossary]].

Ian Bogost, *Persuasive Games: The Expressive Power of Videogames* (2007), is useful further reading on how modeled rules can express an argument. A simulation reflects design choices about what to represent and what to leave out.

**Games and related examples to study**

**The Sims 4 (2014)**: Needs, objects, relationships and character behaviors form a social simulation with player direction.

**Microsoft Flight Simulator (2020)**: Aircraft systems, weather and geographical representation illustrate a simulation whose fidelity varies across individual components and settings.

**Farming Simulator 22 (2021)**: Machinery, crop cycles and equipment economics connect operating vehicles to a larger production process.

## Choose a model that exposes useful consequences

Create a small fictional greenhouse with two growing beds. The water tank starts with eight units and receives three units each turn. Each bed can consume up to two units per turn. The player decides how much to distribute before the turn resolves.

The immediate activity is inspect, adjust and observe. A growing cycle asks the player to plan around the shared supply. Later cycles introduce different conditions rather than merely bigger numbers.

| Turn | Start | Supply | Both beds consume | Remaining |
|---|---:|---:|---:|---:|
| 1 | 8 | 3 | 4 | 7 |
| 2 | 7 | 3 | 4 | 6 |
| 3 | 6 | 3 | 4 | 5 |

This is a deliberately simplified model. If consumption stays above supply by one unit per turn, the reserve gradually falls. Show the reserve and the change per turn. Do not imply these quantities model real greenhouse operation.

Test whether the player can explain why the tank falls, then let them adjust one bed's allocation. If they believe the water is disappearing at random, the state feedback may be at fault. Add another variable only when it changes a meaningful decision. For example, storage capacity may create a reason to save water during a period of surplus. A decorative temperature statistic with no gameplay consequence is not a deeper simulation.

Use [[Game Design/Advanced Systems and Economy Design/Economy Modeling and Simulation\|economy modeling]] and [[Game Design/Core Mechanics and Systems Design/Systems Design Practice Exercise\|the systems design practice exercise]]. Compare [[Game Design/Genre Dissection/Game Genres/Strategy\|Strategy]] when opposition creates the main planning problem.

## Decide how much detail the model needs

Return to the greenhouse prototype. If the tank starts at 8 units and receives 3 per turn while both beds consume 4, it falls by 1 per turn. The following graph shows the reserve assuming no other changes.

```mermaid
xychart-beta
    x-axis "Turn" [0, 1, 2, 3, 4, 5]
    y-axis "Reserve" 0 --> 8
    line [8, 7, 6, 5, 4, 3]
```

Suppose you introduce a simulated valve that leaks one unit whenever it is left open. It deserves a place in the model if the player can observe the leak, decide when to close it and understand the resulting change. If the valve simply removes water with no observable cue or countermeasure, it may add complexity without adding a useful decision.

Test one additional variable at a time. The [[Game Design/Advanced Systems and Economy Design/Economy Modeling and Simulation#Reproduce the balance model in a spreadsheet\|resource balance worksheet]] lets you vary the income and spending assumptions before writing the simulation.

# Life Simulation

Life simulation models aspects of daily life, relationships, schedules, development and personal needs. Some games let the player directly control characters, while others ask the player to influence routines or allocate time.

Define which needs compete and how characters behave without input. If every need falls at the same rate, managing them may become a repetitive checklist. Give autonomous actions recognizable causes and allow players to intervene or delegate. Long-running state raises QA costs, especially when time passes or characters leave and return. Avoid treating a particular cultural model of a good life as a universal rule.

**Games and related examples to study**

**The Sims (2000)**: Needs, object interactions and relationships create stories as characters follow or depart from player plans.

**Animal Crossing: New Horizons (2020)**: Real-time calendar events, collecting, decorating and village relationships support routine and self-directed projects.

**Princess Maker 2 (1993)**: Scheduling, education and character statistics create different long-term outcomes. Study the consequences of competing uses of time.

# Vehicle Simulation

Vehicle simulation emphasizes operating a vehicle and understanding its responses. Steering, traction, braking, suspension, engine behavior and environmental conditions may matter, but different vehicles demand different models.

Choose what the player needs to predict accurately. A truck hauling cargo may need weight distribution and turning clearance more than highly detailed engine maintenance. Tune controls to communicate response without relying only on physical peripherals. Work with engineering on physics stability, collision, camera movement and input support. Explain assisted modes without implying that every player must use expert settings.

**Games and related examples to study**

**Euro Truck Simulator 2 (2012)**: Euro Truck Simulator 2 connects cargo contracts, fuel, traffic and vehicle handling.

**Farming Simulator 22 (2021)**: Farming Simulator 22 uses specialized equipment for tasks with different controls, attachments and operating conditions.

**MudRunner (2017)**: MudRunner combines terrain deformation, traction, cargo and vehicle recovery.

# Construction and Management Simulation

Construction and management simulation asks players to create or operate an environment over time. Placement rules, routes, resources and autonomous agents connect construction decisions with later results.

Separate building costs from operating costs. A cheap facility may be expensive to keep running. Show service coverage, bottlenecks and unmet needs so players can diagnose a problem. Test placement before and after traffic increases. Agents may behave reasonably alone and create an inefficient queue as a group. Give players ways to intervene without requiring them to manually manage every agent.

**Games and related examples to study**

**RollerCoaster Tycoon (1999)**: Ride construction, guest needs and finances make layout and operations interdependent.

**Dwarf Fortress (2006)**: Materials, jobs, personalities and threats create a detailed simulation of a settlement. Study how overlapping systems create surprising consequences.

**RimWorld (2018)**: Colonist needs, work priorities and events produce different stories from similar starting conditions.

# Business Simulation

Business simulations model organizational choices such as pricing, staffing, inventory, production, financing or service delivery. They can teach relationships in a simplified economy without accurately modeling real markets.

Build an intelligible feedback loop between investment, operating cost and customer demand. A decision should have a cost and a visible result. Tune how quickly the consequences emerge, because an excessively delayed signal makes it hard to learn. Show why an operation is losing money or failing to meet demand instead of relying only on a red balance indicator.

**Games and related examples to study**

**Lemonade Stand (early computer versions, including 1973)**: Weather, pricing, inventory and demand illustrate a simplified business decision loop.

**Capitalism (1995)**: Production, supply chains, pricing and competition form interconnected economic systems.

**Two Point Hospital (2018)**: Room placement, patient queues, staffing and facilities connect service quality with operating costs.

# Farming Simulation

Farming simulations model agriculture or the life surrounding it. Some emphasize machinery and production, while others focus on relationships, seasons, routine and developing a home.

Design calendars and resource flows around meaningful choices rather than chores that must be completed in the same order every day. Define what happens when a crop is missed or the player changes plans. Give visible signals for growth, maintenance and selling opportunities. Long seasons and irreversible scheduling choices need accessible forecasts or recovery paths.

**Games and related examples to study**

**Harvest Moon / Story of Seasons (1996 original Japanese release)**: Crop cycles, livestock and relationships tie farm work to daily routines. Different franchise naming histories should be distinguished.

**Stardew Valley (2016)**: Farming, energy, time, relationships and exploration compete for the player's daily attention.

**Farming Simulator 19 (2018)**: Machinery, land, crops and logistics emphasize running agricultural operations.

# God Game

God games put players in a position of high-level influence over autonomous characters or worlds. Instead of issuing every action directly, the player may shape terrain, establish incentives, perform interventions or observe an evolving population.

Make the relationship between influence and autonomous behavior legible. A villager may have goals of their own, but inexplicable behavior makes it difficult to plan. Use inspection tools and visible priorities. Define which world changes agents respond to and how conflicting influences are resolved. Test behavior at population extremes.

**Games and related examples to study**

**Populous (1989)**: Terrain shaping and indirect influence alter the opportunities available to followers.

**Black & White (2001)**: Miracles, settlements and a creature create different channels for influencing the world.

**WorldBox - God Simulator**: Sandbox interventions and simulated populations let players experiment with the consequences of world changes.

# Space Simulation

Space simulation models or interprets spacecraft operations, navigation, orbital mechanics, trade or exploration. Accurate orbital behavior is useful in one type of space game, while another may prioritize the fantasy of piloting a craft.

Select the frame of reference and the simulation timescale. The player must understand orientation, thrust and travel without getting lost in interface conventions. Where travel time is compressed, ensure the abstraction has predictable consequences. Test transitions between flight, docking, surface activity and menus as separate control states.

**Games and related examples to study**

**Elite Dangerous (2014)**: Elite Dangerous connects piloting, navigation, trade and exploration across a large modeled galaxy.

**Kerbal Space Program (2015 full release)**: Vehicle construction, thrust, staging and orbital trajectories let players learn through experimentation. The [publisher's game description](https://store.steampowered.com/app/220200/KerbalSpaceProgram/?l=english) describes spacecraft assembly and aerodynamic and orbital models; it does not independently validate their physical accuracy.

**Star Citizen (playable development builds)**: A changing project that combines spacecraft operations, travel and on-foot play. Specify the build rather than treating planned features as completed.

# Immersive Sim

Immersive sims emphasize systemic interaction and player-directed problem solving in authored spaces. They needn't simulate every detail of reality. Their value often comes from mechanics sharing rules across situations.

Define a small set of verbs that work on several object types. If electricity can affect one device, decide whether a similar device responds in the same way. Shared rules create useful combinations but also multiply edge cases. Track which doors, AI states, environmental objects and quest triggers can be affected together. Test surprising approaches before blocking them. See [[Game Design/Frameworks & Models/DORK Model/Consistent World Logic - Nurturing Player Engagement\|Consistent World Logic - Nurturing Player Engagement]] and [[Game Design/Genre Dissection/Game Genres/Sandbox - Open World\|Sandbox - Open World]].

**Games and related examples to study**

**Deus Ex (2000)**: Skills, augmentations, conversation and routes support different approaches to objectives.

**Dishonored (2012)**: Powers, stealth, combat, traversal and environmental interactions give players several ways to approach a space.

**Prey (2017)**: Tools, abilities, physical objects and environmental access can turn the same obstacle into different problems.

[[Game Design/World Design and Environmental Systems/Time Weather and Environmental Cycles\|Environmental cycles]] and [[Game Design/AI and NPC Behavior Design/NPC Routines and Schedules\|NPC schedules]] give examples of choosing the right detail for a simulation.


## Compare simulation fidelity against a decision boundary

A fictional irrigation simulation models a reservoir and two fields. The reservoir starts with ten water units, receives three per day and can supply either two or four units per field. Assume no evaporation, leakage or capacity limit in the first prototype, and apply daily inflow before withdrawals.

| Daily allocation | Total withdrawal | Net reservoir change per day |
|---|---:|---:|
| Low to both fields | 4 | -1 |
| High to one, low to the other | 6 | -3 |
| High to both fields | 8 | -5 |

After two days of high allocation to both fields, the reservoir is empty. A third identical allocation is infeasible with only three units of new inflow. Define what happens when demand exceeds available water; do not let a negative reservoir silently authorize consumption.

A more detailed version might add evaporation or soil retention. Include the additional variable if it changes decisions the player needs to make, such as choosing irrigation times, investing in storage or selecting a crop. If it changes only background numbers without affecting meaningful decisions, a simpler model may be more useful.

Compare the two models at a scarcity boundary and check conservation at every transition. Ask whether players can explain the change in available options, not whether they believe the simulation looks more realistic.

Use [[Game Design/Advanced Systems and Economy Design/Economy Modeling and Simulation|economy modeling]] and [[Game Design/Frameworks & Models/SSM Framework/SSM Framework|the SSM Framework]] to separate the underlying simulation from the information available to players.
