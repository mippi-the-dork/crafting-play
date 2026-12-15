---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/frameworks-and-models/","dg-note-properties":{}}
---

> **Status: Early Development.** This page helps you choose a framework or model for a design question. The individual pages explain the original ideas, their limits and practical applications.

If you're new to game design, the [[Game Design/Welcome\|Welcome page]] has a short study route. Use the table below when you already have a design question.

A framework is a structured way to look at a problem. A model is a representation of how some part of the game or experience works. The distinction isn't always sharp, and different authors use the terms differently. For a hands-on introduction to the rules themselves, work through [[Game Design/Core Mechanics and Systems Design/Core Mechanics and Systems Design\|Core Mechanics and Systems Design]] before choosing a model.

Suppose players keep dying while managing their inventory during combat. [[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|MDA]] can help you trace the behavior back to the rules. [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] helps examine whether players understand the current threat and their available actions. [[Game Design/Genre Dissection/The Hybridization Collision Matrix\|The Hybridization Collision Matrix]] helps investigate whether the inventory and combat systems compete for attention at the wrong time. The models aren't competing answers. They ask different questions about the same problem.

[[Game Design/Learning Game Design/Reading Game Design Research\|Reading Game Design Research]] explains the difference between a proposed model, a research finding and an original Crafting Play exercise.

## Identify what kind of claim the model makes

A published framework, an original design lens, an adaptation of another discipline's practices and a measurement instrument are different things. They can inform the same decision without carrying the same kind of evidence.

| Source | What the handbook provides | What to verify separately |
|---|---|---|
| [[Game Design/Frameworks & Models/DORK Model/DORK Model|DORK]] | Mippi's original four design lenses | Whether a proposed decision serves the intended experience |
| [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model|Clarity]] | Crafting Play's adaptation of design-system thinking to games | Whether players interpret a signal and transfer that understanding |
| [[Game Design/Frameworks & Models/Emotioneering Model/Emotioneering Model|Emotioneering]] | An applied guide informed by Freeman's work | Whether the situation supports the intended emotional opportunity |

In each case, the original definition, the handbook's interpretation and the results of testing your own game should remain distinguishable. A useful framework does not have to be a validated measurement instrument. Conversely, a checklist derived from published research does not inherit the validation of a research instrument.

The comparative Floodline Rescue example below is an original exercise shared across these pages. Use its fixed rules to compare the questions the models ask, not to rank the models.

## Choose a lens by the decision you need to make

You rarely need to run every framework over the same feature. Start with the uncertainty that blocks your next design decision. These are Crafting Play navigation prompts, not a claim that any model exclusively owns a particular problem.

| Current uncertainty | Useful starting lens |
|---|---|
| Can the player succeed without demonstrating the intended understanding? | [[Game Design/Frameworks & Models/GEB Model/GEB Model\|GEB Model]] |
| What might motivate the same observable action for different players? | [[Game Design/Frameworks & Models/6-11 Framework/6-11 Framework\|6-11 Framework]] |
| Does the player experience a meaningful choice, growing competence or connection? | [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS Model]] |
| Do the available verbs combine into the intended activity? | [[Game Design/Frameworks & Models/AGE Framework/AGE framework\|AGE framework]] |
| Which authored contribution is causing a problem in the unfolding experience? | [[Game Design/Frameworks & Models/DDE Model/DDE Model\|DDE Model]] |
| What makes an activity worth returning to, and what unwanted pressure does it create? | [[Game Design/Frameworks & Models/Octalysis Framework/Octalysis Framework\|Octalysis Framework]] |
| Does the player's understanding match the rule that actually governs the situation? | [[Game Design/Frameworks & Models/SSM Framework/SSM Framework\|SSM Framework]] |
| Are the game's rules, story, sensory presentation and technology supporting the same experience? | [[Game Design/Frameworks & Models/Elemental Tetrad Model/Elemental Tetrad Model\|Elemental Tetrad Model]] |
| Can the team trace a feature's defined mechanics to its intended dynamics and aesthetics? | [[Game Design/Frameworks & Models/RMDA Framework/RMDA Framework\|RMDA Framework]] |
| Which enjoyment-related criterion deserves investigation in this build? | [[Game Design/Frameworks & Models/GameFlow Model/GameFlow Model\|GameFlow Model]] |

If the issue is a conflicting shared signal, use [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model|Clarity]]. If the issue concerns a rule producing unintended behavior, use [[Game Design/Frameworks & Models/MDA Framework/MDA Framework|MDA]]. For a critique of a game you do not own, start with [[Game Design/Learning Game Design/Game Design Critique|Game Design Critique]] to distinguish observed behavior from inferred intent.

