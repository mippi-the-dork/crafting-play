---
{"dg-publish":true,"permalink":"/game-design/workbooks-and-tools/cross-production/game-design-documentation-workbook/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This workbook guides the creation and maintenance of game design documentation. Its project records and revision examples are fictional teaching materials, not evidence from an actual studio.

## How to Use This Workbook

### 1. Purpose & Mindset: Write for the Reader

You've written a detailed feature document. Engineering has read it, animation has started work and QA is preparing test cases. A week later, the level designer asks whether the feature can be used while the player is standing on a moving platform. The document explains why the feature is exciting, but doesn't answer the question.

Writing more about the feature won't necessarily solve the problem. Someone needs a decision about moving platforms, and the people who depend on that decision need to know where to find it.

Documentation is part of making a game with other people. Its job is to communicate the design, preserve decisions and help people act on them. A document can be beautifully written and still fail at all three.

The mindset of this workbook is **write for the people who need to use the information**:

- **Identify the Reader's Work:** Establish what the reader needs to understand, decide, create or verify.
- **Communicate the Necessary Detail:** Be specific where different interpretations would affect the work. Leave implementation decisions with their appropriate owners.
- **Maintain a Reliable Reference:** Make current requirements, proposed changes and unresolved decisions distinguishable. Keep the information accurate as the game changes.

Use this workbook when establishing a project's documentation practices, preparing a feature for collaboration or repairing documentation that no longer represents the game. You can also use it on a solo project. Your future self is a reader who may not remember why you made a decision six months ago.

[[Game Design/Game Design Production and Collaboration/Game Design Documentation|Game Design Documentation]] introduces the principles behind these practices. The [[Game Design/Workbooks & Tools/Production & Maintenance/Feature Design & Specification Workbook|Feature Design & Specification Workbook]] helps establish the feature's behavioral contract. This workbook investigates how that contract and other design knowledge should be communicated, located and maintained.

### 2. Prerequisites: What to Bring to This Session

- **A Design Subject:** One feature, system, content family or project decision that someone needs to understand.
- **Existing Records:** Relevant documents, diagrams, tasks, tuning references or conversation notes. Bring conflicting versions if they exist.
- **The Intended Readers:** People whose work relies on the information, including those who review or approve it.
- **A Current Reference:** The relevant build, approved contract or revision, where available. Identify what is missing.
- **Decision Ownership:** Who can settle an unresolved design question and who maintains each affected record.
- **A Representative Change:** A recent or plausible change that would require someone to update the documentation.

If you don't have existing documentation, use the fictional MW-04 packet supplied in the phases and mark your answers as exercise results. Start with one subject. You don't need to reorganize the entire studio's documentation to investigate whether one feature is communicated effectively.

### 3. The 3-Step Micro-Framework

1. **Concept Guardrail:** Read & Understand. Identify the documentation failure the phase investigates.
2. **Stress-Test Audit:** Analyze & Evaluate. Complete the audit, run the Red Flag Diagnostics and select a resolution or investigation.
3. **Spec Sheet Entry:** Extract & Document. Carry the decisions into your Game Design Documentation Framework.

The five phases establish reader needs, appropriate artifacts, clear communication, documentation integrity and maintenance. Copy each phase entry into your working record; consolidate them into the corresponding master sections at the end. Use the lightweight record if the full framework adds no useful information. Return to an earlier phase when a new reader or a changed decision exposes a missing requirement.

### 4. Protocol: The 3 Documentation Action Paths

| **Action Path** | **Operational meaning** |
|---|---|
| **A. Clarify** | Improve how an established decision is communicated without changing its meaning. |
| **B. Resolve** | Investigate a missing or conflicting decision with the appropriate owner before presenting it as a requirement. |
| **C. Reorganize** | Move, link, consolidate or retire information so readers can find the authoritative record without maintaining unnecessary copies. |

These paths can be combined. Reorganizing a contradictory document doesn't resolve its contradictions. Clarifying a proposed rule doesn't approve it. If a decision cannot be settled during the session, record the question, owner and next review.

### 5. Recommended Execution Flow

Choose a design subject and identify the people who rely on it. Observe what they need to do with the information. Select the smallest useful set of artifacts, write the relevant information and ask a reader to use it without your explanation. Establish which records own each decision, then work through a representative change.

Our persistent example is **Project Marsh Warden**, a fictional adventure game about protecting a settlement through observation, preparation and responding to creature behavior. Reed grazers follow feeding sounds; a sound lure can divert them. Lantern stalkers investigate bright moving lights; a light screen can block their view when placed between them and a crossing. A crossing is safe only when the creature is clear of the route and any necessary protection is effective.

The documentation investigation, MW-04, concerns communicating crossing safety and tool behavior to the people building and reviewing encounters. It is distinct from MW-01 (placement recommendations) and MW-03 (production-conscious alternatives). The exercise uses a fictional agreed contract for a documentation fixture, not an approval of MW-03's proposed shared implementation.

## Quick worksheet: make a document useful to its reader

Choose a record someone needs to act on. Complete this card before rewriting the record.

```markdown
### Documentation purpose card
- Project / subject / decision ID:
- Reader / responsibility:
- What the reader needs to do:
- Information needed to do it:
- Current authoritative reference / revision:
- Missing or ambiguous decision:
- Required artifact / location:
- Information that should be linked rather than copied:
- Decision owner / document maintainer:
- Reader verification / next review:
```

**Using this worksheet:** Use one card per distinct reader task where necessary. Several readers can share the same artifact. Use Unknown for missing information, Pending for work not yet performed and Not applicable with a reason. Link existing authoritative information instead of rewriting it.

**Worked example: Project Marsh Warden, MW-04.** A level designer needs to author a crossing that can become unsafe again after the player places a lure.

| Field | Candidate entry |
|---|---|
| Reader / task | Level designer; author a crossing with changing creature position. |
| Information needed | Route safety conditions, supported placement situations and how safety changes are communicated. |
| Authoritative reference | Crossing behavior contract, fictional revision R1. |
| Missing decision | Which authored geometry conditions the validation tool supports; owner review pending. |
| Artifact | Crossing authoring guideline linked to the behavior contract. |
| Avoid duplication | Don't restate creature response rules as independently maintained authoring rules. |
| Owner / verification | Design owns the gameplay rule; level design maintains the guideline; engineering reviews tool support. Ask a level designer to identify a valid and an invalid crossing without the author explaining the document. |

A guideline can be useful before every tool decision is settled, provided its limitations are visible and the reader knows which work can proceed.

## Phase 1: Understanding the Reader

### Step 1: Concept Guardrail

A document isn't written for a department in the abstract. It's written for someone doing a particular job. An engineer investigating a defect may need different information from an engineer implementing the same feature for the first time.

Start with the action the reader needs to take. What would they need to know to do it correctly? What could they reasonably misunderstand? Which details would distract them from the decision?

The designer owns communication of the gameplay intent and rules. That doesn't mean design owns the engineering architecture, animation graph, sound implementation or production schedule. Identify the information those owners need and the decisions they must contribute.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

Select one design subject and identify its actual readers. For each reader, write a task, the information needed to perform it and the consequence of an incorrect interpretation. Ask the reader to confirm those needs when possible.

| **Reader / responsibility** | **Audit question** |
|---|---|
| Game design | Can another designer identify the intent, current rules and unresolved decisions? |
| Engineering | Can the developer determine required behavior, conditions, exceptions and relevant dependencies? |
| Level design | Can the author construct a valid situation and recognize unsupported content? |
| Environment art / VFX | Are gameplay-relevant spatial and visual requirements distinguishable from aesthetic preferences? |
| Animation | Are the action states, transitions and gameplay-relevant timing requirements clear? |
| Audio | Are the events, distinctions and player information the cues must communicate clear? |
| UX / accessibility | Can the reader identify what the player must perceive, understand and control? |
| QA | Can the tester reproduce a situation and determine the expected observable outcome? |
| Production | Are decision status, affected work, dependencies and outstanding approvals identifiable? |
| Leadership | Can the reviewer understand the intended value, material risks and decision being requested? |

These are starting questions, not a requirement to create ten documents. On a small project, one person may fill several roles. Include additional readers when their work depends on the subject.

#### Paper exercise: The same rule, different work

For MW-04, use this fictional R1 contract:

- A reed grazer can be diverted by a sound lure.
- A crossing is unsafe while the creature occupies the route.
- A previously safe crossing becomes unsafe when the creature returns to the route.
- The player must be able to distinguish the current safety state.
- The exact visual and audio presentation is not prescribed.

Write one short instruction for each of engineering, level design, audio and QA. Keep the gameplay rule unchanged. Identify the information each reader needs beyond the shared rule and which decisions are not yours to make.

Before reading the example, ask whether your four instructions could cause four different interpretations of safety.

| Reader | Example reader-facing instruction |
|---|---|
| Engineering | Re-evaluate crossing safety when creature occupancy changes; a previously safe route must not remain marked safe when occupied. |
| Level design | Include a representative situation in which a diverted grazer can return to the route; confirm supported geometry with the relevant owners. |
| Audio | Communicate the transition back to unsafe in a way consistent with the game's feedback contract; review cue design with UX and design. |
| QA | Establish a safe crossing with the creature clear, then return the creature to the route. Verify that the crossing becomes unsafe and its feedback reflects the new state. |

The four instructions are views of the same contract. They are not four independently approved rules. None requires a specific polling method, navigation implementation or sound asset. If those details become necessary constraints, record them with the relevant owner.

#### Red Flag Diagnostic 1.1: The Writer's Document

- **Intent Without Action:** The document explains the feature's purpose but leaves a reader unable to perform their work.
- **Detail Without Relevance:** The document contains extensive information, but the reader cannot locate the rule or decision they need.

> **Diagnostic status:** Record the affected reader, task and missing or obscured information. A warning identifies a communication problem to investigate, not a requirement to add more pages.

#### Resolution Protocols for Red Flag 1.1

##### Protocol A: The Reader Task Review

Ask a representative reader to use the document for a real or representative task without coaching. Record where they stop, search elsewhere or make an assumption. Distinguish missing design decisions from information that exists but is difficult to locate.

##### Protocol B: The Consequence Filter

For each proposed detail, ask what would change if the reader interpreted it differently. Keep details that affect gameplay, coordination, acceptance or an important constraint. Move supporting context to an appropriate reference when it interrupts the task. Don't delete the reasoning behind an important decision simply because it isn't needed in the immediate instruction.

### Step 3: Spec Sheet Entry

Record the reader tasks and the information they require. Carry unresolved design decisions forward rather than filling them in to make the document appear complete.

```markdown
### Phase 1: Reader Requirements
- Subject / decision ID:
- Reader / responsibility / task:
- Required information / current reference:
- Consequence of misunderstanding:
- Missing or obscured information:
- Decisions owned by other responsibilities:
- Reader verification / evidence:
- Action path or pending decision / owner / next review:
```

## Phase 2: Choosing the Right Document

### Step 1: Concept Guardrail

A design document doesn't have to be a page of prose. A table may communicate a set of conditions more clearly than a paragraph. A diagram may expose a missing transition. An annotated screenshot may identify a spatial constraint that would take several paragraphs to describe.

Choose the format according to the reader's task, not the format you're most comfortable writing. The same feature may need a short explanation of its purpose, a behavioral contract and a reference to its tuning data. Those can be sections of one page or separate linked artifacts.

The cost of a document includes finding it, reading it, reviewing it and keeping it accurate. A template that requires every designer to fill twenty fields for every change may create more work than it prevents. Conversely, a short message about a shared rule may leave expensive ambiguities unresolved.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

Review the reader tasks from Phase 1. For each, identify the question the reader must answer and select a format that makes the answer accessible. Record where the authoritative information belongs and which other records should link to it.

| **Artifact or format** | **Useful when the reader needs to...** | **Common failure** |
|---|---|---|
| Vision or intent brief | Understand purpose, priorities and boundaries. | Treating aspirational language as a complete behavioral contract. |
| Feature or system specification | Determine rules, conditions, outcomes and exceptions. | Burying required behavior in a long description of intent. |
| Decision table | Compare combinations of conditions and expected outcomes. | Leaving important combinations or precedence undefined. |
| State or flow diagram | Follow transitions, branching and recovery. | Omitting conditions, failure paths or the meaning of a connection. |
| Annotated image or layout | Identify spatial relationships, locations or presentation requirements. | Using an unlabeled mockup as an exact specification. |
| Tuning reference | Find current values, units, defaults and supported ranges. | Copying values into several independently maintained documents. |
| Authoring guideline | Create content that conforms to shared rules. | Describing one example without defining its applicable boundaries. |
| Decision record | Understand what changed, why, who agreed and what is affected. | Confusing a historical decision with the current contract. |
| Acceptance cases | Reproduce conditions and verify observable outcomes. | Testing only the successful path or relying on subjective wording. |
| Task or handoff summary | Identify the next piece of work and its dependencies. | Turning a task tracker into a second feature specification. |

A format can support more than one purpose. Choose the smallest set that answers the reader's questions without obscuring the authoritative source. See [[Game Design/Game Design Production and Collaboration/Game Design Documentation|Game Design Documentation]] for the underlying artifact selection principles.

#### Paper exercise: Represent the crossing rule

Use the MW-04 R1 reed grazer fixture from Phase 1. A design note currently reads:

> The lure makes the crossing safe when the grazer moves away. If the grazer comes back, the player should know the crossing isn't safe anymore.

The first sentence can be read as saying that placing the lure or moving the creature is sufficient, even if the creature still occupies part of the route. Rewrite the note in a format that makes the occupancy condition explicit.

On paper, draw a crossing, a creature and a lure. Sketch the creature occupying the route, clear of the route and returning to it. For this exercise, assume all other crossing conditions are satisfied and occupancy is known. The fixture doesn't establish how the game measures occupancy or handles uncertain observations.

Before reading the following examples, create a compact decision table and a state diagram. Include the case where a lure is placed but the creature remains on the route.

**Example: decision table for the bounded reed grazer fixture**

| Creature occupies route | Lure placed | Crossing state |
|---|---|---|
| Yes | No | Unsafe |
| Yes | Yes | Unsafe |
| No | No | Safe |
| No | Yes | Safe |

The table isolates the safety rule from the tool's use. A lure can help change occupancy, but placing one doesn't itself establish safety. This table isn't a complete crossing specification for lantern stalkers or other hazards.

**Example: state diagram**

```mermaid
flowchart TD
    U[Unsafe]
    S[Safe]
    U -->|Creature clears route| S
    S -->|Creature occupies route| U
```

For this bounded fixture, the initial state follows current occupancy. A lure placement without an occupancy change does not change the safety state. Feedback must reflect the current state. The diagram communicates transitions, while the table makes the combinations explicit. Neither prescribes the implementation.

If the team needs to author a particular crossing, add an annotated layout showing the route, observation position and example creature positions. Label the drawing as illustrative unless its dimensions and positions are approved requirements. Do not invent exact clearance distances to make the illustration look complete.

#### Exercise: Choose the smallest useful artifact set

The following fictional MW-04 records are proposed for the same crossing feature. Before reading the example disposition, decide which to retain, combine, link or omit. Explain who uses each and what would happen if it became outdated.

| Proposed record | Example disposition |
|---|---|
| Two-page explanation of the field specialist fantasy | Keep the authoritative intent brief; link from the crossing contract. |
| Crossing safety paragraph | Keep the rule in the feature contract; replace ambiguous wording with the bounded decision table where appropriate. |
| Separate safety rules in the level authoring guide | Link the shared contract; retain only authoring-specific guidance and examples. |
| Annotated crossing sketch | Retain as an illustrative authoring example, with its scope labeled. |
| Audio task with copied safety conditions | Link the contract; retain the required feedback distinction and task-specific work. |
| QA acceptance cases | Retain reproducible conditions and expected outcomes, linked to the contract revision. |
| Leadership summary | Retain if a decision or review requires it; summarize value, risks and requested decision rather than copying the specification. |

A summary may repeat a key fact when the reader needs it immediately. That doesn't make it an independent source of authority. Identify its source and how it will remain current. Where practical, derive views from the same maintained data rather than relying on manual synchronization.

#### Red Flag Diagnostic 2.1: The Wrong Artifact

- **Format Mismatch:** The reader must reconstruct a rule, relationship or sequence from a format that hides the relevant information.
- **Documentation Multiplication:** Several artifacts independently describe the same decision without a clear source or maintenance responsibility.

> **Diagnostic status:** Identify the reader task, the existing artifact and the cost or consequence of the mismatch. More artifacts are not automatically a better resolution.

#### Resolution Protocols for Red Flag 2.1

##### Protocol A: The Format Comparison

Represent the same bounded decision in two suitable formats. Ask a representative reader to answer the same questions using each. Compare correctness, missing information and difficulty finding the answer. Don't claim that a diagram is universally superior to prose because it works better for one transition.

##### Protocol B: The Minimum Useful Record

Identify the authoritative decision and the smallest set of supporting records needed for the current work. Remove redundant maintenance obligations by linking or deriving information where appropriate. Preserve useful context and historical decisions; retire obsolete copies visibly rather than deleting information that someone still needs.

### Step 3: Spec Sheet Entry

Record the artifact choices and their purpose. If a reader cannot complete the task because the underlying rule is unresolved, return to the decision owner rather than changing formats until the ambiguity disappears.

```markdown
### Phase 2: Artifact Selection
- Subject / decision ID:
- Reader task / question:
- Selected artifact / format / location:
- Required detail / scope / exclusions:
- Authoritative information / linked references:
- Supporting views / examples / revision relationship:
- Existing records to retain / combine / link / retire:
- Maintainer / review obligation:
- Reader verification / evidence:
- Action path or pending decision / owner / next review:
```

## Phase 3: Communicating the Design

### Step 1: Concept Guardrail

A reader shouldn't need to guess which parts of a design document are requirements. "The creature quickly moves away from the bridge and the crossing lights up green" might describe a desired experience, a required behavior, an illustrative presentation or a proposed implementation. Those are different commitments.

Be specific about the things that would change the game if interpreted differently. Be flexible about the things that can change without compromising the intended experience. If the timing of a creature's response determines whether a player can cross safely, that timing needs a defined rule or an open decision. If the color of an indicator is merely an example, say so.

A document can be clear and still describe a poor design. This phase investigates communication, not whether the design is fun. Use the appropriate specification or playtest workbook when the underlying decision needs investigation.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

Choose a passage from your current documentation that someone else needs to act on. Mark the statements that describe intent, required behavior, configurable values, examples, implementation proposals and unresolved decisions. Split sentences that mix commitments when doing so makes them easier to interpret.

| **Audit area** | **Question to investigate** |
|---|---|
| Intent | Does the reader understand why the behavior matters to the player? |
| Terminology | Do repeated terms refer to the same thing? Are unfamiliar or overloaded terms defined? |
| Conditions | Can the reader determine when a rule applies and when it doesn't? |
| Outcomes | Can the reader identify what changes and what remains unchanged? |
| Sequence | Does the order of events matter, and is that order clear? |
| Quantities | Are necessary values, units, boundaries and authoritative sources identified? |
| Exceptions | Are supported exceptions, unsupported situations and open questions distinguishable? |
| Examples | Can the reader tell which details illustrate a rule and which are requirements? |
| Implementation | Does the document constrain construction only where an agreed requirement warrants it? |
| Verification | Can someone identify an observable result without asking the writer to interpret it? |

Don't force every statement into a rigid sentence format. A short paragraph can communicate intent well; a decision table may be better for conditions and outcomes. Use the format selected in Phase 2.

#### Paper exercise: Repair an ambiguous passage

The following fictional draft is circulating for Project Marsh Warden, MW-04. It is not an approved revision of R1.

> When the player uses a lure, the grazer quickly moves away and the bridge turns green. Keep the bridge safe for a few seconds so the player has enough time to cross. Use a timer to reset the bridge if the grazer comes back. The player should always know what to do.

Using the R1 reed grazer fixture from the previous phases, mark each phrase that could introduce a new rule or an unsupported assumption. Write a replacement passage that preserves the established contract. Keep unresolved design questions visible instead of inventing answers.

| Draft phrase | Communication problem |
|---|---|
| Uses a lure | Tool use alone doesn't establish that the creature has cleared the route. |
| Quickly moves away | Response timing and movement direction are not established by R1. |
| Bridge turns green | A particular visual treatment is presented as a requirement without agreement. |
| Keep the bridge safe for a few seconds | Introduces a safety grace period that could contradict the occupancy rule. |
| Use a timer to reset the bridge | Prescribes an implementation and may delay the required state change. |
| Always know what to do | Conflates readable feedback with telling the player which action to take. |

**Example: reader-ready replacement**

- **Intent:** Let the player observe the creature, choose a placement and decide whether the crossing is safe.
- **Requirement:** In the bounded reed grazer fixture, the crossing is unsafe while the grazer occupies the route. It becomes safe when the grazer clears the route, assuming all other safety conditions are satisfied.
- **Requirement:** If the grazer returns to the route, the crossing becomes unsafe again. Feedback must represent the current safety state.
- **Requirement:** Placing a lure does not independently change the crossing's safety state.
- **Illustrative example:** A visual indicator could distinguish safe from unsafe. Green is an example, not an approved color requirement or a sufficient accessibility solution.
- **Open decision:** Define acceptable response and feedback latency, supported occupancy boundaries and relevant transition cases with the affected owners.
- **Implementation:** Engineering determines how to evaluate occupancy and update the state within the agreed contract. No timer-based grace period is authorized by R1.

This replacement does not approve a new creature response, feedback asset or timing value. The proposed grace period is a potential design change, not a clarification. If someone believes it would improve play, record and investigate it separately.

#### Exercise: Test the interpretation

Give the replacement passage to another reader, or answer the following questions yourself before checking the expected interpretations. Use the bounded fixture from Phase 2.

| Situation | Expected interpretation |
|---|---|
| The lure is placed but the grazer remains on the route. | Unsafe. |
| The grazer clears the route without a lure. | Safe, provided all other safety conditions are satisfied. |
| A previously clear route becomes occupied again. | Unsafe; feedback must reflect the changed state. |
| A reader proposes a different indicator color. | R1 doesn't prescribe a color. Review the proposal against the feedback and accessibility requirements. |
| A reader asks whether the state may update 250 ms after occupancy changes. | No approved latency tolerance is supplied. Resolve the question rather than treating the example value as a requirement. |
| A reader proposes showing the correct lure placement automatically. | Not authorized by this contract. Review separately against the intended observation and placement decisions. |

The exercise tests whether a reader can distinguish an answer supported by the document from a question the document cannot yet answer. A correct interpretation is not evidence that the feature has been implemented or that players understand its feedback.

If two readers disagree, ask them to point to the wording that supports their interpretation. If the decision is established, clarify the document. If the decision is missing, resolve it with the appropriate owner. Do not choose a new rule merely to make both readers agree.

#### Red Flag Diagnostic 3.1: The Ambiguous Contract

- **False Precision:** A document contains exact-looking values, examples or implementation instructions that have not been agreed as requirements.
- **Missing Precision:** A consequential condition, boundary, outcome or exception is left to the reader's interpretation.

> **Diagnostic status:** Record the competing interpretations, affected work and whether the underlying decision is established. The resolution may be clearer writing or a design investigation.

#### Resolution Protocols for Red Flag 3.1

##### Protocol A: The Independent Interpretation

Ask two representative readers to describe the expected result of the same situation without coaching. Compare their interpretations with the authoritative decision. Where the readers disagree, identify the wording, missing condition or unresolved policy responsible. A solo designer can perform a delayed reread or construct counterexamples, but that is not independent reader evidence.

##### Protocol B: The Commitment Label

Separate requirements, authored parameters, illustrative examples, implementation proposals and open decisions. Link each approved requirement to its authoritative record. Assign unresolved decisions to their owners and identify any work that depends on them. If a proposed change affects existing commitments, use [[Game Design/Game Design Production and Collaboration/Managing Design Changes|Managing Design Changes]] rather than silently rewriting the contract.

### Step 3: Spec Sheet Entry

Record the revised communication and the evidence that readers can interpret it. Preserve the distinction between a clarified requirement and a changed requirement.

```markdown
### Phase 3: Design Communication
- Subject / decision ID / source revision:
- Reader task / intended experience:
- Original passage / competing interpretations:
- Established requirements / conditions / outcomes:
- Terminology / units / relevant boundaries:
- Examples / configurable parameters / implementation proposals:
- Open decisions / exceptions / affected work:
- Revised passage or linked artifact:
- Reader interpretation checks / evidence / limitations:
- Action path or pending decision / owner / next review:
```

## Phase 4: Establishing Documentation Integrity

### Step 1: Concept Guardrail

A document can be accurate about the intended design and inaccurate about the current build. A build can behave consistently and still violate an approved requirement. A test can pass against an obsolete specification. None of these problems can be solved by declaring whichever record was updated most recently to be correct.

Establish what each record is authoritative about. The feature contract establishes agreed gameplay requirements for its stated scope. The build establishes observable implementation behavior in a particular configuration. A test record establishes what was checked and what happened under its recorded conditions. These records should agree where appropriate, but they answer different questions.

Assign responsibility for maintaining information and authority for changing decisions. These may belong to different people. A designer maintaining a shared contract cannot independently approve a change to a policy owned elsewhere.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

Choose a consequential rule and trace it through the documents, data, tasks and builds that refer to it. Record the applicable revision and scope of each source. Identify which record establishes the requirement, which records describe its implementation and which provide evidence.

| **Audit area** | **Question to investigate** |
|---|---|
| Authority | Where does the reader find the agreed rule or value? |
| Decision ownership | Who can approve a change to it? |
| Maintenance ownership | Who keeps the authoritative record and supporting views current? |
| Revision identity | Can the reader identify the applicable document, build and configuration? |
| Decision status | Can the reader distinguish a proposal from an agreed requirement? |
| Implementation status | Does the record identify whether the agreed behavior exists in the relevant build? |
| Verification status | What has actually been checked, against which requirement and under which conditions? |
| Conflicting records | Is there a way to report and resolve contradictions? |
| Historical information | Are superseded decisions retained where useful without appearing current? |
| Discoverability | Can the reader locate and access the authoritative information from their normal working context? |

An approval record should identify who agreed, what scope they agreed to and when or in which revision it takes effect. A source of truth is not necessarily one document for the entire game. A feature contract can own a rule while a versioned data asset owns its tuning values. Define the relationship and avoid independently editable copies of the same decision.

#### Distinguish the kinds of status

| Term | What it communicates |
|---|---|
| Intended | The experience or outcome design is trying to achieve. |
| Proposed | A candidate decision that has not been approved for the stated scope. |
| Approved | An authorized requirement for a stated scope or revision. |
| Implemented | Behavior exists in a specified build and configuration, according to the available implementation evidence. |
| Verified | A stated check has been performed against an identified expectation, with a recorded result. |
| Deprecated | A record or rule is no longer recommended for current use; its replacement or remaining applicability is identified. |

These are not six mutually exclusive stages. A requirement can be approved and implemented but not verified. A proposed alternative can be implemented in an experimental build without becoming an approved production requirement. Verification can fail. A deprecated rule can still apply to an older supported version.

Track decision status, implementation status and verification evidence separately when the distinction affects the reader's work. Do not use a single Done label to imply all three.

#### Paper exercise: Reconcile conflicting records

The following fictional MW-04 packet concerns the bounded reed grazer fixture. The records are supplied for this exercise, not taken from a real project. Assume the design owner approved R1 for this fixture and no later requirement has been approved.

| Record | Recorded information |
|---|---|
| MW-04-C1: Crossing contract R1 | Occupied route is unsafe. A clear route is safe when all other conditions are satisfied. Returning occupancy invalidates safety. |
| MW-04-N2: Design discussion | Proposes retaining safety for two seconds after the creature returns. No approval recorded. |
| MW-04-L1: Authoring guide | Says a placed lure guarantees a safe crossing. No source revision identified. |
| MW-04-B7: Build observation | In fixture build B7, the route remains marked safe for two seconds after the grazer returns. Other safety conditions are satisfied. |
| MW-04-Q7: QA record | Tests the two-second grace period in B7 and reports Pass against the discussion note N2. |
| MW-04-P1: Project summary | Says crossing behavior is complete and verified. No linked acceptance record. |

Before reading the example reconciliation, answer these questions:

1. Which source establishes the approved behavior for the fixture?
2. Does the discussion note change the approved requirement?
3. Does the build observation establish a defect against R1, a newly approved rule or an unresolved conflict?
4. What does the QA Pass actually establish?
5. Which readers need a correction or clarification before continuing dependent work?

**Example reconciliation**

| Record | Disposition |
|---|---|
| C1 | Retain as authoritative for the approved fixture behavior. |
| N2 | Retain as a proposal. Investigate separately if the design owner wants to pursue it. |
| L1 | Flag the conflicting authoring instruction, replace the unsupported guarantee with a reference to C1 and review content authored using it. |
| B7 | Record a discrepancy against R1: the observed safety feedback remains safe while the route is occupied. Investigate whether the underlying gameplay state also remains safe; the observation alone doesn't establish that. |
| Q7 | Preserve the original test result and its expectation. It verifies the observed grace-period behavior against N2, not compliance with R1. Add a check against R1. |
| P1 | Correct the unsupported completion claim. Link the approved contract, known discrepancy and pending acceptance check. |

Do not rewrite Q7 to make the historical test appear to have used R1. A new test record should identify its own expectation, build, conditions and result. Likewise, don't approve N2 simply because B7 appears to behave that way.

The appropriate immediate communication is that the fixture has an approved rule, a conflicting authoring instruction and a build feedback discrepancy. Whether the gameplay state itself is incorrect remains to be checked. The grace period remains a proposal.

#### Exercise: Build a compact integrity register

Create one entry for each consequential decision in your chosen subject. For MW-04, an example entry might read:

| Field | Example entry |
|---|---|
| Decision | MW-04: Crossing safety on returning occupancy |
| Approved source | C1, R1, bounded reed grazer fixture |
| Decision owner | Game design owner for crossing behavior |
| Maintainer | Assigned feature documentation owner |
| Implementation evidence | B7 observation: safe feedback persists for two seconds; underlying state unknown |
| Verification evidence | Q7 passes against N2; R1 acceptance pending |
| Related proposal | N2, two-second grace period, unapproved |
| Dependent records | L1 authoring guide, P1 project summary, relevant QA cases |
| Next action | Correct misleading records, investigate state and feedback, verify against R1 |

This register can be part of the feature contract or a linked decision index. It need not become another manually maintained copy of the specification. Use stable references where your tools support them. Check that the intended readers have access.

#### Red Flag Diagnostic 4.1: The Conflicting Truths

- **Authority Drift:** Multiple records claim to establish the same requirement, or a proposal or build behavior silently replaces an approved decision.
- **Status Collapse:** A completion label obscures the difference between agreement, implementation and verification.

> **Diagnostic status:** Record the conflicting claims, their sources and applicable revisions. Identify which dependent work is at risk. Do not resolve the conflict by selecting the newest record without checking its authority.

#### Resolution Protocols for Red Flag 4.1

##### Protocol A: The Authority Trace

Follow the decision from its approved source to its supporting records and observable implementation. Identify the owner, scope and revision at each step. If authority is unclear, ask the responsible owners to establish it. Mark disputed information and communicate any affected work that should wait. Preserve historical evidence.

##### Protocol B: The Evidence Reconciliation

Separate the approved expectation, observed behavior and verification result. Compare like scopes and configurations. Record discrepancies without assuming their cause. Correct misleading status summaries and assign any missing acceptance checks. Use [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA|Acceptance Criteria and Working with QA]] to establish observable checks and [[Game Design/Game Design Production and Collaboration/Feature Ownership and Decision Making|Feature Ownership and Decision Making]] to resolve ownership questions.

