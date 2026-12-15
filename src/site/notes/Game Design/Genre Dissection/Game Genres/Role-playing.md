---
{"dg-publish":true,"permalink":"/game-design/genre-dissection/game-genres/role-playing/","dg-note-properties":{}}
---

# Role-playing

> **Status: Needs Polish.** This page is a living reference. The categories overlap and the examples are starting points for further study.

Role-playing games (RPGs) let players inhabit and develop characters whose abilities, choices or relationships affect what happens. Character statistics, equipment, narrative decisions and party composition are common ways of supporting that experience. Not every RPG has branching dialogue, combat or a level system. [[Game Design/Narrative and Quest Design/Branching and Reactive Narratives\|Branching and reactive narratives]] addresses the content and state costs of supporting different character choices. [[Game Design/Advanced Systems and Economy Design/Character Builds and Specialization\|Character builds]] explores how equipment and abilities can support different roles without turning every choice into a raw stat ranking. [[Game Design/Combat Design/Weapons and Ability Design\|Weapons and abilities]] explores the action roles behind equipment and build decisions. In multiplayer RPGs, [[Game Design/Multiplayer Design/Team Composition and Player Roles\|team roles]] and [[Game Design/Multiplayer Design/Multiplayer Progression\|shared progression issues]] affect how those characters play together. When RPG content varies, [[Game Design/Procedural Content Design/Procedural Mission Design\|procedural mission design]] considers the dependencies between quests, locations and characters.

Character progression is more interesting when it changes the decisions a player can make. A skill that opens a new path or changes how combat works can give a build its own identity. A series of upgrades that only increases damage can still support a power fantasy, but the encounters need to change alongside it. See [[Game Design/Frameworks & Models/DORK Model/Progression Transparency\|Progression Transparency]].

Plan the relationship between character power and player skill. A statistical check can reward preparation, while an execution challenge rewards timing and positioning. If both matter, test which one dominates. Define what a player can reasonably accomplish with an unconventional build and what happens when they invest badly. Avoid offering choices that look different but lead to the same result without a reason. Use [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|the Player Fantasy Motivation Framework]] to decide whether a build should primarily support mastery of the controls, mastery of the character system, expression, or some combination.

Narrative choices and systemic interactions add state that must persist through quests, dialogue and combat. Scope those interactions before promising that every choice changes the world.

### Prototype a character build

| Choice | What to test |
|---|---|
| Equipment vs. abilities | Do they change the player's options or only the output of the same action? |
| Character vs. player skill | Can preparation or execution compensate for weakness in the other? |
| Party roles | Does every party member have a useful job in more than one encounter? |
| Resources and recovery | Does spending a resource now change a future decision? |
| Respecialization | Can players change a build, and what does that cost? |

Try building one obstacle with a combat route, skill-based route and resource-based route. Give three characters different strengths and run each through the obstacle. Then try a character whose build uses none of the obvious answers. Test whether the game offers a weaker solution, a new objective or a clear explanation of why the character needs to prepare.

Read [[Game Design/Genre Dissection/Genre Glossary\|Genre Glossary]] for related progression structures and [[Game Design/Genre Dissection/The Hybridization Collision Matrix\|The Hybridization Collision Matrix]] for evaluating their interaction with real-time combat, tactical play and narrative.

**Games to study**