Choose one question, gather the relevant evidence and record the next decision. Add a second lens when the first leaves a meaningful uncertainty, not to complete a checklist of frameworks.


## Understanding the Foundations:

Start with intent. Who does the game serve, what do they get to do, and what should the experience be like? If the goal is education, define what a learner should be able to do afterward, not just how many levels they finish. [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|Player Fantasy Motivation]] helps identify the intended experience. [[Game Design/Frameworks & Models/AGE Framework/AGE framework\|AGE]] gives you a way to trace verbs, rules and goals to that experience.

Separate the rule from the way it behaves. A stamina cost is a design decision. Players saving stamina for a dodge is a possible result of that decision. Their experience of tension is something to investigate, not something the designer can guarantee.

### The basic vocabulary used throughout Crafting Play

Imagine a locked gate that opens when a player restores power. Keep the input, rule, result and experience separate.

| Term | Working meaning | Gate example |
|---|---|---|
| Input | A signal from a device or other control method. | A button press at the control panel. |
| Player action or verb | An activity the player can perform. | Interact, restore power, open a gate. |
| Rule | A condition or relationship that determines what may happen. | The gate can only open if it has power and is unlocked. |
| Mechanic | The designed rules or processes that enable an interaction. | Power restoration and the gate's state transitions. |
| Game state | Information describing the current situation. | Power on, gate locked, player nearby. |
| Feedback | Information about the state or result of an action. | A lever moves, lights change and the gate rattles. |
| Dynamics | Behavior or patterns that arise as rules interact during play. | Players restore power, backtrack and choose which route to open first. |
| Core loop | A recurring pattern of player activities and system responses. | Explore, identify an obstacle, solve it, reach a new area, explore again. |
| Affordance and signifier | A possible action, and a cue that suggests that action. | The lever can be pulled. Its shape and position suggest where to interact. |
| Mental model | What the player believes about how the game works. | The player expects powered machinery to operate. |
| Agency | The capacity to act with meaningful effects. | The player chooses which route to open based on what lies beyond it. |
| Game feel | The experienced quality of controlling and interacting with the game. | The input response, timing, animation, sound and resistance of the lever. |

These are working terms for Crafting Play, not definitions shared word for word by every researcher. Carlo Fabricatore's *Gameplay and Game Mechanics Design: A Key to Quality in Videogames* (OECD Expert Meeting on Videogames and Education, 2007) considers mechanics from the perspective of the activities players carry out with them. His [*Underneath and Beyond Mechanics: An Activity-Theoretical Perspective on Meaning-Making in Gameplay*](https://pure.hud.ac.uk/en/publications/underneath-and-beyond-mechanics-an-activity-theoretical-perspecti/) (2018, public university publication record) also considers why the activity matters to the person playing. The same gate can be a navigation obstacle, a tactical advantage or a meaningful story event.

For a more detailed breakdown of player actions, look at the [[Game Design/Frameworks & Models/AGE Framework/AGE framework\|AGE framework]]. To examine what players learn from states and signals, see the [[Game Design/Frameworks & Models/SSM Framework/SSM Framework\|SSM Framework]]. The [[Game Design/Genre Dissection/Genre Glossary\|Genre Glossary]] covers genre-specific vocabulary rather than general design terms.

## Iterative Design Process:

Prototypes answer questions. A rough room can test whether players understand a jump. A paper model can test an economy. Neither requires a finished game.

Use [[Game Design/Frameworks & Models/DORK Model/Aligning Player Expectations Through Iterative Prototyping\|Iterative Prototyping]] to define what you're testing, and [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|Defining Success Metrics]] to decide what observations would support or challenge your hypothesis. The [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook\|Concept Stress-Test Workbook]] connects that work to pre-production scope.

## Player-Centric Approach:

Player empathy means understanding someone else's goals and constraints before assuming your own preferences are shared. It doesn't mean accepting every feature request. [[Game Design/Frameworks & Models/DORK Model/Player-Centric Decision Making\|Player-Centric Decision Making]] explains how to work through that distinction.

Accessibility belongs in the design process. If important information is provided only through color, a player who can't distinguish those colors may never get to engage with the intended challenge. Test equivalent signals and appropriate input options. The [[Game Design/Frameworks & Models/DORK Model/Creating and Maintaining Consistent Visual Language\|Visual Language]] guide and Clarity Model offer places to start.

