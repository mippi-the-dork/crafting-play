---
{"dg-publish":true,"permalink":"/game-design/welcome/","tags":["gardenEntry"],"dg-note-properties":{}}
---

> **Status: Early Development.** Crafting Play is a living handbook. It will grow over time, and you can use the material here now without reading it cover to cover.

Game design is the work of deciding what players can do, what happens when they do it, and why that experience matters. If you've ever watched someone play your prototype and thought, "That's not how I expected them to use it," you're already looking at a design problem.

This handbook is for people learning the craft and developers who need to solve a problem in a game they're making. It's not a list of formulas that make games fun. The models give you ways to ask better questions. The examples help you see how those questions apply in practice, and the workbooks help you test your answers.

If you want a more guided path, use [[Game Design/Learning Game Design/Learning Game Design\|Learning Game Design]] and the [[Game Design/Learning Game Design/Beginner Study Path\|beginner study path]]. This is a suggested practice loop, not a reading order for the whole handbook.

```mermaid
flowchart TD
    A["Pick a design problem"] --> B["Learn the relevant idea"]
    B --> C["Make a small prototype"]
    C --> D["Watch someone play"]
    D --> E["Change one thing"]
    E --> C
    E --> F["Record what you learned"]
```

Try the [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise\|Signal Crossing]] exercise when you're ready to combine several disciplines.

Use [[Game Design/Learning Game Design/Reading Game Design Research\|Reading Game Design Research]] to distinguish published findings from the handbook's models and examples.

## Choose what you need today

| If you're here to... | Start with | Leave with |
|---|---|---|
| Learn game design for the first time | [[Game Design/Learning Game Design/Beginner Study Path|Beginner Study Path]] | One small practice task and an observation about play |
| Understand an unfamiliar subject | [[Game Design/Frameworks & Models/Frameworks and Models|Frameworks and Models]] or the topic directory below | A question you can investigate |
| Solve a problem in a playable build | [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook|Design Health Check Workbook]] | A testable explanation and a proposed change |
| Try something without setting up an engine | [[Game Design/Learning Game Design/Interactive Design Tools|Interactive Design Tools]] | A comparison between two rule configurations |

You can switch between these routes as your needs change. If you're short on time, choose one question and one example rather than trying to finish an entire collection. An interactive exercise is a way to explore a model, not a substitute for testing your own game.

## Start here if you're new to game design

You don't need to learn every framework at once. Start with a game you know well, or a tiny prototype with one action you can repeat.

| Step | Read | Try it |
|---|---|---|
| 1. Describe play | [[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|MDA]] | Pick one rule, describe the behavior it produces and explain the experience it might support. |
| 2. Identify intent | [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|Player Fantasy Motivation]] | Write down the experience the player is seeking. What do they get to do that supports it? Try [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Worked example: Marsh Warden\|the Marsh Warden example]]. |
| 3. Understand the rules | [[Game Design/Frameworks & Models/AGE Framework/AGE framework\|AGE]] | Trace an action through the rules and goals that turn it into gameplay. |
| 4. Make it readable | [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] | Find one moment when a player has to guess what the game is doing. Change the cue or rule and test it. |
| 5. Test an idea | [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook\|Concept Stress-Test]] | Choose one assumption that could sink your design. Make the smallest playable test you can. |
| 6. Observe and revise | [[Game Design/Frameworks & Models/DORK Model/Aligning Player Expectations Through Iterative Prototyping\|Iterative Prototyping]] | Watch someone play without coaching. Record what they did, what they expected, and what you want to test next. |

For example, make a room with a locked door and a switch. What tells the player they can use the switch? How do they know it changed the door? What happens if they try the door first? A model helps explain why the interaction works or fails. The prototype helps you check your explanation.

If your game has a playable character moving through space, establish [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|the 3Cs: Character, Camera and Controls]] early. They connect the player's actions, the character's behavior and the information available through the camera.

