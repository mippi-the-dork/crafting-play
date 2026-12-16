---
{"dg-publish":true,"permalink":"/game-design/workbooks-and-tools/pre-production/prototype-planning-and-evaluation-workbook/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This workbook guides the planning, construction and evaluation of design prototypes. The example rules, costs and review criteria are illustrative. The worked paper model can be reproduced; its results are not human playtest findings or evidence of production readiness.

## How to Use This Workbook

### 1. Purpose & Mindset: The Cheapest Credible Experiment

Imagine you're making a game about salvaging machinery from a flooded industrial district. The player must choose which components to bring back before their battery runs out. Your team spends two weeks building a beautiful salvage vehicle, a water shader and an inventory screen. When you finally play the first level, the correct decision is to pick up every component in sight.

You have a working vehicle, but you haven't established that the salvage decisions are worth making.

A prototype is an experiment, not necessarily the first version of a production feature. Its job is to help you learn something that could change your design decision. Sometimes the experiment needs actual movement, collision and feedback. Sometimes you can discover the problem using a sheet of paper and a pencil.

The mindset of this workbook is **reducing uncertainty before increasing commitment**:

- **Attack the Load-Bearing Assumption:** Identify the uncertain relationship that could force you to reconsider the design.
- **Preserve the Relevant Experience:** Represent the parts of the game needed to answer the question, rather than trying to reproduce everything.
- **Earn the Next Investment:** Use the result to decide whether to retain, revise, abandon or further investigate an approach.

The [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook|Concept Stress-Test Workbook]] helps identify which assumptions need investigating. This workbook starts with one of those assumptions and takes you through selecting a test artifact, establishing its rules, running a useful experiment and deciding what to do next.

The [[Game Design/Playtesting Iteration and Evidence/Prototype Validation|Prototype Validation]] chapter provides the underlying guidance on fidelity and evidence. Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Playtest Planning & Iteration Workbook|Playtest Planning & Iteration Workbook]] when the next step requires recruiting participants, collecting observations or comparing player behavior. This workbook is concerned with making the experiment capable of answering its question in the first place.

### 2. Prerequisites: What to Bring to This Session

- **A Design Promise:** The experience or decision the mechanic is supposed to support.
- **An Unresolved Assumption:** Something the team believes but hasn't established. Bring previous evidence if it exists.
- **A Decision Boundary:** What you're willing to change, and which commitment the result will inform.
- **Available Means:** Paper, a spreadsheet, a rough engine project, an existing controller or any other usable test artifact.
- **Reality Constraints:** Skills, available time, existing dependencies and the cost of proceeding with the wrong assumption.
- **A Record of Existing Rules:** Bring a current feature description or temporary contract. Do not silently treat uncertain proposals as approved requirements.

If you've already prepared a Living Context Brief or Concept Stress-Test Brief, carry the original decision ID forward. If you're working alone on a weekend prototype, one well-written card may be sufficient. The scale of the process follows the decision, not the size of the studio.

### 3. The 3-Step Micro-Framework

1. **Concept Guardrail:** Read & Understand. Identify what would make the prototype incapable of answering the design question.
2. **Stress-Test Audit:** Analyze & Evaluate. Work through the table, examine the Red Flag conditions and select a resolution.
3. **Spec Sheet Entry:** Extract & Document. Copy each phase's record into your Prototype Evaluation Brief.

You can stop after a phase if it exposes a reason to reconsider the experiment. If the paper model proves that two supposedly competing choices are mechanically identical, revise the rule before building a playable implementation.

### 4. Protocol: The 3 Prototype Action Paths

| **Action Path** | **Operational meaning** |
|---|---|
| **A. Reduce the Fixture** | Remove work that doesn't contribute to the current question while retaining the relevant rules, information and decisions. |
| **B. Increase Relevant Fidelity** | Replace a substitution that prevents you from observing the intended behavior. Add the necessary movement, timing, feedback or integration. |
| **C. Revise the Assumption** | Change or narrow the hypothesis when a valid test exposes a limitation. Establish a new comparison rather than silently changing the original question. |

A Red Flag Warning identifies a reason to investigate, not a verdict about the game. A prototype can fail because its premise is weak, because its implementation is wrong or because the chosen artifact cannot represent the behavior that matters. Those failures have different consequences.

### 5. Recommended Execution Flow

Choose one question that matters enough to justify building an experiment. Sketch at least two ways of answering it. Select the smallest artifact that preserves the necessary behavior, then establish its contract and test conditions. Run a functional check before interpreting its results. Record which claims the evidence supports and which remain unresolved.

