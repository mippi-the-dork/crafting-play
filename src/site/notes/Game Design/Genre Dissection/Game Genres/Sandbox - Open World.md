---
{"dg-publish":true,"permalink":"/game-design/genre-dissection/game-genres/sandbox-open-world/","dg-note-properties":{}}
---

# Sandbox - Open World

> **Status: Needs Polish.** This is a working genre reference. The categories overlap, and these examples offer starting points for further study.

Sandbox and open world are related, not identical. An open world gives players access to a large space with relatively flexible routes or objectives. A sandbox emphasizes tools and systems players can combine toward their own goals. A game can offer either without the other. [[Game Design/Level and Encounter Design/Critical Paths and Optional Exploration\|Critical paths and optional exploration]] separates required progression from choices about movement and discovery. [[Game Design/Procedural Content Design/Procedural Level and World Design\|Procedural world design]] examines the constraints involved when parts of a world are generated.

Design the reasons a player moves through the world, not only the size of the map. A large area is useful when distance, routes, discoveries or activities affect decisions. A sandbox needs rules that work in more than one situation. If every object requires a custom scripted interaction, expanding the world becomes expensive and the player cannot reliably predict the results. The [[Game Design/Theory/Case Studies/Minecraft - Game Theory\|Minecraft]] and [[Game Design/Theory/Case Studies/Upcoming Case Studies/The Legend of Zelda - Breath of the Wild - Game Theory\|Breath of the Wild]] studies offer two different contexts for this question: shared sandbox rules and a single-player systemic adventure.

### Prototype the world at small scale

| Design choice | What to test |
|---|---|
| Navigation | Can players orient themselves without constant markers? |
| Density | Is there enough meaningful activity between destinations? |
| Shared rules | Do equivalent objects respond consistently? |
| Persistence | Can changes survive travel, saves and reloads? |
| Agency | Can players choose an approach that still leads to meaningful consequences? |

Build a small region with two landmarks, a problem with several approaches and a tool that works in more than one place. Test a player who ignores the intended path. Coordinate with engineering on streaming, AI, persistence and performance before scaling the region. See [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]], [[Game Design/Genre Dissection/The Genre Execution and Scoping Blueprint\|The Genre Execution and Scoping Blueprint]] and [[Game Design/Genre Dissection/Genre Glossary\|Genre Glossary]].