Once you have a small prototype, work through [[Game Design/Core Mechanics and Systems Design/Core Mechanics and Systems Design\|Core Mechanics and Systems Design]]. Its chapters build on those first six steps, and the [[Game Design/Core Mechanics and Systems Design/Systems Design Practice Exercise\|Signal Station exercise]] gives you a small game you can play and tune without an engine. Next, [[Game Design/Level and Encounter Design/Level and Encounter Design\|Level and Encounter Design]] shows how to put those mechanics to work in a playable space. Use [[Game Design/Playtesting Iteration and Evidence/Playtesting Iteration and Evidence\|Playtesting, Iteration and Evidence]] to test what you have built and decide what to change. When you are ready to work with interconnected resources, [[Game Design/Advanced Systems and Economy Design/Advanced Systems and Economy Design\|advanced systems and economy design]] builds on those foundations. If your game involves fighting, [[Game Design/Combat Design/Combat Design\|combat design]] builds on those systems, spaces and evidence.

## Find the topic you need

Browse the [[Game Design/Learning Game Design/Interactive Design Tools\|interactive design tools]] directory to find a playable challenge, simulation or experiment by subject.

Try the [[Game Design/Learning Game Design/Learning Game Design#Try an interactive design exercise\|interactive design exercises]] to change rules and inspect their effects. The [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers#Try the interactive examples\|interactive math reference]] collects the numerical tools.

If you're trying to solve a problem right now, start wherever it makes sense. These are routes into the handbook, not a mandatory curriculum.

| I'm trying to... | Good starting points |
|---|---|
| Understand game systems and player choices | [[Game Design/Frameworks & Models/Frameworks and Models\|Frameworks & Models]], [[Game Design/Frameworks & Models/DDE Model/DDE Model\|DDE]], [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK]] |
| Work on game feel, controls or readability | [[Game Design/Frameworks & Models/DORK Model/Creating Intuitive Controls - A Deliberate Approach\|Intuitive Controls]], [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|Action Feedback]], [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] |
| Design spaces, encounters and pacing | [[Game Design/Genre Dissection/Genre Dissection\|Genre Dissection]], [[Game Design/Frameworks & Models/DORK Model/Consistent World Logic - Nurturing Player Engagement\|World Logic]], [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Pacing - Crafting Dynamic Player Experiences\|Emotional Pacing]], [[Game Design/Genre Dissection/The Hybridization Collision Matrix\|Hybridization]] |
| Design narrative, characters or meaningful choices | [[Game Design/Narrative and Quest Design/Narrative and Quest Design\|Narrative and Quest Design]], [[Game Design/Frameworks & Models/Emotioneering Model/Emotioneering Model\|Emotioneering]], [[Game Design/Frameworks & Models/DORK Model/Narrative Branching\|Narrative Branching]], [[Game Design/Frameworks & Models/Emotioneering Model/Prioritizing Player Agency\|Player Agency]] |
| Understand why someone plays | [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS]], [[Game Design/Frameworks & Models/Emotioneering Model/Exploring and Identifying Player Motivations and Goals\|Player Motivations]], [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|Player Fantasy]] |
| Study competition, cooperation or strategic balance | [[Game Design/Theory/Game Theory\|Game Theory]], [[Game Design/Theory/Nash Equilibrium\|Nash Equilibrium]], [[Game Design/Theory/Analysis of Successful Game Designs\|Case Studies]] |
| Design combat, enemies and defensive responses | [[Game Design/Combat Design/Combat Design\|Combat Design]], [[Game Design/Combat Design/Attack Timing and Commitment\|Attack timing]], [[Game Design/Combat Design/Enemy Archetypes and Behaviors\|Enemy archetypes]], [[Game Design/Combat Design/Combat Design Practice Exercise\|Combat exercise]] |
| Design a game for multiple players | [[Game Design/Multiplayer Design/Multiplayer Cooperative and Competitive Design\|Multiplayer Design]], [[Game Design/Multiplayer Design/Cooperative Game Mechanics\|Cooperative mechanics]], [[Game Design/Multiplayer Design/Competitive Game Mechanics\|Competitive mechanics]], [[Game Design/Multiplayer Design/Multiplayer Design Practice Exercise\|Relay Pair exercise]] |
| Design puzzles and teach players how rules work | [[Game Design/Puzzle Design/Puzzle Design\|Puzzle Design]], [[Game Design/Puzzle Design/Puzzle Clue Design and Information\|clue design]], [[Game Design/Puzzle Design/Puzzle Difficulty and Sequencing\|puzzle sequencing]], [[Game Design/Puzzle Design/Puzzle Design Practice Exercise\|Switchyard Nine]] |
| Generate varied content without losing design control | [[Game Design/Procedural Content Design/Procedural Content Design\|Procedural Content Design]], [[Game Design/Procedural Content Design/Designer Intent and Creative Control\|designer intent]], [[Game Design/Procedural Content Design/Generation Validation and Repair\|generation validation]], [[Game Design/Procedural Content Design/Procedural Content Design Practice Exercise\|Field Station]] |
| Design usable and accessible interactions | [[Game Design/Game UX UI and Accessibility Design/Game UX UI and Accessibility Design\|Game UX, UI and Accessibility Design]], [[Game Design/Game UX UI and Accessibility Design/Player Interaction Design\|interaction design]], [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations\|accessibility design]], [[Game Design/Game UX UI and Accessibility Design/Game UX Design Practice Exercise\|Equipment Bench]] |
| Plan progression and incentives | [[Game Design/Advanced Systems and Economy Design/Advanced Systems and Economy Design\|Advanced Systems and Economy Design]], [[Game Design/Frameworks & Models/DORK Model/Progression Transparency\|Progression Transparency]], [[Game Design/Frameworks & Models/Octalysis Framework/Octalysis Framework\|Octalysis]], [[Game Design/Analysis/Cheating & How Game Design Can Help Prevent It\|Cheating and Fair Play]] |
| Design worlds, exploration and environmental systems | [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]], [[Game Design/World Design and Environmental Systems/World Topology and Spatial Organization\|world topology]], [[Game Design/World Design and Environmental Systems/World Design Practice Exercise\|Tidebreak Basin]] |
| Design NPCs and AI behavior | [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]], [[Game Design/AI and NPC Behavior Design/AI Perception and Awareness\|perception]], [[Game Design/AI and NPC Behavior Design/AI Decision Making and Behavior Architecture\|decision architecture]], [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Practice Exercise\|Gatehouse Watch]] |
| Turn design rules into working gameplay | [[Game Design/Technical Game Design/Technical Game Design\|Technical Game Design]], [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|feature contracts]], [[Game Design/Technical Game Design/Technical Design Practice Exercise\|Capacitor Lock]] |
| Build better authoring workflows and tune data | [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]], [[Game Design/Design Tooling and Data-Driven Design/Spreadsheets and Balance Models\|balance models]], [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Practice Exercise\|Workshop Ledger]] |
| Learn practical math for games | [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]], [[Game Design/Mathematics for Game Designers/Vectors Direction and Distance\|vectors]], [[Game Design/Mathematics for Game Designers/Game Mathematics Practice Exercise\|Relay Turret]] |
| Design player relationships and healthy communities | [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]], [[Game Design/Social and Community Systems Design/Interdependence and Shared Agency\|Interdependence and Shared Agency]], [[Game Design/Social and Community Systems Design/Social Design Practice Exercise\|Harbor Crew]] |
| Design and support a game after release | [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]], [[Game Design/Live Game Design and Operations/Live Event Design\|Live Event Design]], [[Game Design/Live Game Design and Operations/Live Game Design Practice Exercise\|Harbor Festival]] |
| Design character movement, cameras and controls | [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|The 3Cs]], [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]], [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|movement metrics]], [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Practice Exercise\|Switchback Yard]] |
| Work effectively on a development team | [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|Game Design Production and Collaboration]], [[Game Design/Game Design Production and Collaboration/Feature Ownership and Decision Making\|feature ownership]], [[Game Design/Game Design Production and Collaboration/Prototypes and Vertical Slices\|prototypes and vertical slices]], [[Game Design/Game Design Production and Collaboration/Design Production Practice Exercise\|Workshop Access]] |
| Scope a game or diagnose a build | [[Game Design/Genre Dissection/The Genre Execution and Scoping Blueprint\|Scoping Blueprint]], [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook\|Concept Stress-Test]], [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check]] |
| Learn from another game or a finished project | [[Game Design/Workbooks & Tools/Post-Mortem/Design Autopsy Workbook\|Design Autopsy]], [[Game Design/Theory/Analysis of Successful Game Designs\|Case Studies]] |

