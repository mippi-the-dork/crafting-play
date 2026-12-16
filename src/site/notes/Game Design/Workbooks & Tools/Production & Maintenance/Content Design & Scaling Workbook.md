---
{"dg-publish":true,"permalink":"/game-design/workbooks-and-tools/production-and-maintenance/content-design-and-scaling-workbook/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This workbook guides the design and sustainable expansion of a content family. Its case study, costs and acceptance criteria are fictional teaching examples, not measured studio throughput or player findings.

## How to Use This Workbook

### 1. Purpose & Mindset: Scaling the Experience

Your team has finally made a combat encounter that everyone enjoys playing. The movement works, the enemies communicate their attacks and the arena gives the player room to make interesting decisions. Now you need thirty more encounters.

The first few are easy. You move the cover, change the enemy count and use another environment kit. By encounter twelve, the players are using exactly the same approach in every room. By encounter twenty, engineering is maintaining a collection of special-case behaviors that only exist for particular encounters.

You've increased the amount of content without necessarily increasing the value of the experience. Worse, the work required to maintain it has increased.

The mindset of this workbook is **scaling the experience, not just the content count**:

- **Identify the Playable Difference:** Establish what the next piece of content asks the player to understand, decide or execute.
- **Preserve the Shared Foundation:** Reuse rules that players can learn and designers can author against. Introduce exceptions when their value justifies their cost.
- **Budget for Accepted Content:** Account for authoring, integration, review, repair and future maintenance, not simply asset count.

Use this workbook once you have a promising mechanic or content pattern and need to determine how it can support a larger portion of the game. You can also use it to review an existing content collection before expanding or reducing scope.

[[Game Design/Game Design Production and Collaboration/Content Variation and Authoring Budgets|Content Variation and Authoring Budgets]] introduces the relationship between gameplay variation and production effort. [[Game Design/Level and Encounter Design/Encounter and Activity Variety|Encounter and Activity Variety]] focuses on how successive situations change the player's decisions. This workbook turns those principles into an authoring framework for your project.

The [[Game Design/Workbooks & Tools/Pre-Production/Prototype Planning & Evaluation Workbook|Prototype Planning & Evaluation Workbook]] helps establish whether a mechanic warrants further investment. The [[Game Design/Workbooks & Tools/Pre-Production/Systems & Dependencies Workbook|Systems & Dependencies Workbook]] investigates shared rules and systemic interactions. Neither replaces the need to decide what content should exist and how the team can support it.

### 2. Prerequisites: What to Bring to This Session

- **An Established Activity:** A mechanic, loop or authored pattern with enough definition to create a representative situation. Identify evidence that it works and what is still provisional.
- **The Content Promise:** What the player should encounter, learn, practice or reconsider across this portion of the game.
- **A Shared Contract:** Supported player capabilities, required rules, relevant metrics and content restrictions.
- **Representative Content:** One existing example and, if possible, a contrasting example. Bring the actual files or build rather than relying on memory.
- **Available Capacity:** A working estimate of authoring, integration, review and repair effort. Ask the relevant owners for estimates instead of inventing costs for their work.
- **Known Dependencies:** Assets, tools, engineering support, navigation, dialogue, progression, localization or other requirements that affect the family.

Start with one family. If you're creating a puzzle game alone, that might mean a dozen puzzles using a shared rule. If you're developing a large RPG, choose one quest family rather than trying to plan every quest in the game at once.

### 3. The 3-Step Micro-Framework

1. **Concept Guardrail:** Read & Understand. Identify the kind of content expansion failure the phase investigates.
2. **Stress-Test Audit:** Analyze & Evaluate. Complete the audit, run the Red Flag Diagnostics and select the appropriate resolution.
3. **Spec Sheet Entry:** Extract & Document. Copy the resulting decisions into your Content Design Framework.

The five phases establish the content promise, family structure, coverage and progression, production capacity and acceptance plan. Return to an earlier phase when a proposed variation exposes a missing rule or when a capacity change requires a different content mix.

### 4. Protocol: The 3 Content Scaling Action Paths

| **Action Path** | **Operational meaning** |
|---|---|
| **A. Recompose** | Use existing rules and reusable elements to create a different situation, decision or experience. |
| **B. Extend the Foundation** | Add a shared capability or authoring primitive when existing elements cannot support an important content promise. |
| **C. Reduce or Restrict** | Remove redundant content, exclude unsupported combinations or narrow the promise to what the project can deliver. |

A Red Flag Warning is not an instruction to cut everything that repeats. Repetition can support a particular experience. Investigate whether it is doing the intended job and whether the associated production work is justified.

### 5. Recommended Execution Flow

Define the activity and the variations it needs to support. Establish its reusable foundation, legal combinations and intended sequence. Create a coverage matrix before committing to volume. Estimate the effort required to accept the selected content, then review a second authored piece using the intended workflow.

Our persistent example is **Project Waystation**, a fictional expedition game. Players carry a limited supply of charge units while traveling through outposts. They choose between a shorter powered route and a longer ordinary route, sometimes while responding to a deadline or protecting an optional reward. The designer wants to create a family of outpost encounters without adding a unique mechanic to each location.

The paper exercise is a deliberately small model of the route decisions. It doesn't reproduce real-time controls, spatial discovery, presentation quality or the actual experience of an expedition game.

## Quick worksheet: define a reusable content family

```markdown
### Content family card
- Project / family ID:
- Intended player experience:
- Established activity and shared rules:
- Intended variation in player demands:
- Reusable elements:
- Supported / excluded combinations:
- Representative teaching and mastery cases:
- Estimated authoring and review work:
- Acceptance requirements:
- Open dependencies / owner / next review:
```

**Using this worksheet:** Use the card for one content family. Transfer the five phase outputs into the corresponding master sections. Keep the individual content IDs and review records in the content inventory, linking it from the framework. Separate supported configurations from selected candidates and actual accepted pieces; estimates are not measurements. For fields that don't apply, write Not applicable and a short reason. Use Unknown for missing information, Pending for work not yet performed and a link for information already recorded elsewhere. On a small project, keep the card as the working record and expand only when the decision needs it.

**Worked example: Waystation, WS-01.** The player reaches an outpost containing a powered shortcut and an ordinary path. Powering the shortcut spends charge that could be used at a later outpost.

| Field | Candidate entry |
|---|---|
| Activity | Choose a route, reach the far side and preserve useful supplies. |
| Shared rule | Charge is committed once on an accepted powered-route action. |
| Variation | Change route costs, deadlines and optional rewards while retaining the rule. |
| Required cases | Learn the route cost, reconsider under pressure, apply the rule independently. |
| Excluded case | A required powered route when the player has no supported way to obtain its charge. |
| Open dependency | Actual movement distances and time values need a representative playable fixture. |

If you can't describe what differs between the content pieces without listing their asset names, begin by clarifying the intended variation. A different visual identity may be the purpose, but say so explicitly.

## Phase 1: The Content Promise & Meaningful Variation

### Step 1: Concept Guardrail

A content piece is a particular arrangement of playable rules, conditions and presentation. A content family is a group of related pieces that share an identifiable foundation. A family might contain encounters, quests, puzzles, weapons, levels or activities. The useful definition depends on the project's authoring method and the experience you're trying to deliver.

Do not confuse the quantity of content with the variety of its demands. Three encounters can ask players to make three different decisions using the same weapon. Three different weapons can also ask players to repeat the same decision.

Use [[Game Design/Procedural Content Design/Meaningful Variation and Repetition|Meaningful Variation and Repetition]] to establish which differences matter. Use [[Game Design/Core Mechanics and Systems Design/Player Learning and Mental Models|Player Learning and Mental Models]] when the family is intended to teach or develop mastery.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Identify the established player activity. Describe its action, relevant information, choice and consequence.
2. List the purposes that content in this family needs to serve. Include teaching, practice, mastery, pacing, expression and presentation where applicable.
3. Identify the conditions that can change those purposes without changing the foundational rules.
4. Compare at least three proposed pieces. Record whether the useful player approaches differ, and why repetition may still be valuable.
5. Identify any content promise the existing foundation cannot support. Treat a new mechanic as a proposal, not an automatic requirement.

#### Phase 1 Audit Table (Waystation Content Promise)

| **Content purpose** | **Changed demand** |
|---|---|
| Introduce | Read the powered route's cost and compare it with ordinary travel. |
| Practice | Repeat the rule in a different location without introducing a new constraint. |
| Prioritize | Meet a deadline that may make spending charge necessary. |
| Evaluate an optional reward | Consider whether a detour's reward is worth its additional time and whether the chosen route's charge cost is justified. |
| Transfer | Apply the established rule in an unfamiliar combination of conditions. |
| Provide a change of atmosphere | Change presentation without requiring a different solution. |

The introduction and practice pieces might allow exactly the same successful approach. That isn't automatically redundant if the practice helps players learn the rule or improves pacing. Conversely, adding a deadline is not automatically meaningful if both routes satisfy it and have identical consequences.

#### Red Flag Diagnostic 1.1: The Reskinned Decision

- **Condition A (Volume Without Purpose):** Are additional pieces justified primarily by their quantity, with no identified experience they need to support?
- **Condition B (Rule Churn):** Does every new piece require its own rule or exception because the shared foundation cannot create the intended differences?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** identifies a possible mismatch between content volume, player value and maintenance work. Establish the intended variation before cutting or expanding the family. Cosmetic, narrative and familiar repetition can be intentional.

#### Resolution Protocols for Red Flag 1.1

##### Protocol A: The Decision Comparison

Choose two pieces that look different. Strip their descriptions down to available actions, starting conditions and consequences. Ask whether a player who understands the first has a reason to reconsider their approach in the second.

In Waystation, changing the color of the powered gate doesn't change its charge cost. That can serve visual identity. Changing the available reserve from three units to one changes the possible actions. A deadline might change the desirability of a route. Record each difference against its actual purpose.

Do not infer a player's preferred approach simply from a list of legal choices. Use the model to identify opportunities, then investigate them in representative play.

##### Protocol B: The Foundation Extension Test

If the existing route rule cannot support an important encounter, sketch a shared extension and a bespoke alternative. Compare what each would require across the family.

Suppose you want players to share charge between two expedition members. That introduces ownership, transfer, eligibility and feedback questions. It might deserve a new shared mechanic. If it exists solely to solve one location, a simpler authored situation may support the intended experience with less risk.

Use [[Game Design/Workbooks & Tools/Production & Maintenance/Feature Design & Specification Workbook|Feature Design & Specification Workbook]] if a new shared rule needs a contract. Don't hide a feature inside a content task.

### Step 3: Spec Sheet Entry

```markdown
### Phase 1: Content Promise & Variation
- Project / family ID:
- Established player activity:
- Intended experience across the family:
- Content purposes (teaching, practice, mastery, pacing, etc.):
- Variation dimensions and intended player demands:
- Repetition and presentation rationale:
- Representative pieces and contrasting approaches:
- Missing capabilities / proposed extensions:
- Supporting evidence / assumptions:
```

## Phase 2: Reusable Foundations & Legal Combinations

### Step 1: Concept Guardrail

A content family needs an authoring contract. The contract explains what an author can vary, what must remain true and which combinations the current rules support.

A library of interchangeable parts can reduce repeated work. It can also multiply integration obligations. If every enemy can appear in every room, the team needs a credible way to establish that those combinations work. The number of assets doesn't describe the full validation workload.

Use [[Game Design/Procedural Content Design/Rules Constraints and Content Grammars|Rules, Constraints and Content Grammars]] for composing legal combinations. A hand-authored family can use constraints without requiring a procedural generator.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Team

1. Define the shared primitives and their authoritative contracts. Identify what an author can configure without engineering changes.
2. List the variation dimensions and their available values. Separate the theoretical combination count from the supported content set.
3. Establish hard constraints, such as ability availability and valid completion, and distinguish them from preferences, such as avoiding immediate repetition.
4. Create a small paper or data fixture to enumerate combinations and check the relevant rule boundaries.
5. Record unsupported combinations and how the authoring workflow prevents or flags them.

#### Phase 2 Audit Table (Waystation Paper Fixture)

Use three layout cards, two starting charge values and two objective cards. No printable components are required. Write each card's name and values on paper.

| **Layout** | **Powered route (time, charge)** | **Ordinary route (time, charge)** |
|---|---|---|
| Yard (Y) | 3, 1 | 6, 0 |
| Bridge (B) | 2, 2 | 7, 0 |
| Depot (D) | 4, 1 | 5, 0 |

The starting charge values are 1 and 2. The objective cards are:

- **Explore (E):** Reach the exit within 8 time units.
- **Urgent (U):** Reach the exit within 4 time units.

Every encounter begins with the stated charge, time 0 and no optional reward. The player chooses either route. A route without a detour is eligible if the player has enough charge and can reach the exit by the objective's inclusive deadline. Choosing a route for preview does not commit it. Only submitting an eligible combined plan commits its effects.

When preparing the plan, the player may include an optional detour before reaching the exit. It costs 2 additional time and no charge, and grants 1 reward point. The detour is available on either route if the resulting total time fits the deadline. The player chooses route and detour together in this paper model. No partial route or detour is resolved if the combined plan is ineligible. An accepted plan spends the route's charge once, advances time by the combined cost and grants the optional reward once if included.

The encounter ends on arrival; later requests change no state. Record time, remaining charge and reward. Remaining charge is intended to carry into later opportunities in the game, but this fixture tests independent encounters from explicit starting values. It does not establish campaign-wide resource balance.

There are 3 layouts × 2 starting charge values × 2 objective cards = 12 theoretical configurations.

#### Supported Content Matrix

| **Layout** | **E, charge 1** | **E, charge 2** | **U, charge 1** | **U, charge 2** |
|---|---|---|---|---|
| Yard | Supported | Supported | Supported | Supported |
| Bridge | Supported | Supported | Excluded | Supported |
| Depot | Supported | Supported | Supported | Supported |

Bridge with Urgent and one starting charge has no legal route. The powered route requires two charge, and the ordinary route takes seven time units. That leaves 11 supported configurations in the current model.

Supported means a configuration satisfies the hard completion constraint of this fixture. It does not mean it has been authored, visually reviewed, playtested or approved for the campaign.

#### Red Flag Diagnostic 2.1: The Combinatorial Promise

- **Condition A (Unchecked Combination):** Does the content plan assume every combination of individually valid parts is itself valid?
- **Condition B (Hidden Authoring Requirement):** Can an author produce a configuration that requires a capability the player or shared systems do not possess?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** marks a possible unsupported content promise. Establish the constraints and check the actual combinations. Decide which failures require a shared change, an authoring restriction or a different content design.

#### Resolution Protocols for Red Flag 2.1

##### Protocol A: The Legality Pass

Enumerate the configurations or inspect representative boundary cases when exhaustive enumeration is impractical. For each rejected combination, record the exact constraint it violates.

For Bridge/Urgent/charge 1, the missing charge and insufficient ordinary travel time are independent facts that jointly eliminate all routes. Increasing the ordinary deadline or reducing the powered route's cost would restore a solution, but both are changes to the content contract. Do not silently alter values simply to make the validator pass.

Instead, exclude this combination for the current family. An authoring tool could prevent it, warn about it or validate the finished encounter, depending on the team's workflow. Engineering owns the appropriate implementation; design owns the supported condition.

##### Protocol B: The Reusable Primitive Review

Identify what an author actually needs to create the next encounter. For Waystation, the primitives are route time, charge cost, objective deadline and optional detour. The author should not need a different payment rule for each layout.

Create a second piece with the same primitives and no new code. If it requires engineering to manually fix every gate, investigate the authoring foundation before scaling. Use [[Game Design/Game Design Production and Collaboration/Prototypes and Vertical Slices|Prototypes and Vertical Slices]] to distinguish a convincing demonstration from a repeatable workflow.

### Step 3: Spec Sheet Entry

```markdown
### Phase 2: Foundation & Content Constraints
- Shared mechanics / authoritative contracts:
- Reusable primitives and configurable values:
- Variation dimensions / theoretical combinations:
- Hard constraints / supported combinations:
- Preferences and permitted fallbacks:
- Excluded combinations / reasons:
- Validation or authoring restrictions:
- Representative fixture / expected outcomes:
- Tool and implementation dependencies:
```

## Phase 3: Coverage, Progression & Repetition

### Step 1: Concept Guardrail

A coverage matrix tells you which conditions the content plan represents. A progression plan tells you when the player encounters those conditions and what knowledge or abilities they need at that point. Neither is simply a list of difficulty numbers.

An encounter that requires two charge may be trivial for a player carrying five and impossible for someone carrying one. A short deadline may increase pressure without increasing the number of mechanical rules. Establish the starting conditions before describing the intended difficulty.

Use [[Game Design/Level and Encounter Design/Encounter and Activity Variety|Encounter and Activity Variety]] to plan successive demands. When introducing unfamiliar rules, refer to [[Game Design/Puzzle Design/Teaching Puzzle Mechanics|Teaching Puzzle Mechanics]] for examples of controlled teaching and transfer.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. List the meaningful decisions and capability boundaries the family must represent.
2. Select representative content that covers those demands, including relevant interactions between conditions.
3. Establish what the player should already know before each piece appears. Identify teaching, practice, independent application and recovery opportunities.
4. Compare legal approaches within each selected piece. A new layout doesn't automatically produce a new decision.
5. Record coverage gaps, intentionally repeated purposes and unsupported states separately.

#### Phase 3 Audit Table (Waystation Representative Set)

| **ID / configuration** | **Intended purpose** |
|---|---|
| W1: Y-E-1 | Introduce route cost and optional reward. |
| W2: B-E-1 | Practice recognizing a route that is unavailable. |
| W3: B-E-2 | Reconsider the bridge when sufficient charge is available. |
| W4: Y-U-1 | Apply the route rule under a tight deadline. |
| W5: B-U-2 | Transfer urgency to the two-charge boundary. |
| W6: D-E-1 | Contrast optional reward and charge preservation. |

This six-piece set is a candidate authored collection, not evidence that all six are accepted. It represents all layouts, both objectives and both starting charge levels. It does not represent every supported combination.

#### Reproduce the Route Decisions

For each configuration, list the four possible plans: powered route, powered route with detour, ordinary route, ordinary route with detour. Reject plans that exceed the deadline or starting charge.

| **Case** | **Legal plans** | **What changes** |
|---|---:|---|
| W1 | 4 | Both routes and both detours fit. |
| W2 | 1 | Only the ordinary route without detour is eligible. |
| W3 | 3 | Powered route and detour are available; ordinary detour misses deadline. |
| W4 | 1 | Powered route required; detour misses deadline. |
| W5 | 2 | Powered route required; detour fits exactly at time 4. |
| W6 | 4 | Both routes and both detours fit. |

W1 and W6 share the same number of legal plans, but their travel-time differences aren't identical. Yard saves three time units for one charge; Depot saves one time unit for one charge. Whether this changes the preferred decision depends on the value of time and retained charge in the wider game.

W2 and W4 each have one legal plan for different reasons. They can be useful teaching or pressure cases, but they are not examples of choosing between several valid approaches within that starting state.

The following example shows the boundary between configuration coverage and decision coverage. W5 has two legal plans, and both use the powered route. The decision is whether to take the optional detour, not which route to use. If time has no value beyond meeting the deadline, the detour is strictly better under the model because it grants a reward at no additional charge while still meeting the deadline. Don't claim that it produces an interesting trade-off until you've established what the extra time means.

#### Suggested Learning Sequence

```mermaid
flowchart TD
    A[Introduce route costs] --> B[Practice charge eligibility]
    B --> C[Compare changed resources]
    C --> D[Introduce urgency]
    D --> E[Combine urgency and cost]
    E --> F[Contrast reward opportunities]
```

This is a suggested instructional order, not a validated campaign progression. W5's starting charge of two does not automatically follow W4, which spends its single charge. A real sequence requires an explicit supply or recovery rule between encounters. Keep that dependency visible rather than silently resetting resources in the production plan.

#### Red Flag Diagnostic 3.1: The Coverage Illusion

- **Condition A (Count as Coverage):** Is the family considered complete because every layout or asset appears, even though important rule interactions remain unrepresented?
- **Condition B (Unjustified Progression):** Does a later piece require knowledge, resources or abilities that the preceding experience may not have supplied?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** suggests that the content sequence or coverage plan may be incomplete. Establish the player conditions and the actual demands. A representative set is useful, but it must not be described as exhaustive.

#### Resolution Protocols for Red Flag 3.1

##### Protocol A: The Coverage Gap Audit

The six-piece set contains W1 through W6. Five supported configurations remain outside this authored set: Y-E-2, Y-U-2, D-E-2, D-U-1 and D-U-2. B-U-1 is excluded rather than supported.

Write the omitted supported configurations separately from the excluded configuration. Inspect their risk. For instance, both Depot/Urgent cases require the powered route to arrive exactly at time 4. They expose an exact-deadline case not represented by the selected Depot example. W5 already covers an exact-deadline detour, but it doesn't cover the same route eligibility boundary.

Decide whether the Depot deadline case needs a dedicated authored piece, a smaller functional fixture or both. A functional check can establish the exact cost rule without promising a complete new encounter. It cannot establish that the finished Depot encounter is readable or enjoyable.

##### Protocol B: The Progression Transfer Test

Take an earlier rule and apply it to a contrasting situation without adding instructions that solve the problem for the player. If players learned to compare route costs in Yard, observe whether they can do so in Bridge when the powered route costs two charge.

In a continuous campaign, identify how the player reaches that starting condition. If charge carries over, test plausible arrival states or establish a replenishment policy. If encounters reset resources as independent challenges, state that rule. Do not treat these designs as interchangeable.

Use [[Game Design/Workbooks & Tools/Production & Maintenance/Playtest Planning & Iteration Workbook|Playtest Planning & Iteration Workbook]] to investigate actual learning and transfer rather than treating the planned teaching sequence as evidence of success.

### Step 3: Spec Sheet Entry

```markdown
### Phase 3: Coverage & Progression
- Required player demands / capability boundaries:
- Representative content IDs / purposes:
- Coverage matrix / supported omissions:
- Excluded configurations:
- Legal approaches and conditional preferences:
- Teaching / practice / transfer sequence:
- Arrival states / progression dependencies:
- Intentional repetition and pacing:
- Coverage gaps / next investigation:
```

## Phase 4: Authoring Capacity & Sustainable Scale

### Step 1: Concept Guardrail

A production estimate needs to describe content that can actually be accepted. A designer might place twenty encounter configurations in a day, but those configurations may still need navigation fixes, collision review, feedback, balancing and regression testing.

Separate reusable foundation work from per-piece work. Then account for expected repair and maintenance. Ask the disciplines responsible for each cost to establish their estimates. A designer should understand the consequence of a content decision without pretending to own the staffing plan.

Use [[Game Design/Game Design Production and Collaboration/Content Variation and Authoring Budgets|Content Variation and Authoring Budgets]] and [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility|Feature Scoping and Feasibility]] to compare scope against available capacity.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Team

