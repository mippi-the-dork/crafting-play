---
{"dg-publish":true,"permalink":"/game-design/genre-dissection/the-genre-execution-and-scoping-blueprint/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This is a Crafting Play production planning framework. Its budgets, audit and scorecard are working tools, not universal technical requirements or a substitute for project estimation.

If you're pitching an online survival game with destructible buildings, you've already committed to more than a set of design ideas. Somebody has to build the destruction, save the world state, handle replication, make the assets and test what happens when players destroy things in an order nobody anticipated. [[Game Design/Procedural Content Design/Authored and Generated Content\|Authored and generated content]] covers the production trade-offs of building and maintaining a generator rather than making every piece by hand.

Genre conventions help you identify those commitments early. The Blueprint takes the desired experience and turns it into a set of questions about inputs, implementation and content production. It's the practical companion to [[Game Design/Genre Dissection/Genre Dissection\|Genre Dissection]] and [[Game Design/Genre Dissection/The Hybridization Collision Matrix\|The Hybridization Collision Matrix]]. Use [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|mechanic specifications]] to establish the observable behavior of a reusable feature before estimating its production cost. [[Game Design/Level and Encounter Design/Level Design Documentation\|Level design documentation]] identifies the space-specific constraints and dependencies a team needs to agree on. [[Game Design/Playtesting Iteration and Evidence/Prototype Validation\|Prototype validation]] helps identify which production assumptions can be tested before committing to content.

## Three budgets

| Budget | What you're spending | Common failure |
|---|---|---|
| Verb and ergonomic | Player attention, input access, learning time and physical effort | Too many competing actions in the same moment |
| Technical architecture | Engineering time, performance, memory, networking and state complexity | Content built before the required system is proven |
| Asset and content | Art, animation, audio, writing, level design, localization and QA capacity | More unique assets and interactions than the team can maintain |

Budgeting doesn't mean setting a universal maximum number of features. It means knowing what each feature costs and what it contributes. A feature can be cheap to prototype but expensive to support across the entire game.

## Verb budgeting

A verb describes something a player does. 'Shoot' is a verb, 'combat' is a larger activity built from several verbs and their rules. Group the actions by their role.

| Tier | Role | Examples |
|---|---|---|
| Primary | Actions that define the core activity and are frequently used | Move, aim, attack, steer, place |
| Secondary | Support actions that create tactical options or resolve situations | Dodge, reload, swap, activate an ability |
| Tertiary | Less immediate management and context | Inventory, skill trees, maps, quest logs |

A tertiary action in one game can be primary in another. An inventory-focused game may be largely about arranging items, and a tactical RPG may offer many important menu actions. The number alone doesn't tell you whether controls are manageable.

| Genre | Initial ergonomic questions | Reference games |
|---|---|---|
| Arena shooter/FPS | Can the player aim, jump, slide and fire when needed? | *DOOM Eternal*, *Titanfall 2* |
| Character action/Soulslike | Can the player manage movement, camera, attacks and defense? | *Devil May Cry 5*, *Elden Ring* |
| RTS | Can players select units, issue orders and monitor different fronts? | *StarCraft II*, *Age of Empires IV* |
| Turn-based RPG/strategy | Are menu choices and comparisons manageable? | *Persona 5*, *Tactics Ogre* |
| Platformer | Do movement, jumping and optional abilities work together? | *Celeste*, *Hollow Knight* |

Make an input map for supported devices. Identify actions that have to happen simultaneously, actions that can wait, and actions that can be grouped into a context. Test remapping, holds, repeated presses, choice overload and accessibility with real users. A controller has a finite number of physical buttons, but no genre has a universal limit of two or three actions. See [[Game Design/Frameworks & Models/DORK Model/Creating Intuitive Controls - A Deliberate Approach\|Creating Intuitive Controls - A Deliberate Approach]].

## Minimum Viable Loop (MVL)

The MVL is the smallest complete cycle of activity that can test the core promise. It isn't the smallest piece of code, and it isn't necessarily an isolated action. For a loot-driven game, a meaningful loop may include both combat and the reward decision. For an interactive narrative, a loop might involve a choice, consequence and new situation.

| Example | Candidate test loop |
|---|---|
| *Vampire Survivors* | Move through threats, collect resources, select an upgrade, face a changed situation |
| *Monster Hunter: World* | Observe, position, attack, manage risk, recover or finish the hunt |
| *Hades* | Enter a room, fight, choose a reward, attempt a new encounter |

These are simplified design observations, not statements about how the developers prototyped their games.

### Load-bearing mechanics vs. trim

A load-bearing mechanic is one whose function is necessary for the intended experience. Surface trim is presentation or supporting content that can be replaced without changing the core activity. The distinction is project-specific. Crafting may be trim in a fighting game and load-bearing in a survival builder. A gripping voice performance may be part of the minimum viable test for a narrative game.

Try the MVL stripping exercise.

1. State the intended loop in terms of actions and consequences.
2. Remove or stub features that aren't needed to test it.
3. Keep enough state, rewards, feedback and context for the intended decisions to make sense.
4. Observe the loop over multiple cycles, including failure and recovery.
5. Add back one dependency when the test shows why it's needed.

### MVL review checklist

- Does the prototype let players complete a representative loop?
- Can they understand what happened and make the next decision?
- Are essential inputs and rules functioning at the fidelity required for this test?
- Are we relying on unbuilt rewards or content to excuse a known problem?
- Which missing features prevent a fair test of the intended experience?

Use [[Game Design/Frameworks & Models/DORK Model/Aligning Player Expectations Through Iterative Prototyping\|Aligning Player Expectations Through Iterative Prototyping]] for test design and [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|Defining Success Metrics]] for deciding what evidence matters.