The [[Game Design/Level and Encounter Design/Level and Encounter Design\|level design section]] now has a dedicated study path. [[Game Design/Narrative and Quest Design/Narrative and Quest Design\|Narrative and quest design]] also has a dedicated study path. [[Game Design/Advanced Systems and Economy Design/Advanced Systems and Economy Design\|Advanced systems and economy design]] now expands the resource, reward and progression foundations. [[Game Design/Combat Design/Combat Design\|Combat design]] now has a dedicated study path for player actions, enemies, encounters and tuning. [[Game Design/Multiplayer Design/Multiplayer Cooperative and Competitive Design\|Multiplayer design]] introduces cooperative and competitive mechanics, social systems, session rules and how to test them. [[Game Design/Puzzle Design/Puzzle Design\|Puzzle design]] now covers the rules, clues, sequencing and testing behind puzzles in any genre. [[Game Design/Procedural Content Design/Procedural Content Design\|Procedural content design]] addresses generating content while retaining control over player experience and production. [[Game Design/Game UX UI and Accessibility Design/Game UX UI and Accessibility Design\|Game UX, UI and accessibility design]] covers the way people learn, understand and operate the game. Other disciplines will continue to be developed. These routes are starting points, not a full curriculum for each discipline.

## Table of Contents

### Core Mechanics & Systems Design

