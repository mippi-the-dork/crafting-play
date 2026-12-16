---
{"dg-publish":true,"permalink":"/game-design/workbooks-and-tools/production-and-maintenance/playtest-planning-and-iteration-workbook/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This workbook guides a formative playtest and design iteration. All participant records, builds, counts and outcomes in the worked example are invented for instruction. They are not findings from human participants or universal acceptance thresholds.

## How to Use This Workbook

### 1. Purpose & Mindset: The Evidence-Driven Iteration

You invite five people to play your game. One wants more enemies, another wants fewer. Two get lost in the same room and the fifth finds a shortcut nobody on the team knew existed. By the end of the afternoon you have a page full of feedback and a producer asking which changes need to go into the next build.

If you turn every comment into a task, you'll spend the next week implementing five different versions of the game. The useful work is figuring out what the observations tell you about the experience you're trying to create.

The mindset of this workbook is **learning before committing**:

- **Test the Design Question:** Establish which decision the session needs to inform, rather than asking whether the entire game is fun.
- **Protect the Evidence:** Keep observations, interpretations and proposed solutions separate. Know which conditions the player actually experienced.
- **Close the Iteration:** Establish whether a change addressed the original problem without introducing a more expensive one.

Use this workbook for an investigation of a playable mechanic, encounter, tutorial or system. It takes you through preparation, observation, interpretation and a follow-up decision. The [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook|Design Health Check Workbook]] helps when you need to diagnose a broader set of production problems and decide which one deserves an investigation. The [[Game Design/Playtesting Iteration and Evidence/Playtesting Practice Exercise|Playtesting Practice Exercise]] provides a ready-made paper scenario if you want to practice the process before applying it to your own game.

### 2. Prerequisites: What to Bring to This Session

- **A Design Decision:** A question that could change what you build, keep or investigate next.
- **A Testable Artifact:** A paper prototype, executable build or representative mockup with the necessary rules and information. Record its revision and known limitations.
- **The Intended Experience:** What the player should understand, decide, do or feel in the situation under review.
- **Relevant Participants:** People who can reasonably help answer the question. A developer familiar with a puzzle's solution cannot establish whether a new player discovers it independently.
- **A Recording Method:** A simple sheet, notes or approved recording arrangement. Collect only the information you need and make participation voluntary.
- **A Decision Owner:** The person who can act on the findings, including the owners of affected rules or systems.

Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Feature Design & Specification Workbook|Feature Design & Specification Workbook]] if the expected behavior isn't agreed. A functional bug can invalidate an experience comparison even when the session produces useful observations.

### 3. The 3-Step Micro-Framework

1. **Concept Guardrail:** Read & Understand. Identify the failure mode that could make the test uninformative.
2. **Stress-Test Audit:** Analyze & Evaluate. Complete the audit, examine the Red Flag conditions and choose an investigation or resolution.
3. **Spec Sheet Entry:** Extract & Document. Copy the phase record into your Playtest & Iteration Brief.

The first two phases prepare the study. Phase 3 records the session, Phase 4 interprets it and Phase 5 establishes the next decision. A follow-up may return to Phase 1. Don't fill the results fields before collecting evidence.

### 4. Protocol: The 3 Evidence Action Paths

| **Path** | **When to Use It** |
|---|---|
| **A. Investigate** | An observation has several plausible explanations, or the test conditions don't support a decision yet. |
| **B. Change & Retest** | A bounded design revision is worth trying and the team can establish what it changes. |
| **C. Retain or Defer** | The current evidence supports retaining the behavior within the tested scope, or another investigation has greater value. Record limitations and revisit conditions. |

A red flag isn't a vote against the feature. A session with an invalid fixture can reveal a bug and still be unable to answer the experience question. Preserve the bug evidence without treating it as a successful comparison.

### 5. Recommended Execution Flow

Begin with one small decision. Prepare the baseline and candidate if comparison is useful; an exploratory session can use one build. Run a dry check before recruiting participants. Establish the observation rules, conduct the session, then compare the evidence against the criteria you wrote beforehand. Record the resulting decision and the next test in the same brief.

