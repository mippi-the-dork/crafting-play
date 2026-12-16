---
{"dg-publish":true,"permalink":"/game-design/workbooks-and-tools/production-and-maintenance/feature-design-and-specification-workbook/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This workbook guides you through specifying a playable feature. Its case study and numerical values are fictional teaching examples, not validated tuning targets or evidence from a shipped game.

## How to Use This Workbook

### 1. Purpose & Mindset: The Player-Facing Contract

Imagine you're making an action-adventure game with a grappling tool. You tell an engineer that the player can grapple to nearby anchors. They build a tool that pulls the player directly to an anchor. The animator prepares a swinging animation. The level designer builds a series of gaps that require the player to release the rope in midair. Everyone has done reasonable work, but they're building three different mechanics.

The problem isn't that the specification was too short. The problem is that it didn't communicate the decisions those people depended on.

A feature specification establishes what the player should be able to do, how the game responds and which behavior other features can rely on. It should be specific about the decisions that affect play and flexible about implementation details that don't. You don't need to describe a particular movement component, shader or sound mixer to explain what a successful grapple does.

Use this workbook when a concept is ready for a playable implementation, when a prototype needs to become a maintainable feature, or when an existing feature has accumulated contradictory rules. If you're still trying to decide whether the mechanic belongs in the game, use the [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook|Concept Stress-Test Workbook]] first. You can also specify a temporary contract for an experiment without approving it for production.

The objective is to leave with a **Feature Design Specification** that someone else can use to build, author content for and evaluate the feature.

The mindset of this workbook is **precision where it matters**:

- **Protect the Player Decision:** Specify the behavior that makes the action valuable, not every detail of its construction.
- **Expose Hidden Assumptions:** Find the conditions under which two reasonable interpretations would produce different gameplay.
- **Establish a Maintainable Contract:** Leave the next designer with agreed rules, relevant evidence and an explicit place to resolve open decisions. [[Game Design/Game Design Production and Collaboration/Game Design Documentation|Game Design Documentation]] explains how this artifact fits alongside your vision brief, tuning data and task tracker. [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation|Mechanic Specifications and System Validation]] provides the underlying vocabulary for the rules you'll document.

### 2. Prerequisites: What to Bring to This Session

- **Feature Intent:** The player experience, action or problem the feature is supposed to support. Bring your existing design pillars if you have them.
- **Current Feature Description:** A rough pitch, prototype, current spec or a set of notes from the team. If the feature already exists, record the build and distinguish current behavior from proposed behavior.
- **Representative Situations:** A few places where the feature matters, including at least one where another gameplay rule affects it.
- **Known Constraints:** Supported inputs, platforms, movement rules, persistence requirements and any established production boundaries.
- **Decision Authority:** The person who can settle the feature's gameplay rules and the owners of affected systems. On a solo project you may fill several of these roles yourself.

Keep the [[Game Design/Workbooks & Tools/Ideation & Discovery/Unfiltered Ideation & The Context Dump|Living Context Brief]] nearby if it exists. Carry its decision IDs and unresolved assumptions into the specification rather than treating every idea in it as an approved requirement.

### 3. The 3-Step Micro-Framework

1. **Concept Guardrail:** Read & Understand. Identify the particular kind of specification failure this phase is meant to prevent.
2. **Stress-Test Audit:** Analyze & Evaluate. Apply the audit to your feature, run the Red Flag Diagnostics and select a resolution or investigation.
3. **Spec Sheet Entry:** Extract & Document. Copy the phase's Markdown block into your feature record. The five entries become the Master Deliverable.

Work through the phases in order when writing a new spec. When an existing spec has a localized problem, start with the relevant phase and check whether the change affects earlier decisions. Don't rewrite a stable movement specification because one cosmetic effect needs adjusting.

### 4. Protocol: The 3 Specification Action Paths

| **Action Path** | **When to Use It** |
|---|---|
| **A. Define the Rule** | The intended behavior is understood but the written contract permits conflicting interpretations. |
| **B. Isolate the Question** | The design itself is unresolved. Record competing candidates and the smallest useful test instead of choosing through wording alone. |
| **C. Escalate the Shared Decision** | The feature depends on a policy owned by another system or discipline. Establish an agreed temporary boundary if appropriate, then resolve the shared policy with its owner. |

A Red Flag Warning doesn't mean you need more documentation everywhere. It identifies a place where a decision, test or agreement may be missing. Record what would happen if the team proceeded without resolving it. That helps distinguish a harmless presentation preference from a rule that will invalidate fifty authored levels.

### 5. Recommended Execution Flow

Pick one feature rather than the entire game. Open your current notes beside the workbook, work through the audit tables and use the phase entries as your working specification. Review it with the people whose work depends on it. A short feature may only need a few paragraphs; a shared movement system may need several related contracts and data references.

The case study throughout this workbook is **Project Skyreach**, a fictional action-adventure game. The example tool pulls the player to authored landing anchors. It isn't a swinging rope. The example develops an agreed candidate contract for a test build, not a claim that these mechanics have been playtested or are suitable for every game.