## Integration of Story and Gameplay:

Mechanics, story, presentation and technology influence one another. If the story says the character is running out of food but the rules give them an unlimited supply, ask which behavior supports the intended experience. [[Game Design/Frameworks & Models/Elemental Tetrad Model/Elemental Tetrad Model\|The Elemental Tetrad]] helps frame that discussion.

The [[Game Design/Frameworks & Models/Emotioneering Model/Emotioneering Model\|Emotioneering]] guide and [[Game Design/Frameworks & Models/DORK Model/Narrative Branching\|Narrative Branching]] cover ways to connect characters, situations and player decisions. Not every game needs a branching story, and more branches aren't automatically more agency.

## Continuous Improvement:

Record the version you tested, the question you asked and what you observed. Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check Workbook]] when players encounter problems in a playable build. Update the decision and its evidence when a new test changes your understanding.

New technology matters when it solves a real design or production problem. Don't choose a framework just because it makes a planned feature sound justified.

## Ethical Considerations:

Consider the effect of mechanics and rewards on different players, including accessibility, autonomy, spending pressure and social behavior. A longer session isn't automatically a better experience. [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS]] and [[Game Design/Frameworks & Models/Octalysis Framework/Octalysis Framework\|Octalysis]] examine motivation from distinct perspectives. Neither should be used to justify manipulating players or to diagnose an individual.

Work with the people affected by a design and the specialists who can evaluate its risks. [[Game Design/Analysis/Cheating & How Game Design Can Help Prevent It\|Cheating and Fair Play]] shows how a design problem may require security, moderation, QA and engineering support as well.

## Community Engagement:

Include players, developers and other stakeholders when their knowledge can answer a question. For an educational game, ask educators and learners what success looks like. For multiplayer, compare direct observations with community feedback. Player reports are a valuable source of questions, not proof of cause or representative opinion.

A community of expert players might ask you to remove a defensive mechanic because it limits advanced techniques. New players may rely on that same mechanic to survive their first encounter. Both groups are describing real problems, but removing the mechanic could transfer the cost from one group to another.

Review the request against the intended audience, the actual use of the mechanic and the alternatives available to each group. Try a change that preserves early protection while allowing advanced players to make a more demanding choice. Observe both groups before deciding. [[Game Design/Live Game Design and Operations/Community Feedback and Patch Communication\|Community Feedback and Patch Communication]] covers how to turn reports into design questions rather than treating the most visible response as a vote.

## Future-Forward Thinking:

Virtual reality, AI and other technologies can support new interactions or learning opportunities when they serve a design goal. Prototype their role and evaluate limitations before investing in them. For a serious game, the [[Game Design/Frameworks & Models/GEB Model/GEB Model\|GEB Model]] can help evaluate the game and its educational content. Assess whether players actually learn or transfer the intended skill separately.

Imagine a designer proposing procedural dialogue for an investigation game. The useful question isn't whether the technology can generate thousands of lines. It's whether the player can trust the clues, distinguish fact from speculation and reach a valid deduction. Specify the facts that must remain stable, test contradictory outputs and define what happens when generation fails. An authored line may be the right solution for a critical clue.

Use [[Game Design/Procedural Content Design/Procedural Content Design Fundamentals\|Procedural Content Design Fundamentals]] to decide what to generate and [[Game Design/Puzzle Design/Puzzle Clue Design and Information\|Puzzle Clue Design and Information]] to review the evidence the player needs.

## Choose the model that fits the question

The model list below is not a ranking. Follow the one that answers the problem you have.