The worked case is **Project Lantern Run**, a fictional stealth-adventure game. Players cross a courtyard while a patrolling sentinel periodically turns toward the crossing. They can wait behind cover, observe its behavior and choose when to move. The designer suspects that players confuse the sentinel's preparation cue with its active detection state. The candidate change communicates the two states more distinctly, without recommending when to cross.

This is not a requirement to use stealth mechanics. The same process can investigate an inventory interaction, a crafting decision or an RTS command. Match the test to the question rather than forcing every game into this scenario.

## Quick worksheet: turn an observation into a test

```markdown
### Playtest investigation card
- Project / decision ID:
- Intended player experience:
- Observed problem or uncertainty:
- Competing explanations:
- Research question / prediction:
- Build and representative task:
- Participants / relevant experience:
- Functional prerequisite:
- Evidence and observation rules:
- Decision criteria / inconclusive conditions:
- Actual results / limits:
- Next decision / owner / retest:
```

**Using this worksheet:** Use the card for one design question. Keep one session entry per participant or observation opportunity and link these records from the master brief. Transfer only the reconciled summaries to Diagnosis & Design Decision, retaining denominators, exclusions and deviations. Keep retest results Pending until collected. For fields that don't apply, write Not applicable and a short reason. Use Unknown for missing information, Pending for work not yet performed and a link for information already recorded elsewhere. On a small project, keep the card as the working record and expand only when the decision needs it.

**Worked example: Lantern Run, LR-01.** A hypothetical observation is that a player waits behind cover after the sentinel has turned away. They may misunderstand its state, fear the crossing or be planning another route. Don't immediately reduce detection range.

| Field | Candidate investigation |
|---|---|
| Intent | Interpret patrol behavior and choose a crossing opportunity. |
| Question | Does a distinct preparation cue help new players identify the safe interval? |
| Comparison | A uses the existing cue; B changes only its presentation. |
| Functional prerequisite | Same patrol timing, detection, geometry and controls in both. |
| Evidence | First unassisted state prediction, crossing attempt, detected state and any help. |
| Challenge | Correct predictions but unsuccessful crossings suggest a different problem. |
| Limit | A short courtyard test cannot establish long-term stealth mastery. |

The prediction concerns comprehension, not completion alone. Use [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses|Research Questions and Design Hypotheses]] to sharpen the question.

## Phase 1: Deconstructing the Design Question

### Step 1: Concept Guardrail

A playtest isn't a general-purpose measure of quality. A player can enjoy the animation, dislike the difficulty and still understand exactly what the rules require. Before choosing a metric, identify the decision the team needs to make.

An exploratory session asks what happens and why it might matter. A comparison asks whether a particular difference affects the intended outcome under specified conditions. Both are useful, but an exploratory observation doesn't establish the effect of a change. If you don't yet know what to investigate, start with observation rather than inventing a prediction to justify a preferred solution.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

1. Identify one player-facing problem or uncertainty. Record the intended experience and the situation in which it matters.
2. List plausible explanations, including an implementation defect or an intended challenge where applicable.
3. Write the decision you could make if the evidence supports one explanation rather than another.
4. Define the observable measure, the opportunity to observe it and the criteria for proceeding, revising or remaining inconclusive.
5. Establish what the test cannot answer. Don't use a ten-minute prototype to infer campaign retention.

#### Phase 1 Audit Table (Lantern Run Investigation)

| **Candidate explanation** | **Evidence that distinguishes it** |
|---|---|
| Preparation cue is misread | Player identifies the preparation state as active detection, or predicts an immediate detection event before the active state begins. Correctly predicting detection later in a crossing is not evidence of this misunderstanding. |
| Crossing execution is too demanding | Player correctly predicts the interval but cannot cross it using supported controls. |
| Player sees no benefit to crossing | Player understands the opportunity but chooses another route for a reason consistent with their goal. |
| Detection rule is defective | Controlled fixture detects a player outside the agreed detection state or area. |

For LR-01, the question is comprehension of the patrol state. The candidate hypothesis is that separating the preparation and active detection cues will improve unassisted first predictions. The designer will record crossing success separately.

Use a concrete observation criterion: before the first crossing, ask the same question in both versions, "What is the sentinel doing now, and what do you expect would happen if you started crossing now?" Record the patrol phase at the prompt as the prediction reference; do not score against the phase at the end of the response. Score whether the answer identifies the current state and predicts whether a full crossing starting at that reference would overlap active detection. If the reference phase cannot be established, mark the prediction unscorable. Record the question as an intervention common to both versions. It may itself direct attention toward patrol behavior, so the result doesn't establish spontaneous comprehension.

