---
{"dg-publish":true,"permalink":"/game-design/workbooks-and-tools/production-and-maintenance/late-production-design-and-change-management-workbook/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Project Wayfarer and its production records are fictional teaching examples. The estimates, constraints and observations are supplied for practice, not evidence from an actual studio.

## How to Use This Workbook

### 1. Purpose & Mindset: Change an Established Game Responsibly

A feature that seemed fine six months ago is now causing problems in an integrated build. The designer has an idea that could improve it, but the levels are authored, the interface is localized and QA has already tested the current behavior.

Should the team make the change?

The answer depends on more than whether the proposed design is better. You need to understand the problem, the work that depends on the current design and what the team can responsibly deliver before release.

Late production doesn't mean design stops. It means the consequences of a decision increasingly extend beyond the feature you're changing.

- **Establish the Current Commitment:** Identify the actual rules, release conditions and remaining work.
- **Justify the Intervention:** Determine what player problem needs solving and whether the evidence supports a change.
- **Protect Existing Work:** Identify which dependencies and acceptance results a change could invalidate.
- **Close the Change:** Establish what needs to be verified, communicated and maintained.

Read [[Game Design/Game Design Production and Collaboration/Managing Design Changes|Managing Design Changes]] for the surrounding production practice. Use the [[Game Design/Workbooks & Tools/Cross-Production/Production-Conscious Game Design Workbook|Production-Conscious Game Design Workbook]] when investigating alternative designs to solve a production constraint. This workbook concentrates on decisions made after substantial commitments already exist.

### 2. Prerequisites: What to Bring to This Session

- **An Established Experience:** A known build, configuration and approved behavior.
- **A Change Request:** A proposed improvement, reported defect or newly discovered requirement.
- **Available Evidence:** Reproduction steps, observations, acceptance results or documented obligations.
- **Production Commitments:** Remaining work, milestone conditions, supported configurations and affected owners.
- **Capacity and Dependencies:** Estimates from the people responsible for the work, including integration and verification.
- **Decision Authority:** Identify who can approve a design change, alter commitments and authorize release.

If you don't have a project at this stage, use the fictional records supplied throughout the workbook. For a solo project, substitute your own remaining time and release obligations for departmental capacity. Don't treat the absence of a department as the absence of its work.

### 3. The 3-Step Micro-Framework

1. **Concept Guardrail:** Read & Understand. Establish the decision the phase supports.
2. **Stress-Test Audit:** Analyze & Evaluate. Inspect the supplied evidence, identify Red Flag Diagnostics and choose a resolution.
3. **Spec Sheet Entry:** Extract & Document. Transfer supported findings, decisions and open questions into your Late-Production Design Change Brief.

### 4. Protocol: The 3 Late-Production Action Paths

| **Action Path** | **Operational meaning** |
|---|---|
| **A. Change** | Authorize a bounded intervention through the appropriate owners, with capacity, acceptance and recovery conditions. |
| **B. Investigate** | Obtain evidence or resolve a consequential uncertainty before committing to a change. |
| **C. Preserve** | Retain the current behavior, with an explicit disposition of the problem and any remaining obligations. |

These paths describe design decisions, not release authority. Preserving behavior doesn't authorize shipping a known blocker. Investigating doesn't authorize unlimited development. A severe incident or mandatory requirement may need immediate containment or a release hold through the project's established process.

### 5. Recommended Execution Flow

Establish production reality, investigate the need for change, trace dependencies, compare alternatives and validate the selected action. Record your answers before reading the worked interpretations. Revisit earlier entries when new evidence changes their assumptions.

Our persistent example is Project Wayfarer, a cooperative expedition game about preparation, equipment coordination, navigating hazards and extraction. Investigation WF-02 concerns a fictional pre-release candidate. It is separate from the released-version evidence in the [[Game Design/Workbooks & Tools/Production & Maintenance/Player Feedback & Live Iteration Workbook|Player Feedback & Live Iteration Workbook]]; neither packet establishes a real chronology or measured player behavior.

## Quick worksheet: investigate one late-production change

Use this card when a change request arrives. It should help you identify the next decision, not force you to approve or reject a request before the necessary evidence is available.

### Late-production change card

```markdown
- Project / change ID / candidate:
- Current approved behavior / reference:
- Reported problem / evidence / limitations:
- Proposed change / intended player outcome:
- Protected commitments / release obligations:
- Affected work / owners / evidence at risk:
- Remaining capacity / estimate confidence:
- Alternatives, including preserving behavior:
- Next decision / owner / required evidence:
- Acceptance and recovery considerations:
```

**Worked example:** WF-02 concerns extraction readiness. The approved rule requires every active party member to be inside the extraction zone when the extraction interaction is accepted. A report says players cannot tell who is outside. A voting mechanic has been proposed. The immediate decision is whether to investigate the readiness feedback or change extraction eligibility. The report alone doesn't establish that voting is necessary. Review the candidate, reproduce the problem and identify the affected owners before committing to either solution.

## Phase 1: Establish Production Reality

### Step 1: Concept Guardrail

The remaining schedule isn't a pool of interchangeable hours. A designer with available time can't necessarily replace a network engineer or a localization reviewer. A task that takes one hour to implement may require several days to reach a candidate that can be tested.

Establish the production baseline before comparing changes. Separate existing commitments from unallocated capacity, and distinguish an estimate of effort from an estimate of elapsed time.

The date of a milestone doesn't establish readiness. Read [[Game Design/Game Design Production and Collaboration/Milestones and Readiness Gates|Milestones and Readiness Gates]] and [[Game Design/Game Design Production and Collaboration/Development Dependencies and Risk|Development Dependencies and Risk]] for the related concepts.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

Choose one change request. Identify the candidate and the commitments that currently apply. Ask the relevant owners to confirm the remaining work and capacity rather than assume that a task list describes the whole production plan.

| Audit area | What to establish | Warning sign |
|---|---|---|
| Candidate | Build, configuration and approved rule | Feedback from an unidentified build |
| Release conditions | Required outcomes and accountable authority | Date treated as approval |
| Remaining capacity | Available effort by responsibility | One aggregate team estimate |
| Existing commitments | Work already allocated | Existing work silently displaced |
| Dependencies | Required deliverables and sequencing | Implementation estimate treated as delivery date |
| Verification | Evidence and candidate scope | Prior passes assumed transferable |
| Content | Authored uses and supported variants | Only the test map considered |
| External work | Localization, platform or other applicable reviews | External turnaround omitted |
| Uncertainty | Estimate assumptions and unresolved questions | Unknown work recorded as zero |
| Decision ownership | Who can change scope, quality or schedule | Designer assumes unilateral approval |

#### Paper exercise: Calculate the remaining capacity

Project Wayfarer has a fictional candidate C12 and ten working days before a planned release review. The approved extraction rule R2 requires all active party members to be inside the zone when extraction is accepted. For this bounded fixture, party membership is stable, no player disconnects, and all other extraction conditions are satisfied. Other configurations require separate review.

The following estimates are supplied by the fictional responsible owners. Hours are effort within the ten-day window, not a schedule. Existing commitments include required regression and release work; none may be silently removed.

| Responsibility | Available hours | Committed hours |
|---|---:|---:|
| Game design | 40 | 28 |
| Gameplay / network engineering | 48 | 40 |
| UI / UX | 32 | 22 |
| Level design | 24 | 20 |
| Localization | 16 | 12 |
| QA | 48 | 36 |

Calculate the unallocated capacity for each responsibility. Then answer:

1. How many unallocated hours are available in total?
2. Could a proposed change requiring 10 engineering hours fit simply because the total unallocated capacity exceeds 10 hours?
3. Does a change requiring 8 engineering hours and 12 QA hours necessarily fit within the ten-day window?
4. What should happen if the change requires work from an owner not represented in this table?

Record your answers before continuing.

| Responsibility | Unallocated hours |
|---|---:|
| Game design | 12 |
| Gameplay / network engineering | 8 |
| UI / UX | 10 |
| Level design | 4 |
| Localization | 4 |
| QA | 12 |
| Total | 50 |

The total is 50 hours, but the engineering allocation is only 8 hours. A 10-hour engineering request exceeds that allocation by 2 hours. It needs a revised estimate, an alternative, an authorized change to existing commitments or a different delivery plan.

A request using all 8 engineering hours and 12 QA hours fits those two effort limits, but that doesn't prove it can be delivered within the window. QA may need an integrated candidate before it can perform its checks. Other dependencies, availability and uncertainty may prevent completion. Confirm sequencing with the owners.

If an additional responsibility is required, establish its capacity and obligations. Missing information isn't evidence that the work is free.

The ten-day review is a planned decision point, not an authorization to release. Carry these capacities forward into later phases; don't treat them as a commitment to spend all available hours.

#### Red Flag Diagnostic 1.1: The Imaginary Budget

**Condition A: Pooled Capacity.** The proposal fits the total available hours but exceeds the capacity of a required responsibility.

**Condition B: Invisible Displacement.** The proposal fits only by consuming effort already committed to another task, without an approved change to that commitment.

> **Diagnostic status:** If either condition applies, the proposed delivery plan isn't supported by the current baseline. Resolve the constraint or record the investigation before approving the change.

#### Resolution Protocols for Red Flag 1.1

##### Protocol A: The Capacity Reconciliation

Ask each affected owner to confirm available effort, existing commitments, estimate assumptions and required sequencing. Compare the proposed work against the remaining capacity by responsibility. If one exceeds its allocation, identify the actual constraint rather than hiding it in the total.

##### Protocol B: The Commitment Review

Identify the work that would be displaced, its player or release consequence and who can authorize the change. Compare preserving the commitment, reducing the proposed intervention and revising the plan. Don't exchange a required release outcome for an optional improvement without an authorized disposition. See [[Game Design/Game Design Production and Collaboration/Feature Prioritization and Scope Control|Feature Prioritization and Scope Control]].

### Step 3: Spec Sheet Entry

### Phase 1: Production Reality

```markdown
- Project / change ID / candidate / configuration:
- Approved behavior / authoritative reference:
- Planned review / actual readiness conditions:
- Existing commitments / owners:
- Available, committed and unallocated effort by responsibility:
- Dependencies / sequencing / external turnaround:
- Applicable acceptance evidence / limitations:
- Estimate assumptions / unresolved capacity:
- Protected obligations / decision authority:
- Next action / owner / review trigger:
```

Record the baseline even if you don't yet know the cost of the proposed change. Later phases will use it to determine whether the intervention is justified and deliverable.

## Phase 2: Establish the Need for Change

### Step 1: Concept Guardrail

A request for a different mechanic isn't evidence that the current mechanic is wrong. Start with what the player experiences, compare it to the approved behavior and identify the consequence of leaving it unchanged.

A defect is a discrepancy against an applicable requirement. A new requirement changes that commitment. Either can be important enough to warrant late intervention, and either can be too expensive to address in the current candidate. Classification helps identify the work; it doesn't determine priority on its own.

A designer may also discover that the approved requirement itself produces an undesirable experience. Don't defend it simply because it was approved. Establish what the evidence supports, then ask the appropriate owner to reconsider the requirement.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

Record the request in terms of the player's problem before evaluating the requested solution. Separate confirmed observations, interpretations and unresolved questions.

| Audit area | What to establish | Warning sign |
|---|---|---|
| Current contract | Applicable approved rule and revision | Desired behavior presented as existing requirement |
| Observed behavior | Reproducible outcome in a known candidate | Anecdote treated as a confirmed defect |
| Player consequence | Lost progress, confusion, exclusion or other concrete impact | Priority based on how annoying the issue sounds to the designer |
| Scope | Affected situations and known unaffected cases | One fixture generalized to the whole game |
| Frequency | Observed occurrence and sampling limits | Small convenience sample treated as population rate |
| Obligation | Applicable release or accessibility requirements | Optional improvement confused with mandatory outcome |
| Proposed solution | What would actually change | Request accepted without examining alternatives |
| Preservation | Consequence of retaining current behavior | No-change option omitted |
| Urgency | What becomes harder or riskier if deferred | Every improvement treated as urgent |
| Authority | Owner of disposition and release decision | Design waives another responsibility's requirement |

#### Paper exercise: Separate the problem from the request

Continue WF-02 using candidate C12 and rule R2. In this bounded fixture, all other extraction conditions are satisfied and party membership is stable. A party member outside the zone prevents acceptance. The existing approved feedback requirement F1 says the interface must communicate whether the party meets the occupancy condition and identify members who are outside. It does not prescribe voting, a specific icon or a particular screen layout.

The fictional investigation provides the following records. Treat each as a separate piece of evidence.

| ID | Record |
|---|---|
| E1 | In a QA fixture with three active members, two inside and one outside, extraction is correctly rejected. The interface displays a generic unavailable message without identifying the outside member. |
| E2 | When the third member enters, extraction is accepted on interaction. QA reproduces both states in C12. |
| E3 | In six facilitated sessions with distinct three-person parties, four parties ask why extraction is unavailable while a member is outside. Two of those four ask for help identifying the member. These sessions are exploratory, not a representative sample. |
| E4 | A designer proposes majority voting, allowing extraction with two of three members inside if two approve. The proposal doesn't specify what happens to the remaining member or their rewards. |
| E5 | A release owner confirms that F1 is an applicable acceptance requirement. No exception has been authorized. |

Before reading the interpretation, write down:

1. Which observations establish a discrepancy against R2 or F1?
2. Is the voting proposal a defect correction or a new requirement?
3. What can you conclude from the six sessions, and what can't you conclude?
4. Could retaining R2 still address the confirmed problem?
5. Can the designer authorize shipping C12 unchanged?

**Worked interpretation**

E1 establishes a feedback discrepancy against F1. The rejection itself agrees with R2. E2 supports the expected acceptance behavior in the tested fixture, not every possible party or network condition. The evidence doesn't establish an extraction eligibility defect.

E3 provides a reason to investigate player understanding. Four of six observed parties asked why extraction was unavailable, and two of those four needed help identifying the outside member. Don't add those groups together or infer that two-thirds of all players will encounter the problem. The observations do not establish that voting would improve cooperation.

E4 changes the approved eligibility rule and introduces unresolved consequences for the remaining member. It is a new requirement, not merely a correction to feedback. Its value needs separate evidence and its dependencies need review.

A feedback correction could preserve R2 while addressing F1. It remains a candidate until its implementation, capacity and acceptance are assessed. Retaining the rule is different from retaining the defective interface.

E5 establishes an outstanding acceptance obligation. The designer cannot declare C12 ready for release simply because the underlying rule works. Resolve the discrepancy or obtain an authorized disposition if project requirements permit one. Until then, the requirement remains unmet.

#### Exercise: Choose the next decision

Compare three possible directions without estimating their costs yet.

| Direction | What it addresses | What remains unresolved |
|---|---|---|
| Correct readiness feedback while retaining R2 | Confirmed F1 discrepancy | Presentation, supported configurations, capacity and verification |
| Replace eligibility with majority voting | A different extraction decision | Player value, remaining member treatment, rewards, dependencies and F1 under the revised contract |
| Retain C12 unchanged | Avoids immediate change work | Known F1 discrepancy and release disposition |

For your own project, record the smallest question that would change your decision. In WF-02, the confirmed discrepancy warrants a bounded correction investigation. Majority voting is not supported as a necessary solution by the current evidence. Preserve it as a separate proposal if there is a credible reason to investigate it later; deferral is not a promise to implement it.

Do not treat the feedback correction as approved for implementation yet. Phase 3 will establish the affected work and Phase 4 will compare feasible alternatives.

#### Red Flag Diagnostic 2.1: The Solution Disguised as a Problem

**Condition A: Requirement Substitution.** A proposed change is labeled a defect even though the current behavior agrees with the applicable rule.

**Condition B: Unjustified Preservation.** The team retains an established design or implementation despite a confirmed unmet requirement, without resolving or explicitly disposing of it through the appropriate authority.

> **Diagnostic status:** If either condition applies, separate the observed problem from the proposed behavior and identify the decision owner before committing to a solution or accepting the current candidate.

#### Resolution Protocols for Red Flag 2.1

##### Protocol A: The Contract Comparison

Write the applicable requirement beside the observed behavior. Identify which parts agree, which disagree and which remain untested. If the proposed solution changes the requirement, document it as a separate decision. Use [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA|Acceptance Criteria and Working with QA]] to establish observable expectations.

