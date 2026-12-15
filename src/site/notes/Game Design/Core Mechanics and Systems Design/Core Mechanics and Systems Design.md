---
{"dg-publish":true,"permalink":"/game-design/core-mechanics-and-systems-design/core-mechanics-and-systems-design/","dg-note-properties":{}}
---

> **Status: In Development.** This section introduces the practical work of designing, connecting and tuning mechanics. These are working notes and original exercises. More specialized topics and case studies will be added over time.

A player can press a button, cause a change in the world and make a new decision based on what happened. That's a small piece of gameplay. Connect enough of those pieces, and you have a system that can produce experiences you couldn't get from any one mechanic on its own. The [[Game Design/Narrative and Quest Design/Narrative and Quest Design\|narrative and quest design section]] builds on these foundations by connecting gameplay state to story, character goals and authored consequences. The [[Game Design/Combat Design/Combat Design\|combat design study path]] develops those fundamentals for actions, timing, defense and enemies. [[Game Design/Multiplayer Design/Multiplayer Design Fundamentals\|Multiplayer design fundamentals]] looks at what changes when several people can affect the same system. [[Game Design/Puzzle Design/Puzzle Design\|Puzzle design]] puts this interaction model to work when understanding the rules or their combinations is the intended challenge. [[Game Design/Procedural Content Design/Procedural Content Design\|Procedural content design]] applies these rules to content that can be generated or assembled in different ways. [[Game Design/Game UX UI and Accessibility Design/Player Interaction Design\|Player interaction design]] examines how players recognize available actions and interpret results.

The interesting part of design is figuring out why one arrangement of rules works and another doesn't. A jump might feel great in a test room but be useless in the actual levels. An economy might work for a player who follows the tutorial but fall apart when someone discovers an efficient way to gather resources. A feature can do exactly what the specification says and still be wrong for the game. The [[Game Design/Level and Encounter Design/Level and Encounter Design\|level and encounter design section]] builds on these concepts by putting rules into spatial situations. [[Game Design/Playtesting Iteration and Evidence/Playtesting Iteration and Evidence\|Playtesting and iteration]] provides methods for investigating the actual player experience. The [[Game Design/Advanced Systems and Economy Design/Advanced Systems and Economy Design\|advanced systems and economy design]] section builds on these rules with interconnected production and progression systems.

This section is about the work that happens between the idea and the playable build.

## Mechanics design vs. systems design

A mechanics designer is concerned with how individual interactions work. A systems designer looks at how interacting rules, resources, decisions and states behave over time. These aren't strict job boundaries. On a small team, the same person may design both. On a large team, the work might be shared between gameplay, combat, economy, progression and other design specialties.

| Design question | Mechanic-level concern | System-level concern |
|---|---|---|
| Climbing | Which surface can be climbed, how the input works and how the character moves | How climbing interacts with stamina, enemy sightlines, shortcuts and level metrics |
| Crafting | Which ingredients produce an item and how long the process takes | Where ingredients come from, how recipes interact and whether supply outruns demand |
| Healing | When healing is allowed, how much health returns and what interrupts it | How damage, recovery, resource availability and enemy pressure shape encounters |
| Dialogue | Which options are available and what state each changes | How relationships, quests, information and later choices respond |

Use the [[Game Design/Frameworks & Models/Frameworks and Models\|frameworks and models index]] for alternative ways to describe these questions. [[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|MDA]] connects rules to patterns of play and experience. [[Game Design/Frameworks & Models/AGE Framework/AGE framework\|AGE]] describes actions, gameplay and experience. The [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] helps make the rules readable and consistent across the game. The [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK Model]] asks whether the choices behind the design fit together and serve the intended experience.

None of these replaces playing the game.

## Study path

