---
{"dg-publish":true,"permalink":"/game-design/workbooks-and-tools/production-and-maintenance/post-launch-support-workbook/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Project Marsh Warden MW-08 and its support records are fictional teaching examples. The capacity estimates, compatibility cases and release criteria are illustrative, not operational standards or evidence from a shipped game.

## How to Use This Workbook

### 1. Purpose & Mindset: Design Doesn't End at Launch

You've shipped a game. Some players are still learning the rules, some are replaying content they know very well, and others haven't returned since launch. The team has a list of defects, requests for new content, improvements you couldn't finish in production and promises made to players. Several of the people who built the game have moved to another project.

What should the team work on next?

There is a temptation to treat post-launch support as the continuation of the original feature backlog. The problem is that you're no longer building against an imagined player population. You're changing a game that people already have, whose rules they have learned and in which they may have invested considerable time and money.

That doesn't mean you can't change the design. Sometimes preserving a bad implementation is worse for players than changing it. It means that the design decision now includes the consequences of changing the existing game, not just the merits of the proposed solution.

Your production constraints also change. A feature that takes two days to design may take weeks to safely introduce to a released build. An apparently minor data change may affect saved progression, old content or the ability of returning players to understand what happened. New content can introduce permanent support obligations even after the feature team has been reassigned.

The mindset of this workbook is **sustainable stewardship of the player experience**:

- **Define the Support Commitment:** Establish what players can reasonably expect from the game and what the team is actually able to maintain.
- **Plan the Work:** Separate urgent repair, recurring obligations, improvements and new content. Protect capacity to verify and support each release.
- **Protect Player Investments:** Identify what players own, have learned, have earned or are currently attempting before changing those relationships.
- **Release Responsibly:** Establish how the team can verify, monitor, contain and recover from changes.
- **Review the Lifecycle:** Decide whether to continue, reduce, transition or conclude support without creating commitments the team cannot honor.

Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Live Iteration Workbook|Live Iteration Workbook]] when you need to investigate whether a particular player concern warrants a change. Use this workbook to decide how that investigation fits into the wider support plan, along with the other work the game needs. A studio can have excellent individual investigations and still fail to support its game sustainably.

Post-launch support isn't exclusive to a live service. A single-player game with occasional patches, a cooperative game supported by a small team and a continuously updated online game have different needs. All three may have existing commitments, compatibility obligations and decisions about when a change is worth making. Don't create a seasonal roadmap for a game just because another game has one.

### 2. Prerequisites: What to Bring to This Session

- **A Released Product:** Identify the supported version or versions, platforms, modes, distribution model and current player-facing capabilities.
- **The Design Intent:** Bring the Core Fantasy, Design Pillars, relevant feature contracts and known experience problems. If the original design intent is unclear, reconstruct the decision with the people responsible for the game.
- **Support Obligations:** Bring known player commitments, active events, outstanding entitlements, accessibility requirements, supported configurations and defects that affect access or progression.
- **Demand and Evidence:** Bring current support reports, incident records, investigation summaries, unfinished work and proposed additions. Mark unverified observations as such.
- **Team Capacity:** Bring a realistic allocation of people, skills, dependencies and verification resources for an agreed planning window.
- **Decision Authority:** Identify who can prioritize work, approve a product change, authorize deployment, restore service and communicate commitments.

You can begin without a perfect backlog or reliable telemetry. A small team might use a spreadsheet, a build checklist, a handful of reproducible player reports and an agreement about when the developer is available. Be honest about what you cannot observe or support.

The designer owns the intended gameplay outcomes and contributes to prioritization, compatibility requirements and recovery policy. Production owns coordination and capacity planning; Engineering owns implementation and technical recovery mechanisms; QA owns the verification strategy and evidence in collaboration with other specialists; Community and Support own player-facing communication and support workflows within their authority. Product or studio leadership owns commitments about the product's future. Legal, platform, security and other responsible owners may need to approve particular decisions. If you are a solo developer, you may perform several of these functions yourself. The responsibilities still exist.

### 3. The 3-Step Micro-Framework

1. **Concept Guardrail:** Read & Understand. Establish what the phase is intended to protect and the problem it helps prevent.
2. **Stress-Test Audit:** Analyze & Evaluate. Work through the support records, Red Flag Diagnostics and resolution protocols. Distinguish evidence, estimates, assumptions and decisions.
3. **Spec Sheet Entry:** Extract & Document. Carry the supported findings into your Post-Launch Support Brief. Keep unresolved obligations visible.

### 4. Protocol: The Four Support Dispositions

| **Disposition** | **When to use it** |
|---|---|
| **Contain or Repair** | Restore access, valid state or required behavior when an incident or defect warrants action. Follow the established incident procedure. |
| **Maintain** | Sustain the commitments and capabilities already supported, including recurring content, verification and maintenance work. |
| **Improve or Expand** | Invest in an evidenced improvement or a coherent addition whose implementation and continuing obligations fit the support plan. |
| **Defer, Transition or Retire** | Reconsider work that isn't justified or supportable. Identify any existing commitments that survive that decision. |

These aren't severity classifications. A request for new content might be important to the product strategy; a cosmetic defect might safely wait. A confirmed loss of earned progression may require immediate containment regardless of how few reports have arrived. Separate the need to act from the particular remedy you eventually approve.

### 5. Recommended Execution Flow

Use the quick worksheet for an individual commitment or a proposed update. Complete the phases when establishing or reviewing a support plan. Return to an earlier phase if the team changes its supported platforms, commitments or resources. If an active incident requires immediate action, use the agreed incident response instead of delaying containment to complete this workbook.

Our persistent example is **Project Marsh Warden**, a fictional game about observing creatures and choosing how to intervene using tools, including lures. The intended experience rewards reading the environment and creature behavior rather than following prescribed placements. Earlier MW records concern specific design decisions. MW-08 is a new, hypothetical post-launch situation, not a claim that those earlier decisions actually shipped.

In this exercise, the game supports solo patrols and cooperative patrols. Players earn field badges for completed patrols and retain unlocked equipment. The proposed support plan includes a recurring marsh patrol rotation and a small addition to the patrol library. A reported save migration defect and limited verification capacity complicate the plan. Read each phase's evidence before deciding. No phase implies that the fictional team has actually implemented or deployed a change.

## Quick worksheet: qualify a post-launch commitment

Use this card before telling players that a change will arrive or assigning a support request to a sprint. It should take less time for a small, understood patch than for a new supported online feature.