**Baldur's Gate 3 (2023)**: An adaptation of Dungeons & Dragons uses dice checks, character builds, companions and tactical encounters. Larian's [official feature overview](https://baldursgate3.game/about) and [2020 character creation development update](https://baldursgate3.game/news/community-update-8-character-creation_9) provide primary context for character choices and reactivity. The latter predates full release and should not establish final balance values. Study how the game offers several approaches to an obstacle.

**Chrono Trigger (1995)**: Time travel, Active Time Battle combat and combined character techniques tie story progression to party decisions.

**Rogue (1980)**: Turn-based dungeon exploration, randomized items and permanent character loss make knowledge and risk management central. It is also the historical namesake of roguelikes.

## Test whether two builds actually play differently

In a fictional expedition RPG, create two character specializations. A guardian can protect an ally and hold a narrow passage. A scout can bypass hazards and identify hidden routes. Equip both with a basic attack so either can complete a short expedition.

| Loop | Guardian example | Scout example |
|---|---|---|
| Encounter | Hold a passage while an ally repairs a gate | Find the alternate route and avoid confrontation |
| Expedition | Choose supplies for defending others | Choose supplies for exploration |
| Character development | Add a new protective action | Unlock a new observation or traversal option |

Use one location with two obstacles and one objective. The guardian and scout should encounter the same world rules. Let both complete the objective without requiring an inventory full of equipment or a dozen levels of progression.

If every obstacle can be handled more quickly by the character with higher attack damage, the fictional roles are not expressed by the rules. Compare completion routes, resource use and reasons for choosing an action. Ask players to describe how their character would handle a different obstacle.

Do not require both builds to finish in exactly the same time. A difference in cost or risk may be useful if the player understands it and feels the specialization matters. Ensure there is a reasonable route for each intended build and that the reward does not invalidate one of them.

See [[Game Design/Advanced Systems and Economy Design/Character Builds and Specialization\|character builds and specialization]] and [[Game Design/Narrative and Quest Design/Quest Design Practice Exercise\|the quest design practice exercise]]. Compare [[Game Design/Genre Dissection/Game Genres/Fighting\|Fighting]] where move timing may dominate character statistics.

## Measure whether a build changes a decision

A fictional encounter offers a locked service gate, a guard and an exposed route. A technician can bypass the gate with a tool. A negotiator can talk to the guard. Either build can take the exposed route.

| Build | Distinct action | Possible cost |
|---|---|---|
| Technician | Bypass gate | Uses a charge |
| Negotiator | Ask for access | Requires a prior favor |
| Either | Take exposed route | Time and risk |

Test two encounters with different costs and resources. If the technician always bypasses and the negotiator always talks, the build determines the answer rather than creating a decision. Vary the context so each action sometimes competes with the shared route. Do not make every obstacle artificially require the player's strongest skill.

Use [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Copy-ready fantasy alignment worksheet\|the fantasy alignment worksheet]] to describe what the player gets to do, and the [[Game Design/Advanced Systems and Economy Design/Scarcity and Resource Management\|scarcity guide]] to investigate resource costs.

# Western RPG

Western RPG is a historical and stylistic label, not a rule about where a game must be made. Games associated with the tradition often emphasize character creation, systemic choice, quest resolution or player-directed exploration. There are many exceptions.

Decide what character choices actually affect. A speech skill might offer a new dialogue route, reduce the cost of an encounter or expose information, rather than simply produce a larger number. Don't assume every available route needs equal content. Build a quest state model that tracks what happened and what the relevant characters know.

Test conflicting quests, unusual character builds and player actions that happen in an unexpected order. Branching at every opportunity creates a considerable writing and QA burden. See [[Game Design/Frameworks & Models/DORK Model/Narrative Branching\|Narrative Branching]].

**Games to study**

**Baldur's Gate 3 (2023)**: Character abilities, companions, interactive environments and D&D-style checks create overlapping approaches to quests and encounters.

**The Witcher 3: Wild Hunt (2015)**: A strongly authored protagonist combines investigation, combat preparation and decisions with quest consequences. It demonstrates that a Western RPG need not begin with a blank-slate character.

**Fallout: New Vegas (2010)**: Faction reputation, skill checks and VATS connect role definition, narrative choices and combat.

# Japanese RPG

Japanese RPG (JRPG) describes a family of traditions and influences rather than a fixed set of mechanics or a developer's nationality. Authored parties, character-driven stories and structured progression are common. Combat may be turn-based, time-based or real-time.

Design party members around different responsibilities, resources and relationships. A character with a unique mechanic should have encounters that make it useful. If players can win every fight by repeating the same action, additional commands may create menu complexity without depth.

Think about how long routine encounters take, how frequently new abilities arrive and how the player catches up with characters outside the active party. Story pacing and combat progression should reinforce each other.

**Games to study**

**Final Fantasy VII (1997)**: Active Time Battle, equippable Materia and Limit Breaks support flexible party builds and dramatic combat moments.