## Technical and architectural dependencies

Bring engineering into the concept review. Designers need to specify the desired player-visible behavior, constraints and failure cases. Engineers need to evaluate implementation choices. Neither a genre label nor a spreadsheet can select the architecture for them.

### Networking

Rollback predicts inputs or state and revises earlier simulation when new information arrives. Lockstep coordinates simulation steps between participants. Client prediction and server authority are different techniques for making networked actions responsive and validating authoritative state. The GGPO networking SDK is one documented example of rollback with input prediction and speculative simulation. Different approaches can coexist. They're not mutually exclusive genres.

Define acceptable latency, how the game handles corrections, cheating risks, disconnects and state ownership. Test the actual network conditions and hardware. Don't assume all fighters require rollback or all strategy games require deterministic lockstep. A single-player fighting game doesn't need multiplayer netcode at all.

### Persistence and simulation

Serialization is converting game state into a form that can be stored or transmitted and restored. Large simulation games, management games and persistent worlds may need to save many related objects and recover them correctly after updates. Identify what is persistent, what is derived, how versions migrate and what happens if a save is interrupted.

Games such as *RimWorld*, *Crusader Kings III* and *Civilization* provide useful examples of worlds with many changing states. They don't establish one required implementation.

### Spatial streaming and physics

Streaming loads and unloads content as needed. Large worlds, fast vehicles and densely populated scenes may require careful memory and loading budgets. Destructible and persistent objects add state and test cases. Prototype the worst relevant case with realistic density rather than only a quiet map.

| Genre | Engineering questions | Example games to study |
|---|---|---|
| Fighting/brawler | Input timing, hit detection, animation and network corrections if online | *Guilty Gear -Strive-*, *Street Fighter 6* |
| RTS | Unit counts, pathfinding, simulation performance and multiplayer synchronization | *StarCraft II*, *Stormgate* |
| Grand strategy/colony sim | Late-game CPU cost, save/load and AI decisions | *Crusader Kings III*, *RimWorld* |
| Tactical/hero shooter | Responsiveness, authority, prediction, fair visibility and hit validation | *VALORANT*, *Counter-Strike 2* |
| Open-world survival crafting | Streaming, persistence, placement, replication if shared | *Valheim*, *Rust* |

The examples are design reference points. No private engine details are inferred.

## Sensory feedback and pacing

Fast execution and strategic planning have different information needs. Both need clear signals. A fighter may require timing and hit confirmation, while a colony sim may need alerts, hierarchy and time to inspect changing systems.

**Fighting/brawler**

- **Feedback priority:** Anticipation, contact and recovery
- **Failure to look for:** Attacks feel disconnected or visually misleading
- **Study games:** *Street Fighter 6*, *Tekken 8*

**Action RPG/Soulslike**

- **Feedback priority:** Attack poses, effects, sound and spatial danger
- **Failure to look for:** Effects hide threats
- **Study games:** *Elden Ring*, *Nioh 2*

**RTS**

- **Feedback priority:** Unit, objective and resource state
- **Failure to look for:** Important alerts lost in noise
- **Study games:** *StarCraft II*

**Colony sim/grand strategy**

- **Feedback priority:** Readable hierarchy, drill-down detail, meaningful alerts
- **Failure to look for:** Vital facts buried in menus
- **Study games:** *RimWorld*, *Crusader Kings III*