1. Establish the work required to create the shared foundation, including tools and integration.
2. Measure or estimate the work required to author, integrate and review one representative piece. Identify any special assistance the first piece received.
3. Create a contrasting second piece using the intended workflow. Record actual effort when available rather than treating the first estimate as measured throughput.
4. Model repair, rejection and maintenance costs separately. State which assumptions are known and which are provisional.
5. Compare the candidate content set with available capacity and its required coverage. Choose what to preserve before reducing scope.

#### Phase 4 Audit Table (Illustrative Waystation Budget)

All costs below are fictional person-hours. They are not a studio estimate, and the total is not an elapsed schedule.

| **Work** | **Assumed cost** |
|---|---:|
| Shared foundation and authoring setup | 18 hours |
| Author and integrate one piece | 4 hours |
| Initial review of one piece | 2 hours |
| Additional repair and re-review | 3 hours for every second attempted piece |
| Reserved later family maintenance | 6 hours |

Assume every attempted piece eventually meets the modeled acceptance criteria, including the additional work on every second attempt. Repairs always succeed within their allotted cost. No additional staffing constraint or unrelated work is modeled.

For n accepted pieces, the cost is:

$$
C(n)=18+6+6n+3\left\lfloor\frac{n}{2}\right\rfloor
$$

The floor function counts complete pairs. It expresses the assumed repair pattern, not a probability that a real piece will fail.