### Step 3: Spec Sheet Entry

Record the authoritative sources and their relationship to implementation and verification evidence. Carry unresolved conflicts into the maintenance plan rather than hiding them behind a completion status.

```markdown
### Phase 4: Documentation Integrity
- Subject / decision ID / applicable scope:
- Authoritative requirement / revision / approval:
- Decision owner / document maintainer:
- Proposed or superseded decisions / applicability:
- Implementation evidence / build / configuration:
- Verification expectation / result / evidence / limitations:
- Conflicting or inaccessible records:
- Affected readers / dependent work:
- Correction / communication / acceptance action:
- Action path or pending decision / owner / next review:
```

## Phase 5: Maintaining Documentation

### Step 1: Concept Guardrail

Documentation becomes outdated when the decisions it describes change without the corresponding information changing. A scheduled review can catch some of these problems, but it cannot replace updating the record when the decision is made.

Make documentation maintenance part of the work that changes the game. When a designer changes a rule, identify the authoritative record and the people whose work depends on it. When a developer discovers an implementation constraint, bring the affected decision back to its owner. When QA finds a discrepancy, preserve the expected behavior and the observed result separately.

The objective isn't to keep every historical document synchronized with the latest build. It's to keep current information reliable and make historical information recognizable as historical. A small change may require one sentence and a notification; a shared rule change may require coordinated revisions, content migration and new acceptance cases.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

