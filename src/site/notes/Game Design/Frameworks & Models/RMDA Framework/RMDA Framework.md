---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/rmda-framework/rmda-framework/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This page covers the published #RMDA proposal and a practical way to use it when designing and tuning a game.

You're building a loot-driven action game. The desired experience is discovery and the satisfaction of finding useful gear. Then someone adds a shop that sells every item the player could find. The shop works perfectly. The loot loop doesn't.

The problem isn't necessarily the shopping mechanic on its own. It's the behavior that emerges from the shop interacting with the rest of the economy. If buying equipment is faster and otherwise equally valuable, players motivated primarily by acquiring gear may have less reason to explore. Other goals, such as discovery itself, can still make exploration worthwhile.

Rogério Junior and Frutuoso Silva's 2021 paper, [*Redefining the MDA Framework: The Pursuit of a Game Design Ontology*](https://doi.org/10.3390/info12100395), proposes RMDA as a more explicit design vocabulary built on the [[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|MDA Framework]]. It gives developers a way to describe what an entity does, what behavior that produces during play, and what kind of experience that behavior is meant to support.

## Use this model for a specific question

**Design question:** Can the team trace a feature's defined mechanics to its intended dynamics and aesthetics?

**Practical approach:** Use the model's terminology to clarify an ambiguous feature description. Write the rule being changed, the predicted behavior and evidence that would challenge that prediction.

**Limit:** Consistent vocabulary improves communication; it does not establish a causal effect.

For the next practical step, see [[Game Design/Game Design Production and Collaboration/Game Design Documentation|Game Design Documentation]]. This short review method is a Crafting Play application, not an additional component of the published model.

### Distinguish an entity from the responsibility you are specifying

In Floodline Rescue, a lift is an entity. Its travel duration and power requirement are data. Moving the survivor after a valid activation is an operation that supports the intended evacuation dynamics.

| Record | Example |
|---|---|
| Entity | Lift |
| Authored values | 12-second traversal; one battery required |
| Relevant responsibility | Accept eligible activation and enable traversal under the stated rule |
| Simple dynamic to inspect | Traversing the lift route |
| Complex dynamic to investigate | Comparing time margin against the value of retaining the battery |
| Aesthetic objective | Tension around spending a limited resource |

This is a provisional design classification for the fictional example, not a claim that every lift in every game belongs to the same published category. The importance of an operation depends on its role in the intended dynamics. The number stored in a duration field is not itself a runtime behavior.

Use [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation|mechanic contracts]] to document acceptance and state changes, and [[Game Design/Frameworks & Models/MDA Framework/MDA Framework|MDA]] for a broader rules-to-experience review. A consistent classification can make a handoff clearer, but it cannot establish that the predicted strategy will occur.

## 1. Objective and Context

### 1.1 Objective

A design methodology should help a team make decisions, not make those decisions for them. #RMDA tries to make the connection between specific features and the intended player experience easier to discuss during production. An ontology is a set of defined concepts and relationships. In this case, it helps a team agree which things are mechanics, which are dynamics, and which are aesthetics.

The goal is traceability. If we're adding a camera shake, we ought to know why it exists, what it changes during play, and how we can tell whether it's doing its job.

### 1.2 Context

The original #MDA framework introduced the distinction between mechanics, dynamics and aesthetics. Junior and Silva argue that definitions can become inconsistent when designers try to use them as a production vocabulary. They propose narrower definitions and named subdivisions, not a fourth layer called Rules.

Other frameworks take different approaches. The [[Game Design/Frameworks & Models/DDE Model/DDE Model\|DDE Model]] broadens the idea of design to include content, presentation and implementation. The [[Game Design/Frameworks & Models/AGE Framework/AGE framework\|AGE framework]] starts from player actions and connects them to recurring gameplay activities. Choose whichever helps identify the problem you're facing.

## 2. Creativity Support

### 2.1 Importance of Creativity

A team can get stuck copying genre conventions because the relationship between a familiar mechanic and its purpose isn't clear. A loot game might inherit a gold reward for every monster because other loot games do it. But if the intended experience is collecting creatures, gaining a creature could be the more interesting outcome.

The framework doesn't decide that reward for you. It gives the designer a way to compare possible mechanics by the behavior and experience they support.

### 2.2 Creativity Support in #RMDA

Keep the design space open before deciding how to implement it.

- Write the desired experience in ordinary language.
- Describe the player behavior that might support it.
- Sketch several different mechanics that could produce that behavior.
- Prototype the cheapest version that can answer the question.

An ontology is useful when the same term has different meanings across disciplines. If a designer says the camera is a mechanic, an engineer might mean the camera component itself. RMDA distinguishes the entity from what it does. That difference can make design discussions more specific.