```markdown
### Post-launch commitment card
Project / decision ID / supported build:
Current player-facing commitment:
Request or obligation / evidence:
Affected players, versions and states:
Intended experience or behavior to preserve:
Disposition / proposed scope:
Implementation and verification cost by discipline:
Continuing support obligation:
Containment / recovery needs:
Decision and accountable owner:
Missing evidence / next review trigger:
```

**Worked example:** MW-08-C1 concerns missing field badges on a migrated save. The existing promise is that verified earned badges remain owned after an update. A report is reproducible in a supplied migration case, but the number of affected accounts is not established. Repair takes priority over the planned rotation addition. The proposed scope is to prevent further losses and establish a safe restoration procedure, not to give every player an extra badge. Design defines the expected ownership outcome; Engineering and QA establish whether it can be recovered and verified. Production records the displacement of other work and the authorized product owner approves any changes to player commitments. Reassess once the affected state can be identified reliably.

Notice that this record doesn't say how to modify the save format. It gives the people solving that problem an unambiguous player-facing requirement and the information still needed to make a release decision.

## Phase 1: Establish the Support Contract

### Step 1: Concept Guardrail

A support contract is a working record of what the game is expected to continue providing. It is not necessarily a legal contract. It describes the experience, access and obligations the team needs to account for when making support decisions.

Start with the current game, not the next exciting update. If players bought a game with a solo campaign that was expected to remain playable, your decisions about online events shouldn't inadvertently make that campaign inaccessible. If a cooperative mode requires a service that the team can no longer maintain, you need a product decision about the mode rather than an assumption that it will keep working.

Some commitments are explicit: published platform support, promised content, advertised features. Others follow from the supported rules: ownership of an unlocked item, the requirements for completing a challenge or the controls a player relies upon. Record the source and authority of each commitment. An internal idea on a roadmap isn't automatically an external promise, and a widely requested feature isn't automatically something the game owes its players.

Read [[Game Design/Live Game Design and Operations/Live Game Design Fundamentals|Live Game Design Fundamentals]] and [[Game Design/Frameworks & Models/DORK Model/Building and Maintaining Player Trust|Building and Maintaining Player Trust]] for related guidance. Keep the support contract accessible to the people who decide and deliver changes.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. List the supported product surfaces: platforms, editions, modes, content, progression, account state and services relevant to the experience.
2. For each surface, identify the player commitment, its source and the affected population. Note any conditional or time-limited commitments.
3. Describe the intended behavior independently of the current implementation. A solution may change while the intended outcome remains protected.
4. Establish current health: known working behavior, confirmed defects, unresolved reports and unsupported assumptions. Do not mark absence of reports as verification.
5. Assign a decision owner and an operational owner where these differ. Record the backup or escalation path for obligations that cannot wait until the next planned update.
6. Mark the commitments that constrain upcoming decisions and the evidence needed to change them.

#### Phase 1 Audit Table (Marsh Warden MW-08)

In the fictional example, the team has the following product records. Treat the table as supplied evidence for the exercise, not actual marketing or production records.

| **Supported surface** | **Commitment to preserve** |
|---|---|
| Solo patrols | Previously available patrols remain playable with owned equipment in supported local builds. |
| Cooperative patrols | Eligible participants use the same patrol rules; unsupported combinations must fail clearly rather than corrupt progress. |
| Field badges | An earned unique badge remains owned after supported updates. An unearned badge is not granted merely because a save was migrated. |
| Weekly rotation | The team has announced the next two rotations, not an unlimited schedule of unique new patrols. |
| New patrol family | Internal proposal only. No public date or content commitment exists. |
| Readable creature cues | The intended observation decision remains available to players using supported accessibility settings. |

Separate the last two from a promise of new features. The patrol family may be desirable, but it's discretionary. Readable cues are an existing experience requirement even if a particular cue improvement hasn't been committed.

#### Establish an ownership boundary

Suppose an old cooperative build cannot read the new version of a patrol configuration. Design should specify the expected behavior: players must not unknowingly enter incompatible sessions or lose pending rewards. Engineering must determine how version eligibility is enforced and how in-flight state is handled. QA and the relevant platform owners establish which combinations can be verified. Production and the decision owner determine what release boundary is feasible.

The team can choose a version gate or compatible rules if supported. It cannot responsibly promise both without establishing technical feasibility.

#### Transfer exercise: a finished single-player game

A small team has shipped a puzzle game and doesn't intend to add content. Its support contract might include the advertised puzzle set, working saves, controls and a supported platform configuration. Players request a level editor. That request may have merit, but it also introduces authoring, validation, file compatibility and support costs. The team can decide against the editor while still repairing a save defect. Record those as two different dispositions.

#### Red Flag Diagnostic 1.1: The Unbounded Promise

> **DIAGNOSTIC STATUS:** Answer YES if any major support obligation has no defined behavior, source, owner or support boundary; if an internal proposal is being treated as a player promise; or if the team is planning a change without knowing which existing capabilities it needs to preserve. A YES identifies a gap in the contract, not proof that the commitment is unreasonable.

#### Resolution Protocols for Red Flag 1.1

##### Protocol A: Commitment Reconciliation

Compare the current game, its supported configuration, authoritative product commitments and the team's actual ability to deliver them. If two sources disagree, record the conflict and refer it to the accountable owner instead of quietly selecting the more convenient interpretation.

For each commitment, distinguish:

- **Required outcome:** What players must be able to do or retain.
- **Supported boundary:** Versions, conditions and populations to which the obligation applies.
- **Implementation choice:** How the game currently satisfies it, which may change.
- **Evidence and authority:** The record supporting the obligation and the person who can revise it.
- **Exception path:** How affected players are helped when the required outcome cannot be delivered.

Use the existing feature contract rather than writing a second authoritative description of the mechanic. Link to the [[Game Design/Workbooks & Tools/Production & Maintenance/Feature Design Workbook|Feature Design Workbook]] if that contract needs repair. The support record should explain why the rule matters now.

##### Protocol B: Ownership and Escalation

For each material obligation, identify the person who owns the player-facing outcome, the team responsible for operationally supporting it and the person who authorizes changes to the commitment. Assign a backup. Establish when a reported concern becomes an incident, who receives it and who can authorize containment. Do not assign operational duty to Design merely because a gameplay system is involved.

