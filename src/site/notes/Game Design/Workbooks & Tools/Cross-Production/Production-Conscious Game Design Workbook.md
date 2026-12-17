---
{"dg-publish":true,"permalink":"/game-design/workbooks-and-tools/cross-production/production-conscious-game-design-workbook/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Project Marsh Warden, its production constraints and its examples are fictional teaching material, not estimates from an actual studio or validated player findings.

## How to Use This Workbook

### 1. Purpose & Mindset: Preserve the Experience, Not the Implementation

Your team is designing an adventure game. You want creatures to respond convincingly to tools and terrain. Your first proposal is for each creature to have bespoke reactions to every tool and environmental condition.

Engineering identifies a substantial amount of new work. The feature needs to interact with navigation, changing stimuli, tool placement and route safety. The animator asks how many unique reactions are required. The level designer asks whether every crossing must support every combination.

You could insist on the original proposal, cut creature reactions altogether or investigate another way to achieve the intended experience.

Start with the last option. What does the player need to observe, understand and do differently because creatures respond to tools? Which parts of your proposal actually contribute to that experience?

The mindset of this workbook is **solving production problems through design**:

- **Protect the Player Value:** Identify the decisions, sensations and consequences that justify the feature.
- **Question the Means:** Treat a proposed implementation as one candidate unless its particular behavior is necessary to the experience.
- **Account for the Whole Cost:** Consider implementation, integration, authoring, verification and maintenance across disciplines.
- **Work With the Owners:** Ask the people responsible for the work to establish feasibility and cost. Design alternatives are not instructions to implement an architecture.

A cheaper feature isn't automatically a better feature. A more sophisticated feature isn't automatically a better experience. Your job is to establish what the game needs and help the team find a credible way to deliver it.

[[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility|Feature Scoping and Feasibility]] introduces the production footprint of a feature. [[Game Design/Game Design Production and Collaboration/Cross-Disciplinary Collaboration|Cross-Disciplinary Collaboration]] addresses the responsibilities involved in making those decisions together.

Use the [[Game Design/Workbooks & Tools/Pre-Production/Systems & Dependencies Workbook|Systems & Dependencies Workbook]] when you need to trace the rules affected by an alternative. Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Content Design & Scaling Workbook|Content Design & Scaling Workbook]] when the principal question is how to expand a family of content. This workbook investigates whether changing the design itself can solve a production problem.

### 2. Prerequisites: What to Bring to This Session

- **A Design Proposal:** A mechanic, feature or content requirement with an identifiable intended experience.
- **A Production Constraint:** A reported feasibility concern, capacity limit, dependency or recurring cost. Identify who raised it and what is known.
- **Existing Capabilities:** Relevant mechanics, tools, assets and workflows that the team can already support. Distinguish working capabilities from planned ones.
- **Representative Situations:** Examples of the feature in use, including situations where its intended value is most important.
- **Protected Requirements:** Player promises, accessibility needs, compatibility obligations and other boundaries that an alternative must respect.
- **Relevant Owners:** People who can assess the proposed work, its dependencies and the available capacity.

Choose one production problem. On a solo project, review your own capacity by responsibility; on a larger team, bring the affected owners into the investigation. You don't need a complete project budget, but don't present an unverified saving as a commitment.

### 3. The 3-Step Micro-Framework

1. **Concept Guardrail:** Read & Understand. Identify the production-conscious design principle under investigation.
2. **Stress-Test Audit:** Analyze & Evaluate. Complete the audit, run the Red Flag Diagnostics and select an appropriate resolution.
3. **Spec Sheet Entry:** Extract & Document. Carry the evidence and decisions into your Production-Conscious Design Solution Brief.

The five phases establish the experience, production footprint, alternative solutions, comparative costs and validation decision. Return to an earlier phase if an alternative exposes a requirement you hadn't considered.

### 4. Protocol: The 3 Production-Conscious Action Paths

| **Action Path** | **Operational meaning** |
|---|---|
| **A. Reframe** | Change the proposed design or reuse existing capabilities while preserving the required experience. |
| **B. Invest** | Retain or extend a capability when its player value justifies the work and the relevant owners support its feasibility. |
| **C. Restrict or Defer** | Narrow the supported experience or postpone a commitment when the available solutions cannot satisfy the requirements responsibly. |

An unresolved question is not a fourth implementation choice. Record the investigation needed before selecting a path. A Red Flag Warning identifies a reason to investigate, not an automatic instruction to reduce scope.

### 5. Recommended Execution Flow

Describe the player experience independently of the proposed implementation. Review the production footprint with the relevant owners. Generate alternatives, compare their consequences and choose a bounded validation plan. Record proposals and open questions as they arise. Update approved requirements when a decision changes them.

Our persistent example is **Project Marsh Warden**, a fictional adventure game about protecting a settlement through observation and preparation. Reed grazers follow feeding sounds; lantern stalkers investigate bright moving lights. A sound lure can divert a grazer and a light screen can block a stalker's view.

The designer wants creatures to behave consistently across crossing layouts. Players should recognize behavior, choose tool placement and recover from mistakes. MW-03 investigates a candidate proposal for bespoke creature and tool reactions. It is separate from MW-01, which concerns placement recommendations. Engineering has raised a hypothetical feasibility concern; no implementation estimate has been approved.

For the paper exercise, assume the team has a basic creature movement fixture and tool placement inputs. Shared stimulus evaluation is a candidate capability, not an established implementation. The exercise does not simulate navigation, animation, real-time perception or player experience.

## Quick worksheet: investigate one production constraint

```markdown
### Production-conscious design card
- Project / decision ID:
- Intended player experience:
- Current proposal:
- Reported production constraint / source:
- Protected requirements:
- Existing capabilities / unknowns:
- Candidate alternative:
- Work eliminated, reduced, deferred or transferred:
- Affected disciplines / owner estimates:
- Experience risks / validation plan:
- Decision status / owner / next review:
```

**Using this worksheet:** Use one card per design problem. Carry the phase outputs into the corresponding master sections and link to existing estimates and feature records. Record Unknown when information is missing, Pending when a review hasn't occurred and Not applicable with a reason. Keep proposals separate from approved changes. On a small project, the card may be sufficient.

**Worked example: Project Marsh Warden, MW-03.**

