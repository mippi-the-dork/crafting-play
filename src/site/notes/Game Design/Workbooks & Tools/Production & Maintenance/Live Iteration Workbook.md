---
{"dg-publish":true,"permalink":"/game-design/workbooks-and-tools/production-and-maintenance/live-iteration-workbook/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Project Wayfarer and its evidence packets are fictional teaching examples. The calculations describe the supplied records, not measured behavior from a shipped game.

## How to Use This Workbook

### 1. Purpose & Mindset: Investigating the Experience

Your team releases an expedition update. Completion rates fall and players ask for easier enemies. Before changing enemy health, establish whether players are failing encounters, struggling to understand the rules or arriving with different levels of experience.

Feedback identifies experiences worth investigating. It does not necessarily identify their causes. Telemetry describes recorded behavior, but does not explain every reason behind it. Your responsibility is to connect the two to a design question and determine what action the evidence supports.

- **Establish the Baseline:** Compare the same outcome under known rules and eligibility conditions.
- **Understand the Report:** Separate what happened from what the player wants changed.
- **Protect Existing Commitments:** Account for progression, learned strategies and earned rewards.
- **Keep the Decision Reversible:** Establish how you will recognize an unsuccessful intervention.

Read [[Game Design/Live Game Design and Operations/Live Game Design Fundamentals|Live Game Design Fundamentals]] for the surrounding production context. This workbook concentrates on an investigation of an existing player experience rather than the operation of the entire live service. Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Post-Launch Support Workbook|Post-Launch Support Workbook]] to qualify that investigation against the wider support portfolio, continuing obligations and lifecycle decisions.

### 2. Prerequisites: What to Bring to This Session

- **A Released Experience:** A known build and configuration, with a specific player-facing concern.
- **An Intended Outcome:** Describe what players should understand, decide or accomplish.
- **Available Evidence:** Bring feedback, support reports and recorded outcomes, including their limitations.
- **Comparison Windows:** Identify eligibility, version, population and observation period.
- **Existing Commitments:** Record relevant entitlements, progression and public promises.
- **Affected Owners:** Identify who can verify evidence, approve changes, implement them and communicate their consequences.

A small team can use a handful of reproducible reports and manually recorded observations. Don't invent precision when data is unavailable. Engineering and data specialists normally own telemetry implementation and validation; community and support specialists help interpret reports. Design owns the intended experience and contributes to the decision about changing it.

Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Playtesting Workbook|Playtesting Workbook]] when a question requires a controlled playtest. Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Balance & Tuning Workbook|Balance & Tuning Workbook]] when a mechanical relationship needs investigation.

### 3. The 3-Step Micro-Framework

1. **Concept Guardrail:** Read & Understand. Establish what the current phase is meant to prevent.
2. **Stress-Test Audit:** Analyze & Evaluate. Examine the evidence, run the Red Flag Diagnostics and select a resolution.
3. **Spec Sheet Entry:** Extract & Document. Transfer supported findings and open questions into your Live Iteration Brief.

### 4. Protocol: The 3 Live Iteration Action Paths

| **Action Path** | **Operational meaning** |
|---|---|
| **A. Intervene** | Make a bounded change supported by evidence, with protected outcomes and a review plan. |
| **B. Investigate** | Obtain missing evidence or reproduce a disputed behavior before committing to a change. |
| **C. Preserve** | Retain the current rule when the evidence does not justify changing it; record why and what would reopen the decision. |

A confirmed severe incident may require immediate containment before a complete investigation. Follow the team's incident procedure rather than waiting for this workbook to be completed.

### 5. Recommended Execution Flow

Establish the comparison, interpret reports, reconcile evidence, select an intervention and review its consequences. Record your decision before reading each worked solution. Later evidence may invalidate an earlier assumption; revise the record rather than pretending you knew the answer from the beginning.

Our persistent example is **Project Wayfarer**, a fictional cooperative exploration game. Expeditions ask players to navigate hazards, coordinate equipment and reach an extraction point. The intended experience rewards preparation and cooperation rather than requiring every expedition to succeed.

Investigation WF-01 concerns a reported decline in expedition completion after Version B. The team must decide whether to change expedition difficulty. Evidence is supplied in stages. Do not assume later packets are available when making an earlier decision.

## Quick worksheet: investigate one live design concern

```markdown
### Live investigation card
- Project / investigation ID / build and configuration:
- Intended player experience:
- Reported problem / evidence source:
- Eligible population / comparison window / unit:
- Known outcome / missing evidence:
- Suspected cause / competing explanation:
- Existing commitments / protected outcomes:
- Action path / owner / next evidence:
- Review condition / decision:
```