Throughout this workbook we'll use **Project Floodline**, a fictional salvage game. The player has a limited battery and chooses which sites to visit before returning to a depot. The design question is whether battery costs and competing salvage opportunities create meaningful route decisions.

We'll start with a pencil-and-paper model. You don't need an engine or a printed board to reproduce it. Later phases establish what a playable prototype would need to preserve and what the paper experiment cannot tell us.

## Quick worksheet: choose the smallest credible prototype

```markdown
### Prototype planning card
- Project / decision ID:
- Intended player experience:
- Load-bearing assumption:
- Decision this test informs:
- Candidate artifacts:
- Selected artifact / reason:
- Behaviors represented directly:
- Substitutions and omissions:
- Functional prerequisites:
- Test conditions / evidence criteria:
- Evidence obtained / limitations:
- Decision / next artifact / owner:
```

**Using this worksheet:** Use the card for one experiment. Transfer the five phase entries into their matching master sections; link the fixture and actual checks rather than copying every test sequence. Mark a proposed next artifact as Candidate and an unperformed evaluation as Pending. For fields that don't apply, write Not applicable and a short reason. Use Unknown for missing information, Pending for work not yet performed and a link for information already recorded elsewhere. On a small project, keep the card as the working record and expand only when the decision needs it.

**Worked example: Floodline, FL-01.** The designer believes that a limited battery makes players consider whether collecting an extra component is worth the return trip. The decision is whether to invest in a playable salvage loop or revise its resource relationships first.

| Prototype option | What it could establish |
|---|---|
| Paper route model | Whether legal choices create different achievable rewards and reserve costs. |
| Playable vehicle gym | Whether movement, camera and controls allow those choices to be read and executed. |
| Polished salvage district | More integrated context, but substantial work not needed for the first rule question. |

Start with the paper route model. If the rules don't create meaningful alternatives, a prettier vehicle won't solve that structural problem. If the model produces promising alternatives, the playable gym may be the next useful artifact. The first test doesn't establish that driving the vehicle feels good.

## Phase 1: Load-Bearing Assumptions & Decision Scope

### Step 1: Concept Guardrail

Not every unknown deserves its own prototype. A small uncertainty about a menu transition can be investigated after the team understands whether the underlying activity belongs in the game. A mechanic that everything else depends on deserves attention before you author content around an untested rule.

A **load-bearing assumption** is an uncertain belief that supports an important design commitment. If it changes, a substantial part of the design may need reconsideration. A prototype should help reduce that uncertainty, not simply demonstrate that someone can implement the current pitch.

Use [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility|Feature Scoping and Feasibility]] and [[Game Design/Game Design Production and Collaboration/Development Dependencies and Risk|Development Dependencies and Risk]] to identify the consequences of committing too early.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Write the experience you intend to deliver. Describe a representative player action or decision rather than a list of planned features.
2. Identify what must be true for that experience to work. Include assumptions about rules, information, execution, implementation and production where relevant.
3. For each assumption, identify the dependent work and what would change if the assumption were wrong.
4. Select the uncertainty that can inform a meaningful decision at the current stage. Record the other questions without pretending they've been solved.
5. Define the minimum evidence needed to justify the next investment, including a result that would cause you to stop or revise the approach.

#### Phase 1 Audit Table (Floodline Assumption Inventory)

| **Assumption** | **Decision if challenged** |
|---|---|
| Limited battery creates competing salvage routes | Revise the resource and route relationships before building content. |
| Players can read the return cost before departing | Investigate map information and feedback. |
| Vehicle movement makes route execution enjoyable | Compare playable control and camera candidates. |
| The salvage operation feels satisfying | Investigate interaction timing and feedback in a playable fixture. |
| Designers can author varied districts efficiently | Test a representative authoring workflow before scaling content. |

FL-01 concerns the first assumption. The intended decision is to spend energy on a valuable salvage opportunity or preserve enough to return. The paper fixture must allow the designer to establish whether there are distinct legal routes with meaningful reward and battery consequences.

The test cannot establish whether those differences matter to an actual player. At this stage, the decision is whether the rules are worth carrying into a playable investigation, not whether to approve the feature.

For the fictional exercise, establish a structural continuation criterion before building: at least two legal returning routes must be non-dominated when comparing delivered salvage value and battery remaining. A route is dominated if another legal route delivers at least as much value and leaves at least as much battery, with one of those outcomes strictly better. This is a local criterion for the intended trade-off, not a universal test of good design.