| Field | Candidate entry |
|---|---|
| Experience | Interpret creature behavior and choose a safe crossing approach. |
| Current proposal | Bespoke creature reactions for each tool and environmental combination. |
| Constraint | Engineering reports new behavior and integration work; estimate pending. |
| Alternative | Shared stimulus and response rules with creature-specific parameters, subject to feasibility review. |
| Protected requirement | Creature reactions remain readable; placement matters; mistakes permit recovery. |
| Next action | Compare representative crossing traces with engineering and level design. |

The alternative is not approved because it sounds simpler. Establish whether it can support the experience and whether it actually reduces the production footprint.

## Phase 1: Separating Intent from Implementation

### Step 1: Concept Guardrail

A design requirement describes something the game needs to support. An implementation proposal describes a way to support it. Sometimes a particular implementation is essential because it creates the behavior the player values. Sometimes it is simply the first solution the designer thought of.

Consider a door that must open when a player restores power. If the intended experience is discovering and restoring a connection, the player may need consistent evidence of that connection. They don't necessarily need a general-purpose electrical simulation. If manipulating electrical networks is the central activity of the game, the simulation's supported behaviors may be part of the required experience.

Don't remove complexity just because it is difficult to explain. Identify what the complexity contributes.

[[Game Design/Game Design Production and Collaboration/Design Pillars and Creative Direction|Design Pillars and Creative Direction]] helps establish which qualities to preserve when evaluating alternatives.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Write the current proposal as it was communicated to the team.
2. Describe a representative player situation using observable information, available actions and consequences.
3. Identify what must remain true for the intended experience to survive a change.
4. Separate those requirements from the particular technology, asset or authoring method proposed to achieve them.
5. Identify situations where the proposed means may be essential. Record unresolved questions and the evidence needed to answer them.

#### Phase 1 Audit Table (Project Marsh Warden Experience Contract)

| **Original proposal** | **Experience requirement or investigation** |
|---|---|
| Each creature has bespoke tool reactions. | Players can distinguish which stimuli matter to each creature. |
| Each layout has custom response logic. | Creature response and route safety reflect relevant changes in placement and geometry. |
| Every failed placement has bespoke recovery logic. | Players can observe a mistake and reconsider their approach. |
| Every creature responds to every tool. | Unresolved. Determine which combinations create meaningful decisions. |
| Every interaction uses a unique animation. | Players can distinguish a creature noticing, responding or ceasing to respond. Unique animations are a candidate means of communication. |

#### Paper Exercise: Compare the Player's Situation

Draw a grazer marker, a player marker, a bridge and two possible lure placements. Use a short written trace rather than a real-time simulation.

| Event | Situation |
|---|---|
| 1 | The grazer occupies the bridge approach; the player observes from a safe ledge. |
| 2 | The player places a sound lure away from the route. |
| 3 | The grazer follows the lure and clears the route. |
| 4 | The player observes the response and chooses whether to cross. |

Write two candidate rules that could produce this trace. One may use bespoke encounter logic; another may use a shared stimulus response rule. Neither rule is required to reproduce every internal decision of the other.

Now change Event 2: the lure is placed near the bridge. Write what each candidate would need to support when the grazer moves toward the route instead. Repeat with a lantern stalker and a light screen placed between it and the crossing; the screen must protect passage as well as the creature being clear of the route.

Compare the observable opportunities, not the names of the algorithms. A candidate that reproduces the first trace but cannot support the changed situations has not yet demonstrated equivalence. A candidate that reproduces all three traces has only demonstrated those cases on paper; it has not established that players understand the creature response or enjoy the encounter.

#### Red Flag Diagnostic 1.1: The Implementation Disguised as a Requirement

- **Condition A (Means Without Purpose):** Does the proposal require a particular technology or authoring method without explaining what the player gains from it?
- **Condition B (Unprotected Experience):** Could the team satisfy the written requirements while removing a decision, consequence or quality that the designer considers essential?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** identifies a possible mismatch between the written proposal and the intended experience. Establish the protected player-facing behavior before requesting a new estimate or approving an alternative.

#### Resolution Protocols for Red Flag 1.1

##### Protocol A: The Player-Facing Rewrite

Rewrite the proposal as a situation, available information, player action and consequence. Keep the original implementation proposal in the record so it can still be evaluated.

For Project Marsh Warden, replace the requirement for bespoke reactions with a requirement that players can recognize creature responses and make useful placement decisions. Record which situations must support that behavior. Don't claim that bespoke behavior is unnecessary until those situations have been reviewed.

##### Protocol B: The Counterexample

Describe a situation in which the proposed simplification would fail to deliver the experience. Ask whether that situation is essential, optional or outside the supported scope.

If a crossing requires the grazer to respond to a poorly placed lure, a fixed scripted departure may not be sufficient. The relevant question is which responses matter and whether a candidate supports them, not whether the candidate uses a particular behavior architecture.

### Step 3: Spec Sheet Entry

Record the protected experience and the proposed means separately. Select an action path only when the evidence supports it. Otherwise record the unresolved requirement, its owner and the next investigation.

```markdown
### Phase 1: Intent & Implementation
- Decision ID:
- Current proposal:
- Representative player situation:
- Required observable behavior:
- Protected player decisions and consequences:
- Proposed means / alternative means:
- Essential exceptions and unsupported situations:
- Evidence / limitations:
- Action path or unresolved decision:
- Owner / next investigation:
```

## Phase 2: Understanding Production Constraints

### Step 1: Concept Guardrail

A feature's production footprint is the work required to deliver and continue supporting its intended behavior. The implementation is only part of that footprint.

A designer might reduce engineering work by asking level designers to configure every creature reaction manually. That may be a useful trade if the configurations are limited, the tools are reliable and the level team has capacity. It may also replace a one-time implementation task with recurring authoring, review and repair work.

Start by identifying the constraint that actually prevents delivery. A shortage of engineering capacity, an unavailable animator, an unstable dependency and a fixed certification date require different responses. Reducing total effort does not necessarily resolve the constraint.