**Using this worksheet:** Keep one investigation ID throughout the workbook. Use Unknown for missing information, Pending for work not yet performed and Not applicable with a reason. Transfer decisions and evidence references into the master brief.

## Phase 1: Establishing the Live Baseline

### Step 1: Concept Guardrail

A baseline is a defined comparison, not simply the previous number on a dashboard. Establish who was eligible, what rules applied, what was counted and when the observation ended.

A completion rate calculated from attempts is not interchangeable with a completion rate calculated from accounts. A player who retries five times can contribute five attempts but only one account. Choose the unit that answers your question and keep it consistent.

Read [[Game Design/Live Game Design and Operations/Live Metrics and Telemetry|Live Metrics and Telemetry]] and [[Game Design/Live Game Design and Operations/Cohorts and Player Segmentation|Cohorts and Player Segmentation]] for measurement and population considerations.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Describe the intended experience and the decision under investigation.
2. Record the versions, eligibility, unit and outcome definition.
3. Calculate the observed outcome using the supplied counts.
4. Identify missing context and at least two competing explanations.
5. Select an action path and state what evidence would change your decision.

#### Phase 1 Audit Table (Wayfarer Evidence Packet WF-E1)

Each row contains 1,000 distinct eligible accounts that started an expedition during a separate seven-day intake window. Each account contributes its first expedition attempt only. Completion means successful extraction within 60 minutes of that attempt starting. Both windows have complete follow-up. The supplied counts are assumed valid for this exercise; population composition and other contextual changes have not yet been supplied.

| Version | Eligible first attempts | Completed | Completion |
|---|---:|---:|---:|
| A | 1,000 | 720 | Calculate |
| B | 1,000 | 530 | Calculate |

Calculate the percentage-point change. Does it establish that enemies became too difficult? What additional evidence would distinguish a change in difficulty from a change in the players attempting expeditions?

#### Worked example

Version A: 720 / 1,000 = 72%. Version B: 530 / 1,000 = 53%. The observed change is -19 percentage points, or approximately -26.4% relative to Version A.

The decline is an observation, not a causal explanation. A change in player composition, equipment access, objective clarity or encounter behavior could contribute. Equal sample sizes do not establish comparable populations.

Choose **B. Investigate**. Request completion broken down by experience at expedition entry, versioned encounter rules, failure reasons and reproducible reports. No difficulty adjustment is justified by this packet alone.

#### Red Flag Diagnostic 1.1: The Moving Baseline

- **Condition A (Undeclared Comparison):** Are you comparing outcomes without recording eligibility, version, unit or observation window?
- **Condition B (Changed Conditions):** Has the audience or opportunity changed without being accounted for?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** to either condition indicates that the investigation needs additional work. Reconstruct the comparison before interpreting the change.

#### Resolution Protocols for Red Flag 1.1

##### Protocol A: The Comparison Contract

Record the numerator, denominator, eligibility, configuration and follow-up window. Reproduce the original measure before introducing another. For WF-E1, retain the first-attempt account definition rather than substituting all attempts.

##### Protocol B: The Context Ledger

List changes in audience, acquisition, rules and measurement separately. Mark each as confirmed, suspected or unknown. The Wayfarer promotion belongs in the ledger; its presence does not establish a causal effect.

### Step 3: Spec Sheet Entry

Record WF-01, the outcome definition, both versions, the observed decline, the missing population context and the investigation decision. The design owner should coordinate with the evidence owners to obtain the next packet. Do not record the suspected cause as a confirmed finding.

```markdown
### Phase 1: Live Baseline
- Investigation ID / intended experience:
- Versions / configurations / intake windows:
- Eligibility / unit / numerator / denominator:
- Follow-up completeness / evidence location:
- Observed outcomes / comparison:
- Context changes / competing explanations:
- Action path / evidence owner / next request:
```

## Phase 2: Interpreting Player Feedback

### Step 1: Concept Guardrail

A player can accurately describe a frustrating experience and incorrectly identify its cause. Treat the report as evidence of the experience, not as a specification for its repair.

Separate the observation, the player's interpretation and the requested solution. A report that says "the enemies are too strong" may describe an encounter that is mechanically difficult, an equipment requirement that was not communicated or a failure to coordinate with teammates.

