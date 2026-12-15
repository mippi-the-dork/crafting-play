---
{"dg-publish":true,"permalink":"/game-design/genre-dissection/game-genres/massively-multiplayer-online/","dg-note-properties":{}}
---

# Massively Multiplayer Online (MMO)

> **Status: Needs Polish.** This is a working genre reference. The categories overlap, and these examples offer starting points for further study.

Massively multiplayer online (MMO) games support large numbers of players interacting within an online service, often with persistent characters, communities, economies or shared world state. There is no universally accepted player-count threshold. A game with a large player base and small separate matches is not automatically an MMO. The [[Game Design/Multiplayer Design/Multiplayer Cooperative and Competitive Design\|multiplayer design section]] covers the underlying player interactions and session rules.

Design what players share and how they affect one another. A persistent economy needs resource sources, trade and removal rules. A shared world needs ways to distribute players across activities without eliminating the sense of community. A social game needs communication, moderation and safe participation. These are design and production problems, not merely server capacity. The [[Game Design/Theory/Case Studies/Upcoming Case Studies/World of Warcraft - Game Theory\|World of Warcraft - Game Theory]] study looks at group contributions, personal rewards and repeated interaction. Use [[Game Design/Analysis/Cheating & How Game Design Can Help Prevent It\|Cheating & How Game Design Can Help Prevent It]] to consider abuse and fair play alongside the team's security and moderation plans. [[Game Design/Advanced Systems and Economy Design/Economy Balance and Inflation\|Economy balance]] distinguishes currency creation from changes in the prices players actually pay.

### Prototype the shared experience

| Design question | What to test |
|---|---|
| Population | Does the activity work with both few and many players? |
| Persistence | What changes survive a session or disconnect? |
| Communication | Can people cooperate without voice chat? |
| Economy | Can undesirable advantages accumulate indefinitely? |
| Safety | Can users report, block and recover from disruptive behavior? |

Prototype one shared activity with observable contributions from several players. Run it with a low population, an overcrowded group and a disconnect. Work with engineering on replication, authority, partitioning and persistence. See [[Game Design/Genre Dissection/The Genre Execution and Scoping Blueprint\|The Genre Execution and Scoping Blueprint]] and [[Game Design/Genre Dissection/Genre Glossary\|Genre Glossary]]. Microsoft's Xbox Accessibility Guideline 120 covers accessible communication.

**Games and related examples to study**

**World of Warcraft (2004)**: Shared zones, quests, group activities and character progression illustrate a persistent service with instanced content.

**EVE Online (2003)**: Trade, corporations and territorial conflict create long-term relationships among players.

**Final Fantasy XIV: A Realm Reborn (2013)**: An authored narrative, persistent characters and group duties demonstrate different forms of shared and individually experienced play.

## Test persistence before increasing population

Imagine a shared settlement where players deliver materials to repair a public bridge. The bridge requires 12 bundles. Players can contribute at different times, and successful repair opens a route for the entire settlement.

The local loop is collect and deliver. The group loop is coordinate, see the combined progress and use the repaired bridge. The persistent loop is return to a world changed by other people.

| Initial state | Event | Expected result |
|---|---|---|
| 9 bundles delivered | Two players deliver 2 each at the same time | Bridge completes once, and the extra bundle follows a defined overflow rule |
| Bridge completed | A third player arrives later | They see the repaired bridge and can use it |
| Delivery in progress | A client disconnects before confirmation | On return, the state is reconciled without duplicating the contribution |

Start with two clients and a simulated third participant. Ask engineering to provide a reliable event log and a way to reproduce delayed arrival or reconnection. Design owns the overflow rule, contribution eligibility and the information players receive. Engineering owns the authoritative state and synchronization implementation.

If the bridge opens only for the final contributor, the shared objective has become a personal quest. If people join after completion and can't work out what changed, the social accomplishment loses context. Test those conditions before assuming that a larger population will improve the experience.

Use [[Game Design/Multiplayer Design/Multiplayer Design Practice Exercise\|the multiplayer practice exercise]] and [[Game Design/Social and Community Systems Design/Social Design Practice Exercise\|the social design practice exercise]] to specify player relationships. See [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles\|state ownership]].

## Design for the number of players who arrive

Imagine a persistent world event where players repair three pumps before floodwater reaches a settlement. You expect 12 participants but need it to work in a quiet shard as well as a crowded one.

| Participants | Fixed requirement | Example outcome |
|---:|---:|---|
| 2 | 24 repairs | 12 each |
| 6 | 24 repairs | 4 each |
| 12 | 24 repairs | 2 each |
| 24 | 24 repairs | 1 each |

Assume each repair contributes equally and every participant helps. The table exposes an effort problem, not a prediction of event success. At two participants the task might be tedious. At 24 it may end before late arrivals understand what to do.

A prototype could set a minimum workload and add secondary objectives as participation increases. Define whether the event scales with players present at the start, players currently contributing, or another deliberate measure. Test joining, leaving and rejoining near the completion boundary.