Use [[Game Design/Game Design Production and Collaboration/Development Dependencies and Risk|Development Dependencies and Risk]] to identify the work that depends on other work. Use [[Game Design/Game Design Production and Collaboration/Content Variation and Authoring Budgets|Content Variation and Authoring Budgets]] to account for repeated authoring and acceptance work.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Ask the relevant owners to describe the constraint, its source and the delivery window it affects. Distinguish a confirmed limitation from an estimate or unresolved technical question.
2. List the work packages required by the current proposal. Separate shared implementation, unique content, integration, authoring, verification and ongoing support.
3. Identify which work is repeated per creature, tool, layout or supported combination. Record what already exists and whether it is suitable for reuse.
4. Compare required effort against available capacity for each responsibility. Record dependencies and availability separately from effort.
5. Identify work that an alternative might eliminate, reduce, defer or transfer. Record recurring obligations and the owner who would inherit them.

#### Phase 2 Audit Table (Project Marsh Warden Production Footprint)

The team is investigating MW-03 for a bounded prototype review: two established creature types, two tools and three representative crossing layouts. This is a teaching fixture, not a commitment to support every combination in the finished game.

| **Responsibility** | **Work to investigate** |
|---|---|
| Engineering | Creature response rules, stimulus eligibility, navigation integration, invalidation of route safety and debugging support. |
| Game design | Supported interactions, response parameters, recovery rules and acceptance criteria. |
| Level design | Observation positions, tool placement opportunities, route geometry and layout validation. |
| Animation | Readable reactions, transitions and any unique motion needed for a response. |
| Audio | Audible lure and creature response cues, including behavior when the source is obscured. |
| Environment art / VFX | Readable terrain and screen boundaries, visual feedback and any required asset changes. |
| QA | Supported combinations, unsupported interactions, changed conditions, recovery and regression coverage. |
| Production | Availability, sequencing, dependency coordination and review commitments. |

Ask each owner what the proposal requires. The table is a prompt for investigation, not an assignment of work or an estimate.

#### Paper Exercise: Find the Constrained Responsibility

Assume the relevant owners have supplied the following fictional effort estimates for the original bespoke proposal. The available hours are reserved for this prototype review after other commitments. They are not the entire team's capacity.

| **Responsibility** | **Required hours** | **Available hours** | **Margin** |
|---|---:|---:|---:|
| Engineering | 48 | 32 | -16 |
| Game design | 16 | 24 | +8 |
| Level design | 18 | 24 | +6 |
| Animation | 20 | 24 | +4 |
| Audio | 8 | 12 | +4 |
| Environment art / VFX | 6 | 8 | +2 |
| QA | 20 | 24 | +4 |
| Total | 136 | 148 | +12 |

Production coordination is outside this simplified effort fixture and remains an unestimated dependency. A positive total margin does not establish a feasible delivery plan. Engineering is short by 16 hours even though aggregate capacity exceeds aggregate estimated work.

Consider a candidate that transfers configuration from engineering to level design. Assume, for this exercise only, that engineering effort decreases by 18 hours and level design effort increases by 10 hours. Hold other estimates constant to isolate the transfer.

| **Responsibility** | **Revised required hours** | **Available hours** | **Margin** |
|---|---:|---:|---:|
| Engineering | 30 | 32 | +2 |
| Level design | 28 | 24 | -4 |
| Total across all listed responsibilities | 128 | 148 | +20 |

The candidate saves eight estimated hours overall and resolves the engineering shortage, but creates a four-hour level design shortage. It is not yet a feasible delivery commitment. Investigate whether the configuration can be simplified, whether qualified capacity is available or whether the review scope can change without invalidating its purpose.

Do not treat this candidate as an approved alternative. The estimates deliberately exclude changes to tooling, training and regression coverage that the transfer might introduce. Phase 4 will compare more complete candidate footprints.

#### Audit the Supported Combinations

Two creatures, two tools and three layouts produce twelve possible creature-tool-layout combinations if each dimension is combined independently. That count is not automatically twelve unique implementations or twelve sufficient QA tests.

The grazer's response to feeding sounds and the stalker's response to moving lights are established rules. The lure and screen do not need to produce a useful effect on both creatures merely because both tools exist. Nevertheless, unsupported or ineffective interactions need a defined outcome and may require verification.

Draw a two-by-two grid with creatures as rows and tools as columns. Write the supported response, ineffective interaction or unresolved rule in each cell. Then ask which layouts are intended to support each pair, including poor placement and changed route conditions. Do not silently remove a combination to make an estimate fit.

#### Red Flag Diagnostic 2.1: The Invisible Production Footprint

- **Condition A (Implementation-Only Estimate):** Does the proposed saving exclude work needed to author, integrate, communicate, verify or maintain the resulting behavior?
- **Condition B (Capacity Substitution):** Does the plan assume spare capacity in one responsibility can absorb work belonging to another without confirming skills, availability or dependencies?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** identifies an incomplete feasibility comparison. Investigate the missing work and the affected owners before committing to the proposed saving.

#### Resolution Protocols for Red Flag 2.1

##### Protocol A: The Work Package Ledger

Break the proposal into work packages. For each, record the responsible owner, estimate or range, dependency, frequency and confidence. Mark whether an alternative eliminates, reduces, defers or transfers the work, or converts it into a recurring obligation.

In Project Marsh Warden, a shared creature response rule may reduce bespoke engineering tasks while requiring a new authoring interface. That interface needs implementation, documentation, validation and maintenance. Record those requirements rather than assuming the reuse is free.

##### Protocol B: The Constraint Review

Compare the effort required by each responsibility against its available capacity within the relevant delivery window. Ask production and the affected owners to review dependencies and sequencing. If an alternative creates a new bottleneck, revise the candidate or its delivery plan.

For MW-03, the hypothetical transfer resolves the engineering shortage but exceeds level design capacity. The next investigation is whether a smaller configuration contract can preserve the required crossing behavior with less repeated authoring. Do not ask level design to absorb the difference without an agreed change to its commitments.

### Step 3: Spec Sheet Entry

Record the original production footprint and the constraint before selecting an alternative. Link owner estimates where they exist. Record unknowns explicitly, including any work excluded from the estimate.

```markdown
### Phase 2: Production Constraints
- Decision ID / delivery window:
- Confirmed constraint / source / confidence:
- Shared work / repeated work / ongoing support:
- Work package / responsible owner / estimate or range:
- Available capacity by responsibility:
- Dependencies / sequencing / unresolved feasibility:
- Supported contexts / excluded or unresolved combinations:
- Potential work eliminated / reduced / deferred / transferred:
- Recurring obligations / receiving owner:
- Missing estimates / next investigation:
- Action path or unresolved decision:
```