Read [[Game Design/Live Game Design and Operations/Community Feedback and Patch Communication|Community Feedback and Patch Communication]] for report interpretation and communication responsibilities.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Preserve the original report and identify its source and version where known.
2. Separate observable behavior from interpretation and requested changes.
3. Group reports by the experience described, not simply by the proposed solution.
4. Identify which reports can be reproduced and which require more context.
5. Write a design question for each meaningful group and select an action path.

#### Phase 2 Audit Table (Wayfarer Evidence Packet WF-E2)

The following fictional reports were collected during Version B. They are selected examples, not a representative sample.

| ID | Source | Report |
|---|---|---|
| F1 | Community | "We ran out of supplies before extraction. Reduce enemy health." |
| F2 | Support | "I entered with a starter kit and didn't know we needed hazard protection." |
| F3 | Community | "Our regular group finished three expeditions. Please don't make them easier." |
| F4 | Support | "I equipped protection in the lobby, but couldn't tell whether it was active." |
| F5 | Community | "Everyone hates the new difficulty." |
| F6 | Support | "We reached extraction, but I couldn't find the activation prompt." |

A separate community thread contains 240 comments requesting lower enemy health. The number of distinct authors, their expedition participation and their experience levels are unknown. Do not treat the comment count as 240 affected accounts.

Before consulting the worked example, classify each report. Which reports describe a potentially reproducible problem? Which suggest a solution without establishing the cause? Which evidence would distinguish a preparation problem from a combat difficulty problem?

#### Worked example

| ID | Supported observation or reported experience | Next investigation |
|---|---|---|
| F1 | Reported supply exhaustion; enemy health reduction is a request. | Inspect supply consumption, encounter duration and equipment. |
| F2 | Reported lack of awareness of protection requirements. | Observe first-time preparation and inspect requirement messaging. |
| F3 | One group reports successful completion and a preference for current difficulty. | Preserve the experienced-player perspective; verify broader outcomes separately. |
| F4 | Reported uncertainty about equipment state. | Reproduce lobby feedback and verify authoritative equipment state with QA. |
| F5 | Broad opinion without a specific observable event. | Request concrete examples; do not infer population sentiment. |
| F6 | Reported difficulty locating an extraction interaction. | Reproduce the extraction sequence and inspect prompt visibility. |

The reports suggest at least three distinct investigation paths: preparation comprehension, combat and resource pressure, and extraction usability. Combining them into one difficulty complaint would hide useful distinctions.

Choose **B. Investigate** for the overall difficulty question. Reproduce the specific equipment and extraction reports independently. A confirmed usability defect may justify its own bounded correction even if the difficulty investigation remains unresolved.

The 240 comments justify attention to the concern, not a numerical estimate of its prevalence. Community and support specialists can help identify repeated reports and obtain missing context. Design should explain the intended experience and the questions being investigated, without promising a particular patch.

#### Red Flag Diagnostic 2.1: The Loudest Voice

- **Condition A (Volume as Prevalence):** Are you treating comments or tickets as distinct affected players without verifying their relationship?
- **Condition B (Solution as Diagnosis):** Are you accepting a requested fix as proof of the underlying problem?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** to either condition indicates that the investigation needs additional work. Separate the reported experience from its proposed remedy and establish the limits of the sample.

#### Resolution Protocols for Red Flag 2.1

##### Protocol A: The Report Decomposition

Preserve the report, separate experience, interpretation and request, then formulate a reproducible question. For F1, investigate supply exhaustion rather than assuming enemy health is excessive.

##### Protocol B: The Missing Perspective

Identify which players are absent from the evidence and ask community or research owners for appropriate additional observations. The 240 comments warrant investigation, not a population estimate. Include players who stopped participating as well as those who continued.

### Step 3: Spec Sheet Entry

Record each report ID, the reported experience, the requested solution if any, the competing explanation and the next evidence required. Keep the original reports separate from your conclusions.

For WF-01, record that difficulty reduction is a requested intervention, not an established requirement. Preparation comprehension and extraction usability are separate hypotheses. Assign reproduction and measurement requests to the appropriate owners before proceeding to Phase 3.

```markdown
### Phase 2: Feedback Interpretation
- Report IDs / original source / version:
- Reported experience / interpretation / requested solution:
- Reproduction status / affected conditions:
- Sampling limitations / missing perspectives:
- Design question / competing explanations:
- Action path / owner / next evidence:
```

## Phase 3: Reconciling Evidence

### Step 1: Concept Guardrail

Two accurate measurements can appear to contradict one another because they describe different populations. Before explaining a change in player behavior, establish whether the comparison describes the same opportunities and conditions.