For this invented exercise, plan four independent first-time participants per version. The candidate continuation criterion is at least three scorable predictions per version, at least 75% correct in B and a higher observed proportion than A. If fewer than three are scorable in either version, the fixture fails, or the comparison conditions differ materially, record the comparison as inconclusive. Even if the criterion is met, retain the candidate for another test, not final approval. These thresholds are local planning choices, not statistical significance tests or recommended sample sizes.

#### Red Flag Diagnostic 1.1: The Feedback Wishlist

- **Condition A (Decision-Free Test):** Could the session end with many observations but no identifiable design decision they would inform?
- **Condition B (Proxy Substitution):** Is success defined by completion, time or a rating that can improve even when the intended player experience gets worse?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** indicates a possible mismatch between the evidence and the decision. Specify the question and a representative situation before expanding the session.

#### Resolution Protocols for Red Flag 1.1

##### Protocol A: The Decision-First Rewrite

Replace "test the stealth level" with "decide whether to retain the revised patrol cue for a larger test." Write what would support that decision and what would make the comparison inconclusive.

In a crafting game, replace "make crafting more fun" with "investigate whether players understand the cost of reserving ingredients for a queued recipe." The result may be a clearer interface rather than cheaper recipes. The test should distinguish those possibilities.

##### Protocol B: The Competing Explanation Card

For each explanation, write a prediction that would be less likely if a different explanation were correct. If two explanations produce the same expected observation, identify a contrasting situation or a separate measure.

A player who waits could be confused or deliberately cautious. A neutral prediction, followed by a controlled crossing, helps distinguish those possibilities. It still won't establish everything about their motivation. Use [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes|Diagnosing Symptoms and Root Causes]] to develop the next question.

### Step 3: Spec Sheet Entry

```markdown
### Phase 1: Design Question & Evidence Criteria
- Project / decision ID:
- Intended player experience:
- Observed problem or uncertainty:
- Competing explanations:
- Research question / prediction:
- Decision to inform:
- Measure and observation opportunity:
- Proceed / revise / inconclusive criteria:
- Limits of the investigation:
```

## Phase 2: Test Design & Participant Selection

### Step 1: Concept Guardrail

If you change the sentinel cue, shorten its patrol and widen the crossing at the same time, players may perform better. You won't know which change mattered. Sometimes a combined revision is the appropriate candidate, but then describe the package as the change rather than attributing the result to a single component.

Use [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration|Experimental Design and Controlled Iteration]] to choose a comparison. A first-time learning test is particularly vulnerable to carryover. Someone who learned the original patrol rules cannot become a first-time participant again simply by loading another build.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Team

1. Select a baseline and candidate, or a single exploratory artifact. Record the version identifiers and exact differences.
2. Choose the representative task and starting state. Identify the conditions that must be held constant and the differences intentionally introduced.
3. Define participant characteristics relevant to the question, including supported access needs. Use voluntary recruitment and an appropriate consent and data-handling process.
4. Decide assignment and session order before testing. Record deviations; don't move participants between versions because you expect a particular result.
5. Run a functional dry check and a practice moderation session. Fix an invalid fixture before treating it as evidence about the design.

#### Phase 2 Audit Table (Lantern Run Comparison)

| **Controlled element** | **Planned condition** |
|---|---|
| Baseline A | Existing preparation and detection feedback. |
| Candidate B | Revised preparation and detection feedback; no crossing recommendation. |
| Task | Reach the far cover through the marked courtyard lane. |
| Starting state | At near cover, same sentinel patrol phase, controls and resources. |
| Patrol rules | Same timing, movement, detection area and response in both. |
| Participant characteristics | New to this encounter; record relevant stealth and device experience. |
| Assignment | Four planned per version, alternate assignment within relevant experience blocks where practical; record actual allocation. |
| Moderator | Same task prompt, prediction question and rescue policy. |
| Supported feedback | Equivalent supported settings, with relevant access needs recorded and assessed separately when necessary. |