| **Accepted pieces** | **Total modeled effort** |
|---|---:|
| 4 | 54 hours |
| 5 | 60 hours |
| 6 | 69 hours |
| 7 | 75 hours |
| 8 | 84 hours |
| 9 | 90 hours |
| 11 | 105 hours |

With a 72-hour capacity, the model supports six pieces, with three hours unallocated. It does not support seven. The six-piece representative set from Phase 3 fits under these assumptions, but the remaining five supported configurations would require more work if they were all authored.

If the available capacity drops to 54 hours, only four accepted pieces fit. This is a scope decision, not evidence that the team should skip review.

#### Compare Two Authoring Approaches

Suppose a proposed tool costs 12 additional foundation hours and reduces authoring and integration from 4 to 2 hours per piece. Initial review, repair and maintenance assumptions remain unchanged.

The alternative cost is:

$$
T(n)=30+6+4n+3\left\lfloor\frac{n}{2}\right\rfloor
$$

The difference between the two models is 12 minus 2n. They are equal at six pieces, and the tool model is cheaper after six. At eight pieces, the original model costs 84 hours and the alternative costs 80.

Under 72 hours, the alternative supports six pieces as well: seven cost 73 hours. The tool doesn't increase the accepted piece count at that particular budget, even though its marginal cost is lower.