A population-adjusted comparison can help isolate the effect of a changing population mix. It cannot remove every difference between versions or establish causation. Treat qualitative reports as evidence of possible mechanisms and use recorded outcomes to investigate their scope.

Read [[Game Design/Live Game Design and Operations/Cohorts and Player Segmentation|Cohorts and Player Segmentation]] for comparison methods and [[Game Design/Live Game Design and Operations/Live Metrics and Telemetry|Live Metrics and Telemetry]] for measurement contracts.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Verify the outcome definition and the population membership rule before comparing results.
2. Calculate outcomes separately for each relevant group.
3. Compare the observed aggregate with a comparison using fixed population weights.
4. Reconcile the result with reports and reproduced behavior. Distinguish confirmed observations from explanations.
5. Identify what remains unknown and select an action path for each design question.

#### Phase 3 Audit Table (Wayfarer Evidence Packet WF-E3)

The evidence owner supplies the breakdown of the same first attempts from WF-E1. New players have never completed an expedition before the recorded attempt begins; experienced players have completed at least one. Membership is fixed at entry for this comparison.

| Version | New eligible | New completed | Experienced eligible | Experienced completed |
|---|---:|---:|---:|---:|
| A | 200 | 80 | 800 | 640 |
| B | 800 | 360 | 200 | 170 |

Version B coincided with a promotion that introduced expeditions to a wider audience. The encounter owner confirms that enemy health and damage values did not change between A and B. This does not establish that every other encounter condition remained unchanged.

QA reproduces two reports from WF-E2: the lobby does not explain the recommended hazard protection before entry, and the extraction prompt can be obscured by an objective notification. QA does not reproduce a failure to activate equipped protection; the equipment indicator is ambiguous. The supply exhaustion report lacks a replay and remains unresolved.

Calculate each group's completion rate and the aggregate for each version. Then use Version A's population weights for both versions. Explain what this comparison does and does not establish.

#### Worked example

| Measure | A | B | Change (percentage points) |
|---|---:|---:|---:|
| New players | 40% | 45% | +5 |
| Experienced players | 80% | 85% | +5 |
| Observed aggregate | 72% | 53% | -19 |
| Fixed A population mix | 72% | 77% | +5 |

Version A weights are 200 / 1,000 = 20% new and 800 / 1,000 = 80% experienced.

- A: (0.20 × 0.40) + (0.80 × 0.80) = 0.72.
- B: (0.20 × 0.45) + (0.80 × 0.85) = 0.77.

The observed aggregate declined even though completion improved within both defined groups. This reversal is an example of Simpson's paradox. The changing population mix explains why the aggregate and within-group comparisons point in different directions.

The fixed-weight comparison is a descriptive standardization, not an estimate of the causal effect of Version B. Players within each group may differ in equipment, coordination or prior experience. The promotion may have changed those characteristics too.

The observed 53% remains important: it describes the actual audience in Version B. Standardization does not make the experience of the additional new players disappear.

| Question | Evidence-supported decision |
|---|---|
| Should enemy health be reduced? | C. Preserve the current value; no evidence here establishes a health problem. |
| Is preparation information sufficient? | A. Intervene on the reproduced information gap, subject to a bounded release plan. |
| Is extraction interaction discoverable? | A. Intervene on the reproduced prompt obstruction as a separate issue. |
| Is equipment activation broken? | B. Investigate authoritative state and distinguish activation from indicator clarity. |
| Is resource pressure excessive? | B. Investigate supply exhaustion with encounter records and reproducible cases. |

The two reproduced usability problems are actionable without proving that either caused the aggregate decline. Do not bundle their corrections with an enemy health change simply because all three appeared in the same feedback thread.

#### Red Flag Diagnostic 3.1: The Misleading Metric

- **Condition A (Aggregate Substitution):** Does an aggregate conceal relevant differences between populations or opportunities?
- **Condition B (Causal Overreach):** Are you treating a descriptive adjustment or correlation as proof of a design cause?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** to either condition indicates that the investigation needs additional work. Inspect the measurement and competing explanations before committing to a causal claim.

#### Resolution Protocols for Red Flag 3.1

##### Protocol A: The Fixed-Mix Comparison

Calculate group-specific rates and standardize both versions to declared weights. Retain the actual aggregate alongside the adjusted measure. In WF-E3, the 53% observed rate and 77% adjusted rate answer different questions.

##### Protocol B: The Evidence Reconciliation

Create a record of each hypothesis, supporting evidence, contradictory evidence and missing test. A reproduced prompt obstruction supports a usability correction, not a claim that it caused the aggregate decline. Escalate measurement questions to the evidence owner.