#### Red Flag Diagnostic 1.1: The Prototype Without a Question

- **Condition A (Demonstration Bias):** Would the team continue with the same feature regardless of what the prototype reveals?
- **Condition B (Unbounded Promise):** Does the success criterion require the experiment to prove that the entire game is enjoyable or ready for production?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** suggests that the artifact may be serving as a demonstration rather than an investigation. Identify the decision the evidence could change. A stakeholder demonstration is a legitimate artifact, but don't mistake it for proof of the underlying assumption.

#### Resolution Protocols for Red Flag 1.1

##### Protocol A: The Reversal Test

Ask what you would change if the assumption were wrong. If the answer is "nothing," the experiment may be answering a question the team doesn't need to resolve right now.

For Floodline, if collecting everything is always the best achievable outcome without meaningful sacrifice, adding five more salvage sites is unlikely to establish the intended resource relationship. Revise the costs, rewards or opportunities before expanding the district. Preserve the possibility that an unrestricted collection loop could support a different fantasy.

##### Protocol B: The Dependency Cut

Trace the work that relies on the assumption. The route economy affects site placement, vehicle range, reward distribution and progression. The water shader may affect readability or atmosphere, but it need not be part of this first rule investigation.

Separate the work required for the experiment from the work that would be justified only after the result. Agree on technical and production constraints with their respective owners. The designer identifies the uncertainty; they don't need to estimate every engineering task themselves.

### Step 3: Spec Sheet Entry

```markdown
### Phase 1: Assumptions & Decision Scope
- Project / decision ID:
- Intended player experience:
- Representative player decision:
- Load-bearing assumption:
- Dependent work and consequences of being wrong:
- Other unresolved assumptions:
- Decision this experiment informs:
- Evidence that supports / challenges / leaves it unresolved:
- Scope of any resulting approval:
```

## Phase 2: Prototype Fidelity & Artifact Selection

### Step 1: Concept Guardrail

Fidelity is not a single slider between ugly and beautiful. A paper model can reproduce resource costs exactly while replacing real-time movement with arithmetic. A visually polished interaction can be low fidelity in its rules if every outcome is scripted.

Identify which relationships must be represented accurately for the current question. A controller gym needs representative input, camera and collision when you're testing the feel of traversal. A paper economy may only need exact costs, legal choices and information available at the decision moment.

The [[Game Design/Game Design Production and Collaboration/Prototypes and Vertical Slices|Prototypes and Vertical Slices]] chapter distinguishes a rule model, playable prototype, technical investigation and representative production slice. Their names vary by studio; agree on their purpose rather than assuming the label establishes readiness.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. List the experience elements that could affect your question: actions, rules, information, timing, space, presentation and surrounding systems.
2. Identify which elements must behave directly, which can be substituted and which can be omitted.
3. Sketch two candidate artifacts. Compare their ability to answer the question, not just their implementation cost.
4. Record the limitations introduced by each substitution. If a substitution performs the decision for the player, reconsider the artifact.
5. Agree on an exit condition for the experiment. More polish isn't a reason to continue unless it addresses a remaining question.

#### Phase 2 Audit Table (Floodline Fidelity Contract)

| **Element** | **Paper model / limitation** |
|---|---|
| Energy and salvage values | Exact integer arithmetic; preserves the proposed rule relationship. |
| Route availability | Explicit connected locations; does not test spatial discovery. |
| Travel | Pay stated energy cost; does not represent vehicle handling or real time. |
| Salvage collection | Declare collection at a site; omits interaction feel and animation. |
| Threats | Omitted for FL-01; no claim about danger or combat pressure. |
| Information | All costs and rewards visible; does not test whether a HUD communicates them. |
| Return to depot | Required for delivered salvage; no actual progression or save system. |

This model represents a deliberately informed decision. If the real game expects players to discover costs through exploration, the paper result doesn't establish how that uncertainty will affect their choices.

#### Red Flag Diagnostic 2.1: The Wrong Fidelity Trap

- **Condition A (Missing Load-Bearing Behavior):** Has the artifact replaced the actual behavior the question depends on with an automatic result or an explanation from the designer?
- **Condition B (Premature Production Investment):** Is the team building systems, content or presentation that will not affect the current decision and may be discarded after it?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** suggests the experiment may be too abstract in one respect or too expensive in another. Reduce irrelevant work and increase only the fidelity required by the question.

#### Resolution Protocols for Red Flag 2.1

##### Protocol A: The Representation Ledger

For each important behavior, write what the player actually does in the intended game and what they do in the prototype.