For a developer perspective, Takuhiro Dohta, Hidemaro Fujibayashi and Satoru Takizawa, [*Change and Constant: Breaking Conventions with The Legend of Zelda: Breath of the Wild*](https://www.gdcvault.com/play/1024562/Change-and-Constant-Breaking-Conventions-with-The-Legend-of-Zelda-Breath-of-the-Wild) (GDC 2017), discuss the changes to the series and their implementation.

**Games and related examples to study**

**Minecraft (2011 full release)**: Blocks, resource gathering, crafting and survival share rules that support construction and experimentation.

**Garry's Mod (2006)**: Physics tools, objects and player-created modes illustrate sandbox play without requiring an authored continuous open world.

**Teardown (2022 full release)**: Destructible environments and tools turn planning routes through a space into an objective-based sandbox problem.

## Test whether a small world supports self-directed goals

Build a small valley with a river, a broken bridge, a hill, a supply shed and tools to move lightweight objects. There are two authored objectives, but the player can also choose to create a crossing or reach the hill to gain a view of the valley.

The immediate loop is perceive an opportunity, act and inspect the result. A journey connects activities and discoveries. Across visits, a persistent world lets the player build on earlier changes.

| Behavior | What it might tell you |
|---|---|
| Player uses crates to cross the river | The object and traversal rules combine usefully |
| Player follows only the objective marker | The goal may be clear, but other opportunities may not be readable |
| Player moves crates to reach the hill | A rule intended for one obstacle transfers to another |
| Player abandons an activity and cannot resume it | Persistence or navigation needs review |

Ask players what they would like to do before assigning an objective. Observe whether the tools allow a reasonable version of that goal. Then have them leave the valley and return. Are their changes still present? Can they understand the world after an interruption?

If every object is a special-case scripted prop, adding more terrain will not solve the lack of freedom. First make two or three rules work in multiple contexts. Evaluate unintended solutions as candidates for useful systemic play before removing them.

See [[Game Design/World Design and Environmental Systems/World Design Practice Exercise\|the world design practice exercise]] and [[Game Design/World Design and Environmental Systems/Exploration Loops and Discovery\|exploration loops and discovery]]. Compare [[Game Design/Genre Dissection/Game Genres/Simulation\|Simulation]] for model fidelity.

## Test a rule outside its authored encounter

The valley prototype establishes that crates can be moved and stacked. Now add a ledge, a shallow stream and a broken lookout ladder. Do not create a separate scripted crate interaction for each obstacle.

```mermaid
flowchart TD
    A[Define crate rule] --> B["Test three contexts:<br/>stream, ledge, access"]
    B --> C[Record exceptions]
```

These outcomes are possible uses of the rule, not promises that any specific physics implementation supports them. Define mass, dimensions, placement constraints and persistence, then test the actual relationships.

| Result | Design question |
|---|---|
| Works at all three sites | Does the world communicate these opportunities? |
| Only works at the stream | Is the limitation a rule or an encounter-specific exception? |
| Bypasses the entire level | Is that desirable expression or does it skip required progression? |

Track cases where an interaction transfers to a new context. Work with engineering to identify which objects and states must persist when returning to the area.

See [[Game Design/Procedural Content Design/Authored and Generated Content\|authored and generated content]] and [[Game Design/Frameworks & Models/DORK Model/Consistent World Logic - Nurturing Player Engagement#Document exceptions to a reusable rule\|world logic]].

# Open World RPG

Open world RPGs combine character growth, quests and systemic or authored exploration in a relatively open environment. The map may also contain restricted regions, instanced dungeons or gated progression.

Decide how quest state, enemy difficulty and player growth interact. A fixed difficulty region can reward preparation and convey danger, while scaling can keep more areas viable. Both have costs. Test quests in unexpected order and make sure characters can acknowledge important previous events. Don't make the map a checklist unless clearing activities is part of the desired experience. See [[Game Design/Genre Dissection/Game Genres/Role-playing\|Role-playing]].

**Games and related examples to study**

**The Elder Scrolls V: Skyrim (2011)**: The Elder Scrolls V: Skyrim offers exploration, character builds, factions and questlines in a shared world.

**The Witcher 3: Wild Hunt (2015)**: The Witcher 3: Wild Hunt connects investigations, contract preparation and quest outcomes across regional maps.

**Fallout: New Vegas (2010)**: Fallout: New Vegas uses skills, factions and dialogue choices to support alternate approaches and destinations.

# Open World Action-Adventure

Open world action-adventures combine movement through an expansive environment with combat, traversal, discovery or authored missions. The world is part of the player's decision space.

Create routes that work for the movement abilities the game provides. Introduce encounters through landmarks, environmental cues and approachable goals. If an authored mission depends on a specific arrival direction, either support alternate approaches or communicate the restriction. Test interruptions between mission beats and how players resume. Compare [[Game Design/Genre Dissection/Game Genres/Action\|Action]] and [[Game Design/Genre Dissection/Game Genres/Adventure\|Adventure]].

**Games and related examples to study**

**Grand Theft Auto V (2013)**: Grand Theft Auto V combines authored missions with driving, traversal and activities across a shared city and surrounding region.

**The Legend of Zelda: Breath of the Wild (2017)**: The Legend of Zelda: Breath of the Wild uses climbing, gliding, environmental rules and reachable vistas to invite self-directed exploration.

**Horizon Zero Dawn (2017)**: Horizon Zero Dawn connects machine encounters, scouting, traversal and resource collection to routes through its world.

# Open World Survival

Open world survival makes movement, preparation and resource scarcity part of staying alive across a connected or broadly explorable environment.

Map the relationship between safety, resources and hazardous routes. If all valuable resources are next to a permanent safe base, exploration may lose its purpose. If every journey is punishing, players may stop experimenting. Define what the player can predict about conditions and what can change. Persistence, spawn rules and save handling affect long-term play. See [[Game Design/Genre Dissection/Game Genres/Adventure#Survival\|Survival]]. [[Game Design/Advanced Systems and Economy Design/Crafting and Conversion Systems\|Crafting and conversion]] examines recipe chains and shared ingredients as parts of a wider systemic game.

**Games and related examples to study**

**The Long Dark (2017)**: The Long Dark uses cold, fatigue, supplies and regional travel to make journeys consequential.

**Green Hell (2019)**: Green Hell connects injuries, environmental threats and resource knowledge with decisions about where to travel.

**The Forest (2018)**: The Forest combines construction, exploration, resource gathering and hostile encounters in a survival setting.

# Open World Simulation

Open world simulation lets players operate within a large modeled environment. The useful question is which parts of the world affect the simulation, not merely how big it is.

Keep travel, time and geographic representation aligned with the intended actions. A large distance can be meaningful if it affects fuel, weather, navigation or logistics. It can be unnecessary delay if travel has no decisions. Define how simulation detail changes with distance from the player. Test time acceleration, state persistence and transitions between areas.

**Games and related examples to study**

**Microsoft Flight Simulator (2020)**: Large-scale geography provides context for navigation, weather and aircraft operation.

**Kerbal Space Program (2015 full release)**: A solar system of bodies and orbital trajectories gives construction and planning consequences beyond launch. The [publisher's game description](https://store.steampowered.com/app/220200/KerbalSpaceProgram/?l=english) distinguishes sandbox access to parts from the progression structures of other modes.

**Elite Dangerous (2014)**: Elite Dangerous connects travel, trading and spacecraft control across a large galaxy.

# Open World Racing

Open world racing connects roads, routes, events and vehicle handling in an explorable space. The world may allow races to emerge from the same roads used for free driving.

Make routes readable at speed. Landmarks help orient players, while event design needs clear boundaries and approaches. Street traffic, road barriers and shortcuts change the value of a route. Test driving toward an event from an unexpected direction and rejoining after a crash. Avoid confusing a large navigation map with a compelling racing route. See [[Game Design/Genre Dissection/Game Genres/Racing\|Racing]].

**Games and related examples to study**

**Burnout Paradise (2008)**: Burnout Paradise uses a connected road network, intersections and route choice for events.

**Forza Horizon 4 (2018)**: Forza Horizon 4 integrates roads, terrain, vehicle variety and seasonal changes during its original seasonal format.

**Need for Speed Most Wanted (2005)**: Street races, police pursuits and city routes share the same explorable space.

# Open World Strategy

Open world strategy combines strategic planning with a map that supports location-dependent decisions and relatively flexible movement. Some use a campaign map with separate battles. Others operate in a continuous simulated world.

Consider where and when strategic choices are made. A travel distance can determine supply, response time or vulnerability. Give enough information to plan without exposing every opponent's intent. Define how actions outside the player's immediate view resolve. Test whether the world state produces choices instead of events that occur regardless of planning.

**Games and related examples to study**

**Mount & Blade II: Bannerlord (2020 early access, 2022 full release)**: Travel, settlements, recruitment and battles connect campaign decisions with direct combat.

**Total War: Three Kingdoms (2019, campaign layer)**: A strategic campaign map supports territorial planning and separate tactical battles. It is not a continuous open world in the usual action-game sense.

**Kenshi (2018)**: Kenshi combines squad management, travel, settlements and autonomous factions in a sandbox setting.

# Open World Exploration

Open world exploration emphasizes discovery, navigation and learning about places. Combat or collecting can support the journey, but finding something meaningful should be a reward in its own right.

Plan what a player can notice from a distance, what they discover on arrival and what makes them curious about the next location. Use contrast, silhouettes, routes and environmental storytelling rather than relying entirely on map pins. Test whether optional discoveries lead to further exploration or distract from a clear objective.

**Games and related examples to study**

**Outer Wilds (2019)**: Outer Wilds uses spatial clues, a changing system and a ship log to connect discovery with knowledge progression.

**Subnautica (2018) _(Exploration Focus)_**: Subnautica uses depth, equipment and environmental threats to give exploration new constraints.

**Sable (2021)**: Sable uses traversal, landmarks and observations to support self-directed exploration.

# Open World Crafting

Open world crafting connects gathered resources with tools, equipment and consumables. Crafting is useful when it changes what a player can do, not just when it adds a recipe list.

Design recipes around meaningful differences in availability, transport, prerequisites and use. Explain why an item cannot be made and which materials are missing. Test whether players hoard everything because value is unclear. Consider storage, search and batch crafting when the number of recipes grows. See [[Game Design/Genre Dissection/Game Genres/Adventure#Survival\|Survival]].

**Games and related examples to study**

**Don't Starve (2013)**: Don't Starve combines resource collection, crafting recipes and changing hazards across a survival world.

**Subnautica (2018)**: Subnautica connects material collection, fabrication and equipment to increasing exploration depth.

**Valheim (2021 early access)**: Gathering, crafting stations, upgrades and biome progression tie preparation to travel and encounters.

# Open World Building

Open world building emphasizes changing or creating spaces through construction. Some games use blocks, others place modular structures or freely position objects.

Define snapping, collision, stability, permissions and feedback before expanding the asset catalog. The player should understand why placement fails. Test rebuilding, dismantling, vertical construction and unusual combinations. In multiplayer, ownership and destruction rules affect whether construction remains worthwhile. Design expressive possibilities while keeping performance budgets practical.

**Games and related examples to study**

**Minecraft (2011)**: Minecraft uses a shared block system for both environmental change and player construction.

**Dragon Quest Builders 2 (2018 Japan, 2019 worldwide)**: Modular building interacts with quests, NPC needs and settlement goals.

**Terraria (2011)**: Terraria uses a 2D tile world, crafting, building and NPC housing rules.

# Open World Multiplayer

Open world multiplayer places several players within an explorable environment where they can influence each other's experiences. Persistence, server boundaries and session size vary.

Define what changes one player can make to another's space, resources or progress. Decide how cooperation, conflict and recovery work when players are absent. Account for harassment, griefing and moderation early. Engineering needs to support authority, replication and persistence, but the design team must define what outcomes are acceptable. See [[Game Design/Genre Dissection/Game Genres/Massively Multiplayer Online\|Massively Multiplayer Online]].

**Games and related examples to study**

**Rust (2013 early access, 2018 full release)**: Resource collection, construction and player conflict make persistence and group coordination important.

**Sea of Thieves (2018)**: Sea of Thieves combines ship cooperation, exploration, objectives and encounters with other crews.

**Ark: Survival Evolved (2017 full release)**: Taming, building, resources and server settings create different relationships between cooperation and conflict.

[[Game Design/World Design and Environmental Systems/Open Linear and Hub-Based Worlds\|World structures]], [[Game Design/World Design and Environmental Systems/Exploration Loops and Discovery\|exploration loops]] and [[Game Design/World Design and Environmental Systems/World Density and Content Distribution\|world density]] expand the world-design questions raised by this genre.


## Test a self-directed goal against persistent world rules

A fictional open world lets players transport supplies, build small bridges and open shortcuts. One player wants to establish a reliable route to a remote workshop rather than immediately follow the main quest.

| World event | Expected systemic consequence |
|---|---|
| Player builds a bridge | Crossing becomes possible for permitted actors |
| Player removes the bridge | Crossing is no longer supported |
| Player travels away and returns | The authored persistence policy determines whether the bridge remains |
| A quest begins near the crossing | Quest logic respects the actual crossing state or provides a documented alternative |

The player's self-directed goal depends on the interaction of construction, navigation and persistence. A bridge that works only during its tutorial is an authored interaction, not necessarily a reusable world rule.

Prototype a small area with two destinations, one crossing and a route alternative. Test construction, removal, leaving the area, returning and beginning a quest in each relevant world state. Check that actors cannot use a removed bridge and that mandatory progression does not require a bridge the player was permitted to destroy without a recovery option.

Observe whether players formulate goals using the shared rules rather than waiting for a quest marker. A larger map or more buildable objects cannot compensate for rules that do not carry meaningful consequences between situations.

Use [[Game Design/Core Mechanics and Systems Design/Systemic Design and Emergence|systemic design]] to define shared interactions and [[Game Design/Level and Encounter Design/Critical Paths and Optional Exploration|critical paths and optional exploration]] to protect required progression without eliminating player freedom.