### Step 3: Spec Sheet Entry

Record WF-E3, the membership rule, the four group rates, both aggregate rates and the fixed-weight calculation. Preserve the original outcome and the adjusted comparison as separate measures.

For WF-01, retain enemy health pending stronger evidence. Open separate linked design issues for preparation information and extraction prompt obstruction. Record the unresolved equipment and resource questions with their evidence owners. The next phase will select an intervention and define its protected outcomes before release.

```markdown
### Phase 3: Evidence Reconciliation
- Evidence packet / membership rule:
- Group counts / rates / observed aggregate:
- Fixed weights / adjusted rates / calculation:
- Confirmed findings / contradictory evidence:
- Unsupported causal claims / missing tests:
- Decision by question / owner / reopening condition:
```

## Phase 4: Planning the Intervention

### Step 1: Concept Guardrail

A supported design problem is not yet a release plan. Define the smallest coherent change that addresses the problem, the outcomes that must remain intact and the conditions under which the team will stop or reverse the change.

A guardrail is a protected outcome, not another target to maximize. A rollback restores rules or configuration; it may not restore player state. Establish recovery responsibilities before exposing players to a change.

Read [[Game Design/Live Game Design and Operations/Live Experimentation and Guardrails|Live Experimentation and Guardrails]], [[Game Design/Live Game Design and Operations/Feature Rollouts and Compatibility|Feature Rollouts and Compatibility]] and [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation|Rollback Recovery and Compensation]].

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Identify the confirmed problem and write a hypothesis connecting the proposed change to an observable outcome.
2. Compare intervention alternatives, including preserving the current rules.
3. Identify protected player experiences, entitlements and dependencies.
4. Define eligibility, assignment, exposure, measurement and decision criteria before release.
5. Establish stop, rollback and recovery responsibilities. Obtain approval from the relevant owners.

#### Phase 4 Audit Table (Wayfarer Evidence Packet WF-E4)

The team can release one bounded preparation change this cycle. The extraction prompt correction has a separate QA and release record and will not change during this investigation. The following alternatives are available.

| Candidate | Change | Principal concern |
|---|---|---|
| A | Reduce enemy health by 20%. | Changes combat for all players without evidence that health is the problem. |
| B | Display recommended hazard protection and current equipment status before expedition entry. | Must communicate accurate state without blocking valid loadouts. |
| C | Automatically replace equipment with a recommended kit. | Overrides player choices and may alter inventory or entitlement state. |
| D | Preserve the current preparation interface. | Leaves a reproduced information gap unresolved. |

Existing commitments: earned equipment remains owned; valid loadouts remain selectable; players may deliberately accept a hazardous expedition; combat rules and reward eligibility remain unchanged. Equipment state must come from the authoritative source rather than an optimistic interface assumption.

Select a candidate. Define a primary outcome, guardrails and a release plan. Explain why the other candidates are not appropriate for this investigation.

#### Worked example

Select **B. Display preparation information** (candidate B, action path A. Intervene). The hypothesis is that accurate information before entry reduces avoidable preparation mistakes without removing meaningful risk-taking decisions.

Candidate A addresses an unconfirmed cause. Candidate C removes a decision and introduces inventory consequences. Candidate D is an acceptable temporary fallback if the change cannot be released safely, but does not resolve the reproduced problem.

The fictional experiment uses newly eligible, preformed parties whose members have never completed an expedition. Parties are assigned together before seeing the lobby interface, avoiding mixed versions within a party. Each party contributes one first expedition opportunity, including parties that never launch. Assignment remains stable throughout the test; cross-party matchmaking is disabled for this isolated fixture. This restricts the population to which results apply.

| Measure | Definition | Proposed decision criterion |
|---|---|---|
| Primary outcome | Assigned parties that launch with every member carrying valid hazard protection, divided by all assigned parties. | At least +8 percentage points versus concurrent control. |
| Launch guardrail | Assigned parties that launch, divided by all assigned parties. | No decline greater than 3 percentage points. |
| Completion guardrail | Assigned parties that extract successfully within 60 minutes of launch, divided by all assigned parties. | No decline greater than 3 percentage points. |
| Integrity guardrail | Confirmed false equipment-state display, blocked valid loadout or unintended inventory mutation. | Any confirmed occurrence stops new treatment exposure. |

Observe launch within 24 hours of assignment, then allow a complete 60-minute outcome window after launch. Count non-launching parties as not prepared at launch and not completed for these assignment-based measures. Record conditional preparation and completion among launched parties as secondary diagnostics, not replacements for the primary measures.