## Phase 3: Generating Equivalent Design Solutions

### Step 1: Concept Guardrail

When a feature exceeds available capacity, the original proposal and its removal are rarely the only options. Change the means, the supported conditions or the way the player interacts with the feature. Each alternative needs to explain what experience it preserves and what it changes.

Equivalent does not mean identical. Two solutions can produce the same meaningful player decision through different underlying rules. They may still differ in responsiveness, presentation, reliability or the opportunities they support. Establish equivalence against the protected experience from Phase 1, not against a single successful demonstration.

A shared system is not automatically preferable to bespoke content. A reusable rule that needs exceptions for every encounter may be harder to author and maintain than a small set of deliberately authored behaviors.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Return to the protected experience and the constrained responsibility from the previous phases.
2. Generate distinct approaches where possible. Retain the original proposal as a comparison and aim for at least two alternatives. If the scope permits fewer, explain why.
3. Describe each candidate using observable rules and supported situations before proposing its technical implementation.
4. Identify which existing capabilities each candidate could reuse, what new work it might require and which owners need to investigate feasibility.
5. Compare candidates against representative situations, including mistakes, changed conditions and unsupported interactions. Record differences rather than assuming equivalence.
6. Carry viable candidates and unresolved questions into Phase 4. Retain a reason for excluding any candidate.

#### Phase 3 Audit Table (Project Marsh Warden Candidate Solutions)

| **Candidate** | **Design approach** | **Potential production trade-off** |
|---|---|---|
| A. Bespoke responses | Author creature and layout-specific reactions for the supported situations. | Direct control over each encounter; repeated implementation and verification may grow with content. |
| B. Shared response rules | Define creature-specific stimulus eligibility and response behavior through a common contract. | May reduce repeated implementation; requires a reusable foundation, authoring support and integration review. |
| C. Authored response regions | Limit effective tool placements to authored regions that correspond to readable environmental conditions. | May reduce general spatial evaluation; adds layout authoring and validation work and may restrict player expression. |
| D. Automatic safe placement | Select a safe tool position for the player. | May simplify supported placement cases; risks removing the observation and placement decision protected by MW-01 and MW-03. |

Candidate D is a useful counterexample. It could make a crossing easier to complete while failing to preserve the intended work of a field specialist. Do not carry it forward as an equivalent replacement for independent placement. A separately scoped introductory assistance feature would need its own design question.

Candidate C is not the same as highlighting the correct placement. The regions would constrain where a tool can be used, not tell the player which location is safest. Whether those constraints remain understandable and provide enough meaningful choice is unresolved.

#### Paper Exercise: Compare the Behavioral Contract

Use the crossing sketch from Phase 1. Draw three versions: a lure away from the bridge, a lure near the bridge and a crossing where the creature's position changes after the player has secured the route. Add a fourth sketch for the lantern stalker and light screen.

For each candidate, write the observable result and the rule or authored condition that would produce it. Use the following table as the required outcome reference, not as evidence that any candidate already works.

| **Situation** | **Required outcome** |
|---|---|
| Grazer follows a lure away from the crossing. | The player can observe the response; the route may become safe when the grazer is clear. |
| Grazer follows a lure toward the crossing. | The route remains unsafe while obstructed; the player can recognize the mistake and reconsider placement. |
| A previously clear route becomes obstructed again. | The secured-crossing state is invalidated and the player receives understandable feedback. |
| A screen is placed between a stalker and the crossing. | The screen blocks its view; passage is safe only when the creature is clear and the screen protects the crossing. |
| A tool has no supported useful effect on a creature. | The interaction has a defined, understandable outcome; it does not falsely communicate that the route is safe. |

The final row is a requirement to define unsupported interactions, not a claim that all cross-tool effects have already been specified.

Now compare the candidates:

| **Candidate** | **Paper comparison** |
|---|---|
| A | Can describe each required outcome individually. Whether all authored cases remain consistent is an implementation and review question. |
| B | Can describe the outcomes using shared stimulus eligibility, creature response and route safety rules. Navigation and feedback feasibility remain unverified. |
| C | Can describe the outcomes if authored regions include meaningful alternatives, including poor choices, and route safety remains responsive to changing conditions. Layout restrictions may remove useful placements. |
| D | Can describe a successful crossing, but automatic safe placement removes the independent placement decision. Not equivalent for this scope. |

A paper comparison establishes that a candidate can be described coherently. It does not establish that the implementation supports it, that players understand the result or that the proposed production saving exists.

#### Explore the Smallest Coherent Alternative

Candidate B does not need to support every imaginable stimulus. Start with the established grazer and stalker behaviors. Ask engineering whether the required responses can share a contract without forcing both creatures into the same movement behavior. Ask animation and audio which response cues can be reused without obscuring important differences.

Candidate C might be appropriate for a limited crossing prototype if the placement regions preserve meaningful alternatives. Ask level design how those regions would be authored, reviewed and maintained. Compare that effort against the actual capacity constraint from Phase 2.

Do not combine B and C simply because both appear promising. A hybrid candidate must identify which shared rules and authored restrictions it uses, why both are needed and what new integration work the combination introduces.

#### Red Flag Diagnostic 3.1: The False Binary

- **Condition A (Original or Cut):** Has the team treated the original implementation and removing the feature as the only possible decisions?
- **Condition B (Superficial Equivalence):** Is a cheaper candidate considered equivalent because it produces the same successful outcome while removing the decisions, feedback or recovery opportunities that make the experience valuable?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** identifies an incomplete alternative search or an unsupported equivalence claim. Return to the protected experience and compare candidates across representative situations.

#### Resolution Protocols for Red Flag 3.1

##### Protocol A: Change One Dimension

Generate alternatives by changing one design dimension at a time: the supported interaction set, the placement rules, the reusable behavior contract or the presentation method. Keep the protected player experience visible while making each change.

For Project Marsh Warden, compare shared creature response rules with authored placement restrictions before proposing a combined solution. This makes the source of each potential saving and each experience limitation easier to investigate.

##### Protocol B: The Equivalence Challenge