Select a recent or plausible change to your design subject. Trace the information that would become inaccurate, the people who rely on it and the point at which each update needs to happen.

| **Review trigger** | **Maintenance action** |
|---|---|
| A gameplay decision is approved or reversed | Update the authoritative requirement and record its scope, reason and approval. |
| A prototype reveals a different behavior | Record the observation and investigate the discrepancy; don't silently change the requirement. |
| A tuning value or supported range changes | Update its authoritative data source and inspect dependent guidance and tests. |
| A new content type or supported configuration is introduced | Review applicability, exceptions and authoring constraints. |
| A defect is discovered or corrected | Link the relevant expectation, observed behavior and verification result. |
| A feature is handed off or an owner changes | Confirm ownership, access, unresolved decisions and applicable revisions. |
| A milestone or release is approaching | Review the consequential contracts and evidence relevant to that milestone or release. |
| A feature or document is retired | Identify replacement information, remaining version applicability and dependent references. |

When a consequential record cannot be updated immediately, mark the affected information as disputed or stale, link the current decision if available and assign the correction. Use event-driven updates for known changes and proportionate periodic reviews for information that may drift without an obvious trigger. Choose the review frequency according to the consequences of stale information, the rate of change and the cost of review. A stable glossary doesn't need the same review schedule as a shared mechanic undergoing daily iteration.