## Quick worksheet: turn an idea into a feature contract

Choose one action with a meaningful outcome. Write enough of the rule that another person can predict what happens on an accepted request and a rejected one.

```markdown
### Feature contract card
- Feature / decision ID:
- Intended player experience:
- Player action and supported situation:
- Eligibility:
- Commitment point:
- Accepted result:
- Rejected result:
- Required feedback:
- Facts that must remain unchanged:
- Open decision / owner:
- Functional acceptance check:
- Player experience check:
```

**Using this worksheet:** Use the card for one player action. Consolidate phases 1–3 into the first three master sections; move the feedback requirements from phase 2 and the supported configuration checks from phase 4 into Player Communication. Carry the acceptance cases from phase 4 and ownership from phase 5. Put unresolved decisions from every phase into the Decision Record rather than copying them into every section. For fields that don't apply, write Not applicable and a short reason. Use Unknown for missing information, Pending for work not yet performed and a link for information already recorded elsewhere. On a small project, keep the card as the working record and expand only when the decision needs it.

**Worked example: Skyreach, GR-01.** The original pitch says the player can grapple across a gap using one charge. One developer interprets that as spending a charge when the button is pressed. Another spends it when the player reaches the anchor.

| Field | Candidate entry |
|---|---|
| Intended experience | Read the terrain and decide which gap is worth crossing. |
| Eligibility | Ready, grounded, one or more charges, eligible anchor within 12 m inclusive, clear traversal corridor and available landing point. |
| Commitment point | Spend one charge when the traversal request is accepted. |
| Accepted result | Enter Traversing and move toward the selected anchor's landing point. |
| Rejected result | No traversal and no charge spent. |
| Open decision | Whether damage interrupts traversal; feature designer to review with combat. |
| Functional check | One accepted request spends one charge, even if repeated. |
| Experience check | Can the player predict the cost and choose between a grapple and an ordinary route? |

The distance and charge rules are illustrative. The two commitment interpretations are both mechanically possible, but they create different opportunities for risk and recovery. If the team hasn't decided which experience it wants, don't disguise that uncertainty by writing "consume charge on use."

## Phase 1: Intent & Feature Boundaries

### Step 1: Concept Guardrail

The feature is not the fantasy. A grappling tool is a means of moving through the world. It might support improvisational combat, expressive movement, route planning or a power fantasy. Those goals imply different restrictions. If you're designing free-form swinging, limiting the player to a small set of authored landing points could destroy the appeal. If you're designing a deliberate route puzzle, those same anchors may make the meaningful choices readable.

Define the **player decision** before you define the mechanics that support it. Use [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework|The Player Fantasy Motivation Framework]] to connect the role to the actions the player performs. Use [[Game Design/Game Design Production and Collaboration/Design Pillars and Creative Direction|Design Pillars and Creative Direction]] to resolve competing proposals.

Separate the load-bearing behavior from supporting requirements and optional extensions. A feature can need animation and audio to communicate its rules without needing a particular animation technique or sound asset. Don't label presentation irrelevant just because it isn't a gameplay variable.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Write your feature's intent in one or two sentences. Describe what the player will do and what they should experience.
2. Identify a representative situation before, during and after the action. Include an alternative the player could choose.
3. Sort the proposed behaviors into required for the current candidate, experimental, out of scope, deferred, rejected and unresolved. For required behaviors, record which player decision or dependent feature needs them.
4. Check whether the requirements are sufficient to support the intended experience without the optional extensions.

#### Phase 1 Audit Table (Case Study Example: Skyreach Grapple)

| **Proposed behavior** | **Contribution to intent** | **Disposition** |
|---|---|---|
| Choose a visible landing anchor | Decide where to travel | Required |
| Spend a limited charge | Compare shortcuts and ordinary routes | Required for this candidate |
| Communicate anchor eligibility | Make the decision readable | Required |
| Swing freely from any ledge | Expressive movement, different feature scope | Out of scope |
| Automatically choose safest route | Could remove route selection | Rejected for current candidate |
| Pull enemies toward player | Combat extension | Deferred |
| Interrupt on damage | Changes risk during traversal | Unresolved, GR-02 |

The automatic route proposal isn't rejected because automation is inherently bad. It's rejected for this candidate because it would replace the particular decision the tool is meant to support. An assist that improves access to that decision without selecting the route for the player may still be appropriate.

#### Red Flag Diagnostic 1.1: The Feature Without a Purpose

- **Condition A (Mechanic-First Specification):** Can you describe the action and its effects but not the situation in which a player would choose it over another action?
- **Condition B (Scope Without a Boundary):** Does the spec include behaviors whose only justification is that another game with a similar tool includes them?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** marks a possible mismatch between the feature and its role in the experience. Investigate the intended decision before expanding the contract. Not every feature needs a recurring tactical choice; supporting actions can serve access, expression or communication.

#### Resolution Protocols for Red Flag 1.1

##### Protocol A: The Representative Decision Test