If the intended game asks a player to aim at moving targets, selecting a target from a list removes the execution challenge. That might be appropriate for testing ammunition costs but not for evaluating aiming feel. Preserve the distinction in your claims.

For Floodline, the player chooses a route in the paper model rather than steering a vehicle. The model can investigate feasible routes and opportunity costs. It cannot establish whether a player enjoys navigating the district.

##### Protocol B: The Next Fidelity Increment

Identify the smallest addition that addresses the next uncertainty without invalidating everything learned from the first artifact.

In Floodline, a simple playable map with the same travel costs and salvage values could test whether the player recognizes reachable sites and understands the return requirement. Use the agreed movement and camera baseline, basic geometry and readable state information. Final water rendering is unnecessary unless visibility or atmosphere is the question.

Do not change the battery economy and spatial presentation simultaneously if you intend to isolate the effect of introducing navigation. If practical constraints require both changes, record that the new artifact is an integrated candidate and restrict the comparison accordingly.

### Step 3: Spec Sheet Entry

```markdown
### Phase 2: Fidelity & Artifact Selection
- Candidate artifacts and estimated relative effort:
- Selected artifact / reason:
- Required direct representations:
- Substitutions and their limitations:
- Explicit omissions:
- Information available to the player:
- Necessary technical / production dependencies:
- Exit condition:
- Next fidelity question:
```

## Phase 3: Minimum Test Fixture & Functional Contract

### Step 1: Concept Guardrail

A broken experiment can produce convincing-looking evidence about the wrong game. If the battery meter charges twice when the player enters a salvage site, the player may avoid that site for a completely different reason than the designer intended.

Write a temporary rule contract for the test. It doesn't need to be a production specification, but the expected outcomes must be clear enough to establish whether the artifact actually represents the hypothesis.

Use [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation|Mechanic Specifications and System Validation]] for observable rules and [[Game Design/Workbooks & Tools/Production & Maintenance/Feature Design & Specification Workbook|Feature Design & Specification Workbook]] when a more substantial shared contract is required.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Establish the starting state, legal actions, commitment rules and outcome conditions.
2. Select the smallest representative fixture that can expose the competing alternatives.
3. Specify what changes between variants and what remains constant. Give every fixture a version identifier.
4. Calculate or predict expected results before running the artifact. Include rejection, exact boundaries and repeat actions where relevant.
5. Run the known cases. Record defects and repair the fixture before interpreting its results as evidence about the intended design.

#### Phase 3 Audit Table (Floodline Paper Fixture A)

Draw four circles labeled D (Depot), A (Pump), B (Crane) and C (Workshop). Connect the circles using the following undirected routes. Each number is the battery cost for one traversal in either direction.

| **Route** | **Cost** |
|---|---:|
| D to A | 2 |
| D to B | 3 |
| A to B | 2 |
| A to C | 3 |
| B to C | 2 |
| C to D | 4 |

```mermaid
flowchart TD
    D[Depot] ---|2| A[Pump]
    D ---|3| B[Crane]
    A ---|2| B
    A ---|3| C[Workshop]
    B ---|2| C
    C ---|4| D
```

Write 10 beside the depot to represent the initial battery. Write the salvage values beside the sites: A is worth 3, B is worth 5 and C is worth 7.

**Execution rules:**

1. Start at D with 10 battery, zero carried salvage and all sites uncollected.
2. Choose an adjacent location and pay the listed battery cost. A move is rejected if the remaining battery is lower than its cost; state remains unchanged.
3. On the first arrival at a salvage site, collect its full value automatically and mark it collected. A revisit doesn't grant another reward. This substitutes for the salvage interaction; it is not an approved production rule.
4. After leaving the depot, the first return to D ends the expedition and delivers all carried salvage. There is no recharge, no additional trip and no further action after delivery.
5. If the player is away from D and chooses to stop, or cannot afford any adjacent route, the expedition ends without delivery. Carried salvage is lost for this model. A player can also decline to depart, recording zero delivered value and 10 battery.
6. The final record contains the route, remaining battery, delivered value and whether the player returned successfully.

All routes, costs and site values are visible. There are no random outcomes. Do not add cargo weight, enemies or collection time while investigating FL-01. Those may be useful later, but they would change the rule model.

#### Functional Acceptance Cases