##### Protocol B: The Consequence and Disposition Review

Describe the player consequence of changing nothing, the evidence supporting it and the obligations that apply. Compare a correction, a requirement change and preservation. Identify who can approve the next action and what would reopen a deferred proposal. Don't use sunk effort as proof that a design is correct, or a new idea's appeal as proof that it is better.

### Step 3: Spec Sheet Entry

### Phase 2: Need for Change

```markdown
- Change ID / candidate / applicable requirement revisions:
- Observed behavior / reproduction / evidence IDs:
- Player consequence / affected scope / evidence limitations:
- Confirmed discrepancies / behavior that agrees with the contract:
- Proposed new requirements / unresolved consequences:
- Release obligations / current disposition:
- Alternatives, including preserving the rule or current build:
- Evidence needed to change the decision:
- Selected action path / owner / next review:
```

Carry the confirmed F1 discrepancy, the supported R2 behavior and the unresolved voting proposal into the dependency review as distinct records. A correction to one doesn't automatically authorize a change to the other.

## Phase 3: Trace the Blast Radius

### Step 1: Concept Guardrail

A change to a shared rule can invalidate work that isn't part of the feature's implementation. A level designer may have authored an encounter around the original rule. QA may have accepted a particular recovery case. A tutorial may teach a strategy that no longer works.