Draw one small situation with two routes. In Skyreach, a short grapple route spends one charge and an ordinary walkway preserves it. The player has one charge and can see another potential shortcut later. Explain what information is available before the first decision.

For a paper exercise, give the first crossing a 3-second grapple route and an 8-second walkway. The second crossing has a 2-second grapple route and a 12-second walkway. Start with one charge, no recharge between crossings and no other differences in risk or reward.

| **Route choice** | **Total travel time** |
|---|---:|
| Grapple first, walk second | 15 s |
| Walk first, grapple second | 10 s |
| Walk both | 20 s |

Using the tool immediately saves 5 seconds locally, but saving the charge for the second crossing saves 10 seconds there. These invented values illustrate the opportunity cost; they don't establish that players enjoy the choice. If the second opportunity is hidden, the choice also depends on what the player can reasonably know.

Change the situation so both routes at the first crossing cost the same time and lead to the same place, with no other difference except the charge. The grapple now appears strictly worse under those assumptions. That is a useful design question, not a request to make the animation more exciting. Investigate the relationship between time, resources and route value.

You can use a paper map for this comparison if you only need to reason about choices. If the appeal depends on movement feel, a playable movement prototype is necessary. Use [[Game Design/Playtesting Iteration and Evidence/Prototype Validation|Prototype Validation]] to choose the right evidence.

##### Protocol B: The Out-of-Scope Guardrail

Write the simplest explicit boundary that prevents the team from building a different feature. For the example: the tool moves toward an authored landing point, not a freely simulated swing. An enemy pull is a separate proposal. No free swinging or enemy grapple content is required for this test.

Ask level design which existing placements assume a different movement model. If the new boundary invalidates their work, that is a shared design decision to review rather than a note to quietly add at the bottom of the spec.

### Step 3: Spec Sheet Entry

```markdown
### Phase 1: Intent & Feature Boundaries
- Feature / decision ID:
- Intended player experience:
- Representative player decision:
- Supported situations:
- Required behaviors:
- Out-of-scope guardrails:
- Deferred proposals:
- Unresolved decisions / owners:
- Evidence or assumptions supporting scope:
```

## Phase 2: Observable Behavior & State

### Step 1: Concept Guardrail

Words like "nearby," "quickly" and "on use" may be sufficient during a pitch. They become dangerous when other people need to build consistent behavior. Define the conditions that determine whether an action is accepted, the point at which its consequences commit and the observable result.

The player-facing rule and its implementation are separate. You can specify that a rejected request spends no charge without prescribing how engineering manages transactions. Conversely, an animation event may be useful to implement the effect but doesn't by itself establish when a charge should be spent.

For shared definitions, see [[Game Design/Core Mechanics and Systems Design/Mechanics Rules and Game State|Mechanics, Rules and Game State]] and [[Game Design/Design Tooling and Data-Driven Design/Parameters Units and Tuning Ranges|Parameters Units and Tuning Ranges]].

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. List the player's inputs and the states in which each input is valid. Start with an ordinary successful attempt.
2. Describe the eligibility conditions, commitment point, result, feedback and rejected result. Use units and explicit boundaries where they matter.
3. Draw the state transitions. Identify when another request can be accepted and which state changes are durable.
4. Read the contract against a failed request, an exact boundary and a repeated input. Add only the rules necessary to distinguish outcomes.

#### Phase 2 Audit Table (Skyreach Mechanical Contract)

For this fictional candidate, GR-01 uses discrete charges and grounded activation. An accepted request locks the selected authored anchor and spends one charge. The traversal ends on a landing point; free swinging and retargeting are outside the current scope.

| **Contract field** | **Candidate rule** |
|---|---|
| Input | Activate the grapple action with a selected anchor. |
| Eligibility | Ready, grounded, at least one charge, eligible anchor at distance 12 m or less, clear traversal corridor and available landing point. |
| Distance convention | Straight-line distance from the player's agreed traversal reference point to the landing point at acceptance. |
| Commitment | On acceptance, spend one charge and enter Traversing once. |
| Traversal | Move toward the locked landing point; ordinary movement and retargeting unavailable until traversal resolves. |
| Success | Reach the landing point, enter Ready, retain remaining charges. |
| Rejection | Remain in the previous state; no new traversal and no cost. Communicate the reason when actionable. |
| Repeat request | While Traversing, ignore further grapple requests without spending charges. Once Ready, evaluate a new deliberate activation as a new attempt; a duplicate of an earlier accepted request must not create another attempt. |
| Recovery | A safe abort policy is defined in Phase 3; no refund for an accepted attempt. |

The maximum distance is a candidate tuning value, not a recommendation. Level design needs the actual agreed movement envelope, not simply the range number. The speed profile, camera behavior and landing clearance must be agreed before authoring representative traversal content. Record these as unresolved if they haven't been established.

```mermaid
flowchart TD
    A[Ready] --> B{Request eligible?}
    B -->|No| A
    B -->|Yes| C[Spend one charge]
    C --> D[Traversing]
    D -->|Arrive| E[Land]
    D -->|Abort| F[Safe recovery]
    E --> A
    F --> A
```

