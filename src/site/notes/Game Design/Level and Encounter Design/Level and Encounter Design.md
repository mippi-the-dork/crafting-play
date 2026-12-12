---
{"dg-publish":true,"permalink":"/game-design/level-and-encounter-design/level-and-encounter-design/","dg-note-properties":{}}
---

> **Status: In Development.** This section introduces the practical work of level and encounter design. More specialized coverage of individual genres, multiplayer maps, procedural spaces and production workflows is planned.

A mechanic doesn't exist in a vacuum. A jump that feels great in a test room may be frustrating in a narrow corridor. A slow weapon that works in an open arena may become useless in a maze of tight corners. Changing the space can change the game without touching a single weapon or movement parameter. The [[Game Design/Narrative and Quest Design/Narrative and Quest Design\|narrative and quest design section]] expands on the relationship between playable space, story delivery and mission progression. The [[Game Design/Combat Design/Combat Design\|combat design section]] develops the action and enemy relationships that level designers place into a space. For spaces shared by several players, consider [[Game Design/Multiplayer Design/Team Composition and Player Roles\|team composition]] and [[Game Design/Multiplayer Design/Cooperative Game Mechanics\|cooperative mechanics]]. [[Game Design/Puzzle Design/Puzzle Design\|Puzzle design]] considers how spaces and rules can create problems that players work out for themselves. When the space itself varies, [[Game Design/Procedural Content Design/Procedural Level and World Design\|procedural level design]] covers the relationships a generator must preserve. [[Game Design/Game UX UI and Accessibility Design/Game UX Fundamentals\|Game UX fundamentals]] addresses related problems involving spatial readability, controls and player understanding.

That's the job of level design. You're arranging the world so that players can use the game's rules, communicate their intentions through play, face appropriate challenges and experience the things the game is supposed to deliver. The [[Game Design/Playtesting Iteration and Evidence/Playtesting Iteration and Evidence\|playtesting section]] helps you test whether those situations are doing their job.

## What you're designing

| Area | Design question |
|---|---|
| Space | What can the player reach, see, hear or interact with from here? |
| Movement | Which routes are available and what makes choosing one consequential? |
| Encounter | What situation asks the player to respond, and how can they respond? |
| Progress | What changes as the player moves through the space? |
| Communication | How does the player understand their surroundings and available actions? |
| Production | Can the team build, populate, test and maintain this space? |
| Variety | Which decisions change between activities, and which familiar rules remain stable? |

The [[Game Design/Core Mechanics and Systems Design/Core Mechanics and Systems Design\|mechanics and systems section]] provides the foundation. The rules define what is possible. Level design creates situations where those possibilities become relevant.

## Study path

| Chapter | What you'll practice |
|---|---|
| [[Game Design/Level and Encounter Design/Level Design Fundamentals\|Level Design Fundamentals]] | Define the purpose of a playable space and its relationship to the rest of the game. |
| [[Game Design/Level and Encounter Design/Spatial Metrics and Gameplay Geometry\|Spatial Metrics and Gameplay Geometry]] | Measure movement, scale, sightlines, interaction reach and traversal tolerances. |
| [[Game Design/Level and Encounter Design/Greyboxing and Blockouts\|Greyboxing and Blockouts]] | Build a cheap, playable approximation of an idea and test it before expensive production. |
| [[Game Design/Level and Encounter Design/Wayfinding and Environmental Communication\|Wayfinding and Environmental Communication]] | Guide players through a space without making them depend on a single cue. |
| [[Game Design/Level and Encounter Design/Critical Paths and Optional Exploration\|Critical Paths and Optional Exploration]] | Plan routes, gates, shortcuts, objectives and recovery from detours. |
| [[Game Design/Level and Encounter Design/Encounter Design and Composition\|Encounter Design and Composition]] | Combine terrain, threats, resources and objectives into playable situations. |
| [[Game Design/Level and Encounter Design/Encounter and Activity Variety|Encounter and Activity Variety]] | Create distinct decisions using established mechanics, constraints and resource states. |
| [[Game Design/Level and Encounter Design/Spatial Pacing and Intensity\|Spatial Pacing and Intensity]] | Arrange moments of pressure, relief, discovery and anticipation. |
| [[Game Design/Level and Encounter Design/Teaching Mechanics Through Level Design\|Teaching Mechanics Through Level Design]] | Teach rules through situations that let players apply and transfer their knowledge. |
| [[Game Design/Level and Encounter Design/Environmental Storytelling\|Environmental Storytelling]] | Use a space and its changes to support the story players discover or create. |
| [[Game Design/Level and Encounter Design/Level Design Documentation\|Level Design Documentation]] | Communicate intent, layout, dependencies, constraints and acceptance conditions. |
| [[Game Design/Level and Encounter Design/Playtesting and Iterating on Levels\|Playtesting and Iterating on Levels]] | Observe navigation, decisions, failure and pacing in a playable build. |
| [[Game Design/Level and Encounter Design/Level Design Practice Exercise\|Level Design Practice Exercise]] | Design, test and revise a small original station map. |