A tool can be useful for future families or reducing error rates, but this model doesn't include those benefits. Nor does it include tool maintenance, training or uncertainty in the proposed saving. Review those separately. Use [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Fundamentals|Design Tooling Fundamentals]] when evaluating the investment.

#### Red Flag Diagnostic 4.1: The Invisible Review Cost

- **Condition A (Authored Equals Accepted):** Does the estimate count pieces that have been placed or generated as if they have already met the relevant acceptance criteria?
- **Condition B (Unmeasured Reuse):** Is a proposed tool or reusable foundation assumed to reduce production effort without a representative second-piece trial?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** identifies a capacity assumption that needs investigation. Preserve the review obligation and validate the workflow before committing to a volume the team may not be able to support.

#### Resolution Protocols for Red Flag 4.1

##### Protocol A: The Second-Piece Cost Record

Track the work required to create a contrasting piece, including dependencies that the initial demonstration handled manually. Record authoring, integration, initial review, repairs and repeated review separately.

For Waystation, if the first gate was hand-wired by engineering, a second gate using the intended reusable configuration should establish whether that work remains necessary. A successful second piece supports a claim about that workflow and those conditions. It does not prove every future piece will have the same cost.

Keep actual measurements separate from estimates. If you have no measured data, use ranges or scenarios and identify the next action that reduces uncertainty.