#### Paper exercise: Maintain the crossing contract

Continue the fictional MW-04 packet from Phase 4. The following events are new teaching inputs. They do not describe actual development or approve the proposed shared implementation from MW-03.

| Event | Information supplied |
|---|---|
| E1: Investigation | Engineering and QA inspect B7 and find that both the gameplay safety state and its feedback remain safe for two seconds after returning occupancy. |
| E2: Design decision | The design owner rejects N2 for the bounded fixture because retaining safety while the route is occupied contradicts the intended occupancy-based decision. R1 remains the approved rule; no grace period is authorized. |
| E3: Correction | Engineering reports a correction in fixture build B8. Acceptance verification is pending. |
| E4: Acceptance | QA checks B8 with all other safety conditions satisfied. Placing a lure while the route is occupied leaves it unsafe; clearing the route makes it safe; returning occupancy makes it unsafe again. Feedback matches the observed state at the sampled checkpoints. |
| E5: Content review | Level design identifies two example crossings authored using L1's unsupported guarantee. Their geometry and encounter assumptions require review. |

Before reading the example, decide which records need an update after each event, which should remain unchanged and who needs to be informed. Identify the earliest point at which each reader can responsibly resume dependent work.

| Record | Example maintenance action |
|---|---|
| C1: Approved contract R1 | Preserve the approved rule. Link the rejection decision and relevant acceptance evidence; distinguish metadata updates from a behavioral revision. |
| N2: Proposal | Mark rejected for the fixture, record the reason and retain the historical proposal. |
| L1: Authoring guide | Correct the guarantee, link R1 and identify the two crossings requiring review. |
| B7 observation | Preserve the historical observation and link the subsequent investigation. |
| B8 implementation record | Identify the reported correction and link the new acceptance evidence when available. |
| Q7: Historical test | Preserve its original expectation and result; mark it unsuitable as evidence of R1 compliance. |
| New QA record Q8 | Record B8, R1, fixture conditions, sampled checkpoints and observed results. |
| P1: Project summary | Replace the unsupported completion claim with the current bounded acceptance status and outstanding content review. |