Choose a situation where the original proposal creates a meaningful decision. Describe a successful approach, an unsuccessful approach and a recovery opportunity. Compare what each alternative allows the player to perceive and do.

If an alternative guarantees success by selecting the correct lure placement, it may preserve the crossing outcome while removing the field specialist's work. Exclude it as an equivalent replacement unless the protected experience is explicitly reconsidered and the change is approved.

### Step 3: Spec Sheet Entry

Record each candidate separately. Carry forward the original proposal as the comparison baseline, viable alternatives and unresolved feasibility questions. Do not select a production solution solely from the paper exercise.

```markdown
### Phase 3: Alternative Design Solutions
- Decision ID / protected experience:
- Original proposal / comparison baseline:
- Candidate ID / observable behavior:
- Supported situations / restrictions:
- Existing capabilities / new work:
- Representative success, mistake and recovery cases:
- Experience differences / equivalence limitations:
- Potential production effects / affected owners:
- Excluded candidates / reasons:
- Candidates carried forward / unresolved questions:
- Action path or pending decision:
```

## Phase 4: Evaluating Cost Against Experience

### Step 1: Concept Guardrail

The cheapest candidate is not necessarily the best use of the team's capacity. Compare the experience each candidate supports, the work required to deliver it and the obligations it creates after delivery.

Separate the cost of establishing a capability from the cost of using it repeatedly. A shared system may be expensive for a single encounter and economical for a family of encounters. A bespoke solution may be appropriate when the required behavior is rare or the shared system would need extensive exceptions.

Use [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility|Feature Scoping and Feasibility]] to compare shared and repeated work. Use [[Game Design/Live Game Design and Operations/Sustainable Live Production|Sustainable Live Production]] when an alternative creates recurring support obligations.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Exclude candidates that cannot preserve protected requirements unless an explicit change to those requirements is under consideration.
2. Ask the relevant owners to estimate the same supported scope for each remaining candidate. Include new tools, integration, authoring, verification and expected repair work.
3. Separate initial work, repeated work and recurring maintenance. Identify uncertain estimates and dependencies.
4. Compare each candidate against the constrained responsibilities and the delivery window. Do not substitute total effort for a schedule.
5. Identify the experience differences that justify additional investment or make a saving unacceptable.
6. Select a candidate for validation, or record why the decision must remain open.

#### Phase 4 Audit Table (Project Marsh Warden Prototype Review)

The following fictional estimates replace the isolated transfer example from Phase 2 with a broader comparison of candidates A, B and C. All three target the same two creatures, two tools and three crossing layouts. Candidate C retains its placement restrictions; its experiential equivalence remains unresolved. The estimates include anticipated prototype integration, tooling, authoring and verification within the listed responsibilities, but exclude production coordination and future maintenance.

| **Responsibility** | **Available hours** | **A: Bespoke** | **B: Shared rules** | **C: Authored regions** |
|---|---:|---:|---:|---:|
| Engineering | 32 | 48 | 30 | 24 |
| Game design | 24 | 16 | 20 | 18 |
| Level design | 24 | 18 | 20 | 28 |
| Animation | 24 | 20 | 18 | 18 |
| Audio | 12 | 8 | 8 | 8 |
| Environment art / VFX | 8 | 6 | 6 | 8 |
| QA | 24 | 20 | 22 | 24 |
| Total | 148 | 136 | 124 | 128 |

Candidate A exceeds engineering capacity by 16 hours. Candidate C exceeds level design capacity by four hours. Candidate B fits the listed capacity, with two hours of engineering margin and two hours of QA margin. This is a candidate for a bounded validation review, not a delivery guarantee. Dependencies, estimate uncertainty and production coordination still need review.

Candidate D is not estimated because it fails the protected independent placement requirement. A lower estimate would not resolve that failure.

#### Paper Exercise: Compare the Cost of Expansion

The team is considering whether the same creature behaviors could support more crossings. For this separate planning exercise, assume the following fictional effort model. The initial work establishes the behavior and authoring foundation; the per-layout work includes authoring, integration and verification. These figures describe the same supported behavior family, not additional creatures or tools.

| **Candidate** | **Initial hours** | **Hours per accepted layout** |
|---|---:|---:|
| A: Bespoke | 40 | 32 |
| B: Shared rules | 70 | 18 |
| C: Authored regions | 50 | 26 |

The initial and repeated estimates are an illustrative decomposition of the Phase 4 totals at three layouts. They do not establish measured throughput. Future maintenance is excluded.

Before reading the completed table, calculate total effort for one, two, three, six and twelve accepted layouts: initial hours plus hours per layout multiplied by the layout count.

| **Accepted layouts** | **A** | **B** | **C** |
|---:|---:|---:|---:|
| 1 | 72 | 88 | 76 |
| 2 | 104 | 106 | 102 |
| 3 | 136 | 124 | 128 |
| 6 | 232 | 178 | 206 |
| 12 | 424 | 286 | 362 |

At one layout, A has the lowest estimated effort. At two layouts, C has the lowest estimated effort, but its experience restrictions and level design capacity still require review. At three layouts, B has the lowest estimated effort. B becomes less expensive than A at three whole layouts and less expensive than C at three whole layouts.

Now change B's per-layout estimate from 18 to 28 hours. At three layouts it costs 154 hours, compared with A's 136 and C's 128. At twelve layouts it costs 406 hours, compared with A's 424 and C's 362. B becomes less expensive than A at eight whole layouts, but never becomes less expensive than C under these revised assumptions.

The exercise demonstrates sensitivity to repeated authoring costs. Do not interpret the lowest total as a recommendation without checking the experience and capacity constraints. The aggregate expansion model does not provide departmental estimates for additional layouts.

#### Account for the Work After Delivery

| **Potential obligation** | **Question for the owner** |
|---|---|
| Shared behavior changes | Which existing crossings must be rechecked when stimulus or route safety rules change? |
| Authored regions | Who updates placement regions when terrain or crossing geometry changes? |
| Bespoke behavior | Who identifies and repairs inconsistent reactions across layouts? |
| Presentation changes | Which creature cues and accessibility requirements need revalidation? |
| Authoring support | Who maintains configuration tools, documentation and validation rules? |

For each candidate, record the expected frequency, effort range and responsible owner where known. Unknown maintenance is not zero maintenance. Do not add a recurring estimate to a one-time estimate without specifying the period and assumptions.