These chapters can be read in order or used as a reference when something breaks. The [[Game Design/Core Mechanics and Systems Design/Systems Design Practice Exercise#Setup and rules|Signal Station rules]] support the worked comparisons of tuning, cost and available choices. Use the [[Game Design/Core Mechanics and Systems Design/Player Learning and Mental Models#Worked example: Relay Workshop|Relay Workshop]] for experiments with shared rules and recovery.

| Topic | What you'll learn to do |
|---|---|
| [[Game Design/Core Mechanics and Systems Design/Mechanics Rules and Game State\|Mechanics, Rules and Game State]] | Describe what can happen, when it can happen and what changes. |
| [[Game Design/Core Mechanics and Systems Design/Designing Player Actions and Interactions\|Player Actions and Interactions]] | Turn player intent into meaningful, reliable actions. |
| [[Game Design/Core Mechanics and Systems Design/Core Gameplay Loops and Progression\|Gameplay Loops and Progression]] | Trace repeated activities at different scales and find where their purpose breaks down. |
| [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs\|Meaningful Decisions and Trade-offs]] | Design choices that change what the player can achieve or give up. |
| [[Game Design/Core Mechanics and Systems Design/Systemic Design and Emergence\|Systemic Design and Emergence]] | Compose reusable rules, map dependencies and investigate combinations. |
| [[Game Design/Core Mechanics and Systems Design/Resource Flows and Feedback Loops\|Resource Flows and Feedback Loops]] | Understand stocks, rates, conversion, reinforcing and balancing behavior. |
| [[Game Design/Core Mechanics and Systems Design/Randomness Uncertainty and Fairness\|Randomness, Uncertainty and Fairness]] | Design uncertain outcomes that support decisions rather than obscure them. |
| [[Game Design/Core Mechanics and Systems Design/Game Feel and Responsiveness\|Game Feel and Responsiveness]] | Tune the relationship between input, motion, timing and feedback. |
| [[Game Design/Core Mechanics and Systems Design/Balancing and Tuning Mechanics\|Balancing and Tuning Mechanics]] | Define balance goals, measure behavior, change parameters and compare outcomes. |
| [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|Mechanic Specifications and System Validation]] | Turn design intent into behavior the team can build, test and maintain. |
| [[Game Design/Core Mechanics and Systems Design/Systems Design Practice Exercise\|Systems Design Practice Exercise]] | Build and test a small, original resource-management game on paper or in an engine. |
| [[Game Design/Core Mechanics and Systems Design/Game Rules Goals and End Conditions\|Game Rules Goals and End Conditions]] | Define activity goals, completion and terminal outcomes. |
| [[Game Design/Core Mechanics and Systems Design/Difficulty Settings and Adaptive Challenge\|Difficulty Settings and Adaptive Challenge]] | Specify difficulty options and bounded adaptive adjustments. |
| [[Game Design/Core Mechanics and Systems Design/Game Modes and Activity Transitions\|Game Modes and Activity Transitions]] | Define activity-level rules, entry, exit and persistent state. |

## How to study the craft

Take a small interaction from a game you understand. Describe it without relying on its presentation. If it's a sword attack, don't start with the animation or how cool the weapon looks. Start with when the attack is available, what it costs, what it can hit and what it changes. Then ask what the animation and sound contribute to the player's ability to understand and enjoy that action. Presentation matters, but you need to know what it's presenting.

Now change one rule. If the attack costs stamina, remove that cost. What becomes possible? What becomes pointless? What other systems depend on that cost? Write down your predictions before trying it.

This is not about putting a number on fun. It's about observing the relationship between what you changed and what players do.

## Where this section fits in development

Start with [[Game Design/Workbooks & Tools/Ideation & Discovery/Unfiltered Ideation & The Context Dump\|the context brief]] to decide what experience the mechanics are meant to support. Use the [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook\|concept stress-test]] to identify your highest-risk assumptions. Once a build exists, the [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|health check]] helps investigate what's going wrong. A [[Game Design/Workbooks & Tools/Post-Mortem/Design Autopsy Workbook\|design autopsy]] gives you a way to retain the lessons later.

A systems designer owns design intent, rule behavior, design variables, expected outcomes and examples of edge cases. Engineers own implementation architecture and technical decisions in collaboration with design. UI, art and audio own their respective craft decisions while working from shared requirements. QA works with everyone to establish coverage and reproducibility. The exact split depends on the studio.

## Reading beyond Crafting Play

For broader foundations, see Katie Salen Tekinbaş and Eric Zimmerman, [*Rules of Play: Game Design Fundamentals*](https://mitpress.mit.edu/9780262240451/rules-of-play/) (2003), and Ernest Adams and Joris Dormans, [*Game Mechanics: Advanced Game Design*](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780132946698) (2012). Their approaches give you different ways to examine games as designed systems. The following chapters identify more specific sources where they are useful. The examples and exercises in this section are original teaching material, not reproduced designs or claims about a shipped game's private implementation.

When these rules become shared production systems, use [[Game Design/Game Design Production and Collaboration/Game Design in Production\|game design in production]] to keep their intent and integration visible.

When designing spatial actions, start with [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|the 3Cs]]. Character motion, the information available through the camera and input interpretation need to agree.

[[Game Design/World Design and Environmental Systems/Systemic Environmental Interactions\|Systemic environmental interactions]] takes shared rules into the wider world, while [[Game Design/AI and NPC Behavior Design/Game AI Fundamentals\|game AI]] addresses the agents that act within those rules.

Use [[Game Design/Technical Game Design/Technical Game Design\|Technical Game Design]] to turn rule specifications into reliable behavior. [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]] covers the arithmetic, geometry and probability used when describing and tuning these rules.

The [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise\|Signal Crossing]] exercise connects a simple resource and interaction rule to world navigation, UX and playtesting.

## Study game feel in practice