| **Fixture / action** | **Expected result** |
|---|---|
| Start D, move to A | Battery 8, carried value 3. |
| D-A-D | Delivered 3, battery 6, expedition ended. |
| D-B-D | Delivered 5, battery 4, expedition ended. |
| D-B-C-D | Delivered 12, battery 1, expedition ended. |
| D-A-C-A-D | Delivered 10, battery 0, expedition ended. |
| D-A-B-A-D | Delivered 8, battery 2; revisiting A adds no salvage. |
| D-A-B-C-D | Delivered 15, battery 0; exact-cost return accepted. |
| Any returned expedition; attempt another move | No state change. |

As a separate error-detection exercise, suppose a teammate predicts that the final move in the fifth case will be rejected. Check the arithmetic. D-A-C-A costs 2 + 3 + 3 = 8, leaving exactly 2 battery. The final A-D move costs 2 and is accepted, delivering 10 with zero battery. A fixture or test expectation can be wrong; the declared rules determine the expected result.

For a genuine rejection case, follow D-A-B-C (cost 6, battery 4), then return to B (cost 2, battery 2). Attempt B-D, which costs 3. The player remains at B with 2 battery and carried value 15. The player can still move to A at cost 2, but cannot afford a subsequent move, resulting in an unsuccessful expedition. The rejection doesn't itself end the expedition while legal moves remain.

#### Red Flag Diagnostic 3.1: The Broken Experiment

- **Condition A (Unverified Fixture):** Have you collected results without establishing whether the prototype obeys its declared rules?
- **Condition B (Untracked Variation):** Can an artifact change between attempts without the change being recorded in the test version?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** indicates a risk that the evidence concerns a different rule set than the one you intended to investigate. Preserve the defect record, repair the test and repeat affected cases.

#### Resolution Protocols for Red Flag 3.1

##### Protocol A: The Known Sequence Test

Run an exact input sequence and compare every resulting state with the predicted contract. If the result disagrees, identify whether the fixture, the expected result or the written rule is wrong.

For Floodline, a return with zero battery is legal. A test that rejects the final move simply because the resulting battery is zero contradicts the declared eligibility condition. If the intended game instead requires a positive reserve, that is a different candidate rule and should be recorded as such.

##### Protocol B: The Variant Lock

Create a copy of the fixture before changing it. Keep the original as A and label the candidate B. Write the exact rule difference on the new sheet.

If you're comparing resource costs, preserve the route layout, reward values and delivery condition. If a bug is found in A, correct the corresponding defect in both versions where applicable and record their new revisions. Don't compare a repaired B to a defective A and attribute the difference to the design change.

### Step 3: Spec Sheet Entry

```markdown
### Phase 3: Test Fixture & Functional Contract
- Artifact / version:
- Starting state:
- Legal actions / eligibility:
- Commitment, outcome and termination rules:
- Representative fixture:
- Baseline and candidate differences:
- Controlled conditions:
- Functional cases and expected results:
- Actual fixture checks:
- Defects / repaired version / invalidated results:
```

## Phase 4: Evidence, Evaluation & Interpretation

### Step 1: Concept Guardrail

A model can demonstrate what is possible under its rules. It cannot tell you which possibility a person finds interesting unless you observe people making those decisions under relevant conditions.

Separate structural evidence, implementation evidence and player evidence. Structural evidence might establish that a resource model has multiple non-dominated outcomes. Implementation evidence might establish that a controller can execute an action within a target envelope. Player evidence concerns what people understand, choose or experience. They support different claims.

Use [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses|Research Questions and Design Hypotheses]] to connect the evidence to the decision. Use [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|Metrics and Measurement Limits]] when interpreting observed results.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Run the valid fixture under the conditions you established. For a deterministic rule model, enumerate the possible outcomes where practical.
2. Compare results with the predeclared decision criterion. Record any counterexample that challenges the intended relationship.
3. Identify which findings follow from the model and which require observing players or testing implementation.
4. If the result exposes a specific weakness, propose a bounded candidate change and repeat the same structural check.
5. Preserve the baseline, candidate and evidence. Do not merge results from different rules or silently redefine success.

#### Phase 4 Audit Table (Floodline Route Evaluation)

The following routes are legal returning examples under A. They are not a list of every legal sequence. To check the complete set on paper, branch from D along each affordable connection, subtract the cost and stop a branch on its first return to D or when no affordable move remains. Count each distinct returning sequence once; do not count rejected requests as new route steps or a decision not to depart as a returning route.

| **Route** | **Delivered value** | **Battery left** |
|---|---:|---:|
| D-A-D | 3 | 6 |
| D-B-D | 5 | 4 |
| D-C-D | 7 | 2 |
| D-A-B-D | 8 | 3 |
| D-A-C-D | 10 | 1 |
| D-B-C-D | 12 | 1 |
| D-A-B-C-D | 15 | 0 |