#### Red Flag Diagnostic 4.1: The Displaced Cost

- **Condition A (Hidden Transfer):** Does the saving rely on work being moved to another responsibility, delivery window or recurring support obligation without including it in the comparison?
- **Condition B (Unjustified Saving):** Is a lower estimate being used to justify a loss of protected player value or an unsupported assumption about future reuse?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** identifies an incomplete cost and experience comparison. Reconcile the affected work and requirements before approving the alternative.

#### Resolution Protocols for Red Flag 4.1

##### Protocol A: The Comparable Scope Ledger

Compare candidates against the same delivery boundary. Record initial work, repeated work, transferred work and maintenance separately. Include estimate confidence and the owner responsible for each package. If candidates support different experiences, record the difference rather than presenting their estimates as interchangeable.

In Project Marsh Warden, authored regions may reduce engineering effort but increase layout authoring. The comparison must include both effects and the restriction on placement.

##### Protocol B: The Investment Threshold

Identify the conditions under which an additional investment becomes worthwhile. Compare representative content counts and plausible changes to repeated effort. Ask whether the intended content is actually planned and whether the shared capability supports its variation.

For MW-03, B is a candidate for validation within the fictional three-layout review. Its projected expansion saving is conditional on the repeated effort estimate. If the shared behavior cannot preserve readable creature reactions or meaningful placement choices, revisit the candidate rather than approving it on cost alone.

### Step 3: Spec Sheet Entry

Record the comparable estimates, protected experience and decision rationale. Identify the selected validation candidate and the conditions that could reverse the decision. An estimate is not an approval to implement or expand the feature.

```markdown
### Phase 4: Cost & Experience Comparison
- Decision ID / comparable delivery scope:
- Candidate / protected experience / known differences:
- Initial work / repeated work / estimate confidence:
- Required and available capacity by responsibility:
- Dependencies / delivery constraints:
- Recurring obligations / time horizon / owner:
- Expansion assumptions / sensitivity:
- Excluded candidates / rationale:
- Candidate selected for validation / action path:
- Decision conditions / owner / next review:
```

## Phase 5: Validating the Alternative

### Step 1: Concept Guardrail

A production-conscious solution must survive two separate reviews: whether it preserves the required experience and whether it resolves the production constraint. Passing one does not establish the other.

A functional prototype can demonstrate that a creature responds to a lure. It cannot, by itself, demonstrate that a player understands the response, makes an independent placement decision or recovers from a mistake. Similarly, a successful playtest does not establish that the team can author and maintain the required content within its capacity.

Read [[Game Design/Playtesting Iteration and Evidence/Prototype Validation|Prototype Validation]] and [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA|Acceptance Criteria and Working with QA]] before defining the review.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Identify the selected candidate, the protected requirements and the original production constraint.
2. Agree on a bounded validation scope with the affected owners. Separate technical acceptance, player experience and production evidence.
3. Define acceptance conditions before reviewing results. Identify which failures prevent approval and which can remain open within the agreed scope.
4. Compare representative situations with the original behavioral contract. Where a comparable original implementation exists, hold unrelated differences constant. Otherwise, record that direct equivalence has not been established.
5. Record actual effort, remaining work, dependencies and recurring obligations. Compare the revised forecast with the relevant capacity, not just the original estimate.
6. Decide whether to invest, reframe, restrict or defer the proposal. If evidence is incomplete, record the next investigation rather than declaring success.

#### Phase 5 Audit Table (Project Marsh Warden Validation Contract)

Candidate B, shared response rules, is selected for a bounded investigation of MW-03. The scope remains two creatures, two tools and three representative crossing layouts. No wider content commitment has been approved.

| **Review area** | **Acceptance condition for the investigation** | **Evidence / owner** |
|---|---|---|
| Creature response | Supported stimuli produce the specified creature-specific behavior. | Functional checks; engineering and QA. |
| Placement | A useful and a poor placement produce distinguishable consequences without automatic safe placement. | Representative interaction tests; design and QA. |
| Route safety | Changing conditions invalidate a previously safe crossing; ineffective interactions do not signal false safety. | State transition and regression checks; engineering and QA. |
| Player understanding | Players can interpret the response and make independent placement decisions in an unfamiliar layout. | Observed play and explanation; design / research. |
| Recovery | Players have an opportunity to recognize and reconsider an unsuccessful placement. | Observed recovery behavior and functional checks; design and QA. |
| Production | Revised remaining work fits agreed discipline capacity and dependencies, or an explicit revised delivery plan is approved. | Work ledger and forecast; affected owners and production. |
| Authoring and maintenance | A representative layout can be authored and checked using the proposed workflow; remaining obligations have owners and review conditions. | Authoring trial and support review; level design, engineering and QA. |

The player-understanding and recovery rows identify evidence requirements, not statistical acceptance thresholds. Agree on participant eligibility, observation procedure and decision thresholds before testing. A small exploratory session can identify a failure worth investigating without establishing population-level equivalence.

#### Paper Exercise: Review an Incomplete Success

Assume the transfer layout is one of the three representative layouts, unfamiliar to the participants. The following fictional evidence packet is supplied for the exercise. It is not a report from an actual prototype or playtest.

| **Evidence ID** | **Observation** |
|---|---|
| MW-03-E1 | The functional fixture passes the specified grazer diversion, poor placement, stalker screen, ineffective interaction and route invalidation checks in the three representative layouts. |
| MW-03-E2 | In an exploratory session with six participants unfamiliar with the layouts, four independently choose a useful lure placement in the transfer layout. Two cross only after a facilitator explains the creature response. |
| MW-03-E3 | Of three participants who initially make a poor placement during the session, two reconsider independently and one needs a prompt. These participants may overlap with E2. |
| MW-03-E4 | Engineering has used 24 hours and forecasts another 10; QA has used 16 hours and forecasts another 6. The other discipline forecasts remain at their Phase 4 values. |
| MW-03-E5 | A level designer authors a representative crossing using the proposed configuration workflow. The trial exposes a missing validation warning for an ineffective tool interaction. Its correction is included in the remaining engineering forecast; ongoing support effort is still unknown. |

Before reading the interpretation below, write separate experience and production decisions. Identify which evidence supports each, what remains unknown and what you would investigate next.