[[Game Design/Core Mechanics and Systems Design/Core Mechanics and Systems Design\|Core Mechanics and Systems Design]] is a study path for designing actions, connecting rules, creating meaningful decisions, managing resources, tuning mechanics and testing them in a prototype. Start with [[Game Design/Core Mechanics and Systems Design/Mechanics Rules and Game State\|Mechanics, Rules and Game State]] or try the [[Game Design/Core Mechanics and Systems Design/Systems Design Practice Exercise\|Systems Design Practice Exercise]] to see how the ideas work together.

### Level & Encounter Design

[[Game Design/Level and Encounter Design/Level and Encounter Design\|Level and Encounter Design]] is the study path for building playable spaces, from [[Game Design/Level and Encounter Design/Spatial Metrics and Gameplay Geometry\|spatial metrics]] and [[Game Design/Level and Encounter Design/Greyboxing and Blockouts\|blockouts]] to [[Game Design/Level and Encounter Design/Encounter Design and Composition\|encounter composition]] and [[Game Design/Level and Encounter Design/Playtesting and Iterating on Levels\|level playtesting]]. The [[Game Design/Level and Encounter Design/Level Design Practice Exercise\|Relay Annex exercise]] gives you a small original level to plan, prototype and test.

### Playtesting, Iteration & Evidence

[[Game Design/Playtesting Iteration and Evidence/Playtesting Iteration and Evidence\|Playtesting, Iteration and Evidence]] shows how to turn assumptions into questions, observe players and make evidence-informed changes. Start with [[Game Design/Playtesting Iteration and Evidence/Playtesting Fundamentals\|playtesting fundamentals]], [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses\|research questions]] or the [[Game Design/Playtesting Iteration and Evidence/Playtesting Practice Exercise\|Relay Annex practice study]].