Ready is an action state, not a guarantee that every anchor is valid. A player with zero charges can be Ready and still be unable to grapple. Don't create a separate persistent state for every combination if the eligibility rules already express those conditions.

#### Red Flag Diagnostic 2.1: The Ambiguous Rule Trap

- **Condition A (Undefined Behavior):** Can a valid player input occur under circumstances where the specification doesn't establish whether it is accepted or rejected?
- **Condition B (Conflicting Interpretation):** Can two readers independently implement the written contract and disagree about when a cost or state change occurs?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** identifies a potential missing rule. Establish the intended result before prescribing a solution. If both interpretations preserve all meaningful behavior, the difference may belong to implementation rather than design.

#### Resolution Protocols for Red Flag 2.1

##### Protocol A: The Boundary Table

Test the smallest change in conditions that should alter the result. For the example, assume the distance is represented exactly for this paper exercise; the runtime tolerance remains a technical agreement.

| **Starting condition** | **Expected result** |
|---|---|
| Ready, grounded, 1 charge, clear anchor at 11.9 m | Accepted; Traversing, 0 charges |
| Baseline, anchor at 12 m | Accepted; Traversing, 0 charges |
| Baseline, anchor at 12.1 m | Rejected; Ready, 1 charge |
| Baseline, 0 charges | Rejected; Ready, 0 charges |
| Baseline, obstructed corridor | Rejected; Ready, 1 charge |
| Baseline, not grounded | Rejected; Ready, 1 charge |
| Baseline, landing unavailable | Rejected; Ready, 1 charge |
| Baseline, anchor not eligible | Rejected; Ready, 1 charge |
| Traversing, 2 remaining charges, repeat request | No new traversal; 2 charges |

In this table, the first row is the baseline. Every Baseline row changes only the stated condition; the 12.1 m distance does not carry into the zero-charge or obstruction cases. Assume the anchor is eligible and the landing available unless the case says otherwise.

Notice that the exact boundary is part of the candidate rule. An engine's numerical representation and collision queries may require an agreed tolerance. Don't require an unsupported precision simply because the example uses one decimal place.

##### Protocol B: The Independent Interpretation Test

Give the spec to a teammate without explaining it verbally. Ask them what happens when a player presses grapple twice, when they select a different anchor in flight and when the anchor is too far away. Compare answers with the contract.

On a solo project, write expected outcomes from the spec, put the document aside and repeat the exercise from a different starting state later. This is a useful self-check but not independent evidence. Another reader can still find assumptions you forgot you were making.

### Step 3: Spec Sheet Entry

```markdown
### Phase 2: Observable Behavior & State
- Inputs and supported interaction modes:
- States / transitions:
- Eligibility and boundary conditions:
- Commitment point:
- Accepted result:
- Rejected result:
- Repeated requests:
- Required feedback:
- Units, authoritative values and tolerances:
- Unresolved behavior / owner:
```

## Phase 3: Interactions & Exceptions

### Step 1: Concept Guardrail

A feature can work perfectly in isolation and still break the rest of the game. The grapple needs movement, collision, anchor data and resource rules. Combat may interrupt it. Checkpoint loading may restore it. An encounter script may attempt to disable the anchor.

Don't specify every possible combination of every feature. Identify the shared state, resource, timing or action that creates the relationship. Then decide what must remain true when that relationship is exercised.

Use [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces|Feature Contracts and Gameplay Interfaces]] for what another system can rely on, and [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering|Events, Messages and Gameplay Ordering]] when the outcome depends on event order.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Team

1. Identify the systems that supply eligibility, consume results or can invalidate an accepted action.
2. For each relationship, describe a normal case, a conflicting case and the required player-facing result.
3. Identify who owns the shared rule. Separate a locally configurable value from a policy that other features depend on.
4. Trace accepted, rejected and interrupted attempts through any costs and durable state changes. Record what must remain unchanged.

#### Phase 3 Audit Table (Skyreach Interaction Matrix)

| **Dependency or event** | **Candidate contract** |
|---|---|
| Movement | Grapple owns traversal while active; ordinary movement resumes after landing or recovery. |
| Resource inventory | Accepted attempt spends one charge, no duplicate cost or abort refund. |
| Damage | GR-02 unresolved: normal damage occurs; whether it interrupts grapple needs a shared decision. |
| Anchor invalidated after acceptance | Abort traversal and recover safely, retaining the spent charge. |
| New obstruction | Abort before passing through blocking geometry; recover safely. |
| Checkpoint | Save only settled Ready states; defer a checkpoint request while Traversing until the next safe Ready state. |
| Level transition | Do not initiate an ordinary level transition during Traversing in this candidate. |
| Feedback | Communicate accepted, rejected, successful and aborted outcomes without relying solely on color. |