The functional fixture supports the tested behavioral contract, but the exploratory observations expose a possible readability or learning problem. They do not establish its cause, prevalence or equivalence to a bespoke implementation. Do not add the E2 and E3 participant counts together.

Compare the revised forecast with Phase 4:

| **Responsibility** | **Original candidate B estimate** | **Revised forecast** | **Capacity** | **Margin** |
|---|---:|---:|---:|---:|
| Engineering | 30 | 34 | 32 | -2 |
| QA | 22 | 22 | 24 | +2 |
| Total across listed responsibilities | 124 | 128 | 148 | +20 |

The remaining engineering capacity is eight hours, but the forecast requires ten. QA has eight hours remaining and forecasts six. The aggregate saving against the original bespoke estimate is eight hours, but the original engineering constraint has not been fully resolved.

The team should not approve wider production on this evidence. Investigate the readability issue without automatically recommending the correct placement. Ask the affected owners whether the remaining engineering work can be simplified without weakening the contract, or whether the delivery window needs an agreed adjustment. Record any additional cue work in the revised forecast; do not assume it is included in the current estimate.

Retain the functional fixture and authoring findings. A bounded follow-up should include the missing validation warning, the relevant response cues, independent transfer to an unfamiliar layout and an updated capacity review. Establish the playtest decision conditions before the follow-up. Do not treat the exploratory observations as a failed numerical threshold that was never agreed.

#### Red Flag Diagnostic 5.1: The Hollow Victory

- **Condition A (Experience Assumed):** Has the team accepted a cheaper implementation based on functional success without checking the protected player decisions, feedback and recovery?
- **Condition B (Saving Assumed):** Has the team approved production based on an initial estimate without reconciling actual effort, remaining work and newly discovered obligations?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** identifies an incomplete validation decision. Preserve the evidence already obtained and investigate the missing acceptance conditions before expanding the commitment.

#### Resolution Protocols for Red Flag 5.1

##### Protocol A: The Dual Acceptance Review

Review the player-facing contract and production contract separately. Record the evidence, limitations and responsible reviewers for each. A candidate that satisfies only one contract remains unresolved unless the other contract is explicitly revised and approved.

For Project Marsh Warden, passing creature behavior checks does not establish that players understand the cues. Conversely, improving those cues does not establish that the engineering forecast fits the available capacity.

##### Protocol B: The Bounded Follow-Up

Define the smallest investigation that could change the decision. Retain the accepted behavior, isolate the unresolved question and establish the review conditions in advance. Include the investigation's own cost and dependencies.

For MW-03, investigate response readability and the remaining engineering work before authoring additional crossings. If the follow-up requires more capacity than is available, agree on a revised scope or delivery window rather than silently expanding the commitment.

### Step 3: Spec Sheet Entry

Record the evidence and the remaining decision conditions. Distinguish a candidate selected for investigation from an approved production solution. Transfer the decision into the master brief and identify who must review it.

```markdown
### Phase 5: Alternative Validation
- Decision ID / candidate / build or fixture:
- Protected requirements / acceptance conditions:
- Functional evidence / limitations:
- Player experience evidence / limitations:
- Actual effort / remaining forecast / capacity:
- Authoring and maintenance evidence / obligations:
- Unresolved risks / affected owners:
- Action path or pending decision / approval status:
- Bounded follow-up / decision conditions / next review:
```

## Master Deliverable: Production-Conscious Design Solution Brief

The phase entries are investigation records. The master brief communicates the current decision. Link the underlying records rather than copying every estimate, test observation and discussion into the brief.

Use the shortest version that allows the affected owners to understand what changes, why it matters, what remains protected and what decision is being requested. For a small change, the quick worksheet may be sufficient.

### Copy-ready master template

```markdown
# Production-Conscious Design Solution Brief

## Decision Summary
- Project / decision ID / owner / revision:
- Current decision / approval status:
- Decision requested / responsible reviewers:
- Delivery scope / review window:

## 1. Intent & Implementation
- Intended player experience:
- Protected observable requirements:
- Original implementation proposal:
- Permitted differences / exclusions:

## 2. Production Constraints
- Constraint / source / affected responsibility:
- Available capacity / dependencies:
- Original work footprint / estimate confidence:
- Unknown or excluded work:

## 3. Alternative Solutions
- Candidates considered / linked comparison:
- Selected candidate / observable behavior:
- Rejected or deferred candidates / reasons:
- Experience differences / unresolved feasibility:

## 4. Cost & Experience Comparison
- Comparable scope / original and revised effort:
- Work eliminated / reduced / deferred / transferred:
- Capacity by affected responsibility:
- Initial / repeated / recurring obligations:
- Expansion assumptions / decision sensitivity:
- Affected owners / outstanding estimates:

## 5. Validation & Decision
- Functional acceptance / evidence:
- Player experience acceptance / evidence:
- Production acceptance / evidence:
- Authoring and maintenance acceptance / evidence:
- Remaining risks / limitations:
- Action path / approval status / scope authorized:
- Next investigation / owner / decision conditions:
- Next review / authoritative records:
```

### Supporting worksheet: Work package comparison

Use one row per work package and candidate. Keep estimates from the responsible owners linked to their source. Do not count the same package twice when it appears in multiple discipline discussions.

```markdown
| Candidate / package ID | Responsibility / owner | Initial effort | Repeated effort / unit | Recurring effort / period | Dependency | Confidence / source | Change from baseline |
|---|---|---|---|---|---|---|---|
| | | | | | | | |
```

Use Unknown for missing estimates, Pending for work not yet performed and Not applicable with a reason. Use zero only when the relevant owner has established that no additional work is required within the stated scope.

## Worked Example: Project Marsh Warden Production-Conscious Design Solution Brief

This example consolidates the fictional evidence from the five phases. It is a decision record at the end of the bounded investigation, not an approved feature specification.

### Decision Summary

| **Field** | **Current record** |
|---|---|
| Project / decision | Project Marsh Warden / MW-03 |
| Decision owner | Game design; affected discipline owners and production review their respective commitments. |
| Decision requested | Agree on a bounded follow-up for shared creature response rules, or revise the delivery scope or window. |
| Current status | Pending. Candidate B selected for investigation; wider production not approved. |
| Scope | Two established creature types, two tools, three representative crossing layouts. |