After E2, readers can use R1 to plan the correction and revise guidance. After E3, QA can test B8, but production should not report acceptance yet. After E4, the listed fixture checks can be reported as passed; broader content acceptance still requires its own evidence. E4 supports the listed functional checks at the sampled checkpoints. It does not establish an approved latency tolerance, continuous feedback correctness, accessibility, player comprehension or acceptance across every crossing. E5 remains outstanding. Do not declare the entire feature complete.

#### Exercise: Propagate a genuine design change

Now consider a separate hypothetical future decision, MW-04-C2. The design owner proposes a short warning before a creature returns to the route, without changing the occupancy-based safety rule. No warning timing, eligibility or presentation has been approved.

Identify the records and responsibilities that would need review before this proposal could become an approved change. Distinguish the proposed warning from the rejected grace period: warning of a possible future unsafe state is not permission to treat an occupied route as safe.

An example review would include the feature contract, creature behavior dependencies, authoring guidance, feedback requirements, accessibility review, acceptance cases and production impact. The decision owner must establish the warning's conditions and relationship to actual safety. Engineering, UX, audio, animation and level design contribute where their work is affected. QA helps establish observable acceptance cases. Production assesses the work and timing.

If approved, record the effective revision and applicable build or content scope. Notify affected readers of what changed, what didn't and what they need to do. Until then, retain the proposal separately. Use [[Game Design/Game Design Production and Collaboration/Managing Design Changes|Managing Design Changes]] for the broader change decision.