The blast radius is the set of work, assumptions and evidence that may be affected by a change. Identifying a dependency doesn't mean that it definitely needs rebuilding. It means someone needs to establish whether it remains valid.

Separate direct changes, dependent reviews and confirmed unaffected work. Don't estimate every possible consequence as a certain cost, and don't omit review effort just because the result might be that no change is necessary.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

Start with the approved rule and the proposed difference. Trace each affected deliverable to its owner. Ask what it assumes about the current behavior, what would invalidate it and what evidence could establish that it remains usable.

| Audit area | What to inspect | Warning sign |
|---|---|---|
| Gameplay contract | Eligibility, state transitions and exceptions | Only the successful interaction considered |
| Shared systems | Rewards, objectives, resources and recovery | Related rules assumed independent |
| Authored content | Encounters, placements and scripted assumptions | One test map represents all content |
| Player communication | UI, audio, tutorials and learned strategies | New rule communicated through an old cue |
| Accessibility and localization | Supported inputs, readable states and translated content | Presentation changes assumed free |
| Network behavior | Authority, synchronization and supported party transitions | Local success treated as multiplayer acceptance |
| Persistence | Saved or persistent state where applicable | Compatibility assumed without inspection |
| Verification | Existing cases, fixtures and candidate evidence | Prior acceptance automatically carried forward |
| Delivery | Integration order, owner availability and external turnaround | Review work omitted from estimates |
| Recovery | Reversibility, affected data and candidate restoration | Reverting code assumed to undo every consequence |