## 3. Redefinition of #MDA

### 3.1 Objective

The published RMDA proposal uses the following three layers. These definitions are specific to this framework. Don't substitute them into every other model that uses the same words.

| Layer | What it describes | Design question |
|---|---|---|
| Mechanics | Actions or responsibilities of entities intended to produce dynamics | What can we change in the game? |
| Dynamics | Runtime behaviors that designers can identify and work with, including those discovered through iteration | What actually happens when these mechanics interact? |
| Aesthetics | Desired emotional responses that play may support | What sort of experience are we pursuing? |

### 3.2 Modification Highlights

#### Mechanics: entities, responsibilities and categories

An entity is an identifiable part of a design, such as a character, weapon, camera or interface element. Entities hold information and perform operations. A character has a location and a movement speed. Those are pieces of information. Jumping is something the character does.

Under RMDA, not every operation counts as a mechanic. The operation needs a role in producing relevant dynamics. A camera changing aspect ratio for a display may be necessary for the product without contributing to the behavior the designer is trying to create.

| Published category | Meaning | Example in a hypothetical platformer |
|---|---|---|
| Implied mechanics | Genre-expected operations worth specifying when their tuning affects the intended dynamics | Running, stopping and dying |
| Core mechanics | Main operations that are central to producing the intended behavior, always explicitly defined | Jumping between moving platforms |
| Extra mechanics | Distinguishing or supporting operations, sometimes identified later | A midair dash that opens alternate routes |

The categories aren't mutually exclusive in ordinary language. The paper treats core mechanics as especially important implied operations. The point is to decide which operations deserve explicit design attention, not write down every function in the codebase.

#### Dynamics: simple and complex

The paper narrows dynamics to runtime behaviors that can be identified and used in design. This includes discoveries made during playtesting, not just behavior predicted before a prototype exists.

| Published category | Meaning | Example |
|---|---|---|
| Simple dynamics | Behavior arising directly from mechanics | Reaching a higher platform by jumping |
| Complex dynamics | Behavior arising from dynamics interacting with mechanics or other dynamics | Planning a shortcut by combining the jump, moving platform timing and dash recovery |

A designer cannot predict every interaction in a large system. Unplanned behaviors still happen. RMDA's design vocabulary is a way to work with the ones a team has identified, not a claim that other emergent behavior does not exist.

#### Aesthetics: the player's experience

Aesthetics in RMDA isn't the art style. It refers to desired emotional responses supported by interaction with the game. The player contributes their preferences, prior experiences and interpretation. A designer can change the conditions that support an emotion without controlling the emotion itself.

Art, sound, narrative and interface can shape those conditions. RMDA's inclusion of a camera effect as a possible extra mechanic is one example of its broader definition of what can support dynamics.

The paper presents this taxonomy as a proposal. It doesn't establish that MDA's problems have been eliminated or that every studio should adopt RMDA.

A practical way to trace the RMDA taxonomy in a prototype, rather than treating desired emotion as a guaranteed output.

```mermaid
flowchart TD
    A["Desired emotional response"] --> M["Specify entity mechanics"]
    M --> D["Observe runtime dynamics"]
    D --> E["Investigate experience"]
    E --> R["Revise mechanics or intent"]
    R --> M
```

## 4. Connecting Aesthetics Objectives

### 4.1 Significance of Aesthetics

Set an experience goal specific enough to evaluate. "Make a fun combat system" doesn't tell the team when a prototype is working. "Let players feel clever when they redirect an enemy's attack toward another enemy" is something we can observe and discuss.

Aesthetic goals sometimes conflict. A game that demands constant resource scavenging may leave little time to notice story details. Neither goal is wrong. The team has to decide which experience takes priority in that situation.

### 4.2 Aesthetics Connection in #RMDA

Here's an example for a loot-based action game. It's a Crafting Play exercise, not an account of a particular developer's process.

| Design component | Intended behavior | Experience hypothesis |
|---|---|---|
| Enemy drops a random item on defeat (core) | Players seek out encounters | Anticipation |
| Player can compare and equip items (implied, explicitly tuned) | Players adjust builds to fit encounters | Competence and expression |
| Shop sells recovery items but not the best gear (extra) | Players prepare before exploring | Planning without replacing discovery |
| High-level items appear only in optional encounters | Players choose whether risk is worthwhile | Discovery and earned accomplishment |

Suppose players ignore exploration. Trace why. Does the shop provide a better reward? Is the optional encounter too expensive? Does the player even know it exists? Those are three different intervention points. Changing the drop rate before understanding the cause may create another economy problem.

