---
{"dg-publish":true,"permalink":"/game-design/genre-dissection/genre-dissection/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This is the main navigation and analysis page for Crafting Play's genre research. Individual genre entries will continue to evolve.

Calling a game a shooter tells you something about how it plays. Calling it horror tells you something about the experience it's trying to create. Calling it an MMO tells you something about the structure of its shared world. Those labels aren't interchangeable. And a single game can be all three. [[Game Design/Narrative and Quest Design/Player Identity and Role\|Player identity and role]] helps compare the role offered by a game regardless of its genre label. [[Game Design/Advanced Systems and Economy Design/Game Economy Fundamentals\|Game economy fundamentals]] gives us a way to examine resource decisions independently of genre labels. Use [[Game Design/Multiplayer Design/Multiplayer Design Fundamentals\|multiplayer design fundamentals]] to separate the relationships between players from genre labels. [[Game Design/Puzzle Design/Puzzle Design\|Puzzle design]] is a discipline that can be applied across many of these genres.

Genre dissection is the process of separating those characteristics so you can make better design decisions. You're looking at what players actually do, what the rules make possible, what players expect and why the experience matters to them. The labels are useful when they help you ask the right questions. If you're studying the subject for the first time, the [[Game Design/Welcome\|Welcome page]] provides a route through the basic design concepts and genre analysis. [[Game Design/Core Mechanics and Systems Design/Core Mechanics and Systems Design\|Core Mechanics and Systems Design]] helps you translate those activities and expectations into rules you can build. The [[Game Design/Level and Encounter Design/Level and Encounter Design\|level design section]] shows how to make those activities possible within playable spaces.

[[Game Design/Learning Game Design/Reading Game Design Research\|Reading Game Design Research]] explains how to apply genre research and developer accounts without assuming they predict what your audience will enjoy.

## What is a genre?

A genre is a recognizable grouping of games based on shared patterns. Depending on the context, people may group games by interaction, structure, theme, experience, audience or platform conventions. The boundaries overlap and change over time.

Thomas H. Apperley's [*Genre and Game Studies: Toward a Critical Approach to Video Game Genres*](https://doi.org/10.1177/1046878105282278) (2006) examines how genre categories based on visuals and narrative can obscure shared gameplay structures. Dominic Arsenault's [*Video Game Genre, Evolution and Innovation*](https://eludamos.org/index.php/eludamos/article/view/vol3no2-3) (2009) argues that shared experiences matter to genre, not just technical implementation. Both are useful reminders that genre is more than a fixed list of mechanics.

| Lens | What you're describing | Example |
|---|---|---|
| Functional | How the player acts and how rules resolve actions | First-person shooting, turn-based tactics, platforming |
| Experiential | What the player is meant to feel or pursue | Dread, mastery, relaxation, discovery |
| Thematic | Fiction, subject matter or tone | Cyberpunk, historical, fantasy |
| Structural | How play is organized across space, time or people | Open world, run-based progression, MMO |
| Format or purpose | Medium, audience context or intended use | Tabletop adaptation, party game, educational game |

A label can occupy multiple lenses. Survival horror combines a type of experience with recognizable constraints and activities. An open-world RPG describes both spatial structure and role-playing patterns. Two games can share a visual style while offering fundamentally different play.

The taxonomy here is a working classification for designers, not a universal industry standard. Store tags, academic definitions and players' vocabulary serve different purposes. Valve's Steam documentation and store announcements, for example, distinguish genre, theme and player-mode browsing.

## Why dissect genres?

A genre label can help you make a first prediction about what players expect. It can't guarantee the outcome. Dissection helps you identify which assumptions to test instead of building a feature because it worked in somebody else's game.

- **Pre-production:** Establish the core activity, expected rules, likely dependencies and scope.
- **Prototype diagnosis:** Trace actions, rule changes, feedback and what the player learns.
- **Hybridization:** Examine where systems reinforce or contradict each other.
- **Multidisciplinary discussion:** Give design, engineering, art, audio, narrative and QA a shared vocabulary.

Use a prototype to challenge the model. Good preparation reduces some forms of waste, but it doesn't remove the need for iteration. A spreadsheet that predicts a resource loop isn't a substitute for experiencing the decisions.

### Where to start

| If you need to... | Use... |
|---|---|
| Find a genre, subgenre or descriptive label | [[Game Design/Genre Dissection/Genre Glossary\|Genre Glossary]] |
| Understand what attracts players to an experience | [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|The Player Fantasy Motivation Framework]] |
| Combine mechanics or genres without undermining the core | [[Game Design/Genre Dissection/The Hybridization Collision Matrix\|The Hybridization Collision Matrix]] |
| Decide what to build and prove first | [[Game Design/Genre Dissection/The Genre Execution and Scoping Blueprint\|The Genre Execution and Scoping Blueprint]] |
| Challenge an established convention | [[Game Design/Genre Dissection/The Convention Subversion Framework\|The Convention Subversion Framework]] |
| Record a pre-production concept review | [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook\|Concept Stress-Test Workbook]] |
| Diagnose a playable build | [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check Workbook]] |
| Review what happened after development | [[Game Design/Workbooks & Tools/Post-Mortem/Design Autopsy Workbook\|Design Autopsy Workbook]] |