> [!tip] Separate completion and contribution
> Completing the event doesn't establish that everyone had an opportunity to participate. Record who arrived, which tasks were available and which contributions were accepted.

See [[Game Design/Multiplayer Design/Shared Objectives and Resources\|shared objectives and resources]] and [[Game Design/Social and Community Systems Design/Guilds and Persistent Communities\|persistent communities]]. Determine technical feasibility with engineering before promising a scale target.

# MMORPG

MMORPGs combine persistent online relationships and communities with character progression and role-playing. They can have authored story content, open zones, instanced activities or a mix.

Decide how players at different levels can play together and what contributions each role makes. Test group formation, reward distribution and the effect of repeated endgame content on earlier progression. Build catch-up and return paths when intended. Changes to a live character system require communication and migration planning.

**Games and related examples to study**

**EverQuest (1999)**: Classes, zones and group encounters illustrate interdependence in a persistent RPG world.

**Guild Wars 2 (2012)**: Dynamic events, character abilities and cooperative activity offer a contrast with strictly party-based encounters.

**Old School RuneScape (2013, derived from 2007 RuneScape)**: Skills, trade and long-term character development provide a different progression structure from level-and-raid models.

# MMOFPS

MMO first-person shooters combine shooting and large online battle spaces or populations. Persistent territory, logistics and large-scale objectives may be part of the experience.

Small firefights must remain readable within the larger conflict. Give players local goals and information about the wider battle without requiring them to manage everything. Test uneven population, respawn rules, equipment access and whether reinforcement paths create predictable bottlenecks. Coordinate network and performance constraints with engineering.

**Games and related examples to study**

**WWII Online: Battleground Europe (2001)**: Combined arms and persistent campaign structure connect local battles to broader territory control.

**PlanetSide 2 (2012)**: Large-scale faction conflict, vehicles and bases create objectives beyond individual kills.

**MAG (2010)**: A historical large-session shooter reference. Its large matches illustrate coordination and hierarchy, not proof of an uninterrupted persistent MMO world.

# MMO Strategy Games

MMO strategy games combine planning, resource decisions and competition within a persistent online environment. Actions may unfold while players are offline or operate through separate timed encounters.

Decide which actions can happen in a player's absence and how players receive understandable updates. Protect against exploitative group advantages and make recovery or exit feasible. Time-based progression should not require constant checking or punish healthy breaks. See [[Game Design/Genre Dissection/Game Genres/Strategy\|Strategy]].

**Games and related examples to study**

**OGame (2002)**: Persistent space-economy and fleet management create long-horizon interactions.

**Travian (2004)**: Settlements, alliances and resource management demonstrate asynchronous strategic competition.

**Rise of Kingdoms (2018)**: Shared-map movement, alliance activity and persistent development provide a mobile strategy comparison.

# MMO Racing Games

MMO racing games combine vehicle competition with persistent online identity, shared spaces or communities. Many online racers use small event sessions rather than massively shared races.

Define how players meet, enter events and maintain progression between sessions. Separate vehicle tuning from event matchmaking so inexperienced players can find appropriate competition. Test travel, connection failures and crowded spaces. A shared garage or social hub alone does not make a game an MMO.

**Games and related examples to study**

**Need for Speed World (2010)**: A historical online racing service with shared streets and player progression.

**The Crew (2014)**: An historical open-world online driving game with cooperative activities and a shared world structure.

**Forza Horizon 5 (2021)**: An adjacent open-world racer with online sessions and events. Its multiplayer features do not inherently make it an MMO.

# MMO Sports Games

MMO sports games connect sports competition with persistent teams, communities or player development. A service may support many users while still running individual matches with small groups.

Separate social progression from competitive match rules. Define how team or character power affects fair competition and how players can participate together. Test matchmaking, disconnections and team formation. Specify whether a game is an MMO or merely an online sports service.

**Games and related examples to study**

**PangYa (2004, related online golf examples: Shot Online and Albatross Overdrive)**: Online golf communities and progression provide a contrast to ordinary isolated matches. Shot Online is a separate title.

**FreeStyle Street Basketball (2004)**: Online team matches and character identity illustrate social sports play.

**EA Sports FC Online (2018 original FIFA Online 4 release)**: Persistent team-building and match competition are features of an online sports service, not necessarily massive shared matches.

# MMO Simulation Games

MMO simulations let people participate in a shared modeled environment, often with long-lasting state or player-created activity. Some emphasize a social world, others transport or logistics.

Decide which simulated changes must be consistent across clients and which are local. Use readable rules for shared objects, ownership and collisions. Account for different play schedules and server population. Moderation and recovery from disruptive interactions are part of the experience.

**Games and related examples to study**

**Second Life (2003)**: A virtual social world with user-created spaces and economic interactions.

**TruckersMP (2014, multiplayer modification for Euro Truck Simulator 2 and American Truck Simulator)**: Shared roads and community driving rules provide an adjacent large-scale transport simulation.