| Framework or model | Useful design question | Origin |
|---|---|---|
| [[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|MDA Framework]] | What do the rules produce in play, and how does that experience feel? | Robin Hunicke, Marc LeBlanc and Robert Zubek |
| [[Game Design/Frameworks & Models/AGE Framework/AGE framework\|AGE framework]] | What can the player do, what activities do rules and goals form, and what experience might result? | Roberto Dillon |
| [[Game Design/Frameworks & Models/Elemental Tetrad Model/Elemental Tetrad Model\|Elemental Tetrad Model]] | Do mechanics, story, aesthetics and technology support each other? | Jesse Schell |
| [[Game Design/Frameworks & Models/DDE Model/DDE Model\|DDE Model]] | How does the designed artifact behave during play, and what experience unfolds over time? | Wolfgang Walk, Daniel Görlich and Mark Barrett |
| [[Game Design/Frameworks & Models/RMDA Framework/RMDA Framework\|RMDA Framework]] | How can a team categorize mechanics and anticipated dynamics for design work? | Rogério Junior and Frutuoso Silva |
| [[Game Design/Frameworks & Models/SSM Framework/SSM Framework\|SSM Framework]] | What is actually simulated, what is presented, and what does the player think is happening? | Thomas Grip |
| [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK Model]] | Are our decisions deliberate, integrated, reliable and timed to support meaningful moments? | Mippi, original Crafting Play model |
| [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] | Can players learn a consistent game language, and can the team reuse the patterns that support it? | Crafting Play adaptation of the Clarity Design System |
| [[Game Design/Frameworks & Models/6-11 Framework/6-11 Framework\|6-11 Framework]] | What emotional and motivational responses might the mechanics support? | Roberto Dillon |
| [[Game Design/Frameworks & Models/Emotioneering Model/Emotioneering Model\|Emotioneering Model]] | How can characters, relationships and situations support emotional depth and role identification? | David E. Freeman, with Crafting Play applications |
| [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS Model]] | Does playing support feelings of competence, autonomy and relatedness? | Ryan, Rigby and Przybylski, game research grounded in Self-Determination Theory |
| [[Game Design/Frameworks & Models/Octalysis Framework/Octalysis Framework\|Octalysis Framework]] | What proposed motivational drives and incentives shape behavior? | Yu-kai Chou |
| [[Game Design/Frameworks & Models/GEB Model/GEB Model\|GEB Model]] | How can we assess gameplay, educational content and the balance between them? | Kim Martinez, María Isabel Menéndez-Menéndez and Andres Bustillo |

Some of these tools describe player experience, some organize game elements, and some help evaluate a product or process. Their terms don't always mean the same thing. In MDA, aesthetics refers to qualities of experienced play. In the Elemental Tetrad, aesthetics refers to sensory presentation. Both definitions are useful within their own model.

For a first design exercise, choose one model, write a hypothesis, and test it. If the question changes, choose another model rather than forcing the first one to explain everything.

Use the [[Game Design/Learning Game Design/Beginner Study Path\|beginner study path]] to apply a small number of these lenses to a first prototype, rather than reading every model before making anything.

### Choose an artifact as well as a model

A framework is useful when it changes what you investigate or what you build next. If the team selects a model but walks away with the same feature list and no testable question, reconsider the purpose of the exercise.

| Problem | Useful output |
|---|---|
| Players misunderstand a mechanic | A prediction test (SSM) or shared communication pattern (Clarity). |
| A rule produces an unwanted strategy | A mechanic-to-dynamics trace (MDA or RMDA). |
| The intended experience doesn't match the artifact | A play sequence review (DDE) or cross-element review (Elemental Tetrad). |
| The feature feels disconnected from the game | A purpose, integration, reliability and timing record (DORK). |
| A situation doesn't matter to the player | An emotional objective or relationship beat (Emotioneering), or an assessment of psychological needs (PENS). |
| Players finish a learning activity without learning | A separate assessment of gameplay and educational content (GEB), followed by a learning test. |

For Floodline Rescue, begin with the observation that the player thought the bridge was blocked. The first deliverable might be a sketch of what an available bridge looks like. It doesn't need to be a thirty-page framework report. If the sketch works in the rescue and fails at the next bridge, the problem has become a shared design pattern rather than a single encounter fix.

Keep the original author's scope distinct from your application. [[Game Design/Learning Game Design/Reading Game Design Research#Choose a reference that the reader can actually use\|Reading Game Design Research]] explains how to trace an idea back to a legitimate source.

## An extra lens for evaluating a playable build

If you already have a playable sequence and need to investigate the conditions that support enjoyment, try the [[Game Design/Frameworks & Models/GameFlow Model/GameFlow Model\|GameFlow Model]]. It examines eight areas including challenge, control, goals and feedback. Use the Floodline Rescue review on that page alongside the thirteen-model comparison below. It isn't a requirement to evaluate all fourteen models every time you change a mechanic.

## One design problem, thirteen ways to examine it

### Floodline Rescue

Use this small fictional prototype to compare the frameworks without changing the game each time. You're evacuating an injured survivor from a flooding station. There are two ways out, and the player has one battery.

| Route | Travel time | Cost |
|---|---:|---|
| Powered lift | 12 seconds | One battery |
| Footbridge | 18 seconds | None |