#### Paper exercise: Trace two different changes

Continue WF-02. Candidate C12 correctly enforces R2 in the tested fixture but fails feedback requirement F1. Compare two proposals:

- A: Correct the readiness feedback while retaining R2 and F1.
- B: Replace R2 with majority voting, permitting extraction when two of three members are inside and two approve. The revised rule for the remaining member and rewards is unresolved.

The following fictional inventory describes existing work. It is not an exhaustive inventory of a real multiplayer game.

| ID | Existing deliverable | Current dependency |
|---|---|---|
| D1 | Extraction eligibility contract and implementation | Every active member must be inside at acceptance |
| D2 | Readiness interface | Occupancy condition and identity of outside members |
| D3 | Twelve authored extraction encounters | All active members reach the zone before extraction |
| D4 | Reward and recovery contract | Successful extraction currently covers the whole active party |
| D5 | Tutorial and localized interface strings | Players are taught to gather the party; existing unavailable message is generic |
| D6 | Network acceptance fixtures | Server accepts or rejects extraction under R2 |
| D7 | Feedback acceptance fixtures | F1 occupancy and outside-member identification |
| D8 | Expedition inventory sorting | No extraction dependency identified in the supplied inventory |

On paper, draw two columns for proposals A and B. For each deliverable, mark Change, Review or No identified impact. Write the reason beside the mark. If a deliverable contains both changed and unchanged parts, identify those parts rather than treating the entire deliverable as one task.

Record your answer before reading the worked trace.

| Deliverable | A: Feedback correction | B: Majority voting |
|---|---|---|
| D1 | Review: preserve R2 and verify that presentation does not alter acceptance | Change: new eligibility contract and implementation |
| D2 | Change: satisfy F1 | Change: communicate eligibility, votes and unresolved member status |
| D3 | Review: cue availability and representative authored contexts; no geometry change established | Review: all twelve encounters for invalidated gathering assumptions; reauthor only where necessary |
| D4 | Review: verify reward and recovery behavior remains unchanged | Review: resolve remaining member treatment and reward eligibility before approval; contract changes may follow |
| D5 | Change: affected interface strings and localization; review tutorial consistency | Change: affected tutorial and interface content |
| D6 | Review: select R2 regression cases and supported network conditions | Change: new eligibility cases, voting authority and transition coverage |
| D7 | Change: add or revise checks for the F1 discrepancy | Change: revise feedback cases after the new contract is agreed |
| D8 | No identified impact; retain rationale | No identified impact; retain rationale and revisit if a dependency emerges |

This is a review map, not a completed estimate. Proposal A is narrower, but it still needs integration and verification. Proposal B may require changes to D4 and D3, but the inventory doesn't establish that every encounter must be rebuilt or that persistent data definitely changes.

The bounded three-member fixture doesn't establish behavior during disconnects, party membership changes or other supported configurations. Ask the network and design owners which cases apply. Ask the persistence owner whether extraction changes affect stored state. Record unresolved dependencies rather than inventing implementation details.

#### Exercise: Trace delivery and evidence

For proposal A, arrange these deliverables in a feasible dependency order:

- Agreed feedback behavior and supported states.
- Integrated readiness interface and approved localized strings.
- Candidate-specific acceptance and regression results.
- Release disposition.

The feedback contract precedes final implementation and text approval. UI and localization work may overlap where their owners agree on stable inputs. QA can prepare cases before integration but needs the relevant candidate and supported configuration to execute them. Release disposition depends on the applicable evidence and remaining obligations.

For proposal B, the treatment of a member left outside is a prerequisite to final reward, recovery, communication and acceptance requirements. Those owners can investigate alternatives in parallel, but they cannot finalize dependent contracts against an unresolved rule.

Use [[Game Design/Game Design Production and Collaboration/Development Dependencies and Risk|Development Dependencies and Risk]] to distinguish dependency order from a resource-constrained schedule. Use [[Game Design/Game Design Production and Collaboration/Feature Handoff and Release Readiness|Feature Handoff and Release Readiness]] to identify which prior evidence remains applicable to a new candidate.

#### Red Flag Diagnostic 3.1: The Isolated Change

**Condition A: Local Estimate.** The change is estimated only in terms of the feature being edited, without accounting for dependent review, integration or verification.

**Condition B: Inherited Acceptance.** Existing content or test results are treated as accepted under a changed contract without establishing that their assumptions remain valid.

> **Diagnostic status:** If either condition applies, the impact assessment is incomplete. Identify the affected deliverables, their owners and the evidence required before treating the estimate or acceptance as reliable.

#### Resolution Protocols for Red Flag 3.1

##### Protocol A: The Dependency Trace

Start at the changed rule or presentation contract. Follow its dependencies to authored content, shared systems, player communication and acceptance cases. Record the specific assumption, owner and required action for each. Distinguish confirmed changes from reviews and unresolved dependencies.

##### Protocol B: The Evidence Impact Review

Identify which existing acceptance results depend on the changed behavior, candidate or configuration. Ask the responsible owners to establish which results can carry forward, which require targeted regression and which need replacement. Preserve historical evidence with its original scope; don't rewrite a prior pass as a pass against the new rule.

### Step 3: Spec Sheet Entry

### Phase 3: Change Impact

```markdown
- Change ID / candidate / alternative:
- Current contract / proposed difference:
- Directly changed deliverables / owners:
- Dependent deliverables / assumptions / required reviews:
- Confirmed unaffected work / rationale:
- Supported configurations / unresolved dependencies:
- Existing evidence / retained, repeated or replaced checks:
- Required sequencing / integration / external turnaround:
- Recovery and compatibility considerations:
- Estimate inputs / uncertainty / next owner decision:
```

Carry both impact maps into Phase 4. The number of affected deliverables is not a cost estimate. Avoid counting shared integration or verification work twice when combining owner estimates. Obtain effort estimates and sequencing from the responsible owners, including the work required to resolve consequential unknowns.

## Phase 4: Choose the Smallest Effective Change

### Step 1: Concept Guardrail

