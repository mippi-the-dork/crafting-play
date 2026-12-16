---
{"dg-publish":true,"permalink":"/game-design/workbooks-and-tools/ideation-and-discovery/unfiltered-ideation-and-the-context-dump/","dg-note-properties":{}}
---

> **Status: Needs Polish.** A working capture and sorting exercise. The brief is a statement of intent, not proof that the design works.

Ideas are cheap to capture and expensive to implement. In a studio, a casual conversation can reveal a great mechanic or a dependency nobody saw coming. On a small team or solo project, you may need to create that conversation yourself. If you're already deciding between genre patterns, the [[Game Design/Genre Dissection/Genre Dissection\|Genre Dissection]] reference can help you describe them without committing to every convention. [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses\|Research questions and hypotheses]] can turn uncertain ideas into testable assumptions when the project is ready. When an idea depends on the story, [[Game Design/Narrative and Quest Design/Narrative Design Fundamentals\|narrative fundamentals]] helps translate the premise into playable actions and consequences. For proposals involving currencies, [[Game Design/Advanced Systems and Economy Design/Game Economy Fundamentals\|game economy fundamentals]] helps identify what decision each resource is meant to support.

The trick is to get the ideas out of your head before you decide what to build. A clean spec written too early can make an untested idea look like a commitment.

Use this worksheet to capture raw concepts, then sort them into a brief that tells collaborators what the game is trying to be and what's still unknown.


> ## **Worksheet Objectives**
> 
> 1. **Externalize High-Level Vision:** Turn abstract "maybe" ideas into documented design intent.
>     
> 2. **Uncover Invisible Dependencies:** Identify hidden design bottlenecks (e.g., _"We can't solve character progression until we settle economy scaling"_) before touching code.
>     
> 3. **Establish Project Anchor Points:** Filter raw enthusiasm down into non-negotiable design pillars and explicit out-of-scope guardrails.
>     
> 4. **Create a Living Context Brief:** Produce a single, shared source of truth that communicates the overall direction and philosophy of your project to anyone, or anything, assisting in its development.
>     

## Instructions & Mindset

Before proceeding to the exercises, adopt the following rules for this stage:

- **Silence the Producer Mind:** During capture, don't filter ideas by budget or technical cost. Flag known risks if they come up. Feasibility checks happen before committing work.
    
- **Embrace the "Maybes":** If a feature is something you _might_ add down the line, write it down alongside the condition that would trigger it (e.g., _"Maybe add an durability system IF combat feels too forgiving"_).
    
- **Prioritize Raw Intent Over Organization:** Messy clarity is better than pristine ambiguity. Don't worry about formatting, grammar, or polished terminology during the dump phase.

## Quick worksheet: turn an idea into a question

Use this when someone has a pitch but the team isn't ready to commit to a feature. Fill one out for an idea that affects the way the game plays. Capture the idea without promising to build it.

```markdown
### Idea card
- Idea or problem:
- Intended player experience:
- What the player would actually do:
- Why this might support the experience:
- Assumption we haven't tested:
- What is outside this idea:
- Smallest next investigation:
- Decision owner:
- Status: Exploring / Testing / Accepted / Rejected
```

**Using this worksheet:** Use the idea card for a single question. Give it a stable ID if it will carry into another investigation. When consolidating, move the intended experience into the vision anchor, excluded behavior into guardrails and the untested idea into the Exploration Sandbox or Active Design Blockers as appropriate. Don't move it into Confirmed Core Loop & Active Features until the decision is actually made. For fields that don't apply, write Not applicable and a short reason. Use Unknown for missing information, Pending for work not yet performed and a link for information already recorded elsewhere. On a small project, keep the card as the working record and expand only when the decision needs it.

**Worked example: Marsh Warden.** This fictional project carries through the four workbooks. See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Worked example: Marsh Warden\|the original design example]] for its creature and tool rules. A team member proposes an automatic tracker that highlights the safest crossing.