If there is no owner capable of responding to a critical failure, the support plan is incomplete even if the game works today. Adjust supported scope or arrange capacity before making a broader commitment. Record the decision rather than hiding the gap in a generic list of team responsibilities.

### Step 3: Spec Sheet Entry

```markdown
### Phase 1: Support contract
Supported product / builds / modes:
Intended player experience and protected outcomes:
Commitment / source / population / supported boundary:
Current behavior and evidence limitations:
Explicit non-commitments or conditional commitments:
Decision owner / operational owner / backup:
Escalation and authority:
Unresolved conflicts / next review:
```

## Phase 2: Prioritize Work Against Sustainable Capacity

### Step 1: Concept Guardrail

A support backlog can never be a complete representation of the game's needs if every item is assigned only an implementation cost. Verification, communication, release preparation, incident response, content maintenance, training and tooling are also work. A new feature may create a recurring cost long after the work that delivered it is finished.

A common problem is to schedule all available capacity for planned changes and then treat interruptions as exceptional. When interruptions repeatedly occur, they are no longer exceptional for planning purposes. You may not know the exact incident that will arrive, but you can plan against the team's observed interruption patterns and reserve capacity.

Capacity belongs to disciplines and people, not to a common pool of interchangeable days. If a change requires five days of QA and the team has three, spare Design capacity does not solve it. The team can change scope, timing, available resources or the intended release disposition. It cannot change the arithmetic just by applying a higher priority label.

Read [[Game Design/Live Game Design and Operations/Sustainable Live Production|Sustainable Live Production]] and [[Game Design/Live Game Design and Operations/Live Content Cadence and Roadmaps|Live Content Cadence and Roadmaps]] before setting a recurring cadence.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Choose a planning window comparable to your team's current production process. List actual allocations by discipline, including people committed elsewhere. Do not count unavailable people.
2. Set aside reasonable capacity for interruptions, routine support duties and already-contracted work. Base reserves on known demand where available; record the assumptions otherwise.
3. Categorize remaining items by necessary outcome: contain or repair, maintain, improve or expand, defer or retire. Record severity, breadth, evidence confidence, dependency and reversibility separately.
4. Estimate implementation, verification and launch/support costs by relevant discipline. Identify tasks that cannot start until another task is complete. Include any extra recurring costs.
5. Compare feasible combinations. If required work exceeds capacity, escalate the constraint to the decision owner rather than pretending everything has been scheduled.
6. Select a support plan, define what is not in it, assign responsible owners and state what would reopen the selection.

An ordinal priority score may help organize a long backlog, but do not let an arithmetic score override a confirmed access loss or other hard requirement. A score based on estimated player impact is not proof of value.

#### Phase 2 Capacity Exercise (MW-08)

The fictional team plans one support cycle. The following estimates represent person-days of work in that cycle. Other departments' required capacity is assumed separately confirmed for this paper exercise; in your project, list any limiting role rather than excluding it.

| **Allocation** | **Design** | **Engineering** | **QA** |
|---|---:|---:|---:|
| Available allocation | 15 | 14 | 12 |
| Reserved interruption capacity | 3 | 4 | 3 |
| Available for planned work | 12 | 10 | 9 |

The team estimates these packages, including the expected verification effort:

| **Package** | **D** | **E** | **QA** |
|---|---:|---:|---:|
| R: Stop badge loss and prepare verified restore | 3 | 4 | 4 |
| M: Maintain announced patrol rotation using existing content | 2 | 1 | 2 |
| A: One additional patrol using supported rules | 4 | 3 | 2 |
| B: Improve an unreadable cue using existing cue system | 2 | 2 | 1 |
| C: New patrol family with a new rule and authoring pathway | 5 | 5 | 4 |

Required packages R and M cost (5, 5, 6). Subtracting them from planned capacity leaves (7, 5, 3). Package B is supported by a completed fictional investigation identifying an interaction readability deficit, but it is not a confirmed access-blocking incident. The optional patrol A is a small addition that doesn't introduce a new rule. Package C introduces an additional supported rule and authoring obligation.

Before reading the worked solution, decide which packages are feasible in the planning window. Treat the numbers as estimates, not a promise that all tasks will complete on time.

#### Worked exercise: choose a support portfolio

- R + M + A + B costs (11, 10, 9). It fits the planned limits, leaving (1, 0, 0) planned days and preserving the interruption reserve.
- R + M + C costs (10, 10, 10). It exceeds planned QA capacity by one day, even before considering uncertainty or the new rule's future burden.
- R + M + B costs (7, 7, 7). It leaves (5, 3, 2) planned days. This is an alternative if the repair estimate is especially uncertain or release windows cannot accommodate the full plan.
- Adding C to either A or B doesn't remove C's existing QA shortfall.

For the initial planning decision, authorize R and M, prepare B and make A conditional on the repair and cue verification estimates holding. The discretionary work is not guaranteed to enter the same build. Engineering and QA have no unallocated planned days under the full portfolio; a modest overrun is therefore significant. Do not consume the entire reserve simply to keep A on the original schedule.

Suppose R now requires two extra QA days beyond its estimate. The initial fully loaded plan requires eleven planned QA days rather than nine. Drop A from that cycle to restore the planned limit; B can remain if no further dependencies change. The reserve remains reserved for interruption and recovery. Production and QA may instead decide to spend some of the reserve on the repair if it qualifies under the support policy, with explicit risk acknowledgement. A then needs to be reconsidered, not automatically preserved.

This is why the amount of work you can responsibly promise can be smaller than the amount of work that appears to fit.

#### Account for the recurring cost

Package C is not just a larger version of A. Suppose the new rule adds one Engineering day and two QA days to each of four future rotations. The additional recurring work is four Engineering days and eight QA days across those rotations, before new defects and tooling maintenance. That cost must be compared against future capacity, not hidden inside the one-time implementation estimate. The new rule might still justify that investment, but the decision requires a different argument from "we have time to build it once."

#### Transfer exercise: support without a live-content schedule

A strategy game has stable multiplayer and no recurring events. Its small support team is considering a new faction while two known desynchronization defects and a broken accessibility setting await repair. Estimate the continuing combination-testing obligations of the new faction. Can you maintain the new faction after its feature team moves to the next project? What could you simplify before committing to it? Record the existing commitments that the new faction cannot displace without an explicit decision.

#### Red Flag Diagnostic 2.1: The Fully Booked Support Team