##### Protocol B: The Coverage-Preserving Cut

Reduce the illustrative budget from 72 to 54 hours. Select four of the six proposed pieces and identify what the smaller set no longer represents.

One candidate retains W1, W3, W5 and W6. This preserves all three layouts, both objectives, both charge starting values and an exact-deadline detour. It removes W2's isolated lesson about an unavailable powered route and W4's urgency case with a one-charge shortcut.

That is a real loss of instructional coverage even though every variation dimension still appears somewhere. Add a smaller eligibility test fixture and assess whether W1 or W3 can support the missing teaching purpose without overloading the encounter. A test fixture is not a replacement for player-facing teaching content unless the design no longer needs that content.

If W2 and W4 are essential to the player promise, the four-piece plan is insufficient. Negotiate capacity, revise the family or change the promised scope. Do not simply mark the removed cases covered.

### Step 3: Spec Sheet Entry

```markdown
### Phase 4: Authoring Capacity & Scale
- Available capacity / owners / estimate basis:
- Shared foundation costs:
- Per-piece authoring and integration costs:
- Review / repair / re-review assumptions:
- Maintenance and future regression obligations:
- Second-piece actual effort / pending measurements:
- Candidate workflow comparison:
- Supported accepted-piece count under stated assumptions:
- Proposed scope reduction / coverage consequences:
- Unresolved staffing and delivery dependencies:
```

