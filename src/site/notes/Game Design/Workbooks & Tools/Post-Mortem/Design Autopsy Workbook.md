---
{"dg-publish":true,"permalink":"/game-design/workbooks-and-tools/post-mortem/design-autopsy-workbook/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Run the diagnostics as questions, not verdicts. The sample tables and percentages are teaching examples. Label observations, hypotheses, confirmed findings and proposals separately. External teardowns cannot establish internal production causes or private telemetry.

## How to Use This Workbook

### 1. Purpose & Mindset: The Forensic Approach

Use this workbook after shipping a game, ending a prototype or studying another team's game. You don't need access to the original developers to learn from a title, but you do need to distinguish what you observed from what you inferred. When studying a level, [[Game Design/Level and Encounter Design/Playtesting and Iterating on Levels\|level playtesting]] provides a useful vocabulary for separating observed behavior from interpretation. [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|Measurement limits]] can help you assess what a project’s recorded results actually support. When examining narrative scope, [[Game Design/Narrative and Quest Design/Narrative Implementation and Production\|narrative production]] provides a way to examine content dependencies and shared tooling. [[Game Design/Advanced Systems and Economy Design/Economy Exploits and Resilience\|Economy resilience]] can help identify whether an incident arose from an incentive, a rule interaction or an implementation defect. [[Game Design/Combat Design/Combat Documentation and Production\|Combat production]] offers a reference for reviewing how data and departmental ownership affected implementation.

'Combat was fun, but the pacing felt off' is a useful starting point. It isn't a diagnosis. Work from specific observations, identify competing explanations and use the available evidence to decide what to test or carry forward.

The goal of this workbook is twofold:

- **Autopsy:** Pinpoint the precise structural reasons why certain mechanics failed, clashed, or bloated the build.
    
- **Extraction:** Identify the mechanics and other design choices that support the experience, then record reusable lessons with their conditions and evidence.
    

### 2. Dual-Track Setup: Choose Your Subject

Choose one of two tracks based on what you can observe:

- **Track A: Internal Post-Mortem (Your Game)**
    
    Use this track after shipping a commercial title, closing a prototype phase, or canceling a project. The focus is on auditing team assumptions against real player data, reviews, and bug logs to prevent repeating design mistakes on your next title.
    
- **Track B: External Game Teardown (Market Study)**
    
    Use this track to reverse-engineer an existing title, whether a smash hit, an underrated indie gem, or a high-profile commercial failure. The focus is on deconstructing another studio's systemic execution to learn from their triumphs and missteps.
    

### 3. Prerequisites: What to Bring to This Session

Before starting Phase 1, select your subject game and gather your reference materials:

- **Subject Data:**
    
    - _For Track A (Internal):_ Player telemetry, review scores/criticism, post-launch bug logs, and team retrospective notes.
        
    - _For Track B (External):_ Hands-on play or detailed gameplay recordings, a range of player reviews and documented developer material. Record the build, mode, platform and sample limits. Ten to twenty hours can be a useful starting point, not a requirement or a guarantee of coverage.
        
- **Core Reference:** Keep [[Game Design/Genre Dissection/Genre Dissection\|Genre Dissection]] open as a structural baseline for evaluating genre conventions, motivation drivers, and hybridization matrices.
    

For an internal teardown, bring the original decision records from the [[Game Design/Workbooks & Tools/Ideation & Discovery/Unfiltered Ideation & The Context Dump\|context brief]], [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook\|concept stress-test]] and [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|health check]]. Follow one question from its initial hypothesis through the actual build and later evidence. This helps separate what was reasonable to believe at the time from what became clear later. For an external teardown, use observed events and public material instead. Don't invent decision records for another team's project.

### 4. The 3-Step Micro-Framework

Every phase in this workbook uses a standardized 3-step loop:

1. **Concept Guardrail**: Read & Understand. Learn the forensic principle and analytical trap to avoid. **Output:** A clear lens for evaluating system interaction.

2. **Stress-Test Audit**: Analyze & Evaluate. Map observed symptoms onto the audit table and run diagnostics. **Output:** A candidate or supported design win, collision, or subversion failure, or an unresolved question.

3. **Spec Sheet Entry**: Extract & Document. Copy the finalized Markdown block directly to your project vault. **Output:** Reusable design recommendations for your knowledge base.


### 5. The 3 Autopsy Classifications

Use these three classifications to organize your findings. A system may fit more than one, or remain unclassified while evidence is incomplete. The rows are working examples, not findings about an actual game.

**1. Load-Bearing Win**

- **Definition:** A system or loop that directly drove player satisfaction and fulfilled the core fantasy.
- **Analytical Focus:** Why did this work? How did feedback and math align?
- **Team Outcome:** **Archive & Revisit:** Record the conditions and evidence for a candidate rule to test on future projects.

**2. Systemic Friction**

- **Definition:** A collision between mechanics, camera views, or pacing structures that caused player fatigue or drop-off.
- **Analytical Focus:** Where did the systems clash? Was it an attention split or cognitive overload?
- **Team Outcome:** **Redesign Protocol:** Execute a theoretical fix pass in Phase 4.