The [[Game Design/Level and Encounter Design/Level Design Practice Exercise#Verify the routes|Relay Annex route ledger]] is a shared example for this section. Use the paper model to check progression and resource constraints, then use a playable blockout to investigate spatial communication, movement and encounter behavior.

## Where to begin

If you've never made a level, don't start with an entire city. Take a single action and give it a reason to exist in a space. Build two routes to the same destination with different costs. Ask a friend to play without telling them which one to take. Watch where they look and why they commit.

If you've already built a prototype, start with the chapter closest to the problem you're seeing. A navigation issue might not be a layout issue. It could be a misleading interaction cue, a camera limit or an objective that hasn't been communicated. Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|health check]] to separate the symptoms from possible causes.

The [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] and [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK Model]] provide useful ways of checking whether the space follows the game's shared language and supports its intended experience. The [[Game Design/Genre Dissection/Genre Dissection\|genre section]] helps you identify what a particular audience expects to do in a level. None of those tools prescribes a particular layout.


## Establish the relationship between space and the player's capabilities

A room is not a challenge by itself. Its dimensions, connections and objects become meaningful in relation to the character, camera, controls and the systems operating inside it. A six-meter crossing might be trivial for a fast character, demanding for a slow character or impossible for one who cannot cross an intervening obstacle.

Consider a room where a player must move between two sheltered positions while a scanner sweeps across the exposed floor. The level designer needs to understand the scanner's timing, the player's acceleration, where its warning becomes visible and whether the player can stop or reverse direction.

```mermaid
flowchart TD
    A["Intended player decision"] --> B["Character and camera capabilities"]
    B --> C["Geometry and encounter rules"]
    C --> D["Playable blockout"]
    D --> E["Observe decisions and execution"]
    E --> F["Revise the relevant relationship"]
```

The room may work when approached from one direction but fail when approached from another. A player returning through the room might see the warning too late, even though the scanner behaves consistently. Establish which approaches the level supports before choosing the test cases.

Start with [[Game Design/Level and Encounter Design/Level Design Fundamentals|level design fundamentals]], then use [[Game Design/Level and Encounter Design/Spatial Metrics and Gameplay Geometry|spatial metrics]] to establish plausible dimensions. [[Game Design/Level and Encounter Design/Encounter Design and Composition|encounter composition]] addresses the pressures operating within the space, while [[Game Design/Level and Encounter Design/Playtesting and Iterating on Levels|level playtesting]] helps determine which relationship needs changing.

The [[Game Design/Level and Encounter Design/Level Design Practice Exercise|Relay Annex exercise]] provides a deliberately simplified route model. Use it to practice reasoning about route feasibility before adding continuous movement, visibility and encounter timing. The [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production|3Cs contract]] connects those spatial requirements to the wider production team.

## Further reading

- Christopher W. Totten, [*An Architectural Approach to Level Design*](https://www.routledge.com/Architectural-Approach-to-Level-Design-Processes-and-Experiences/Totten/p/book/9781351116305), second edition (2019).
- Robert Yang and collaborators, [*The Level Design Book*](https://book.leveldesignbook.com/), introduction and process chapters.
- Joel Burgess and Nathan Purkeypile, *Modular Level Design for Skyrim* (GDC 2013).

Plan the work between geometry, movement, encounter systems and art with [[Game Design/Game Design Production and Collaboration/Development Dependencies and Risk\|development dependencies and risk]].

The [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|camera, movement and traversal study path]] treats player movement and the view as shared requirements for level design.

The [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]] study path builds from individual levels to routes, regions and persistent changes. [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]] covers the agents that inhabit them.

The [[Game Design/Learning Game Design/Beginner Study Path\|beginner study path]] establishes actions and movement metrics before building a level. [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise\|Signal Crossing]] combines routing, interaction and resource state.