**Foxhole (2017 early access, 2022 full release)**: Persistent wars, logistics, construction and player-run supply link individual work with shared strategic outcomes. The [developer-published game description](https://store.steampowered.com/app/505460/Foxhole/) and [official FAQ](https://www.foxholegame.com/faq) describe the persistent war and player roles. These living sources do not establish the exact mechanics of the early-access build.

# MMOTCG

MMO trading card games are a descriptive grouping for online card or collection games with persistent communities, trading, progression or world activities. A large online audience is not equivalent to one massively shared game state.

Design the collection, match and social systems separately. If a card is shared, traded or modified, define what persists. Consider how new players build usable decks and how competitive rule changes affect existing collections. Avoid treating paid random acquisition as a required characteristic.

**Games and related examples to study**

**Urban Rivals (2006)**: Collectible characters and online card battles provide a persistent collection comparison.

**PoxNora (2006)**: Grid-based tactics and collectible runes combine card-like construction with online matches.

**HEX: Shards of Fate (2013 crowdfunding, later playable releases)**: A historical digital card-game project with online collection and RPG-style ambitions. Distinguish implemented features from originally proposed ones.

# MMO Social Games

MMO social games emphasize shared spaces, communication, expression and community activity. Some are virtual worlds rather than games with explicit win conditions.

Give players ways to participate at different levels of commitment. Design communication, permissions and boundaries before introducing user-generated content. Blocking, reporting, moderation, age-appropriate safeguards and privacy are baseline requirements. Test how newcomers find activities without relying on unsolicited interactions.

**Games and related examples to study**

**Habbo (2000)**: Virtual rooms, avatars and community interaction provide a persistent social-world example.

**Club Penguin (2005)**: A historical child-oriented social world combining avatars, minigames and moderated spaces.

**VRChat (2017 Steam early access)**: User-created worlds, avatars and multiplayer interaction offer a social platform comparison.

# MMO Sandbox Games

MMO sandboxes emphasize player-directed goals and systemic interactions in shared online environments. Resource extraction, crafting, trade, territorial control and community projects may produce long-running activity.

Define ownership, rights and resource flows before building a large world. If players can alter another player's work, make the consequences and recovery options clear. Test whether small groups can participate against established groups. See [[Game Design/Genre Dissection/Game Genres/Sandbox - Open World\|Sandbox - Open World]].

**Games and related examples to study**

**Ultima Online (1997)**: Skills, crafting, trade and persistent world interactions provide an early online sandbox reference.

**Star Wars Galaxies (2003, pre-Combat Upgrade period)**: Professions, player economies and housing illustrate the role of non-combat players in a persistent world.

**Albion Online (2017)**: Player-driven equipment, gathering, crafting and territorial activity connect economic and competitive choices.

# MMO Battle Royale Games

MMO battle royale is a descriptive overlap between large online services and battle royale formats. Most battle royale matches end and reset, while credentials or progression persist outside them. The match itself is not necessarily a persistent world.

Design the match population, elimination and reset rules independently of service progression. Test pacing when fewer players remain, reconnection behavior and whether progression outside a match creates unfair advantages inside it. Historical services may no longer be available.

**Games and related examples to study**

**H1Z1: King of the Kill (2016)**: A historical large-session elimination format rather than an ongoing persistent world within each match.

**PlanetSide Arena (2019)**: A historical large-scale session shooter project with battle royale elements. It is a comparison, not a currently playable service claim.

**World of Warcraft: Plunderstorm (2024 original event)**: A battle royale mode within an MMO service. Match rules and persistent MMO character systems are distinct.

Persistent worlds support relationships even when players are not online together. See [[Game Design/Social and Community Systems Design/Guilds and Persistent Communities\|Guilds and Persistent Communities]] and [[Game Design/Social and Community Systems Design/Asynchronous Social Play\|Asynchronous Social Play]].


## Specify what happens when a participant leaves a shared activity

A fictional online settlement has a communal repair project requiring twelve delivered material units. Three players contribute five, four and three units respectively. The project completes when the accepted shared total reaches twelve, regardless of whether all three contributors are still online.

| Event | Shared state requirement | Individual consequence to define |
|---|---|---|
| Contribution accepted | Increase the project total once | Record the player's accepted contribution |
| Contributor disconnects | Retain accepted materials | Preserve recognition according to the reward policy |
| A request is retried | Do not count the same delivery twice | Return a comprehensible result |
| Project completes | Resolve the completion state once | Communicate eligibility and how to claim any reward |

If the four-unit delivery is submitted twice because of a retry, the accepted total must still be twelve rather than sixteen. This is a design requirement for the shared activity, not a prescription for a network implementation. Engineering determines how to enforce the authoritative transaction and QA verifies failure and recovery cases.

Test players arriving at different stages, disconnecting before and after acceptance, and returning after completion. Decide whether someone who arrives late has another useful contribution available. A shared objective can be technically correct but offer little participation if it is completed before most players encounter it.

Use [[Game Design/Social and Community Systems Design/Asynchronous Social Play|asynchronous social play]] to plan participation across sessions and [[Game Design/Multiplayer Design/Multiplayer Progression|multiplayer progression]] to establish what belongs to the individual versus the shared world.