The smallest effective change is the least disruptive intervention that satisfies the necessary outcome with acceptable risk. It isn't necessarily the smallest code change or the cheapest initial estimate.

Protect the player experience and applicable requirements first. Then compare how much work each credible alternative requires, what it displaces and whether the team can verify it in time.

Don't confuse a promising alternative with an approved solution. A proposal can fit the available effort and still fail to address the problem, or require an integration sequence that doesn't fit the schedule.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

Compare alternatives against the same problem and protected commitments. Include preserving the current behavior, even if preserving the entire candidate is not an acceptable release disposition.

| Audit area | What to establish | Warning sign |
|---|---|---|
| Necessary outcome | Observable problem the change must resolve | Cheapest option selected despite unmet requirement |
| Protected behavior | Rules and player outcomes that must remain | Improvement silently changes another commitment |
| Evidence | Why the intervention should work | Confidence based on preference alone |
| Direct effort | Owner estimates for implementation | Estimate made on behalf of another discipline |
| Dependent effort | Review, integration and verification | Only new implementation counted |
| Capacity | Remaining effort by responsibility | Aggregate hours conceal a shortage |
| Sequencing | Delivery dependencies and review window | Effort treated as elapsed time |
| Displacement | Existing work that must move or be removed | Required work silently cut |
| Uncertainty | Unknowns and conditions for reconsideration | Point estimate presented as guarantee |
| Recovery | How to contain or reverse an unsuccessful change | Revert assumed to authorize release |

#### Paper exercise: Compare the alternatives

Continue WF-02. The fictional owners supply preliminary effort estimates for three implementation alternatives. A fourth direction retains the current candidate. These estimates include the identified direct work, dependent review, integration and targeted verification for the stated scope. They are not commitments or guarantees.

- A: Correct the existing readiness interface to communicate the occupancy condition and identify outside members. Preserve R2 and F1.
- B: Introduce majority voting. The estimates are a provisional lower-bound planning scenario; treatment of the remaining member, rewards and other dependencies remain unresolved.
- C: Replace the generic message with a count of members inside the zone, without identifying who is outside. Preserve R2, but only partially satisfy F1.
- D: Preserve C12 unchanged. No incremental implementation effort is estimated, but the known F1 discrepancy remains and release disposition is required.

| Responsibility | Remaining hours | A | B (provisional) | C |
|---|---:|---:|---:|---:|
| Game design | 12 | 5 | 12 | 3 |
| Gameplay / network engineering | 8 | 6 | 18 | 3 |
| UI / UX | 10 | 7 | 12 | 4 |
| Level design | 4 | 2 | 8 | 1 |
| Localization | 4 | 3 | 6 | 2 |
| QA | 12 | 9 | 20 | 5 |
| Total | 50 | 32 | 76 | 18 |

Calculate the remaining capacity after each proposal. Identify every responsibility that exceeds its allocation. Then answer:

1. Which proposals fit the listed effort limits?
2. Which proposals address the full confirmed F1 discrepancy without changing R2?
3. What work would need to be displaced or added to accommodate B?
4. Does A's apparent fit authorize implementation or release?
5. What does preserving C12 actually mean for the release decision?

Record your answers before reading the interpretation.

| Responsibility | A remaining | B remaining | C remaining |
|---|---:|---:|---:|
| Game design | 7 | 0 | 9 |
| Gameplay / network engineering | 2 | -10 | 5 |
| UI / UX | 3 | -2 | 6 |
| Level design | 2 | -4 | 3 |
| Localization | 1 | -2 | 2 |
| QA | 3 | -8 | 7 |
| Total | 18 | -26 | 32 |

A and C fit the listed effort limits. B exceeds five responsibilities by a combined 26 hours even before resolving its unknowns. That does not mean 26 interchangeable hours would make it deliverable. Identify the specific owners and commitments that would need to change; the supplied packet does not authorize displacing any of them.

C is cheaper than A but leaves the identification requirement unmet. D avoids incremental implementation effort but leaves the confirmed discrepancy unresolved. Neither is a complete correction under F1. B changes eligibility without evidence that voting is necessary, and its revised feedback and reward contracts are unresolved.

A is the preferred candidate for bounded approval, subject to supported-state review, owner confirmation, sequencing and acceptance. It is not yet evidence of a successful correction.

#### Exercise: Stress-test the preferred alternative

The fictional engineering owner now reports that the existing readiness data may need an additional integration task. The six-hour estimate for A could rise by three hours if the investigation confirms that task is necessary. The other estimates are unchanged for this sensitivity exercise.

Calculate the revised engineering requirement and total effort. Does the preferred alternative still fit?

Engineering rises to nine hours against eight available. Total effort rises to 35 hours against 50 available. The total still fits, but the engineering constraint does not. Do not absorb the extra hour into another discipline's allocation.

Ask the engineering owner to resolve the uncertainty. If the extra work is required, compare a narrower implementation that still satisfies F1, an authorized change to commitments, or a revised delivery plan. Don't remove required verification to make the estimate fit.

For the subsequent fictional validation exercise, assume the owner confirms the existing readiness data is sufficient, the additional task is not required, and the original six-hour estimate remains applicable. This is a supplied teaching assumption, not a finding from a real implementation.

#### Exercise: Establish a bounded decision

The fictional owners confirm that the applicable supported-state reviews and integration sequence for A fit the current plan, with no displaced commitments. They authorize implementation of A against R2 and F1, with candidate-specific acceptance and regression required before release disposition.

Record the decision:

- Preserve R2, including rejection while an active member is outside.
- Correct F1 so the interface communicates occupancy readiness and identifies outside members.
- Leave presentation details to the agreed design and UI/UX review; do not require a specific icon or color.
- Do not introduce voting, alter rewards or authorize new eligibility exceptions.
- Retain the original effort estimates and review any forecast that exceeds a responsibility's allocation.
- Hold release disposition until the applicable acceptance and regression evidence is reviewed.
- If the correction fails, investigate or restore the prior candidate as appropriate. Restoring C12 does not resolve its known F1 discrepancy.

The voting proposal remains deferred, not approved for a later release. Reopen it only with a credible player problem, evidence supporting a rule change and an appropriate production opportunity.

#### Red Flag Diagnostic 4.1: The False Economy

**Condition A: Incomplete Correction.** A cheaper intervention is selected even though it does not satisfy the necessary outcome or applicable requirement.