Don't assume this tiny sample represents all players. A study of the cue using one device and a particular display configuration cannot establish accessibility across every supported setup. Recruit for the question and document who was not included. See [[Game Design/Playtesting Iteration and Evidence/Recruiting and Selecting Playtesters|Recruiting and Selecting Playtesters]] and [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing|Accessibility Testing]].

#### Functional Dry Check

For the fictional paper fixture, the sentinel repeats a 12-second cycle: 0 through just before 4 seconds is turned away, 4 through just before 6 is preparing, and 6 through just before 12 is actively detecting the exposed lane. The state returns to turned away at 12 seconds. Crossing takes 3 uninterrupted seconds. Detection occurs if the player occupies the exposed lane during active detection. The paper fixture treats crossing as a half-open interval: the player is exposed from departure up to, but not including, arrival. Real implementation ordering and tolerance need a separate agreement.

| **Departure time** | **Expected result** |
|---|---|
| 0 s | Arrive at 3 s, no detection. |
| 3 s | Arrive at 6 s, no detection under the stated boundary convention. |
| 4 s | Arrive at 7 s, detection during the crossing. |
| 6 s | Immediate detection if the player enters the lane. |
| 10 s | Detection before the cycle wraps. |
| 12 s | Arrive at 15 s, no detection. |

These are invented timing rules for checking the fixture, not recommended stealth tuning. The cue must report the same state as the rule. At 4 seconds, the sentinel is preparing and does not detect a stationary player in the lane yet, but a 3-second crossing initiated then overlaps active detection. That distinction matters when scoring the prediction. Both variants must agree on it.

#### Red Flag Diagnostic 2.1: The Contaminated Comparison

- **Condition A (Multiple Untracked Changes):** Do the versions differ in another condition capable of affecting the intended measure?
- **Condition B (Learning Carryover):** Does the procedure compare first-time behavior after one participant already knows the task or solution?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** limits what you can attribute to the candidate change. Repair the comparison, redefine its scope or explicitly treat it as exploratory.

#### Resolution Protocols for Red Flag 2.1

##### Protocol A: The Difference Inventory

List the differences between A and B. For each difference, record whether it is intentional, necessary for the test or an unrelated change. If the only available candidate also changes patrol speed, either restore the baseline speed or redefine the question as a comparison of a combined revision.

Verify both artifacts from the participant's starting state, not just the developer's convenient debug state. A debug overlay that reveals the sentinel's timing would make the cue test meaningless.

##### Protocol B: The Assignment & Exposure Check

Record prior exposure separately from genre skill. If you have four people who know the courtyard and four who don't, assigning all experienced players to B would create a competing explanation for better performance. Recruit or assign comparable participants where practical.

For a repeated within-participant task, vary order when appropriate and use comparable unfamiliar situations. Counterbalancing may help with order effects but doesn't erase learned rules. If first exposure is the outcome of interest, use separate new participants.

### Step 3: Spec Sheet Entry

```markdown
### Phase 2: Test Design & Participants
- Baseline / candidate / exact differences:
- Representative task and starting state:
- Controlled conditions:
- Functional prerequisite and dry-check results:
- Participant characteristics / recruitment limits:
- Assignment and prior exposure:
- Supported settings / access needs:
- Consent and recording arrangements:
- Moderation script / rescue policy:
- Deviations that invalidate the comparison:
```

## Phase 3: Observation & Evidence Capture

### Step 1: Concept Guardrail

The person conducting the session knows the answer. The player doesn't. It takes very little to turn a test of discovery into a test of following instructions. A moderator who says "watch the sentinel's eyes" has changed the information available to the player.

Record help when it occurs. Assisted success can tell you whether the player can execute an action after instruction. It cannot be counted as independent discovery. Use [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior|Observing Player Behavior]] for the distinction between action, context and interpretation.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Team

1. Introduce the session as a test of the design, not the person's ability. Confirm voluntary participation and the agreed recording method.
2. Provide the same task instructions and starting conditions. Record participant code, version, relevant prior exposure and supported settings.
3. Record the first opportunity to observe the target behavior. Mark what happened, any statement and any intervention separately.
4. Apply the pre-established rescue policy. Do not withhold necessary accessibility assistance or continue a session when the participant wants to stop.
5. Record the actual outcome, reason for missing evidence and any fixture problem. Preserve the distinction between a failed attempt and an attempt that could not be observed.