### Narrative & Quest Design

[[Game Design/Narrative and Quest Design/Narrative and Quest Design\|Narrative and Quest Design]] introduces playable stories, player roles, objectives, quest states, dialogue, branching and narrative production. Start with [[Game Design/Narrative and Quest Design/Narrative Design Fundamentals\|narrative fundamentals]] or build [[Game Design/Narrative and Quest Design/Quest Design Practice Exercise\|Last Transmission]], an original quest prototype.

### Advanced Systems & Economy Design

[[Game Design/Advanced Systems and Economy Design/Advanced Systems and Economy Design\|Advanced Systems and Economy Design]] explores resource economies, progression, rewards, itemization, crafting, builds and economic balance. Start with [[Game Design/Advanced Systems and Economy Design/Game Economy Fundamentals\|game economy fundamentals]] or use [[Game Design/Advanced Systems and Economy Design/Economy Design Practice Exercise\|Foundry Dispatch]] to model and test how the rules interact.

### Combat Design

[[Game Design/Combat Design/Combat Design\|Combat Design]] is the study path for combat fundamentals, action timing, readable threats, weapons, defense, enemy roles and boss encounters. Start with [[Game Design/Combat Design/Combat Design Fundamentals\|combat fundamentals]] or try [[Game Design/Combat Design/Combat Design Practice Exercise\|Clearance Drill]], an original paper combat exercise.

### Multiplayer, Cooperative & Competitive Design

[[Game Design/Multiplayer Design/Multiplayer Cooperative and Competitive Design\|Multiplayer Design]] covers the rules people share, including team roles, communication, competition, fairness, progression and network-aware design. Start with [[Game Design/Multiplayer Design/Multiplayer Design Fundamentals\|multiplayer fundamentals]] or try [[Game Design/Multiplayer Design/Multiplayer Design Practice Exercise\|Relay Pair]], a two-player paper exercise.

### Puzzle Design

[[Game Design/Puzzle Design/Puzzle Design\|Puzzle Design]] explores how to create challenges that ask players to reason, learn rules, interpret clues and experiment. Start with [[Game Design/Puzzle Design/Puzzle Design Fundamentals\|puzzle fundamentals]] or work through [[Game Design/Puzzle Design/Puzzle Design Practice Exercise\|Switchyard Nine]], an original paper puzzle.

### Procedural Content Design

[[Game Design/Procedural Content Design/Procedural Content Design\|Procedural Content Design]] covers designer-guided generation, constraints, authored moments, meaningful variation, validation and production tools. Start with [[Game Design/Procedural Content Design/Procedural Content Design Fundamentals\|procedural fundamentals]] or try [[Game Design/Procedural Content Design/Procedural Content Design Practice Exercise\|Field Station]], an original finite mission generation exercise.

### Game UX, UI & Accessibility Design

[[Game Design/Game UX UI and Accessibility Design/Game UX UI and Accessibility Design\|Game UX, UI and Accessibility Design]] covers player interactions, information, controls, onboarding, accessibility and usability. Start with [[Game Design/Game UX UI and Accessibility Design/Game UX Fundamentals\|game UX fundamentals]] or try [[Game Design/Game UX UI and Accessibility Design/Game UX Design Practice Exercise\|Equipment Bench]], an original interaction-flow exercise.

### World Design & Environmental Systems

[[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]] covers connected places, [[Game Design/World Design and Environmental Systems/World Topology and Spatial Organization\|topology]], [[Game Design/World Design and Environmental Systems/Exploration Loops and Discovery\|exploration]], gates, environmental interactions, persistent state and large-scale production. Try [[Game Design/World Design and Environmental Systems/World Design Practice Exercise\|Tidebreak Basin]] to work through changing route conditions.

### AI & NPC Behavior Design

