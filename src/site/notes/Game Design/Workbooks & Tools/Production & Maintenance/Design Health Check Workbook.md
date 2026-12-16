---
{"dg-publish":true,"permalink":"/game-design/workbooks-and-tools/production-and-maintenance/design-health-check-workbook/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Use these diagnostics to find the next test or decision. Thresholds and sample inputs are illustrative, not universal production standards. Record the build, evidence, target behavior, owner, review plan and acceptance test for each change.

## How to Use This Workbook

### 1. Purpose & Mindset: The Mid-Dev Reality Check

Use this workbook when a playable build isn't meeting the intended experience and you need to agree on what to fix next. It's for designers, producers and the people building the game together. Use [[Game Design/Core Mechanics and Systems Design/Balancing and Tuning Mechanics\|balancing and tuning]] when the rules work but their parameters produce the wrong relationships. [[Game Design/Level and Encounter Design/Playtesting and Iterating on Levels\|Level playtesting]] offers a record of spatial observations and competing explanations. [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes\|Diagnosis]] and [[Game Design/Playtesting Iteration and Evidence/Prioritizing Design Changes\|prioritization]] support the investigation and follow-up work. For a quest that technically completes but feels confusing, [[Game Design/Narrative and Quest Design/Narrative Playtesting\|narrative playtesting]] helps distinguish state defects from experience problems. If the problem concerns a puzzle, [[Game Design/Puzzle Design/Puzzle Playtesting\|puzzle playtesting]] can help identify whether the fault lies in the rules, clues or execution. If issues vary by generated layout or mission, use [[Game Design/Procedural Content Design/Seeds Randomness and Reproducibility\|reproducibility]] and [[Game Design/Procedural Content Design/Generation Validation and Repair\|generation validation]] to isolate the failing conditions. If the failure involves controls, navigation or presentation, [[Game Design/Game UX UI and Accessibility Design/Game Usability Testing\|usability testing]] can help isolate the problem before changing gameplay rules.

More content can help when the loop is working and players need variety. But if players can't read, control or understand the existing loop, more weapons and levels can make iteration slower and the problem harder to isolate. The [[Game Design/Workbooks & Tools/Ideation & Discovery/Unfiltered Ideation & The Context Dump\|Living Context Brief]] is worth revisiting if a team has lost track of which ideas were experiments and which were committed features.

Instead of debating whether a mechanic is cool, get the team watching the same playtest and agree what evidence would change your minds.

The mindset of this workbook is **surgical reduction**:

- Replace subjective opinions with **observable, symptom-based diagnostics** from live playtest sessions.
    
- Identify and strip away "dead-weight" mechanics that eat up engineering time for zero playtest gain.
    
- Resolve systemic friction between combined genres so the game is inherently satisfying before you expand the content pipeline.
    

### 2. Prerequisites: What to Bring to This Session

Before starting Phase 1, gather your mid-production materials. You do not need formal design documentation, just real observations from your project:

- **A Playable Build:** A prototype, vertical slice or alpha that lets you observe the actions under review. Ten to fifteen minutes may be enough for a short loop, but longer sessions may be needed for pacing or progression.
    
- **Playtest Observations:** Start with three to five testers if that's what you have. Treat the findings as formative observations, not a representative sample. Broaden the sample and test again when the stakes warrant it.
    
- **The "Pain List":** A list of features players consistently ignore or complain about, alongside the features your engineering and art teams spend the most time bug-fixing.
    
- **Core Reference:** Keep [[Game Design/Genre Dissection/Genre Dissection\|Genre Dissection]] open if you need to review how genre conventions act as structural scaffolding rather than rigid rules.
    

Before diagnosing a feature, check its earlier [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook\|concept stress-test]] notes if they exist. Identify which assumptions were tested and which became commitments without a test. Reuse the decision ID from the context brief, add the current build and observed behavior, then record what changed. If the fix creates a new problem, keep that evidence attached to the same decision rather than marking the issue resolved because the task is closed.

### 3. The 3-Step Micro-Framework

Every phase uses the same three steps. Work through the relevant phases in order when possible, but return to earlier questions when a new dependency appears.

1. **Concept Guardrail**: Read & Understand. Learn the core design rule and the trap to avoid. **Output:** A clear mental model of the failure state.

2. **Stress-Test Audit**: Analyze & Evaluate. Map your build's symptoms onto the audit table and run Red Flag tests. **Output:** An identified design flaw and recovery protocol.

3. **Spec Sheet Entry**: Extract & Document. Copy the finalized Markdown block directly to your project vault. **Output:** An actionable task list for your team.


### 4. Protocol: The 3 Recovery Action Paths

A **Red Flag Warning** is a reason to investigate, not an automatic diagnosis. Choose a recovery path after checking the evidence, then test the smallest reversible change that could address the issue.

**Path A: Isolate & Re-tune**

- **Operational Meaning:** Timebox a pass on the core controls, feedback and feel. Coordinate dependencies with production.
- **When to Use It:** When a mechanic is conceptually correct, but feels floaty, unresponsive, or dull to play in live sessions.
- **Team Consensus Rule:** _"We will test the core action before expanding it."_

**Path B: Mechanical Demotion**

- **Operational Meaning:** Convert a complex, active player task into an automated or passive background system managed by code.
- **When to Use It:** When a secondary feature forces players to multitask too much during high-stress combat moments.
- **Team Consensus Rule:** _"If players ignore this menu during combat, test whether automation preserves the intended decisions."_