These numerical thresholds are fictional design decision criteria, not statistically derived sample-size requirements. Before a real experiment, the evidence owner must establish sample size, uncertainty reporting, analysis method and observation requirements. Do not declare success from a point estimate alone.

Release plan:

1. QA verifies valid and invalid equipment states, reconnect behavior, localization, accessibility and unchanged inventory and combat rules.
2. Engineering enables the treatment for a bounded assigned population, with a tested configuration switch to stop new exposure.
3. Evidence owners verify assignment and outcome records before interpretation. Review severe integrity failures immediately; review ordinary outcomes at the predeclared analysis point.
4. If a stop condition occurs, disable the treatment, preserve diagnostic records and verify the previous interface. Investigate any affected player state separately.
5. Community and support communicate the actual preparation improvement and known limitations without promising higher completion or announcing a difficulty reduction.

Design owns the intended information and protected decisions. Engineering owns the implementation and safe configuration transition. QA owns reproduction and verification. Data specialists own measurement integrity and statistical analysis. The release owner authorizes exposure and recovery with the relevant teams.

#### Red Flag Diagnostic 4.1: The Reactive Patch

- **Condition A (Unbounded Intervention):** Does the proposed change affect systems or player decisions beyond the confirmed problem?
- **Condition B (Unprotected Release):** Can the team release without agreed guardrails, stop conditions or recovery responsibilities?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** to either condition indicates that the investigation needs additional work. Bound the intervention and agree on the release and recovery contract before exposure.

#### Resolution Protocols for Red Flag 4.1

##### Protocol A: The Smallest Coherent Change

Compare a bounded correction, a broader rule change and preservation. State the hypothesis and protected decisions for each. In WF-E4, accurate preparation information preserves loadout choice; automatic replacement does not.

##### Protocol B: The Release Contract

Agree on assignment, exposure, primary outcome, guardrails and review conditions before release. Identify who can stop exposure and who can recover affected state. Verify that disabling a configuration does not silently substitute for restoring lost entitlements.

### Step 3: Spec Sheet Entry

Record WF-E4, candidate B, the hypothesis, protected commitments, assignment unit, outcome definitions, thresholds, review window and stop conditions. Record the extraction correction as a separate change held constant during this experiment.

The release decision remains conditional on readiness checks. Phase 5 supplies fictional follow-up results; do not change the criteria after seeing them.

```markdown
### Phase 4: Intervention Plan
- Change ID / hypothesis / candidate:
- Alternatives / disposition:
- Protected choices / commitments / dependencies:
- Assignment / eligibility / exposure / observation window:
- Primary outcome / guardrails / thresholds:
- Readiness / analysis / stop conditions:
- Release authorization / rollback / recovery owners:
```

## Phase 5: Monitoring & Reassessment

### Step 1: Concept Guardrail

A change can improve its intended outcome and still be unsuitable for release. Evaluate the primary outcome alongside the protected outcomes and integrity conditions established before exposure.

Do not redefine success after seeing the results. If a measure turns out to be inadequate, document the limitation and establish a revised investigation. Preserve the original decision record.

Read [[Game Design/Live Game Design and Operations/Live Experimentation and Guardrails|Live Experimentation and Guardrails]] and [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation|Rollback Recovery and Compensation]] for the surrounding release responsibilities.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Verify assignment, exposure, observation windows and measurement integrity.
2. Calculate the primary outcome and each guardrail using the original definitions.
3. Compare the results against the predeclared decision criteria.
4. Separate the release decision from the investigation of why the results occurred.
5. Record the disposition, recovery responsibilities and evidence required to reopen the decision.

#### Phase 5 Audit Table (Wayfarer Evidence Packet WF-E5)

The bounded experiment described in WF-E4 has reached its planned analysis point. All assigned parties have complete follow-up. The evidence owner confirms that assignment records and outcome counts are valid for the exercise. No integrity failures were confirmed during exposure; this is not proof that none occurred.

| Outcome | Control | Treatment |
|---|---:|---:|
| Assigned parties | 1,000 | 1,000 |
| Parties launching within 24 hours | 900 | 840 |
| Parties launching with valid protection for every member | 540 | 660 |
| Parties extracting within 60 minutes of launch | 450 | 460 |
| Confirmed integrity failures | 0 | 0 |

Prepared parties and completed parties are subsets of launched parties; their overlap is not supplied. Do not infer how many prepared parties completed.

Calculate the assignment-based rates and the secondary conditional rates among launched parties. Apply the original decision criteria. Would you retain the treatment, revise it or restore the control interface?