**Condition B: Unfunded Improvement.** A broader intervention is approved without establishing its value, resolving consequential unknowns or accounting for displaced commitments.

> **Diagnostic status:** If either condition applies, the comparison does not yet support the selected change. Reconcile the required outcome and the actual delivery constraints before authorizing implementation.

#### Resolution Protocols for Red Flag 4.1

##### Protocol A: The Minimum Effective Intervention

State the required outcome and protected behavior. Eliminate alternatives that fail those conditions unless an authorized requirement change is explicitly being considered. Compare the remaining alternatives by evidence, effort, dependencies, uncertainty and reversibility. Select the least disruptive credible intervention, not simply the lowest number.

##### Protocol B: The Displacement and Sensitivity Review

Compare owner estimates with unallocated capacity by responsibility. Test a consequential estimate assumption and identify what would happen if it proves wrong. Name any work that must move, the consequence of moving it and the authority required. If the plan cannot be reconciled, narrow the intervention without sacrificing the necessary outcome, investigate, or revise the delivery plan.

### Step 3: Spec Sheet Entry

### Phase 4: Intervention Decision

```markdown
- Change ID / necessary outcome / protected commitments:
- Alternatives / evidence / unresolved assumptions:
- Required outcome satisfied or unmet by each alternative:
- Effort by responsibility / capacity / shortages:
- Sequencing / displaced commitments / authorization:
- Sensitivity scenario / review trigger:
- Selected action / scope / explicit exclusions:
- Decision authority / approval conditions:
- Acceptance, regression and recovery plan:
- Deferred alternatives / evidence required to reopen:
```

Carry the approved scope, protected behavior and acceptance obligations into Phase 5. Implementation approval is not release approval.

## Phase 5: Validate and Close

### Step 1: Concept Guardrail

A late-production change isn't complete when the new behavior appears in a build. Establish whether it solves the problem, preserves the protected behavior and leaves the project in a condition the release owners can accept.

A successful local test doesn't establish release readiness. A failed check doesn't necessarily invalidate every other result. Record the candidate, configuration, requirement and scope of each result so the responsible owners can determine which evidence remains applicable.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

Return to the approved intervention from Phase 4. Compare the delivered behavior to its acceptance conditions and the original player problem. Identify remaining obligations and distinguish feature acceptance from the decision to ship.

| Audit area | What to establish | Warning sign |
|---|---|---|
| Candidate identity | Exact build and configuration tested | Results attached only to a feature name |
| Approved scope | Delivered change and explicit exclusions | Unapproved improvement included in the fix |
| Direct acceptance | Observable requirement and actual outcome | Implementation reported complete without checks |
| Protected behavior | Regression against unchanged rules | New feedback works but eligibility changes |
| Representative coverage | Relevant content and supported configurations | One fixture treated as universal coverage |
| Player understanding | Evidence of the intended experience | Functional correctness treated as proof of comprehension |
| Remaining capacity | Actual effort and forecast by responsibility | Completed work omitted from the forecast |
| Open defects | Impact, owner and authorized disposition | Known failure disappears from status reporting |
| Recovery | Safe restoration or containment and its consequences | Reverting assumed to resolve the original defect |
| Handoff | Current contract, evidence and maintenance ownership | Decision exists only in a conversation |

#### Paper exercise: Review the new candidate

Continue WF-02. The owners authorized alternative A, preserving R2 and correcting F1. The fictional team delivers candidate C13. No voting, reward or eligibility changes were authorized.

The following records are supplied for the exercise. The three-member fixture still assumes stable party membership and all other extraction conditions satisfied.

| ID | Candidate | Observation |
|---|---|---|
| V1 | C13 | Two members inside, one outside: extraction rejected; interface identifies the outside member and communicates not ready. |
| V2 | C13 | All three inside: interface communicates ready; extraction accepted on interaction. |
| V3 | C13 | After readiness is displayed, one member leaves before interaction: extraction rejected correctly, but the interface continues to display ready until the interaction is attempted. |
| V4 | C13 | In the successful fixture, the whole active party receives the expected reward. |
| V5 | C13 | Four distinct unfamiliar parties try the ordinary two-inside, one-outside situation; all identify the outside member without facilitator assistance. The departure transition in V3 is not included. |
| V6 | C12 | Existing acceptance records for other supported configurations and unrelated inventory sorting. Applicability to C13 has not yet been reviewed. |

Write your disposition for each record before reading the interpretation.

V1 and V2 support R2 and F1 at the tested checkpoints. V3 supports the protected rejection behavior but exposes a remaining F1 discrepancy: readiness no longer represents the current occupancy condition, and the departing member is not identified in the stale ready state. This is not a reason to introduce voting. It is a reason to investigate the feedback correction.

V4 supports reward preservation in the tested fixture only. V5 provides encouraging evidence of comprehension in one situation; it does not establish population-level improvement, accessibility or comprehension during transitions. V6 remains historical evidence. The owners must determine applicability and required regression rather than automatically discard or inherit it.

C13 has not met F1. Do not close the change or describe the candidate as ready to ship.

#### Exercise: Reconcile the remaining work

The fictional owners report the following actual effort and forecast to complete the correction and its identified verification. The forecast includes the V3 investigation and applicable remaining reviews; it does not authorize new scope.

| Responsibility | Original unallocated hours | Used | Forecast remaining |
|---|---:|---:|---:|
| Game design | 12 | 4 | 2 |
| Gameplay / network engineering | 8 | 5 | 3 |
| UI / UX | 10 | 6 | 2 |
| Level design | 4 | 2 | 1 |
| Localization | 4 | 2 | 1 |
| QA | 12 | 7 | 5 |
| Total | 50 | 26 | 14 |

Calculate the projected total and remaining margin by responsibility. Compare the result to the original 32-hour estimate.

| Responsibility | Projected total | Remaining margin |
|---|---:|---:|
| Game design | 6 | 6 |
| Gameplay / network engineering | 8 | 0 |
| UI / UX | 8 | 2 |
| Level design | 3 | 1 |
| Localization | 3 | 1 |
| QA | 12 | 0 |
| Total | 40 | 10 |

The forecast rises by eight hours, or 25% relative to the original estimate. It fits the listed effort allocations, but engineering and QA have no remaining margin. The owners must reconfirm sequencing and the review window. Another hour in either responsibility would require reconciliation. The ten hours remaining elsewhere are not a substitute.

