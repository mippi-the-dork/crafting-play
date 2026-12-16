---
{"dg-publish":true,"permalink":"/game-design/workbooks-and-tools/pre-production/concept-stress-test-workbook/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This is a Crafting Play workbook for concept validation. The thresholds and worked example are illustrative, not validated diagnostic cutoffs.

## How to Use This Workbook

### 1. Purpose & Mindset: The Architectural Stress-Test

A pitch can sound great on paper and fall apart as soon as you try to play it. Imagine aiming a tank cannon while managing an army and trying to fix a factory that supplies your ammo. All three systems may be fun in their own games, but what happens when they ask for the same player's attention at the same time? If the concept relies on player choice or story reactivity, use [[Game Design/Narrative and Quest Design/Narrative Design Documentation\|narrative documentation]] to specify which consequences actually need prototyping. For a small puzzle prototype, [[Game Design/Puzzle Design/Puzzle Design Fundamentals\|puzzle design fundamentals]] offers ways to describe the intended insight before committing to production. If the pitch depends on procedural generation, work through [[Game Design/Procedural Content Design/Authored and Generated Content\|authored and generated content]] to identify the cost and risk of the generator itself. Use [[Game Design/Game UX UI and Accessibility Design/Game UX Fundamentals\|Game UX fundamentals]] to check whether the intended gameplay challenge is being obscured by an avoidable interaction problem.

Use this workbook after [[Game Design/Workbooks & Tools/Ideation & Discovery/Unfiltered Ideation & The Context Dump\|Unfiltered Ideation & The Context Dump]]. It helps you turn a feature list into decisions about what to prototype, where systems could conflict and what you need to learn before committing production time. Look for risks, not reasons to kill promising ideas. The [[Game Design/Core Mechanics and Systems Design/Core Gameplay Loops and Progression\|gameplay loop chapter]] provides a way to map the activity you intend to prototype. Use [[Game Design/Level and Encounter Design/Greyboxing and Blockouts\|greyboxing]] for spatial assumptions that need to be tested with actual movement and camera behavior. [[Game Design/Playtesting Iteration and Evidence/Prototype Validation\|Prototype validation]] helps choose the cheapest test that can address each risk. For a resource-heavy concept, [[Game Design/Advanced Systems and Economy Design/Economy Modeling and Simulation\|economy modeling]] can reveal invalid assumptions before implementation. If the concept depends on combat, [[Game Design/Combat Design/Combat Design Fundamentals\|combat fundamentals]] helps define a minimal interaction to test before adding enemy variety.

A core loop can be drawn at different scales. "Explore, fight, collect, upgrade" describes a broad loop. "Watch an enemy, choose a target, aim, act, read the result" describes a smaller recurring activity inside it. The latter also includes thinking and observation, which may leave no immediate trace in the game's state. Emmanuel Guardiola's *The Gameplay Loop: A Player Activity Model for Game Design and Analysis* (2016) proposes a way to model that circulation between player actions. It distinguishes this approach from broad objective, challenge and reward cycles, as well as from input and feedback alone.

For this workbook, pick the scale that can answer your question. Use the [[Game Design/Frameworks & Models/Frameworks and Models\|basic design vocabulary]] if the difference between an input, a rule and a player action is unfamiliar.

### 2. Prerequisites: What to Bring to This Session

Bring the material you've gathered, even if it's messy. [[Game Design/Genre Dissection/Genre Dissection\|Genre Dissection]] explains the genre patterns you'll be working with. Use those patterns to understand the idea, not to decide what your game is allowed to be.

- **The "Word Vomit" Pitch:** Your raw list of mechanics, perspectives, features and moments you want to create. Keep it unfiltered for now.

- **The Inspiration Triad:** Two or three references that demonstrate the parts you want to explore. For example, *Battlezone II* for vehicle combat mixed with strategy, *Satisfactory* for logistics and *Command & Conquer* for map-level control. The sample pitch used throughout this workbook is hypothetical, not an analysis of how those development teams worked.

- **Reality Constraints:** Team size, skills, target platform and available time. If you're a solo developer or a student pair, that changes the scope of the questions you can afford to answer. A larger team still needs to identify its dependencies.

When a question comes from the [[Game Design/Workbooks & Tools/Ideation & Discovery/Unfiltered Ideation & The Context Dump\|Living Context Brief]], carry its ID, intended experience and current hypothesis into your test. After the test, update the evidence, decision and next check. If a feature gets approved for production, preserve the assumptions it depends on. That way, when the same feature shows up in the [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|health check]], the team can see why it was chosen instead of starting the discussion over.

### 3. The 3-Step Micro-Framework

Each phase has three steps. Start in order so each builds on the previous one. Go back when you learn something that changes an earlier assumption.

1. **Concept Guardrail**: Read & Understand. **Output:** Learn the core design principle and failure mode

2. **Stress-Test Audit**: Analyze & Evaluate. **Output:** Complete the audit table and run the Red Flag diagnostic test

3. **Spec Sheet Entry**: Extract & Document. **Output:** Copy the updated Markdown block, decisions and open questions to your vault


#### Step 1: Read the Concept Guardrail

Read the design problem and the conditions under which it can show up. Two mechanics might compete for the same input or demand attention in different places.

#### Step 2: Complete the Audit & Run Diagnostics

Fill out each audit table using your own mechanics. Use the **Red Flag Warning** to identify where you need more information. You can copy the table into Obsidian or another Markdown editor.

- A red flag is an alert, not a diagnosis. Record the risk, the evidence you have and how you will investigate it. Choose a resolution candidate, defer it with a reason, or set up a test. A checked box does not prove that the problem has been fixed.

#### Step 3: Copy the Spec Sheet Entry

Copy the modular Markdown block at the end of each phase into your notes. By Phase 5 you have a first preproduction brief, with assumptions and decisions you can test. It is not a technical specification or proof that the game will work.

### 4. Protocol: How to Handle a Red Flag Warning

Don't ignore a red flag or postpone it with "I will figure it out during coding." Write down what could go wrong and how costly it would be to find out later. Some risks can be accepted, others need a prototype or a different rule.