A game running at 60 frames per second presents a frame about every 16.7 milliseconds, but that is not the entire input-to-display latency and is not a universal timing window. Establish measured performance and responsiveness targets with engineering. [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] and [[Game Design/Frameworks & Models/Elemental Tetrad Model/Elemental Tetrad Model\|Elemental Tetrad Model]] cover the presentation, rules and implementation relationship.

## Execution audit and scorecard

| Stage | Evidence to collect |
|---|---|
| Verb isolation and budget | Input map, high-pressure playtest and accessibility concerns |
| MVL boundary | Small playable loop, intended experience and observations |
| Technical dependency | Engineering test and estimates for the riskier behaviors |
| Ergonomic stress test | Controls, camera and information use at peak density |

Review content production separately as part of pipeline feasibility. Rate the four dimensions below 1-5, or Unknown.

| Dimension | Review question |
|---|---|
| Verb budget discipline | Can players execute and understand the required actions? |
| MVL independence | Does the minimum test include the dependencies needed for a fair assessment? |
| Technical alignment | Has the team demonstrated the required behavior within the target budget? |
| Pipeline feasibility | Can representative content be built, revised and tested at the required rate? |

A 1 signals a serious unresolved issue, 3 indicates mixed evidence or risk, and 5 means representative evidence supports the proposed plan. The total is 4-20. Optional triage bands: 16-20 candidate for further validation, 11-15 investigate/mitigate, 4-10 reconsider the project approach. These are local review conventions, not validated estimates of production risk. Unresolved blockers and Unknown ratings can't be averaged away.

## Worked example: Project Aegis

The fictional pitch is high-speed multiplayer sword combat, real-time voxel terraforming, survival crafting skill trees and 100-player battle royale matches.

| Audit | Risk |
|---|---|
| Verb budget | Building and fighting compete for attention and controls |
| MVL | Combat hasn't been proven before adding progression and crafting |
| Technical dependency | Large-scale destruction, combat synchronization and world state are all unproven |
| Ergonomics | Selecting materials interferes with camera control in a fight |

An illustrative initial score is 1, 2, 1, 1 (5/20). It doesn't prove the systems are impossible to combine. They are costly and untested in this particular proposed project.

One alternative is a four-player co-op boss-rush game. Drop the battle royale and voxel terraforming from this pitch, test light attacks, heavy attacks and dodges with camera control, and work with engineering on an appropriate small-session networking approach. Crafting could return later if testing establishes a purpose. A provisional revised paper score of 18/20 is merely a hypothesis. A playable networked encounter and a content throughput test would be more useful.

## Execution patterns

| Pattern | Approach | Example games for comparison |
|---|---|---|
| Vertical slice MVL | Build a representative loop with the fidelity necessary for the test before ramping up content | *Celeste*, *DOOM (2016)* |
| Systemic modular staging | Separate stable rules and content data where useful, then test their integration | *StarCraft II*, *Slay the Spire* |
| Input ergonomics buffer | Test action priority, buffering, layout and information under pressure | *Monster Hunter: World*, *Titanfall 2* |
| Asset scalability gates | Demonstrate reusable assets, data or procedural methods and measure content throughput | *Deep Rock Galactic*, *Dead Cells* |

A vertical slice normally shows a representative piece of the intended production experience. An MVL may be much rougher. Don't confuse the two or assume the entire game needs modularity at the same scale. A solo prototype can often use a much simpler solution.

## Genre scope quick reference

| Genre group | Bottleneck to test | Candidate approach |
|---|---|---|
| Character action and fighting | Collision, input, animation and network timing | Representative combat prototype |
| First-person and hero shooters | Input contention and online state | Input stress test and networking prototype |
| Open-world survival craft | Persistence and streaming | Save/load stress test and representative world cell |
| RTS and grand strategy | Large-scale simulation and AI | Late-game performance test |
| Roguelike/deckbuilders | Combinatorial interactions | Data-driven rules and interaction tests |
| Soulslike/action RPG | Attack readability and animation commitment | Greybox encounter with representative signals |

For authored puzzles such as *The Witness* and *Baba Is You*, a reusable mechanical test and a representative puzzle production pipeline can be more useful than broad procedural content generation. Choose the method based on what's actually hard to make.

Use the [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook\|Concept Stress-Test Workbook]] for a pre-production review and the [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check Workbook]] once the team has production evidence. If there's a conflict with the intended player experience, return to [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|The Player Fantasy Motivation Framework]] before committing to a technical solution.

## Build the smallest version of the expensive relationship

A proposed settlement game alternates between real-time deliveries and a management phase. The designer wants delivery conditions to affect what can be built, while construction changes later delivery routes. A prototype that demonstrates each mode independently cannot prove that relationship.