#### Exercise: Close the bounded correction

For the next fictional evidence packet, the owners report candidate C14 with the departure feedback corrected. They confirm the remaining work was completed at the forecast above, by responsibility, without displacing commitments. These are supplied teaching records, not predictions or actual studio results.

| ID | Candidate | Observation |
|---|---|---|
| V7 | C14 | QA repeats V1 through V4. All expected outcomes pass, including readiness changing to not ready and identifying the departing member before a subsequent interaction. |
| V8 | C14 | Responsible owners complete the applicable supported-configuration, authored-content, localization and accessibility reviews for the approved correction; no outstanding failures are reported within that scope. |
| V9 | C14 | QA records the evidence applicability review: affected extraction checks are rerun, unrelated inventory sorting evidence is retained with rationale. |
| V10 | C14 | Design and UI owners accept the bounded feedback correction against F1; the release owner records it as no longer an outstanding release issue. Wider release approval is not included in this packet. |

Record the closure of the change, not the release of the game. Preserve C12 and C13 findings with their candidate identities. Link C14 evidence to the unchanged R2 and F1 requirements. Update the implementation and verification records, relevant authoring guidance and maintenance ownership. Do not describe the illustrative interface from earlier exercises as the only acceptable presentation.

V7 establishes the sampled transition outcome, not a measured latency tolerance or continuous correctness under every network condition. V8 is an owner-reported scoped review, not a claim of universal accessibility. V5 remains exploratory comprehension evidence from C13; no new unfamiliar-player study is supplied for C14. If broader comprehension evidence is required, retain that question and assign it an owner.

The majority voting proposal remains deferred. Reopen it only if new evidence supports changing eligibility and the project has an appropriate opportunity to investigate it.

#### Red Flag Diagnostic 5.1: The Premature Closure

**Condition A: Implementation Equals Acceptance.** A change is marked complete because it exists in a candidate, despite missing or failed acceptance evidence.

**Condition B: Acceptance Equals Release.** A bounded feature acceptance is treated as authorization to ship the entire game.

> **Diagnostic status:** If either condition applies, reopen the relevant decision record. Establish the missing evidence or authorized disposition before claiming closure at that level.

#### Resolution Protocols for Red Flag 5.1

##### Protocol A: The Candidate Evidence Review

Compare the approved change and protected behavior to candidate-specific results. Identify failed, untested and retained checks with their scope and owners. Reconcile actual effort and forecast, and review any new constraint before extending work. See [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA|Acceptance Criteria and Working with QA]].

##### Protocol B: The Closure and Handoff Review

Record the decision authority, accepted scope, remaining obligations and evidence references. Update the current documentation without erasing historical results. Assign maintenance and follow-up responsibilities. If restoring a prior candidate is necessary, explicitly retain any unresolved defect from that candidate. See [[Game Design/Workbooks & Tools/Cross-Production/Game Design Documentation Workbook|Game Design Documentation Workbook]] and [[Game Design/Game Design Production and Collaboration/Feature Handoff and Release Readiness|Feature Handoff and Release Readiness]].

### Step 3: Spec Sheet Entry

### Phase 5: Validation and Closure

```markdown
- Change ID / approved scope / candidate / configuration:
- Direct acceptance results / evidence references:
- Protected behavior / regression results:
- Prior evidence retained or replaced / rationale:
- Player understanding evidence / limitations:
- Actual effort / forecast / remaining capacity:
- Outstanding defects / owner / authorized disposition:
- Recovery conditions / remaining obligations:
- Documentation updates / maintenance owner:
- Change acceptance authority / release decision status:
- Follow-up question / owner / review trigger:
```

A closed design change should leave the next person able to understand what changed, why it changed, what was verified and what remains unresolved. Carry these entries into the master Late-Production Design Change Brief.

## Master Deliverable: Late-Production Design Change Brief

Consolidate the five phase entries into one decision record. The brief should let someone who wasn't present for the investigation understand the problem, why the selected intervention was justified, what it cost and what the evidence supports.

Use existing tasks, specifications and acceptance records where they already serve this purpose. Link to the authoritative records rather than creating another independently maintained copy. Update the brief when a decision, forecast or acceptance result changes.

### Full framework

```markdown
# Late-Production Design Change Brief
- Project / change ID / accountable owner:
- Current decision status / candidate / revision:

## 1. Production reality
- Approved contract / authoritative reference:
- Release conditions / planned review:
- Existing commitments / capacity by responsibility:
- Dependencies / estimate assumptions / decision authorities:

## 2. Need for change
- Observed problem / reproduction / evidence:
- Player consequence / scope / limitations:
- Defect, new requirement or unresolved concern:
- Applicable obligations / consequence of preservation:

## 3. Change impact
- Alternatives / proposed differences:
- Direct changes / dependent reviews / owners:
- Unaffected work / rationale:
- Evidence applicability / integration / recovery:

## 4. Intervention decision
- Required outcome / protected behavior:
- Alternatives compared / effort / shortages:
- Selected scope / exclusions / approval:
- Displaced commitments / uncertainty / review triggers:
- Acceptance and regression plan:
- Deferred alternatives / reopening conditions:

## 5. Validation and closure
- Candidate-specific results / failed or untested cases:
- Actual effort / remaining forecast / capacity:
- Acceptance authority / disposition / release status:
- Documentation and maintenance ownership:
- Follow-up / recovery / remaining obligations:

## Decision and evidence index
- Record ID / revision or candidate / decision or finding:
- Authoritative location / owner / applicability:
```

### Lightweight framework

For a small, bounded change, use the following entry in an existing task or decision record. Expand it if the change affects shared rules, significant authored work or release obligations.

```markdown
- Change ID / candidate / owner:
- Problem / evidence / applicable requirement:
- Proposed correction / protected behavior / exclusions:
- Affected work / capacity / sequencing:
- Alternatives / decision / authority:
- Acceptance and regression / recovery conditions:
- Actual outcome / remaining obligations / release status:
- Evidence links / maintenance owner / next review:
```

## Worked example: Project Wayfarer WF-02

The following brief consolidates the fictional records from the five phases. It describes the decision after C14 acceptance, not what the team knew when it first received the request. Preserve the earlier decisions and estimates in the evidence index.

### 1. Production reality