These three options are useful starting points. Choose a combination or record why the risk needs to stay open.

|**Action Path**|**Operational Meaning**|**When to Use It**|
|---|---|---|
|**A. Apply Systemic Rule**|Propose a rule that resolves the clash, such as a camera transition or AI protection during map view. Test its effect.|When both mechanics serve the player fantasy and their interaction needs work.|
|**B. Revert to Convention**|Test a more familiar approach, such as standard movement or a conventional minimap.|When novelty on a secondary feature adds learning cost without enough benefit.|
|**C. Cut to MVG**|Move the mechanic out of the first prototype scope if the test can still answer its question. Record the dependency and when to revisit it.|When an expensive feature is not required to test the hypothesis.|

### 5. Recommended Execution Flow

1. **Set aside 60 to 90 minutes** for a first pass if that fits your project. Do not rush a problem that needs more investigation.

2. **Open your notes** beside the workbook so you can keep a separate version of the audit.

3. **Work through Phases 1 to 5.** Copy your entries into a single document named `[Project Name] - Concept Stress-Test Brief`. Revisit earlier entries when a decision changes.

4. **Check the brief.** Before writing prototype tasks, confirm that the scope includes everything needed to answer the current questions.

## Quick worksheet: make a concept testable

Choose one promise that would make you reconsider the pitch if it failed. Keep this record beside the prototype, not buried in a large design brief. The following is a smaller starting point for the full phases below.

```markdown
### Concept test card
- Player promise:
- Required player decision:
- Information and actions required:
- Risky assumption:
- Prototype and representative situation:
- Functional checks:
- Evidence to collect:
- What would support or challenge the assumption:
- What the test cannot establish:
- Decision after the test:
- Owner and next test:
```

**Using this worksheet:** Use the card for one risky assumption. Transfer the relevant phase findings into the corresponding master section. If the same risk appears in several phases, keep one decision and validation record and reference its ID from the other sections. Record the test result as Pending until the test occurs. For fields that don't apply, write Not applicable and a short reason. Use Unknown for missing information, Pending for work not yet performed and a link for information already recorded elsewhere. On a small project, keep the card as the working record and expand only when the decision needs it.

