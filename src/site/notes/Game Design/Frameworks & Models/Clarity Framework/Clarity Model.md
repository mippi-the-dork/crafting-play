---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/clarity-framework/clarity-model/","dg-note-properties":{}}
---

> **Status: Needs Polish.** The Clarity Model is Crafting Play's game-design adaptation of ideas behind the Clarity Design System. The four pillars, gameplay patterns and production practices below extend those ideas into interactive worlds. They're a practical working model, not a framework published or validated by the Clarity Design System team.

Imagine a game with three different doors. One opens when you approach it, one needs a key, and one is locked until the power comes back on. They all look identical. When the player walks up to the third door, it does nothing. [[Game Design/Narrative and Quest Design/Objective Design and Communication\|Objective communication]] applies this same discipline to readable quest states, information cues and choices. [[Game Design/Combat Design/Telegraphing and Combat Readability\|Combat readability]] applies the shared language principle to threat cues, impact and safe response opportunities. These communication problems also arise between teammates, as discussed in [[Game Design/Multiplayer Design/Player Communication\|player communication]]. [[Game Design/Puzzle Design/Puzzle Clue Design and Information\|Puzzle clue design]] applies the same idea to cues that let players reason about a system. [[Game Design/Procedural Content Design/Parameterization and Designer-Facing Controls\|Designer-facing controls]] applies the same idea to the tools used to make procedural content.

You could add an interaction prompt to solve the immediate problem. But what happens when the level design team adds another fifty doors? What happens when the same power dependency affects an elevator? If every team invents a different solution, players have to keep relearning how the game works.

That's the kind of problem the Clarity Model is meant to address. It isn't just a way to make individual features readable. It's a way to design a game whose spaces, systems, interactions and feedback teach a consistent language over time. [[Game Design/Core Mechanics and Systems Design/Systemic Design and Emergence\|Systemic design]] connects these shared patterns to reusable gameplay rules, while [[Game Design/Core Mechanics and Systems Design/Game Feel and Responsiveness\|game feel]] connects the patterns to moment-to-moment play. [[Game Design/Level and Encounter Design/Wayfinding and Environmental Communication\|Wayfinding]] and [[Game Design/Level and Encounter Design/Teaching Mechanics Through Level Design\|teaching mechanics through levels]] show how this shared vocabulary works in the spaces themselves. [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing\|Accessibility testing]] and [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior\|observation]] help verify whether that language is usable by the players who encounter it. [[Game Design/Advanced Systems and Economy Design/Currencies Prices and Exchange\|Currency and exchange design]] applies this principle to prices, conversion relationships and readable costs.

If you're new to the model, start with its origin and five foundational principles. The information channels and four pillars explain how those ideas show up in play. The later pattern workflow, case studies and audits are a reference for applying them to real features.

The [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|3Cs]] and [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|their shared production contract]] are useful examples of consistent primitives, readable behavior and team-wide change management beyond UI.

A simplified gameplay communication loop for the Clarity Model. The system must communicate enough information for the player to interpret and act. That doesn't mean revealing every hidden state.

```mermaid
flowchart TD
    S["Gameplay state"] --> C["Cues: world, sound, UI"]
    C --> P["Player interpretation"]
    P --> A["Player action"]
    A --> R["Rules resolve the action"]
    R --> S
```

Test the interpretation rather than assuming a cue is readable. That applies to world interactions as well as menus.

## Navigate the model by the kind of problem

The five foundational principles, four information channels and four pillars serve different purposes. The principles describe how a team develops and maintains a shared language. The channels identify where information comes from. The pillars provide perspectives for reviewing what the player needs to understand.