## Common video game genres

The category pages include mechanics, common conventions, hybridization and design challenges. Some are interaction families, some describe the experience, and others describe format or purpose. Keep those distinctions in mind instead of forcing every game into one box.

### Interaction families

- [[Game Design/Genre Dissection/Game Genres/Action\|Action]]: Execute and respond to changing situations. **Investigate:** Timing, movement, control and recovery. [[Game Design/Genre Dissection/Game Genres/Action#A playable action loop: the moving platform rescue\|Worked example]].
- [[Game Design/Genre Dissection/Game Genres/Adventure\|Adventure]]: Explore, discover, solve or progress through events. **Investigate:** Guidance, obstacles, context and discovery. [[Game Design/Genre Dissection/Game Genres/Adventure#A playable investigation: the missing signal\|Worked example]].
- [[Game Design/Genre Dissection/Game Genres/Fighting\|Fighting]]: Compete in direct combat using distinct actions. **Investigate:** Spacing, timing, counterplay and readability. [[Game Design/Genre Dissection/Game Genres/Fighting#Diagnose a defensive option using one exchange\|Worked example]].
- [[Game Design/Genre Dissection/Game Genres/Music - Rhythm\|Music - Rhythm]]: Engage with musical or rhythmic patterns. **Investigate:** Timing windows, feedback, audio and accessibility. [[Game Design/Genre Dissection/Game Genres/Music - Rhythm#Separate a timing problem from a reading problem\|Worked example]].
- [[Game Design/Genre Dissection/Game Genres/Puzzle\|Puzzle]]: Infer rules and solve constraints. **Investigate:** Information, reasoning and failure recovery. [[Game Design/Genre Dissection/Game Genres/Puzzle#Diagnose the difference between solving and discovering the rules\|Worked example]].
- [[Game Design/Genre Dissection/Game Genres/Racing\|Racing]]: Drive, pilot or otherwise compete in movement and speed. **Investigate:** Handling, routes, opposition and time. [[Game Design/Genre Dissection/Game Genres/Racing#Make two corners reward different driving decisions\|Worked example]].
- [[Game Design/Genre Dissection/Game Genres/Shooter\|Shooter]]: Aim and use ranged attacks. **Investigate:** Target selection, mobility, positioning and feedback. [[Game Design/Genre Dissection/Game Genres/Shooter#Make weapon selection matter inside an encounter\|Worked example]].
- [[Game Design/Genre Dissection/Game Genres/Simulation\|Simulation]]: Interact with a model of a process or fictional system. **Investigate:** Rules, feedback, degree of abstraction. [[Game Design/Genre Dissection/Game Genres/Simulation#Choose a model that exposes useful consequences\|Worked example]].
- [[Game Design/Genre Dissection/Game Genres/Sports\|Sports]]: Play or manage activities modeled on sports. **Investigate:** Rules, tactics, physical execution or management. [[Game Design/Genre Dissection/Game Genres/Sports#Prototype the decision before adding the roster\|Worked example]].
- [[Game Design/Genre Dissection/Game Genres/Strategy\|Strategy]]: Allocate resources, plan and respond to opposition. **Investigate:** Decision timing, information, trade-offs. [[Game Design/Genre Dissection/Game Genres/Strategy#Make the opportunity cost visible before the result\|Worked example]].


### Experience, structure and format

- [[Game Design/Genre Dissection/Game Genres/Educational - Informative\|Educational - Informative]]: Learning or communicating a subject. **Investigate:** Does the activity support the intended learning? [[Game Design/Genre Dissection/Game Genres/Educational - Informative#Test whether a player learned the concept\|Worked example]].
- [[Game Design/Genre Dissection/Game Genres/Gambling\|Gambling]]: Games involving wagers and outcomes with chance or uncertainty. **Investigate:** Separate simulated play from real-money gambling, disclose rules and consider harm. [[Game Design/Genre Dissection/Game Genres/Gambling#Review an uncertain outcome without real stakes\|Worked example]].
- [[Game Design/Genre Dissection/Game Genres/Horror\|Horror]]: Fear, dread, discomfort or tension. **Investigate:** How do uncertainty, vulnerability and pacing interact? [[Game Design/Genre Dissection/Game Genres/Horror#A playable threat loop: the service corridor\|Worked example]].
- [[Game Design/Genre Dissection/Game Genres/Massively Multiplayer Online\|Massively Multiplayer Online]]: Large-scale shared online play. **Investigate:** Shared state, social systems, moderation and scale. [[Game Design/Genre Dissection/Game Genres/Massively Multiplayer Online#Test persistence before increasing population\|Worked example]].
- [[Game Design/Genre Dissection/Game Genres/Party - Board Games\|Party - Board Games]]: Group play, social interaction or board game patterns. **Investigate:** Turn structure, inclusion and social dynamics. [[Game Design/Genre Dissection/Game Genres/Party - Board Games#Find out who is playing between turns\|Worked example]].
- [[Game Design/Genre Dissection/Game Genres/Passive\|Passive]]: Low-input, observation or idle activities. **Investigate:** What does the player decide, and when? [[Game Design/Genre Dissection/Game Genres/Passive#Design a return that does not demand constant attention\|Worked example]].
- [[Game Design/Genre Dissection/Game Genres/Role-playing\|Role-playing]]: Character role, development or consequential choices. **Investigate:** Identity, progression, quest or systemic decisions. [[Game Design/Genre Dissection/Game Genres/Role-playing#Test whether two builds actually play differently\|Worked example]].
- [[Game Design/Genre Dissection/Game Genres/Sandbox - Open World\|Sandbox - Open World]]: Flexible activities or relatively open spatial structure. **Investigate:** Goals, navigation, simulation and persistence. [[Game Design/Genre Dissection/Game Genres/Sandbox - Open World#Test whether a small world supports self-directed goals\|Worked example]].
- [[Game Design/Genre Dissection/Game Genres/Tabletop\|Tabletop]]: Tabletop rules, adaptations or tools. **Investigate:** Turn structure, components, social play and usability. [[Game Design/Genre Dissection/Game Genres/Tabletop#Find timing ambiguity before writing the digital rules\|Worked example]].


These families aren't exclusive. Horror may be built around action, adventure, puzzles or simulation. A sandbox isn't necessarily open world, and an open world doesn't necessarily provide sandbox-like freedom.

### Subgenre examples and emerging structures

- [[Game Design/Genre Dissection/Game Genres/Action#Survivor-like\|Survivor-like]] and [[Game Design/Genre Dissection/Game Genres/Role-playing#Rogue-like\|Roguelike/roguelite]]: examine variation, run structure and resets.
- [[Game Design/Genre Dissection/Game Genres/Role-playing#Deckbuilder Roguelike\|Deckbuilder roguelike]] and [[Game Design/Genre Dissection/Game Genres/Strategy#Autobattler\|Autobattler]]: examine preparation, systemic combinations and how decisions resolve.
- [[Game Design/Genre Dissection/Game Genres/Role-playing#Soulslike\|Soulslike]], [[Game Design/Genre Dissection/Game Genres/Adventure#Metroidvania\|Metroidvania]] and [[Game Design/Genre Dissection/Game Genres/Horror#Survival Horror\|Survival horror]]: examine spatial risk, learning, resource pressure and progress gates.
- [[Game Design/Genre Dissection/Game Genres/Horror#Character Horror\|Character horror]]: consider the role of character presence and threat in the experience.
- [[Game Design/Genre Dissection/Game Genres/Shooter#Extraction Shooter\|Extraction shooter]] and [[Game Design/Genre Dissection/Game Genres/Strategy#MOBA\|MOBA]]: examine session objectives, multiplayer commitments and economy.
- [[Game Design/Genre Dissection/Game Genres/Simulation#Immersive Sim\|Immersive sim]], [[Game Design/Genre Dissection/Game Genres/Sandbox - Open World#Open World Crafting\|Open world crafting]] and [[Game Design/Genre Dissection/Game Genres/Adventure#Survival\|Survival]]: examine shared world rules, preparation and different approaches to problems.

The appearance of new labels doesn't mean the old categories were wrong. People develop vocabulary around combinations that become recognizable. Some labels describe a historical tradition, others a set of mechanics or a particular experience.

## Identifying and analyzing an existing game

Don't rely on the trailer, the setting or the name of a single mechanic. Play a representative sequence and record what happens.

### Four diagnostic tests

| Test | What to examine |
|---|---|
| Primary interaction verb | Which actions matter most to the core activity? |
| Failure and recovery | What does failure mean, what is lost, and how does the player return to play? |
| Interaction pattern | Is the activity primarily execution, planning, exploration, expression, social interaction or a combination? |
| Skill and information | What has to be learned? When must the player decide? What signals are available? |

A verb is a player action such as jump, shoot, place or negotiate. A single verb doesn't identify a genre. Shooters and hunting simulations both involve aiming, but their goals, rules, pacing and feedback can create different experiences.

Break down the mechanics, including state, resources, actions and consequences. Look at the story and fictional role, then consider the presentation and sensory feedback. The [[Game Design/Frameworks & Models/Elemental Tetrad Model/Elemental Tetrad Model\|Elemental Tetrad Model]] is useful here, as is the [[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|MDA Framework]] for distinguishing rules, play behavior and experience.

### Worked classification examples

| Game | Repeated activity and failure/recovery | Useful classification |
|---|---|---|
| *Hades* (2020 full release) | Fight, choose rewards, combine abilities, attempt escape again after a failed run | Action-oriented roguelike/roguelite dungeon crawler with persistent story and progression |
| *Elden Ring* (2022) | Explore, fight, manage positioning and recover from death | Open-world action RPG with Soulslike combat and progression |
| *Slay the Spire* (2017 early access, 2019 full release) | Draft cards, choose routes, spend resources and resolve turn-based encounters | Deckbuilding roguelike with strategic decision making |

Supergiant Games describes *Hades* as a rogue-like dungeon crawler and acknowledges the roguelite distinction. Mega Crit describes *Slay the Spire* as a fusion of card games and roguelikes. There isn't a single right way to label every hybrid. A genre analysis should explain why its labels are useful.

## Hybridization

Subgenre refinement reworks conventions within a recognizable family. Cross-genre hybridization combines activities or progression structures that may operate differently. The line is flexible.

| Hybrid | Games to study | What to analyze |
|---|---|---|
| Action-adventure | *The Legend of Zelda: Tears of the Kingdom*, *Metroid Prime*, *Control* | How movement, combat, exploration and environmental rules support each other |
| Strategy-RPG | *Final Fantasy Tactics*, *Fire Emblem: Three Houses*, *Tactics Ogre: Reborn* | How party development affects tactical decisions |
| Puzzle-platformer | *Portal*, *Braid*, *Celeste* | Where reasoning, spatial traversal and execution overlap |
| Real-time deckbuilding | *One Step From Eden* | Decision speed, card selection and control contention |

A hybrid can create new decisions and attract players who enjoy more than one type of activity. It can also introduce conflicting time demands, duplicated progression or incompatible incentives. A secondary loop needs to contribute to the whole, not merely have a good standalone design.

See [[Game Design/Genre Dissection/The Hybridization Collision Matrix\|The Hybridization Collision Matrix]] for the three economy tiers, feedback conflicts and resolution patterns.

## Create an execution plan

Start with a specific experience target rather than a pitch based only on features or mood. 'A dark sci-fi game about an outcast space pirate' tells us little about what the player does. 'Plan a delivery route, evade patrols and trade supplies to keep a damaged ship running' provides much more to work with.

### Step 1: Identify the anchor

Write the main activity or relationship between activities. Decide which conventions perform a necessary function. An anchor can be a loop rather than a single verb. In a colony simulation, planning construction, assigning work and managing needs may all be part of that anchor.

### Step 2: Map the economies

Track what the player gains, spends and loses within an encounter, a session and longer-term progress. These are micro, meso and macro economies. For a deckbuilder such as *Monster Train*, look at how local card use and choices across a run interact. Test whether a reward system makes other activities irrelevant.

### Step 3: Align story with pacing

A story can be delivered during play, through downtime or through authored sequences. Test whether the player can give it attention. Frequent interruptions can be effective in one game and disruptive in another. See [[Game Design/Frameworks & Models/DORK Model/Narrative Branching\|Narrative Branching]] and [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Pacing - Crafting Dynamic Player Experiences\|Emotional Pacing - Crafting Dynamic Player Experiences]].

### Step 4: Align art, audio and UI

Communication is part of the rules as experienced by the player. Use a shared visual language, prioritize signals and test the busiest situations. See [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] and [[Game Design/Frameworks & Models/DORK Model/Creating and Maintaining Consistent Visual Language\|Creating and Maintaining Consistent Visual Language]].

### Step 5: Test player expectations

Ask participants what they think they can do, why they made a choice and what they expected the consequence to be. Compare that against their actions. A genre-savvy tester may predict a different control or reward than a newcomer.

The [[Game Design/Genre Dissection/The Genre Execution and Scoping Blueprint\|Genre Execution and Scoping Blueprint]] expands on inputs, production costs, minimum viable loops and technical dependencies.

### Scope and the 80/20 rule

The original 80/20 innovation rule is useful as a conversation starter: preserve enough recognizable structure for players to learn and reserve effort for the changes that give the project its identity. It isn't a researched ratio, budget allocation or mandatory percentage. A radical experiment may need to change most conventions. A familiar game may succeed with small refinements.

Sort features into load-bearing conventions, differentiating hooks and optional or currently unproven work. Don't remove a feature just because it doesn't fit a label. Ask what it contributes, what it costs and whether it's necessary to meet the intended experience.

## Breaking conventions

A decorative convention may be cheap to change. A load-bearing one may perform a function the player still needs. Removing enemy intent from a strategy game could create meaningful uncertainty or make decisions arbitrary depending on what remains.

| Game | Change to examine |
|---|---|
| *Lies of P* | Reframing familiar Soulslike patterns through a different setting and themes |
| *Crypt of the NecroDancer* | Linking dungeon exploration and actions to musical timing |
| *Inscryption* | Combining deckbuilding with puzzles, horror and meta storytelling |
| *SUPERHOT* | Tying the passage of time closely to player movement, changing the pace of shooter decisions |

SUPERHOT Team's official description emphasizes its movement-related time mechanic. Rather than describing it as a pure shooter or a pure puzzle game, analyze which choices become possible when timing changes.

The purpose of a subversion might be surprise, reducing friction, expanding expression or making a thematic point. Consider how players learn the new rule, what happens if they guess wrong and how the change affects other systems. The [[Game Design/Genre Dissection/The Convention Subversion Framework\|Convention Subversion Framework]] contains an audit and a worked example.

## Case studies: alignment and misalignment

These are design interpretations of visible gameplay, not explanations of sales, reviews or internal development history. A design pattern can be worth studying regardless of a game's reception.

| Title | Design question |
|---|---|
| *Dead Cells* | How does procedural variation interact with learnable movement and combat timing? |
| *Balatro* | How do familiar poker hands support learning a different card-based progression system? |
| *Subnautica* | How do exploration, oxygen, resources and environmental threats create tension? |
| *Vampire Survivors* | How do automatic attacks shift attention toward positioning, upgrades and build decisions? |
| *Redfall* | How do networked co-op, loot incentives, exploration and authored encounters interact? What happens when the player wants a different pace? |
| *Godfall* | How does equipment progression interact with execution, enemy patterns and combat learning? |

For *Redfall* and *Godfall*, the original notes treated genre collision as the cause of project struggles. That conclusion needs evidence beyond the behavior of the released game. Recruitment, production, technical issues, market expectations and many other factors can affect reception. A useful post-mortem would compare actual design evidence with firsthand developer accounts. Games such as *Monster Hunter* and *God of War* are further comparison points for different relationships between action and progression.

## Hypothetical scenarios

### The kitchen sink feature trap

An indie team is making a cyberpunk bounty hunter game. It adds vehicle crafting inspired by *Subnautica*, card drafting inspired by *Slay the Spire*, branching romance and inventory weight. Testers spend fifteen minutes preparing for thirty seconds of shooting and aren't sure what the game is about.

Determine whether the main activity is tactical card combat, real-time shooting or long-term preparation. If card-based fights are the intended hook, prototype that loop with a narrower preparation system. Keep other ideas in the design backlog until the team has evidence they contribute. If preparation is actually the attraction, build out the decision making and shorten or restructure combat instead. The [[Game Design/Combat Design/Combat Design\|combat design study path]] provides tools for analyzing conflicts across genres rather than defining the genre by combat alone.

### The accidental power fantasy

A horror game starts with scarce supplies and vulnerable characters. By the middle of the campaign, high-tier weapon drops and rapidly growing damage make players charge monsters rather than avoid them.

If the intent is sustained vulnerability, investigate scaling, reward sources and enemy design. Try utility upgrades like a better light, quieter equipment or map information. You could also deliberately shift the fantasy toward empowerment over time, but that changes the experience target and should be communicated and tested. Neither answer is automatically right for every horror game.

## Creator workshop

| Step | What to record |
|---|---|
| Verb isolation | Write a sentence describing the repeated activity, including linked loops |
| Mental model check | Observe new players and compare their expectations with the actual rules |
| Scope review | List each feature's contribution, dependency, cost and evidence |
| Test | Build a small version that answers the largest unresolved question |

Choose the project you're actually building rather than trying to satisfy every convention. Use the [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|Player Fantasy Motivation Framework]] to describe its intended experience and [[Game Design/Frameworks & Models/DORK Model/Player-Centric Decision Making\|Player-Centric Decision Making]] to test whether that description matches the audience.

## Compare the same premise as three different games

Imagine a game about restoring a network of abandoned lighthouses. The fictional role and setting stay the same. The player activity changes.

| Design version | Immediate decision | Repeated activity | Longer-term purpose |
|---|---|---|---|
| Action | Time a jump across a moving walkway | Reach and repair each lighthouse under pressure | Learn new movement combinations |
| Adventure | Infer the cause of a failed beacon | Investigate islands, resolve clues, restore services | Understand what happened to the network |
| Strategy | Allocate repair crews and supplies | Plan work across several islands | Maintain reliable coverage of shipping lanes |

None of these designs needs the mechanical structure of the other two to fulfill the premise. Adding the strategy layer to the action version might create meaningful preparation, or it might interrupt the movement challenge. The relationship between the activities is what needs testing.

For the action version, build one crossing and one repair interaction. For adventure, use a clue that leads to a repair decision rather than an objective marker that reveals the answer. For strategy, represent three lighthouses with competing demands and see whether the order of repairs matters.

The same lighthouse premise needs a different test for each genre.

| Genre | What to measure |
|---|---|
| Action | Route choice and execution |
| Adventure | Inference and discovery |
| Strategy | Planning and consequences |

When reviewing a pitch, ask the team to show the smallest complete loop for each proposed activity. For each, record the decision, feedback, failure and reason to repeat it. If the loops require three entirely different prototypes, consider whether the project can support them before building production systems.

See [[Game Design/Genre Dissection/Game Genres/Action#A playable action loop: the moving platform rescue\|the action rescue example]] and [[Game Design/Genre Dissection/Game Genres/Adventure#A playable investigation: the missing signal\|the adventure investigation example]], and [[Game Design/Genre Dissection/Game Genres/Strategy#Make the opportunity cost visible before the result\|the strategy allocation example]]. Use [[Game Design/Genre Dissection/The Genre Execution and Scoping Blueprint\|the scoping blueprint]] to decide what to prove first.


## Identify what the game actually asks the player to learn

A fictional courier game takes place in a city with a network of elevated walkways. Two versions offer the same destinations, character and visual style. In one, the player learns to execute difficult jumps. In the other, jumps are reliable but the player learns which delivery routes remain open at different times.

| Question | Traversal version | Route-planning version |
|---|---|---|
| What must the player learn? | Movement timing and distance | Connections and schedules |
| What makes a decision difficult? | Executing a chosen crossing | Choosing a route before departure |
| What makes failure informative? | Recognizing an execution mistake | Recognizing an incorrect route assumption |
| What should the next challenge vary? | Geometry and movement demands | Network conditions and competing deliveries |

Both versions contain traversal and planning. The distinction is which activity bears the intended challenge. Removing difficult jumps from the first version changes its central learning problem; removing them from the second might improve it.

Before committing to a genre label, prototype one delivery and observe where players make decisions, where they fail and what they learn before trying again. Record the central learning problem separately from the supporting activities. Use [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework|player fantasy]] to check whether the learning serves the intended role, and [[Game Design/Genre Dissection/The Genre Execution and Scoping Blueprint|scoping]] to identify which systems need production investment.

## Further reading

- Thomas H. Apperley, [*Genre and Game Studies: Toward a Critical Approach to Video Game Genres*](https://doi.org/10.1177/1046878105282278) (2006), *Simulation & Gaming*.
- Dominic Arsenault, [*Video Game Genre, Evolution and Innovation*](https://eludamos.org/index.php/eludamos/article/view/vol3no2-3) (2009), *Eludamos*.
- Jesse Schell, [*The Art of Game Design: A Book of Lenses*](https://www.routledge.com/The-Art-of-Game-Design/Schell/p/book/9781138632059).
- Peter Howell, [*Schematically Disruptive Game Design*](https://dl.digra.org/index.php/dl/article/view/536) (2011).
- Supergiant Games, [*Hades FAQ*](https://www.supergiantgames.com/blog/hades-faq/) and [*Hades: Now Out of Early Access!*](https://www.supergiantgames.com/blog/hades-now-out-of-early-access/) (2020). Mega Crit, [*Slay the Spire* press kit](https://www.megacrit.com/press-kits/slay-the-spire/). SUPERHOT Team, [official game description](https://store.steampowered.com/app/322500/SUPERHOT/).