Start with [[Game Design/Core Mechanics and Systems Design/Game Feel and Responsiveness\|Game Feel and Responsiveness]], then use [[Game Design/Core Mechanics and Systems Design/Game Feel Practice Exercise\|Signal Bench]] to compare action eligibility and feedback timing under controlled rules. The [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|3Cs]], [[Game Design/Camera Movement and Traversal Design/Animation and Gameplay Integration\|Animation and Gameplay Integration]] and [[Game Design/Combat Design/Combat Game Feel\|Combat Game Feel]] extend the practical work into motion, contact and production.

## What kind of difficulty are we designing?

A player may be able to perform an action and still struggle with the decision to perform it. Start with [[Game Design/Core Mechanics and Systems Design/Emotional and Functional Challenge\|Emotional and Functional Challenge]] when a design calls for a difficult judgment, interpersonal conflict or an uncomfortable consequence. The Last Ferry exercise there compares added execution demands with changes in the player's information.

## Study how players learn your rules

The player doesn't see the mechanic specification. They form an explanation from what the game lets them do and what happens afterward. Read [[Game Design/Core Mechanics and Systems Design/Player Learning and Mental Models\|Player Learning and Mental Models]] to design demonstrations and test a rule in a new situation. Use [[Game Design/Core Mechanics and Systems Design/Productive Failure and Experimentation\|Productive Failure and Experimentation]] to make the results of unsuccessful attempts useful, then use [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding\|Testing Player Understanding]] to evaluate the lesson.

## Design room for player expression

When two players complete the same objective in different ways, investigate what those approaches let them express. [[Game Design/Core Mechanics and Systems Design/Player Expression and Constraints\|Player Expression and Constraints]] includes a small allocation exercise that separates a shared objective from personal priorities. [[Game Design/Playtesting Iteration and Evidence/Testing Player Agency\|Testing Player Agency]] shows how to compare the player's intent with the actual result.

## Identify the decision a combination of mechanics creates

A player can carry a lantern, extinguish it and throw it. Each action can be useful in isolation. The design opportunity comes from the relationships between visibility, fuel, enemy awareness and the player's ability to retrieve the lantern.

Start with a specific situation: a dark passage guarded by a creature that investigates light. The player needs to see a route, but illumination also changes the creature's behavior.

```mermaid
flowchart TD
    A["Player needs to navigate"] --> B["Choose how to use light"]
    B --> C["Visibility and creature response"]
    C --> D["New information and resource state"]
    D --> E["Next navigation decision"]
    E --> B
```

The lantern is not interesting simply because it has three actions. Carrying it must offer a different opportunity from throwing it, and extinguishing it needs a consequence that matters. If throwing always reveals the entire route and distracts the creature indefinitely, the other actions may become unnecessary in this situation.

Build the smallest room where these relationships can be experienced. First establish the rules for illumination and investigation, then introduce fuel or retrieval only if the experience needs another constraint. Observe whether players reconsider their approach after the creature responds.

Use [[Game Design/Core Mechanics and Systems Design/Mechanics Rules and Game State|rules and state]] to describe the actual consequences, [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs|trade-offs]] to inspect the alternatives and [[Game Design/Core Mechanics and Systems Design/Systemic Design and Emergence|systemic composition]] to test their interactions.

The objective isn't to maximize the number of possible interactions. It's to create situations where a player has a reason to consider the interactions available to them.

## Trace the consequence across the boundaries of a feature

A designer introduces a dash that spends stamina to cross a gap. In a movement test room, the action works exactly as intended. In a combat encounter, the same dash consumes the resource needed to dodge the next attack. In an exploration route, a checkpoint restores stamina so frequently that its cost rarely matters.

The mechanic hasn't changed between these situations. The surrounding rules have changed its practical value.

| Test context | Question |
|---|---|
| Isolated action | Does the dash obey its timing, movement and cost contract? |
| Traversal route | Does its range create or bypass intended routes? |
| Combat encounter | What other actions compete for the same stamina? |
| Recovery checkpoint | Does recovery erase the intended commitment? |

Start with the action contract, then follow its dependencies outward. Identify which system owns the resource, which situations consume it and when the player receives another opportunity to recover. A feature that passes its isolated tests may still undermine another feature's purpose.

This is also a useful way to decide who needs to participate in a design review. Movement design can establish the dash behavior, but encounter design must help establish the spaces in which it matters. Systems design should establish the shared resource policy. Engineering and QA need to understand the resulting integration contract.

Use [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation|mechanic specifications]] to establish the local rules and [[Game Design/Core Mechanics and Systems Design/Systems Design Practice Exercise|Signal Station]] to practice tracing resource consequences before introducing spatial complexity.

A useful review asks not only whether the new mechanic works, but which existing decisions become easier, harder or unnecessary because it exists.

## Play the original rule exercises

- [[Game Design/Core Mechanics and Systems Design/Systems Design Practice Exercise#Interactive exercise: Signal Station|Signal Station]]
- [[Game Design/Core Mechanics and Systems Design/Player Expression and Constraints#Interactive exercise: Harbor Relay|Harbor Relay]]

Compare the baseline rules before changing a constraint. A winning route count establishes feasibility, not player preference.