**Path C: Surgical Cut**

- **Operational Meaning:** Completely excise a feature from the build and re-route its resource inputs directly to systems that are already working.
- **When to Use It:** When a feature takes massive programming/art time to maintain but adds almost no fun for the player.
- **Team Consensus Rule:** _"If a feature absorbs disproportionate time, evaluate value, dependencies and removal cost."_



## Quick worksheet: turn a symptom into a decision

Use this for one specific problem in a playable build. Don't start by listing features to cut. Start with the intended experience and the actual event. This record can be completed by a designer and reviewed with the relevant implementation owner.

```markdown
### Design health card
- Build and situation:
- Intended behavior:
- Observed behavior and evidence:
- Expected versus actual rule:
- Possible explanations:
- Smallest test to distinguish them:
- Proposed action and dependencies:
- Owner:
- Functional acceptance checks:
- Player experience check:
- Decision: Keep / Change / Investigate / Defer / Remove
- Remaining risks and follow-up:
```

**Using this worksheet:** Use the health card for one observed symptom or proposed cut. Keep a single decision record for each investigation, linking it from the relevant phase and master section. A proposed protocol is not an implemented fix; record actual acceptance and follow-up evidence separately. For fields that don't apply, write Not applicable and a short reason. Use Unknown for missing information, Pending for work not yet performed and a link for information already recorded elsewhere. On a small project, keep the card as the working record and expand only when the decision needs it.

**Worked example: Marsh Warden.** In an invented prototype session, a player places the sound lure behind a screen and the grazer moves away. The player believes the lure failed because the screen blocked their view. That observation is not evidence that the lure needs more range.

| Candidate cause | Check |
|---|---|
| Rule does not work | Verify creature response at known lure distances |
| Hidden result | Keep rules unchanged and add a consistent readable cue |
| Misunderstood tool | Ask the player to predict what happens before placement |
| Poor encounter layout | Compare a layout with a clear view of the creature |

Suppose the functional check passes. A plausible next test is a cue that communicates the creature's reaction without revealing the safest path. Design owns the intended information and behavior. Audio, UX and engineering determine how to implement a readable cue with supported settings. QA verifies predictable behavior and regressions. Use [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes#Copy-ready diagnosis worksheet\|the diagnosis worksheet]] to track competing explanations and [[Game Design/Playtesting Iteration and Evidence/Prioritizing Design Changes#Copy-ready decision record\|the decision record]] to record the action.