For the paper example, safe recovery returns the player to the recorded valid takeoff location before entering Ready. Test content must guarantee that location remains available during traversal and that the recovery path or repositioning policy cannot put the player inside blocking geometry, trigger unintended traversal rewards or bypass progression gates. The candidate only specifies the recovery result; the team must agree on a safe way to achieve it before testing. If it cannot, the project needs another recovery rule before enabling the feature there. This is deliberately a bounded prototype policy, not a general solution for dynamic geometry.

For checkpoint handling, an existing checkpoint remains intact until a deferred request is fulfilled. For this candidate, multiple checkpoint requests during the same attempt coalesce into one pending save of the next settled state. Reloading the previous checkpoint discards the pending request. A reload during traversal restores the last completed checkpoint, including its previously recorded charge amount. That is restoration of saved state, not an extra refund operation. If the game requires mid-traversal saves or seamless travel, this candidate contract is insufficient.

#### Red Flag Diagnostic 3.1: The Hidden Contract Collision

- **Condition A (Competing Authority):** Can two features change the same player action or state without agreeing which result takes precedence?
- **Condition B (Partial Consequence):** Can an interrupted action consume a resource, grant an outcome or leave a persistent state that disagrees with the intended result?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** identifies a possible integration failure. Trace the event sequence and the facts each system is allowed to rely on. Don't resolve a shared rule by silently adding a local exception.

#### Resolution Protocols for Red Flag 3.1

##### Protocol A: The Interruption Trace

Use the example's one-charge starting condition. Compare a request rejected before acceptance with an accepted attempt interrupted by a newly blocked corridor.

| **Event sequence** | **Charge / outcome** |
|---|---|
| Request rejected before acceptance | 1 charge, no traversal |
| Accepted, then obstruction appears | 0 charges, recovery to takeoff point |
| Accepted, reaches landing point | 0 charges, successful landing |
| Accepted, duplicate request, then obstruction | 0 charges, one recovery |
| Accepted, deferred checkpoint request, recovery completes | 0 charges, new settled checkpoint |
| Accepted, reload before deferred checkpoint completes | Restore prior checkpoint, not a partial traversal save |

The cost is paid for a committed attempt in this example. A different game might charge only on successful arrival. That alternative changes the incentive to attempt a risky grapple and must be reviewed as a different contract, not a bug fix.

##### Protocol B: Resolve the Shared Policy

GR-02 concerns whether taking damage interrupts traversal. Consider two candidates: take damage and continue unless incapacitated, or abort on any accepted damaging hit. Both preserve the damage result, but they expose the player to different risks and require different encounter placement.

Review the decision with the combat and traversal owners. In a test room with no damage sources, the grapple can be evaluated while GR-02 remains unresolved. Do not approve enemy-covered crossing content against a rule the team hasn't settled. Record the temporary restriction, owner and review condition.

If invalidation and arrival occur during the same simulation update, GR-03 is an additional open ordering decision. The test fixture must separate those events until the owners agree on which result takes priority. Don't assume an order based on whichever callback runs first in the prototype.

For a different genre, a crafting queue may reserve ingredients while an item is being manufactured. Cancellation, duplicate completion and save restoration create the same kind of relationship between a committed operation and durable resources. The invariant may be that each accepted job produces at most one item and its ingredients are neither consumed nor returned twice. The resolution policy is specific to that game.

### Step 3: Spec Sheet Entry

```markdown
### Phase 3: Interactions & Exceptions
- System dependencies / required outputs / owners:
- Shared action priorities and state authority:
- Interruption and cancellation rules:
- Persistence and restoration:
- Invariants (facts that must remain true):
- Unsupported contexts:
- Unresolved shared policies / temporary boundaries:
- Affected content and integration cases:
```

## Phase 4: Acceptance & Interpretation

### Step 1: Concept Guardrail

A correctly implemented feature can still produce the wrong experience. A grapple that lands exactly where the spec says, consumes the correct charge and communicates every state might nevertheless make ordinary traversal pointless. Don't ask QA to establish that the resulting route decisions are interesting by passing a functional test.

Separate **functional acceptance**, which checks the agreed rules, from **experiential validation**, which investigates whether those rules support the intended experience. [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA|Acceptance Criteria and Working with QA]] explains the distinction and how to collaborate on coverage.

The feature designer defines the expected behavior. QA determines appropriate verification methods with implementation owners. Design evaluates the experience in context and revisits the contract when the evidence warrants a change.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Team

1. Select the important rule boundaries from Phases 2 and 3. Establish a known starting state and observable assertions.
2. Include accepted and rejected requests, repeated inputs and relevant interruptions. Record the build and expected result before running the test.
3. Separately describe the player decision the feature should support, the representative situation and evidence that would challenge the design assumption.
4. Identify supported feedback settings and access needs. Review whether the player can perceive eligibility, cost, progress and the outcome without removing the intended decision.

#### Phase 4 Audit Table (Skyreach Functional Acceptance)