Consider D-C-D compared with D-A-B-D. The latter delivers more value and leaves more battery, so D-C-D is dominated in the stated comparison. The direct Workshop route might still be useful in a different game if time, risk or information differed, but those dimensions are deliberately absent here.

D-A-C-D is also dominated by D-B-C-D: both leave one battery, but the latter delivers 12 instead of 10.

A structural comparison does not require inventing a player's preference for remaining battery. Instead, it exposes a question: if battery has no use after returning, why would the player value a reserve at all? Under a single expedition with fully known costs and no other consequences, delivering 15 is the best reward outcome. The multi-outcome structural criterion alone is insufficient to establish the intended experience.

#### Make the Reserve Meaningful

Suppose the design proposes a visible bonus for returning with at least 3 battery. Candidate B adds 4 delivered-value points for a successful return meeting that condition. A declined departure doesn't qualify. All route costs, site values and other rules stay the same.

| **Route** | **A: Delivered value** | **B: Delivered value plus bonus** |
|---|---:|---:|
| D-A-D | 3 | 7 |
| D-B-D | 5 | 9 |
| D-C-D | 7 | 7 |
| D-A-B-D | 8 | 12 |
| D-A-C-D | 10 | 10 |
| D-B-C-D | 12 | 12 |
| D-A-B-C-D | 15 | 15 |

B still has a maximum combined value of 15. Across all 17 legal returning sequences, the distinct non-dominated (delivered value, battery remaining) pairs in A are (3, 6), (5, 4), (8, 3), (12, 1) and (15, 0). The best delivered value among routes qualifying for the reserve bonus is 8. This comparison excludes declining the expedition, which retains 10 battery but delivers no salvage. The bonus changes the relative ranking of several routes but does not establish that saving battery is preferable to collecting every site. If the goal were to make the reserve route competitive for a player maximizing this combined score, the 8-value route with 3 battery would need a 7-point bonus to tie the 15-value route, or more than 7 to exceed it. Check all routes before claiming that either is uniquely optimal.

A larger bonus may simply reverse the dominant choice. That is why tuning a single payoff is not necessarily sufficient to create the experience. A decision can become interesting through changing circumstances, uncertain costs, future opportunities or different player goals. Each of those additions changes the design question.

#### Red Flag Diagnostic 4.1: The Proof by Prototype

- **Condition A (Possibility Equals Experience):** Does the result establish that a choice is legal or feasible, while the conclusion claims that players find it meaningful or enjoyable?
- **Condition B (Moving the Goalposts):** Was the evidence criterion changed after the results were observed to make the current candidate appear successful?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** marks a possible overclaim. Preserve the original criterion and record what the result actually establishes. A newly discovered weakness can justify a new question without invalidating the earlier observation.

#### Resolution Protocols for Red Flag 4.1

##### Protocol A: The Claim Boundary

Write three separate statements: what you observed, what it supports, and what remains unknown.

For Floodline, the rule model establishes that different legal routes deliver different amounts and leave different reserves. It also establishes that the original single-trip scoring system gives remaining battery no explicit post-return benefit. It does not establish whether players enjoy route planning, whether they understand the costs or whether the vehicle is enjoyable to drive.

The initial structural criterion is met, but the stronger claim about meaningful reserve decisions remains unresolved. This is a useful result precisely because it exposes a limitation of the criterion before implementation.

##### Protocol B: The Counterexample Pass

Try to break your preferred explanation. If you believe battery restrictions create different good decisions, find a situation where the player can calculate a single best answer and repeat it indefinitely. If that conflicts with the experience, investigate a changing opportunity rather than adding arbitrary complexity.

For a puzzle game, a single optimal solution may be intentional. For a repeated salvage activity, a permanently optimal route might undermine the intended planning. The same mathematical property can support one design and challenge another.

Use [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs|Meaningful Decisions and Trade-offs]] to evaluate the decision in context. When you need evidence about actual players, use the Playtest Planning & Iteration Workbook rather than treating a designer's own solution as a playtest sample.

### Step 3: Spec Sheet Entry

```markdown
### Phase 4: Evidence & Evaluation
- Valid fixture / conditions:
- Observed structural or implementation results:
- Player evidence, if collected:
- Comparison against original criteria:
- Counterexamples and competing explanations:
- Candidate revisions / exact changes:
- What the results support:
- What the results challenge:
- What remains unresolved:
- Evidence location and limitations:
```

## Phase 5: Retain, Revise, Abandon or Increase Fidelity