> **DIAGNOSTIC STATUS:** Answer YES if required work is displaced by additions without approval, estimates omit verification or future maintenance, capacity is pooled across non-interchangeable roles, or the schedule relies on routinely consuming the incident reserve. A YES means the current plan requires reconsideration before it becomes a commitment.

#### Resolution Protocols for Red Flag 2.1

##### Protocol A: Rebalance the Portfolio

Identify required work and independently committed obligations first. Make the constraints visible by discipline. Compare a smaller coherent addition, a repair-first window, a lower cadence or an authorized capacity increase. Protect the gameplay value of the change instead of arbitrarily cutting the part that happens to be easiest to remove.

Record which work is postponed, why, who owns the decision and what conditions justify reconsideration. If an obligation can't be met by the available team, escalate the gap. Do not silently move it into an indefinite backlog.

##### Protocol B: Reduce Recurring Burden

Inventory the activities that consume capacity repeatedly: reviewing old content for compatibility, changing event configuration, validating localization, investigating known defects and manually correcting state. Identify opportunities to remove unnecessary variation, reuse validated content or improve the authoring workflow.

Test the proposed improvement before claiming recurring savings. A tool that reduces Design effort but creates more QA work may move the bottleneck. Estimate the one-time cost, recurring cost before and after, expected remaining recurrences and dependencies. If a simpler rule gives players the same meaningful decisions at lower ongoing cost, compare it using the [[Game Design/Workbooks & Tools/Cross-Production/Production Design Workbook|Production Design Workbook]]. Keep a maintenance obligation on the new tool or rule where appropriate.

### Step 3: Spec Sheet Entry

```markdown
### Phase 2: Support portfolio
Planning window / capacity assumptions:
Available allocation by discipline:
Reserve and recurring commitments:
Required work / evidence / estimates:
Optional work / value / estimates / future obligations:
Selected portfolio / conditional scope:
Deferred alternatives and displacement:
Dependencies, owners and sequence constraints:
Trigger for replanning:
```

## Phase 3: Protect Existing Player State and Experience

### Step 1: Concept Guardrail

A released rule is part of a player's understanding of the game. A saved state is part of what the player has already done. A support change can affect both, even when the designer intends to change only the future experience.

Consider a patrol that requires ten creature observations. If the requirement becomes fifteen halfway through a patrol, the player may be asked to complete additional work they did not agree to when starting. If a new badge identifier replaces the existing one without preserving ownership, a player can appear to lose an earned accomplishment. Both may be side effects of a technically working update.

Define the **protected outcome** before proposing a migration. A protected outcome is the player-facing condition that should remain true across a supported change. It need not require preserving every old implementation detail. A new equipment system may legitimately change an item's behavior but still preserve ownership, explain changed rules and provide a reasonable path for previously valid loadouts.

Read [[Game Design/Live Game Design and Operations/Feature Rollouts and Compatibility|Feature Rollouts and Compatibility]] and [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration|Data Identity References and Migration]]. Design defines the state and behavior that should survive; Engineering determines what transformations are possible, safe and supported.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. List the rules, data, rewards, access and ongoing activities affected by the proposed change. Trace the downstream consumers of those states.
2. Inventory representative before-states, including old saves, partial progress, new players, returning players, old configurations and supported multiplayer combinations where relevant.
3. For each state, define the expected after-state and player feedback. Distinguish unchanged values, equivalent representation, authorized changes and explicit unsupported cases.
4. Include repeated operations, interrupted migrations, missing evidence and already-consumed or exchanged rewards. If the team cannot establish eligibility reliably, specify an exception path.
5. Identify the rule boundary for activities already in progress. Decide whether they complete under the original revision, migrate safely or must be cancelled and recovered.
6. Review acceptance cases with Engineering, QA and affected owners. Mark unsolved cases as release blockers or documented exceptions according to the decision authority.

#### Phase 3 Audit Table (MW-08)

The fictional defect affects one unique badge awarded for a completed patrol. The old save representation records owned badge identifier FIELD-17; the new schema is expected to represent the same ownership as BADGE-17. The examples below are accepted design requirements for the exercise, not a proposed implementation or a guarantee that all affected records contain sufficient evidence.

| **Before-state** | **Required after-state** |
|---|---|
| Old save owns FIELD-17 | Owns BADGE-17 once; player sees earned badge. |
| Old save does not own FIELD-17; no eligible grant | Does not own BADGE-17. |
| Migrated record already owns BADGE-17 | Ownership remains once after retry. |
| Eligible verified grant exists, badge missing | Restore BADGE-17 once through authorized recovery. |
| Missing or contradictory evidence | Preserve existing state where safe and route for investigation; don't invent ownership. |
| Supported interrupted migration | Resume or recover safely without loss or duplicate grants. |

The expected identity remains the same accomplishment, not two separate rewards. The field names are illustrative. Engineering must establish an authoritative transaction or other safe mechanism appropriate to the game. If old and new identifiers ever represented different accomplishments, the example's mapping would be invalid.

#### Paper exercise: test the recovery policy

Use the following fictional records. Assume the exercise's source records have been verified where stated. Predict the ownership after the authorized restoration process is attempted twice.

| **Record** | **Evidence before restore** | **Expected final ownership** |
|---|---|---|
| P1 | FIELD-17 owned; verified equivalent identity | BADGE-17 owned once |
| P2 | BADGE-17 already owned | BADGE-17 owned once |
| P3 | Neither identifier owned; verified completed grant missing | BADGE-17 owned once |
| P4 | Neither owned; confirmed no eligible grant | Not owned |
| P5 | Neither owned; records incomplete | No automatic grant; investigate |

The expected final count of automatically confirmed owners across these five cases is three, not six. The second restoration attempt should not increase the count. P5 isn't proof that the player failed to earn the badge; it is an unresolved case. If reliable evidence later establishes eligibility, P5 is evaluated through the same policy rather than being permanently excluded simply because the first attempt was inconclusive.

These checks verify the logical requirements on paper. They do not test actual concurrency, transaction durability, storage corruption, account identity or the correctness of an implemented recovery mechanism. Those require independent technical and QA verification.

#### Worked exercise: the active patrol

A separate update proposes a new patrol cue configuration. An existing session began under revision 4 while revision 5 is being released. If the new cue changes what a player can observe, players in the same session must not operate under contradictory rules. For this exercise, the supported design is to capture the patrol revision at session creation and allow existing healthy sessions to finish under revision 4. New eligible sessions use revision 5. If revision 4 is affected by a serious incident, the incident owner needs a separate containment and recovery plan.