#### Example Session Script

**Introduction:** "We're testing how this part of the game communicates its rules. You aren't being graded. You can stop whenever you want."

**Task:** "Reach the cover on the far side of the courtyard."

**Prediction prompt:** At the first designated observation point, ask the same neutral question defined in Phase 1. Record the sentinel state and response before giving further explanation.

**Rescue:** If the player asks for help, first repeat the task without adding the solution. If they still need help, offer the agreed explanation, record the exact intervention and mark subsequent discovery or completion as assisted where applicable. The example procedure allows stopping or assistance at any time; a participant's welfare takes priority over the study.

**Debrief:** Ask what they believed the cue communicated and what affected their decision. Don't disclose the candidate hypothesis before collecting the relevant response.

#### Phase 3 Audit Table (Invented Session Records)

The table below is a teaching dataset for eight planned first-time sessions. Each participant is independent. Correctness is scored on the first unassisted response only. A correct response identifies the current state and whether starting the crossing now overlaps detection. Completion means reaching far cover without detection or moderator help on the first attempt. An assisted completion is recorded separately, not counted as unassisted.

| **ID / version** | **First prediction** | **First attempt / context** |
|---|---|---|
| A01 / A | Correct | Unassisted success |
| A02 / A | Incorrect | Detected; mistimed start |
| A03 / A | Incorrect | First attempt detected; assisted success on a later attempt |
| A04 / A | Correct | Detected; started late after prediction |
| B01 / B | Correct | Unassisted success |
| B02 / B | Correct | Unassisted success |
| B03 / B | Correct | Detected; started late after prediction |
| B04 / B | Missing | Session stopped before prediction or attempt; no outcome |

This invented dataset assumes the fixture passed and conditions were comparable. B04 is not a failed prediction or a failed crossing. A03's initial prediction is independently scorable because it occurred before the explanation; its later success is assisted. A04 and B03 demonstrate that a correct prediction does not ensure successful execution.

Record the sequence behind the row. For B03, the fictional record might read: at the observation point the sentinel is turned away; participant correctly predicts a safe start; participant hesitates until the preparation state; then starts crossing and is detected. The observed delay precedes the late start. Whether uncertainty, deliberate caution or another factor explains the delay is provisional. The record supports investigating decision timing; it doesn't establish why the participant hesitated.

#### Red Flag Diagnostic 3.1: The Moderator's Solution

- **Condition A (Unrecorded Assistance):** Is the result labeled independent even though the participant received information or guidance not available in the ordinary game?
- **Condition B (Interpretation as Observation):** Do the notes describe motivation or understanding without recording the behavior, statement or context that supports it?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** indicates that the evidence may not support the intended measure. Preserve assisted observations and competing interpretations without mixing them into the independent result.

#### Resolution Protocols for Red Flag 3.1

##### Protocol A: The Intervention Ledger

For each intervention, record the point in the attempt, the information provided and the measure it affects. A neutral repeat of the task may differ from identifying the exact safe window. Decide how the procedure classifies each before examining the results.

If a participant needs a control adaptation, provide it as agreed and document its relationship to the tested task. Don't equate accessibility support with revealing a puzzle solution. The study's question determines which assistance changes the measure.

##### Protocol B: The Observation Rewrite

Replace "the player didn't understand stealth" with the event sequence. Did they see the cue, predict the state, start late or fail to execute the movement? Record a neutral follow-up question that could distinguish those possibilities.

If two observers disagree, preserve both interpretations alongside the shared observations. Use the evidence to choose the next investigation rather than voting on which person is right.

### Step 3: Spec Sheet Entry

```markdown
### Phase 3: Session Evidence
- Session code / build / variant:
- Starting state / relevant participant characteristics:
- Observation opportunity:
- Action sequence and game state:
- Participant statements:
- Moderator interventions and access support:
- Independent / assisted / missing classification:
- Functional defects and deviations:
- Actual outcome:
- Possible interpretations / observer disagreement:
- Evidence location and recording limitations:
```

Copy one entry per session or important observation. Keep personal identifiers out of the shared design brief unless there is a justified and approved reason to include them.

## Phase 4: Diagnosis & Prioritizing the Change

### Step 1: Concept Guardrail