### Step 1: Concept Guardrail

The end of a prototype is a decision, not necessarily a feature. A useful experiment can reveal that a mechanic should be removed, that a different approach deserves investigation or that the next risk requires a more representative artifact.

Don't carry prototype shortcuts into production merely because they've already been implemented. A temporary movement solution may be appropriate for investigating feel and unsuitable for the full game. A scripted enemy may be adequate for a timing test and incapable of supporting general encounters.

Use [[Game Design/Game Design Production and Collaboration/Milestones and Readiness Gates|Milestones and Readiness Gates]] to distinguish approval to investigate from approval to scale.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Team

1. Revisit the original decision and classify the assumption as supported, challenged or unresolved within the tested conditions.
2. Choose whether to retain the candidate for another investigation, revise it, abandon the approach or increase relevant fidelity.
3. Identify the exact behaviors, data and evidence that should carry forward.
4. Identify temporary shortcuts and dependencies that must be replaced or reviewed before production use.
5. Establish the next artifact's question, owner, entry conditions and exit criteria. Leave unperformed tests pending.

#### Phase 5 Audit Table (Floodline Decision & Handoff)

| **Finding or risk** | **Disposition** |
|---|---|
| Multiple legal reward/reserve outcomes | Retain the route model as a useful structural fixture. |
| Remaining battery has no explicit value after return in A | Revise the design assumption; investigate why preserving battery matters. |
| Four-point bonus in B doesn't exceed the maximum A route | Do not approve the bonus as a complete solution. |
| Player comprehension of return costs | Unresolved; requires appropriate player evidence. |
| Vehicle handling, camera and movement feel | Unresolved; requires playable fidelity. |
| Automatic salvage collection | Temporary substitution; not a production commitment. |
| Repeatable district authoring | Unresolved; requires later representative workflow evidence. |

The candidate decision is to retain the paper fixture and revise the resource hypothesis before commissioning a substantial playable district. Investigate a second expedition or another explicit future opportunity where returned battery affects the next decision. Define the new rule, compare it against the original and preserve the earlier results.

The next artifact does not have to be an engine project. If the new question concerns a relationship between two expeditions, extend the paper model first. If the rules become promising and the important remaining uncertainty is whether players can read the routes in space, move to a representative greybox.

#### Red Flag Diagnostic 5.1: The Accidental Production Feature

- **Condition A (Approval Creep):** Has evidence supporting one narrow question been interpreted as approval of the complete feature or its implementation?
- **Condition B (Prototype Debt Transfer):** Are experimental shortcuts becoming dependencies for production content without a review of their supported behavior and maintenance cost?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** indicates that the commitment may exceed the evidence. Narrow the approval, establish explicit conversion work or choose a different implementation path.

#### Resolution Protocols for Red Flag 5.1

##### Protocol A: The Fidelity Transfer Contract

Before increasing fidelity, list what needs to remain comparable. If the playable Floodline fixture preserves the paper economy, retain the route costs, salvage values, initial battery and return requirement. Record any changes required by continuous movement.

If energy is consumed continuously rather than on route traversal, the old exact-cost cases may no longer apply directly. Identify the equivalent representative conditions or register the new behavior as a different candidate. Test the transfer instead of assuming the earlier findings survive.

##### Protocol B: The Disposition Review

Separate the artifact from the design finding. You may discard a prototype project and retain its decision record. You may also retain useful test fixtures while replacing the implementation.

For a studio, agree with engineering on whether temporary code should be reused, rewritten or discarded, and with production on the next investment. For a solo developer, archive the experiment with a short explanation of its question and outcome so you can recover the knowledge without reopening an entire abandoned project.

Use the [[Game Design/Game Design Production and Collaboration/Feature Handoff and Release Readiness|Feature Handoff and Release Readiness]] chapter when the feature progresses toward maintainable production use. A prototype review is not a release approval.

### Step 3: Spec Sheet Entry

```markdown
### Phase 5: Decision & Next Investment
- Assumption status / supported conditions:
- Disposition: Retain / Revise / Abandon / Increase relevant fidelity
- Decision rationale and evidence:
- Rules and findings to preserve:
- Temporary substitutions / conversion or discard plan:
- Remaining uncertainties:
- Next artifact and question:
- Entry / exit criteria:
- Decision owner / implementation collaborators:
- Approval scope / revisit condition:
```

## Master Deliverable: The Prototype Evaluation Brief

### How to Synthesize Your Results

Copy the five phase entries into one brief. Keep the artifact version and evidence linked to the original assumption. A new experiment can build on the brief without overwriting the results that led to it.