**3. Subversion Failure**

- **Definition:** A broken or subverted genre rule that caused confusion rather than novelty.
- **Analytical Focus:** Did the subversion break legibility without offering an equal payoff?
- **Team Outcome:** **Revert or Re-anchor:** Document the lesson to avoid fake innovation traps.



## Quick worksheet: extract a lesson you can reuse

A useful retrospective records the conditions where something worked or failed, not just whether a team liked it. Use one card per decision. Internal teams can cite their own builds and test records. External studies can record visible behavior and public evidence, but cannot establish a team's private reasoning.

```markdown
### Design lesson card
- Game, build and situation:
- Intended experience (documented or inferred):
- What was observed:
- Evidence and limitations:
- Explanation and alternatives:
- Change made or proposed:
- Result after the change (if tested):
- Lesson and where it applies:
- Where it may not apply:
- Next project question:
- Confidence: Observed / Hypothesis / Supported / Unresolved
```

**Using this worksheet:** Use the lesson card for one finding. Carry the relevant phase observations into the master brief, linking their evidence. Keep the proposed redesign separate from any tested result. Use a separate lesson record for each transferable recommendation and preserve the conditions and limitations rather than copying it as a permanent directive. For fields that don't apply, write Not applicable and a short reason. Use Unknown for missing information, Pending for work not yet performed and a link for information already recorded elsewhere. On a small project, keep the card as the working record and expand only when the decision needs it.