| Field | Example entry |
|---|---|
| Intended experience | Feel like a capable field specialist |
| Player action | Observe a reed grazer and decide where to place a sound lure |
| Assumption | An automatic tracker helps players learn without making observation unnecessary |
| Out of scope | A full tracking upgrade tree |
| Next investigation | Compare behavior clues with a direct route suggestion in one crossing |

Keep the tracker in exploration until the question is answered. It is not a confirmed pillar just because it appears in the pitch. If the idea needs a playable test, continue to [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook#Quick worksheet: make a concept testable\|the concept worksheet]]. If the intent is still vague, use [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Turn a promise into playable work\|the player fantasy framework]].

## Phase 1: The Unfiltered Spew (Stream-of-Consciousness Capture)

The goal is to capture ideas while they're fresh. Don't stop to polish sentences or turn them into tasks.

### Execution Rules

1. **Set a Timer:** Block off 20 to 30 minutes without interruptions.
    
2. **Use High-Speed Capture:** Use voice-to-text on your phone/computer, a recorded audio log, or rapid typing in a raw text file (`.txt` or Scratchpad). Speak or type as fast as you think.
    
3. **Defer Editing:** Resist editing until capture is over. Correct a mistake if it prevents you from capturing the thought or using your preferred input method; the exercise is about separating ideation from evaluation, not enforcing a particular typing technique. If you contradict yourself, record both thoughts (e.g., _"Actually, scratch that, what if it's turn-based instead?"_).
    
4. **Log the Hesitations:** If you aren't sure about something, log the _reason_ you are unsure (e.g., _"I want active reload, but it might distract from tactical positioning"_).
    

### Trigger Prompts for the Capture Session

If you get stuck, use these four prompt categories to get back into the ideas:

#### 1. Core Fantasy & Emotional Hook

- What is the absolute coolest thing a player will do in this game?
    
- What specific feeling should the player have during a high-stakes moment (e.g., panicking, feeling like a tactical mastermind, relaxed exploration)?
    
- If a player is telling a friend about their play session, what specific story or moment are they describing?
    

#### 2. Mechanics, Systems, & "Maybes"

- What are all the mechanical systems floating around in your head, confirmed or unconfirmed?
    
- What are the "maybe" features? List them alongside their conditional triggers (e.g., _"Maybe add hunger mechanics IF the game feels too easy"_).
    
- What controls or inputs feel non-negotiable?
    

#### 3. Steals, Inspirations, & Genre Irritations

- What moments or principles from other games inspire this design? What do you want to learn from them, and how would you adapt those lessons for your project?
    
- What annoys you about existing games in this genre that this project will fix or do differently?
    
- What games does this look like on the surface, and where does it break away from them?
    

#### 4. Unsolved Dependencies & Blockers

- What design problems are currently keeping you up at night?
    
- What are the "We can't decide X until we solve Y" bottlenecks currently sitting in your path?
    
- What edge cases are you worried might break the core loop?

## Phase 2: Signal Extraction & Clustering

Once the raw capture is complete, you will have a disorganized wall of text or a rough audio transcript. In this phase, parse that text and group the raw thoughts into five functional design buckets.

### The 5 Context Buckets

Review your raw capture and highlight or move statements into the following categories:

|**Bucket**|**Definition**|**What to Extract**|
|---|---|---|
|**1. Emotional Thesis**|The core fantasy, tone, and player feelings.|Desired player emotions, pacing notes, fantasy tropes to embrace or subvert.|
|**2. Signature Beats**|Specific moments, scenarios, or set-pieces envisioned.|"The player drops into a dark room with only a flare," "Executing a perfect combo chains across three enemies."|
|**3. Core Loop & Active Features**|Candidate mechanics that may be necessary for the game to function at a baseline level.|Primary movement, primary verbs, win/loss conditions, core progression loops.|
|**4. Feature Backlog & Conditions**|Unconfirmed "maybe" ideas and experimental mechanics.|Any feature logged with a conditional trigger (e.g., "Add weapon durability _if_ ammo scarcity isn't enough").|
|**5. Design Blockers & Dependencies**|Open questions, missing system connections, and unresolved logic.|"How do players acquire new skills?", "Does inventory pause the game or run in real-time?"|

A thought can belong to more than one bucket. Keep a reference to the original capture when its wording matters. Sorting an idea into the core loop bucket doesn't approve it; separate agreed direction from proposed mechanics when writing the brief.

## Phase 3: High-Level Vision Anchoring

With the ideas sorted, propose the game's core fantasy, pillars and scope boundaries. Treat them as working commitments that can change when playtesting or feasibility gives you a good reason.

### 1. The Core Fantasy Statement (1-2 Sentences)

Combine your **Emotional Thesis** and **Signature Beats** into a single statement describing what the game is and how it feels to play.

- **Formula:** _"(Game Title) is a (Genre) where players experience (Core Emotional Hook) by (Primary Verbs), featuring (Key Differentiator)."_
    
- **Example:** _"Project Void is a tactical survival horror game where players experience overwhelming vulnerability by scavenging space stations with failing power, relying on sound cues rather than firepower to survive."_
    

### 2. Establish Design Pillars (3-4 Max)

Design pillars help you choose between competing ideas. Start with three or four as a working target, not a universal limit. Each should describe an intended experience or a meaningful constraint.

- **Criteria for a Good Pillar:**
    
    - It must be specific enough to reject features (e.g., _"Movement is always momentum-based"_ is actionable. _"Gameplay is fun"_ is useless).
        
    - It must reflect the emotional thesis established in Phase 2.
        
- **Format:**
    
    - **Pillar 1: (Name)** - (1-sentence explanation of how this dictates design).
        
    - **Pillar 2: (Name)** - (1-sentence explanation of how this dictates design).
        
    - **Pillar 3: (Name)** - (1-sentence explanation of how this dictates design).
        

### 3. Define Out-of-Scope Guardrails ("What We Are NOT Doing")

Explicitly defining what your project avoids is just as important as defining what it includes. Identify elements common to your genre that you are intentionally excluding to protect scope or vision.

- _Example:_ _"We are NOT making a multiplayer game. All mechanics must support a single-player focus."_
    
- _Example:_ _"We are NOT implementing deep crafting. equipment is acquired strictly through combat or exploration."_
    

## Phase 4: The Living Context Brief (Master Template)

The final output is the **Living Context Brief**. Keep it somewhere your team can find it, link to it from other design docs and assign an owner. Share only the information appropriate to the audience and tooling.

Copy and fill out the template below using the results from Phases 1-3. Confirmed means agreed as part of the current plan, not implemented, validated or approved for production. If nothing has been agreed yet, leave that section open and retain the candidates in exploration.

```markdown
# [Project Working Title] - Living Context Brief

* **Owner / version:**
* **Decision scope:** [Exploration / Prototype / Production planning]
* **Next review:**

## 1. High-Level Vision Anchor
* **Core Fantasy Statement:** [Insert 1-2 sentence fantasy statement]
* **Target Audience / Mood:** [Who is this for? What should it feel like?]
* **Design Pillars:**
  1. **[Pillar 1 Title]:** [Short description]
  2. **[Pillar 2 Title]:** [Short description]
  3. **[Pillar 3 Title]:** [Short description]

## 2. Explicit Out-of-Scope Guardrails
* [Guardrail 1: e.g., No procedural generation. Maps are hand-crafted.]
* [Guardrail 2: e.g., No real-time combat. All encounters are strictly turn-based.]
* [Guardrail 3: e.g., No cosmetic customization system.]

## 3. Confirmed Core Loop & Active Features
* **Primary Loop:** [Step 1] -> [Step 2] -> [Step 3]
* **Active Systems:**
  * **[System 1]:** [Brief overview of functionality]
  * **[System 2]:** [Brief overview of functionality]

## 4. Exploration Sandbox (Conditional & "Maybe" Features)
| Feature / System Idea | Conditional Trigger (What justifies investigating this?) | Status |
| :--- | :--- | :--- |
| [e.g., Weapon Durability] | [If evidence suggests insufficient combat stakes; compare causes before testing durability] | Exploring |
| [e.g., Skill Tree] | [If flat stat upgrades lack long-term progression depth] | On Hold |

## 5. Active Design Blockers & Open Dependencies
* **[Blocker 1]:** [e.g., How does health recovery work without breaking the tension loop?]
  * *Current Hypotheses:* [Option A vs Option B]
* **[Blocker 2]:** [e.g., We cannot lock down ammo distribution until enemy health pools are balanced.]
```


## Section 5: Document Lifecycle & Readiness Checklist

A Living Context Brief is a record of current intent, not a spec that stays correct forever. Update it as prototypes, playtests and feasibility work change your understanding.

  
### Living Document Protocol (Keeping It Alive)

1. **The Sandbox Rule:** Put untested feature ideas in the Exploration Sandbox first. Define what would justify trying them, then distinguish a prototype decision from a production commitment.
    
      
    
2. **Scope Audits:** Review Section 2 at a sprint or milestone boundary. If a feature conflicts with scope or pillars, decide whether to drop it, test it separately or explicitly revise the scope.
    
      
    
3. **Resolving Blockers:** When evidence resolves a blocker, record the decision, its rationale and who owns it. Promote the mechanic to Section 3 only when the team agrees it's part of the current plan.
    
      
    

### Readiness Audit Checklist

Before using your Living Context Brief to write technical specifications, build prototypes, or feed external tooling, verify that it passes this readiness check:

|**Check**|**Requirement**|**Status**|
|---|---|---|
|**High-Level Clarity**|Can a collaborator or playtester read Section 1 and immediately explain the game's core hook without asking for clarification?|[ ]|
|**Pillar Actionability**|Does every Design Pillar pass the "Rejection Test"? (Does it provide enough clarity to actively reject an out-of-scope feature?)|[ ]|
|**Guardrail Strictness**|Are the important scope exclusions explicit? Three is a useful starting target, not a requirement.|[ ]|
|**Explicit Bottlenecks**|Are all known "We can't solve X until Y" design dependencies logged with current hypotheses?|[ ]|

### Carry decisions forward between workbooks

Give an important question a short ID so you can find it again when the game changes. You don't need a new document for every question. A table in the Living Context Brief, the design document or the team's task tracker works fine.

| Field | Example |
|---|---|
| ID | H-03 |
| Intent | Make risky movement a deliberate choice while scavenging. |
| Current hypothesis | Sprinting makes enough noise that players consider alternate routes. |
| Evidence and build | Prototype A, three players missed the noise feedback. This is an observation, not proof that all players miss it. |
| Decision and reason | Keep the speed trade-off and try a stronger noise cue before adding more enemies. |
| Owner and next check | Gameplay designer and audio designer, review the revised cue in the next playtest. |
| Status | Testing, accepted, rejected or revisit when dependencies change. |

These are illustrative fields, not extra sign-off requirements. Keep earlier decisions and their reasons, even when you change direction. The same ID can follow the question from a prototype into the health check and finally a post-mortem. This is more useful than rewriting the feature's entire history whenever the game changes.

## Before you hand off the brief

A completed capture session is not a completed design. Sort each important idea into a next action: clarify intent, investigate a dependency, prototype a hypothesis, or leave it out of scope. Record why you chose that action.

Return to Marsh Warden's proposed automatic tracker. Give the question an identifier such as MW-01. The intended experience is interpreting animal behavior, the candidate feature is a placement recommendation, and the uncertainty is whether the recommendation replaces the observation decision. Keep the feature conditional until a test addresses that uncertainty.

| Handoff field | Example |
|---|---|
| Question ID | MW-01 |
| Intended experience | Feel capable of reading the marsh |
| Current commitment | Keep the lure interaction in the prototype |
| Unconfirmed proposal | Add a recommended lure placement |
| Next investigation | Compare behavior clues with and without a recommendation |
| Owner | Designer |
| Decision status | Exploring |

Your brief is ready for the next workbook when a collaborator can identify the intended experience, distinguish decisions from proposals, and identify what to investigate next. An unresolved question is acceptable; an unresolved question disguised as an approved feature is not.

See [[Game Design/Game Design Production and Collaboration/Feature Ownership and Decision Making|feature ownership]] for assigning decision responsibility.

## Section 6: Next Steps in the Pipeline

With your **Living Context Brief** established, you now have a high-level anchor for your project's vision, boundaries, and open questions.

  

To take these ideas from initial capture to technical validation, proceed to the next workbook in the pipeline:

- **Next Workbook:** [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook\|Concept Stress-Test Workbook]] - _Deconstruct your core mechanics, evaluate technical feasibility, and stress-test your design assumptions before committing to production._