**Worked example: Marsh Warden.** Following the [[Game Design/Workbooks & Tools/Ideation & Discovery/Unfiltered Ideation & The Context Dump#Quick worksheet: turn an idea into a question\|idea card]], compare two versions of the same crossing. In A, clues show how the creature reacts to sound. In B, the same clues include a recommended lure placement. Keep tool range, creature movement, layout and controls unchanged.

| Before testing | Example |
|---|---|
| Decision | Should the tracker recommend a placement or communicate behavior? |
| Functional check | The same lure draws the grazer in both versions |
| Success evidence | Player predicts what the creature will do, chooses a placement and explains the result |
| Challenge | A revealed placement leads to completion without understanding |
| Transfer check | Try a different crossing without a suggested placement |
| Limit | This test cannot tell us whether a full campaign retains players |

Choose the version and the interpretation in advance. If neither provides readable information, test the feedback before deciding whether the fantasy works. If both work, consider the different player experiences rather than declaring the fastest completion the winner. Use [[Game Design/Playtesting Iteration and Evidence/Prototype Validation#Copy-ready prototype test card\|the prototype test card]] and [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses#Write a testable prediction\|the prediction worksheet]] to prepare the actual session.

When a playable build exists, unresolved questions and observed problems go to [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook#Quick worksheet: turn a symptom into a decision\|the health check worksheet]].

## Phase 1: Unpacking the Raw Pitch (Deconstruction)

### Step 1: Concept Guardrail

A pitch like "Battlezone meets Satisfactory with dynamic base building" tells us what inspired the idea, but not what the player actually does. First, separate the features by the job they serve.

Not every item on a feature list serves the same purpose. Sort the ideas into three tiers so you can reason about what they contribute. Some games have several equally important loops. The categories are tools, not a fixed architecture.

1. **The Core Genre Engine (The 30-Second Loop):** The actions and rules the player returns to, such as aiming, driving, shooting or selecting units. For this exercise, 70% of active play is an example focus target, not a required percentage. Pick a useful time window for your game. A greybox, a rough playable space built with simple geometry, can isolate an interaction if you include the systems it depends on.

2. **Supporting / Enabling Loops:** Systems that create context, resources or progression for the main interaction. Factory belts could supply tank shells, base turrets could protect the spawn and a tech tree could unlock heavy vehicles. Some enabling systems are essential even when they occupy little active playtime.

3. **Cosmetic & Flavor Elements:** Presentation or customization that may not change the core rules, such as vehicle paint, destruction effects or lore entries. They can still contribute to the intended experience and may affect readability. Don't assume they have no value.

> Not sure which genre bucket your mechanics belong to? Consult the [[Game Design/Genre Dissection/Genre Glossary\|Genre Glossary]] to compare genre conventions, primary mechanics and typical supporting loops before filling out your audit table.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Take your raw "word vomit" pitch document.

2. List every single mechanic, system, camera perspective, and feature you envisioned into the table below.

3. Estimate active time over a defined scenario. For each item, ask whether removing it changes the intended interaction. Record indirect dependencies and simultaneous actions separately. Overlapping activities can add up to more than 100%, so don't force them to total 100 unless you are using exclusive categories.

#### Phase 1 Audit Table (Case Study Example: FPS / RTS / Automation Hybrid)

|**Pitch Element / Mechanic**|**System Category**|**Est. Playtime %**|**Essential to 30s Loop?**|**Associated Genre**|
|---|---|---|---|---|
|First-person vehicle piloting & direct combat aiming|**Core Engine**|50%|**Yes**|FPS / Vehicle Action|
|Top-down tactical squad selection & map ordering|**Core Engine**|25%|**Yes**|Real-Time Strategy (RTS)|
|Factory automation & resource conveyor belts|Supporting Loop|15%|**No** (Feeds Ammo/Units)|Factory / Automation|
|Base building & defensive turret placement|Supporting Loop|10%|**No** (Defends Factory)|Base Builder / Tower Defense|
|Custom vehicle paint jobs & cosmetic chassis skins|Cosmetic / Flavor|0%|**No**|Visual Customization|

The sample table uses exclusive, estimated active time categories, before any prototype has been built. Its two core rows total 75%. It does not trigger the example 60% threshold or the three-genre condition below. That does not establish that it works. The important risk is that the two core rows use different views and need attention during the same encounter. Phases 2 and 3 will explore that.

#### Red Flag Diagnostic 1.1: The Buried Core Engine

Use these two example warning conditions to examine the pitch. Adjust the thresholds for your project and record how you estimated active playtime.

- **Condition A (Divergent Focus):** Is your _Core Engine_ category responsible for **less than 60%** of estimated active playtime in the defined scenario? If activities overlap, use the union of time spent in core activities rather than adding overlapping durations.

- **Condition B (Tri-Engine Collision):** Does your _Core Engine_ category contain primary mechanics from **3 or more distinct genres** that require different camera angles or input schemes during the same representative interaction window (30 seconds in this example)?

> **DIAGNOSTIC STATUS:**
> 
> - If you answered **YES** to either condition, flag the risk that the main loop is hard to identify or that concurrent actions compete for attention. Test whether players understand what to do and when. The threshold is an investigation prompt, not evidence of failure.
>     

#### Resolution Protocol for Red Flag 1.1

If Red Flag 1.1 is triggered, use an option below to clarify the main loop, or document why multiple loops need to remain central.

##### Protocol A: The Primary Anchor Assignment (Recommended)

Picking one primary anchor can make a prototype easier to reason about. In this example, make FPS the focus and use strategy and automation to support it. If the appeal relies on all three interacting, retain them in the test and investigate how the player transitions between them.

- _Before (risk to investigate):_ roughly equal attention to FPS, RTS and automation, around a third each.

- _Candidate revision:_ FPS is the anchor (70%), RTS commands support it (20%), and automation runs in the background (10%). These are hypothetical estimates, not measured playtime.

##### Protocol B: The 30-Second Gray-Box Isolation Test

Imagine a small greybox with no decorative environment and no unnecessary systems. For this pitch, test the direct combat action in a small space first.

1. Place a controllable vehicle and two enemies in the test space. Use a simple ground plane if terrain is not part of the question.

2. Observe aiming, firing, repositioning and recovery. Which parts of that interaction make the player's choices matter?

3. Test whether the action is useful and readable within a representative engagement. If it fails, investigate the cause. Do not remove a supporting system if the experience requires it. A tank that is supposed to rely on resupply needs a stand-in for resupply.

### Step 3: Spec Sheet Entry

Copy the block into your notes with your current assumptions, decisions and questions.

```markdown
### Phase 1: Concept Deconstruction
- **Working Title:** 
- **Primary Anchor Genre (Core Engine):** 
- **The 30-Second Core Loop (representative interaction):**
- **Supporting Systems (Secondary Loops):**
  1. 
  2. 
  3. 
- **Explicit Non-Essential List (features and reasons):**
  -
- **Risk / open question:**
- **Candidate decision and alternatives:**
- **Evidence or assumption:**
- **Owner / consulted disciplines:**
- **Prototype or playtest with pass criteria:**
- **When to revisit:**
```

## Phase 2: Player Fantasy & Motivation Alignment

### Step 1: Concept Guardrail

Start with the player fantasy, the role, capability or experience the game is trying to support. You might want players to feel like skilled frontline pilots, commanders making decisions about territory or engineers optimizing a factory. Those are possible goals, not universal reasons people choose an FPS, RTS or automation game. [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS Model]] offers a separate perspective on motivation, and [[Game Design/Frameworks & Models/Emotioneering Model/Defining Emotional Objectives in Game Design\|Defining Emotional Objectives in Game Design]] can help express an experience goal in testable language.

One risk in a hybrid is **Cognitive Discord**, the workbook's name for demands that conflict in timing, attention or thinking style. Different demands can also create interesting pressure when the player has ways to manage them.

If the player needs to line up a precise shot while a factory belt far away has jammed, both systems might compete for their attention. That can produce tension if they have meaningful ways to prioritize, or frustration if they cannot respond. Map the demands, then test what happens.

> For a way to explore the relationship between genre conventions and possible player motivations, read [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|The Player Fantasy Motivation Framework]]. Look for where the intended experiences put different demands on the player.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Look at the mechanics you categorized in Phase 1.

2. Write the **player fantasy** each mechanic is intended to support. Treat it as a hypothesis until you have evidence.

3. Define the **Pacing Mode**, or how quickly a decision needs to be made, and the **Cognitive Attention Profile**, or what the player needs to pay attention to. Record when the demands overlap.

#### Phase 2 Audit Table (Case Study Example: FPS / RTS / Automation Hybrid)

**Frontline Ace**

- **Intended motivation (hypothesis):** Execution mastery, excitement
- **Associated Genre:** First-Person Action
- **Required Pacing Mode:** High-Urgency Real-Time
- **Cognitive Attention Profile:** **Hyper-Local:** Crosshair, threats and nearby cover

**Field Commander**

- **Intended motivation (hypothesis):** Planning and command
- **Associated Genre:** Real-Time Strategy
- **Required Pacing Mode:** Medium-to-High Real-Time
- **Cognitive Attention Profile:** **Broad-Map:** Unit positions, routes and map threats

**Factory Engineer**

- **Intended motivation (hypothesis):** Optimization and system building
- **Associated Genre:** Factory Automation
- **Required Pacing Mode:** Low-Urgency / Reflective
- **Cognitive Attention Profile:** **Deep-Systemic:** Input/output rates and logistics

#### Red Flag Diagnostic 2.1: Cognitive Discord & Pacing Collision

Use these warning conditions as prompts. Adjust the thresholds to suit your project.

- **Condition A (Pacing Clash):** Does your core loop require **High-Urgency Real-Time** reactions in one system while requiring **Low-Urgency Reflective** planning in another _simultaneously_?

- **Condition B (Attention Split):** Does the player need to maintain **Hyper-Local** focus (aiming/dodging) and **Broad-Map** awareness (RTS commanding) without a pause or safety mechanism?

> **DIAGNOSTIC STATUS:**
> 
> - If you answered **YES** to either condition, flag the risk of competing attention demands. Test whether the player can prioritize, switch between tasks and recover from mistakes. Panic or frustration is a possible outcome, not a prediction about every player.
>     

#### Resolution Protocols for Red Flag 2.1

If Red Flag 2.1 is triggered, test one of these approaches or explain why the concurrent demands serve the design.

##### Protocol A: Temporal Separation (Phase-Based Pacing)

If players cannot manage both demands at once, try splitting the loop into alternating phases. Then test whether the change preserves the part of the hybrid you want.

- _Example Implementation:_

    - **Phase 1: Build & Automate (Low Urgency / Deep-Systemic):** Players construct bases, set up conveyor belts, and queue troop production with zero enemy attacks occurring.

    - **Phase 2: Battle & Direct (High Urgency / Hyper-Local):** The wave begins. Base building is locked or automated. Players focus on vehicle combat and commanding field troops. Watch whether the command layer still competes for attention.

##### Protocol B: Cognitive Abstraction (Automation & Delegation)

If both activities need to operate in real time, try reducing the amount of intervention needed for the secondary task. Delegation, simpler controls or better information can help. Check whether the player loses a decision they wanted to make.

- _Example Implementation:_

    - Test an **Auto-Logistics AI** or a simpler rule that maintains basic ammo delivery during combat unless overridden. Measure whether the player can still understand a supply problem and decide when to intervene.

### Step 3: Spec Sheet Entry

For the example, the team could test whether the player can command troops while fighting. Build two versions of one encounter. In A, commands and factory repairs are available during combat. In B, build and repair happen between waves and a limited command set is available during combat. Hold enemy demands and objectives constant where practical.

Observe missed threats, abandoned tasks, time spent in each mode and what participants say they were trying to do. Neither version is automatically better. Choose based on the intended fantasy, not just the fewest errors.

Record the intended fantasy, pacing choice and remaining uncertainties in the template.

```markdown
### Phase 2: Player Fantasy & Motivation Alignment
- **Primary Fantasy (The Anchor):** 
- **Intended Psychological Drive (hypothesis):** 
- **Pacing Structure:** [ ] Phase-Based (Build then Fight) | [ ] Real-Time with Pauses | [ ] Fully Real-Time with AI Delegation | [ ] Other
- **Attention Conflict Resolution Strategy:** 
  - *When in combat, secondary systems are handled by:*
- **Risk / open question:**
- **Candidate decision and alternatives:**
- **Evidence or assumption:**
- **Owner / consulted disciplines:**
- **Prototype or playtest with pass criteria:**
- **When to revisit:**
```

## Phase 3: Hybridization & Collision Matrix

### Step 1: Concept Guardrail

Combining systems can create interactions that help each other or get in each other's way. The question is what happens when the player actually uses them together.

**Systemic Friction** is a conflict between demands, rules or interfaces. An FPS might ask the player to watch a narrow view for threats while an RTS interface asks them to monitor units across a map. A player can manage both if the game supports attention switching, priorities or delegation. Identify what information or action becomes unavailable.

Map the interactions, then propose a rule you can test. Do not confuse a solution on paper with a resolved problem.

> Read [[Game Design/Genre Dissection/The Hybridization Collision Matrix\|The Hybridization Collision Matrix]] for examples of perspective clashes, input overlaps and state vulnerabilities.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Map out the points where mechanics from different genres touch or overlap in your design.

2. Categorize each **Conflict Type**, such as perspective, input, spatial information or resources. One interaction may have more than one type.

3. Draft a **Systemic Rule** you think may resolve it. Identify what you need to observe to judge the result.

#### Phase 3 Audit Table (Case Study Example: FPS / RTS / Automation Hybrid)

**Direct Combat vs. Map Command**

- **Conflicting Genre Rules:** Direct combat uses a local aiming view, while the RTS example uses an overhead map.
- **Conflict Type:** Perspective / Camera
- **Impact on Player Experience:** Player feels blind to overall battle while driving, or blind to incoming threats while commanding.
- **Proposed Systemic Rule:** **Possession Camera:** Try a zoom transition into map view or double-click a unit to return to a cockpit.

**Player State During Map View**

- **Conflicting Genre Rules:** RTS mode uses the inputs that previously controlled the tank.
- **Conflict Type:** Avatar Vulnerability
- **Impact on Player Experience:** Player's tank gets destroyed while they are busy giving orders to squad B on the map view.
- **Proposed Systemic Rule:** **Local AI Guard Duty:** Test a defensive autopilot while the player commands units.

**Manual Combat vs. Factory Logistics**

- **Conflicting Genre Rules:** Combat consumes ammo, while the factory requires belts to deliver ore.
- **Conflict Type:** Loop / Resource
- **Impact on Player Experience:** Player runs out of ammo mid-fight because supply belts weren't manually hooked up to ammo depots.
- **Proposed Systemic Rule:** **Standardized Supply Drops:** Route factory belts to depots and test tanks reloading when they drive nearby.

#### Red Flag Diagnostic 3.1: The Unresolved Mechanical Contradiction

Use these warning conditions to identify possible interaction risks.

- **Condition A (Perspective Lockout):** Does entering the interface or view for System A render the player **completely blind** to catastrophic failures in System B?

- **Condition B (The Sitting Duck):** Does operating a strategic or management menu leave the player's physical avatar in the game world completely undefended and stationary in real-time?

> **DIAGNOSTIC STATUS:**
> 
> - If you answered **YES** to either condition, flag the possibility of a conflict between information, controls and vulnerability. Check whether players understand the risk, can mitigate it and whether the vulnerability serves the intended experience.
>     

#### Resolution Protocols for Red Flag 3.1

Consider one of these three possible solutions. Compare the effects on gameplay, implementation cost and the risk you are trying to resolve.

##### Protocol A: The Possession & Autopilot Hand-Off (Recommended for Perspective Clashes)

Unprotected avatars can be an intentional risk, but they can also discourage the interface you want the player to use. If players cannot anticipate or manage that risk, test a hand-off rule.

- **Candidate rule:** An AI takes control of the vehicle while the player is in RTS view, such as holding position or defending an area. Define what it can do, when control returns and what the player sees. Work with engineering on the implementation. Test exploit cases, especially if switching modes can be used to avoid damage.

##### Protocol B: Physical Terminal Tethering (Contextual Safety)

If you want command decisions to happen in a protected place, try physical terminals. This can also reduce the need for autopilot AI. Travel time and access restrictions become part of the design.

- **Candidate rule:** Allow RTS commands when the player docks at a bunker or deploys a stationary Command Rig. Decide how safe the location actually is and how a threatened player can leave.

##### Protocol C: Picture-in-Picture / Tactical HUD Overlay

Instead of switching cameras, try an overlay on the primary view. Check whether the map hides the threat information and whether inputs still do what the player expects.

- **Candidate rule:** Keep the FPS camera open and show a semi-transparent tactical map when requested. Use quick menus to issue basic orders. Test whether the player can read incoming threats, close the overlay and return to combat without losing control.

### Step 3: Spec Sheet Entry

For the camera hand-off, test the following cases with both the proposed protection rule and an unprotected baseline.

| Situation | Question |
|---|---|
| Switch to map view while under fire | Can players notice the danger and return to control? |
| Switch repeatedly during a single attack | Does the transition create an unintended way to cancel damage or bypass a commitment? |
| Vehicle moves during autopilot | Is the return location and orientation understandable? |
| Vehicle is destroyed while in map view | Does the game communicate the state and provide an intended recovery path? |
| Player attempts a command during transition | Is the action handled consistently, and is rejected input communicated? |

These are design cases to discuss with engineering and QA. They are not proof that autopilot is the right solution. [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK Model]] provides questions about consistency, intentional actions and timing.

Record the candidate interaction rules and the tests you need to run. Leave unverified decisions open.

```markdown
### Phase 3: Hybridization & Collision Rules
- **Primary Perspective Clash Identified:** 
- **Camera Transition Rule:** [ ] Full Camera Switch | [ ] Picture-in-Picture Overlay | [ ] Physical Terminal Only | [ ] Other
- **Avatar Protection Protocol (or intentional vulnerability):** 
- **Resource Line Integration Rule (How secondary systems feed the core):**
- **Risk / open question:**
- **Candidate decision and alternatives:**
- **Evidence or assumption:**
- **Owner / consulted disciplines:**
- **Prototype or playtest with pass criteria:**
- **When to revisit:**
```

## Phase 4: The 80/20 Innovation Budget

### Step 1: Concept Guardrail

An **Innovation Budget** is a Crafting Play heuristic for managing novelty. Players use prior experience to understand a new game, but not everyone knows the same conventions. Every unfamiliar control, rule or interface might add learning or production cost.

Changing controls, camera, UI and the core loop at once can make it hard to identify why players are struggling. Novelty may be worth the cost if it serves the experience. Test which unfamiliar element actually causes difficulty.

The **80/20 Rule** is a starting heuristic, not a universal formula. Try keeping most lower-value systems recognizable and spending more of your learning and production budget on features that distinguish your game. A complex camera change may cost far more than four small UI changes. Record the reason for each decision instead of counting features as equally expensive.

> Before breaking a familiar convention, work out what purpose it serves. Read [[Game Design/Genre Dissection/The Convention Subversion Framework\|The Convention Subversion Framework]] for ways to introduce unfamiliar rules without losing readability.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. List the main interaction systems, such as controls, camera, UI, economy and combat.

2. Describe a convention that your intended players might know. There may be several useful alternatives.

3. State whether you intend to keep, change or replace it.

4. Estimate the learning, implementation and testing risk of each change. State what evidence or assumptions you used.

#### Phase 4 Audit Table (Case Study Example: FPS / RTS / Automation Hybrid)

|**Game System**|**Familiar reference pattern**|**Your Planned Approach**|**Estimated innovation risk**|
|---|---|---|---|
|**Controls & Movement**|WASD + Mouse Aim for vehicles|**Keep Standard:** Use familiar FPS vehicle controls for this audience.|Low|
|**Command System**|RTS drag-box selection & map pings|**Innovate (Core Twist):** Instant physical possession of any unit on the field.|High|
|**Economy / Crafting**|Gather ore -> refine -> build units|**Innovate:** Satisfactory-style physical conveyor belts feeding ammo to frontline bunkers.|High|
|**UI & HUD**|Minimap bottom-right, health bottom-left|**Innovate:** Diegetic 3D hologram terminal that pops up in front of the player's tank.|High|
|**Win Condition**|Destroy enemy base|**Keep Standard:** Annihilate the enemy HQ structure.|Low|

#### Red Flag Diagnostic 4.1: The Unreadable Design Warning

Use these example warning conditions to identify risks.

- **Condition A (Over-Innovation):** Do you have "Innovate" or "High Risk" listed for **three or more** foundational systems?

- **Condition B (Control Subversion):** Does the player need to relearn movement or camera control while also learning unfamiliar game rules? Consider the supported devices and audience.

> **DIAGNOSTIC STATUS:**
> 
> - If you answered **YES** to either condition, flag a learning or implementation risk. Three novel systems are not necessarily too many. Run a first-use playtest and watch for misinterpreted controls, missed information or attention conflicts.
>     

#### Resolution Protocols for Red Flag 4.1

If Red Flag 4.1 is triggered, consider the following options and check whether they improve readability without removing what distinguishes the game.

##### Protocol A: The Reversion to Standard (Protecting the Core Twist)

Identify the features that make the game worth playing. Consider reverting lower-value innovations to more familiar approaches. A familiar convention can still be wrong for your game, so test the result.

- _Example Fix:_ Compare the custom diegetic 3D hologram UI with a 2D tactical HUD, perhaps using a bottom-right minimap. Diegetic UI is interface information presented as part of the game world. The player is already learning a new mechanic. Test whether a familiar UI makes that easier.

##### Protocol B: The Familiar Interface Bridge

If a complex system is important to the game, consider an interface players can learn from familiar actions. Check device access and whether the intended audience recognizes the pattern.

- _Example Fix:_ If your economy uses complex factory conveyor belts, try placing them using a familiar build menu and drag-and-drop interaction. A radial menu could be another option for a controller. They are different interface patterns. Compare them against device access and the placement task.

### Step 3: Spec Sheet Entry

Change one unfamiliar interface at a time where possible. For example, compare the holographic command interface with a 2D tactical overlay using the same command set. Give a new player the task of sending a squad to defend a location. Watch whether they can locate the command, use it correctly and return to combat.

If both interfaces work, choose based on the intended experience, accessibility and production cost. If neither works, the problem may be the command interaction rather than its presentation. [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] and [[Game Design/Frameworks & Models/DORK Model/Navigating Genre Conventions\|Navigating Genre Conventions]] can help frame that question.

Copy the block into your notes after deciding which innovations to test, retain or defer.

```markdown
### Phase 4: Innovation Budget (80/20 Rule)
- **The 20% Core Subversion (distinctive choices, heuristic):** 
- **The 80% Familiar Foundation (Conventions we plan to keep):**
  - *Controls:* 
  - *UI / HUD Layout:* 
  - *Objective / Win State:* 
- **Cut Innovations (Ideas we loved but reverted to standard for legibility):**
  1.
- **Risk / open question:**
- **Candidate decision and alternatives:**
- **Evidence or assumption:**
- **Owner / consulted disciplines:**
- **Prototype or playtest with pass criteria:**
- **When to revisit:**
```

## Phase 5: Minimum Viable Genre (MVG) Scope Stress-Test

### Step 1: Concept Guardrail

Interactions can increase production work in any game. Adding base building to an FPS can affect enemy routing, collision, cover, weapon balance and how the player reads the encounter. Even a new weapon in a single-genre game can affect many other systems.

If two sets each have three systems, there are 3 × 3 = 9 possible cross-set pairings. That is a count of pairings to consider, not an estimate that nine units of work are required. Some systems never interact. Other interactions depend on state, content or additional systems.

The **Minimum Viable Genre (MVG)** is the smallest prototype that can answer your current question about how the genre elements work together. It might need one unit, one resource and one enemy, or several of each to test the decisions that matter. A greybox test of combat can omit decorative content, but a test of multiplayer coordination needs participants or a meaningful stand-in.

> The [[Game Design/Genre Dissection/The Genre Execution and Scoping Blueprint\|Genre Execution and Scoping Blueprint]] discusses production risk, dependencies and scope. Count possible interactions to identify risks, not to calculate labor without evidence.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Bring the system list from Phase 1 and the candidate rules from Phases 2 and 3.

2. Compare the full concept with the minimum needed to test your current hypothesis. Include any dependencies it needs to behave meaningfully.

3. Work with engineering to identify technical unknowns, such as network synchronization, navigation around player-built geometry or procedural generation. Do not assign risk solely by feature name.

4. Mark each item **Keep (MVG)**, **Trim**, **Defer (Post-Validation)** or **Cut**. Record what is lost or assumed when a feature is simplified, and agree on the conditions for revisiting it.

#### Phase 5 Audit Table (Case Study Example: FPS / RTS / Automation Hybrid)

| **System / Feature** | **Full Dream Vision** | **Minimum Viable Prototype (MVG)** |
| --- | --- | --- |
| **Playable Vehicles** | 12 custom chassis types with upgrade trees | 2 distinct classes (1 Light Scout, 1 Heavy Tank) |
| **Resource & Factory** | 15 resource types, complex logistics belts | 1 resource (Ore) feeding a central automatic ammo depot |
| **Enemy AI & Factions** | 3 asymmetric AI factions with tech trees | 1 basic wave-spawner with simple "Attack HQ" pathfinding |
| **Multiplayer / Co-op** | 4-player online co-op with dedicated servers | Single-player local offline sandbox testbed |
| **Base Building** | Modular walls, power grids, and custom turrets | Pre-placed turret pads where player deposits Ore |

| **System / Feature** | **Estimated tech risk** | **Scope Action** |
| --- | --- | --- |
| **Playable Vehicles** | Low | **Keep (MVG)** |
| **Resource & Factory** | Medium | **Trim to MVG** |
| **Enemy AI & Factions** | Medium | **Trim to MVG** |
| **Multiplayer / Co-op** | **Critical** | **Defer to Post-MVG** |
| **Base Building** | High | **Trim to MVG** |

#### Red Flag Diagnostic 5.1: Multiplicative Scope Explosion

Use these example warning conditions to identify risks.

- **Condition A (The Multiplayer Trap):** For solo developers or student teams: Are you attempting to build online multiplayer in your initial prototype alongside multi-genre mechanics?

- **Condition B (Content Overload):** Does the first prototype contain more than two playable classes, more than one resource or more than one enemy type? If yes, explain why each is necessary. These are sample budgeting prompts, not hard limits.

- **Condition C (High-Risk Tech Dependency):** Does your core loop rely on high-risk technical hurdles (e.g., dynamic AI pathfinding across real-time player-deformable terrain) before you have tested whether the core interaction supports the intended experience?

> **DIAGNOSTIC STATUS:**
> 
> - If you answered **YES** to any condition, flag a possible scope or feasibility risk. Discuss what is required to test the hypothesis, which dependencies are uncertain and what the team can support. A count alone does not establish viability.
>     

#### Resolution Protocols for Red Flag 5.1

Consider these scope reductions when they preserve the question you need to answer. Agree on feasibility, dependencies and timing with engineering and production before making the decision.

##### Protocol A: The Single-Player Quarantine

For a small team, isolating a mechanic locally can avoid networking work that is not necessary for the current test. If cooperation, competition, trust, latency or synchronization is the feature being tested, include multiplayer at the earliest useful point.

- **Candidate approach:** Test the solo FPS/RTS/automation interaction in an offline greybox if that answers the question. Plan a technical spike for networking if the final experience depends on it. Consult engineering early so temporary assumptions do not hide a dependency.

##### Protocol B: The 50% Abstraction Rule

Use a simpler representation when it preserves the behavior you are trying to test. The 50% label is a reminder to cut unnecessary complexity, not a measured target. If physical conveyor routing is the core decision, the prototype needs to represent it.

- **Example Implementation:** Instead of building 3D conveyor belts that physically carry items along splines across your base (Satisfactory-style), replace them in the prototype with an **Instant Resource Counter** that generates +1 Ammo every 5 seconds when an Ore Extractor is active. Test whether resupply and combat produce the intended decisions before building physical belt routing. If belt placement is the central decision, the simplified counter cannot answer that question.

##### Protocol C: The "One of Each" Rule

Use the following limits as a starting example. Add more content or agents when the hypothesis requires variety or interaction.

- **1** playable character or vehicle.

- **1** enemy type.

- **1** resource type.

- **1** small greybox map.

- If a reduced test fails, investigate whether the interaction is weak or whether the prototype removed something needed to make it meaningful. Extra content can sometimes be necessary to test a strategic choice.

### Step 3: Spec Sheet Entry

For this pitch, a useful MVG might contain a controllable tank, two selectable squad units, a resupply depot and one basic enemy wave in a small map. That is more than one unit because the point is to examine the connection between commanding and direct combat.

The design question is whether issuing orders improves the player's tactical options without making the tank feel unusable. Resource delivery can be a simple timed counter for the first test. If the prototype later needs to test factory routing, build a second representation with a meaningful belt choice. Neither test establishes whether a four-player networked version is feasible.

When the team agrees on a testable scope, copy the block. Record the hypothesis, dependencies and criteria for changing scope.

```markdown
### Phase 5: Minimum Viable Genre (MVG) Scope
- **MVG Core Loop Goal (question the prototype must answer):** 
- **The "One of Each" Prototype Feature Set (adjust to the test):**
  - *Playable Unit(s):* 
  - *Resource System:* 
  - *Enemy Type:* 
- **Deferred High-Risk Tech (Reason deferred and conditions for revisiting):**
  1. 
  2. 
- **Explicit Cut List (features omitted and why):**
  -
- **Risk / open question:**
- **Candidate decision and alternatives:**
- **Evidence or assumption:**
- **Owner / consulted disciplines:**
- **Prototype or playtest with pass criteria:**
- **When to revisit:**
```

## Master Deliverable: The Complete Preproduction Brief

### How to Synthesize Your Results

Copy the master brief below once you have recorded the five phases. Use one decision and validation record per unresolved risk, not just one for the entire project.

This **Preproduction Brief** records the current design hypothesis, key interactions, scope decisions and open questions. Update it when evidence changes the plan. Once work moves into production, the [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check Workbook]] can help investigate problems in the playable build.

```markdown
# [Project Working Title] - Concept Stress-Test Brief

> **Status:** Preproduction / Concept Validation  
> **Author:** [Developer / Team Name]  
> **Primary Reference Triad:** [Game A] + [Game B] + [Game C]

---

## 1. Concept Deconstruction
- **Raw Pitch:** 
- **Primary Anchor Genre (Core Engine - estimated playtime, if useful):** 
- **The 30-Second Core Loop (representative interaction; adapt duration):** 
- **Supporting / Enabling Loops:**
  1. 
  2. 
- **Non-Essential / Cosmetic Elements:** 

---

## 2. Player Fantasy & Motivation Alignment
- **Primary Player Fantasy:** 
- **Intended Psychological Driver (hypothesis):** 
- **Pacing Profile:** [ ] Phase-Based | [ ] Real-Time with Pauses | [ ] Real-Time with AI Delegation | [ ] Other
- **Attention Conflict Resolution Strategy:** 

---

## 3. Hybridization & Collision Rules
- **Primary Systemic Collision (if applicable):** 
- **Camera Transition Rule:** [ ] Full Camera Switch | [ ] Picture-in-Picture | [ ] Terminal Only | [ ] Other
- **Avatar Protection Protocol (or intentional vulnerability):** 
- **Resource / Supply Pipeline Integration Rule:** 

---

## 4. Innovation Budget (80/20 Rule)
- **The 20% Core Subversion (distinctive choices, heuristic):** 
- **The 80% Familiar Foundation (conventions kept, heuristic):**
  - *Controls & Inputs:* 
  - *UI & HUD Layout:* 
  - *Objective / Win State:* 
- **Cut / Reverted Innovations (Reverted for legibility):** 

---

## 5. Minimum Viable Genre (MVG) Scope
- **MVG Core Loop Objective (question the prototype must answer):** 
- **"One of Each" Prototype Feature Set (adjust to the test):**
  - *Playable Unit / Character:* 
  - *Resource System:* 
  - *Enemy Type:* 
  - *Map / Environment:* 
- **Deferred High-Risk Tech (Reason deferred and conditions for revisiting):** 
- **Explicit Cut List (features omitted and why):**

## 6. Decision and Validation Record
*Repeat for each distinct risk. Reference the same ID from the relevant phase and the Living Context Brief.*
- **Decision ID / affected phase:**
- **Risk / open question:**
- **Candidate decision and alternatives:**
- **Evidence or assumption:**
- **Owner / consulted disciplines:**
- **Prototype or playtest with pass criteria:**
- **When to revisit:**
```

## Example Decision Record

This is a filled-in example for the fictional FPS, RTS and automation pitch. The test has not been run. The results and the decision remain open.

| Field | Example entry |
|---|---|
| Risk | The player stops issuing squad orders because they cannot defend their tank while using the tactical map. |
| Candidate decision | Test a limited hold-position autopilot against the unprotected baseline. Also consider terminal-only command access or a tactical overlay. |
| Evidence so far | Concept analysis only. No playtest results yet. |
| Owner and consultation | Design owns the intended hand-off behavior and test question. Engineering evaluates controls and state transitions. QA helps reproduce edge cases. Production coordinates the timebox. |
| Prototype | One greybox encounter with a tank, two squads, a resupply point and an enemy wave. |
| Evaluation | Observe map usage, unintentional damage during map view, order completion and whether players understand when control returns. Ask participants what happened and why. |
| Pass criteria | For this test, players can issue the intended order and return to direct control in the supported scenarios without unexplained failures. Compare whether autopilot changes the tactical cost of switching and introduces unintended exploits. Set a more specific target after the baseline. |
| Decision and review | Pending. Revisit after the comparison, and before committing to networked implementation. |

## Worked Example: Marsh Warden Concept Stress-Test Brief

Carry MW-01 from the Living Context Brief into a focused concept investigation. This fictional brief records a proposed test, not a validated concept or a production approval.

| **Field** | **Current record** |
|---|---|
| Concept deconstruction | Observe a reed grazer, place a sound lure, interpret its reaction and choose a crossing. |
| Player fantasy | Feel like a capable field specialist; interpreting behavior is part of the intended challenge. |
| Hybridization and collisions | No genre collision established. Investigate whether a placement recommendation competes with observation. |
| Innovation budget | Preserve readable tool controls and feedback. Investigate the observation-driven decision rather than adding a tracking upgrade tree. |
| Minimum Viable Genre | One representative crossing, a grazer, a lure and two otherwise comparable recommendation conditions. Add an unfamiliar crossing for transfer. |
| Decision ID | MW-01; retain the idea card and its original intent. |
| Evidence | Concept hypothesis only; no test results supplied. |
| Evaluation | Verify identical lure behavior, then record predictions, placements, crossing outcomes and explanations. Check whether players can reason independently without a recommendation. |
| Owner and disposition | Design owns the question; engineering and QA support a credible fixture. Ready to plan the test, subject to functional prerequisites. |
| Deferred scope | Tracking upgrades and broader content expansion; revisit only if evidence warrants them. |

The brief doesn't need to invent a secondary genre, a camera conflict or an economy just to fill every section. Mark those fields Not applicable or Unknown with a reason. Keep the earlier tank example as a separate illustration of a genuine hybridization risk.

## Decide what can enter pre-production

A promising concept and a production-ready concept are not the same decision. Use the following record after the five phases to make unresolved assumptions visible.

| Assumption | Evidence needed | Result | Decision |
|---|---|---|---|
| Scavenging creates a reason to risk a rescue | Players voluntarily weigh supplies against rescue opportunities | Not tested | Prototype |
| Rescue requires a large persistent world | Test a single location with the same tradeoff | Tradeoff worked in one location | Defer world expansion |

- [ ] Each major promise has a playable test or a documented reason it cannot yet be tested.
- [ ] Dependencies that could invalidate the concept have an owner.
- [ ] Expensive commitments are separated from reversible prototype decisions.
- [ ] A failed test has a defined consequence: revise, remove or investigate.

> [!TIP] Keep unresolved assumptions visible
> A polished concept brief can hide uncertainty. Keep the open decisions near the proposal rather than moving them into meeting notes the next reviewer may never read.

## Check that the prototype can answer the question

Carry the same MW-01 identifier from the Marsh Warden idea card into the test record. Before running a session, check whether the prototype represents the decision you intend to evaluate.

| Check | Marsh Warden example |
|---|---|
| Essential interaction | Observe a grazer, place a lure and choose when to cross |
| Controlled difference | Show a placement recommendation in B but not A |
| Functional prerequisite | The creature responds to the same lure in both versions |
| Evidence | Record prediction, placement choice, crossing outcome and explanation |
| Transfer | Offer an unfamiliar crossing without a recommendation |
| Decision rule | Preserve observation if the recommendation replaces the intended reasoning |

If the lure fails to work, that session cannot tell you whether the recommendation helps the player learn. Fix the functional problem and repeat the relevant comparison. If the feature works but players cannot interpret the creature's behavior, investigate feedback before concluding that the core fantasy is weak.

The output of this workbook is a scoped test plan and an explicit decision record, not a requirement to have solved every risk. Mark each risk as ready to test, blocked by a dependency, or deferred with a reason. After a test, record whether the evidence supports, challenges or cannot address the hypothesis. Only then decide whether to retain, revise or remove the proposal.

See [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration|controlled iteration]] and [[Game Design/Game Design Production and Collaboration/Feature Ownership and Decision Making|feature ownership]].