The player has 24 seconds when they reach the junction. These times include the survivor's travel. The battery can be used in the next encounter if saved. Neither route contains another random hazard. Start with paper, tokens and a timer, or greybox the two routes if you need to test movement and communication.

```mermaid
flowchart TD
    A["Junction: 24s left"] --> L["Lift: 12s<br/>Spend battery"]
    A --> B["Bridge: 18s<br/>Keep battery"]
    L --> S["Survivor<br/>reaches safety"]
    B --> S
```

The intended experience is tension from deciding what to spend now and relief when the survivor reaches safety. A playtester takes the lift immediately, then says they thought the bridge was blocked. That's an observation from an invented test, not evidence that the lift is overpowered.

| Model | First question to investigate |
|---|---|
| [[Game Design/Frameworks & Models/MDA Framework/MDA Framework#Floodline Rescue: separate the rule from its effect\|MDA]] | Does the cost and timer create a trade-off people actually consider? |
| [[Game Design/Frameworks & Models/AGE Framework/AGE framework#Floodline Rescue: build from actions to an activity\|AGE]] | Can the player perform the actions needed for each route? |
| [[Game Design/Frameworks & Models/RMDA Framework/RMDA Framework#Floodline Rescue: make the design vocabulary useful to the team\|RMDA]] | Which authored mechanics and combined behaviors produce route choice? |
| [[Game Design/Frameworks & Models/DDE Model/DDE Model#Floodline Rescue: review the experience as it unfolds\|DDE]] | Does the player's sensory and decision-making experience unfold as planned? |
| [[Game Design/Frameworks & Models/Elemental Tetrad Model/Elemental Tetrad Model#Floodline Rescue: align all four elements before tuning\|Elemental Tetrad]] | Do the world, rules, presentation and technology support the same rescue? |
| [[Game Design/Frameworks & Models/SSM Framework/SSM Framework#Floodline Rescue: test the player's prediction\|SSM]] | Why does the player believe the bridge is blocked? |
| [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model#Floodline Rescue: turn a local fix into a shared pattern\|Clarity]] | How do we communicate route availability consistently across the game? |
| [[Game Design/Frameworks & Models/DORK Model/DORK Model#Floodline Rescue: make a decision worth keeping\|DORK]] | Does the choice serve the design, fit the other systems, stay reliable and occur at the right moment? |
| [[Game Design/Frameworks & Models/6-11 Framework/6-11 Framework#Floodline Rescue: similar behavior, different reasons\|6-11]] | Do care and survival provide reasons for the player to act? |
| [[Game Design/Frameworks & Models/Emotioneering Model/Emotioneering Model#Floodline Rescue: give the player a reason to care\|Emotioneering]] | Does this survivor matter to the player beyond the timer? |
| [[Game Design/Frameworks & Models/PENS Model/PENS Model#Floodline Rescue: separate taking the action from owning the outcome\|PENS]] | Does the rescue support autonomy, competence or relatedness? |
| [[Game Design/Frameworks & Models/Octalysis Framework/Octalysis Framework#Floodline Rescue: audit the incentive before adding another one\|Octalysis]] | What drives participation, and what pressure does the reward create? |
| [[Game Design/Frameworks & Models/GEB Model/GEB Model#Floodline Rescue: can players win without learning?\|GEB]] | If this were a learning game, could the player succeed without learning the intended skill? |

The individual pages contain their own Floodline Rescue analysis. The example is a Crafting Play teaching scenario, not a case study published by any of the framework authors.

### Choose the next test, not another framework

Start with SSM if a player misunderstands the bridge. Observe their prediction before revealing the rule. Use Clarity if the same misunderstanding appears elsewhere or needs a shared solution. Once both routes are understood, use MDA or AGE to examine whether the choice produces the behavior you want. Use PENS or an emotional design lens if the choice works but the experience still misses its target.

```mermaid
flowchart TD
    A{"Understand<br/>choice?"} -->|No| B["SSM /<br/>Clarity"]
    A -->|Yes| C{"Intended<br/>behavior?"}
    C -->|No| D["AGE /<br/>MDA"]
    C -->|Yes| E["PENS /<br/>emotion"]
```

This isn't a required order. If the survivor cannot enter the lift because of a collision problem, fix that with the appropriate developer before trying to measure player motivation.

Record your hypothesis, the one change you're testing, the evidence and the decision owner in the [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check Workbook]]. For hands-on practice with interdisciplinary constraints, try the [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise\|cross-discipline design practice exercise]]. Use [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|controlled iteration]] to avoid changing every suspect rule at once.