[[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]] covers [[Game Design/AI and NPC Behavior Design/Behavior Intent and Agent Roles\|agent roles]], perception, memory, decisions, navigation, enemies, allies, ambient NPCs and [[Game Design/AI and NPC Behavior Design/AI and World System Integration\|world integration]]. Try [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Practice Exercise\|Gatehouse Watch]] to examine how limited knowledge and priorities affect behavior.

### Social & Community Systems Design

[[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] covers social interaction, group formation, shared ownership, matchmaking, accessible communication and player safety. Start with [[Game Design/Social and Community Systems Design/Social Design Fundamentals\|Social Design Fundamentals]] or try [[Game Design/Social and Community Systems Design/Social Design Practice Exercise\|Harbor Crew]].

### Live Game Design & Operations

[[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] covers changes to a released game, including events, player retention, metrics, configuration, rollouts and recovery. Start with [[Game Design/Live Game Design and Operations/Live Game Design Fundamentals\|Live Game Design Fundamentals]] or practice with [[Game Design/Live Game Design and Operations/Live Game Design Practice Exercise\|Harbor Festival]].

### Camera, Movement & Traversal Design

Start with [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|the 3Cs: Character, Camera and Controls]]. The [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]] study path covers [[Game Design/Camera Movement and Traversal Design/Character Design for Play\|character capabilities]], [[Game Design/Camera Movement and Traversal Design/Camera Design Fundamentals\|camera design]], [[Game Design/Camera Movement and Traversal Design/Control Design for Play\|controls]], [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|movement and level metrics]] and [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|their shared production contract]]. Try [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Practice Exercise\|Switchback Yard]] to isolate motion, view and input problems.

### Technical Game Design

[[Game Design/Technical Game Design/Technical Game Design\|Technical Game Design]] covers [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|feature contracts]], state ownership, visual scripting, timing, persistence, debugging and production hardening. Try [[Game Design/Technical Game Design/Technical Design Practice Exercise\|Capacitor Lock]] for a small interaction contract.

### Design Tooling & Data-Driven Design

[[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]] covers [[Game Design/Design Tooling and Data-Driven Design/Data-Driven Gameplay Definitions\|authored definitions]], parameters, spreadsheets, validation, import workflows and editor UX. Try [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Practice Exercise\|Workshop Ledger]] to test an atomic data import.

### Mathematics for Game Designers

[[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]] introduces practical math for game development, from units, vectors and geometry to interpolation, probability, progression curves and route graphs. It includes recommended online courses and interactive tools. Work through [[Game Design/Mathematics for Game Designers/Game Mathematics Practice Exercise\|Relay Turret]] for an example that combines several of those ideas.

### Game Design Production & Collaboration

[[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|Game Design Production and Collaboration]] covers how designers get features made, from [[Game Design/Game Design Production and Collaboration/Concept Development and Pre-Production\|concept development]] through [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility\|scoping]], [[Game Design/Game Design Production and Collaboration/Cross-Disciplinary Collaboration\|collaboration]], [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA\|working with QA]] and [[Game Design/Game Design Production and Collaboration/Feature Handoff and Release Readiness\|release readiness]]. Plan the original [[Game Design/Game Design Production and Collaboration/Design Production Practice Exercise\|Workshop Access exercise]] to see how a feature, its dependencies and late changes affect a delivery.