| **Fixture / action** | **Required assertions** |
|---|---|
| Ready, grounded, 1 charge, eligible anchor at 12 m, clear corridor and available landing; activate | Traversing; charge 0; selected anchor locked |
| Baseline at 12.1 m; activate | Ready; charge 1; rejection communicated |
| Accepted attempt; repeat activation | No duplicate movement or payment |
| Accepted attempt; new obstruction | No passage through obstruction; safe recovery; no refund |
| Accepted attempt; arrive | At landing point; Ready; cost paid once |
| Save request while Traversing; land | New checkpoint records settled landing state and remaining charges |
| Normal traversal, supported reduced-motion settings | Gameplay result unchanged; required state information remains perceivable |
| Prior checkpoint has 1 charge; accept, request save, reload before settlement | Restore prior checkpoint with 1 charge; discard pending save |
| Accepted attempt resolves with 1 remaining charge; replay duplicate request | Remain Ready with 1 charge; no new traversal |

All results in this table are expected outcomes for the fictional paper contract. No engine test has been performed. The actual movement and camera parameters, valid recovery fixture and feedback implementation must be agreed before running these cases. Damage interaction coverage remains blocked by GR-02 and simultaneous invalidation/arrival coverage by GR-03. The first row is the baseline for the distance comparison; other sequences establish their own starting conditions.

#### Player Experience Evaluation

Use a small level with an ordinary route and a shorter grapple route. Establish a later opportunity to spend the same charge, and communicate the relevant terrain before the player commits. The intended experience is resourceful route selection, not simply faster completion.

| **Observation to collect** | **What it helps investigate** |
|---|---|
| Player predicts the cost and landing point | Rule understanding |
| Player compares routes before committing | Whether the intended decision occurs |
| Player explains why they spent or saved the charge | Perceived trade-off |
| Player transfers the rule to a new crossing | Whether understanding extends beyond one placement |

Don't require a particular route choice to pass the experiential check. A player who understands the trade-off may reasonably choose either route. If everyone uses the grapple because the ordinary route has no value, investigate the relationship rather than assuming the rule is unreadable.

#### Red Flag Diagnostic 4.1: The Correct but Unsuccessful Feature

- **Condition A (Acceptance Proxy):** Does the review use a passed functional case as proof that the feature delivers its intended experience?
- **Condition B (Unobservable Requirement):** Does the spec ask for behavior such as "feels responsive" or "creates interesting choices" without describing a situation or evidence that could challenge it?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** indicates that the team may be using the wrong evidence for its decision. Keep functional checks separate from observations of play. Establish the next useful investigation rather than declaring the feature unsuccessful solely because a metric is missing.

#### Resolution Protocols for Red Flag 4.1

##### Protocol A: The Two-Track Review

First reproduce the known functional conditions. If the charge or landing result fails, repair the fixture or implementation before treating the session as a clean comparison of route choices. Then observe players in a representative situation. Record whether they can predict the effect and what they actually choose.

If the rule works but the cue is unreadable, investigate communication. If they understand both routes and still see no meaningful trade-off, investigate costs, opportunities and layout. These are different problems and need different changes.

Use [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding|Testing Player Understanding]] and [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes|Diagnosing Symptoms and Root Causes]] to plan the follow-up.

##### Protocol B: The Contract-to-Case Walkthrough

Ask a teammate to select one functional case and identify every rule it relies on. Ask them to identify what the case does not establish. If they need to infer the correct cost from an animation or guess when a saved state updates, return to the relevant spec section.

For supported configurations, agree which differences may affect the result. A different input device may change how an anchor is selected without changing eligibility or cost. Test both the gameplay contract and the interaction required to invoke it. See [[Game Design/Game UX UI and Accessibility Design/Game Usability Testing|Game Usability Testing]] and [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing|Accessibility Testing]].

### Step 3: Spec Sheet Entry

```markdown
### Phase 4: Acceptance & Interpretation
- Build / fixture:
- Functional acceptance cases (setup, action, expected assertions):
- Integration and regression cases:
- Supported configurations and feedback checks:
- Intended player decision:
- Representative experience test:
- Evidence that would support or challenge the assumption:
- Actual results / evidence:
- Blocked checks / owner:
- Follow-up decision:
```

## Phase 5: Ownership & Handoff

### Step 1: Concept Guardrail

The feature specification is useful only while the people relying on it can find the current decision. A value copied into a task, a level guideline and a spreadsheet can become three different values. Keep one authoritative location for the rule or parameter and link to it.

A designer owns the intended experience within their agreed authority. That doesn't mean the designer owns every implementation task. Engineering owns the movement solution, animation owns its presentation within the contract, and QA owns its verification work. Production coordinates commitments and dependencies. On a small team one person might wear several hats, but the responsibilities remain distinct.

Use [[Game Design/Game Design Production and Collaboration/Feature Ownership and Decision Making|Feature Ownership and Decision Making]] and [[Game Design/Game Design Production and Collaboration/Managing Design Changes|Managing Design Changes]] for shared decisions and revisions.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Team

1. Identify the authoritative specification and tuning source. Label requirements, illustrative examples, configurable parameters and unresolved decisions.
2. Assign ownership for the actual decisions, not just a list of disciplines. Establish which changes can be made locally and which require a wider review.
3. Ask a recipient to author or describe a second use of the feature from the spec without depending on a private conversation.
4. Record unresolved dependencies and review conditions. Do not turn a provisional assumption into a permanent default merely because several people have begun using it.