#### Worked example

| Measure | Control | Treatment | Change (percentage points) | Point-estimate criterion |
|---|---:|---:|---:|---|
| Prepared at launch / assigned | 54% | 66% | +12 | Meets |
| Launched / assigned | 90% | 84% | -6 | Misses |
| Completed / assigned | 45% | 46% | +1 | Meets |
| Prepared / launched | 60% | 78.57% | +18.57 | Diagnostic only |
| Completed / launched | 50% | 54.76% | +4.76 | Diagnostic only |

The preparation improvement exceeds the proposed target, but the launch rate declines by more than the permitted three percentage points. The conditional rates look more favorable because they exclude parties that did not launch.

Do not declare the intervention successful. The evidence owner has not supplied uncertainty estimates or a completed statistical analysis. The point estimates alone do not establish the true effect sizes or whether the guardrail breach is statistically conclusive. They do establish that the proposed expansion criteria have not been demonstrated.

For this exercise, choose not to expand exposure and restore the control interface at the end of the bounded test. This is a conservative release decision, not a claim that the treatment has been proven harmful. Verify the configuration transition and preserve the experiment records. No inventory recovery is indicated by the supplied evidence, but support should continue to investigate any credible state-loss reports.

Investigate why fewer parties launched. Did the information make an intentional risk look prohibited? Did players lack access to the recommended equipment? Did the interface add unnecessary friction? Did some parties make an informed decision to postpone an expedition? The counts cannot distinguish these explanations.

A revised candidate might clarify that hazard protection is recommended for the expedition without suggesting that entry is prohibited, if subsequent investigation supports that interpretation. Preserve the requirement to communicate actual equipment state. Test the revised candidate against a concurrent control with a new decision record; do not retroactively relax the launch guardrail.

#### Closing the feedback loop

Community and support can explain that the team tested clearer preparation information, observed a preparation improvement alongside reduced participation, and is reviewing the presentation before wider release. Do not promise a difficulty adjustment, disclose unsupported causal claims or describe the experiment as an unqualified success.

The extraction prompt correction remains a separate issue. The equipment activation and resource pressure investigations remain open until their owners supply sufficient evidence. Completing this experiment does not close those questions.

#### Red Flag Diagnostic 5.1: The Forgotten Commitment

- **Condition A (Moving Success Criteria):** Are you changing denominators, thresholds or protected outcomes after seeing the results?
- **Condition B (Premature Closure):** Are unresolved player concerns, recovery obligations or follow-up owners disappearing when the experiment ends?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** to either condition indicates that the investigation needs additional work. Preserve the original criteria and assign unresolved obligations before closing the investigation.

#### Resolution Protocols for Red Flag 5.1

##### Protocol A: The Original Decision Record

Compare the results against the original criteria before proposing new ones. WF-E5 improves preparation by 12 points but misses the launch guardrail by three points beyond the allowed decline. Record the missing uncertainty analysis and do not expand on the supplied evidence.

##### Protocol B: The Reassessment Ledger

Record the release disposition, outstanding hypotheses, player commitments, responsible owners and reopening conditions. Confirm restoration separately from any state recovery. Keep extraction, equipment activation and resource pressure issues open until their own evidence supports closure.

### Step 3: Spec Sheet Entry

Record WF-E5, the original criteria, the observed rates, the missing uncertainty analysis and the decision not to expand. Assign the release owner responsibility for confirming restoration, the evidence owner responsibility for completing analysis and the design owner responsibility for investigating participation friction.

Keep WF-01 open for reassessment. Preserve enemy health under the current evidence, retain the separate usability issue records and document the conditions that would reopen each decision. A completed experiment is not necessarily a completed design investigation.

```markdown
### Phase 5: Monitoring & Reassessment
- Experiment ID / original decision record:
- Assignment and measurement integrity:
- Outcome rates / uncertainty / guardrail results:
- Release disposition / approval scope:
- Restoration verification / state recovery:
- Player communication / outstanding issues:
- Next evidence / owner / reopening condition:
```

## Supporting Worksheet: Evidence & Commitment Ledger

Use this record when a single concern produces several investigations. Keep the original report accessible and assign each unresolved question its own owner.

```markdown
### Evidence & commitment ledger
| ID | Question / commitment | Evidence / limitation | Status | Owner / next action | Reopening or closure condition |
|---|---|---|---|---|---|
| | | | | | |
```

## Supporting Worksheet: Release Decision Card

Use this card at the release review. Link the original experiment plan rather than replacing its criteria.