Consider a returning player joining a cooperative session on an old client. If that combination is unsupported, identify the barrier before the player spends equipment or loses progress. A clear invitation failure with an actionable update requirement is preferable to apparently successful entry followed by a broken session. The exact feasibility and platform behavior require Engineering and QA review.

#### Transfer exercise: purchased and earned access

A game changes the contents of an equipment bundle. A player who earned an upgrade through gameplay and a player who purchased access to part of the content may have different entitlements. Inventory what was promised and who can authorize a change, with the responsible policy and product owners. Do not assume a substitution is equivalent simply because it has the same gameplay value or price. Record the support and communication requirements alongside the design requirement.

#### Red Flag Diagnostic 3.1: The New-Player-Only Update

> **DIAGNOSTIC STATUS:** Answer YES if acceptance covers only a fresh account or new build, if an existing player's ownership or active progress can be lost without a defined recovery policy, or if incompatible versions can interact without a safe boundary. A YES calls for additional conditions or a narrower release; it does not mean that every historic version can or must be supported forever.

#### Resolution Protocols for Red Flag 3.1

##### Protocol A: Before-and-After State Contract

Record the old state, the operation, the required after-state, feedback and evidence. For each case, decide whether the player should retain, convert, complete, recover or receive a clear unsupported-state explanation. Include no-op and retry cases. Protect related achievements, claims, loadouts and content that consume the state.

Use the [[Game Design/Workbooks & Tools/Pre-Production/Systems Design Workbook|Systems Design Workbook]] if you cannot identify which other rules depend on the changed state. Review affected properties and authoritative ownership with Engineering. QA should derive representative and boundary cases, including failure cases. Do not release a migration based solely on a successful demonstration with an empty save.

##### Protocol B: Compatibility and Exception Boundaries

Define supported version combinations and the rule boundary for in-progress activities. Identify the behavior when a required update, configuration or service is unavailable. Compare a gated rollout, a compatible representation, an intentional migration or a separately authorized retirement of the unsupported configuration.

If the team cannot guarantee the expected outcome for a material population, delay the affected scope, provide a verified safe alternative or escalate the commitment for a decision. Communicate what actually changes. A gate that prevents new exposure doesn't resolve records already affected, so keep the recovery obligation open.

### Step 3: Spec Sheet Entry

```markdown
### Phase 3: State and compatibility contract
Change / affected rules and supported versions:
Protected ownership, progress and experience:
Representative prior state / operation / expected after-state:
Active activity rule boundary:
Unsupported combination / safe behavior:
Retry, interruption and partial-failure requirements:
Recovery and exception policy:
Engineering feasibility / QA cases / unresolved blockers:
Authority for changes to commitments:
```

## Phase 4: Release, Monitor and Recover

### Step 1: Concept Guardrail

A release isn't complete when the change appears in a build. You need to know whether it works for the intended population, whether it breaks protected behavior and what the team will do if it fails.

You also need to know what a rollback means. Returning to old rules may stop new instances of a problem, but it doesn't necessarily undo changes already made to saved data, inventories or progression. Applying an older version to newly migrated data may cause a second problem. The technical owners must verify that a proposed recovery path is supported. Design specifies the player-facing disposition of affected states.

A support plan therefore needs a release decision, a monitoring plan and a recovery plan. These form a contract between the people making the change and the people supporting it. The design team should not be expected to operate deployment infrastructure or improvise data repair in the name of being responsive.

Read [[Game Design/Live Game Design and Operations/Live Incident Triage|Live Incident Triage]], [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation|Rollback Recovery and Compensation]] and [[Game Design/Live Game Design and Operations/Community Feedback and Patch Communication|Community Feedback and Patch Communication]].

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Establish the candidate build, configuration, included scope and approved changes to player-facing rules. Associate each intended change with an acceptance check.
2. Identify protected behavior and compatibility cases from Phase 3. Include negative cases, interrupted operations and the configurations actually supported. Use separate verification records for the implementation and the design experience.
3. Define release conditions and the decision authority. A blocked release is a valid outcome. Record exceptions explicitly; don't let an unresolved requirement become an accidental waiver.
4. Identify which observations the operational team can reliably obtain after deployment. Establish meaningful denominators, comparison windows and what cannot be observed. Avoid confusing missing data with successful results.
5. Define pause, expansion, containment and recovery conditions. Include actions for irreversible or partially applied changes. Identify who can invoke each action.
6. Coordinate accessible player communication, support guidance and the evidence needed to assess reported problems. Do not promise a date or a restoration outcome that has not been authorized.
7. Schedule review work and assign a backup for any monitoring that must continue beyond the normal work window.

#### Phase 4 Readiness Exercise (MW-08)

The fictional team receives a candidate containing package R and the cue improvement B. M remains on the existing validated rotation mechanism. A was deferred because the badge repair exceeded its estimated verification effort. No new patrol family is included.

For the exercise, QA supplies the following hypothetical case results.

| **Acceptance area** | **Result** |
|---|---|
| Old badge identity maps to equivalent ownership | Pass in 12 supplied representative test saves |
| Repeated restore does not duplicate badge | Pass in 8 supplied ordinary retry cases |
| Interruption while writing migrated save | One unresolved failure in 4 supplied fault cases |
| Existing cue readability | Improved in a bounded comparison; no evidence about every configuration |
| Previously earned equipment remains usable | Representative cases passed; unsupported versions gated |
| Monitoring signal for migration failure | Candidate signal verified in test environment; production observation not yet available |

Before continuing, make a release decision. Should the repair and cue change enter a normal update together because most cases passed?

#### Worked exercise: do not average away a blocker

No. The supplied interruption case violates a protected state requirement. A total success percentage would not resolve that contradiction. The candidate is not ready to deliver the affected migration. Determine whether a technically verified containment can prevent new exposure while the repair is corrected. If cue B is independently releasable without the affected migration or other unsafe dependencies, evaluate that separate candidate with QA rather than assuming the two changes can be split at no cost. The existing validated rotation may proceed only if the incident and the rotation are genuinely independent and the designated owners confirm the release conditions.

The next evidence packet in this exercise assumes the migration fault is corrected and independently retested, including interrupted migration and retry cases, and the authorized release decision is made. It is a hypothetical transition, not an assertion about the candidate above.

#### Monitoring exercise: decide whether to expand