## Further Reading

Fullerton, Tracy (2024). [*Game Design Workshop: A Playcentric Approach to Creating Innovative Games*](https://www.routledge.com/Game-Design-Workshop/Fullerton/p/book/9781032607016). 5th edition. CRC Press.

Fullerton's book teaches a playcentric, iterative approach that includes player experience goals, prototyping and playtesting. This workbook is Crafting Play's own approach to evaluating hybrid genre concepts. Its named protocols and sample thresholds are not attributed to Fullerton.

When an assumption needs more than a rough test, use [[Game Design/Game Design Production and Collaboration/Prototypes and Vertical Slices\|prototypes and vertical slices]] to agree on what evidence would justify moving ahead. [[Game Design/Game Design Production and Collaboration/Milestones and Readiness Gates\|Milestones and readiness gates]] helps turn those findings into a review decision.

[[Game Design/World Design and Environmental Systems/World Topology and Spatial Organization\|World topology]] and [[Game Design/AI and NPC Behavior Design/Behavior Intent and Agent Roles\|agent roles]] help test assumptions about the world and its inhabitants before production.

## Move from the stress-test to a working experiment

Take the unresolved assumption and its decision ID into the [[Game Design/Workbooks & Tools/Pre-Production/Prototype Planning & Evaluation Workbook|Prototype Planning & Evaluation Workbook]]. That workbook establishes the artifact, relevant fidelity, functional prerequisites and evidence needed before increasing investment. Use the [[Game Design/Workbooks & Tools/Pre-Production/Systems & Dependencies Workbook|Systems & Dependencies Workbook]] when the assumption concerns several interacting rules, and the [[Game Design/Workbooks & Tools/Production & Maintenance/Playtest Planning & Iteration Workbook|Playtest Planning & Iteration Workbook]] when the test requires observing players. Keep the original risk and evidence criteria visible; don't replace them with a new question without recording why.

Return to the [[Game Design/Workbooks & Tools/Workbook Directory|Workbook Directory]] when a different design problem needs investigation.