## Phase 5: Representative Acceptance & Expansion Review

### Step 1: Concept Guardrail

A content family can be valid at the rule level and still fail in the playable game. A route's time cost may be correct on paper but difficult to read or execute. An encounter might use only supported ingredients yet create a camera problem that none of the individual features exhibited.

Distinguish the shared rule checks, the assembled content checks and the experiential review. They answer different questions and may have different owners.

Use [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks|Design Test Fixtures and Regression Checks]] to preserve repeatable cases. Use [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA|Acceptance Criteria and Working with QA]] to establish the evidence needed for content acceptance.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Team

1. Identify the required contract and functional conditions for every supported piece.
2. Define representative combinations that exercise important integration and presentation risks. Record what remains outside the reviewed set.
3. Establish experiential questions that cannot be answered by rule enumeration.
4. Review a second piece created using the intended authoring workflow. Identify any manual exceptions or new dependencies.
5. Record the family approval scope, accepted pieces, outstanding coverage and change triggers that require revalidation.

#### Phase 5 Audit Table (Waystation Acceptance Plan)

| **Check** | **Expected evidence** |
|---|---|
| Charge eligibility | Invalid powered-route request leaves charge, time and reward unchanged. |
| Exact deadline | A plan arriving at its deadline is legal. A plan exceeding it is rejected. |
| Payment | An accepted powered route spends the specified charge once. |
| Optional detour | Reward granted once only for an accepted plan including the detour. |
| Completion | Every supported configuration has at least one legal plan. |
| Exclusion | Bridge/Urgent/charge 1 cannot enter the supported authored set. |
| Integration | Actual movement, geometry, interaction and UI preserve the agreed contract. |
| Experience | Player understands route costs and can apply the rule in a contrasting encounter. |
| Workflow | A second piece can be created and reviewed within the supported authoring contract. |