This is an illustrative investigation, not a real playtest finding. After the fix, rerun the task with comparable conditions and include a new crossing. When the milestone closes, carry only supported findings into [[Game Design/Workbooks & Tools/Post-Mortem/Design Autopsy Workbook#Quick worksheet: extract a lesson you can reuse\|the autopsy worksheet]].

## Close the decision, not just the task

Carry MW-01 from the concept stress-test into the health card. The original question was whether recommending a lure placement replaces meaningful observation. The current problem is that the player cannot see the creature's response. Don't treat that symptom as evidence that the recommendation is needed.

| Acceptance check | Marsh Warden example |
|---|---|
| Functional | The grazer responds to a valid lure placement according to the existing rules |
| Feedback | The response can be perceived using supported feedback settings |
| Player experience | The player can explain the response and chooses a crossing independently |
| Transfer | The player interprets behavior on an unfamiliar crossing |
| Regression | The cue does not reveal the safest route or change the lure's rules |

Record the build, conditions, observed result and evidence for each check. If the implementation works but the player still cannot interpret the reaction, keep MW-01 open. If the cue reveals the answer, revise the cue rather than declaring the observation problem solved. The implementation task can be complete while the design investigation remains open.

Before handing off the health brief, identify which decisions are supported, which require another test, and which are deferred with an owner and reason. Revisit the original experience goal whenever the proposed recovery would remove a meaningful decision.

## Phase 1: Core Loop & Playtest Reception Audit

### Step 1: Concept Guardrail

A mechanic can look great on paper and still feel wrong in the build. **Game feel** is the experience of controlling and interacting with the game. **Juice** refers to expressive feedback that makes an action easier to read or more satisfying. They're related, but not interchangeable.

Every core interaction relies on a 4-part feedback chain:
>Input (Button Press) -> Action (Code Execution) -> Feedback (Visual / Audio / Haptics) -> Payoff (Player Satisfaction)


If any single link in this chain breaks down, non-designer playtesters won't use technical vocabulary. Instead, they will describe the game with broad complaints: _"The controls feel floaty," "Combat feels boring," "I couldn't tell if my weapon was hitting,"_ or _"I didn't realize I was taking damage."_

Before adding systems, check the primary action in context. A feedback problem is one possibility. Rules, challenge, camera, goals and the value of the outcome can be just as important.

> Review [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|The Player Fantasy Motivation Framework]] to verify whether your core loop's physical feedback matches the primary psychological driver you established during preproduction.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Team

1. Boot up your current playable build.
    
2. Isolate your primary 30-second core mechanic (e.g., firing a vehicle turret, steering a mech, issuing a squad order, or placing a factory belt).
    
3. Observe a playtester (or yourself) performing that action 10 times in a row, mapping the observed symptoms onto the audit table below.
    

#### Phase 1 Audit Table (Playable Build Evaluation)

**Direct Combat / Firing**

- **Input Responsiveness:** Instant
- **Feedback / "Juice" Level:** Low (Quiet sound, no hit marker, no enemy flinch)
- **Playtester Symptom / Feedback:** _"I can't tell if my shots are actually connecting."_
- **Identified Chain Failure:** **Link 3 Failure (Feedback)**

**Vehicle Piloting / Steering**

- **Input Responsiveness:** Sluggish (0.3s input lag before turn starts)
- **Feedback / "Juice" Level:** Low (No engine rumble, no camera lean on turns)
- **Playtester Symptom / Feedback:** _"Driving feels slippery and hard to control."_
- **Identified Chain Failure:** **Link 1 Failure (Input Delay)**

**Issuing Squad Orders**

- **Input Responsiveness:** High Friction (Requires opening a menu & 3 clicks)
- **Feedback / "Juice" Level:** Medium (Unit moves, but no audio confirmation)
- **Playtester Symptom / Feedback:** _"I stopped giving orders because it took too long during fights."_
- **Identified Chain Failure:** **Link 1 & 4 Failure (Input Friction)**

#### Red Flag Diagnostic 1.1: The Flat Core Loop

Use these two warning conditions to investigate your playable build. A positive answer identifies a risk, not a failed acceptance test:

- **Condition A (Feedback Blindness):** Do players fail to notice important game events (e.g., landing a critical hit, taking damage, or completing a production queue)? Investigate feedback strength, attention, timing and information accessibility before identifying the cause.
    
- **Condition B (Effort-to-Payoff Deficit):** Do playtesters avoid a core feature despite having relevant opportunities to use it? Compare interaction effort, expected payoff, understanding and alternative strategies before concluding that its effort outweighs its reward.
    

> **DIAGNOSTIC STATUS:**
> 
> - A **YES** marks a possible **Flat Core Loop**. Identify which link is failing and test a fix. If the action is readable but the decision is still uninteresting, investigate the rules or payoff rather than adding effects.
>     

#### Resolution Protocols for Red Flag 1.1

##### Protocol A: The Juice Sprint (Isolate & Re-tune)

Timebox a focused pass with the people needed to fix the action. Coordinate the sprint with production instead of automatically stopping the entire team.

- **Visuals:** Try hit pause, impact effects, camera motion or clear UI markers where appropriate. Too much shake and flash can make an action harder to read or uncomfortable. Support reduced-motion options.
    
- **Audio:** Replace weak placeholder sounds with punchy, distinct audio effects. add clear audio cues for success and failure states.
    
- **Feel:** Reduce input lag, widen animation cancel windows, and tighten movement stop/start responsiveness.
    
- **The Grey-Box Test:** Try the action with basic assets and sufficient feedback. Compare against the full build. Some actions rely on context, sound or pacing to make sense.
    

##### Protocol B: The Input Streamlining Pass

If playtesters avoid a feature due to menu or control frustration:

- Remove unnecessary steps while preserving meaningful choices and preventing accidental actions.
    
- Convert multi-click sub-menus into a single contextual button press or quick radial wheel (e.g., point at a target and press one button to order a squad, rather than opening a tactical menu).
    

### Step 3: Spec Sheet Entry

Record Phase 1 in your team's project workspace using the template below. An unresolved diagnosis is a valid output; record the next test rather than waiting for a confirmed fix.

```markdown
### Phase 1: Core Loop & Playtest Reception Audit
- **Core Loop Action Audited:** 
- **Observed Playtester Symptom:** 
- **Suspected Feedback Chain Failure:** [ ] Input Delay | [ ] Weak Feedback/Juice | [ ] High Input Friction | [ ] Other | [ ] Unresolved
- **Selected Recovery Protocol:** [ ] Juice Sprint | [ ] Input Streamlining Pass | [ ] Other | [ ] Investigate / Defer
- **Action Items for Team:**
  1. 
  2. 
- **Decision record ID / evidence reference:**
```



## Phase 2: Hybridization Friction & Cognitive Overload Diagnostic

### Step 1: Concept Guardrail

Think about how much attention each action demands. The brain isn't literally a single-threaded CPU. Players can perform some tasks concurrently, especially once practiced, but competing demands can exceed their available attention.

Combining genres can put different demands on the player at the same time. For example, an action-strategy hybrid might combine:

- **Reflexive / Twitch Tasks (Action / FPS):** High urgency, hyper-local focus, immediate muscle memory.
    
- **Tactical / Overview Tasks (RTS / Strategy):** Medium-to-high urgency, broad map awareness, spatial management.
    
- **Systemic / Logic Tasks (Automation / Simulation):** Low urgency, deep problem-solving, input-to-output optimization.
    

When those tasks compete for the same inputs, view or attention, players may miss information or abandon one system. The amount of pressure they can handle depends on skill, timing, accessibility and the intended challenge.

Watch where players stop using a feature and ask what made it hard to use. An unhelpful reward, unclear instruction or incompatible input can look like overload. Test those alternatives too.

> When mechanics from different genres fight for the same mental thread or screen space, consult [[Game Design/Genre Dissection/The Hybridization Collision Matrix\|The Hybridization Collision Matrix]] to see pre-cataloged collision types and industry-standard resolution patterns.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Team

1. Review your playtest recordings, bug reports, or internal team feedback.
    
2. Identify moments where mechanics from different genres overlap or fight for control during live gameplay.
    
3. Map the **observable playtest symptom** and the **internal team debate** onto the table below to uncover the root systemic friction.
    

#### Phase 2 Audit Table (Mid-Dev Collision Diagnostic)

**FPS Shooting + RTS Squad Command**

- **Playtest Symptom (What Players Do):** Players ignore squad commands completely and play it as a pure FPS.
- **Internal Team Argument:** _"Engineers spent weeks on squad AI, but players never order them during combat!"_
- **Real Systemic Friction Type:** **Attention Split:** The player cannot look down a sniper scope and scan a minimap simultaneously.

**Direct Combat + Base Building**

- **Playtest Symptom (What Players Do):** Players get blown up while sitting motionless in a base-construction menu.
- **Internal Team Argument:** _"Artists want immersive menus. coders say players keep dying while browsing them."_
- **Real Systemic Friction Type:** **Avatar Vulnerability:** The player's physical avatar is undefended while their mind is in a menu.

**Action Fighting + Supply Automation**

- **Playtest Symptom (What Players Do):** Players run out of ammo mid-boss fight because a factory belt jammed miles away.
- **Internal Team Argument:** _"The economy is broken because players can't fix factory bottlenecks during boss fights."_
- **Real Systemic Friction Type:** **Pacing Contradiction:** High-urgency survival vs. low-urgency maintenance.

#### Red Flag Diagnostic 2.1: The Human CPU Bottleneck

Use these two warning conditions to investigate your playable build. A positive answer identifies a risk, not a failed acceptance test:

- **Condition A (System Abandonment):** Do playtesters consistently ignore a major gameplay system (e.g., never issuing squad orders, never deploying turrets) during high-stress combat moments?
    
- **Condition B (Menu Death):** Do players regularly take damage or die while trying to navigate an interface, command wheel, or camera view required by a secondary genre?
    

> **DIAGNOSTIC STATUS:**
> 
> - A **YES** marks a possible **Human CPU Bottleneck**. Check whether the difficulty is intended, then compare changes to timing, input, information and incentives.
>     

#### Resolution Protocols for Red Flag 2.1 (Objective Team Rules)

When mechanics collide, try one of these three approaches. Don't assume the solution needs more UI or that fewer tasks is always better.

##### Protocol A: Temporal Separation (The "One Thing at a Time" Rule)

Separate conflicting demands in time where doing so preserves the desired pacing and challenge.

- **Systemic Rule:** If System A requires high reflexes (combat) and System B requires deep planning (building/automation), split gameplay into distinct, alternating phases (e.g., _Phase 1: Safe Build/Planning Phase_ $\rightarrow$ _Phase 2: High-Urgency Defense Phase_).
    

##### Protocol B: Cognitive Offloading (Delegate to Code)

If two tasks must overlap, try automating or protecting the lower-priority task. Keep player agency where the decision matters.

- **Systemic Rule:** When the player enters a top-down strategic view or menu, an **Autopilot AI** automatically takes over their physical character, causing it to duck into cover and enter defensive fire mode until the player returns.
    

##### Protocol C: HUD Abstraction (Simplify the View)

If full-screen menus distract from the primary action, test a contextual overlay or a safe time to open the menu. Preserve readable targets and accessibility.

- **Candidate Systemic Rule:** Compare a single 3D world ping or quick radial wheel against the existing multi-click menu while preserving the information required for combat. A 0.5-second execution target is illustrative; measure from the first deliberate command input to accepted command, distinguish selection errors from latency and review supported devices and access needs.
    

### Step 3: Spec Sheet Entry

Record Phase 2 in your team's project workspace using the template below. An unresolved diagnosis is a valid output; record the next test rather than waiting for a confirmed fix.

```markdown
### Phase 2: Hybridization Friction & Cognitive Overload
- **Clashing Mechanics Identified:** 
- **Observed Playtest Symptom:** 
- **Friction Type (supported or suspected):** [ ] Attention Split | [ ] Avatar Vulnerability | [ ] Pacing Contradiction | [ ] Other | [ ] Unresolved
- **Team Resolution Protocol Selected:** [ ] Temporal Separation | [ ] Cognitive Offloading (AI) | [ ] HUD Abstraction
- **Proposed / approved / implemented technical or design rule:**
  - *Example: When player opens tactical map, local vehicle auto-brakes and engages AI defensive turrets.*
- **Decision record ID / evidence reference:**
```



## Phase 3: Design Debt & Parasite Feature Elimination

### Step 1: Concept Guardrail

In mid-production, the most dangerous systems aren't the ones that are obviously broken, they are **Parasite Mechanics**.

A Parasite Mechanic is a secondary system that consumes a massive portion of your team's programming, art, and QA bandwidth while contributing almost zero noticeable fun, depth, or retention for the player.

> High maintenance effort combined with low demonstrated player value is a reason to investigate a possible parasite feature, not a numerical cost-benefit equation.



Teams usually fall into the **Sunk Cost Trap**: _"We spent three months coding custom physics for destructible base walls, so we can't just throw it away!"_

If an engineer spends 40% of their week fixing one feature, investigate its value, dependencies and actual maintenance cost. That percentage is an example. A feature players rarely notice may still support accessibility, performance or another important system.

>To learn how to evaluate feature cost multipliers, system-dependency risk, and load-bearing mechanics, consult [[Game Design/Genre Dissection/The Genre Execution and Scoping Blueprint\|The Genre Execution and Scoping Blueprint]].

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Team

1. Open your project backlog, bug tracker, or task board.
    
2. List every active secondary feature currently implemented in your build.
    
3. Rate each feature on two scales: **Maintenance & Bug Effort** (How often does it break or require custom work?) vs. **Playtest Value** (How much do players praise or rely on it?).
    

#### Phase 3 Audit Table (Feature ROI Matrix)

| **Implemented Feature** | **Maintenance & Bug Effort** | **Playtest Value / Fun Output** |
| --- | --- | --- |
| **Direct Vehicle Combat** | Low (Stable core code) | **High** (Players love it) |
| **Factory Conveyor Belts** | **High** (Spline bugs, pathing errors) | Medium (Niche appeal) |
| **Dynamic Weather & Mud** | **High** (Tire physics bugs, GPU load) | **Low** (Players don't care) |
| **Manual Ammo Crafting** | Medium (UI & inventory bugs) | **Low** (Annoys players) |

| **Implemented Feature** | **Team Reality / Symptom** | **Feature Classification** |
| --- | --- | --- |
| **Direct Vehicle Combat** | Primary driver of player engagement. | **Core Engine (Keep)** |
| **Factory Conveyor Belts** | Eats 30% of engineering time. Causes performance drops. | **High-Debt Supporting** |
| **Dynamic Weather & Mud** | Constant physics glitches. zero impact on core tactics. | **Parasite Feature (Cut)** |
| **Manual Ammo Crafting** | Players run out of ammo mid-fight and complain about menus. | **Parasite Feature (Cut)** |

#### Red Flag Diagnostic 3.1: The Parasite Feature Trap

Use these two warning conditions to investigate your playable build. A positive answer identifies a risk, not a failed acceptance test:

- **Condition A (Maintenance Imbalance):** Is a large share of sprint time (30% as an illustrative review trigger) going toward secondary systems while the core loop needs work?
    
- **Condition B (The Unread Log):** Is there a complex mechanics pipeline (e.g., crafting trees, weather simulation, diplomacy meters) that playtesters consistently ignore unless forced by a pop-up tutorial?
    

> **DIAGNOSTIC STATUS:**
> 
> - A **YES** marks a possible **Parasite Feature Trap**. Check the opportunity cost, evidence and dependencies before cutting or simplifying anything.
>     

#### Resolution Protocols for Red Flag 3.1 (Surgical De-Escalation)

When a feature's costs outweigh its intended value, examine one of these recovery paths with design, engineering, art and QA:

##### Protocol A: Surgical Amputation (Delete & Replace with Static Values)

Test whether a simpler rule preserves the player's experience and doesn't remove a meaningful choice. Estimate the cut and migration costs first.

- **Example Fix:** Replace a costly dynamic mud system with a fixed +10% road speed modifier and appropriate visual feedback. This is a hypothetical tuning choice. Measure actual time saved and gameplay effects.
    

##### Protocol B: Systemic Consolidation (Merge Weak Systems)

If two secondary features are individually weak and fiddly, collapse them into a single streamlined background loop.

- **Example Fix:** Instead of requiring manual ore mining _and_ manual ammo crafting in separate UI menus, consolidate them into a single passive "Supply Depot" structure that automatically converts collected Ore into Ammo over time.
    

### Step 3: Spec Sheet Entry

Record Phase 3 in your team's project workspace using the template below. An unresolved diagnosis is a valid output; record the next test rather than waiting for a confirmed fix.

```markdown
### Phase 3: Design Debt & Parasite Feature Elimination
- **Feature(s) under review / classification evidence:** 
- **Bug/Maintenance Impact on Team:** 
- **Playtest Reception:** [ ] Ignored by Players | [ ] Source of Frustration | [ ] Low Value
- **Selected Recovery Protocol:** [ ] Surgical Amputation | [ ] Systemic Consolidation | [ ] Retain / Investigate / Defer
- **Execution Plan:**
  - *Feature Removed:* 
  - *Simplified Replacement / Static Value:* 
- **Decision record ID / evidence reference:**
```




## Phase 4: The Surgical Cut & Dependency Matrix

### Step 1: Concept Guardrail

When a team agrees that a feature needs to be cut or simplified, they immediately run into the primary engineering nightmare: **Cascade Dependency Risk**.

>Target Cut (Feature X) ──> Breaks Economy ──> Breaks UI ──> Breaks Enemy AI


Because game systems are interconnected, engineers often object to cuts by saying: _"If we delete the manual ammo crafting system, we have to rewrite the inventory UI, break the resource economy, re-balance all loot drops, and rewrite enemy wave spawning!"_

Faced with weeks of refactoring, teams frequently surrender and keep bad mechanics in the build.

Phase 4 is about reducing dependencies safely. A stub (a temporary substitute for a system output) can keep a prototype testable. Engineering needs to evaluate save data, networking, interfaces and long-term cleanup before committing the change.

> When replacing a broken custom mechanic with a familiar industry standard, consult [[Game Design/Genre Dissection/The Convention Subversion Framework\|The Convention Subversion Framework]] to preserve player legibility and control familiarity.


### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Team

1. Take the feature(s) identified for removal or overhaul from Phase 3.
    
2. Map out every secondary system in your project that consumes data or resources from that feature.
    
3. Evaluate the technical breakage risk and assign a decoupling solution before deleting a line of code.
    

#### Phase 4 Audit Table (Dependency Mapping)

**Manual Ammo Crafting Menu**

- **Connected Dependent Systems:** Weapons System, Loot Drops, Inventory UI
- **Technical Breakage Risk:** **High** (Guns crash if ammo pool isn't fed by crafting script).
- **Decoupling / Bridge Solution:** **Stub & Bridge:** Remove the crafting menu. Make enemies drop flat ammo packs directly into the gun's existing ammo counter.

**Custom Vehicle Physics Script**

- **Connected Dependent Systems:** Vehicle Health, Driving UI, Enemy Pathfinding
- **Technical Breakage Risk:** **High** (AI relies on custom raycasts to track vehicles).
- **Decoupling / Bridge Solution:** **Reversion to Standard:** Replace custom physics script with standard engine vehicle controller. pass identical transform data to AI.

**Complex Base Power Grid**

- **Connected Dependent Systems:** Turrets, Shield Generators, Factory Belts
- **Technical Breakage Risk:** **Medium** (Turrets check power grid state before firing).
- **Decoupling / Bridge Solution:** **Static Override:** Remove power lines. Hard-code `isPowered = true` on all placed structures.

#### Red Flag Diagnostic 4.1: Cascade Dependency Risk

Use these two warning conditions to investigate your playable build. A positive answer identifies a risk, not a failed acceptance test:

- **Condition A (Architecture Hostage):** Is your team keeping an unfun, high-maintenance feature in the build _solely_ because deleting it would require refactoring multiple dependent systems?
    
- **Condition B (Refactoring Paralysis):** Has an engineering task to "simplify a mechanic" expanded into a multi-week refactoring nightmare that touches UI, economy, and AI code simultaneously?
    

> **DIAGNOSTIC STATUS:**
> 
> - A **YES** marks **Cascade Dependency Risk**. Map dependencies and migration cost with engineering before agreeing on the cut.
>     

#### Resolution Protocols for Red Flag 4.1 (Decoupling Strategies)

Compare a focused decoupling change against the cost of a larger refactor. Two options to consider:

##### Protocol A: The Stub & Bridge Method (Hard-Coded Feeders)

Instead of deleting the underlying variables that dependent systems rely on, remove the complex player-facing mechanic and replace its output with a hard-coded "Stub" value.

- **The Rule:** If System B expects a power value from System A, test a temporary constant such as `Power = 100` in an isolated build. Confirm expected units, saves, authoritative state and formerly unpowered cases. Track the stub's owner, expiry and replacement plan.
    

##### Protocol B: Reversion to Industry Standard

If a custom controller, inventory or camera creates costly bugs, compare it against a simpler or familiar alternative. Don't replace a system without checking what else depends on its behavior.

- **The Rule:** Evaluate maintained engine components or appropriate assets against the project's requirements. Familiar controls and stable interfaces may reduce risk, but migration, licensing, accessibility and edge cases still need testing.
    

### Step 3: Spec Sheet Entry

Record Phase 4 in your team's project workspace using the template below. An unresolved diagnosis is a valid output; record the next test rather than waiting for a confirmed fix.

```markdown
### Phase 4: The Surgical Cut & Dependency Matrix
- **Proposed or approved feature cut:** 
- **Connected Dependent Systems:** 
- **Cascade Risk Level:** [ ] High | [ ] Medium | [ ] Low
- **Selected Recovery Protocol:** [ ] Stub & Bridge Method | [ ] Reversion to Industry Standard | [ ] Other | [ ] Retain / Investigate / Defer
- **Decoupling Action Items for Engineering:**
  1. *Player-facing behavior to preserve or remove:*
  2. *Engineering approach / owner / dependency checks:*
- **Decision record ID / evidence reference:**
```



## Phase 5: Production Choke Points & Alpha Hardening

### Step 1: Concept Guardrail

The transition from vertical slice to alpha often exposes gaps in feature decisions and dependencies. If a team keeps changing the rules that other disciplines need to build around, it becomes harder to plan work.

When a core mechanic remains partially designed or subject to ongoing tweaks, it creates a massive production bottleneck across every discipline:

- **Art Waste:** Artists spend weeks modeling, texturing, and animating assets for a vehicle class or building tier that eventually gets cut or reworked.
    
- **Engineering Paralysis:** Coders build overly generic, complex architectures to "future-proof" against design ideas that haven't been finalized.
    
- **QA Fatigue:** Testers log bugs on features that are constantly shifting, creating noise that obscures game-breaking bugs in your core loop.
    

>Design Ambiguity ──> Engineering Over-Architecture + Wasted Art Assets ──> Production Choke Point


Agree what alpha means for this project. Many teams use it for a feature-complete milestone, but definitions vary. Freeze or constrain new scope as appropriate, and protect time for tuning, bug fixing, accessibility, performance and content completion.

>For strategies on calculating production velocity, setting hard feature boundaries, and preventing late-stage scope creep, consult [[Game Design/Genre Dissection/The Genre Execution and Scoping Blueprint\|The Genre Execution and Scoping Blueprint]].


### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Team

1. Gather your entire feature backlog, active task boards, and wishlist items.
    
2. Audit every system that is currently listed as "In-Progress," "Half-Done," or "Planned for Alpha."
    
3. Evaluate whether each feature is truly load-bearing or if it is creating a production bottleneck for art and engineering.
    

#### Phase 5 Audit Table (Alpha Scope Alignment)

| **Feature / System** | **Current Build Status** | **Production Bottleneck Created** |
| --- | --- | --- |
| **Primary Vehicle Weapons** | 80% Complete | Low (Stable code. Needs balancing) |
| **Secondary Tech Tree Menu** | 30% Complete | **High** (UI blocked waiting on final design rules) |
| **Destructible Terrain Physics** | 50% Complete | **High** (Causes frame drops. Blocks level art) |
| **Custom Emote / Cosmetic System** | 0% (Planned) | Medium (Demands 3D animation time) |

| **Feature / System** | **Playtest Necessity** | **Alpha Scope Action** |
| --- | --- | --- |
| **Primary Vehicle Weapons** | **Critical** (Core combat) | **Lock & Polish** |
| **Secondary Tech Tree Menu** | Low (Confuses players) | **Quarantine / Cut** |
| **Destructible Terrain Physics** | Medium (Nice to have) | **Freeze & Static Replace** |
| **Custom Emote / Cosmetic System** | Unverified (Cosmetic) | **Hard Quarantine** |

#### Red Flag Diagnostic 5.1: Post-Slice Scope Creep

Use these two warning conditions to investigate your project's current commitments:

- **Condition A (Moving Goalposts):** Is your team still designing or proposing new gameplay mechanics within the project's agreed stabilization window before Alpha / Beta (60 days is an illustrative planning prompt, not a required freeze period)?
    
- **Condition B (Interdisciplinary Blockers):** Are artists or programmers actively waiting on "design decisions" before they can finish core assets or close out major bug tickets?
    

> **DIAGNOSTIC STATUS:**
> 
> - A **YES** marks possible **Post-Slice Scope Creep**. Check what is on the critical path, agree decisions and update the production plan.
>     

#### Resolution Protocols for Red Flag 5.1 (Alpha Hardening)

Choose the scope controls appropriate to your milestone with production and the affected leads:

##### Protocol A: The Hard Feature Freeze

Declare a feature freeze with a clear exception process for necessary changes.

- **The Rule:** Route new feature requests through change control. Document the impact, who accepts the trade-off and what work moves or gets removed. Don't automatically block necessary fixes or accessibility work.
    

##### Protocol B: The Backlog Quarantine

Move uncommitted wishlist items out of the current milestone. Keep the reasons and re-evaluation criteria.

- **The Rule:** Incomplete features need a finish, cut or defer decision based on dependencies, effort and value. A 50% completion estimate can prompt review, but isn't a universal cutoff. Validate any replacement against the full loop.
    

### Step 3: Spec Sheet Entry

Record Phase 5 in your team's project workspace using the template below. An unresolved diagnosis is a valid output; record the next test rather than waiting for a confirmed fix.

```markdown
### Phase 5: Production Choke Points & Alpha Hardening
- **Alpha Feature Lock Date:** 
- **Production Choke Points (cleared / open):** 
- **Quarantined / Postponed Features (Moved to Backlog Archive):**
  1. 
  2. 
- **Primary Focus for Remaining Sprints:** [ ] Bug Fixing | [ ] Game Feel & Juice | [ ] Balance & Tuning
- **Decision record ID / evidence reference:**
```



## Master Deliverable: The Mid-Dev Design Health Brief

### How to Synthesize Your Diagnostic Results

Once you have completed the audits and diagnostics in Phases 1 through 5, copy the code block below directly into your project's knowledge base (Obsidian, Notion, or local Markdown vault). [[Game Design/Advanced Systems and Economy Design/Economy Balance and Inflation\|Economy balance]] offers diagnostic questions for accumulated currency, spending and access to necessary resources. [[Game Design/Combat Design/Combat Playtesting\|Combat playtesting]] provides a way to distinguish presentation, timing, state and balance problems.

The **Mid-Dev Design Health Brief** records decisions, proposed cuts, owners and scope boundaries. Review it with production and the affected disciplines before turning proposals into committed work.

```markdown
# [Project Working Title] - Mid-Dev Design Health Brief

> **Status:** Mid-Production Audit / Alpha Hardening  
> **Build Version Audited:** [e.g., v0.4.2-alpha]  
> **Target Milestone:** [e.g., Vertical Slice / Alpha Lock]  
> **Lead / Team:** [Names / Disciplines Involved]  

---

## 1. Core Loop & Feedback Diagnostic
- **Core Loop Action Audited:** 
- **Observed Playtester Symptom:** 
- **Feedback Failure (supported or suspected):** [ ] Input Lag | [ ] Weak Visual/Audio Juice | [ ] High Input Friction | [ ] Other | [ ] Unresolved
- **Selected Recovery Protocol:** [ ] Juice Sprint | [ ] Input Streamlining Pass | [ ] Other | [ ] Investigate / Defer
- **Immediate Polishing Actions:**
  1. 
  2. 

---

## 2. Hybridization & Cognitive Load Resolution
- **Clashing Mechanics Identified:** 
- **Friction Type (supported or suspected):** [ ] Attention Split | [ ] Avatar Vulnerability | [ ] Pacing Contradiction | [ ] Other | [ ] Unresolved
- **Team Resolution Agreement (Systemic Rule):** 
  - *Example: When player opens map/menus, local vehicle auto-brakes and engages AI defensive turrets.*

---

## 3. Parasite Feature Review & Cut List
- **Features reviewed / disposition (retain, revise, investigate, cut or defer):**
  1. 
  2. 
- **Simplified Replacement / Static Value Strategy:**
  - *Example: Removed dynamic mud physics. Added static +10% speed buff on paved roads.*

---

## 4. Systemic Cuts & Stub Bridges
- **Target Feature Cut:** 
- **Connected Dependent Systems:** 
- **Decoupling Protocol Selected:** [ ] Stub & Bridge Method | [ ] Reversion to Industry Standard
- **Engineering Action Items:**
  1. *UI:* 
  2. *Code / Stub Feeder:* 

---

## 5. Alpha Feature Lock & Production Alignment
- **Hard Feature Freeze Date:** [YYYY-MM-DD]
- **Quarantined / Postponed Features (Moved to Backlog Archive):**
  1. 
  2. 
- **Primary Team Focus for Remaining Sprints:** [ ] Bug Fixing | [ ] Game Feel & Juice | [ ] Balance & Tuning

## 6. Decision & Validation Record
*Repeat for each distinct symptom, proposed change or cut. Reference the ID from the relevant sections above.*
- Decision ID / affected phase:
- Build, situation and observed evidence:
- Intended behavior / competing explanations:
- Proposed or approved action / dependencies:
- Owner / consulted disciplines:
- Functional acceptance and experience checks:
- Actual results / regressions / limitations:
- Status / remaining risks / next review:
```

## Worked Example: Marsh Warden Mid-Dev Design Health Brief

This record carries MW-01 from the earlier health card into the master brief. Only the first diagnostic has supporting observations in this fictional example. The remaining phases are not automatically failed or cleared.

| **Field** | **Current record** |
|---|---|
| Build / milestone | Illustrative prototype; exact build ID and milestone not supplied. |
| Decision ID | MW-01, readable creature response without revealing the safest crossing. |
| Core loop observation | Player believes a valid lure failed when the grazer moves behind a screen. |
| Evidence | Functional check assumed to pass in the worked example; no actual player data. |
| Candidate cause | Hidden result; competing explanations include misunderstanding and encounter layout. |
| Proposed recovery | Test a readable reaction cue while preserving lure rules and independent crossing choice. |
| Hybridization / design debt | Not assessed; no evidence of conflicting systems or a feature requiring removal. |
| Dependencies | Creature response, supported feedback settings and crossing layout; no cut proposed. |
| Milestone scope | Focused investigation proposed; no feature freeze or wider scope change justified. |
| Owners | Design specifies intended information; audio, UX and engineering evaluate implementation; QA verifies behavior. |
| Acceptance | Valid lure response, perceivable cue, independent interpretation on an unfamiliar crossing, no revealed safest route. |
| Disposition | Investigating; comparable retest and regression evidence pending. |

Use the same decision ID in the phase record and master brief. Leave unrelated sections unassessed rather than inventing findings to fill the document. A brief can support a focused decision without completing every diagnostic.

After each recovery pass, run the same task again with comparable players and conditions. Record both the intended improvement and any regressions. Use [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook\|Concept Stress-Test Workbook]] when the underlying idea needs retesting, and [[Game Design/Workbooks & Tools/Post-Mortem/Design Autopsy Workbook\|Design Autopsy Workbook]] when the project or milestone closes. See Steve Swink, [*Game Feel: A Game Designer's Guide to Virtual Sensation*](https://www.routledge.com/Game-Feel-A-Games-Designers-Guide-to-Virtual-Sensation/Swink/p/book/9780123743282) (2008), for a deeper treatment of control and feedback.

If the diagnosis calls for changing a shared rule, use [[Game Design/Game Design Production and Collaboration/Managing Design Changes\|managing design changes]] to identify the affected content and teams before committing a fix.

When the problem concerns an entire region or unexpected NPC behavior, use [[Game Design/World Design and Environmental Systems/World Design Playtesting and Validation\|world validation]] and [[Game Design/AI and NPC Behavior Design/AI Playtesting and Verification\|AI verification]] to isolate the failure.

## Confirm a cut before removing its dependencies

```mermaid
flowchart TD
    A[Proposed cut] --> B[Trace dependencies]
    B --> C[Define replacement]
    C --> D[Test affected loop]
    D --> E{Loop works?}
    E -->|Yes| F[Accept cut]
    E -->|No| C
```

Imagine a scavenging game whose separate repair minigame is consuming production time. Before removing it, list every system that depends on its resource sink, success event or failure state. A simpler repair interaction might preserve those functions, but that needs testing.

| Dependency | What must still work? | Verification |
|---|---|---|
| Salvage | Material has a use | Check spending over a full route |
| Gate | Repaired gate changes access | Test success, interruption and reload |
| Tutorial | Players learn repair | Observe a first-time player |

Removing the feature from the level is not the same as removing every reference to it. Design should specify the expected behavior after the cut. The relevant discipline owners can then assess their changes and test coverage.

## Route the diagnosis into a focused investigation

When the Health Check identifies an unresolved symptom, use the [[Game Design/Workbooks & Tools/Production & Maintenance/Playtest Planning & Iteration Workbook|Playtest Planning & Iteration Workbook]] to establish the question, collect evidence and plan a retest. When the agreed fix changes observable feature behavior, use the [[Game Design/Workbooks & Tools/Production & Maintenance/Feature Design & Specification Workbook|Feature Design & Specification Workbook]] to update its contract and the [[Game Design/Workbooks & Tools/Pre-Production/Systems & Dependencies Workbook|Systems & Dependencies Workbook]] to trace affected shared rules. If a cut removes a content purpose or teaching situation, use the [[Game Design/Workbooks & Tools/Production & Maintenance/Content Design & Scaling Workbook|Content Design & Scaling Workbook]] to establish what coverage must survive. These are optional routes for specific problems, not additional approval gates.

Return to the [[Game Design/Workbooks & Tools/Workbook Directory|Workbook Directory]] for the full collection.