For a worked example of bringing a feature into a playable build, follow [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise#Production variant: take Signal Crossing into a playable build\|the Signal Crossing production variant]]. Use [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration#Work through a feature with the other disciplines\|the cross-discipline reference]] to find the related combat, AI, accessibility, multiplayer and production examples.

### Frameworks & Models

[[Game Design/Frameworks & Models/Frameworks and Models\|Frameworks & Models]] is the reference for choosing a model based on your design question. Some are published research frameworks, some practitioner techniques, and others are Crafting Play's own models or adaptations.

| Framework or model | What it helps you examine |
|---|---|
| [[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|MDA Framework]] | What do the rules produce in play, and how does that experience feel? |
| [[Game Design/Frameworks & Models/AGE Framework/AGE framework\|AGE framework]] | What can the player do, what activities do rules and goals form, and what experience might result? |
| [[Game Design/Frameworks & Models/Elemental Tetrad Model/Elemental Tetrad Model\|Elemental Tetrad Model]] | Do mechanics, story, aesthetics and technology support each other? |
| [[Game Design/Frameworks & Models/DDE Model/DDE Model\|DDE Model]] | How does the designed artifact behave during play, and what experience unfolds over time? |
| [[Game Design/Frameworks & Models/RMDA Framework/RMDA Framework\|RMDA Framework]] | How can a team categorize mechanics and anticipated dynamics for design work? |
| [[Game Design/Frameworks & Models/SSM Framework/SSM Framework\|SSM Framework]] | What is actually simulated, what is presented, and what does the player think is happening? |
| [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK Model]] | Are our decisions deliberate, integrated, reliable and timed to support meaningful moments? |
| [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] | Can players learn a consistent game language, and can the team reuse the patterns that support it? |
| [[Game Design/Frameworks & Models/6-11 Framework/6-11 Framework\|6-11 Framework]] | What emotional and motivational responses might the mechanics support? |
| [[Game Design/Frameworks & Models/Emotioneering Model/Emotioneering Model\|Emotioneering Model]] | How can characters, relationships and situations support emotional depth and role identification? |
| [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS Model]] | Does playing support feelings of competence, autonomy and relatedness? |
| [[Game Design/Frameworks & Models/Octalysis Framework/Octalysis Framework\|Octalysis Framework]] | What proposed motivational drives and incentives shape behavior? |
| [[Game Design/Frameworks & Models/GEB Model/GEB Model\|GEB Model]] | How can we assess gameplay, educational content and the balance between them? |

### Genre Dissection

- [[Game Design/Genre Dissection/Genre Dissection\|Genre Dissection]] - Separate what players do, how play is structured and what experience is intended.
- [[Game Design/Genre Dissection/Genre Glossary\|Genre Glossary]] - Look up a genre, subgenre or descriptive label.
- [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|The Player Fantasy Motivation Framework]] - Describe the experience players are seeking and how the design might support it.
- [[Game Design/Genre Dissection/The Hybridization Collision Matrix\|The Hybridization Collision Matrix]] - Diagnose what happens when genre patterns compete for the same attention, inputs or resources.
- [[Game Design/Genre Dissection/The Genre Execution and Scoping Blueprint\|The Genre Execution and Scoping Blueprint]] - Assess scope, dependencies, feasibility and what to prototype.
- [[Game Design/Genre Dissection/The Convention Subversion Framework\|The Convention Subversion Framework]] - Decide which conventions to keep, adapt or challenge.

Individual genre pages and the glossary give you examples and points of comparison. They aren't rules about what your game is allowed to be.

### Game Theory

- [[Game Design/Theory/Game Theory\|Game Theory]] - Start with strategic interaction and the limits of formal models.
- [[Game Design/Theory/Game Theory in Video Game Design - An Overview of Importance\|Game Theory in Video Game Design - An Overview of Importance]] - Define the players, strategies, information and payoffs in a model.
- [[Game Design/Theory/Brief History of Game Theory in Game Design\|Brief History of Game Theory in Game Design]] - Understand the history of the mathematical field and its use in games.
- [[Game Design/Theory/Nash Equilibrium\|Nash Equilibrium]] - Study strategy profiles where nobody can benefit by changing their strategy alone. Equilibrium is not fairness.
- [[Game Design/Theory/Zero-Sum and Non-Zero-Sum Games\|Zero-Sum and Non-Zero-Sum Games]] - Compare outcomes with a fixed payoff total to outcomes where total payoffs can vary.
- [[Game Design/Theory/Cooperative vs. Non-Cooperative Games\|Cooperative vs. Non-Cooperative Games]] - Understand formal coalitional models and individual strategic choices. Teammates cooperating is not the same distinction.
- [[Game Design/Theory/Repeated Games and Strategies\|Repeated Games and Strategies]] - Study how future interactions affect the choices available today.
- [[Game Design/Theory/Analysis of Successful Game Designs\|Analysis of Successful Game Designs]] - Find twelve applied studies and distinguish strategic analysis from the rest of game design.