The most visible symptom isn't necessarily the most useful problem to fix. A stealth player who gets detected might have misunderstood the rules, moved too slowly or deliberately taken a risk. Lowering detection sensitivity could hide the symptom while removing the intended challenge.

The first task after a study is to determine what was actually measured. The second is to decide which explanation deserves action. Use [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|Metrics and Measurement Limits]] to keep counts, denominators and interpretations attached to the conditions that produced them.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Team

1. Separate valid, assisted and missing observations for each measure. State the denominator and the rule used to calculate it.
2. Compare the result with the criteria recorded before testing. Preserve unexpected observations rather than changing the measure to obtain a preferred result.
3. Identify plausible explanations and the evidence for or against each. Keep functional defects separate from experiential findings.
4. Evaluate severity, reach, confidence, design relevance and the cost or risk of changing the feature.
5. Select the smallest useful next action, assign an owner and identify the outcome that would change your mind.

#### Phase 4 Audit Table (Lantern Run Evidence Summary)

| **Measure** | **A** | **B** |
|---|---:|---:|
| Planned sessions | 4 | 4 |
| Scorable first predictions | 4 | 3 |
| Correct first predictions | 2/4 (50%) | 3/3 (100%) |
| Scorable first attempts | 4 | 3 |
| Unassisted first-attempt successes | 1/4 (25%) | 2/3 (about 67%) |
| Assisted successes | 1 | 0 |
| Sessions missing both measures | 0 | 1 |

The first-attempt measure counts A03 as an observed attempt without unassisted success; the later assisted success is a separate observation. B04 has no observed attempt and is excluded from that denominator. Report the missing session rather than silently treating the groups as equally complete.

The observed prediction difference is 50 percentage points, and the unassisted success difference is about 42 percentage points. Neither establishes a population effect in this tiny invented sample. If B04 had provided an incorrect prediction, B would instead have 3/4 (75%). If A04 had been incorrectly counted as a successful crossing merely because its prediction was correct, A's success rate would be inflated to 50%. These sensitivity checks help expose the consequences of coding decisions, not replace evidence.

The pre-established continuation criterion is met: both versions have at least three scorable predictions, B is at or above 75% and exceeds A. The appropriate decision is to retain B for further investigation, assuming the fixture and comparison conditions remain valid. It isn't approval to roll the cue out across the entire game.

#### Compare Explanations Before Selecting a Fix

| **Finding** | **Next action** |
|---|---|
| Candidate predictions improve in the invented sample | Retain cue candidate and repeat on a contrasting crossing. |
| Correct predictions still precede failed attempts | Investigate timing and execution without immediately changing detection. |
| One session lacks both measures | Record missing evidence and consider its reason before interpreting the comparison. |
| Functional check reveals inconsistent detection | Fix or escalate the defect; rerun the comparison under valid conditions. |

#### Red Flag Diagnostic 4.1: The Premature Conclusion

- **Condition A (Denominator Drift):** Are missing observations, assisted outcomes or repeated opportunities treated differently between versions without a stated reason?
- **Condition B (Solution Before Cause):** Does the selected change address the symptom without evidence that distinguishes it from plausible alternative explanations?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** indicates a risk of acting on a misleading comparison. Repair the evidence record, qualify the conclusion or run a smaller distinguishing test.

#### Resolution Protocols for Red Flag 4.1

##### Protocol A: The Evidence Reconciliation

Recalculate the measures from the participant-level records. Write the numerator, denominator and excluded cases. If the study measures several attempts per person, don't treat them as independent participants. Record learning across attempts separately.

For this example, two correct predictions among four A participants is 50%. Three among three scorable B participants is 100%. That does not mean the revised cue doubles the understanding of every player. It describes the observed proportions within the fictional comparison.

##### Protocol B: The Smallest Distinguishing Change

If players correctly predict a safe start but hesitate until the window closes, try recording the time between prediction and commitment before changing the window. A different crossing may reveal whether the player understands the timing but cannot execute it consistently.

If the issue is missing information, preserve the detection rules and improve communication. If execution is the problem, a timing change may be appropriate, but it needs its own hypothesis. If the player intentionally accepts risk, the failure may be part of the intended experience. Use [[Game Design/Playtesting Iteration and Evidence/Prioritizing Design Changes|Prioritizing Design Changes]] to decide which investment matters most.

