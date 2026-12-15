---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/age-framework/age-framework/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This page explains Roberto Dillon's published A.G.E. framework, followed by Crafting Play applications to prototyping, onboarding, controls and design diagnosis.

A player can jump, dash and climb. Those are actions. Using them to navigate a room full of hazards is gameplay. The feeling of getting through a difficult room after several attempts is part of the player's experience. [[Game Design/Combat Design/Combat Loops and Decision Making\|Combat loops]] offers a practical example of tracing actions through a repeated activity.

The important difference is that a list of actions doesn't tell us what players do with them. And knowing what they do doesn't automatically tell us how they'll feel about it. If you need to work out how an individual action behaves, start with [[Game Design/Core Mechanics and Systems Design/Designing Player Actions and Interactions\|player actions and interactions]]. [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior\|Observation]] and [[Game Design/Playtesting Iteration and Evidence/Player Interviews and Feedback\|interviews]] offer different evidence about actions, activities and experience.

Roberto Dillon developed A.G.E. (Actions, Gameplay, Experience) as a way to analyze and design games. His 2014 paper, [*Towards the Definition of a Framework and Grammar for Game Analysis and Design*](https://erepository.uonbi.ac.ke/server/api/core/bitstreams/06db2865-f039-4800-bb0b-046383a663f4/content), explicitly connects the layers through rules and goals. It also uses his [[Game Design/Frameworks & Models/6-11 Framework/6-11 Framework\|6-11 Framework]] to describe experience.

## Use this model for a specific question

**Design question:** Do the available verbs combine into the intended activity?

**Practical approach:** List eligible actions, identify the rules and goals that organize them, then trace a representative activity from beginning to end. Examine what the player actually does before interpreting their experience.

**Limit:** A list of verbs is not a description of the resulting gameplay.

For the next practical step, see [[Game Design/Core Mechanics and Systems Design/Core Gameplay Loops and Progression|Core Gameplay Loops and Progression]]. This short review method is a Crafting Play application, not an additional component of the published model.

## A.G.E. Architectural Pipeline

| Layer | What to identify | Example |
|---|---|---|
| Actions | Core actions available in the game | Jump, dash, climb |
| Rules (link) | How actions work and interact | A dash crosses a gap, but another dash requires a recharge. |
| Gameplay | Activities that result from using those actions under the rules | Navigating hazards |
| Goals (link) | The challenges and objectives that give the activity purpose | Reach a refuge on the far side. |
| Experience | The emotional experience that may arise during play | Fear, relief, pride |

Dillon also develops a formal grammar for describing these relationships in the 2014 paper. You don't need to use that notation for everyday feature design. A small trace like the table above is often enough to start a discussion.

This diagram follows the layer and link distinctions in Dillon's model. It describes relationships, not guaranteed emotional outcomes.

```mermaid
flowchart TD
    A["Actions"] -->|"Rules"| G["Gameplay"]
    G -->|"Goals"| E["Experience"]
    E -.->|"Informs future choices"| A
```

### Check an activity rather than just its action list

In the original Floodline Rescue exercise, the player can guide the survivor, move and insert a battery. Those verbs do not establish whether the evacuation activity is viable. The rules and goal determine whether a particular sequence can accomplish it.

Suppose a separate prototype variant requires the player to carry the survivor. The lift's original 12-second route assumes guiding. If putting the survivor down and picking them up adds four seconds, that variant takes 16 seconds, leaving eight seconds before the original 24-second deadline. Do not silently change the shared exercise to use this new time.

Before tuning, inspect the required action sequence, the eligibility rules and whether the activity still reaches its goal. Then observe how a player performs the activity and what it means to them.

[[Game Design/Frameworks & Models/MDA Framework/MDA Framework|MDA]] can investigate the resulting route preferences. AGE is useful here because the immediate question is whether the available actions actually compose the intended activity. The arithmetic establishes feasibility under the variant's assumptions, not whether carrying feels more engaging.

## Core Analytical Functions

Use the framework to analyze an existing game or design a new feature. For analysis, start with the available actions and ask what they allow the player to do. For feature design, you can start with an experience goal and work backward to the activities and actions that might support it.

For example, if a stealth sequence is meant to create tension, don't start by adding more buttons. Identify the activity that creates tension, then the rules and actions that support it. When a prototype misses its target, inspect those links rather than jumping to the first proposed fix.

## The Three Conceptual Layers of A.G.E.

### 2.1 Layer 1: Actions (Micro / Atomic Tier)

Actions are the things a player can do in the game. Aim, run, jump, shoot, kick, interact and take cover are typical examples.

A button press is not itself the in-game action. A jump request might be bound to a keyboard, controller or another input device. Whether the character actually jumps depends on the system's state and rules.

To turn an action into a reliable feature, discuss input mapping, response timing, animation startup and recovery, allowed cancellation, and feedback. These are Crafting Play's control-design considerations, not additional formal A.G.E. layers.

- Input buffering stores an action request briefly so it can execute when allowed.
- Coyote time allows a jump for a short grace period after leaving a ledge.
- Haptic feedback uses vibration or other touch-based signals to communicate an event.

These techniques can help with a precision platformer. They aren't requirements for every game. A deliberate attack may need commitment and a visible recovery period. [[Game Design/Frameworks & Models/DORK Model/Creating Intuitive Controls - A Deliberate Approach\|Creating Intuitive Controls - A Deliberate Approach]] and [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|Mastering Clear Action Feedback]] discuss these choices in more detail.

### 2.2 Layer 2: Gameplay (Meso / Structural Tier)

Gameplay is the resulting play created by using and combining actions. Rules connect the actions to activities such as fighting, racing, navigating hazards or capturing territory.

Stamina limits, collision, enemy behavior, available resources and level geometry shape which activities are possible. They are not themselves equivalent to the resulting gameplay. A stamina rule constrains a dodge. Players deciding when to spend or conserve stamina is part of the activity that rule supports.

For example, shooting and reloading can support suppression, target prioritization and area control if the encounter gives those decisions a purpose. A firing mechanic alone doesn't guarantee any of those behaviors.

### 2.3 Layer 3: Experience (Macro / Experiential Tier)

Goals and challenges connect gameplay to experience. A race has an activity and an objective. A close finish may feel exciting, frustrating or satisfying depending on the player and the circumstances.

Dillon's experience vocabulary uses his six emotions (Fear, Anger, Joy/Happiness, Pride, Sadness and Excitement) and eleven instinct categories. These are a design lens, not a list of universal experimentally established mechanisms. Avoid treating a particular action as an automatic emotional trigger.

Flow, agency and mastery are other concepts a designer may examine alongside A.G.E. Long-term retention is a pattern of behavior across sessions, not an emotion or a reliable measurement of enjoyment.

### Layer Deconstruction Matrix

| If you are inspecting... | Look at... | Do not assume... |
|---|---|---|
| Actions | Whether the requested verb is available and usable | Every rejected action is a control bug |
| Gameplay | How rules, goals and level context shape play | The presence of two options means both are useful |
| Experience | What people report, how they react and how they play | Winning necessarily feels rewarding |

## The Reciprocal Feedback Dynamic (The Experience to Action Loop)

Dillon's diagram describes relationships among layers and their links. This section extends it with a practical feedback loop for design diagnosis. The player's past experience, expectations and understanding influence what they do next.

### 3.1 Top-Down Cognitive Re-Informing

#### 1. Affordance Perception and Affective Filtering

A player who sees a low wall might expect to vault over it. The shape suggests a possibility, but whether the game supports it is a separate question. A player who fears being detected may ignore an available route because it looks dangerous.

[[Game Design/Frameworks & Models/SSM Framework/SSM Framework\|SSM Framework]] separates the actual system from the story context and the player's mental model. That's useful when the player doesn't even attempt an action you expected them to use.

#### 2. Schema Internalization and Predictive Execution

Players learn patterns through experience. A familiar enemy raises its weapon, the player expects a strike, and they prepare to dodge. They may not need to consciously reason about every step.

A schema is an organized pattern of knowledge about a situation. If a new enemy uses the same wind-up for a different effect, the old schema may lead to a mistaken response. Give the player a fair chance to distinguish the attacks if that matters to the design.

#### 3. State-Driven Input Execution

A player's goal and interpretation influence the action they request. The rule system then determines whether the action can happen. A player might try to dodge while recovering from a heavy attack. The system may reject the dodge, queue it or allow a cancel according to the design.

Make the consequences consistent enough to learn. The aim is not to eliminate deliberate action commitment.

### 3.2 Closed-Loop Interaction Matrix

| Stage | Example |
|---|---|
| Experience and goal | The player wants to escape a dangerous encounter. |
| Perception and plan | They notice a safe-looking corridor and expect to reach it by sprinting. |
| Action request | They sprint. |
| Rule and gameplay | Stamina falls while a pursuing enemy closes the gap. |
| Feedback and interpretation | The player sees the stamina state and hears the enemy getting closer. |
| Next choice | They decide to break line of sight rather than continuing to sprint. |

### 3.3 Using the Loop in Diagnosis

If the player never tries sprinting, inspect the goal, signals and available action. If they try but can't sprint, look at resource state and input handling. If sprinting works and every chase becomes trivial, examine the encounter rules. If the chase remains demanding but isn't enjoyable, ask what the player is experiencing.

## Mechanical Cascades and Industry Case Studies

### 4.1 The A.G.E. Tracing Pipeline

1. List the player verbs and their relevant rules.
2. Identify the resulting gameplay activity and its goal.
3. Describe the experience you expect, then look for observed evidence of it.
4. Find the mismatch and test a small change.

The game examples below are Crafting Play's retrospective readings. They don't establish that the original developers used A.G.E. Exact timings and rule details vary by game version and situation.

### 4.2 Genre Deconstruction Case Studies

#### Case Study A: Precision Platformer (_Celeste_)

| Layer | Design reading |
|---|---|
| Action | Jump, dash and climb. Directional control and timing matter. |
| Gameplay | Combine movement actions to navigate rooms, spikes and other hazards while managing available movement options. |
| Goal and experience | Reach the next safe point. Quick retries can support learning and a sense of accomplishment. |

Short failure recovery gives the player a chance to test an idea again before forgetting what happened. Check whether the player understands why a jump failed before adjusting any grace window. Don't invent exact frame values without consulting the relevant implementation.

#### Case Study B: Tactical Action RPG (_Elden Ring_)

| Layer | Design reading |
|---|---|
| Action | Attack, dodge, block or parry with suitable equipment. |
| Gameplay | Read enemy attacks, manage stamina and spacing, and choose when to commit to a response. |
| Goal and experience | Defeat an enemy. Success may support relief, pride or a sense of mastery. |

The timing and consequences of a parry aren't interchangeable with those of a dodge roll. Recovery, invulnerability and damage depend on the specific action, equipment and encounter. If a player misses a response, inspect the telegraph and timing before making the enemy weaker.

#### Case Study C: Extraction Shooter (_Escape from Tarkov_)

| Layer | Design reading |
|---|---|
| Action | Aim, lean, crouch, search containers and move. |
| Gameplay | Evaluate routes, collect resources, manage threats and decide when to leave. |
| Goal and experience | Extract with valuable equipment. The prospect of losing gear may create tension or encourage risk avoidance. |

Gear persistence, extraction conditions, insurance and other exceptions influence the stakes. Lethality can make the cost of a mistake high, but don't treat time-to-kill as a single fixed property across weapons, armor and situations.

#### Case Study D: Turn-Based Strategy (_Civilization VI_)

| Layer | Design reading |
|---|---|
| Action | Select tiles, issue unit orders, choose research and end a turn. |
| Gameplay | Plan expansion, resource allocation, district adjacency and interactions with other civilizations. |
| Goal and experience | Work toward a victory condition or a self-directed goal. Planning may support intellectual satisfaction. |

Fog of war influences the information available for planning. A player may choose a slower route to establish a preferred city instead of maximizing immediate yield. The action set doesn't tell us which experience they value.

### 4.3 Deconstruction Matrix Across Genres

| Genre | Actions | Gameplay and rules | Experience hypothesis |
|---|---|---|---|
| Precision platformer | Dash, jump, climb | Hazard navigation, movement limits and retries | Mastery |
| Action RPG | Dodge, parry, attack | Timing, spacing, stamina and enemy patterns | Tension and accomplishment |
| Extraction shooter | Lean, loot, move | Resource risk and extraction choices | Anticipation and relief |
| Turn-based strategy | Select, order, end turn | Expansion, resource constraints and planning | Strategic satisfaction |
| Survival horror | Aim, reload, sprint, manage inventory | Scarce supplies and pursuit | Vulnerability or relief |

## Player Mastery Trajectory and Onboarding Across A.G.E.

This is a Crafting Play application, not a stage theory established by Dillon. Players often shift attention as familiar tasks become easier, but learning isn't a fixed progression from action to gameplay to experience. An expert still evaluates rules and timing. A beginner can enjoy a story before learning the controls.

### 5.1 The Cognitive Shift Across Mastery Tiers

#### 1. Novice Stage: Learning Actions

A new player may spend much of their attention on controls, camera movement and recognizing feedback. Give them a safe opportunity to try a new action without requiring every other system at once.

If the player never finds the dodge button, the encounter isn't testing their dodge timing yet. Test the control mapping and prompt before changing difficulty.

#### 2. Intermediate Stage: Learning Relationships

Once a player is comfortable with an action, add situations that require decisions about when and why to use it. For example, teach how stamina affects combat after the player understands attack and dodge.

An intermediate player may know how to execute a move but not recognize when it creates an advantage. Carefully vary encounters to reveal the relationship rather than repeating the same tutorial.

#### 3. Expert Stage: Mastery and Expression

Offer room for skilled players to refine timing, tactics or self-directed challenges. The interface may feel familiar enough that it takes little conscious effort, but new content and demanding execution can still require close attention.

A high skill ceiling is useful when mastery serves the game. Optional challenges, timing tools or customization may be better than forcing every player through difficult content.

### 5.2 Cognitive Bandwidth Allocation Matrix

Use qualitative observations rather than invented percentages of attention.

| Player familiarity | Likely learning need | Example test |
|---|---|---|
| New to the controls | Discover the verb and its feedback | Can they perform a jump without a reminder? |
| Familiar with controls | Understand how actions interact with rules | Can they explain why a dash wasn't available? |
| Familiar with the rule set | Adapt plans to changing situations | Can they find an alternate route through a harder room? |

### 5.3 Onboarding and Progression Design Guidelines

Introduce actions and constraints in a sequence that fits the audience. Sometimes showing the whole objective first helps an action make sense. Sometimes isolating a verb is best.

Use [[Game Design/Frameworks & Models/DORK Model/Progression Transparency\|Progression Transparency]] to communicate how practice and new capabilities relate to advancement. Support adjustable controls and optional practice. Don't assume that every player wants mastery of the same activity.

## Layer-Specific Design Anti-Patterns

An anti-pattern is a recurring design approach that tends to cause problems in particular contexts. These examples are diagnostic starting points, not universal prohibitions.

### 6.1 Actions Layer Anti-Patterns (Micro / Input Tier)

#### 1. Input Bloat (Verb Overload)

Too many simultaneous inputs can make a simple decision hard to execute. Check whether players understand the action but fail to perform it. Remapping, context-sensitive interactions or a simpler input may help, but context-sensitive controls can become ambiguous when multiple actions compete.

#### 2. Excessive Animation Lock (Unresponsive Buffer)

A lengthy recovery period may make a character feel disconnected from input, especially if the player doesn't know which actions are available. Inspect when input arrives, when recovery ends, and whether the game queues or rejects the request. Consider cancel or buffer windows where they fit the intended commitment.

#### 3. Tactile Feedback Disconnect

A hit that changes enemy health but barely produces sound or animation can feel weak. First verify that the action resolved correctly. Then compare appropriate hit reactions, audio, short pauses in motion (hit-stop), camera response or haptics. More effects aren't always better.

### 6.2 Gameplay Layer Anti-Patterns (Meso / Rules Tier)

#### 1. Illusion of Choice (Dominant Strategy)

If a heavy attack works better than all the alternatives, players may rely on it. Verify the conditions in which other moves matter. Costs, recovery, enemy behavior or situational strengths can create different uses. [[Game Design/Theory/Nash Equilibrium\|Nash Equilibrium]] explains formal dominance and equilibrium, which aren't the same as simply observing a popular tactic.

#### 2. Bullet-Sponge Scaling

Increasing health can make an encounter last longer without adding decisions. Look at whether the player changes tactics during the fight or just repeats the same action. New attack patterns, movement, vulnerabilities or encounter objectives might add depth, but durability can be useful when attrition is the point.

#### 3. Punitive Resource Decay

Resources that drain over time can create pressure, but may discourage experimentation or make an otherwise enjoyable action feel costly. Test decay rates, recovery opportunities and what happens when players reach zero. A survival game may intentionally demand careful resource management.

### 6.3 Experience Layer Anti-Patterns (Macro / Outcome Tier)

#### 1. Unearned Payoffs (Frictionless Victory)

A reward may feel disconnected from what the player did. Identify what accomplishment the reward is intended to recognize. A story, discovery or accessibility-oriented experience needn't make victory mechanically difficult for it to feel meaningful.

#### 2. Unresolved Tension Traps

Repeated pressure without meaningful recovery can exhaust some players. Look at pacing, checkpoints and opportunities to make a plan. An intense horror sequence may intentionally defer relief, but it still needs to serve the intended session.

### Anti-Pattern Diagnostic Summary Table

| Symptom | First inspection | Possible change to test |
|---|---|---|
| Players forget an action | Mapping and training | Contextual practice or remap |
| Players feel stuck after actions | Startup and recovery rules | Readable recovery or buffer |
| Hits feel weak | State confirmation and sensory feedback | Adjust feedback priority |
| One tactic dominates | Relative value across situations | Create a meaningful situational trade-off |
| Encounters become repetitive | Behaviors after mastering the pattern | Change objectives or encounter structure |
| Players avoid experimentation | Resource costs and recovery | Adjust cost or offer practice |
| Victory feels hollow | Goal and perceived achievement | Connect feedback to the accomplishment |
| Players stop during tense sequences | Pacing and player reports | Test breaks or alternate pacing |

## Systemic Design Workflows and Grey-Box Diagnostic Audits

Greyboxing means building the simplest playable version needed to test space, timing or mechanics before committing to final art. It doesn't mean that every experience can be tested without presentation. Temporary signals still need to communicate enough for the task.

### 7.1 The Diagnostic Grey-Box Audit Workflow

Work backward from the observed problem.

1. Describe the experience goal and the behavior you expected to see.
2. Observe the player and ask what they thought would happen.
3. Trace the action request, the applicable rule, the state change and its feedback.
4. Isolate a variable and run another version of the encounter.
5. Compare behavior and reported experience. If the result is different from the prediction, revise the explanation.

### 7.2 Diagnostic Failure Matrix

| Observation | Possible explanation | Evidence or test |
|---|---|---|
| Stealth sequence feels safe | Patrol paths and detection leave no meaningful risk | Observe routes and vary a patrol pattern. |
| Player repeatedly misses parries | Delay, unfamiliar cue, input rejection or narrow window | Log input and attack events, then test timing separately. |
| Boss victory feels unrewarding | Goal or payoff doesn't fit player expectations | Compare a clear state transition and a reward change separately. |
| Heavy attack is used throughout | Low cost or insufficient counters | Test alternatives in representative encounters. |
| Controls break down during combat | Combined inputs exceed comfortable execution | Compare a simpler mapping with the same challenge. |

### 7.3 Designer Evaluation Checklist

#### Actions Layer

- [ ] Are input requests and accepted actions distinguishable when debugging?
- [ ] Are buffers, grace periods and recovery windows appropriate for the intended action?
- [ ] Does feedback show whether an action registered, was rejected or is waiting?

#### Gameplay Layer

- [ ] Do players have access to the rules, constraints and goals they need for decisions?
- [ ] Do the available actions support meaningful activities rather than only repetitive execution?
- [ ] Is the challenge appropriate to the design and audience, including access needs?

#### Experience Layer

- [ ] Does observed play and player feedback support the experience hypothesis?
- [ ] Does the feature support the intended learning, agency or mastery where relevant?
- [ ] Does the pacing of tension and release fit the experience?

## Multi-Framework and Model Integrations

These bridges are Crafting Play comparisons. Overlap does not mean equivalence between different authors' terms.

### 8.1 A.G.E. and the MDA / RMDA Framework Bridge

| A.G.E. | Related MDA/RMDA concept | Important difference |
|---|---|---|
| Actions | Mechanics | Actions focus on player verbs, while mechanics may include operations and rules beyond the player. |
| Rules and Gameplay | Mechanics and Dynamics | Gameplay is the resulting activity, not the rule set itself. |
| Goals and Experience | Aesthetics | Goals connect activities to experience. Neither model guarantees a specific feeling. |

[[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|MDA Framework]] gives a broad view of game systems and experience. [[Game Design/Frameworks & Models/RMDA Framework/RMDA Framework\|RMDA Framework]] uses more defined mechanics and dynamics categories for design traceability.

### 8.2 A.G.E. and the 6-11 Framework Delivery Pipeline

Dillon directly uses the [[Game Design/Frameworks & Models/6-11 Framework/6-11 Framework\|6-11 Framework]] to describe the Experience layer. A chase might involve Survival, Fear and possibly Excitement. Escape might support Joy or Pride. These relationships can run in more than one direction and vary by player.

For the same encounter, a player interested in exploration may react differently from someone trying to avoid a dangerous loss. Use the categories to discuss likely responses and test them rather than claim the actions produce a fixed emotional sequence.

### 8.3 A.G.E. and the Elemental Tetrad Interdependence

[[Game Design/Frameworks & Models/Elemental Tetrad Model/Elemental Tetrad Model\|Elemental Tetrad Model]] highlights mechanics, story, aesthetics and technology. Each can affect more than one A.G.E. layer. Hardware influences available input and feedback. Mechanics define actions and rules. Visual and audio design support interpretation, while story gives goals context. No one-to-one mapping is required.

### 8.4 A.G.E. and the Clarity Model Signal Pipeline

[[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] can help diagnose whether the player recognizes an available action, understands its result and knows the information needed for the next decision. Clarity supports interpretation, not a guaranteed emotional outcome.

### 8.5 A.G.E. and PENS Need Satisfaction Mapping

[[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS Model]] explores experiences related to autonomy, competence and relatedness. Responsive controls and understandable challenges may support competence. Multiple meaningful approaches may support autonomy. Shared activities may support relatedness. Observe the experience rather than assuming that the feature automatically satisfies a need.

### 8.6 Synthesis Matrix: Cross-Framework Mapping Across A.G.E.

| A.G.E. layer | MDA / RMDA | 6-11 |
| --- | --- | --- |
| Actions | Mechanics | Available actions that may support engagement |
| Rules and gameplay | Mechanics, dynamics | Context for instincts and emotion |
| Goals and experience | Aesthetics | Emotional experience |

| A.G.E. layer | Tetrad | Clarity | PENS |
| --- | --- | --- | --- |
| Actions | Mechanics, technology | Control and confirmation | Competence hypothesis |
| Rules and gameplay | Mechanics, story, presentation | Goals, rules and threats | Autonomy, competence, relatedness hypotheses |
| Goals and experience | All four aspects | Meaningful interpretation | Reported need satisfaction |

## Floodline Rescue: build from actions to an activity

In the [[Game Design/Frameworks & Models/Frameworks and Models#Floodline Rescue\|shared Floodline Rescue example]], the player leads a survivor to safety before 24 seconds expire. The battery-powered lift costs the battery and takes 12 seconds. The bridge costs nothing and takes 18 seconds.

Before creating the station, list the actions you actually need. Moving, guiding a survivor and inserting a battery are player actions. Choosing an evacuation route is a gameplay activity built from those actions under rules. The objective is to reach safety, and the intended experience is tension followed by relief.

| Element | Prototype requirement |
|---|---|
| Actions | Guide, move, insert battery |
| Rules | A powered lift requires a battery. The bridge remains passable. |
| Gameplay | Assess and execute a route while managing the survivor and resource. |
| Goal | Reach refuge before the timer expires. |
| Experience | A meaningful decision under time pressure, followed by relief. |

If the survivor must be carried, rather than guided, you have changed the available actions and potentially the whole activity. Can the player insert the battery while carrying? Will dropping the survivor cost time? Can the survivor climb onto the bridge?

Greybox both routes using the same movement and interaction contract. Record the actual actions required and the time each takes. If a route requires an unintended sequence of drop, interact and pick up, the reported 12-second travel time may not represent the activity you're asking players to perform.

[[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|MDA]] helps investigate how the rules combine to produce route preferences. AGE is especially useful here when you need to specify the verbs and the activity before tuning them. See [[Game Design/Core Mechanics and Systems Design/Designing Player Actions and Interactions\|designing player actions]] and [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Practice Exercise\|the traversal practice exercise]].

## Apply this lens to a production problem

Trace a player action into a repeated activity before evaluating the experience it produces. Try [[Game Design/Core Mechanics and Systems Design/Core Gameplay Loops and Progression#Use a loop trace to find where the activity breaks down\|Use a loop trace to find where the activity breaks down]] for a practical example. Test the result rather than assuming the model predicts it.

## Further Reading

- Dillon, Roberto (2010). [*On the Way to Fun: An Emotion-Based Approach to Successful Game Design*](https://www.routledge.com/On-the-Way-to-Fun-An-Emotion-Based-Approach-to-Successful-Game-Design/Dillon/p/book/9781138427891).
- Dillon, Roberto (2014). [*Towards the Definition of a Framework and Grammar for Game Analysis and Design*](https://erepository.uonbi.ac.ke/server/api/core/bitstreams/06db2865-f039-4800-bb0b-046383a663f4/content). International Journal of Computer and Information Technology, 3(2). See the proposed layers, rules and goals, and case studies.
- Dillon, Roberto (2020). [*Analyzing Games with the AGE and 6-11 Frameworks*](https://researchonline.jcu.edu.au/63811/). In *The Digital Gaming Handbook*.
- Hunicke, Robin, Marc LeBlanc and Robert Zubek (2004). [*MDA: A Formal Approach to Game Design and Game Research*](https://aaai.org/papers/ws04-04-001-mda-a-formal-approach-to-game-design-and-game-research/).