- **Related Models:** [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK Model]] | [[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|MDA Framework]]


## Section 7: Worked Example (From Raw Spew to Context Brief)

To see how this process works in practice, consider this example walk-through for a hypothetical solo-developed project, **Project Rust & Shadow**.

### Step 1: The Raw Voice-to-Text Spew (Snippet)

> _"Okay so I want to make this game where you play as an old mech pilot trapped on a scrap planet. It's top-down or maybe isometric, super gritty. You're scavenging parts, but every time you move it makes noise, right? So sound is like super important. Maybe if you sprint your engine overheats and blips on enemy radar. What if there's no UI for heat and you have to listen to the engine whining? That'd be sick. Wait, is it an extraction shooter? No, I don't want forced multiplayer. Single-player only. But I want that feeling of high-stakes extraction where if you die you lose your haul. Maybe a durability system for parts? Actually, durability sucks if it feels tedious, so only break parts if you take critical heat damage. We can't figure out how the scrap economy works until we know how many parts drop per encounter though. Need to solve that."_
> 
>   

### Step 2: Signal Extraction & Clustering

Using the 5 Context Buckets, the developer parses the raw dump:


- **Emotional Thesis:** High-stakes tension, methodical stealth through sound management, feeling like a vulnerable mech scavenger.  
    