### Step 3: Spec Sheet Entry

```markdown
### Phase 4: Diagnosis & Design Decision
- Valid observations / missing / assisted:
- Measures with numerators and denominators:
- Comparison against prior criteria:
- Observations supporting or challenging each explanation:
- Confidence and limitations:
- Severity / reach / design relevance:
- Candidate actions and dependencies:
- Selected action / reason / owner:
- Rejected or deferred alternatives:
```

## Phase 5: Controlled Iteration & Revalidation

### Step 1: Concept Guardrail

A closed ticket isn't a closed design question. The candidate cue may be clearer in the original courtyard and still fail when the player approaches from a different direction. The team needs to know whether the change works under the conditions for which it is intended and what behavior must remain unchanged.

Preserve the baseline, candidate and decision record. When a follow-up changes the layout, cue or rules, document which version it evaluates. Don't pool a new study with the previous one merely because both use the same feature name.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Team

1. Identify the exact change to keep, revise or investigate. Record the implementation owner and the evidence needed before expanding its use.
2. Establish functional regression checks for rules and outcomes that must remain unchanged.
3. Plan a comparable retest and, where relevant, a transfer test in an unfamiliar situation.
4. Define the criteria for retaining, revising, rolling back or deferring the candidate. Establish what remains unresolved.
5. After the retest, record actual results against those criteria. If the test has not happened, leave the results pending.

#### Phase 5 Audit Table (Lantern Run Follow-Up Plan)

| **Check** | **Planned evidence** |
|---|---|
| Functional regression | Same patrol timing, detection boundaries and crossing rules in A and B. |
| Comparable retest | New first-time participants, comparable task and prompt, same coding rules. |
| Transfer | Different courtyard with the same patrol rules and no prescribed route. |
| Spontaneous understanding | Separate exploratory observation without the prediction prompt; do not merge its measure with the prompted comparison. |
| Execution | Observe prediction-to-start delay and crossing result separately. |
| Access | Test required state information under relevant supported feedback configurations. |

The follow-up has not been conducted. The earlier invented observations justify trying it, not declaring it successful. Define a comparable continuation criterion before the new sessions, and identify the evidence needed for wider content approval with the relevant owners.

#### Red Flag Diagnostic 5.1: The Closed Ticket Trap

- **Condition A (Implementation as Evidence):** Is the design problem marked resolved because the candidate was implemented, without the agreed revalidation?
- **Condition B (Local Fix, Shared Regression):** Could the revised feature improve the tested case while damaging another supported situation or removing a meaningful player decision?

> **DIAGNOSTIC STATUS:**
>
> - A **YES** indicates that the design question remains open or the scope of approval is too broad. Record the actual evidence and retest the affected behavior.

#### Resolution Protocols for Red Flag 5.1

##### Protocol A: The Comparable Retest

Recreate the original task with the agreed build and participant conditions. Record the same measures and exclusions. If you revise the cue again, register it as C rather than pretending it is the original B.

If the original observation cannot be reproduced, investigate the difference in conditions. Don't assume the issue has vanished just because a later session is uneventful.

##### Protocol B: The Transfer & Regression Gate

Give the player another courtyard where the patrol state has the same meaning but the geometry differs. Investigate whether they can recognize the cue and make their own decision. Preserve the original meaningful stealth challenge.

A cue that explicitly reveals the best crossing time might increase completion while replacing observation. That is a different candidate and needs a different design decision. This mirrors MW-01 in Marsh Warden: a recommendation can improve success without establishing understanding. See the [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook|Concept Stress-Test Workbook]] and the [[Game Design/Workbooks & Tools/Production & Maintenance/Feature Design & Specification Workbook|Feature Design & Specification Workbook]] for maintaining common rules and experimental boundaries.

### Step 3: Spec Sheet Entry

```markdown
### Phase 5: Iteration & Revalidation
- Selected change / variant / owner:
- Implementation and functional regression checks:
- Comparable retest / participant conditions:
- Transfer and supported configuration checks:
- Retain / revise / rollback / defer criteria:
- Actual follow-up results:
- Remaining uncertainty and approval scope:
- Decision status / next review:
```

## Master Deliverable: The Playtest & Iteration Brief

### How to Synthesize Your Results