After a limited release the team obtains these fictional observations. The denominator represents distinct eligible migration attempts under the monitored revision for this exercise, not all players or all launches.

| **Signal** | **Observed** | **Illustrative response condition** |
|---|---:|---|
| Confirmed earned-badge losses | 0 in 114 reported outcomes | Stop on any confirmed new loss. |
| Migration outcomes not received | 6 of 120 initiated attempts | Investigate incomplete evidence before expansion. |
| Verified duplicate grants | 0 in 114 reported outcomes | Stop on any verified duplicate attributable to the change. |

Only 114 of 120 attempts have reported outcomes, so the observed outcome coverage is 95%. Zero confirmed losses among the observed attempts is not proof that the other six are safe. It is also not proof that the observed sample represents every supported configuration. The missing outcomes may simply reflect a reporting interruption, or they may correspond to precisely the cases that need attention.

The fictional guardrail requires reconciliation of all six missing outcomes before expanding. Hold the current release exposure where technically safe, investigate the missing records, and provide a contact or support route if players experience an issue. If new confirmed loss appears, invoke the approved containment procedure. Do not wait for a statistically significant aggregate reduction in badge ownership before acting on an individually confirmed invariant violation.

For a different change, such as a small camera comfort adjustment, a different comparison and decision threshold may be reasonable. Use evidence appropriate to the consequence of being wrong.

#### Recovery exercise: access versus restoration

A version gate prevents additional players from entering the affected migration, but some may already have lost badges. The incident owner and Engineering have contained future exposure. Design must still specify the restoration requirements, eligibility evidence, fairness and exceptions. QA verifies the recovery behavior, Support needs a way to help unresolved players and the authorized decision owner determines when it is appropriate to communicate the correction. Closing the incident record just because new reports stopped would leave the recovery obligation unresolved.

#### Red Flag Diagnostic 4.1: The Unrecoverable Release

> **DIAGNOSTIC STATUS:** Answer YES if a release requires violating a protected outcome, has no owner for monitoring and containment, assumes rollback restores all saved state, or relies on signals that cannot distinguish missing evidence from successful outcomes. A YES should cause an accountable release review; follow established incident procedures when players are already affected.

#### Resolution Protocols for Red Flag 4.1

##### Protocol A: Release Readiness and Bounded Exposure

Separate readiness to build, readiness to release and readiness to expand. Associate each with its appropriate evidence. If supported, introduce the change to a narrower eligible population first and verify the operational signals and state outcomes before increasing exposure. If staged distribution isn't feasible, compensate with stronger pre-release verification, a smaller scope or a verified safe recovery plan.

Document who approves each decision, which cases block it and which outstanding risks were explicitly accepted. Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Live Iteration Workbook|Live Iteration Workbook]] for investigation of experience regressions; don't duplicate its evidence analysis in this release record.

##### Protocol B: Containment, Recovery and Communication

For each significant failure, separately identify how to stop further harm, restore a safe operating condition, identify affected players, repair verified state and handle unresolved exceptions. Engineering and the operational owners determine the technical mechanisms and their feasibility. Design defines intended outcomes, not ad hoc database operations.

Agree on players' communications with Community, Support and the accountable product owner. Include what changed, known affected conditions, confirmed next steps and where to report a problem. Keep the recovery task open until the agreed evidence supports closure. If compensation or state repair changes another game system, review the downstream consequences before approval.

### Step 3: Spec Sheet Entry

```markdown
### Phase 4: Release and recovery
Candidate build / config / scope / dependencies:
Required acceptance and protected-state cases:
Verification evidence / blockers / authorized exceptions:
Release decision / approver:
Supported rollout or distribution boundary:
Monitoring signal / denominator / window / limitations:
Hold, expand, contain and recover conditions:
Operational owner / backup / communication:
Outstanding affected-player obligations / closure evidence:
```

## Phase 5: Manage the Remaining Product Lifecycle

### Step 1: Concept Guardrail

Support is an investment decision with consequences for players. A successful release doesn't automatically justify the next release of the same size. Likewise, a decrease in new content doesn't necessarily mean the team has abandoned the game. It may mean that development has moved from expansion to maintenance.

Define what support means for this product at its current stage. You might actively add content, maintain a largely complete game, transition particular features to a smaller support model or conclude a service. Distinguish the end of new content production from the end of access. A game that receives no new content can still need compatibility work, customer support or service maintenance. A service-dependent game may face different constraints.

Do not use a decline in engagement alone as the justification for retiring something. Consider player commitments, actual continuing work, technical dependencies, alternatives, costs of preserving access and the interaction with the rest of the game. Business and legal decisions belong to the authorized owners, with information from Design and the affected disciplines.

Read [[Game Design/Live Game Design and Operations/Sunset and Long-Term Access|Sunset and Long-Term Access]]. Plan lifecycle changes before commitments become impossible to honor, not after the people who understand them have already left the team.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Review what was actually delivered and supported over several comparable planning windows. Include interrupted work, defects, verification effort, recurring obligations and postponed work.
2. Compare the resulting experience with intended outcomes. Identify problems needing investigation instead of attributing all observed changes to the support cadence.
3. Inventory the support work that survives if no more features are added. Include existing services, supported data, platform dependencies, required communication and any still-open incident recovery.
4. Identify feasible lifecycle options: continue, reduce scope or cadence, transition to a maintenance model, retire a feature or conclude service. Establish the player impact, prerequisites, authority and remaining obligations of each.
5. Determine what existing access or progress can be preserved. Where a proposed alternative relies on unverified engineering, platform or policy assumptions, record those as feasibility requirements rather than commitments.
6. Agree on the next review and on the conditions that would justify changing the current support scope. Give the authorized owners the evidence they need to make a decision.
7. Create a transition plan before ending a capability. Include affected players, dependencies, support responsibilities, notice and exception handling.

#### Phase 5 Audit Table (MW-08)

After the announced two patrol rotations, the fictional team faces a future allocation of six Design days, four Engineering days and four QA days per comparable cycle. These allocations are hypothetical and no future staffing is guaranteed. It wants to review whether to maintain the existing rotation cadence or reduce it.

The previous comparable plan estimated recurring rotation work at (2, 1, 2), with additional interruption reserve. The team now estimates a base maintenance obligation of (2, 1, 1) per cycle, separate from the rotation, with a reserve of (1, 1, 1). This obligation includes ongoing review of existing content and supported build health; the badge recovery must be closed or separately resourced before this baseline is adequate.