The source paper itself analyzes examples including Diablo III's auction house and Bioshock Infinite's interaction between scavenging, combat and attention to its world. Those are retrospective readings by Junior and Silva, not proof of the original developers' use of RMDA.

A design record can take this form:

```text
Entity: shop
Mechanic: sell equipment
Dynamics: players acquire equipment through purchases
Aesthetic goal: preparation and discovery

Observed conflict: players skip optional encounters
Candidate change: limit shop's high-end gear selection
Test: compare encounter visits and perceived reward value
```

Don't rely on encounter visits alone to establish emotional response. Ask players what they were trying to accomplish and whether the resulting experience matched the intended goal.

## 5. 6-11 Framework Integration

### 5.1 Background

The original MDA paper describes eight kinds of fun as an initial vocabulary. Roberto Dillon's [[Game Design/Frameworks & Models/6-11 Framework/6-11 Framework\|6-11 Framework]] offers a different vocabulary for engagement, using six emotion labels and eleven instinct categories.

### 5.2 Integration in #RMDA

Junior and Silva discuss Dillon's work as a potential way to improve the description of emotional objectives. It isn't a formally added fourth RMDA layer.

For example, the decision to explore an optional encounter may relate to Exploration/Curiosity and Collecting. Success might produce Joy or Pride. A different player may see the same activity primarily as a resource-grinding obligation. These labels help formulate hypotheses, not diagnose a player.

### 5.3 Future Work

The authors identify further emotional modeling and evaluation of the methodology as future work. Treat these as research directions, not an established validated emotional prediction system.

## 6. Complementary Methodologies

### 6.1 Integration with Other Methodologies

RMDA can describe the parts of a design that produce a behavior. Jesse Schell's design lenses can help decide what questions to ask about that design. Game design patterns provide recognizable solutions and their known trade-offs.

| Tool | Useful when |
|---|---|
| [[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|MDA Framework]] | You want a high-level analysis of mechanics, dynamics and experience. |
| [[Game Design/Frameworks & Models/AGE Framework/AGE framework\|AGE framework]] | You want to trace player verbs through rules and goals. |
| [[Game Design/Frameworks & Models/Elemental Tetrad Model/Elemental Tetrad Model\|Elemental Tetrad Model]] | You're considering story, mechanics, aesthetics and technology together. |
| [[Game Design/Frameworks & Models/SSM Framework/SSM Framework\|SSM Framework]] | The player's understanding doesn't match the simulation or narrative intention. |
| [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] | You suspect the player can't read a rule, threat or state change. |

### 6.2 Practical Application

The 2021 paper reports the first author's use of RMDA in professional design work and proposes future evaluation with design students. That is useful practice evidence, but not a controlled comparison showing that RMDA is more efficient than every other method.

### 6.3 Flexibility and Adaptability

Use enough structure to solve the problem. A one-button prototype doesn't need a massive ontology. A game with many interacting features may benefit from mapping the high-impact dynamics and their dependencies. Keep a shared vocabulary, but don't discourage experiments simply because you can't predict every resulting interaction.

## Implementing #RMDA

The following checklist is a Crafting Play production application.

### Understand the #RMDA Framework

- [ ] Can the team explain the three layers and the mechanics and dynamics subdivisions?
- [ ] Discuss a practical example with someone using the framework or read a published application.

### Identify Project Objectives

- [ ] Gather the relevant stakeholder and discipline perspectives on the feature's experience goal.
- [ ] Prioritize objectives by experience impact, feasibility and dependencies.

### Create an Ontology

- [ ] Define relevant entities, operations and relationships with the people implementing them.
- [ ] Keep the vocabulary and dependency map current as the design changes.

### Connect Aesthetics Objectives

- [ ] Sketch several candidate mechanics and dynamics for the intended experience with the team.
- [ ] Represent the important relationships in a small table or diagram.

### Utilize the 6-11 Framework

- [ ] Introduce the emotion and instinct vocabulary as a lens, not a validated prediction engine.
- [ ] Compare intended responses with observed behavior and player reports.

### Consider Objective and Context

- [ ] Examine strengths, weaknesses, opportunities and risks when a project-level review would be useful.
- [ ] Record the intended audience, production constraints and feature objectives.

### Explore Complementary Methodologies

- [ ] Identify a complementary framework that answers an unresolved design question.
- [ ] Test the combination on a small feature before adopting it across the project.

### Iterative Design Process

- [ ] Record changes under the team's existing version control and documentation process.
- [ ] Review the results of iterations and note surprises or failed hypotheses.

### Evaluate Experiences

- [ ] Define observable questions and measures that relate to the actual experience hypothesis.
- [ ] Test with players at appropriate milestones and collect feedback without leading them.