```markdown
### Release decision card
- Change / experiment ID / review date:
- Original criteria / evidence location:
- Primary outcome / uncertainty:
- Guardrail results / integrity incidents:
- Decision: Expand / Hold / Revise / Restore
- Scope / rationale / unresolved risks:
- Configuration restoration / verification:
- Player state recovery / support obligations:
- Communication / responsible owner:
- Approval / next review:
```

## Master Deliverable: The Live Iteration Brief

### How to Synthesize Your Results

Consolidate the five phase outputs into one reviewable record. Link authoritative evidence, issue records and release plans rather than duplicating them. A small team may use this brief alone; a larger team can maintain the detailed worksheets with their respective owners.

```markdown
# [Project] - [Concern] Live Iteration Brief
> **Investigation ID:**
> **Owner:**
> **Versions / change ID:**
> **Status:** Investigating / Candidate for test / Bounded exposure / Under revision / Closed

## 1. Live Baseline
- Intended experience / concern:
- Eligibility / unit / versions / observation windows:
- Outcome definition / baseline / evidence limitations:

## 2. Feedback Interpretation
- Report groups / source references:
- Observations / interpretations / requested solutions:
- Reproduction / missing perspectives:

## 3. Evidence Reconciliation
- Population definitions / observed and adjusted outcomes:
- Supported findings / competing explanations:
- Action path by question / remaining uncertainty:

## 4. Intervention Plan
- Candidate / hypothesis / alternatives:
- Protected decisions / commitments / dependencies:
- Assignment / exposure / measurement / decision criteria:
- Readiness / stop / rollback / recovery responsibilities:

## 5. Monitoring & Reassessment
- Outcome and guardrail results / uncertainty:
- Release disposition / approval scope:
- Restoration / recovery / communication:
- Outstanding questions / reopening conditions:

## Decision Record
| ID | Question or commitment | Status / evidence | Owner / next action |
|---|---|---|---|
| | | | |
```

## Worked Example: Wayfarer Live Iteration Brief

| **Field** | **Current record** |
|---|---|
| Investigation | WF-01, expedition completion decline. |
| Baseline | First attempts per eligible account; A 72%, B 53%. |
| Feedback | WF-E2: preparation, equipment state, resource pressure and extraction concerns; prevalence unknown. |
| Population comparison | New 40% to 45%; experienced 80% to 85%; fixed A mix 72% to 77%. |
| Supported findings | Preparation information gap and extraction prompt obstruction reproduced; enemy health and damage unchanged. |
| Candidate | WF-E4: accurate preparation information, preserving loadout choice and inventory. |
| Experiment scope | Newly eligible preformed parties, assigned together; first opportunity per party. |
| Results | Preparation +12 points; launch -6 points; completion +1 point; no confirmed integrity failures. |
| Decision | Do not expand; restore control interface at test end and verify restoration. |
| Limitations | Uncertainty analysis pending; cause of participation decline unknown. Account baseline and party experiment rates are not directly comparable. |
| Owner / next action | Release owner verifies restoration; evidence owner completes analysis; design investigates participation friction. |
| Open commitments | Preserve earned equipment and valid choices; track extraction, activation and resource issues separately. |

## Carry the live investigation between workbooks

Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Feature Design Workbook|Feature Design Workbook]] to define the preparation interface and its authoritative equipment-state dependency. The [[Game Design/Workbooks & Tools/Production & Maintenance/Playtesting Workbook|Playtesting Workbook]] can investigate why parties choose not to launch. If evidence later establishes excessive combat pressure, open a separate linked question using the [[Game Design/Workbooks & Tools/Production & Maintenance/Balance & Tuning Workbook|Balance & Tuning Workbook]] rather than treating the original difficulty request as an approved change.

## Before you close the live investigation

- [ ] The original comparison and measurement definitions remain accessible.
- [ ] Player reports remain distinguishable from interpretations and requests.
- [ ] Population changes and evidence limitations are recorded.
- [ ] Each intervention addresses an identifiable problem and protects existing commitments.
- [ ] Results are evaluated against the original criteria, including negative outcomes.
- [ ] Release disposition, restoration and player state recovery are recorded separately.
- [ ] Outstanding questions have owners and reopening or closure conditions.
- [ ] Player communication reflects the evidence and actual commitments.

The goal is not to respond to every request with a patch. It is to understand the experience well enough to decide what should change, what should remain and what still needs investigation.

Return to the [[Game Design/Workbooks & Tools/Workbook Directory|Workbook Directory]] when a different development question needs its own investigation.