```markdown
# [Project] - Prototype Evaluation Brief
> **Decision ID:**
> **Owner:**
> **Status:** Planned / Testing / Evaluated / Next investigation pending

## 1. Assumptions & Decision Scope
- Intended player experience / representative decision:
- Load-bearing assumption:
- Dependent work / consequence of being wrong:
- Decision this experiment informs:
- Other unresolved assumptions:
- Support / challenge / inconclusive criteria:
- Scope of resulting approval:

## 2. Fidelity & Artifact Selection
- Candidate artifacts / relative effort:
- Selected artifact / reason:
- Direct representations:
- Substitutions / limitations:
- Omissions:
- Player information:
- Dependencies / exit condition:
- Next fidelity question:

## 3. Test Fixture & Functional Contract
- Artifact / version:
- Starting state:
- Legal actions / eligibility:
- Commitment / outcome / termination:
- Representative fixture:
- Baseline and candidate differences:
- Controlled conditions:
- Expected functional cases / actual checks:
- Defects / repairs / invalidated results:

## 4. Evidence & Evaluation
- Valid conditions / evidence location:
- Structural / implementation results:
- Player evidence, if collected:
- Comparison against original criteria:
- Counterexamples / alternative explanations:
- Candidate revisions:
- Supported / challenged / unresolved:
- Limitations:

## 5. Decision & Next Investment
- Assumption status:
- Disposition / rationale:
- Rules and evidence to preserve:
- Temporary substitutions / conversion or discard:
- Remaining uncertainties:
- Next artifact / question:
- Entry and exit criteria:
- Decision owner / collaborators:
- Approval scope / revisit condition:
```

## Worked Example: Floodline Prototype Evaluation Brief

| **Field** | **Example record** |
|---|---|
| Decision ID | FL-01 |
| Intent | Plan a salvage route while preserving enough battery to return. |
| Assumption | Competing route costs and salvage values create meaningful decisions about resource reserves. |
| Artifact | Deterministic paper route model A; candidate B adds a reserve bonus. |
| Direct representation | Route legality, battery costs, salvage values and delivery. |
| Substitutions | Automatic collection; travel is arithmetic; all costs visible. |
| Original criterion | At least two non-dominated legal returning outcomes in value and reserve. |
| Evidence | A contains different non-dominated outcomes. A maximum-value route delivers 15 with no reserve. The reserve has no explicit post-return benefit. |
| Candidate result | B changes some route rankings but the maximum combined score remains 15. |
| Interpretation | The structural criterion is met; the intended reserve decision is not established. |
| Decision | Revise the hypothesis and retain the fixture. |
| Next experiment | Model a subsequent opportunity affected by remaining battery. |
| Owner | Feature designer; review implementation feasibility with engineering when needed. |
| Approval scope | Continue rule exploration only; no approval for content scaling or vehicle implementation. |

The calculations support the stated model, not a claim about observed player preferences. The next experiment needs its own criteria.

## Carry the investigation between workbooks

In Marsh Warden, MW-01 concerns whether suggesting a lure placement replaces the player's observation of creature behavior. A paper model could establish possible placements and creature movement rules. It would not reproduce the real-time observation challenge if the creature's behavior were simply announced to the player.

A suitable next artifact may be a small playable crossing with representative creature motion, tool behavior and feedback. Compare a version with behavior information against a version that also recommends a placement, preserving the common rules. Use the Concept Stress-Test to retain the original question and the Feature Design & Specification Workbook to document the shared contract. Use Playtest Planning & Iteration for the actual participant investigation.

If a later build contains a functioning lure whose effect is hard to perceive, the [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook|Design Health Check Workbook]] helps distinguish the implementation, feedback and experience problems. Do not treat the prototype's existence as evidence that the original question was resolved.

## Before you close the prototype

- [ ] The question and resulting decision are recorded.
- [ ] The selected artifact represents the behaviors that matter.
- [ ] Substitutions and omitted behavior are explicit.
- [ ] Functional prerequisites were checked before interpreting evidence.
- [ ] The result is compared against the original criteria.
- [ ] Structural evidence, implementation evidence and player evidence are distinguished.
- [ ] The next investment follows from a remaining question.
- [ ] Temporary shortcuts and approval boundaries are visible.

An abandoned mechanic can be a successful experiment. The point is to learn enough to make a better decision before committing more resources.

Return to the [[Game Design/Workbooks & Tools/Workbook Directory|Workbook Directory]] when the next problem calls for a different investigation.