The first six rows can be checked in the paper model. The remaining rows need appropriate playable and workflow evidence. Keep their status pending until they have actually been investigated.

#### Family Change Example

Suppose a later design proposal reduces every Urgent deadline from 4 time units to 3.

The Yard powered route still fits, but its detour does not. The Bridge powered route still fits for a player with two charge, but its detour no longer fits. Depot's powered route takes four time units, and its ordinary route takes five. Both Depot/Urgent configurations become unsupported.

The theoretical combination count remains twelve. Supported configurations decrease from eleven to nine. W5 changes from two legal plans to one, and its exact-deadline detour is no longer covered. The proposed change affects both content legality and the intended player demand.

Use the [[Game Design/Workbooks & Tools/Pre-Production/Systems & Dependencies Workbook|Systems & Dependencies Workbook]] to trace affected shared relationships. Revise the coverage plan and relevant authored content before accepting the new deadline.

#### Red Flag Diagnostic 5.1: The Unrepeatable Slice

- **Condition A (Special-Case Demonstration):** Does the representative content depend on manual support that isn't available to the intended content authoring workflow?
- **Condition B (Unbounded Acceptance):** Is the entire family described as accepted because a few examples passed, without documenting the scope of the evidence?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** indicates that the review may not support the proposed expansion. Record the limits of acceptance and resolve the workflow or coverage risk before committing additional content.

#### Resolution Protocols for Red Flag 5.1

##### Protocol A: The Three-Layer Acceptance Review

First verify the rule model. Then inspect the assembled piece in the actual build. Finally, investigate the intended player experience with appropriate observations.

In Waystation, a paper result can establish that the powered Yard route meets the Urgent deadline. A playable test must establish that the route can actually be traversed under the declared conditions. An experience review must establish whether players understand the cost and can respond to the deadline. The evidence from one layer cannot replace the others.

If the playable movement time varies, establish the supported timing contract rather than insisting that the paper value automatically describes every player. A real-time encounter might need a different tolerance or a different objective.

##### Protocol B: The Expansion Gate

Agree on which content is approved, which remains a candidate and which is excluded. Attach the relevant rule version and actual review record. Establish when a shared change invalidates prior evidence.

For a solo project, a small table of content IDs, rule version, known defects and next review is often enough. For a studio, integrate with the existing content pipeline and QA process. Design defines the intended experience and supported content behavior; production coordinates the commitment, and the relevant implementation and QA owners establish their review methods.

Use [[Game Design/Game Design Production and Collaboration/Milestones and Readiness Gates|Milestones and Readiness Gates]] when deciding whether the evidence supports the next production investment. The aim is sustainable expansion, not a new mandatory approval process for every asset.

### Step 3: Spec Sheet Entry

```markdown
### Phase 5: Acceptance & Expansion
- Family / rule version:
- Functional contract and required cases:
- Representative integration and presentation checks:
- Intended experience checks:
- Second-piece workflow evidence:
- Accepted / candidate / excluded content IDs:
- Remaining coverage and defects:
- Change triggers and regression obligations:
- Decision owner / affected owners:
- Approval scope / next review:
```

## Master Deliverable: The Content Design Framework

### How to Synthesize Your Results

Copy the phase entries into a single working framework. Link the actual content records and authoritative rules. A content author should be able to find the supported combinations, the purpose of the piece they're creating and the conditions it must meet without reading every historical decision.