| Work item | Minimum representation | Reason to include now |
|---|---|---|
| Delivery | One route with two cargo choices | Test whether carrying different supplies changes the run |
| Construction | Two possible improvements | Test what supplies are actually worth |
| Shared state | One inventory and persistent route condition | Prove that both modes read the same result |
| Transition | Complete one delivery, build, start the next | Test the full consequence of the earlier decision |

Use placeholders for the vehicle, settlement and interface. Ask engineering for enough shared state to preserve cargo across the transition. Save and reload, interrupt a delivery and attempt to build with insufficient supplies. These tests expose the integration cost before the team invests in a roster of vehicles or buildings.

Observe whether players change their construction plan after encountering a delivery problem. If the same improvement is always the obvious choice, the loop may not need a separate management mode. Try moving the construction choice to the delivery endpoint before building a larger management interface.

Budget the prototype around unknowns, not presentation fidelity. Once the combined activity works, estimate the work required to create a second route and a second improvement. That gives you a basis for testing content authoring cost rather than assuming the first hand-built example will scale.

See [[Game Design/Genre Dissection/The Hybridization Collision Matrix\|the collision matrix]], [[Game Design/Game Design Production and Collaboration/Design Production Practice Exercise\|the design production practice exercise]] and [[Game Design/Technical Game Design/Technical Design Practice Exercise\|the technical design practice exercise]].

## Estimate the costly variation, not just the first example

A fictional exploration project has 12 authored rooms. The team proposes three interchangeable tools that can each solve the main obstacle in every room.

If each tool needs an individually authored solution in each room, the simplest coverage estimate is:

$$
N_{checks}=N_{rooms}N_{tools}=12\times3=36
$$

That is 36 room/tool pairings, not 36 separate levels or 36 engineer-days. Shared rules might let a single implementation support several pairings. Combinations of two tools, persistent changes and unusual ordering may add cases that this estimate does not include.

| Approach | Production implication |
|---|---|
| Script each solution | Each room has its own authoring and maintenance burden |
| Use shared interaction rules | More work on the underlying rules and validation |
| Restrict tools by room | Lower coverage burden, but fewer opportunities for expression |

Prototype one representative room with all three tools before estimating the remaining rooms. Record which pieces of the solution are reusable, which are custom and which need another discipline. Review the [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility\|feature scoping process]] and [[Game Design/Game Design Production and Collaboration/Managing Design Changes#Work through a shared rule change\|shared rule change example]].


## Estimate variation by ownership rather than multiplying every feature

A fictional delivery game has six routes, three vehicles and two weather states. The first coverage estimate is 6 × 3 × 2 = 36 combinations. That does not establish that the team must author 36 distinct routes.

| Work | Proposed ownership and reuse |
|---|---|
| Route geometry | Level design authors six routes |
| Vehicle behavior | Systems design and engineering establish three handling models |
| Weather effects | Shared rules and presentation assets support two weather states |
| Compatibility | QA and design investigate the applicable route/vehicle/weather combinations |

The estimate describes a potential verification space, not an authoring schedule. If every vehicle requires unique geometry or weather-specific scripted obstacles, some combinations become separate content work. If the rules are shared, many combinations can use the same authored route.

Identify impossible combinations explicitly instead of silently dropping them. If one vehicle is restricted from two routes, four route/vehicle/weather combinations are excluded and 32 remain in the stated scope. The restriction needs a player-facing reason if the game otherwise promises unrestricted selection.

Prototype the hardest representative combination and one inexpensive variation. Record the incremental work rather than treating the first prototype's cost as the cost of every combination.

Use [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility|feature scoping]] and [[Game Design/Genre Dissection/The Hybridization Collision Matrix|the collision matrix]] to identify which shared rules create integration work.

## Further reading

- Tony Cannon and contributors, [GGPO networking SDK documentation](https://github.com/pond3r/ggpo), for one implementation of rollback.

- Jesse Schell, [*The Art of Game Design: A Book of Lenses*](https://www.routledge.com/The-Art-of-Game-Design/Schell/p/book/9781138632059).
- Stephanie Houde and Charles Hill, [*What Do Prototypes Prototype?*](https://doi.org/10.1016/B978-044481862-1/50082-0) (1997).
- Tracy Fullerton, [*Game Design Workshop: A Playcentric Approach to Creating Innovative Games*](https://www.routledge.com/Game-Design-Workshop-A-Playcentric-Approach-to-Creating-Innovative-Games-Fifth-Edition/Fullerton/p/book/9781032607009).

Use [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility\|feature scoping and feasibility]] to translate the chosen experience into a workload that includes integration, authoring and verification.