| **Lifecycle option** | **Implication** |
|---|---|
| Continue new patrol additions | Needs discretionary development and verification capacity plus future support. |
| Maintain existing rotation cadence | Costs (2, 1, 2) per cycle in addition to maintenance and reserve. |
| Reduce cadence after commitments are fulfilled | A rotation cycle still costs (2, 1, 2), but some cycles have no rotation change. |
| Retire rotation entirely | Must establish what remains accessible, what happens to active and earned rewards, and what services remain required. |

#### Worked exercise: choose a feasible direction

Reserve and maintenance together cost (3, 2, 2), leaving (3, 2, 2) for other work. Maintaining the existing rotation cadence uses (2, 1, 2), leaving (1, 1, 0) unallocated planned capacity. It fits the estimated limits but leaves no discretionary QA capacity.

Adding even the earlier small patrol A would require (4, 3, 2) beyond that remaining (1, 1, 0), which is not feasible. Retirement isn't automatically justified just because expansion is not feasible. Reducing the cadence after the two announced rotations creates cycles without the recurring rotation cost. In those cycles, (3, 2, 2) remains after reserve and maintenance. The team could choose bounded improvements that fit those limits, if evidence and dependencies justify them.

For this exercise, propose completing the existing announced commitments, then moving to a lower cadence with maintenance and support capacity explicitly retained. Leave the permanent retirement decision open. The team still needs to establish whether the current rotation and reward access can remain usable under the smaller support model. Product leadership must authorize an updated commitment, and Community and Support need to coordinate communication. Don't announce the reduced cadence while the status and scope of the remaining two rotations are unknown.

#### Transition exercise: what happens to the game?

Suppose the team later proposes to stop rotating patrols. Ask what the player experiences on the final day and on a subsequent return.

- Can players complete active patrols under the supported rules?
- Which rewards remain claimable, owned and usable? Is any limited-time claim window an actual existing obligation?
- Can players still access previously owned solo content?
- Is cooperative matchmaking independent of the rotation service?
- Does a local patrol depend on online configuration or an account entitlement?
- Will the game present obsolete tasks or unavailable rewards as if they were still obtainable?
- Who will handle a problem with a previously earned badge after active content production ends?

An archive or fixed rotation might preserve some value at lower recurring cost. Whether those options are actually feasible depends on the service and its dependencies. The team cannot promise an offline fallback simply because solo gameplay exists. Test the dependency, get the responsible owners' approval and establish the actual support boundary first.

#### Transfer exercise: the long-lived finished product

A team has released an adventure game with no ongoing service. It finds that a new operating environment prevents some players from launching a supported build. The support decision is not about designing a new quest. It is about the advertised access, compatibility, feasible correction and the product's support policy. The designer can define protected experience and regression cases; Engineering and responsible platform owners determine the correction. A maintenance update can be successful even when it adds no gameplay content.

#### Red Flag Diagnostic 5.1: The Endless Roadmap

> **DIAGNOSTIC STATUS:** Answer YES if new content is promised without support capacity, if the team assumes an end to content means an end to all obligations, if access changes without a plan for affected states, or if no one has authority to revise a support commitment. A YES requires a lifecycle decision rather than another optimistic roadmap.

#### Resolution Protocols for Red Flag 5.1

##### Protocol A: Requalify the Support Model

Use observed delivery and maintenance demand to reassess the product's support scope. Compare the current model against a lower cadence, smaller changes, supported content reuse or a maintenance-only plan. Identify what each option preserves for players and which commitments would need an authorized change. Account for the work that remains even when development stops.

Set a review trigger that has decision value: repeated capacity misses, a newly unsupported dependency, unresolved state recovery or a significant change in support allocation. An arbitrary engagement target alone is not an adequate closure policy. Connect the results to the [[Game Design/Workbooks & Tools/Post-Mortem/Design Autopsy Workbook|Design Autopsy Workbook]] if you need to extract lessons for future projects.

##### Protocol B: Intentional Transition

Inventory what ends and what remains, including active activity state, access, ownership, dependent systems and support contact routes. Establish the feasible alternatives with Engineering and the appropriate product, platform, legal and policy owners. Protect reasonable player expectations within the authorized product policy, with explicit exceptions and communications.

If an obligation cannot be preserved, don't conceal that outcome behind "maintenance mode." Establish who will approve it, what players need to know, when communication is appropriate and how affected players can receive support. A transition is complete only when the agreed actions and remaining responsibilities have been verified, not when a roadmap item is removed.

### Step 3: Spec Sheet Entry

```markdown
### Phase 5: Lifecycle and transition
Current support model / delivered outcomes:
Recurring demand / actual capacity / outstanding obligations:
Options and effects on player experience:
Selected support scope / conditions / authority:
Preserved access and ownership:
Retired or changed commitments / dependent systems:
Transition feasibility and verification:
Communication / continuing owner / backup:
Next review and decision triggers:
```

## Supporting Worksheet: Release Disposition Card

Use this card when preparing an individual patch or changing the scope of one support cycle. Reference the relevant phase rather than copying every field from the support plan. If the required evidence changes, update the disposition. A release's decision record should distinguish an approval to investigate from an approval to release.

```markdown
### Support release disposition
Decision ID / candidate / support cycle:
Current disposition: Investigate | Prepare | Hold | Release | Contain | Recover | Close
Authorized scope:
Displaced / deferred scope:
Required evidence and blockers:
Protected player states / compatibility cases:
Operational decision owner and backup:
Monitoring / expansion / recovery conditions:
Communication and player-support requirements:
Decision rationale / authority:
Next evidence / review trigger:
```

**Example:** MW-08 release R+B is held while interrupted migration remains a blocker. Rotation M is separately evaluated against the incident dependency. The paper retry cases passed, but this does not override the fault case. QA supplies the next technical verification results, Engineering owns the correction and the product's release authority decides whether to approve the corrected candidate.

## Master Deliverable: The Post-Launch Support Brief

### How to Synthesize Your Results

A support brief is a decision record for the support window or lifecycle stage. It is not a replacement for the backlog, release checklist, incident procedure or feature specifications. It connects those records so that the people making support decisions understand why work matters, how it affects players and whether the team can deliver and maintain it.

Bring the five phase entries together. Share the result with the responsible stakeholders. For a small maintenance patch, the commitment and disposition cards may be enough; for a support transition, more complete records may be essential. Link to validated evidence instead of duplicating large test reports. Record missing evidence in the brief so that nobody mistakes a proposal for an authorized commitment.