#### Establish a sustainable maintenance routine

A useful change record can be short. Capture the decision ID, previous and revised requirement, reason, approval, effective scope, affected references, owners and acceptance work. Link to the authoritative information rather than copying the entire document.

Use the team's existing review and task workflow where possible. A change task can include a documentation update and dependent review as acceptance conditions. Assign outstanding updates to specific owners rather than assuming a broadcast message completes the work.

For high-consequence changes, ask affected readers to confirm that they understand the new requirement and know which work needs revision. For routine changes, a linked notification or normal review may be sufficient. A read receipt alone doesn't establish understanding.

Retire obsolete records visibly. Identify the replacement, effective revision and any older supported version for which the record still applies. Preserve useful decision history and evidence according to the project's retention needs. Redirect or repair references where practical.

#### Red Flag Diagnostic 5.1: The Stale Contract

- **Untracked Change:** A decision, build behavior or data value changes without a corresponding review of the records and readers that depend on it.
- **Maintenance Without Ownership:** Review dates, notifications or update tasks exist, but nobody is accountable for resolving discrepancies or retiring obsolete information.

> **Diagnostic status:** Identify the changed information, affected records and readers, current authority and outstanding maintenance work. A recent edit date is not evidence that a document is accurate.

#### Resolution Protocols for Red Flag 5.1