- **Signature Beats:** Engine audio cues indicating heat level instead of UI meters. Scrambling to extract before enemy radar locks on.
    
- **Core Loop & Active Features:** Scavenging, heat and sound management, single-player extraction. Top-down vs isometric framing is still a camera decision to test.
    
- **Feature Backlog & Conditions:** Part durability system _(Condition: Only apply durability penalties if the player overheats the engine, not on standard wear-and-tear)_.
    
- **Design Blockers & Dependencies:** Scrap economy scaling is locked behind determining average part drop rates per encounter.
    

### Step 3: The Resulting Living Context Brief

For this fictional example, assume the developer has chosen single-player scavenging and heat/noise management as the prototype direction. The implementation and experience remain unvalidated. Dynamic weather is an additional idea captured during sorting, not a finding from the raw excerpt.

```markdown
# Project Rust & Shadow - Living Context Brief

* **Owner / version:** Solo developer / illustrative initial brief
* **Decision scope:** Prototype
* **Next review:** After the first scavenging and extraction test

## 1. High-Level Vision Anchor
* **Core Fantasy Statement:** Project Rust & Shadow is a single-player tactical survival game where players pilot a rickety scrap mech, balancing noise emission and engine heat while scavenging high-value salvage from hostile zones.
* **Target Audience / Mood:** Players who enjoy deliberate stealth and extraction decisions / Tense, methodical, uneasy.
* **Design Pillars:**
  1. **Audio as Primary UI:** Engine stress and enemy threats are communicated primarily through sound. Prototype equivalent readable visual cues so important information isn't audio-only.
  2. **Risk-Driven Locomotion:** Every movement choice balances speed against noise signature. Fast movement is a tactical liability.
  3. **High-Stakes Salvage:** Extraction is always opt-in, but failure means losing collected loot.

## 2. Explicit Out-of-Scope Guardrails
* **No Multiplayer / PVP:** The game is strictly a single-player offline experience.
* **No Tedious Durability:** Parts don't degrade through normal use. Critical thermal damage is still an experiment.
* **No Direct Dogfighting:** Mechs are slow and vulnerable. Head-on combat is a failure state, not the primary loop.

## 3. Confirmed Core Loop & Active Features
* **Primary Loop:** Deploy into drop zone -> Scavenge scrap while managing heat/sound -> Reach extraction point -> Upgrade mech at home base.
* **Active Systems (prototype commitments, not validated):**
  * **Thermal & Acoustic Emission:** Mech movement generates heat and sound, triggering enemy AI alerts.
  * **Audio-Driven Engine State:** Whines and rattles signal engine stress. Test parallel visual feedback without a cluttered HUD.

## 4. Exploration Sandbox (Conditional & "Maybe" Features)
| Feature / System Idea | Conditional Trigger (What justifies investigating this?) | Status |
| :--- | :--- | :--- |
| Critical Component Damage | If playtesters find overheating has no real consequences | Exploring |
| Dynamic Weather Interference | If radar mechanics need more tactical variance in late game | On Hold |

## 5. Active Design Blockers & Open Dependencies
* **Camera framing:** Compare top-down and isometric views for route readability and threat awareness.
* **[Blocker 1]:** Scrap Economy Balance.
  * *Current Hypotheses:* We cannot lock down component upgrade costs until average loot yield per run is benchmarked in greybox testing.
```