| If you are investigating... | Start here |
|---|---|
| A recurring inconsistency in authored content | [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model#Five Foundational Design Principles|Foundational principles]] |
| A signal that is absent or difficult to perceive | [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model#The Four Primary Information Channels|Information channels]] |
| A player's understanding of space, rules, affordances or feedback | [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model#The Four Pillars of Game Clarity|Four pillars]] |
| A solution that must work across multiple features | [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model#Designing a Clarity Pattern|Pattern design]] |
| A discrepancy in a playable build | [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model#Systemic Audit Workflows and Grey-Box Diagnostics|Audit workflow]] |

A powered lift can communicate its conditional availability through a world object, an interface indicator and sound. Those are channels. Whether the player understands the resource requirement is a mechanical and systemic clarity question; whether they know where to interact is also an affordance question. Establishing one reusable convention for lifts and powered doors is a foundational pattern decision.

These categories overlap. Do not count the same signal several times and interpret the result as greater clarity. Instead, record what the player needs to know, which signals communicate it and how you will verify interpretation.

## Where the Clarity Model Comes From

The inspiration comes from the Clarity Design System, originally developed at VMware for complex enterprise software. It brings design guidance and reusable implementation together so developers can solve recurring interaction problems consistently. Its documentation also emphasizes inclusion, research, collaboration and improvement as product needs change.

The interesting part for a game designer isn't its collection of buttons, data grids and Angular components. It's the thinking that went into making them. Rather than treating every screen as a separate problem, a design system looks for shared problems, develops patterns that solve them, and makes those patterns available to the people building the product.

The Clarity Model takes a similar approach to games. A player learns a language of actions, rules, spaces, consequences and feedback. Each feature that follows that language gives the player something they can use in other parts of the game.

The goal isn't to make every game behave like enterprise software. In software, reducing the difficulty of completing a routine task is often desirable. In games, performing the task may be the challenge. We want to make the intended challenge available to the player, not remove it.

### Translating the design-system philosophy into games

The following are Crafting Play's extrapolations, not a list of official Clarity Design System game-design principles. They draw on its documentation of design tokens, density settings, components, accessibility, action states, alerts and shared design guidance.

| Idea in software design | Game design equivalent | Example beyond the HUD |
|---|---|---|
| Global and alias design tokens | Shared metrics, named gameplay parameters and semantic roles | Level geometry is built around the player's established step and jump capabilities. |
| Reusable interaction patterns and components | Shared rules and reusable implementations for recurring player interactions | A powered device has familiar operating states whether it's a door, elevator or machine. |
| Semantic consistency | The same meaning is communicated consistently, even when its presentation changes. | Electrical hazards share recognizable signals without needing identical meshes or colors. |
| Action availability and progress | A player can distinguish an available action, an action in progress and one that cannot happen. | A character tries to open a gate, hears the mechanism engage, then sees the gate move. |
| Information hierarchy | Signals compete according to what a person needs to do next. | An approaching enemy's warning sound remains identifiable beneath ambient machinery. |
| Accessible presentation | Important meaning isn't dependent on a single sensory cue when alternatives can support it. | A charged hazard has a distinct shape, motion or sound as well as color. |
| Shared implementation and guidance | Design rules can be reused and tested across features. | Designers author doors from shared interaction states, with room for distinct art and behavior. |
| Density settings | Deliberate management of simultaneous decisions, signals and opportunities | High-intensity combat preserves the readability of threats and safe routes even as pressure increases. |
| Governance and contribution | Shared review of features and patterns, with justified exceptions | A new hazard is checked against existing rules and design pillars before introducing another status effect. |
| Research and iteration | Repeated player problems inform changes to the pattern rather than isolated fixes. | Playtests reveal players misread locked doors. The team revises the lock-state convention across affected features. |

In a game, the most important interface might be a character's pose, the geometry of a room, the physics of an object or the cost of an action. The UI is still part of the model, but it isn't the center of it. The [[Game Design/Game UX UI and Accessibility Design/Game UX UI and Accessibility Design\|Game UX, UI and Accessibility Design]] study path develops interaction, information, navigation and access in more detail while Clarity remains a model for the whole game.

### Find the part of Clarity that addresses your problem

The principles explain how to establish a shared language. The pillars explain where information can break down. The diagnostic sections help you investigate why a player misunderstood a particular situation. You don't need to read them in sequence to use the model.

| Problem in a build | Start here |
|---|---|
| Designers implement the same interaction differently | [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model#Designing a Clarity Pattern\|Designing a Clarity Pattern]] |
| Players miss a cue or read it incorrectly | [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model#The Closed-Loop Communication and Signal Pipeline\|Communication pipeline]] |
| Players see too much information at once | [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model#Cognitive Load Mechanics in Systemic Game Design\|Cognitive load]] |
| Information is withheld as part of a challenge | [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model#Access and Denial of Information by Design\|Access and denial]] |
| The team needs to review a greybox | [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model#Systemic Audit Workflows and Grey-Box Diagnostics\|Greybox diagnostics]] |

For example, a player pulls a lever, hears a motor and walks toward a gate that hasn't opened. Before improving the artwork, ask whether the gate lacked power, the motor sound meant something different, or the opening was delayed. The solution depends on the point where the player's understanding diverged from the actual state.

## Five Foundational Design Principles

The previous table describes the architectural connections to the source design system. The five principles below explain how to use that thinking in game development. They support the four clarity pillars later in this page. The principles guide the way we build the game, while the pillars give us perspectives for reviewing the result.

### 1. Build a cognitive contract through shared systemic primitives

Teach a rule once. Let players use it elsewhere.

A cognitive contract is a design convention that lets the player form a reasonable expectation based on previous experience. It isn't a promise that nothing will ever change. It's a promise that learning the game is useful.

Clarity Design System's token architecture offers a useful analogy. Global tokens define shared values. Alias tokens give values a particular purpose, such as an interactive background in an active state. A designer can refer to the purpose rather than independently select a raw color on every screen.

Games can benefit from a similar distinction. Some design metrics establish how the world works, while other values describe particular applications of those metrics.

| Type of game design primitive | Examples | Why it matters |
|---|---|---|
| Shared spatial metrics | Character clearance, reachable ledge height, jump distance, step height | Level designers can build spaces around known capabilities. |
| Shared timing and game feel | Input buffering, movement acceleration, interaction hold times, camera response | Related actions feel familiar and behave predictably. |
| Semantic role | Climbable surface, conductive material, danger, available action, blocked action | The game can communicate the same meaning through different assets or effects. |
| Contextual variant | Heavy attack recovery, alternate movement mode, character-specific reach | Variation supports the experience without silently contradicting the base rule. |

These are game-specific analogues, not the software design system's actual tokens. Some become named data parameters, some become shared rules, and others are conventions that need documentation rather than code. Not every value should be global or fixed.

Consider a traversal prototype. The team agrees on a default step height and jump reach based on the character's movement. Level designers use those measurements in greybox layouts. A climbable ledge has an agreed semantic meaning and can use different visual materials in a forest and a factory. If a new ability increases reach, the team defines how the player learns about that change and reviews affected routes.

Don't confuse a global baseline with a non-negotiable number. A designer should be able to tune jump height during prototyping. Once large amounts of content depend on it, changing the baseline becomes a cross-feature decision rather than a local tweak. Record the units, purpose, default, allowed variations and affected content for any shared metric with significant dependencies.

The systemic material rules in games like *The Legend of Zelda: Breath of the Wild* and *Dishonored* are useful illustrations of players learning relationships they can apply in different situations. They aren't evidence that either developer used this framework. A shared set of properties, such as conductivity or flammability, can create new interactions when combined with other systems. An authored exception can still be valuable when it supports a memorable encounter. Make it understandable, not necessarily predictable in advance.

[[Game Design/Frameworks & Models/DORK Model/Consistent World Logic - Nurturing Player Engagement\|Consistent World Logic - Nurturing Player Engagement]] covers world behavior more directly. [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK Model]] can help examine whether a convention actually holds across the rest of a design.

### 2. Communicate semantic meaning through multiple channels

In software, status is more than a color. Clarity's guidance pairs visual distinctions with meaningful labels, icons and other cues. Its chart accessibility guidance specifically discourages reliance on color alone.

In games, the same distinction is often communicated through the world. An enemy preparing an especially dangerous attack might change its pose, create a distinct sound and alter its movement. The player doesn't need to read a flashing warning every time, but they do need a reliable way to recognize the attack when identifying it is part of the challenge.

Define the meaning first. Then choose which channels can communicate it.

| Semantic state | Potential visual or spatial cue | Potential nonvisual or alternate cue |
|---|---|---|
| Action available | Reachable handle, recognizable active position | Interaction sound or accessible prompt |
| Action in progress | Visible mechanism moving | Repeating mechanism sound or progress announcement |
| Action blocked | Mechanical lock, obstructed movement | Distinct rejection sound or text description |
| Imminent threat | Weapon pose, localized hazard shape | Directional warning audio or haptic cue |
| Outcome confirmed | Object changes state, target reacts | Success sound, haptics or appropriate status notification |

The examples are choices, not a mandatory list of effects. Multiple cues can reinforce each other, but adding more signals without a priority system creates a new problem. An enemy with an unmistakable animation may not need three different flashes.

Accessibility belongs in the original design of the feature. For information the player needs, test multiple ways of communicating it and support relevant alternatives. Don't assume that everyone sees color the same way, hears directional audio or can use vibration. Remapping, scalable interface density and adjustable effects can support different access needs. Alternate channels should communicate equivalent actionable knowledge where possible without nullifying intentional detection or challenge rules.

### 3. Treat density as a design variable

Clarity Design System provides default, regular and compact layout density settings. Its documentation defines shared spacing values appropriate to each mode. Its tree-view guidance also considers whether interaction targets are comfortably reachable. This is a useful analogy for games, though density in a game is not just a spacing setting.

A room may require a player to track enemy movement, read telegraphs, navigate projectiles and manage ammunition at the same time. Each task may be manageable alone. In combination, the encounter can become difficult for reasons that have little to do with the intended tactical problem.

Evaluate density in several dimensions rather than using a single arbitrary number.

| Dimension | Question at peak intensity |
|---|---|
| Decision density | How many competing decisions require attention in the same window? |
| Spatial density | Are actors, threats, usable objects and safe routes distinguishable? |
| Temporal density | Do important events overlap in a way that makes the intended response possible? |
| Sensory density | Do effects, animation, audio and camera movement interfere with useful cues? |
| Systemic density | Are the relevant costs, states and rule interactions understandable enough to act? |

High density isn't inherently bad. A bullet-hell game can be built around identifying and navigating dense projectile patterns, and a grand strategy game can reward management of interacting systems. The design question is whether the player can focus on the complexity the game is intended to provide.

Protect the equivalent of interactive targets. In combat those might be readable attack cues, a target's weak point, the safe space between projectiles, or the opportunity to counter. In a puzzle they may be the objects needed to form and test a plan.

Consider a boss fight with a sweep attack, summoned enemies and floor hazards. Broadly reducing enemy count might make the encounter easier without addressing the problem. Instead, test whether the sweep cue survives the busiest effects, whether safe routes remain visible and whether overlapping threats demand incompatible responses. Keep the meaningful pressure. Reduce unrelated interference or stagger events when that serves the encounter.

Vary intensity through a level or session where appropriate. Lower-demand moments can let players recover, plan and understand what happened. Don't assume every low-density section is a safe zone or that every high-density encounter must be followed by a rest. Pacing follows the intended experience.

### 4. Build modular gameplay components with shared ownership

The Clarity Design System brings designers and developers together through documented components and design guidance. The game-design equivalent is a library of reusable, well-understood gameplay building blocks.

A level designer placing a lever shouldn't have to rebuild the same interaction handling from scratch for every room. A shared component can define its states, permissions, outputs and feedback hooks. The level designer can then focus on how the lever contributes to the puzzle rather than implementing the entire lever system.

A reusable component is not just a prefab with an attractive mesh. It needs a contract that explains what it expects and what it provides. Here is an example for an interactive lever.

| Part of the contract | Example |
|---|---|
| Player interaction | Request activation when the lever is available. |
| State | Available, operating, engaged, disabled. |
| Inputs and outputs | Configuration for its initial state and dependencies, plus an event when engagement changes. |
| Edge cases | Define repeated input, interrupted operation, power loss, save/load and simultaneous use if relevant. |
| Presentation hooks | Animation, audio and access-friendly feedback can represent the state without independently deciding it. |
| Configuration and variation | Designers can connect different devices, set appropriate behavior and use different visual themes. |
| Acceptance criteria | The interaction behaves consistently and communicates its relevant state in representative use cases. |

Design owns the intended behavior, constraints and acceptance criteria. Engineering owns implementation architecture, technical reliability and the mechanisms that keep shared behavior consistent. Art, animation, audio, UX and accessibility specialists contribute to how the behavior can be perceived. The responsibilities overlap, but a level designer shouldn't be required to solve replication, performance or animation synchronization problems every time they author an encounter.

A shared implementation can reduce duplication. It can also become too rigid or too complicated if a team abstracts every possible variation before discovering what content needs. Prototype the useful behavior first. Standardize patterns that are understood and recur enough to justify the cost.

### 5. Govern the design language and practice design by subtraction

Clarity's documented design guidance and contribution process give teams a place to discuss recurring problems and changes to shared patterns. Its public roadmap describes balancing shared standards with flexibility and consideration of requests. A game can adopt the same attitude toward its feature set.

When someone proposes a new mechanic, enemy behavior, resource or interaction, ask what problem it solves. Could an existing building block be configured or combined to create the desired experience? Does the new feature reinforce a design pillar or introduce a competing convention? What cost does it impose on learning, production, balance and maintenance?

Not every new mechanic is a problem. Some add real strategic depth or express an important fantasy. The objective is to avoid accidental complexity, not reduce the game to the smallest possible set of verbs.

For example, if three resources all serve the same function in combat, consider whether one would provide the same meaningful decision with less overhead. If one tracks exposure, another governs immediate action and the third controls long-term preparation, the differences may be worth preserving.

Maintain a shared record of core metrics, interaction patterns and their exceptions. Revisit it during feature reviews and vertical-slice milestones. When a shared behavior changes, identify affected content, test dependencies, and coordinate the migration rather than allowing incompatible versions to accumulate unnoticed. A one-off experiment can remain local until evidence supports making it part of the common language.

[[Game Design/Genre Dissection/The Genre Execution and Scoping Blueprint\|The Genre Execution and Scoping Blueprint]] and [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook\|Concept Stress-Test Workbook]] provide complementary ways to consider the purpose and cost of a feature before committing to it.

## Game Design as Information Architecture

Start with what the player is trying to do. What do they need to know to form an intention? What can they discover? What is deliberately unknown? What happens when they act? And how will they learn from the result?

This applies to the structure of a whole activity. Imagine getting through a security checkpoint. The player may need to identify an entrance, discover why it's locked, decide how to restore power, recognize a change elsewhere in the level, then return and open the gate. The information needs to make sense across that sequence, not just at the moment they press interact.

The world itself is an interface. Lighting can lead the eye, a silhouette can suggest an enemy's role, an animation can communicate an attack, and a sound can confirm that a door unlocked. The player also learns from what the system actually allows them to do. A metal gate that visibly opens after a circuit is restored communicates more than a notification alone.

[[Game Design/Frameworks & Models/SSM Framework/SSM Framework\|SSM Framework]] describes the relationship between the actual game, its presentation and the player's mental model. Clarity focuses on how the team intentionally designs the relationships between them, including how recurring patterns let players carry what they've learned into new situations.

**Clarity isn't the same as full transparency.** A horror game can hide a creature from the player while communicating that something is nearby. A puzzle can hide its solution while making the rules of interaction understandable. The goal is to make uncertainty an intentional part of the design.

## Access and Denial of Information by Design

| Information decision | Example | What to check |
|---|---|---|
| Intentional access | A damaged bridge has visible gaps and a warning sound. | Can the player recognize the relevant danger before committing? |
| Intentional denial | Fog of war hides enemy positions. | Does the player know what is unknown and have meaningful ways to respond? |
| Unintentional denial | Enemy attacks disappear beneath friendly particle effects. | Does the missing information prevent a decision the design expects? |

Intentional uncertainty can serve exploration, tension and deduction. Accidental ambiguity can waste the player's effort on something the game didn't intend to challenge. Neither description tells us how much information to reveal without considering the design goal.

> [!TIP] Choose the relevant part of the model
> If the player cannot read a particular interaction, start with the information channels below. If you need a reusable rule for several interactions, go to [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model#Designing a Clarity Pattern\|Designing a Clarity Pattern]]. To inspect a playable build, use [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model#Systemic Audit Workflows and Grey-Box Diagnostics\|Systemic Audit Workflows and Grey-Box Diagnostics]]. Record the observed issue using the [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes#Copy-ready diagnosis worksheet\|diagnosis worksheet]].

## The Four Primary Information Channels

The channels below group common sources of information. The four pillars describe different questions about what the player needs to understand. These are overlapping analytical groupings, not a mutually exclusive taxonomy: a character's attack animation is both an actor signal and a visual signal. Record the fact communicated, its source and its sensory presentation separately when the distinction matters. Treat the pillars as design review perspectives, not independent departments or isolated features.

| Channel | Common sources | Example |
|---|---|---|
| Environmental (diegetic) | Level geometry, lighting, surfaces and spatial cues | A lit landing suggests a possible route. |
| Actor and combat | Character shape, animation, movement and effects | A raised weapon signals a possible strike. |
| Systemic and mechanical | Rules, timers, resources, state displays and objectives | A meter indicates recovery of an ability. |
| Audiovisual and haptic | Sound, camera, effects and touch-based feedback | A sound and reaction confirm an impact. |

Diegetic means the information exists within the game's fictional world. A light on a machine can be diegetic. A HUD status icon is generally outside that world. Both can be useful.

## Core Analytical Functions

Use the model for three jobs:

- Establish repeatable signal conventions so a player can carry knowledge between encounters.
- Separate meaningful uncertainty and challenge from difficulty caused by poor communication.
- Diagnose observed failures before changing mechanics, art or input.

These functions involve multiple disciplines. The designer identifies the information requirements and desired behavior. Work with the people responsible for implementation, animation, audio, UX, art and accessibility to test solutions.

There is a fourth job that matters particularly in production: establish reusable interaction patterns. That's the design-system thinking that connects the other three jobs. A fix for one encounter is useful. A tested pattern that works across a family of encounters can save rework and help players understand new content.

### Build a shared language, not a list of effects

A pattern is a repeatable approach to a recurring design problem. It isn't limited to a visual asset. It describes an interaction, the rules that govern it, how the relevant states are communicated and where variations are appropriate.

For example, a game might establish an electrical hazard pattern. It defines when electrical objects are dangerous, how power changes their state, how a player recognizes the danger, and which actions let them manage it. A floor trap, damaged cable and electrified door can look different while still sharing meaningful conventions.

Start small. Establish the patterns that recur often or create the largest problems when players misunderstand them. Document their purpose, not just what they look like. A shared color is useful only if the meaning behind it stays understandable. And team members should know when not to reuse a pattern.


## The Four Pillars of Game Clarity

### 2.1 Pillar 1: Visual and Spatial Clarity (Level and Environmental Readability)

Players need to recognize relevant spaces, objects and relationships in time to act. Geometry, lighting, contrast, silhouettes, effects and camera placement influence how readily they can do that.

A stairway that leads somewhere important doesn't need an enormous glowing arrow. The composition of a room, a visible destination or the arrangement of objects may make the path readable. A hazard buried in background clutter might need a stronger boundary.

Consider three things when designing a space:

- **Shape and silhouette.** Separate functional shapes when a distinction matters, such as friend and foe or solid and breakable surfaces.
- **Contrast and focus.** Give relevant information an appropriate visual priority. Don't use color alone when shape, pattern, position or text can provide another cue.
- **Effects and occlusion.** Test the busiest moments, not just a clean screenshot. Repeated effects and moving actors can obscure a route or a threat.

[[Game Design/Frameworks & Models/DORK Model/Creating and Maintaining Consistent Visual Language\|Creating and Maintaining Consistent Visual Language]] covers how these conventions can remain understandable across a game.

### 2.2 Pillar 2: Mechanical and Systemic Clarity (Combat and Rule Transparency)

Players need enough knowledge of the rules, state and consequences to make the decisions the game expects of them. They don't need to see every internal variable.

In melee combat, an attack is commonly discussed in terms of startup, active and recovery phases. Startup precedes the active hit window. Recovery is the period after the active portion when the attacking character may be unable to perform another action.

A telegraph is a cue that lets the player anticipate an event. A wind-up, sound or area marker can communicate an attack. The necessary lead time depends on the expected response, distance, player familiarity, pacing, input and display latency. There's no single reaction-time threshold that makes every attack fair.

| System information | Possible cue | What it enables |
|---|---|---|
| Resource cost | Meter, quantity or warning | Decide whether an action is affordable. |
| State change | Animation, icon, sound or change in behavior | Recognize a stance break, shield loss or status effect. |
| Threat and timing | Pose, motion, sound or ground marker | Prepare a response. |
| Objective or completion | World state, progress display or dialogue | Understand what remains to be done. |

A hitbox defines a volume used to determine a hit. A hurtbox describes a target volume that can receive one. The volumes need to produce behavior consistent with player expectations, not necessarily match a visible mesh exactly. A small adjustment can make a game more forgiving, while a large uncommunicated extension can cause apparently unfair hits.

### 2.3 Pillar 3: Affordance and Intentionality Clarity (World and Action Predictability)

An affordance is a possible action in relation to the actor and object. A perceived affordance is what the player believes they can do. A signifier is a cue that suggests an interaction.

A ledge may look climbable even if the game doesn't support climbing. If similar ledges are climbable elsewhere, the expectation is even stronger. Determine whether the world should support the action or communicate why that particular ledge is different.

Interaction grammar is the set of conventions players learn about objects and rules. Give them enough consistency to apply what they've learned. Exceptions can be useful for discovery or storytelling, but should have a reason and enough evidence for the intended experience.

Input also communicates intention. When the player wants to jump, open a door or take cover, the control should make it reasonably clear what action is requested. Context-sensitive controls can reduce button complexity, but competing interactables can make them hard to predict. See [[Game Design/Frameworks & Models/DORK Model/Creating Intuitive Controls - A Deliberate Approach\|Creating Intuitive Controls - A Deliberate Approach]] and [[Game Design/Frameworks & Models/DORK Model/Consistent World Logic - Nurturing Player Engagement\|Consistent World Logic - Nurturing Player Engagement]].

### 2.4 Pillar 4: Audiovisual and Tactile Feedback Clarity (Feedback Readability and Feel)

Feedback tells the player what happened, including whether an input was accepted, what changed and whether the goal was achieved.

A weapon strike may need an impact sound, a reaction animation or a visual effect. Hit-stop briefly pauses part of the motion to emphasize an impact. Haptics communicate through touch, usually controller vibration. Camera motion may emphasize force or direction. These are options, not a required package.

Don't confuse strong feedback with usable feedback. Heavy shake can hide the target, hit-stop can disrupt timing, and repeated sound cues can mask other information. Provide ways to reduce effects that interfere with access or comfort.

[[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|Mastering Clear Action Feedback]] and [[Game Design/Frameworks & Models/DORK Model/Crafting Clarity - The Art of Clear Feedback Mechanisms\|Crafting Clarity - The Art of Clear Feedback Mechanisms]] offer additional feature-level guidance.

### The Four Pillars Information Matrix

| Pillar | Access by design | Accidental denial to inspect |
|---|---|---|
| Visual and spatial | Recognizable route, landmark and hazard | Camouflage, occlusion or unclear boundary |
| Mechanical and systemic | Relevant rule, threat or resource state | Hidden change, confusing hit timing or unclear cost |
| Affordance and intentionality | Readable possibilities and useful conventions | Misleading surfaces, conflicting contextual actions |
| Audiovisual and tactile feedback | Appropriate acknowledgment and state confirmation | Signal masking, delayed or misleading feedback |

## Cognitive Load Mechanics in Systemic Game Design

Cognitive load theory studies how working-memory demands affect learning. It developed in instructional design, not as a validated scoring system for game clarity. It can still help a designer reason about onboarding, learning rules and the effort required to use an interface.

Working memory refers to the limited capacity people have to actively hold and work with information. Prior knowledge can change how demanding a task feels. A beginner learning six controls may experience the task differently from someone familiar with the same control scheme.

### 3.1 Deconstructing Cognitive Load in Interactive Environments

#### 1. Intrinsic Cognitive Load (Core Complexity)

Intrinsic load depends on the interacting elements of a learning task and the learner's knowledge. A strategy player learning how terrain, resources and unit roles affect a battle may need to consider several relationships at once.

Intentional information denial is not automatically intrinsic load. Fog of war is a design rule that creates uncertainty. Learning to make decisions with that uncertainty may place demands on working memory. Those aren't identical concepts.

#### 2. Extraneous Cognitive Load (Unnecessary Friction)

Extraneous load refers to demands that don't help the learning task and arise from how information or instruction is presented. A player switching repeatedly between a map and an inventory screen just to understand an objective might spend effort on unnecessary navigation.

In a game, what counts as unnecessary depends on the experience. Deciphering an ambiguous symbol might be the central challenge of a puzzle. The same ambiguity in an ordinary pause menu would probably be unwanted.

#### 3. Germane Cognitive Processing (Schema Construction)

Older cognitive-load models describe germane load as a third category. More recent work by Sweller, van Merriënboer and Paas (2019) treats it as the working-memory resources devoted to processing the intrinsic demands of the learning task, rather than a separate additive burden.

In practice, we want the player to spend effort understanding the intended activity. A practice room that helps someone recognize a useful enemy pattern may be more effective than a long explanation covering every possible attack.

### 3.2 The Cognitive Bandwidth Budget

Treat this as a design heuristic, not a calculable equation or a fixed percentage of a person's capacity. Attention during familiar play and working-memory demands during learning are related design concerns, not interchangeable measurements.

Identify the current task, the information needed before commitment and the competing demands. Separate a failure to learn the rule from a failure to notice its cue at the necessary moment. Change the presentation before removing the intended complexity if the evidence points to a presentation problem.

For example, simplify the presentation of a resource before simplifying the resource-management problem itself. If the player then understands the rule but still struggles to make decisions, you have evidence to examine a different part of the design.

### 3.3 Cognitive Load Matrix Across Game Systems

| System | Intended learning demand | Possible unnecessary demand |
|---|---|---|
| Combat | Recognizing attacks and choosing responses | Identical cues for different attacks |
| Navigation | Finding routes and interpreting landmarks | Unmarked collision boundaries |
| Inventory | Choosing what to carry | Comparing items across many disconnected screens |
| Strategy | Balancing limited resources and opportunities | Hidden costs that the player is expected to calculate |
| Tutorial | Building a useful understanding of new rules | Introducing unrelated controls simultaneously |

## The Closed-Loop Communication and Signal Pipeline

Think of a play interaction as a loop. The player acts on their current understanding. The system responds. Signals communicate the response, and the player interprets it before deciding what to do next.

### 4.1 The 5-Stage Communication Pipeline

#### Stage 1: Player Intent (Cognitive Goal)

The player decides what they want to accomplish, based on what they currently believe. For example, they want to dodge a swing.

A useful intent record includes both the goal and the player's current prediction. Someone trying to cross a gap may believe the jump is possible from a standing start, while someone else knows a running jump is necessary. Ask for the prediction before the attempt. Afterward, the player may reinterpret what they originally expected based on the result. The distinction matters when deciding whether the level needs a different approach path or the jump needs tuning.

#### Stage 2: Action Execution

The player presses the relevant input. The input system receives a request. They may choose the wrong action, or the request may arrive while the character is unable to perform it.

Separate the input event from the accepted gameplay request. A recorded button press proves the device sent an input, not that the character was allowed to act. If a jump request happens during a landing lock, establish whether the rule rejects it, buffers it for later or starts a second action. The designer should agree on the intended outcome with engineering before asking animation or audio to supply confirmation.

#### Stage 3: Game State Update

The game's rules determine whether the dodge begins, costs stamina, changes movement or enters a recovery state. The game may reject the request. Chance and networked events can also affect state.

A useful debug view can show the state before the request, the eligibility result and the state afterward. For a dodge, record stamina before and after, the active movement state and the reason for rejection if applicable. If stamina is spent without starting the dodge, the state log may reveal a transaction problem that no visual polish can resolve. Compare one successful request and one rejected request under controlled conditions.

#### Stage 4: Signal Transmission

The game presents the result through motion, sound, effects, a resource display or another signal. The presentation should distinguish the relevant outcome. A request that failed shouldn't look like a completed dodge.

Confirmation and consequence are different pieces of information. A door handle moving can confirm that the player attempted an interaction, while a latch sound and opening motion communicate that the door actually unlocked. If the interaction fails, the initial animation might still play, but the outcome needs its own signal. Test the result from the distance and camera angle where the player normally initiates the action.

#### Stage 5: Mental Model Update

The player interprets what they perceived. They may conclude that they dodged too early, ran out of stamina or that the controls didn't work. Their interpretation guides their next attempt.

Use a second encounter to test whether the player learned the rule. If a shield glows when it blocks damage, present a different shielded enemy without an additional instruction. Observe whether the player tries the same counter and ask what they expected it to do. Recognizing the original cue in isolation establishes less than using the information to predict an unfamiliar situation.

### 4.2 Signal Degradation and Breakdown Analysis

| Breakdown | Observable symptom | First investigation |
|---|---|---|
| Information missing before decision | Player never realizes they can dodge | Available cues and prior instruction |
| Input or action rejected | Player tries but doesn't move | Requests, state, recovery and accepted action |
| State incorrect | Character moves but outcome violates a known rule | Collision, rule or replication |
| Signal masked or delayed | Outcome occurs but player doesn't notice | Presentation timing, effects and audio mix |
| Interpretation differs | Player sees the event but draws a different conclusion | Prior conventions, cue meaning and expectations |

An apparent clarity problem can be a real mechanical bug. Don't solve a missing state change by adding a more impressive effect.

Investigate the first place where expected and actual information diverge. A failed dodge may originate in the player's input device, an action eligibility rule, animation delay or an incorrect interpretation of a telegraph. Record each stage against the same attempt. Avoid collecting a clean clip of the animation from a different run and treating it as evidence of what the player actually saw during the failure.

### 4.3 Signal Transmission Priority Matrix

Prioritize signals by what the player needs to do with them, not how visually impressive they are.

| Priority | Example | Presentation consideration |
|---|---|---|
| Immediate action | Imminent lethal attack or urgent teammate call | Distinguishable in the intended context, with alternate cues where useful |
| Decision support | Ability recovery, resources and route clues | Readable when the decision becomes relevant |
| Confirmation | Successful action, resource spent, goal achieved | Meaningful and timely, without overwhelming nearby cues |
| Background context | Ambience, decorative animation and incidental effects | May take lower priority during heavy interaction |

Audio ducking temporarily lowers a competing channel to make another sound more audible. Visual effects can also be simplified or reduced during busy situations. Test priority changes with audio and VFX specialists, including cases where multiple urgent events occur together.

## Mechanical Cascades and Industry Case Studies

These examples are Crafting Play analyses of familiar game behavior, not claims about the original developers' use of the Clarity Model. They're deliberately not frame-data or implementation audits.

### 5.1 Genre Deconstruction Case Studies

#### Case Study A: Tactical Hero Shooter (_VALORANT_)

Enemy outlines and the contrast between characters, geometry and effects can help players identify relevant targets. Elimination and impact feedback communicate outcomes. Smoke and vision-blocking abilities deliberately restrict information.

The interesting distinction is between being unable to see because a tactical ability is working and being unable to see because unrelated effects bury useful information. Test visibility across maps, abilities, color settings and cluttered fights rather than assuming outlines eliminate all camouflage problems.

#### Case Study B: Tactical Action RPG (_Elden Ring_)

Enemy poses, weapon movement, sound and spacing can help players anticipate attacks. Area attacks and their effects communicate different dangers, while impact reactions can indicate a successful hit or interruption.

Deliberately delayed attacks may require a player to learn a pattern instead of reacting to the first movement. That is different from an attack whose cue never offers relevant information. Timing, response options and exact hit behavior vary by enemy, equipment and situation.

#### Case Study C: Precision Platformer (_Celeste_)

Madeline's hair color communicates dash availability through character presentation. Spike shapes and platform geometry help distinguish hazards from routes. Relatively quick retries help players return to a challenge.

Using the character's appearance for state information can reduce the need to look away from the movement task. But a color-only cue isn't accessible to every player. Consider how other signals and options support the same knowledge.

#### Case Study D: Multiplayer Online Battle Arena (_League of Legends_)

Fog of war deliberately limits information about enemy positions. Vision tools let players make choices about where to gain information. Health bars, ability effects and audio cues help communicate conditions during a fight.

A teamfight can contain many important signals. Determine whether a player needs to identify a threat, a teammate's action or a resource change in that moment. Exact health-bar divisions and sound behavior are implementation details, not universal requirements.

### 5.2 Comparative Clarity Matrix Across Genres

| Genre | Information access | Intentional uncertainty | Failure to inspect |
|---|---|---|---|
| Tactical shooter | Character cues, impact confirmation | Opponent location and blocked sightlines | Threat hidden by unrelated effects |
| Action RPG | Attack patterns, resources and reactions | Enemy choice or unfamiliar pattern | Damage inconsistent with cues |
| Precision platformer | Hazard boundaries and movement state | Unexplored route or timing challenge | Misread ledge or rejected action |
| MOBA / strategy | Vision, health and team status | Hidden enemy positions and intentions | Conflicting combat signals |

## Player Mastery Trajectory and Signal Adaptation

A player may need different support when encountering a new rule than when using a familiar one. These are working design categories, not a fixed cognitive progression.

### 6.1 Cognitive Schema Automation Across Mastery Tiers

#### 1. Novice Phase: Explicit Signposting

Provide examples, readable cues and a safe chance to try important actions. A new player may not recognize a familiar genre convention. Test the first encounter without telling them what the cue means.

For a first encounter with a charged attack, let the player see its warning without camera obstruction and give them an opportunity to try the counter without losing substantial progress. Follow it with a normal encounter that uses the same warning under slightly greater pressure. Success in the first encounter may be the result of following instructions. Success in the second gives you a better indication that the player understood the rule.

#### 2. Intermediate Phase: Pattern Recognition and Signal Efficiency

Once players recognize basic rules, give them variations to learn when each rule matters. Reduce repetitive prompts where appropriate, but keep essential signals available.

Introduce a second attack that shares the same opening motion but has an identifiable difference before commitment. This tests whether the player learned a meaningful cue or merely reacted to any movement. Keep the old attack available as a comparison. Removing all hints at this stage may make the test harder without teaching anything new. Reduce only the guidance that no longer serves a decision.

#### 3. Expert Phase: Precision and Information Density

Experienced players may prefer less instructional clutter and access to detailed information such as timings or advanced statistics. Others may still benefit from strong cues. Don't equate expertise with a need for less accessible output.

An expert option might expose exact cooldown numbers while the default presentation uses a readable ready or unavailable state. Both should agree with the same underlying timer. If the number reaches zero before the ability can actually execute, the expert display is less useful than the simple one. Test transitions and interruptions, not only a cooldown that runs to completion.

### 6.2 Dynamic Signal Adaptation Matrix

| Familiarity | Support to try | Risk |
|---|---|---|
| New | Practice, explanations and prominent cues | Too much guidance competes with play. |
| Developing | Contextual reminders and variations | Prompts repeat information already learned. |
| Experienced | Optional detailed information and reduced tutorials | Necessary feedback is removed along with hints. |

### 6.3 Guidelines for Adaptive Signal Pacing

Give players control over tutorial reminders, timing support, feedback intensity and interface density where practical. Keep the meaning of important signals stable. If you automatically change them as someone progresses, verify that the adjustment helps rather than invalidates what they've learned.

## Clarity Anti-Patterns and Systemic Friction

These are common diagnostic possibilities. Don't apply the proposed fixes blindly. Intentional concealment, imprecise feedback or unusual rules can serve the experience when the player has a reasonable way to work with them.

### 7.1 Visual and Spatial Anti-Patterns (Level and Lighting Tier)

#### 1. Camouflage Friction (Silhouette Occlusion)

A relevant actor blends into a background where the design expects immediate recognition. Inspect lighting, camera distance, moving objects and the silhouette. A stronger outline or changed background can help, but deliberate stealth camouflage may be central to the mechanic.

Capture a short clip from the normal gameplay camera, then inspect the silhouette against the background at the moment a response is required. Check whether the problem persists when secondary effects are disabled. A useful comparison changes one variable, such as background value, while preserving enemy behavior. If recognition improves, you have a more specific art direction problem than a general request to make the enemy brighter.

#### 2. Particle Saturation (VFX Noise)

Overlapping effects hide an enemy pose or route boundary. Reproduce the busiest moment. Try reducing the scale, opacity or duration of low-priority effects before removing information the player needs.

Imagine three friendly attacks landing as an enemy begins its windup. The player needs to recognize the windup even if the friendly effects are individually attractive. Set up this exact overlap in the greybox or test map. Give the critical warning a predictable priority and let art and engineering determine how to manage competing effects. Verify that removing low-priority particles doesn't erase important hit confirmation.

#### 3. Ambiguous Hazard Boundaries

A damage trigger extends beyond what the player reasonably expects, or a safe-looking surface behaves as a hazard. Inspect the trigger and supporting cues from playable viewpoints. Exact geometric matching isn't always necessary, but the boundary needs to make sense within the task.

Place a marker at the actual edge of the damage volume in the test build. Approach from several angles, including diagonally, and compare the apparent edge with the first damaging position. A flame effect that fades into transparency may not communicate a precise safe boundary. Where the player is expected to judge that boundary reliably, offer a more grounded shape or change the rule to match the readable space.

### 7.2 Mechanical and Combat Anti-Patterns (State and Frame Data Tier)

#### 1. Disjointed Hitboxes (Visual Dissonance)

A weapon seems to miss but still deals damage. Check collision sweeps, animation timing, target motion, latency and any intentionally forgiving volumes. Fix the cause rather than demanding an exact mesh fit in every situation.

In a slow-motion capture, label the attacking pose, start and end of the damage interval, contact position and the defender's movement. Then recheck at the normal speed. A sweep may legitimately connect between rendered poses, especially during fast motion. Determine whether the volume is serving reliable play, then make the visible attack and its timing support that rule. Ask engineering to help establish a reproducible case rather than guessing at collision from a screenshot.

#### 2. Phantom Startup (Untelegraphed Attacks)

A player takes damage before recognizing the relevant threat. Determine whether anticipation, reaction, positioning or prior learning is supposed to be the counter. A cue suitable for one response may not be suitable for another.

A sudden attack can be fair when the decision was meant to happen earlier, such as choosing not to stand beside a known trap. It becomes a different problem if players must react to a warning that only appears after damage is committed. Identify the earliest reliable information the player had. Test whether a player who understands the rule could choose an effective response before the last opportunity closes.

#### 3. Opacity of State (Hidden Status Shift)

A rule changes without enough feedback, such as an enemy becoming invulnerable. If the player needs to adapt, use a distinct reaction, symbol, sound or behavior. Some hidden states can remain hidden when their uncertainty is the intended challenge.

When an enemy's armor breaks, the state transition should persist for as long as the vulnerability matters. A short spark at the moment of transition may be missed while the camera is turning. A changed stance or exposed weak point can communicate the ongoing state. Test whether someone arriving after the transition can still determine which attack is now effective.

### 7.3 Affordance and World Logic Anti-Patterns (Physics and Collision Tier)

#### 1. Invisible Collision Walls (Spatial Deception)

A route looks traversable but a hidden barrier blocks it. Inspect the view from which players approach. A visible obstruction, altered layout or consistent boundary convention may be sufficient. Invisible collision can be useful to manage edge cases, but shouldn't regularly contradict the intended world.

Test the route from a player's intended approach rather than looking down at the level from the editor. A narrow decorative opening may read as a shortcut even when collision fills it. If the route is intentionally unavailable, make that boundary clear without turning every blocked surface into a fence. If the opening is supposed to work, check actual character dimensions and traversal rules before changing the environment.

#### 2. Broken Object Grammar (Inconsistent World Rules)

Two visually similar objects behave differently when the player expects the same interaction. Establish a shared convention or a readable reason for the exception. Not every asset needs identical behavior, but repeated uncommunicated exceptions weaken the player's ability to reason.

A warehouse may contain ten identical crates, but only two can be pushed. If players need to infer which are movable, the distinction has to exist before the attempted push or be discoverable through a consistent low-cost interaction. Test an unfamiliar crate using the existing convention. Content authors need a way to identify and validate exceptions so the rule does not quietly deteriorate as the world grows.

### 7.4 Audiovisual and Tactile Feedback Anti-Patterns (Sensory Tier)

#### 1. Audio Masking (Threat Drowning)

A relevant cue is hard to hear beneath music, ambience or repeated effects. Test audio priority, frequency overlap, volume options and alternate cues. Don't require hearing as the only way to access essential information when another cue can communicate it.

Schedule the cue in the busiest expected mix and record whether testers can identify what it announces, not just whether they hear a sound. Audio can help determine whether priority, competing frequencies or spatialization are the issue. Repeat with sound reduced or disabled to check the alternative cue. Raising the volume of every important sound risks making the competition between signals worse.

#### 2. Floaty Impact (Missing Impact Feedback)

The visual and audio response doesn't convey the force or consequence intended for an action. Check state confirmation and attack timing first. Compare different impact reactions, sounds or hit-stop. A small reaction might fit a weak attack better than a large camera impulse.

Compare two recordings of the same hit with damage and movement unchanged. In one, the target reacts when the hit is accepted. In the other, the reaction is delayed until a later animation event. Ask which action players believe registered and observe whether they repeat the input. If the actual rule is wrong, correct it first. If the rule is correct, the comparison can help isolate feedback timing from damage balance.

### 7.5 Anti-Pattern Diagnostic Summary Table

| Symptom | Likely inspection area | Candidate test |
|---|---|---|
| Camouflage | Actor contrast and environment | Change silhouette or background priority. |
| Particle saturation | Effects overlap | Reduce low-priority effects. |
| Ambiguous hazards | Trigger geometry and markings | Compare visible boundary and logged damage. |
| Disjointed hits | Collision and temporal alignment | Inspect hit events and animation together. |
| Phantom startup | Information before damage | Test alternative cue timing. |
| Hidden state shift | State signal | Add distinct relevant confirmation. |
| Invisible walls | Traversal expectation | Compare layout and collision. |
| Broken grammar | Consistency of object behavior | Teach or communicate a specific exception. |
| Audio masking | Mix priority | Compare cues in the busiest encounter. |
| Floaty impact | Action confirmation and feel | Compare targeted feedback alternatives. |

## Designing a Clarity Pattern

A design system works because the guidance is shared, usable and kept current. Bring that thinking into a game's pre-production and content creation rather than waiting until the polish phase. The following process is an extension for Crafting Play.

### Start from the player's task

Identify a recurring activity, such as unlocking a route, identifying a target, using a tool or reading a combat threat. Map the decisions from first encounter through completion. Include what players already know, what they need to learn, and what you intentionally want them to discover for themselves.

A good pattern should support the activity without solving the activity for them. In a puzzle, knowing that a machine can be turned on is different from knowing how to route power to it.

### Define the shared behavior and information requirements

Before choosing a visual treatment, agree on the meaningful state, transitions and action rules. Then decide what information is required before, during and after the action.

| Question | Powered door example |
|---|---|
| Player goal | Reach the other side. |
| Available actions | Inspect, attempt to open, find or restore power. |
| Relevant states | No power, powered and locked, powered and unlocked, opening, open. |
| State transition | Restoring power doesn't automatically unlock the door if a second lock condition exists. |
| Necessary information | The player can identify the power problem and recognize when power is restored. |
| Deliberately withheld information | The location of the power source and the solution to the puzzle. |
| Alternate access | Recognizable mechanical movement or shape and sound, not only a red/green indicator. |
| Exceptions | A broken door has distinct damage cues and follows an authored rule. |

This record is a design contract, not a programming blueprint. Engineering can implement a shared state system, while level design and art create appropriate variations. Audio and animation help establish the feedback. UX can contribute when an on-screen cue is the best way to provide information. No single department owns all of clarity.

### Establish the pattern in the world

Prototype the core behavior in greybox. Introduce it in a context where the player has room to learn. Let them act on it, observe the result and form an expectation. Later, reuse the relationship in a new context. Don't teach the player that every blue light means a door can open, then use identical lights to mark decorations with no gameplay function.

The point is consistency of meaning rather than consistency of appearance. A rusty elevator in a mine and an elaborate gate in a palace don't need identical lights and materials to communicate a lack of power. They do need a recognizable relationship between the fictional problem, available action and system response. Sometimes world-specific variations teach the player more effectively than a universal marker.

### Validate transfer, not just single-feature success

Test both the first interaction and a later encounter using the same pattern. Observe whether players apply what they learned without additional instructions. Compare new players with people familiar with the mechanic. Ask them to explain a failed attempt, predict the next state and recognize an intentional exception.

If players can operate the tutorial door but can't recognize why the elevator won't move, the teaching may have worked for a single asset without establishing the concept. The next iteration might change the shared pattern rather than adding a prompt to every elevator.

Test the same pattern in three contexts. Put an unpowered gate in a safe room, an equivalent gate under threat and a gate that lacks power for a different reason. The first teaches the visual language. The second tells you whether players can still read it under pressure. The third tests whether they understand the rule rather than recognizing one prop.

A player who learns the first gate but fails at the third may have memorized an object's appearance instead of learning the shared state. Check whether the current pattern communicates the gate's condition and the action that might change it. If the reason for failure differs, preserve the common unavailable state but let players inspect the specific cause.

> [!tip] Verify exceptions too
> An exception can teach a new rule, but it shouldn't look like an accidental failure of the old one. Document why it differs, where that difference is communicated and how players can recover if their first prediction is wrong.

### Share and maintain the pattern

A useful pattern record contains the purpose, states, possible actions, information requirements, presentation alternatives, exceptions, supporting examples and acceptance tests. It also identifies which systems and assets implement it.

Keep the record where designers and other disciplines can find it during ordinary production. Reusable actors, components, animation events or data-driven definitions can support consistency. They should also permit the variation that makes the game interesting. Work with engineering to choose the appropriate implementation rather than prescribing technical architecture from a design model.

When a new mechanic needs to break a convention, ask why. If the exception supports the experience, establish how the player can discover or infer it. If many exceptions share the same purpose, the original pattern might need a revision.

A clarity review isn't just a pass on the final art. It belongs in feature design, blockout, first playable implementation, content production and playtesting. [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check Workbook]] can help track recurring failures and [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook\|Concept Stress-Test Workbook]] can help define the assumptions to test before committing to a feature.

## Pre-Production and Vertical Slice Clarity Review

Use these questions before building large amounts of content. Repeat the review when the game introduces a new class of interaction or increases encounter complexity.

- [ ] **Shared metrics and semantic roles.** Have we established the movement, camera, timing, geometry and feedback conventions needed to build the current slice? Are each baseline's purpose, dependencies and intentionally permitted variants documented?
- [ ] **Intentional information access and denial.** When players fail, can we separate intended challenge, missing knowledge, unclear communication, execution difficulty and incorrect system behavior? Is the information we withhold serving a specific design goal?
- [ ] **Reusable patterns and components.** Can designers create representative content through familiar building blocks? Do the components handle their relevant states, variations and edge cases, without requiring every level to invent a new interaction grammar?
- [ ] **Peak density.** At the busiest representative moments, do information priorities, readable targets, opportunities to respond, accessible cues and intended pacing still hold up?

Record evidence from real play, not just whether a checklist item sounds reasonable. Use the answers to decide which patterns to standardize and which still need exploration. [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check Workbook]] can help revisit the same questions during production.

## Systemic Audit Workflows and Grey-Box Diagnostics

Use the audit below when a pattern or interaction breaks down. Where possible, test other instances of the same pattern before assuming the issue is local.

Greyboxing means prototyping the geometry and functional behavior before investing in final assets. Temporary models, effects and sounds can be used to test how information travels through a feature. Don't assume a prototype without appropriate cues can establish the quality of a finished experience.

### 8.1 The Grey-Box Diagnostic Audit Workflow

#### Step 1: Perceived Resolution Audit (Mental Model Inspection)

Record a player attempting an action. Ask what they expected before giving them the correct answer. For example, "When did you think the attack was going to land?" tells you more than "Was that fair?"

Write the question so it does not reveal the intended answer. Instead of asking whether the red border meant the ability was unavailable, ask what the player believed would happen if they pressed the button. Record their wording and the preceding state. Compare players who succeeded with players who failed. A correct result can come from guessing and a failed attempt can follow an accurate prediction.

#### Step 2: Signal Transmission Audit (Sensory Output Verification)

Inspect whether the relevant cue existed, when it became visible or audible, and what competed with it. Compare the player's viewpoint and settings with the content authoring view.

For a test involving a door request, record the prompt, accepted input, latch motion, sound and actual change of state in one pass. Identify signals that are absent, late, competing or ambiguous. Store a clip or event capture alongside the issue. That gives the discipline responsible for the presentation a concrete case to reproduce rather than a subjective request for more clarity.

#### Step 3: Frame and Geometry Audit (Physical and Temporal Precision)

Record input time, accepted action time, active hit events and relevant collision. Inspect the relationship between the simulation and what was displayed. Frame counts depend on framerate and update behavior. Use elapsed time and frame information appropriate to the implementation.

Use a consistent capture clock when comparing input, gameplay and presentation events. If events are recorded on different clocks, document synchronization uncertainty. For a collision issue, capture the relevant shapes and their transforms, not just the animation pose. Repeat with representative frame rates or latency where applicable. A timing difference measured in one captured run is not automatically the same as the player's available reaction time.

#### Step 4: Rule Engine Verification (Backend Behavior)

Check the expected rule against what actually happened. An inconsistent outcome can come from state logic, chance, latency or a bug. Work with engineering where necessary. Latency and network synchronization are not solved only by tuning the telegraph.

Create a minimal fixture with the initial state, action, expected state and observed state. Include one nearby boundary case: for example, a dodge with exactly enough stamina and one with a point less. The gameplay rule should produce the expected result regardless of the chosen effects or HUD. Once that is established, use the same cases to verify that the player can recognize the two outcomes.

### 8.2 Grey-Box Readability Diagnostic Matrix

| Playtest failure | Possible cause | Evidence or test |
|---|---|---|
| Player chooses wrong route | Landmark concealed or misleading | Observe camera direction and route choices. |
| Player takes unexpected damage | Cue, hit volume or timing mismatch | Compare video with logged events. |
| Player can't interact with surface | Rule or inferred affordance differs | Ask what the player believed was possible. |
| Player misses important status | Signal masked or absent | Test alternate signals without changing the rule. |

Suppose the team wants players to dodge a boss slam. Build two versions of the same encounter with identical hit timing and movement rules. In one, keep the existing animation. In the other, add a more identifiable preparatory pose. Record when participants notice the cue, which action they choose, when their input arrives and whether they succeed. If recognition improves but success doesn't, investigate the response window separately.

### 8.3 Designer Grey-Box Evaluation Checklist

#### 1. Spatial and Visual Readability (Level and Lighting)

- [ ] Can the intended audience identify the relevant route and objective within a useful time for this encounter?
- [ ] Can relevant actors be identified in representative lighting, viewpoints and effect density?
- [ ] Do hazard cues communicate their expected extent and timing consistently enough for the task?

#### 2. Combat and Animation Telegraphing (Frame Data)

- [ ] Are attack cues and lead times appropriate to the intended response, audience and technical conditions?
- [ ] Do hit volumes and active windows produce outcomes consistent with the communicated threat?
- [ ] Are relevant audio cues distinguishable in the mix, with alternate ways to receive information when needed?

#### 3. Affordance and Physics Boundaries (World Logic)

- [ ] Do repeated object conventions support reliable expectations, with meaningful exceptions communicated?
- [ ] Are traversal boundaries readable in the intended player viewpoint?
- [ ] Does the game distinguish accepted, buffered and rejected action requests where the player needs that knowledge?

#### 4. Audiovisual and Tactile Feedback (Feel and State Changes)

- [ ] Do important actions and impacts receive appropriate confirmation without excessive effects?
- [ ] Can relevant cues remain distinguishable when competing sounds or effects occur?
- [ ] Are state changes communicated in a way the intended audience can perceive and interpret?

## Multi-Framework and Model Integrations

The following bridges are comparisons developed for Crafting Play, not statements that each framework formally contains the Clarity Model.

### 9.1 Clarity and the A.G.E. Framework (Actions, Gameplay, Experience)

[[Game Design/Frameworks & Models/AGE Framework/AGE framework\|AGE framework]] separates player actions, resulting gameplay and emotional experience, with rules and goals linking them. Clarity helps inspect whether the action registered, whether the rule and goal were understood, and whether the player could interpret the resulting experience.

### 9.2 Clarity and the 6-11 Framework (Instincts and Emotions)

The [[Game Design/Frameworks & Models/6-11 Framework/6-11 Framework\|6-11 Framework]] uses Fear, Anger, Joy/Happiness, Pride, Sadness and Excitement, along with eleven instinct categories. Survival, Exploration/Curiosity and Color Appreciation can be relevant when designing communication around a threat, discovery or visual attraction.

A clear cue may support anticipation, but it doesn't guarantee fear or joy. A threat that one player finds exciting may feel stressful to another. Observe the response.

### 9.3 Clarity and the Elemental Tetrad (Interdependent Pillars)

[[Game Design/Frameworks & Models/Elemental Tetrad Model/Elemental Tetrad Model\|Elemental Tetrad Model]] considers mechanics, story, aesthetics and technology together. Mechanics establish behavior, story gives it context, presentation communicates it, and technology determines which methods are possible. The four Clarity pillars can affect all of those aspects.

### 9.4 Clarity and the MDA / RMDA Framework Bridge

[[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|MDA Framework]] and [[Game Design/Frameworks & Models/RMDA Framework/RMDA Framework\|RMDA Framework]] connect design decisions, runtime behavior and experience. Clarity can help explain why a mechanically possible behavior doesn't appear in a playtest. Perhaps the player doesn't know the action exists or misunderstands its result. That is a different issue from the mechanic having little tactical value.

### 9.5 Clarity and PENS Need Satisfaction Mapping

[[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS Model]] examines autonomy, competence and relatedness. Readable options may support autonomy, actionable feedback may support competence, and understandable teammate needs may support relatedness. These are hypotheses about the player's experience, not direct guarantees of need satisfaction.

### 9.6 Clarity and the Octalysis Framework (Behavioral Motivation)

[[Game Design/Frameworks & Models/Octalysis Framework/Octalysis Framework\|Octalysis Framework]] describes motivational Core Drives. Transparent progress can help players understand Development and Accomplishment (CD2). Understandable uncertainty can support Unpredictability and Curiosity (CD7). Communicating potential losses can help someone make informed decisions about Loss and Avoidance (CD8).

Transparency alone doesn't make a system ethical. A clear but coercive consequence can still be a poor design decision. Consider informed choice and the effect on the player independently.

### 9.7 Synthesis Matrix: Cross-Framework Mapping Across Clarity Pillars

| Pillar | AGE | 6-11 | Tetrad |
| --- | --- | --- | --- |
| Visual and spatial | Activity and goal | Exploration/Curiosity | Presentation and technology |
| Mechanical and systemic | Rules and gameplay | Survival, Competition | Mechanics |
| Affordance and intent | Available action and rules | Exploration/Curiosity | Mechanics, story and technology |
| Audiovisual and tactile | Action and experience | Multiple possible emotions | Presentation and technology |

| Pillar | MDA / RMDA | PENS | Octalysis |
| --- | --- | --- | --- |
| Visual and spatial | Mechanics, dynamics and experience | Autonomy | Curiosity (CD7) |
| Mechanical and systemic | Mechanics and dynamics | Competence | Accomplishment (CD2) |
| Affordance and intent | Mechanics | Autonomy | Empowerment of Creativity and Feedback (CD3) |
| Audiovisual and tactile | Dynamics and experience | Competence | Accomplishment (CD2) |

## Floodline Rescue: turn a local fix into a shared pattern

In the [[Game Design/Frameworks & Models/Frameworks and Models#Floodline Rescue\|shared rescue prototype]], players choose between a 12-second lift that spends a battery and an 18-second footbridge that preserves it. Both can be crossed with 24 seconds remaining. One tester believes the bridge is blocked.

You could tell the level designer to add a sign at that bridge. But another designer may build a flooded passage next week. What language will they use to communicate its state?

Define a traversable-route pattern for the game.

| State | Meaning | Example signal |
|---|---|---|
| Available | The player and survivor can pass | Visible continuous walkway and usable entry |
| Conditional | A known requirement must be met | Lift socket, power indicator and accessible requirement cue |
| Blocked | No traversal is currently possible | Physical obstruction and a distinct blocked-state signal |

The cues are examples, not mandatory visual tokens for every game. Make the meaning consistent, and give players a way to recognize the difference without relying on color or text alone.

Create a reusable route-state component or shared authoring contract with the team. It should expose the authoritative state and allow environment art, audio and interface to react to it. If a designer marks a passage Available but collision prevents passage, flag the discrepancy in the level review or an automated validation check where feasible.

Test the pattern in a second location without teaching it again. See whether players can infer its meaning and whether a different designer can author it correctly. A successful local fix is not enough to establish a reusable pattern.

[[Game Design/Frameworks & Models/SSM Framework/SSM Framework\|SSM]] helps identify the mismatch between the actual rule and the player's belief. Clarity goes further by asking how that meaning remains reliable across content and across production. See [[Game Design/Technical Game Design/Reusable Gameplay Components and Patterns\|reusable gameplay patterns]] and [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Practice Exercise\|the design tooling practice exercise]].

## Worked diagnosis: the door that refuses to open

A player reaches an exit in a fictional stealth level. The prompt says Open, the character reaches for the handle, and the door stays shut. Several testers interpret the outcome as a broken input.

| Evidence captured | Expected | Observed |
|---|---|---|
| Input | Request received | Received |
| Eligibility | Power required | Rejected: no power |
| State | Remains locked | Remains locked |
| Prompt | Explain unavailable state | Still says Open |
| Feedback | Distinguish rejection | Generic handle movement |

The mechanic is working according to its current rule. The prompt describes an action the player cannot perform, and the feedback makes rejection look like a failed input. Increasing interaction speed or removing the power requirement would address a different problem.

> [!tip] Test both states
> Restore power while the player is standing near the door. Check whether the prompt updates without requiring the player to leave and reenter the interaction range. Then remove power again and verify the reverse transition. A correct initial prompt is not enough if it becomes stale.

Use a second door with the same power rule. A shared solution should make the state readable there without individually editing the prompt or duplicating the interaction logic. Have another designer author the test door using the existing shared component. Record whether they needed an exception and why.

Success is not simply that more players open the door. Look for an accurate explanation of why it was unavailable, an appropriate attempt to restore power and recognition of the changed state afterward. If players understand the rule but cannot find the power source, investigate navigation as a separate issue.

## Apply this lens to a production problem

Translate a shared information contract into observable feedback and test whether its meaning transfers between features. Try [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication#Show the evidence behind a rejected action\|Show the evidence behind a rejected action]] for a practical example. Test the result rather than assuming the model predicts it.

## Apply the information contract to feel

A readable action can still feel wrong if confirmation follows much later than the state change, or the animation implies a permission the rules haven't granted. [[Game Design/Core Mechanics and Systems Design/Game Feel and Responsiveness\|Game Feel and Responsiveness]] separates the input path, gameplay result and sensory feedback. [[Game Design/Camera Movement and Traversal Design/Animation and Gameplay Integration\|Animation and Gameplay Integration]] addresses the corresponding production contract. The same information must remain meaningful with secondary cues reduced or disabled, rather than making a particular visual effect responsible for the entire signal.

## Diagnose a broken information contract across two features

A door and a crafting station both use a pulsing outline to indicate availability. The door pulses when it can be opened; the crafting station pulses whenever it is selected, including when materials are missing. Both features may be readable in isolation, but the shared signal communicates conflicting meanings.

| Information | Door | Crafting station |
|---|---|---|
| Selected | Not represented | Pulsing outline |
| Available | Pulsing outline | Separate text |
| Blocked | No outline | Pulsing outline and missing materials |

Start by deciding which meaning the outline should carry across the game. Separate selection from eligibility, then assign a consistent channel to each. Test the two features in alternating order, without explaining the new convention between them.

The four pillars help locate the failure, but the review should end with a concrete signal contract, an owner and an observable test. See [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication|feedback and state communication]] and [[Game Design/Design Tooling and Data-Driven Design/Gameplay Debug Visualization|debug visualization]] to distinguish the communicated result from the actual gameplay state.

## Further Reading

- Clarity Design System team (originally VMware). [*Clarity Design System*](https://clarity.design/documentation/) documentation, including *Getting Started*, *Tokens*, *Density*, *Alert*, *Button*, *Charts Accessibility* and *Tree View*, plus *Clarity Guidance (Clarity Improvement Proposals)* and its *Roadmap*. The inspiration for shared design values, reusable interaction patterns, density, information priority, inclusive communication and shared design guidance. Crafting Play extends those ideas to games.
- Sweller, John, Jeroen J. G. van Merriënboer and Fred Paas (2019). [*Cognitive Architecture and Instructional Design: 20 Years Later*](https://link.springer.com/article/10.1007/s10648-019-09465-5). Educational Psychology Review, 31, 261-292.
- Norman, Don (2013). [*The Design of Everyday Things*](https://www.hachettebookgroup.com/titles/donald-a-norman/the-design-of-everyday-things/9780465050659/?lens=basic-books), revised and expanded edition (publisher and purchase information). See affordances, signifiers, feedback and conceptual models.
- Grip, Thomas (2017). [*The SSM Framework of Game Design*](https://frictionalgames.com/2017-05-the-ssm-framework-of-game-design/). Frictional Games developer blog.
- Dillon, Roberto (2014). *Towards the Definition of a Framework and Grammar for Game Analysis and Design*. International Journal of Computer and Information Technology, 3(2), pp. 188-193. See the [author's institutional profile](https://portfolio.jcu.edu.au/researchers/roberto.dillon); this is not a direct publication record.

Shared components need clear ownership and a way to handle exceptions. [[Game Design/Game Design Production and Collaboration/Feature Ownership and Decision Making\|Feature ownership]] and [[Game Design/Game Design Production and Collaboration/Cross-Disciplinary Collaboration\|cross-disciplinary collaboration]] explore those responsibilities in production.

[[Game Design/AI and NPC Behavior Design/AI Affordances and Smart Objects\|AI affordances]] and [[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|environmental persistence]] illustrate shared interaction contracts that can keep players and NPCs consistent across the world.

[[Game Design/Technical Game Design/Reusable Gameplay Components and Patterns\|Reusable gameplay components]] and [[Game Design/Design Tooling and Data-Driven Design/Data-Driven Gameplay Definitions\|authored data]] are ways to implement a shared design vocabulary. [[Game Design/Design Tooling and Data-Driven Design/Designer-Facing Tool UX\|Designer-facing tool UX]] extends the Clarity lens to production workflows.