##### Protocol A: The Change Propagation Review

Trace the change from its decision record to the authoritative requirement, dependent content, supporting documents and acceptance evidence. Assign owners and effective revisions. Communicate the changed and unchanged behavior to affected readers. Record outstanding work and verify that consequential references have been updated before closing the maintenance task.

##### Protocol B: The Maintenance Budget

Review the cost and value of maintaining the existing records. Consolidate redundant copies, derive views where practical and establish review triggers appropriate to the risk. Assign ownership and a next review for unresolved items. Retire records that no longer support a reader task while preserving necessary history. A smaller documentation set is only an improvement if readers can still find and use the information they need.

### Step 3: Spec Sheet Entry

Record a maintenance plan that fits the project's actual workflow. Identify what would justify closing the documentation update and what remains a separate implementation, content or verification task.

```markdown
### Phase 5: Documentation Maintenance
- Subject / decision ID / current revision:
- Review trigger / change / reason:
- Approved requirement / effective scope / unchanged behavior:
- Authoritative record update / maintainer:
- Dependent records / content / owners:
- Reader notification / acknowledgement where needed:
- Implementation and acceptance evidence / limitations:
- Superseded records / replacement / remaining applicability:
- Outstanding work / closure conditions:
- Review cadence or next trigger / owner:
```

## Master Deliverable: Game Design Documentation Framework

The five phase entries establish a framework for communicating and maintaining a design subject. Consolidate them into the following record. This is an index of the decisions and responsibilities that make your documentation usable, not another copy of the design itself.

Use links or stable record identifiers for information that already has an authoritative home. Repeat an entry for each materially different reader task or decision when needed. For a small feature, the lightweight record below may be sufficient. For a shared system, use the full framework and maintain its supporting references.

### Master template

```markdown
# Game Design Documentation Framework
- Project / subject / decision IDs:
- Scope / applicable revision / maintainer:

## 1. Reader Requirements
- Reader / responsibility / task:
- Information needed / consequence of misunderstanding:
- Reader verification / evidence:

## 2. Artifact Selection
- Artifact / purpose / location / maintainer:
- Authoritative information / linked references:
- Supporting views / applicable revisions:
- Records to retain / combine / link / retire:

## 3. Design Communication
- Intended experience / authoritative contract:
- Required terminology / conditions / outcomes / boundaries:
- Examples / parameters / implementation proposals:
- Open decisions / affected work / owners:
- Interpretation checks / evidence / limitations:

## 4. Documentation Integrity
- Decision ID / approved source / scope / decision owner:
- Implementation evidence / build / configuration:
- Verification expectation / result / evidence:
- Conflicting or superseded records / disposition:

## 5. Maintenance Plan
- Review triggers / responsible maintainers:
- Change record / effective scope / affected references:
- Reader communication / dependent work:
- Outstanding updates / closure conditions:
- Next review / owner:

## Decision and Evidence Index
- Decision ID / status / authoritative reference:
- Open question / owner / next action:
- Evidence reference / applicable revision / limitations:
```

Keep the decision and evidence index as links to the actual records wherever possible. The same open question may affect several sections, but it should have one maintained decision entry.

### Lightweight record

Use this version when a single page or task-linked note can support the relevant readers. Expand it when the consequences of ambiguity, change or conflicting information warrant more structure.

```markdown
### Documentation working record
- Subject / decision ID / scope:
- Reader / task / information needed:
- Current authoritative rule or reference / revision:
- Required supporting artifact or clarification:
- Decision status / owner:
- Implementation and verification evidence / limitations:
- Maintainer / review trigger:
- Affected readers / outstanding updates / next action:
```

For a solo project, the reader and owner may both be you. Keep the reasoning, applicable revision and unresolved questions visible so you can resume the work without reconstructing the decision from memory. Don't create a second record merely to satisfy this template.

## Worked Example: Project Marsh Warden Documentation Framework

This example consolidates the fictional MW-04 records from all five phases. It reflects the situation after E5, not the beginning of the exercise. The record identifiers refer to the teaching packet, not external files or actual studio evidence.

### 1. Reader Requirements