Game theory is the formal study of strategic interaction. It isn't another name for general game design. The case studies include both fully developed working analyses and first drafts.

### Workbooks & Tools

- [[Game Design/Workbooks & Tools/Ideation & Discovery/Unfiltered Ideation & The Context Dump\|Unfiltered Ideation & The Context Dump]] - Capture ideas, conditional features and unresolved questions in a living brief.
- [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook\|Concept Stress-Test Workbook]] - Identify the core loop, risky assumptions and prototype priorities before production.
- [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check Workbook]] - Investigate problems in a playable build and agree on tests, changes and production trade-offs.
- [[Game Design/Workbooks & Tools/Post-Mortem/Design Autopsy Workbook\|Design Autopsy Workbook]] - Study a released game or closed milestone and document lessons with their evidence.

For a shorter task during production, use these copy-ready tools:

- [[Game Design/Workbooks & Tools/Ideation & Discovery/Unfiltered Ideation & The Context Dump#Quick worksheet: turn an idea into a question\|Idea card]] and [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Copy-ready fantasy alignment worksheet\|fantasy alignment card]]
- [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook#Quick worksheet: make a concept testable\|Concept test card]] and [[Game Design/Playtesting Iteration and Evidence/Prototype Validation#Copy-ready prototype test card\|prototype test card]]
- [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation#Copy-ready mechanic contract\|Mechanic contract]] and [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes#Copy-ready diagnosis worksheet\|diagnosis card]]
- [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses#Write a testable prediction\|Prediction card]] and [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior#Copy-ready observation record\|observation record]]
- [[Game Design/Playtesting Iteration and Evidence/Prioritizing Design Changes#Copy-ready decision record\|Decision record]] and [[Game Design/Game Design Production and Collaboration/Feature Prioritization and Scope Control#Copy-ready feature trade-off card\|feature trade-off card]]
- [[Game Design/Workbooks & Tools/Post-Mortem/Design Autopsy Workbook#Quick worksheet: extract a lesson you can reuse\|Design lesson card]]

Use these in the order that fits your project. If you're already in production, you can start with the health check. If you're studying a shipped game, start with the autopsy.

### Analysis Papers

- [[Game Design/Analysis/Cheating & How Game Design Can Help Prevent It\|Cheating & How Game Design Can Help Prevent It]] - Explore incentives, player behavior, rules and the responsibilities shared with security, engineering and moderation.

### Author Notes

- [[Game Design/Author Notes\|Author Notes]] - About the author, the living handbook and Unreal Engine tools for developers.

## How to use the handbook

The links inside each page are there to help you follow a question, including across different subjects. You can also use the navigation tree or search for a specific term.

The status near the top of a page tells you where the material is in its development:

| Status | What to expect |
|---|---|
| Early Development | This page is still early in development and will lack a lot of substance. It has the outline of what I want to cover and the structure for what needs to be expanded upon. |
| In Development | This page has some substance to it. It's still a work in progress, though, and there's much work left to do before I'd consider it high quality. |
| Needs Polish | This page is approaching maturity. It's robust enough to be useful to most people, but not quite up to my standards and goals for content on Crafting Play. |
| Polished | This page is mature and should be a solid page to rely on. It might still get updates here and there, but for the most part, it's done. |

Page length alone doesn't determine its status. A short, thoroughly reviewed reference can be Polished, while a longer chapter may still need work. Where a model is attributed to another author, the source names and titles help you find the original work. Crafting Play's examples and adaptations are identified separately.

For each concept, try to explain it in your own words, find an example in a game, and test the idea on something small. If you disagree with a model, identify the assumption you disagree with and find a case where it breaks.