Before sharing the brief, record the version, owner, evidence behind confirmed decisions and next review. If the audience or player fantasy is still unclear, use [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|The Player Fantasy Motivation Framework]]. For reading game states without relying on a single sensory cue, use [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]].

Keep the brief separate from approved work. [[Game Design/Game Design Production and Collaboration/Concept Development and Pre-Production\|Concept development and pre-production]] explains how an idea moves into a test and then a production commitment.

## Trace an idea from the context dump to a decision

An idea from Rust & Shadow's raw notes might say: "It'd be cool if every scavenged item had a story." That can imply a handcrafted narrative system, environmental traces or simply meaningful item placement. Preserve the original thought, but don't treat it as a feature requirement.

```mermaid
flowchart TD
    A[Raw idea] --> B[Find intent]
    B --> C[Form hypothesis]
    C --> D[Small test]
    D --> E[Record decision]
```

| Stage | Example |
|---|---|
| Intent | Finding supplies should tell players something about previous occupants. |
| Hypothesis | Item placement alone may communicate the history. |
| Test | Dress two rooms with the same supplies but different contextual arrangements. |
| Decision | Keep, revise or defer based on what players infer. |

Retain rejected alternatives in the context brief with the reason for rejection. That prevents the next discussion from reopening the same idea without new evidence.

## Choose the next investigation

If the brief contains a concept risk, use the [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook|Concept Stress-Test Workbook]] to decide what needs testing. If the question and its decision boundary are already clear, use the [[Game Design/Workbooks & Tools/Pre-Production/Prototype Planning & Evaluation Workbook|Prototype Planning & Evaluation Workbook]] to choose a suitable experiment. Neither step turns an idea into an approved production commitment.

Return to the [[Game Design/Workbooks & Tools/Workbook Directory|Workbook Directory]] to find the exercise that matches your current question.