#### Phase 5 Audit Table (Skyreach Handoff)

| **Decision or deliverable** | **Responsible role / boundary** |
|---|---|
| Player-facing grapple behavior | Feature designer; shared changes reviewed with affected design owners |
| Range and movement envelope | Traversal designer with level design and engineering; 12 m is the current candidate |
| Anchor placements | Level design within approved reachability and clearance |
| Movement implementation | Engineering; must preserve the agreed outcomes |
| State communication | UX, audio, animation and visual effects with design; preserve readable feedback |
| Damage interruption | Combat and traversal owners resolve GR-02 before affected content |
| Simultaneous arrival and invalidation | Traversal and affected system owners resolve GR-03 before overlapping events are supported |
| Acceptance coverage | QA with implementation owners; design supplies expected rules |
| Milestone commitment | Production and relevant leads review unresolved risks |

Suppose a designer wants to change the maximum distance from 12 m to 15 m. That isn't automatically a harmless tuning adjustment. A route that previously required two anchors may become a single crossing. The player might bypass an encounter or reach a ledge intended for a later ability.

If the project has agreed that content must tolerate a certain range of tuning values, test within that range. Otherwise, treat the change as a proposal and identify affected placements before approval. Use [[Game Design/Level and Encounter Design/Spatial Metrics and Gameplay Geometry|Spatial Metrics and Gameplay Geometry]] for the connection between authored spaces and movement capabilities.

#### Red Flag Diagnostic 5.1: The Orphaned Specification

- **Condition A (Unowned Rule):** Is a known unresolved decision preventing work, with no person authorized to settle it or establish a temporary boundary?
- **Condition B (Author Dependency):** Does the next designer need to find the original author to know which behavior is supported, which values may change or how to test a new placement?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** indicates a potential handoff problem. Identify the missing decision or reference. Avoid solving it by copying the entire feature document into another team's task tracker.

#### Resolution Protocols for Red Flag 5.1

##### Protocol A: The Second Placement Test

Give a level designer the approved movement envelope, anchor requirements and feedback obligations. Ask them to propose a second crossing with different route choices. Review whether the tool can reach the intended landing, whether recovery is valid and whether it bypasses a protected gate.

If the designer cannot establish reachability because the speed profile or landing clearance is unresolved, don't blame the placement. Record the missing contract and determine whether content can proceed in an isolated test area.

For a solo developer, keep one small representative test map and a second contrasting placement. Reopen both after changing a shared traversal rule. You may be your own customer for the specification several months later.

##### Protocol B: The Decision Record & Change Boundary

Keep GR-02 open until the damage policy has been reviewed, and GR-03 open until event precedence has been agreed. Record the current restriction, why it exists and the affected work. If the decision is made later, update the canonical rule and the acceptance cases, and notify designers whose encounters depend on it.

For a local change to a cue asset, review whether the required information remains readable. For a change to charge commitment, review the resource system, interruption rules, checkpoint restoration and route incentives. The scale of the record should follow the consequences of the change.

### Step 3: Spec Sheet Entry

```markdown
### Phase 5: Ownership & Handoff
- Feature owner / shared decision owners:
- Authoritative specification and tuning sources:
- Supported authoring boundaries:
- Delegated tuning authority:
- Implementation responsibilities:
- Acceptance and experience review responsibilities:
- Second placement / independent interpretation result:
- Open decisions / affected work / temporary restrictions:
- Change notification and next review:
```

## Master Deliverable: The Feature Design Specification

### How to Synthesize Your Results

Copy the following Markdown into your project vault. Consolidate the five phase entries rather than filling out an unrelated second set of worksheets. Keep a reference to the authoritative data and test records. If the feature is small, remove fields that genuinely don't apply and retain the conditions that affect its behavior.

```markdown
# [Project] - [Feature] Design Specification

> **Status:** Candidate / Approved within scope / Under revision
> **Feature / decision ID:**
> **Owner:**
> **Build / revision:**

## 1. Feature Intent & Scope
- Intended player experience:
- Representative player decision:
- Supported situations:
- Required behaviors:
- Out-of-scope guardrails:
- Deferred proposals:
- Supporting evidence / assumptions:

## 2. Observable Behavior & State
- Inputs and supported interaction modes:
- States / transitions:
- Eligibility and boundary conditions:
- Commitment point:
- Accepted result:
- Rejected result:
- Repeated requests:
- Units, authoritative values and tolerances:

## 3. Interactions & Exceptions
- Dependencies / required outputs / owners:
- Shared action priorities and state authority:
- Interruption and cancellation rules:
- Persistence and restoration:
- Invariants:
- Unsupported contexts:
- Affected content and integration cases:

## 4. Player Communication
- Eligibility and cost information:
- Accepted, rejected, active and resolved feedback:
- Supported configurations and access needs:

## 5. Acceptance & Interpretation
- Build / fixture:
- Functional cases (setup, action, expected assertions):
- Integration and regression cases:
- Intended player decision / representative experience test:
- Evidence that would support or challenge the assumption:
- Actual results / evidence:
- Independent interpretation or second placement result:
- Blocked checks and follow-up:

## 6. Ownership & Handoff
- Feature owner / shared decision owners:
- Authoritative specification and tuning sources:
- Supported authoring boundaries / delegated tuning authority:
- Implementation responsibilities:
- Acceptance and experience review responsibilities:
- Change notification and next review:

## 7. Decision Record
| ID | Decision or question | Status / evidence | Owner / next action |
|---|---|---|---|
| | | | |

- Temporary restrictions and affected work:
```