| Reader | Task and required information |
|---|---|
| Engineering | Maintain the occupancy-based safety behavior and feedback contract; identify unresolved timing and occupancy boundaries. |
| Level design | Author crossings using supported conditions, not a guarantee based on lure placement. |
| Audio / UX | Communicate the current safety state without assuming a prescribed color, asset or automatic placement recommendation. |
| QA | Reproduce the bounded fixture and distinguish R1 acceptance from tests of proposed behavior. |
| Production | Identify verified scope, remaining content review and unresolved decisions without reporting the entire feature complete. |

Independent reader interpretation remains pending. The example answers in earlier phases are teaching material, not results from reader testing.

### 2. Artifact Selection

| Artifact | Authority and maintenance |
|---|---|
| C1, crossing contract R1 | Authoritative gameplay rule for the bounded reed grazer fixture; maintained by the assigned feature documentation owner. |
| Decision table and state diagram | Supporting representations of R1; retain within or link to the contract, with fixture assumptions visible. |
| L1, authoring guide | Level design maintains authoring-specific guidance; replace the unsupported guarantee and link C1. |
| N2, proposal record | Historical two-second grace-period proposal; rejected for this fixture. |
| B7 / B8 implementation records | Engineering maintains build-specific evidence and links relevant discrepancies and corrections. |
| Q7 / Q8 test records | QA maintains historical and current checks with their respective expectations. |
| P1, project summary | Production maintains a concise status view linked to current evidence and outstanding work. |

The authoring guide, task summaries and acceptance cases do not independently establish crossing safety rules. The annotated crossing sketch remains illustrative.

### 3. Design Communication

**Intent:** Let the player observe creature behavior, choose a placement and determine whether a crossing is safe.

**Approved reference:** C1, R1. Within the bounded reed grazer fixture, an occupied route is unsafe. A clear route is safe when all other safety conditions are satisfied. Returning occupancy invalidates safety. Placing a lure does not independently establish safety. Feedback must represent the current safety state.

**Boundaries:** This fixture assumes known occupancy and other safety conditions satisfied. It does not define lantern stalker protection, every possible hazard, precise occupancy geometry or acceptable feedback latency. A green indicator is illustrative, not mandatory. No timer-based grace period is authorized.

**Open decisions:** Review occupancy boundaries, timing tolerance and feedback requirements with their respective owners before dependent work requires those decisions. The proposed advance warning C2 remains unapproved and separate from the rejected grace period.

### 4. Documentation Integrity

| Record | Current interpretation |
|---|---|
| C1 / R1 | Approved for the bounded fixture; unchanged by rejection of N2. |
| N2 | Rejected for the fixture because it contradicts the intended occupancy-based safety decision; retain the historical proposal. |
| B7 / E1 | Historical discrepancy: gameplay state and feedback remained safe for two seconds after returning occupancy. |
| Q7 | Historical Pass against N2; not evidence of R1 compliance. |
| B8 / E3 | Reported correction in the fixture build. |
| Q8 / E4 | Supplied acceptance observations support the listed R1 transitions and feedback at sampled checkpoints in B8. |
| L1 / E5 | Unsupported guarantee requires correction; two dependent crossings require review. |
| P1 | Unsupported completion claim requires replacement with bounded status and outstanding work. |

Q8 does not establish continuous feedback correctness, a latency tolerance, accessibility, player comprehension or acceptance across all authored crossings. No independent reader verification is supplied.

### 5. Maintenance Plan

| Action | Responsible role | Closure condition |
|---|---|---|
| Link rejection and acceptance evidence to C1 | Feature documentation maintainer | Readers can locate R1 and the applicable decision and evidence records. |
| Mark N2 rejected | Design decision owner / maintainer | Historical proposal cannot reasonably be mistaken for the current requirement. |
| Correct L1 and review affected crossings | Level design | Guideline references R1; two crossings have assigned review work and recorded dispositions when complete. |
| Preserve Q7 and record Q8 | QA | Both checks retain their original expectations, build scope and results. |
| Correct P1 | Production | Summary distinguishes bounded acceptance from outstanding content and design work. |
| Review C2 if pursued | Design owner with affected disciplines | Proposal remains separate until a decision and applicable acceptance conditions are agreed. |

These are recommended maintenance actions, not claims that the documents have already been edited. Close individual documentation tasks when their records and consequential references have been corrected and affected readers informed. Track outstanding content and verification work separately; do not mark it complete because the documentation update is complete.

**Example status communication:** R1 remains approved for the reed grazer fixture. The B8 acceptance observations support the listed occupancy transitions and feedback at sampled checkpoints. The grace-period proposal was rejected. Two crossings require review, and the authoring guide and project summary need correction. Timing tolerance, broader feedback verification and independent reader interpretation remain outstanding.

**Next review:** When the affected crossing reviews are available, when a relevant unresolved requirement is decided or before a broader crossing acceptance decision, whichever applies first. Assign the actual date or trigger and named owner in the project's working system.

## Decide whether the documentation is ready to use

A document is ready for its intended task when the reader can locate the applicable information, distinguish requirements from proposals and examples, and act without inventing consequential decisions. Its owner, revision and limitations should be identifiable. Where a decision is still open, the reader should know what work can proceed and what needs to wait.

Ask a representative reader to perform the task identified in Phase 1. For a small project without another reader, use a delayed reread and representative counterexamples; record that independent verification is still pending. Record the outcome, not just whether they liked the document. If they cannot complete it, distinguish a communication failure from a missing design decision or an inaccessible dependency.

Review the maintenance plan against a real change. If updating one rule requires searching several independently maintained copies, investigate whether those copies are necessary. If a critical reference is difficult to find, reorganize it without removing useful context.

Do not confuse documentation readiness with feature readiness. A clear record of an unresolved feature can be useful documentation, and a well-written approved specification does not prove that the game implements it correctly.

For defining the underlying playable contract, return to the [[Game Design/Workbooks & Tools/Production & Maintenance/Feature Design & Specification Workbook|Feature Design & Specification Workbook]]. For the cost of changing the design itself, use the [[Game Design/Workbooks & Tools/Cross-Production/Production-Conscious Game Design Workbook|Production-Conscious Game Design Workbook]]. For ongoing review of design decisions, see [[Game Design/Game Design Production and Collaboration/Managing Design Changes|Managing Design Changes]].