```markdown
# [Project] - Post-Launch Support Brief

## Identification
Support decision ID / supported builds / planning window:
Current lifecycle and intended experience:
Accountable product decision owner:
Design / production / engineering / QA / support owners:

## 1. Support contract
Protected commitments / source / supported boundaries:
Affected populations and current health:
Non-commitments / unresolved conflicts:
Operational owners, backups and escalation:

## 2. Support portfolio
Capacity by discipline / reserve / recurring obligations:
Required and approved discretionary scope:
Conditional work and deferred alternatives:
Cost, dependency and continuing-support assumptions:
Replanning trigger:

## 3. State and compatibility
Protected ownership, progress, access and rule boundaries:
Representative before / operation / after cases:
Supported version and configuration behavior:
Unsupported, interrupted and repeated-operation cases:
Confirmed mitigation / recovery / unresolved blockers:

## 4. Release and recovery
Candidate / acceptance evidence / exception authority:
Release decision and accountable owners:
Monitoring signals / comparison windows / limitations:
Containment, expansion, recovery and communication:
Affected-player obligations and closure evidence:

## 5. Lifecycle and transition
Current support scope / capacity and demand review:
Feasible options and proposed disposition:
Preserved and changed commitments / dependencies:
Transition verification / continuing responsibility:
Next review and change triggers:

## Decision and evidence record
Decision / authority / current status:
Alternatives rejected and why:
Evidence references and limitations:
Open obligations / owner / next action:
```

### Worked example: Marsh Warden MW-08

**Identification:** MW-08, fictional released solo and cooperative patrols, current support cycle. Intended player experience: observe creature behavior and make meaningful tool decisions. The product lead authorizes revised player commitments and release scope; specialist owners verify implementation feasibility and readiness.

**Support contract:** Preserve supported patrol access, equivalent field-badge ownership, readable cue behavior and the two announced rotations. New patrol family C is uncommitted. The defect affecting badge identity is reproduced in the supplied fictional case; total affected population is not established. Engineering owns containment and durable recovery implementation; Design owns the protected ownership rule; QA owns verification evidence; Support handles unresolved cases.

**Support portfolio:** Available allocation (15, 14, 12) with reserve (3, 4, 3) gives planned capacity (12, 10, 9). Required R and M cost (5, 5, 6). Initial full portfolio R+M+A+B fits (11, 10, 9), with A conditional. When the repair requires two additional QA days, remove A from the cycle. Remaining R+M+B now costs (7, 7, 9), fits the planned limit and retains the reserve. C remains deferred: R+M+C already exceeds the original planned QA capacity and creates recurring obligations.

**State and compatibility:** FIELD-17 and BADGE-17 represent the same earned badge in the exercise. Preserve verified ownership exactly once; do not grant it to ineligible accounts. P1, P2 and P3 are confirmed owners after the modeled restore, P4 is not eligible and P5 requires evidence. Retry must not duplicate ownership. Healthy existing sessions retain their captured patrol revision; unsupported combinations fail clearly. Actual implementation, fault handling and supported configurations must be verified independently.

**Release and recovery:** R+B candidate is held on the supplied interrupted migration failure. M is evaluated separately, with no assumption that it has no dependency. The subsequent hypothetical release packet is conditional on correction, retest and authorization. Limited rollout yields 114 reported outcomes among 120 initiated attempts; reconcile six missing outcomes before expansion, and invoke containment on any confirmed new badge loss or attributable duplicate. No blanket restoration without verified eligibility. Keep the affected-player recovery obligation open until verified.

**Lifecycle:** After the two announced rotations, review future allocation (6, 4, 4) with base maintenance (2, 1, 1) and reserve (1, 1, 1). Maintaining the cadence fits but leaves no discretionary QA. Recommend reviewing a reduced cadence while retaining maintenance and support, conditional on fulfilling commitments and determining reward access and service dependencies. Do not promise an archive, service retirement date or offline fallback without feasibility and authority.

**Decision and evidence:** This is a completed paper brief, not a completed release. The eligible restoration policy, capacity arithmetic and conditional dispositions can be evaluated using the supplied fictional records. Actual player impact, implementation behavior, monitoring reliability, access dependencies and new support scope remain unverified. The product owner, Production, Engineering, QA, Design and Support must resolve their respective open obligations before the relevant commitments can be closed.

## Connect the support brief to other workbooks

- Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Live Iteration Workbook|Live Iteration Workbook]] for a bounded player concern. Carry into this brief its evidence, decision and monitoring needs, not the entire investigation.
- Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Balance & Tuning Workbook|Balance & Tuning Workbook]] to investigate mechanical relationships before a parameter adjustment enters the support portfolio.
- Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Content Design Workbook|Content Design Workbook]] to establish supported variations and authoring obligations before expanding recurring content.
- Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Late-Production Changes Workbook|Late-Production Changes Workbook]] for a high-risk change late in a candidate's production cycle.
- Use the [[Game Design/Workbooks & Tools/Cross-Production/Design Documentation Workbook|Design Documentation Workbook]] to communicate revised rules and authoritative records to the people maintaining them.
- Use the [[Game Design/Workbooks & Tools/Post-Mortem/Design Autopsy Workbook|Design Autopsy Workbook]] to capture lessons about the shipped design and support decisions without confusing retrospective conclusions with evidence that was available at the time.

## Before you close the support review

- [ ] The support contract identifies the player commitments, supported boundaries and accountable owners.
- [ ] Required work, discretionary work, continuing obligations and interruption capacity have been considered separately.
- [ ] The selected work fits the available capacity by discipline, or an accountable decision explicitly addresses the shortfall.
- [ ] Existing ownership, progress, access and experience have representative compatibility and recovery requirements.
- [ ] Release conditions, decision authority, monitoring, containment and recovery responsibilities are explicit.
- [ ] Deferred work and unresolved player obligations remain visible, with owners and next actions.
- [ ] The next lifecycle review has a clear purpose and any planned transition accounts for affected players and dependencies.

You have finished the support review for now when the team can make and explain the necessary support decisions, resolve open obligations through the appropriate owners and recognize when those decisions need to change. Launching the game, releasing a patch and closing a support review are different milestones. Don't confuse any of them with the end of your responsibility to the players.

Return to the [[Game Design/Workbooks & Tools/Workbook Directory|Workbook Directory]] to choose the next investigation or deliverable.