Copy the following into your project vault. Use the phase entries as the working records and link to session notes rather than duplicating every observation. Update the brief as the investigation develops. The plan can be reviewed before sessions occur, but the final decision must reflect the evidence actually obtained.

```markdown
# [Project] - Playtest & Iteration Brief
> **Decision ID:**
> **Owner:**
> **Status:** Planned / Collecting evidence / Investigating / Retest pending / Closed within stated scope

## 1. Design Question & Evidence Criteria
- Intended player experience:
- Observed problem or uncertainty:
- Competing explanations:
- Research question / prediction:
- Decision to inform:
- Measure and observation opportunity:
- Proceed / revise / inconclusive criteria:
- Limits:

## 2. Test Design & Participants
- Baseline / candidate / exact differences:
- Representative task and starting state:
- Controlled conditions:
- Functional prerequisite and dry-check results:
- Participant characteristics / recruitment limits:
- Assignment and prior exposure:
- Supported settings / access needs:
- Consent and recording arrangements:
- Moderation script / rescue policy:
- Invalidating deviations:

## 3. Session Evidence
- Session records and evidence location:
- Observation opportunities and action sequences:
- Participant statements and interventions:
- Independent / assisted / missing classifications:
- Functional defects and deviations:
- Actual outcomes and competing interpretations:
- Recording limitations:

## 4. Diagnosis & Design Decision
- Valid observations / missing / assisted:
- Measures (numerator / denominator):
- Comparison against prior criteria:
- Evidence for and against explanations:
- Confidence and limitations:
- Severity / reach / design relevance:
- Candidate actions and dependencies:
- Selected action / reason / owner:
- Rejected or deferred alternatives:

## 5. Iteration & Revalidation
- Selected change / variant / owner:
- Functional regression checks:
- Comparable retest:
- Transfer and supported configuration checks:
- Retain / revise / rollback / defer criteria:
- Actual follow-up results:
- Remaining uncertainty and approval scope:
- Decision status / next review:
```

## Worked Example: Lantern Run Playtest & Iteration Brief

| **Field** | **Example record** |
|---|---|
| Decision | LR-01, whether to retain a clearer patrol-state cue for further testing. |
| Intended experience | Interpret patrol behavior and choose when to cross. |
| Baseline / candidate | A existing cue; B revised state communication. Same rules. |
| Plan | Four independent first-time participants per variant; same task and neutral prediction prompt. |
| Functional prerequisite | Paper timing cases in Phase 2; assumed valid in invented dataset. Real implementation checks pending. |
| Primary evidence | A 2/4 correct; B 3/3 scorable, one missing. |
| Secondary evidence | A 1/4 unassisted first-attempt success; B 2/3, one missing. |
| Interpretation | Candidate merits another test under the stated criterion; execution problems remain plausible. |
| Action | Retain B in the test branch. Investigate delay between prediction and action. |
| Rejected action | Reduce detection sensitivity now; the current evidence does not distinguish an execution problem from other explanations. |
| Owner | Feature designer coordinates with UX, implementation and QA owners. |
| Retest | Comparable new sessions and unfamiliar crossing; regression and access checks. |
| Status | Retest pending; no production-wide approval. |

All of the results above are invented. The example shows how to convert records into a bounded decision without claiming that a real study occurred.

## Before you close the investigation

- [ ] The test has a decision owner and a question the evidence can address.
- [ ] Build differences, participant exposure and relevant conditions are recorded.
- [ ] Observations and interpretations remain separate.
- [ ] Assisted and missing outcomes have explicit classifications.
- [ ] The measures match the decision and show their denominators.
- [ ] The next change or investigation follows from the evidence.
- [ ] The retest has an agreed scope and preserves required behavior.
- [ ] Any unresolved uncertainty is visible in the decision record.

A study can be complete even when its result is inconclusive. That means the team knows what was learned, what was not established and what to do next. It does not mean the feature is finished.

Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook|Design Health Check Workbook]] when the findings reveal a wider production problem. When a milestone closes, carry supported findings and their conditions into the [[Game Design/Workbooks & Tools/Post-Mortem/Design Autopsy Workbook|Design Autopsy Workbook]]. Return to the [[Game Design/Workbooks & Tools/Workbook Directory|Workbook Directory]] to select another investigation.