### Document and Communicate

- [ ] Keep the working ontology and evidence in a shared location.
- [ ] Resolve definition or design disagreements in the team's existing review process.

### Training and Education

- [ ] Teach the vocabulary through a shared prototype rather than a glossary alone.
- [ ] Where useful, collaborate with educators or practitioners to compare methods and teach examples.

### Continuous Improvement

- [ ] Provide a way for team members to raise problems with the process, including private feedback when appropriate.
- [ ] Update the design records and guidance based on evidence rather than adopting every new practice.

### Share Insights

- [ ] If permitted, write up a case study including assumptions, results and limitations.
- [ ] Share useful lessons through workshops, articles or team discussions, without disclosing restricted project material.

[[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook\|Concept Stress-Test Workbook]] is useful for recording the experience hypothesis before implementation. [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check Workbook]] can help when revisiting a shipped system.

## Floodline Rescue: make the design vocabulary useful to the team

The [[Game Design/Frameworks & Models/Frameworks and Models#Floodline Rescue\|shared rescue prototype]] has a 24-second deadline, a lift that takes 12 seconds and consumes a battery, and a bridge that takes 18 seconds without consuming it.

Drawing on the published RMDA categories, here's one possible classification for this particular game. The importance of a mechanic depends on the design. It isn't an inherent property of a verb.

| Authored mechanic | Classification in this prototype |
|---|---|
| Move and stop | Implied, but document speed and stopping distance |
| Guide a survivor | Core |
| Spend a battery to operate the lift | Core |
| Retain an unused battery across encounters | Core |
| Mark a desired route with a waypoint | Extra, if introduced as an aid |

Moving a survivor along a single route produces a relatively simple dynamic. Planning to save the battery for a future obstacle while managing the deadline is a more complex dynamic involving travel, resource persistence and time.

Suppose the team shortens the bridge. A level designer changes distance, a programmer checks the travel-time logic, and a systems designer checks whether the saved battery remains worth the choice. Give everyone the same behavior hypothesis: players should compare time against later resource value. If they still never choose the bridge, check the evidence before adding another route.

Use the classification in a feature definition or tuning record, not as a requirement to fill every category. [[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|MDA]] provides the broader rules-to-experience view, while [[Game Design/Design Tooling and Data-Driven Design/Parameters Units and Tuning Ranges\|parameters and tuning ranges]] and [[Game Design/Game Design Production and Collaboration/Design Production Practice Exercise\|the design production practice exercise]] help turn the vocabulary into decisions that the team can implement.

## Use the vocabulary in a feature review

Two people may use the word "feedback" to refer to completely different problems. An interaction designer may mean a sound that confirms a button press. A systems designer may mean a reinforcing relationship between two resources. Decide which relationship the team needs to discuss before changing either.

| Statement in a review | Clarification |
|---|---|
| The player misses the lift. | Did they fail to notice it, fail to activate it or choose another route? |
| The lift is too powerful. | Which rule gives it an advantage over the bridge? |
| The rescue feels flat. | Which part of the intended experience is missing, and what evidence supports that interpretation? |

For actual changes, use the [[Game Design/Game Design Production and Collaboration/Managing Design Changes#Work through a shared rule change\|shared rule change example]]. This exercise applies the framework to review communication. It isn't a new category in the published ontology.

## Apply this lens to a production problem

Use consistent descriptions of mechanics and anticipated dynamics in a maintained feature specification. Try [[Game Design/Game Design Production and Collaboration/Game Design Documentation#A usable feature spec\|A usable feature spec]] for a practical example. Test the result rather than assuming the model predicts it.

## Further Reading

- Junior, Rogério, and Frutuoso Silva (2021). [*Redefining the MDA Framework: The Pursuit of a Game Design Ontology*](https://doi.org/10.3390/info12100395). Information, 12(10), 395. Sections 3 and 4 cover the taxonomy and its application.
- Hunicke, Robin, Marc LeBlanc and Robert Zubek (2004). [*MDA: A Formal Approach to Game Design and Game Research*](https://aaai.org/papers/ws04-04-001-mda-a-formal-approach-to-game-design-and-game-research/).
- Dillon, Roberto (2010). [*On the Way to Fun: An Emotion-Based Approach to Successful Game Design*](https://www.routledge.com/On-the-Way-to-Fun-An-Emotion-Based-Approach-to-Successful-Game-Design/Dillon/p/book/9781138427891).
- Schell, Jesse. [*The Art of Game Design: A Book of Lenses*](https://www.routledge.com/The-Art-of-Game-Design/Schell/p/book/9781138632059), third edition.