**Persona 5 (2016)**: Calendar commitments and Confidants connect social choices with dungeon progress. Weaknesses, One More, Baton Pass and All-Out Attacks reward coordinated party actions.

**Dragon Quest XI: Echoes of an Elusive Age (2017)**: Turn-based battles, skill development and Pep states combine familiar commands with party-specific opportunities.

# Action RPG

Action RPGs combine character development with direct, usually real-time combat. Position, timing, movement and aiming can matter alongside equipment and statistics.

Define what a build changes about combat. Faster attacks, reach, status effects and resource use create different decisions. Higher damage alone may make the same decision easier. Test a low-power but skilled player and a high-power but inexperienced one. Decide how much each can overcome through execution or preparation.

Animation commitment, avoiding damage, hit reactions and equipment feedback need to agree with character statistics. Coordinate attack data with combat animation and enemy design. See [[Game Design/Genre Dissection/Game Genres/Fighting#Weapon-based Fighting\|weapon-based combat]].

**Games to study**

**Diablo**: Loot, character classes and skills combine with real-time dungeon combat. Study how changing equipment affects the value of actions.

**Dragon's Dogma (2012)**: Vocation abilities, climbing large enemies and Pawn companions make anatomy and party behavior part of combat.

**Elden Ring (2022)**: Ashes of War, stance breaks, Spirit Ashes and varied equipment support different approaches to exploration and boss encounters.

# Dungeon Crawler

Dungeon crawlers emphasize navigating dangerous spaces, finding resources and handling encounters across a sustained expedition. They may use tile-based movement, parties, procedural layouts or authored puzzles, but none is required.

Plan an expedition around decisions to press on or return. Inventory, health, spell resources, shortcuts and mapping can make the distance from safety meaningful. Distinguish a deliberate navigation challenge from a confusing map interface.

When creating additional floors, vary the problems players solve rather than only raising enemy statistics. A new formation, spatial rule or kind of trap can change which party abilities matter.

**Games to study**

**Wizardry: Proving Grounds of the Mad Overlord (1981)**: Grid exploration, party composition, spell management and returning from dangerous expeditions create cumulative risk.

**Etrian Odyssey (2007)**: Player-created maps and visible FOE encounters make navigation and planning central to survival.

**Legend of Grimrock (2012)**: Tile-based real-time movement, party combat and environmental puzzles connect spatial timing with dungeon exploration.

# Tactical RPG

Tactical RPGs combine character development with positional combat and carefully planned actions. Grids, turns, terrain, movement ranges and party roles are common, but some use continuous spaces or different time systems.

Establish movement, attack and ability rules before balancing the roster. Position should create trade-offs: safety, access to a target, support range and vulnerability. Preview outcomes where useful, while leaving uncertainty that genuinely serves the game. [[Game Design/Genre Dissection/Game Genres/Strategy#Turn-Based Strategy\|Turn-based strategy]] offers useful comparisons for clarity and action economy.

Persistent character growth can make early mistakes compound. Test underleveled parties, neglected units and recruitment or recovery options. Consider how permanent loss, resets and difficulty settings affect attachment to characters.

**Games to study**

**Final Fantasy Tactics (1997 Japan, 1998 North America)**: Jobs, height, Brave, Faith and related combat modifiers link character construction with battlefield position.

**Fire Emblem: Three Houses (2019)**: Monastery activities, weapon durability, unit relationships and Divine Pulse connect long-term development to tactical combat.

**Tactics Ogre: Reborn (2022)**: The CHARIOT rewind system, Union Level caps and branching story decisions connect encounter experimentation with persistent progression.

# Rogue-like

The historical roguelike tradition takes its name from Rogue and commonly uses turn-based grid movement, procedural dungeons, resource scarcity and permanent death. Modern usage is broader, often including action games or card games built around repeated runs. Roguelite is a useful label for many hybrids, especially those with persistent progression, but the boundary isn't universal.

Design around what changes between runs and what carries forward. Variation needs to create new decisions rather than randomly replace a good plan with an unwinnable situation. Define generation constraints, encounter pools and how the player learns item or enemy behavior. A permanent upgrade can reward repeated attempts, but it may also reduce the importance of mastery if it solves every early challenge automatically.

Test many seeds and unusual combinations. Separately assess procedural fairness, long-term progression and the quality of each individual run.

Rogue is a valid example of both an RPG and a historical roguelike. Its appearance in the opening examples reflects that overlap, not a reason to exclude it from this category. The three games below show different directions the run structure took in later games.

**Games to study**

**The Binding of Isaac: Rebirth (2014)**: Procedural rooms, item combinations and persistent unlocks make different runs produce different combat problems.

**Slay the Spire (2019 full release)**: Drafting, relics and route choices combine deck construction with repeatable turn-based runs.

**Hades (2020)**: Real-time combat, boons, persistent upgrades and narrative events connect repeated escape attempts with longer-term goals.

# Soulslike

Soulslike describes games influenced by the combat, exploration and failure structures associated with FromSoftware's Souls games. Common traits include deliberate attack commitments, stamina or other limited resources, checkpoints, difficult encounters and persistent build choices. The precise combination differs.

Make enemy attacks readable enough for players to learn from mistakes. Telegraphs, recovery windows and consistent collision rules support that process. Difficulty can come from the decisions players must make, not from concealing the rules. If a runback is long, ask what the player learns or risks during it.

Tune dodge, guard, healing and enemy pressure as a system. A defensive option that avoids all damage with little commitment may remove the purpose of the others. Support build variety by testing different ranges, armor, timing and resource strategies.

**Games to study**

**Dark Souls III (2016)**: Stamina, bonfires, weapon movesets and recoverable souls connect deliberate combat with the consequences of death.

**Elden Ring (2022)**: Open exploration, Spirit Ashes, Ashes of War and stance damage create additional ways to prepare for combat.

**Lies of P (2023)**: Weapon assembly, guard recovery and Perfect Guard offer different commitments, while narrative choices give the protagonist additional context.

# Deckbuilder Roguelike

Deckbuilder roguelikes combine in-run deck construction with repeated attempts and varying encounters. The player generally starts with a limited collection of actions and adds, upgrades or removes cards as the run progresses.

The deck's size and the probability of drawing a useful card matter as much as individual card strength. Adding an attractive card can weaken a reliable deck by making its key actions less frequent. Build multiple viable combinations and give players opportunities to adapt when the offered cards don't fit their initial plan.

Test encounter order and card pools together. A counter to poison that arrives before any poison options is different from one offered after a player committed to that build. Show what the player can expect from enemies, cards and turn order.

**Games to study**

**Slay the Spire (2019 full release)**: Visible enemy intent, card rewards, relics and route decisions make deck reliability and risk management central.

**Monster Train (2020)**: Defending multiple floors combines deck construction with unit placement and capacity management.

**Wildfrost (2023)**: Countdown-based actions and board position create timing considerations alongside card selection and upgrades.

[[Game Design/World Design and Environmental Systems/Macro Progression and World Gating\|Macro progression]] and [[Game Design/AI and NPC Behavior Design/Social NPCs and Relationships\|social NPCs]] address connections between quests, world access and character relationships.


## Test whether specialization survives character progression

A fictional RPG offers a guardian build and a scout build. Both can complete an expedition. The guardian can absorb a hazardous passage by spending one shield charge. The scout can take an alternate route by spending one mobility charge.

| Progression state | Guardian opportunity | Scout opportunity |
|---|---|---|
| Early | Protect the group through a dangerous passage | Find and traverse an alternate route |
| Middle | Protect against a new combination of threats | Choose between several reachable routes |
| Late | Decide when protection is worth a limited charge | Decide when mobility is worth a limited charge |

Now suppose a universal upgrade grants unlimited protection against every passage hazard. It may improve both builds numerically while making the guardian's defining decision irrelevant. The issue is not necessarily unequal damage output; the progression reward has removed a reason to specialize.

Prototype one early and one late encounter using the same build identities. Record which actions remain useful, which decisions disappear and whether the player has a reason to change their approach. Equal completion rates do not establish distinct play styles if both builds use the same dominant action.

Use [[Game Design/Advanced Systems and Economy Design/Character Builds and Specialization|character builds and specialization]] to document the intended capabilities and [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework|player fantasy]] to determine which decisions should survive progression.