```markdown
# [Project] - [Family] Content Design Framework
> **Family ID:**
> **Owner:**
> **Rule / build revision:**
> **Status:** Candidate / Authoring / Accepted within scope / Under revision

## 1. Content Promise & Variation
- Established activity:
- Intended player experience:
- Content purposes:
- Variation dimensions / intended demands:
- Repetition and presentation rationale:
- Representative contrasting pieces:
- Missing capabilities / proposals:
- Evidence and assumptions:

## 2. Foundation & Content Constraints
- Shared mechanics / authoritative contracts:
- Reusable primitives / configurable values:
- Theoretical and supported combinations:
- Hard constraints / preferences:
- Excluded combinations / reasons:
- Authoring restrictions / validation:
- Representative fixture:
- Tool and implementation dependencies:

## 3. Coverage & Progression
- Required demands / capability boundaries:
- Representative content IDs and purposes:
- Coverage matrix / omitted supported combinations:
- Legal approaches / conditional preferences:
- Teaching / practice / transfer sequence:
- Arrival states and dependencies:
- Intentional repetition:
- Gaps / next investigation:

## 4. Authoring Capacity & Scale
- Capacity / estimate owners / basis:
- Foundation and per-piece costs:
- Review, repair and maintenance assumptions:
- Actual second-piece effort:
- Workflow alternatives:
- Modeled accepted-piece count:
- Scope decisions / coverage consequences:
- Unresolved delivery dependencies:

## 5. Acceptance & Expansion
- Rule revision / functional cases:
- Integration and presentation checks:
- Experience checks:
- Workflow evidence:
- Accepted / candidate / excluded content IDs:
- Remaining defects and coverage:
- Change triggers / regression obligations:
- Decision and affected owners:
- Approval scope / next review:

## Decision Record
| ID | Question or decision | Status / evidence | Owner / next action |
|---|---|---|---|
| | | | |
```

## Worked Example: Waystation Content Design Framework

| **Field** | **Current record** |
|---|---|
| Family | WS-01, powered-route outposts |
| Promise | Apply familiar route and resource rules under contrasting conditions. |
| Foundation | Three layouts, two arrival-charge values, two objectives, optional detour. |
| Constraints | At least one legal route; inclusive deadline and charge eligibility. |
| Theoretical / supported | 12 / 11 under the original paper rules. |
| Excluded | Bridge/Urgent/charge 1. |
| Candidate authored set | W1–W6; six selected pieces, five supported omissions. |
| Progression risk | Continuous charge carryover has not been specified. |
| Capacity | Fictional 72 hours; six accepted pieces cost 69 under assumed repair policy. |
| Reduced scope | Four pieces fit at 54 hours; omitted teaching and urgency cases require review. |
| Workflow evidence | Pending actual second-piece authoring and review. |
| Acceptance | Paper constraints can be checked; playable, experience and workflow checks pending. |
| Open decision WS-02 | What makes time and remaining charge meaningful after the encounter? |
| Owner / next action | Content designer reviews progression and player demands with systems and production owners. |
| Approval scope | Paper family exploration only; no claim of accepted production encounters. |

Notice that the candidate framework does not establish that six encounters are sufficient for a game. It establishes a manageable scope for investigating a particular content family and identifies the obligations associated with expanding it.

## Carry the content family between workbooks

In Marsh Warden, the persistent MW-01 investigation concerns whether suggesting lure placement replaces the player's observation of creature behavior. A useful content family could preserve the creature response and lure rules while varying sightlines, crossing geometry and available information.

An introductory crossing might let the player observe the creature clearly. A later crossing might require interpreting the same behavior from another angle. A transfer case could place the creature in an unfamiliar layout. These are proposed content purposes, not evidence that the sequence teaches the intended skill.

If every new crossing requires a different lure rule, review the shared contract in the Feature Design & Specification Workbook. If the creature responds correctly but its reaction is hidden, investigate feedback and layout with the Design Health Check Workbook. Don't automatically increase lure range across the entire family to solve a local communication problem.

Use the Playtest Planning & Iteration Workbook to establish evidence of learning and transfer. When a family is completed, carry supported lessons into the [[Game Design/Workbooks & Tools/Post-Mortem/Design Autopsy Workbook|Design Autopsy Workbook]] without assuming that the same scope or workflow applies to every future project.

## Before you expand the family

- [ ] Every selected content piece has an identified purpose.
- [ ] Shared rules and supported authoring parameters are accessible.
- [ ] Legal, excluded and unreviewed combinations are distinguishable.
- [ ] Important player demands and progression dependencies have representative coverage.
- [ ] Repetition and cosmetic differences are intentional where used.
- [ ] Capacity includes review, repair and maintenance.
- [ ] The second-piece workflow has been investigated or remains explicitly pending.
- [ ] Functional, integration and experience acceptance are separate.
- [ ] Shared-rule changes have defined regression obligations.

The goal isn't to produce the greatest possible number of encounters, levels or quests. It's to deliver the intended range of experiences with a foundation that the team can afford to maintain.

Return to the [[Game Design/Workbooks & Tools/Workbook Directory|Workbook Directory]] when a different development question needs its own investigation.