## Worked Example: Skyreach Feature Design Specification

The following completed fields illustrate how the five audits become one working agreement. This is a fictional candidate, not a finished production spec or tested implementation.

| **Field** | **Current candidate** |
|---|---|
| Project / feature | Skyreach / Grappling Tool |
| ID / status | GR-01 / Candidate for isolated test |
| Intent | Read terrain and choose which shortcut is worth a limited charge. |
| Scope | Grounded pull to authored landing anchor; no swinging, enemy pull or retargeting. |
| Eligibility | Ready, grounded, charge available, eligible anchor within 12 m inclusive, clear corridor and valid landing. |
| Commitment and success | Spend one charge on acceptance; enter Traversing; reach locked landing point; return Ready. |
| Rejection / repetition | No new traversal or payment. |
| Abort | New obstruction or invalidated anchor triggers safe return to recorded takeoff point; no refund. |
| Persistence | Defer checkpoint until settled Ready; reload restores last completed checkpoint. |
| Feedback | Communicate eligibility, cost, acceptance, progress, landing and recovery in supported configurations. |
| Invariants | At most one charge per accepted attempt; no traversal on rejected request; no passage through blocking geometry. |
| Functional checks | Phase 4 expected outcomes; actual execution pending. |
| Experience check | Compare route understanding and choice in two representative crossings. |
| Owner | Feature designer with traversal, combat and level design collaborators. |
| Open work | Movement speed profile, camera, clearance, numerical tolerance, recovery fixture, GR-02 damage policy and GR-03 event precedence. |
| Handoff boundary | Isolated no-damage test with separated arrival and invalidation events only after fixture dependencies are resolved; no production encounter approval yet. |

The spec can be reviewed even with these unresolved entries. It cannot authorize every possible use of the tool. The important next action is to settle the movement and fixture dependencies needed for the isolated test. GR-02 remains open until the team needs to evaluate combat interactions. GR-03 remains open until the team needs overlapping arrival and invalidation events.

| **Decision record** | **Current status / next action** |
|---|---|
| GR-01: Charge commitment | Candidate: spend on acceptance. Feature designer reviews route incentives and functional cases. |
| GR-02: Damage interruption | Open. Combat and traversal owners compare interruption policies before enemy-covered crossings. |
| GR-03: Arrival versus invalidation | Open. Traversal and affected system owners agree precedence and add a boundary case before enabling overlapping events. |

Keep these records in the specification rather than relying on the surrounding workbook to explain the open decisions.

## Carry a feature decision between workbooks

For Marsh Warden, MW-01 is the question of whether recommending a lure placement replaces meaningful observation. The [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook|concept stress-test]] establishes a comparison. A feature specification should preserve the comparison's common rules: lure function, creature behavior, layout and controls remain equivalent between variants; the recommendation is the variable under investigation.

Do not write the recommendation into the approved contract simply because it was included in the pitch. Record it as an experimental variant. If the lure works but players cannot perceive the creature's reaction, the [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook|Design Health Check Workbook]] helps investigate that symptom without assuming the recommendation is necessary.

The decision record, prototype conditions and later observations can then carry into the [[Game Design/Workbooks & Tools/Post-Mortem/Design Autopsy Workbook|Design Autopsy Workbook]]. The examples remain hypothetical.

## Before you hand off the specification

- [ ] The intended experience and supported situation are clear.
- [ ] Accepted and rejected requests have distinguishable outcomes.
- [ ] The commitment point, relevant exceptions and shared rules are agreed or explicitly open.
- [ ] Required feedback communicates the state without silently changing the rules.
- [ ] Functional acceptance and experiential validation have separate evidence requirements.
- [ ] The next person can locate the authoritative values and decision owner.
- [ ] Unresolved issues have a next action or a justified temporary boundary.

The goal is to remove unnecessary ambiguity, not to eliminate creative discussion. If the next developer proposes a better way to achieve the experience, use the contract to evaluate that proposal rather than treating the first version of the spec as sacred.

For a feature moving toward ongoing content production, use [[Game Design/Game Design Production and Collaboration/Feature Handoff and Release Readiness|Feature Handoff and Release Readiness]]. Return to the [[Game Design/Workbooks & Tools/Workbook Directory|Workbook Directory]] when you need a different kind of investigation.