**Worked example: Marsh Warden.** Imagine the [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook#Quick worksheet: turn a symptom into a decision\|health check]] led to a cue that announces the grazer's reaction without suggesting a route. In a hypothetical follow-up, players in a new crossing describe why the device worked and make their own placement choices.

| Record | Example |
|---|---|
| Observation | Players use the reaction cue to understand the effect |
| Proposed lesson | Communicate the result of a tool without automatically solving the next decision |
| Applies when | Learning and applying creature behavior is the intended challenge |
| Does not automatically apply | A game whose intended challenge is rapid execution after a route is known |
| Open question | Can players still perceive the cue with supported audio and visual settings? |

This is a sample of how to write a lesson, not proof that one cue works for every audience. Preserve the link to the original question and its test conditions. In the next project, start from the lesson as a hypothesis rather than treating it as a universal rule. See [[Game Design/Workbooks & Tools/Ideation & Discovery/Unfiltered Ideation & The Context Dump#Quick worksheet: turn an idea into a question\|the idea card]] to capture that hypothesis and [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses#Write a testable prediction\|the prediction worksheet]] to test it.

## Carry the evidence into the next project

Return to MW-01. In the context brief, the recommendation was a proposal, not an approved feature. The concept stress-test established a comparison, and the health check separated a working lure from an unreadable reaction. Those records explain why the proposed cue was investigated.

Suppose a follow-up in the fictional build finds that players can interpret the reaction and choose their own placements on an unfamiliar crossing. That supports a contextual lesson, not a universal ban on recommendations.

| Lesson record | Marsh Warden example |
|---|---|
| Decision ID | MW-01 |
| Protected experience | Interpreting animal behavior independently |
| Intervention | Communicate the grazer's reaction, not the safest route |
| Supporting evidence | Hypothetical independent placement and explanation on a new crossing |
| Applicability | Games where observation and inference are part of the challenge |
| Limit | Explicit recommendations may be appropriate when execution is the intended challenge |
| Unresolved question | Whether the cue remains readable across supported settings |

If the follow-up was never run, record the lesson as a hypothesis rather than a verified win. Keep the original observation, rejected alternatives and test conditions with the lesson. A future designer should be able to identify what to test again without having to reconstruct the project's history.

The autopsy is ready to hand off when its conclusions distinguish observations from interpretations, its recommendations state their applicability, and unresolved questions have a next action or an explicit reason for deferral.

## Phase 1: Core Fantasy & Load-Bearing Wins

### Step 1: Concept Guardrail

In architecture, a **load-bearing wall** is one that supports the weight of the entire building above it. Remove it, and the structure collapses. In game design, a **Load-Bearing Mechanic** is a core loop or feedback system that directly supports the player's core power fantasy or psychological motivation.

Separate the contribution of rules, controls, presentation and context where you can. They often work together, and the presentation itself can be load-bearing.

> **Working hypothesis:** Core fantasy realization and presentation can both affect player retention. This is a relationship to investigate, not an additive formula or a prediction of retention.


A mechanic might look good in isolation but fail in the full game. And an animation, musical cue or narrative choice can be the part that makes the interaction satisfying. Don't assume deeper rules are always more valuable than simpler ones. The [[Game Design/Frameworks & Models/Elemental Tetrad Model/Elemental Tetrad Model\|Elemental Tetrad Model]] can help you think about what is lost when mechanics, story, aesthetics or technology are studied in isolation.

For an internal post-mortem, compare controlled variants if possible. For an external study, describe what happens with the available build and mark proposed causal explanations as hypotheses.

> Review [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|The Player Fantasy Motivation Framework]] to map the subject game's primary load-bearing mechanics directly to fundamental player motivation drivers (e.g., Mastery, Autonomy, Expression, Destruction).

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Team

1. Select two or three mechanics or loops praised in playtests, reviews or your own observed sessions. Include conflicting observations too.
    
2. Consider what happens with less presentation or in a greybox test (a rough prototype using placeholder assets). Preserve enough feedback to make the interaction readable. If you can't change the build, frame this as a thought experiment.
    
3. Map your findings onto the audit table below.
    

#### Phase 1 Audit Table (Load-Bearing Wins Audit)

**Parry & Counter System**

- **Surface Polish Level (Art/FX/Audio):** High (Sparks, slow-mo, heavy sound)
- **Grey-Box Systemic Depth:** **High** (Tight timing windows, posture damage system, high risk/reward)
- **Player / Review Reception:** _"Combat feels insanely crisp and rewarding."_
- **Systemic Classification:** **Load-Bearing Win (Archive)**

**Loot & Inventory Manager**

- **Surface Polish Level (Art/FX/Audio):** Medium (Clean UI, rare item glows)
- **Grey-Box Systemic Depth:** **Low** (Flat stat inflation, no meaningful mechanical choices)
- **Player / Review Reception:** _"Spent half the game sorting clutter for +2% stats."_
- **Systemic Classification:** **Surface Mask (Do Not Copy)**

**Base Building / Customization**

- **Surface Polish Level (Art/FX/Audio):** High (Beautiful modular art assets)
- **Grey-Box Systemic Depth:** **High** (Unlocks new automation routes and tactical defense options)
- **Player / Review Reception:** _"Building felt meaningful and drove the late game."_
- **Systemic Classification:** **Load-Bearing Win (Archive)**

#### Red Flag Diagnostic 1.1: The False Positive Trap

Use these two warning conditions to investigate your subject game:

- **Condition A (Visual Masking):** Is a feature praised primarily for its animations, audio punch, or visual spectacle rather than the depth of its underlying mechanical choices?
    
- **Condition B (Gated Fun):** Is a core mechanic only satisfying after the player completes hours of grinding, upgrading, or reading tutorial text?
    

> **DIAGNOSTIC STATUS:**
> 
> - A **YES** marks a possible **False Positive**. Check whether the presentation or progression gate is actually part of the intended experience before labeling it a failure. Record which elements you'd need to reproduce.
>     

#### Extraction Protocol for Load-Bearing Wins

When a feature is verified as a true **Load-Bearing Win**, extract its design rules using these three steps:

1. **Isolate the Math & Rules:** Identify the core variables (e.g., input buffering frames, risk/reward multipliers, resource conversion rates).
    
2. **Identify the Feedback Chain:** Document the exact combination of visual, audio, and gameplay state changes that communicated success to the player.
    
3. **Formulate the Reusable Rule:** Describe the conditions under which it worked. For example, in a fast melee game, a narrow parry window may feel worthwhile when it opens an immediate counterattack. Other combat designs may need a different payoff.
    

### Step 3: Spec Sheet Entry

Once Phase 1 is complete, copy the code block below into your team's project vault (Obsidian, Notion, or local notes file).

```markdown
### Phase 1: Core Fantasy & Load-Bearing Wins
- **Subject Game:** 
- **Candidate or Supported Load-Bearing Win:** 
- **Primary Fantasy Driver Satisfied:** [ ] Mastery | [ ] Autonomy | [ ] Expression | [ ] Destruction | [ ] Other | [ ] Unresolved
- **Why It Worked (Grey-Box Mechanics):** 
- **Extracted Design Rule for Future Vault:**
  - *Rule:* 
- **Lesson record ID / evidence reference:**
```



## Phase 2: Systemic Friction & Collision Autopsy

### Step 1: Concept Guardrail

When reviewing player feedback, critic reviews, or telemetry drop-off charts, you will rarely see players diagnose systemic design flaws directly. Instead, they report **symptoms**:

- _"The mid-game feels like an unbearable grind."_
    
- _"The combat got repetitive and exhausting after 5 hours."_
    
- _"I hated having to stop the action to manage my inventory."_
    

A symptom such as fatigue may come from competing mechanics, tuning, content repetition, bugs or something else. **Systemic Hybridization Collisions** occur when combined systems compete for attention, inputs, screen space or pacing. Test whether the collision explains the observed behavior.

>Surface Symptom ("Boring Mid-Game") ──> Systemic Root Cause (Unseparated Pacing Contradiction)


Treating the symptom (e.g., adding more enemy types or lowering enemy health) will not fix a game with fundamental systemic collision. In this phase, you will trace negative player sentiment directly back to the architectural friction points that caused it.

> When analyzing collisions between sub-genres or perspective models, consult [[Game Design/Genre Dissection/The Hybridization Collision Matrix\|The Hybridization Collision Matrix]] to identify structural conflict patterns (such as Avatar Vulnerability, Pacing Contradiction, or Camera/Control Clashes).

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Team

1. Collect negative player reviews, critical teardowns, or internal post-mortem pain points regarding the subject game.
    
2. Group the complaints by common themes (e.g., pacing, menu overload, difficulty spikes, mechanical confusion).
    
3. Trace each complaint back to its underlying genre collision using the audit table below.
    

#### Phase 2 Audit Table (Systemic Collision Diagnostic)

**Pacing Drop-off at Hour 10**

- **Surface Level Complaint:** _"Game turns into a tedious chore list."_
- **Underlying Systemic Collision:** **Pacing Contradiction:** High-urgency action vs. high-friction manual resource gathering.
- **Root Design Cause:** Forcing real-time combat players to manually micro-manage factory lines without automation.

**Combat Fatigue / Frustration**

- **Surface Level Complaint:** _"Boss fights feel cheap and overwhelming."_
- **Underlying Systemic Collision:** **Attention Split:** 3rd-person reflex combat vs. full-screen skill tree selection.
- **Root Design Cause:** Requiring real-time stance switching through multi-tier sub-menus during active boss attacks.

**High Player Drop-off at Chapter 2**

- **Surface Level Complaint:** _"Stealth mechanics felt terrible and clunky."_
- **Underlying Systemic Collision:** **Camera & Control Conflict:** Top-down tactical vision forced into 1st-person camera.
- **Root Design Cause:** Demanding precision line-of-sight sneaking without providing spatial vision tools (e.g., radar/minimap).

#### Red Flag Diagnostic 2.1: Fatal Systemic Friction

Use these two warning conditions to investigate your subject game:

- **Condition A (Systemic Avoidance):** Did players regularly bypass or express hatred toward a mechanic that was required to complete the main progression loop?
    
- **Condition B (Cognitive Spike):** Did the game force players to juggle two high-urgency mechanics from different genres at the exact same moment without providing automation or pause states?
    

> **DIAGNOSTIC STATUS:**
> 
> - A **YES** marks suspected **Fatal Systemic Friction**. Compare the interaction under different timing, interface, difficulty or training conditions before deciding the cause. Some games intentionally demand divided attention.
>     

#### Forensic Autopsy Protocol for Systemic Friction

When a major collision is diagnosed, run the following 3-part autopsy:

1. **Identify the Collision Class:** Was it an _Attention Split_ (competing focal points), _Avatar Vulnerability_ (menu death), or _Pacing Contradiction_ (conflicting mechanical urgency)?
    
2. **Determine the Failure State:** Did the collision cause players to quit (Choke Point), ignore a system (System Abandonment), or experience cognitive fatigue (Burnout)?
    
3. **Formulate the Lessons Learned:** Record the conditions where the collision occurred, the proposed mitigation and the remaining uncertainty.
    

### Step 3: Spec Sheet Entry

Once Phase 2 is complete, copy the code block below into your team's project vault (Obsidian, Notion, or local notes file).

```markdown
### Phase 2: Systemic Friction & Collision Autopsy
- **Subject Game:** 
- **Observed Surface Symptom:** 
- **Identified Collision Type:** [ ] Attention Split | [ ] Avatar Vulnerability | [ ] Pacing Contradiction | [ ] Control Conflict | [ ] Other | [ ] Unresolved
- **Root Cause Mechanics (supported / suspected / unresolved):** 
- **Forensic Lesson Extracted:**
  - *When [Mechanic A] and [Mechanic B] compete under [Observed Conditions], test [Mitigation Rule / Automation / Phase Separation] while preserving [Intended Challenge].*
- **Lesson record ID / evidence reference:**
```



## Phase 3: Innovation & Convention Subversion Post-Mortem

### Step 1: Concept Guardrail

Genre conventions exist for a reason: they are **mental shortcuts** that allow players to instantly understand how to interact with your game without reading a manual. When a player sees a red barrel, they expect it to explode. when they press `R`, they expect to reload. when they open a map, they expect orientation icons.

The **80/20 Rule of Innovation** is a planning heuristic. It asks designers to keep enough familiar conventions that the new ideas are readable.

Illustrative split: 80% familiar scaffolding and 20% targeted subversion. Those numbers aren't measured proportions or a rule for every game.


Changing a convention can add learning effort, which this workbook calls a **Legibility Tax**. Active reload in Gears of War, for example, adds timing to a familiar action. That investment may be worthwhile if the new decision is satisfying and the rule is readable.

However, if a game subverts a convention purely to be "different", or fails to provide clear visual anchors for the new rule, the subversion becomes a **Gratuitous Innovation**. In this phase, you will evaluate the subject game's rule-breaking choices to determine whether they yielded true innovation or merely created legibility tax and player frustration.

> To analyze how genre conventions can be subverted cleanly without destroying player legibility, consult [[Game Design/Genre Dissection/The Convention Subversion Framework\|The Convention Subversion Framework]].

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Team

1. List 2-4 instances where the subject game intentionally broke, removed, or inverted standard conventions of its base genre.
    
2. Evaluate player reception: _Did players praise the change as fresh and innovative, or did they struggle with confusion, orientation loss, or control frustration?_
    
3. Map the subversions onto the audit table below.
    

#### Phase 3 Audit Table (Subversion Evaluation Matrix)

**Removed UI Minimap in Open-World RPG**

- **Intended Design Goal:** Encourage organic environment exploration.
- **Player Legibility Impact:** **High Friction** (Players lost spatial orientation).
- **Observed Player / Review Result:** _"I spent 30% of my playtime opening the main map menu."_
- **Subversion Outcome:** **Failed Subversion (High Legibility Tax)**

**Replaced XP Levels with Item-Based Mastery**

- **Intended Design Goal:** Encourage build experimentation over grinding.
- **Player Legibility Impact:** **High Clarity** (Clear, tangible item choices).
- **Observed Player / Review Result:** _"Loved that my power was tied to gear synergies rather than level numbers."_
- **Subversion Outcome:** **Successful Innovation (High Payoff)**

**Removed Active Reloading Button**

- **Intended Design Goal:** Force strategic weapon-swapping in combat.
- **Player Legibility Impact:** **Medium Friction** (Violated muscle memory).
- **Observed Player / Review Result:** _"Kept pressing 'R' by accident and dying during fights."_
- **Subversion Outcome:** **Gratuitous Innovation (Muscle Memory Conflict)**

#### Red Flag Diagnostic 3.1: The Gratuitous Innovation Trap

Use these two warning conditions to investigate your subject game:

- **Condition A (Legibility Tax):** Did playtesters or reviewers require extensive tutorial text, menu warnings, or hours of practice just to relearn a basic action that other genre games execute intuitively?
    
- **Condition B (Zero-Sum Subversion):** Did subverting a standard rule increase player friction without delivering a clear, distinct psychological payoff?
    

> **DIAGNOSTIC STATUS:**
> 
> - A **YES** marks possible **Gratuitous Innovation**. Look for whether players understand the new rule, can learn it, and value the resulting choices. Don't treat unfamiliarity alone as failure.
>     

#### Forensic Autopsy Protocol for Subversion Failures

When a subversion failure is identified, run the following recovery protocol:

1. **Identify the Violated Contract:** What standard player expectation or muscle memory shortcut was broken (e.g., camera controls, health regeneration, inventory mapping)?
    
2. **Calculate the Payoff-to-Friction Ratio:** Did the novelty of the new mechanic outweigh the mental fatigue required to learn it?
    
3. **Formulate the Reversion/Anchor Rule:** Determine whether the fix requires **reverting to the industry standard** or **adding strong visual/audio legibility anchors** to support the subversion.
    

### Step 3: Spec Sheet Entry

Once Phase 3 is complete, copy the code block below into your team's project vault (Obsidian, Notion, or local notes file).

```markdown
### Phase 3: Innovation & Convention Subversion Post-Mortem
- **Subject Game:** 
- **Subverted Convention Audited:** 
- **Intent vs. Reality:** 
- **Legibility Assessment:** [ ] High Payoff | [ ] Gratuitous Friction | [ ] Mixed / Context-dependent | [ ] Unresolved
- **Extracted Design Lesson:**
  - *Lesson:* Under [Observed Conditions], test whether [Legibility Anchor / Mechanical Payoff] supports the departure from [Standard Convention].
- **Lesson record ID / evidence reference:**
```



## Phase 4: Theoretical Redesign & Fix Protocols

### Step 1: Concept Guardrail

Identifying flaws in a shipped or post-mortem game is only half the exercise. The true test of design mastery is **Redesign Execution**: engineering concrete, systemic fixes for those flaws without destroying what made the game special in the first place.

The primary trap during a post-mortem redesign is **Over-Correction**:

Compare the friction removed against damage to existing strengths. The comparison is qualitative unless you define compatible measures.


If a game’s combat was praised for being visceral and chaotic (Load-Bearing Win), but players hated taking damage while navigating full-screen inventory menus (Systemic Friction), deleting the inventory system entirely or making combat slow and turn-based is an over-correction. You have eliminated the friction, but you destroyed the core fantasy in the process.

A successful redesign acts as surgical intervention: it isolates the broken systemic connection, replaces or decouples the clashing rules, and leaves the surrounding load-bearing mechanics intact.

> Review [[Game Design/Genre Dissection/The Genre Execution and Scoping Blueprint\|The Genre Execution and Scoping Blueprint]] to ensure your proposed redesign fix aligns with reasonable technical scope and systemic complexity.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Team

1. Take the top systemic failures and failed subversions identified in Phase 2 and Phase 3.
    
2. For each failure, engineer a specific, rule-based redesign pass.
    
3. Stress-test your redesign against Phase 1: _Does this proposed fix preserve our primary load-bearing wins, or does it accidentally neutralize them?_
    

#### Phase 4 Audit Table (Theoretical Redesign Matrix)

**Menu Death during Boss Fights** (Phase 2 Collision)**

- **Original mechanic and observed limitation:** Full-screen skill tree and stance wheel required in real-time combat.
- **Proposed Redesign Pass:** Convert stance switches to contextual 1-button triggers on dodge/parry.
- **Preserved Load-Bearing Win:** Fast, fluid, visceral action combat.
- **Expected Outcome:** Eliminates menu deaths while increasing combat momentum.

**Pacing Crash in Chapter 2** (Phase 2 Collision)**

- **Original Broken Mechanic:** Manual resource mining required to fuel weapon crafting.
- **Proposed Redesign Pass:** Replace manual mining with automated "Supply Drops" awarded via combat performance.
- **Preserved Load-Bearing Win:** Deep weapon customization and interaction theorycrafting.
- **Expected Outcome:** Removes tedious harvesting grind while reinforcing the combat loop.

**Spatial Disorientation** (Phase 3 Subversion)**

- **Original Broken Mechanic:** Removed minimap and HUD navigation icons entirely.
- **Proposed Redesign Pass:** Re-introduce a minimalist compass bar with distance pings. keep full minimap off screen.
- **Preserved Load-Bearing Win:** Organic, immersive environmental discovery.
- **Expected Outcome:** Restores navigation clarity without cluttering the screen view.

#### Red Flag Diagnostic 4.1: The Over-Correction Trap

Use these two warning conditions to investigate your proposed redesigns:

- **Condition A (Collateral Damage):** Does your proposed fix simplify a broken mechanic by removing or diluting the core risk/reward loop that players originally loved?
    
- **Condition B (Identity Erasure):** Does your fix make the game feel so safe and conventional that it loses its unique genre hook entirely?
    

> **DIAGNOSTIC STATUS:**
> 
> - A **YES** marks possible **Over-Correction**. Revisit the proposal with the intended fantasy and test whether it preserves the parts of the experience players value.
>     

#### Redesign Protocols for Phase 4

When formulating a fix for a systemic failure, apply one of these three surgical protocols:

##### Protocol A: Surgical Isolation (Decouple & Separate)

If two systems compete for immediate attention, try time separation or different camera states before deleting either one. Check whether this changes the pacing or removes useful pressure.

- **Candidate Redesign Rule:** _When the player enters (State A), System B is paused or converted into an automated background process until (State A) resolves._
    

##### Protocol B: Cognitive Offloading (Delegate to Code)

Try automating or simplifying a secondary task when it competes with the primary one. Keep meaningful player decisions where they're part of the fantasy and expose what the automation does.

- **Candidate Redesign Rule:** _Automate (Secondary Task) via contextual AI triggers whenever the player is actively engaged in (Primary High-Urgency Loop)._
    

##### Protocol C: Re-Anchoring (Provide Visual / Audio Scaffolding)

If a changed convention confuses players, test stronger cues through sight, sound or haptics. Use equivalent channels for information necessary to play.

- **Candidate Redesign Rule:** _Whenever (Subverted Rule) triggers, immediately play (High-Contrast Visual/Audio Cue) to anchor player legibility._
    

### Step 3: Spec Sheet Entry

Once Phase 4 is complete, copy the code block below into your team's project vault (Obsidian, Notion, or local notes file).

```markdown
### Phase 4: Theoretical Redesign & Fix Protocols
- **Subject Game:** 
- **Systemic Failure Addressed:** 
- **Original Mechanic:** 
- **Proposed Redesign Pass:** 
- **Redesign Protocol Selected:** [ ] Surgical Isolation | [ ] Cognitive Offloading | [ ] Re-Anchoring | [ ] Other | [ ] No redesign proposed
- **Protected Load-Bearing Win:** 
  - *Verification:* Fix removes friction without degrading [Primary Fantasy / Core Loop].
- **Lesson record ID / evidence reference:**
```



## Phase 5: Transferable Design Rules & Vault Extraction

### Step 1: Concept Guardrail

A post-mortem only earns its time when someone can use what you learned during the next project.

**Design Amnesia** is when a team loses useful lessons as people, tools and projects change.

A **Transferable Design Rule** records the context, observation and recommended action so the next team can test whether it applies.

Optional process measure: divide the number of actionable, recorded insights by the number reviewed. This measures documentation coverage, not institutional memory itself.



An if-then rule can be useful, but a hypothesis, counterexample or unresolved question can be valuable too. Tag each with its evidence and confidence.

> Cross-reference your extracted rules with the [[Game Design/Genre Dissection/Genre Glossary\|Genre Glossary]] to standardize terminology across your team's documentation vault.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Team

1. Review the outputs from Phase 1 (Load-Bearing Wins), Phase 2 (Systemic Collisions), Phase 3 (Subversion Failures), and Phase 4 (Redesign Passes).
    
2. Distill each finding down to a contextual design recommendation with its evidence.
    
3. Map your extracted rules onto the audit table below to verify their clarity and future applicability.
    

#### Phase 5 Audit Table (Rule Extraction Matrix)

**Parry Feedback Win** (Phase 1)

- **Original Context:** High-risk timing window with instant posture reward.
- **Transferable Design Rule (Vault Directive):** **Rule 1:** In fast melee combat, try giving a narrow parry window an immediate counterattack opportunity.
- **Application to Future Projects:** Test in future melee/action prototypes with similar pacing.

**Menu Death Collision** (Phase 2)

- **Original Context:** Player dying while managing inventory in combat.
- **Transferable Design Rule (Vault Directive):** **Rule 2:** Where menu use isn't meant to be a combat risk, protect players from unavoidable damage during full-screen navigation.
- **Application to Future Projects:** UI/UX and gameplay review item.

**Minimap Subversion** (Phase 3)

- **Original Context:** Removing minimap caused spatial disorientation.
- **Transferable Design Rule (Vault Directive):** **Rule 3:** When removing navigation HUD elements, test alternate cues, such as landmarks or compass cues.
- **Application to Future Projects:** Pre-production checklist item for open-world design.

#### Red Flag Diagnostic 5.1: The Design Amnesia Trap

Use these two warning conditions to investigate your team's post-mortem process:

- **Condition A (Vague Conclusions):** Are your post-mortem takeaways phrased as broad complaints (e.g., _"We need better pacing next time"_) rather than explicit, enforceable design rules?
    
- **Condition B (Siloed Knowledge):** Do post-mortem findings remain trapped in a presentation slide deck or retrospective doc that no engineer or designer consults when starting a new project?
    

> **DIAGNOSTIC STATUS:**
> 
> - If you answered **YES** to either condition, flag possible **Design Amnesia**. Check whether the lesson has a usable context, evidence record and owner before concluding that the same design debt will recur.
>     

#### Rule Formulation Protocol

To ensure an extracted design rule is actionable for future projects, structure it using this 3-part blueprint:

1. **The Condition:** State the context or mechanic being implemented (_"When implementing real-time combat menus..."_).
    
2. **The Constraint:** State a testable recommendation (e.g., _'Keep the combat avatar and immediate threats visible while using a menu'_). A numeric screen-space target is a prototype choice, not a universal rule.
    
3. **The Payoff:** State the psychological or usability goal (_"...so that spatial awareness and combat reactivity remain uninterrupted."_).
    

### Step 3: Spec Sheet Entry

Once Phase 5 is complete, copy the code block below into your team's permanent design vault (Obsidian, Notion, or internal wiki).

```markdown
### Phase 5: Transferable Design Rules & Vault Extraction
- **Subject Game Audited:** 
- **Extracted Design Directive 1:** 
  - *Rule:* 
  - *Applicability:* [ ] Combat | [ ] Economy | [ ] UI/UX | [ ] World Structure
- **Extracted Design Directive 2:** 
  - *Rule:* 
  - *Applicability:* [ ] Combat | [ ] Economy | [ ] UI/UX | [ ] World Structure
- **Vault Location Updated:** 
- **Lesson record ID / evidence reference:**
```



## Master Deliverable: The Design Autopsy Brief

### Synthesizing Your Teardown into an Actionable Brief

Once you have completed the forensic audits across Phases 1 through 5, copy the Markdown block below into your team's knowledge base or project vault (Obsidian, Notion, or local wiki).

The **Design Autopsy Brief** is a place to record findings, proposed redesigns and lessons worth revisiting. Keep the source evidence and any dissent attached to it.

```markdown
# [Game Title]: Design Autopsy & Teardown Brief

> **Status:** In Review / Findings Recorded / Follow-up Pending / Closed within Scope  
> **Subject Game:** [Title & Version/Build Audited]  
> **Teardown Type:** [ ] Internal Post-Mortem | [ ] External Game Teardown  
> **Core Genre Hybrid:** [e.g., FPS + RTS / Action RPG + Automation]  
> **Auditors / Analysts:** [Names / Disciplines]  

---

## 1. Executive Summary & Core Fantasy
- **Primary Psychological Fantasy:** [e.g., Tactical Mastery / Creative Expression / High-Speed Destruction]
- **Core Loop Summary:** 
- **Overall Teardown Findings:** [Brief summary within the observed scope, including unresolved questions]

---

## 2. Load-Bearing Design Wins (Candidate or Supported)
- **Primary Load-Bearing Win:** 
- **Why It Worked (Grey-Box Mechanics):** 
- **Primary Psychological Driver Satisfied:** [ ] Mastery | [ ] Autonomy | [ ] Expression | [ ] Destruction | [ ] Other | [ ] Unresolved
- **Extracted Reusable Design Rule:** 
  - *Rule:* 

---

## 3. Autopsy of Systemic Failures & Collisions
- **Primary Systemic Friction Point:** 
- **Observed Surface Symptom:** [e.g., "Mid-game pacing crash at hour 10"]
- **Identified Collision Type:** [ ] Attention Split | [ ] Avatar Vulnerability | [ ] Pacing Contradiction | [ ] Control Conflict | [ ] Other | [ ] Unresolved
- **Root Cause Mechanics (supported / suspected / unresolved):** 
- **Forensic Lesson Learned:** 

---

## 4. Innovation & Convention Subversion Post-Mortem
- **Subverted Genre Convention:** 
- **Legibility Assessment:** [ ] High Payoff | [ ] Gratuitous Friction | [ ] Mixed / Context-dependent | [ ] Unresolved
- **Key Takeaway:** 

---

## 5. Theoretical Redesign Pass (The Surgical Fix)
- **Identified Failure Addressed:** 
- **Original Broken Mechanic:** 
- **Proposed Redesign Pass:** 
- **Redesign Protocol Selected:** [ ] Surgical Isolation | [ ] Cognitive Offloading | [ ] Re-Anchoring | [ ] Other | [ ] No redesign proposed
- **Protected Load-Bearing Win:** [Verifying fix doesn't destroy the core fantasy]

---

## 6. Contextual Transferable Design Rules (Vault Directives)
*Record these recommendations, evidence and applicability in your studio's design wiki:*

1. **Directive 1 (Combat / Controls):** 
2. **Directive 2 (UI / UX / Cognitive Load):** 
3. **Directive 3 (Pacing / Economy):** 

## 7. Evidence & Lesson Record
*Repeat for each distinct finding. Reference the ID from the relevant sections above.*
- Lesson ID / affected phase:
- Build / mode / situation / source:
- Intended experience (documented or inferred):
- Observation and evidence limitations:
- Explanation / competing explanations:
- Proposed change / actual test result (if any):
- Recommendation / applicable conditions / exceptions:
- Confidence / next question / owner or responsible reviewer:
- Evidence location:
```

## Worked Example: Marsh Warden Design Autopsy Brief

Continue the fictional MW-01 investigation from the health check. In this hypothetical follow-up, players interpret the grazer's reaction on an unfamiliar crossing and choose their own lure placements. This illustrates how to record a lesson, not a claim about a shipped game or a real study.

| **Field** | **Current record** |
|---|---|
| Scope | Internal retrospective of one prototype decision; build ID and sample size not supplied. |
| Intended experience | Learn creature behavior and use that knowledge to choose a crossing. |
| Candidate load-bearing win | Independent placement and route choice after readable creature feedback. |
| Systemic friction | Earlier players mistook an obscured reaction for a failed lure; no confirmed genre collision. |
| Convention subversion | Not assessed. No claim about genre-wide expectations. |
| Change and result | Reaction cue added in the hypothetical follow-up; players describe the response and choose placements. |
| Alternative explanations | Prior learning, layout differences or other changes may contribute. |
| Proposed redesign | No additional redesign justified by this example alone. |
| Lesson ID | MW-01; retain the original health check evidence reference. |
| Transferable recommendation | When interpreting a tool's effect is necessary for the next meaningful choice, test feedback that communicates the effect without choosing for the player. |
| Applicability and exceptions | Relevant to observation-driven challenges; direct recommendations may be appropriate when route selection is not the intended challenge. |
| Confidence and follow-up | Candidate lesson; compare conditions and test unfamiliar situations before adopting it as a studio rule. |

Record the lesson with its limitations even when the project is finished. A retrospective can close within its scope while a recommendation remains unverified. The next project should inherit the question and evidence, not an obligation to implement the same solution.

Keep a dated evidence record with each phase output (build, observation, source, competing explanations, confidence, proposed test and owner). Use [[Game Design/Theory/Analysis of Successful Game Designs\|Analysis of Successful Game Designs]] for examples of analytical scope and [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check Workbook]] when the subject is still in production. For game feel, see Steve Swink, [*Game Feel: A Game Designer's Guide to Virtual Sensation*](https://www.routledge.com/Game-Feel-A-Games-Designers-Guide-to-Virtual-Sensation/Swink/p/book/9780123743282) (2008). For connecting rules to player experience, see Robin Hunicke, Marc LeBlanc and Robert Zubek, [*MDA: A Formal Approach to Game Design and Game Research*](https://aaai.org/papers/ws04-04-001-mda-a-formal-approach-to-game-design-and-game-research/) (2004).

The [[Game Design/Game Design Production and Collaboration/Feature Handoff and Release Readiness\|feature handoff and release readiness]] chapter connects the autopsy to what the team needs to maintain and support the feature afterward.

## Separate observation, explanation and recommendation

A teardown can be useful without privileged information about production. Record the difference between the behavior you reproduced and your explanation for it.

| Record | Example |
|---|---|
| Observation | In a replay, players repeatedly abandon a side route after seeing its reward. |
| Interpretation | The route's travel time may exceed its perceived value. |
| Alternative | The entrance cue may be unclear, or players may already have enough of the reward. |
| Proposed test | Keep the route and cue unchanged. Compare two reward values. |
| Transferable question | What makes an optional detour worth its opportunity cost? |

> [!WARNING] Don't attribute an intention you cannot establish
> A mechanic that appears awkward may be the result of a constraint, a deliberate tradeoff or an unrecognized problem. Without contemporary evidence from its creators, treat your account as a design interpretation.

In the brief, record the version, mode and reproduction steps alongside the observation. A recommendation for a different game should state which conditions need to be similar before applying it.

## Carry a lesson into the next project

A supported lesson from an autopsy can inform a new context brief without becoming a universal rule. If it suggests a different feature or content family, retain the conditions under which the original observation was made and identify the new question to investigate. The [[Game Design/Workbooks & Tools/Pre-Production/Prototype Planning & Evaluation Workbook|Prototype Planning & Evaluation Workbook]] helps test that question; the [[Game Design/Workbooks & Tools/Production & Maintenance/Content Design & Scaling Workbook|Content Design & Scaling Workbook]] helps establish whether a reusable authoring pattern can support the new content promise.

Return to the [[Game Design/Workbooks & Tools/Workbook Directory|Workbook Directory]] to select the next investigation.