Candidate C12 was under consideration ten working days before a planned release review. R2 requires all active party members to be inside the extraction zone at acceptance. F1 requires readiness feedback to communicate the occupancy condition and identify outside members. The initial fixture assumes stable three-member parties and all other extraction conditions satisfied.

The available effort after existing commitments was 50 hours: design 12, engineering 8, UI/UX 10, level design 4, localization 4 and QA 12. The review date was not release authorization. No existing commitments were available for unilateral displacement.

### 2. Need for change

E1 and E2 establish that R2 works in the tested C12 fixture, while E1 establishes a discrepancy against F1. E3 records four of six exploratory parties asking why extraction is unavailable; two of those four ask for help identifying the outside member. This supports investigation of feedback, not a population estimate or proof that eligibility needs changing.

E4 proposes majority voting with unresolved treatment of a member left outside. It changes R2. E5 establishes F1 as an applicable acceptance obligation without an authorized exception. Retaining R2 is compatible with correcting F1; retaining C12 unchanged leaves the obligation unresolved.

### 3. Change impact

The selected feedback correction requires changes to D2, affected strings in D5 and feedback checks in D7. Review D1, D3, D4 and D6 to preserve eligibility, authored contexts, rewards and network behavior. Review tutorial consistency within D5. D8 inventory sorting has no identified dependency in the supplied inventory.

Majority voting would change eligibility and require review of all twelve authored extraction encounters, reward and recovery rules, tutorial content and network acceptance. The packet does not establish that every encounter needs reauthoring. The remaining-member contract must be resolved before finalizing dependent requirements.

The feedback contract and supported states precede final implementation and text approval. QA can prepare checks in parallel but executes against an integrated candidate. The responsible owners confirmed the applicable scope and sequence before authorizing A.

### 4. Intervention decision

| Alternative | Estimated effort | Disposition |
|---|---:|---|
| A: Full feedback correction | 32h | Approved for bounded implementation after owner review |
| B: Majority voting | At least 76h in provisional scenario | Deferred; five capacity shortages and unresolved requirements |
| C: Readiness count only | 18h | Rejected as a complete correction; F1 identification unmet |
| D: Preserve C12 | No incremental implementation | Not a resolution of F1; release disposition still required |

The approved scope preserves R2, rewards and existing eligibility conditions while correcting F1. Presentation is subject to design and UI/UX review; no specific icon or color is mandated. Voting is excluded.

The engineering sensitivity exercise raised A from six to nine engineering hours, exceeding the eight-hour allocation. The fictional owner subsequently confirmed the extra task was unnecessary for the approved implementation. This resolved that estimate assumption, not every possible future uncertainty.

Implementation approval required candidate-specific acceptance, targeted regression and renewed review if any allocation was exceeded. Restoring C12 remained a possible containment action, but would restore its known F1 discrepancy. No displaced commitments were authorized.

### 5. Validation and closure

C13 passed the ordinary occupancy checkpoints but V3 exposed stale readiness after a member departed. R2 rejection remained correct. V5 showed four unfamiliar parties identifying the outside member in an ordinary fixture, not during departure transitions.

The revised forecast was 40 hours, up from 32. The supplied C14 completion record confirms the work finished within that forecast without displacing commitments. For this worked example, the C14 completion record is taken to confirm actual effort equal to the forecast in each responsibility: 6, 8, 8, 3, 3 and 12 hours respectively, leaving 6, 0, 2, 1, 1 and 0 hours. Engineering and QA had no remaining margin.

V7 records passing repeated checks for V1 through V4 in C14. V8 records scoped owner reviews of supported configurations, authored content, localization and accessibility. V9 records the evidence applicability decision. V10 records acceptance of the bounded correction and removal of F1 as an outstanding release issue.

The correction is accepted. The wider release decision is not supplied. No measured latency tolerance, universal accessibility claim or new C14 unfamiliar-player study is established.

The design owner maintains R2 and F1; the feature documentation maintainer links C14 implementation and acceptance records; QA maintains candidate-specific evidence. These are proposed role assignments for the teaching example, not additional completed actions in the packet. Confirm the actual maintainers before closing a real task.

### Decision and evidence index

| Record | Retain or update | Why |
|---|---|---|
| R2 / F1 | Retain approved requirements | The correction changes implementation, not the contract |
| E1–E3 / C12 | Retain original observations | Establish the initial discrepancy and evidence limits |
| E4 | Retain deferred proposal | Not approved; reopen only with evidence and production opportunity |
| E5 | Link to V10 | Preserve the original obligation and its later disposition |
| D1–D8 | Link impact review | Preserve affected assumptions and review scope |
| Phase 4 approval and estimates | Retain original decision and forecast | Explain the authorized scope and later cost variance |
| V1–V6 / C13 and C12 | Retain candidate-specific findings | Preserve the failed transition and historical evidence |
| V7–V10 / C14 | Link current acceptance and disposition | Establish bounded correction closure |

### Closure communication

A concise handoff might read:

> WF-02 readiness feedback correction accepted in C14 against F1. R2 extraction eligibility remains unchanged. The departure-state discrepancy found in C13 passed its repeated check in C14. Applicable scoped reviews are recorded in V7–V10. The correction used 40 hours against the original 32-hour estimate without displacing commitments. Engineering and QA have no remaining unallocated effort in this window. Majority voting remains deferred. This closes WF-02, not the wider release decision.

## Review your brief

Before handing it off, ask whether another designer, producer or QA owner could identify the current requirement, the evidence that justified intervention, the approved exclusions, the affected work, the actual cost and the remaining release obligations without asking you to reconstruct the decision.

For a solo project, a later reread can expose missing information but is not independent reader verification. For a team, ask an affected reader to use the brief to identify their next action and its evidence. Correct ambiguity rather than adding detail indiscriminately.

Use the [[Game Design/Workbooks & Tools/Cross-Production/Game Design Documentation Workbook|Game Design Documentation Workbook]] to maintain the record and the [[Game Design/Workbooks & Tools/Production & Maintenance/Feature Design & Specification Workbook|Feature Design & Specification Workbook]] when an approved intervention requires a revised feature contract. Use the [[Game Design/Workbooks & Tools/Post-Mortem/Design Autopsy Workbook|Design Autopsy Workbook]] to examine what the investigation revealed about earlier design and production decisions.

The goal isn't to avoid change late in production. It's to make the changes the game needs, understand their consequences and leave the project with a defensible decision and reliable evidence.