### 1. Intent & Implementation

Players act as capable field specialists who observe creature behavior, choose tool placement and reconsider their approach when conditions change. Protect independent placement, readable creature-specific reactions, meaningful mistakes and recovery, and accurate route safety feedback.

The original proposal uses bespoke creature and layout-specific reactions. The implementation architecture is negotiable; the observable requirements are not removed merely to reduce cost. MW-01 remains a separate investigation into placement recommendations.

### 2. Production Constraints

The original prototype estimate is 136 hours across the listed disciplines against 148 available hours. Engineering requires 48 hours against 32 available, a shortage of 16 hours. Aggregate spare capacity does not resolve this constraint.

Production coordination and future maintenance are unestimated. The fictional estimates are not a calendar schedule. Dependency and availability review remains necessary.

### 3. Alternative Solutions

| **Candidate** | **Decision / rationale** |
|---|---|
| A: Bespoke responses | Retain as comparison baseline; exceeds engineering capacity. |
| B: Shared response rules | Selected for bounded investigation; preserves the required behavior on paper and initially fits listed capacity. |
| C: Authored response regions | Not selected for this review; exceeds level design capacity by four hours and introduces unresolved placement restrictions. |
| D: Automatic safe placement | Excluded as an equivalent replacement; removes independent placement. |

Candidate B uses a common stimulus and response contract with creature-specific behavior. It does not require every creature to respond usefully to every tool. Shared rules and configuration support are candidate implementation choices, not established production capabilities.

### 4. Cost & Experience Comparison

| **Measure** | **Original A** | **Initial B** | **Revised B** |
|---|---:|---:|---:|
| Listed effort | 136h | 124h | 128h |
| Engineering | 48h | 30h | 34h |
| Engineering capacity margin | -16h | +2h | -2h |
| QA | 20h | 22h | 22h |

The revised forecast projects a saving of eight hours overall and fourteen engineering hours relative to the original estimate, but still exceeds engineering capacity by two hours. Engineering has eight hours remaining against ten forecast. Any additional cue work must be estimated before committing to it.

The initial expansion model estimates B at 70 initial hours plus 18 per accepted layout, compared with A at 40 plus 32 per layout. B is less expensive from three whole layouts under those assumptions. These are Phase 4 planning figures, not a revised expansion forecast after the Phase 5 investigation. Re-estimate before using them to authorize additional content.

The candidate may reduce repeated bespoke work while introducing shared configuration, validation and maintenance obligations. Their ongoing effort remains unknown. Do not classify projected savings as realized savings.

### 5. Validation & Decision

| **Evidence** | **Interpretation / limitation** |
|---|---|
| MW-03-E1 | Specified functional checks pass in the representative fixture. No claim of complete production regression coverage. |
| MW-03-E2 | Four of six exploratory participants independently choose useful placement; two require explanation. Readability or learning remains unresolved. |
| MW-03-E3 | Two of three participants who make poor placements recover independently; one requires prompting. Counts may overlap with E2. |
| MW-03-E4 | Revised engineering forecast exceeds capacity by two hours; QA forecast fits. Additional cue work is not assumed included. |
| MW-03-E5 | Representative authoring trial exposes a missing validation warning; correction is included in the remaining engineering forecast. Ongoing support remains unknown. |

**Current decision:** Pending. Do not expand production. Retain the functional fixture and investigate response readability and the remaining engineering constraint. No direct comparison with a completed bespoke implementation establishes experiential equivalence.

| **Follow-up** | **Responsible reviewers / decision condition** |
|---|---|
| Define and test response cue changes without automatic placement. | Design, audio, animation and engineering as applicable; agree on player observation and acceptance conditions before testing. |
| Correct the configuration warning and repeat relevant functional and authoring checks. | Engineering, level design and QA; verify the warning and protected behavior. |
| Reconcile remaining effort, cue work and dependencies. | Affected discipline owners and production; agree on feasible capacity or revised delivery scope/window. |
| Establish recurring ownership and review obligations. | Engineering, level design and QA; record unresolved effort and review triggers. |

The next review determines whether to reframe the proposal, invest in the shared capability, or restrict or defer its scope. The follow-up itself requires agreed capacity. No additional crossing production is authorized by this record.

## Carry the decision between workbooks

Project Marsh Warden's MW-01 investigation asks whether recommending lure placement replaces observation. MW-03 asks whether a different implementation can preserve that observation while reducing production work. Keep their evidence separate: a successful recommendation test doesn't establish that shared creature behavior is feasible, and a successful functional fixture doesn't establish that players learn the creature's rule.

If the alternative changes a shared rule, trace its dependencies before revising the feature specification. If it changes the content authoring workflow, review a representative second piece before committing to expansion. Carry the approved decision and its acceptance conditions forward, not the entire investigation history.

## Close the Investigation

Before handing off the brief, check that:

- [ ] The player-facing requirements are distinguishable from implementation preferences.
- [ ] The original constraint has a source and an affected responsibility.
- [ ] Alternatives are compared against an explicit scope and experience contract.
- [ ] Estimates include affected work and identify unknowns, dependencies and recurring obligations.
- [ ] Functional, player experience and production evidence are distinguishable.
- [ ] The current decision, approval boundary, owner and next review are clear.
- [ ] Affected owners have reviewed their commitments before they are treated as approved.

An unresolved decision can be a valid workbook outcome. The purpose is to make the next production decision better informed, not to force a saving or an approval.

## Where to Go Next

Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Feature Design & Specification Workbook|Feature Design & Specification Workbook]] to turn an approved alternative into an observable feature contract. Use the [[Game Design/Workbooks & Tools/Pre-Production/Prototype Planning & Evaluation Workbook|Prototype Planning & Evaluation Workbook]] to investigate unresolved feasibility. Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook|Design Health Check Workbook]] when a production feature needs reassessment.

For the supporting principles, revisit [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility|Feature Scoping and Feasibility]], [[Game Design/Game Design Production and Collaboration/Managing Design Changes|Managing Design Changes]] and [[Game Design/Game Design Production and Collaboration/Game Design Documentation|Game Design Documentation]].

Return to the [[Game Design/Workbooks & Tools/Workbook Directory|Workbook Directory]] to choose the next investigation.
