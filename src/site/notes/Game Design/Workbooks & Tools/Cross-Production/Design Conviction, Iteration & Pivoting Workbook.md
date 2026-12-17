---
{"dg-publish":true,"permalink":"/game-design/workbooks-and-tools/cross-production/design-conviction-iteration-and-pivoting-workbook/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This workbook helps you decide whether a design deserves further investment, a different approach or closure. Project Marsh Warden MW-05 and its evidence packets are fictional teaching examples, not actual playtest findings.

## How to Use This Workbook

### 1. Purpose & Mindset: Earn Your Conviction

You've spent three weeks developing a creature distraction mechanic. You can imagine the decisions it will create once the animations, feedback and encounters are finished. Your colleagues aren't convinced. The latest playtest didn't produce the behavior you expected.

Should you defend the mechanic or replace it?

Neither the time you've spent nor the enthusiasm you feel answers that question. Equally, one disappointing test doesn't establish that the underlying design is flawed. You need to establish what the test actually examined, what remains uncertain and whether another investment is justified.

The mindset of this workbook is **confidence earned through evidence**:

- **Protect the Experience:** Separate the intended player experience from the implementation you currently favor.
- **Challenge Your Explanation:** Identify evidence that could change your mind, including evidence that supports a competing explanation.
- **Earn Further Investment:** Decide what another iteration could establish and whether that knowledge is worth its cost.

The [[Game Design/Workbooks & Tools/Pre-Production/Prototype Planning & Evaluation Workbook|Prototype Planning & Evaluation Workbook]] helps construct credible experiments. This workbook uses successive experiments to decide whether to continue developing an approach. The [[Game Design/Game Design Production and Collaboration/Iterative Design in Production|Iterative Design in Production]] chapter addresses the practical cost of iteration.

### 2. Prerequisites: What to Bring to This Session

Bring a design under consideration, its intended experience, a description of the current implementation, available evidence and the remaining time or resources. Identify who can authorize further work. If you don't have playable evidence yet, record that absence rather than inventing a result.

If you don't have a current project, use the fictional evidence packets in this workbook. For a solo project, track your own available time and responsibilities; seek an outside perspective when possible. Don't confuse reviewing your own reasoning with independent verification.

### 3. The 3-Step Micro-Framework

1. **Concept Guardrail:** Establish what must remain true for the experience to succeed.
2. **Stress-Test Audit & Diagnostics:** Challenge your assumptions using the available evidence and competing explanations.
3. **Spec Sheet Entry:** Record the decision, its limits and the next action.

### 4. Protocol: The 3 Conviction Action Paths

- **Path A: Persevere.** Retain the current approach and authorize a bounded investigation or improvement.
- **Path B: Pivot.** Change the approach to pursue the intended experience, or explicitly reconsider that experience with the appropriate decision owner.
- **Path C: Stop.** End investment in the current design. Record what was learned and what happens to dependent work.

An unresolved question is not a fourth outcome or permission to continue indefinitely. If you need more evidence before choosing, specify the investigation, its cost and the decision it will inform. A decision to stop now need not prohibit a future proposal supported by materially different evidence.

### 5. Recommended Execution Flow

Complete the phases in order for a contested design. For a smaller decision, use the quick worksheet. Revisit earlier entries when evidence changes your understanding; retain the previous decision and its rationale rather than rewriting history.

## Quick worksheet: decide whether a design deserves another iteration

```markdown
### Design conviction card
Design / candidate:
Intended player experience:
Current approach and hypothesis:
Evidence for and against:
What the evidence cannot establish:
Competing explanation or alternative:
Next investment / displaced work:
Decision and accountable owner:
Evidence that would change the decision:
Review or stopping condition:
```

## Phase 1: Establish the Design Worth Defending

### Step 1: Concept Guardrail

A designer can be confident that a player experience is worth pursuing without being confident that a particular mechanic will deliver it. Separate those claims before debating the future of the mechanic.

In Project Marsh Warden, the player is a capable field specialist who observes creatures, prepares tools and responds to changing conditions. In the independent MW-05 investigation, a reed grazer responds to feeding sounds. The player can place a lure to redirect it away from a crossing. A lure doesn't guarantee a safe crossing; the creature must actually clear the route, and returning to the route makes it unsafe again.

The candidate approach asks the player to observe the grazer and independently choose a useful lure position. The hypothesis is that interpreting behavior and choosing a position produces satisfying preparation rather than merely following an instruction. The team has not yet established that hypothesis.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

Write down your preferred solution. Then describe the experience without naming that solution. Identify what a player would do, understand or report if the experience worked, and what observations would challenge your explanation.

| Claim | MW-05 example | Evidence needed |
|---|---|---|
| Intended experience | Feel capable by interpreting a creature and preparing a safe crossing. | Player behavior and accounts of the experience. |
| Mechanism hypothesis | Independent lure placement makes observation consequential. | Choices respond to creature behavior and layout; players can explain their reasoning. |
| Implementation | Place a feeding-sound lure at a chosen location. | Functional acceptance of placement, response and crossing rules. |
| Competing explanation | Players enjoy the crossing outcome but find preparation tedious. | Accounts of preparation separated from completion, repeated encounters and observed choices. |
| Disconfirming evidence | Players understand the rules but consistently find placement arbitrary or uninteresting. | Credible representative tests with comprehension and fixture checks. |

#### Paper exercise: separate the promise from the solution

Consider three proposals: retain free lure placement; choose among authored lure locations; automatically place the lure at a safe location. For each, write what player decision remains and what is lost. Do not select a winner yet.

Free placement could preserve spatial expression but impose unnecessary precision. Authored locations could retain meaningful choice if their consequences differ. Automatic placement could remove the independent preparation decision entirely, although it might serve a different experience. These are hypotheses, not findings.

Write one observation that would make you reconsider each proposal. For example, if players understand the available locations but consistently choose the same one regardless of creature behavior, authored choices may not deliver the intended observation-based decision. A successful crossing alone cannot establish that preparation was satisfying.

#### Red Flag Diagnostic 1.1: The Beloved Solution

- **Condition A: Solution Equals Intent.** You cannot describe the experience without naming your preferred implementation.
- **Condition B: Unfalsifiable Confidence.** Every possible result is interpreted as a reason to keep developing the same approach.

> Diagnostic status: If either condition applies, clarify the design claim before authorizing another iteration.

#### Resolution Protocols for Red Flag 1.1

##### Protocol A: Intent Separation

Describe the intended player experience, the decision or behavior that supports it, and the current mechanism separately. Ask a colleague to propose another mechanism that could support the same experience. Record what would be preserved and what would change. If an alternative changes the intended experience, identify that change explicitly.

##### Protocol B: Disconfirming Evidence

Before reviewing the next result, identify observations that would weaken your hypothesis. Distinguish an implementation defect from evidence against the experience. Agree on what would warrant a further investigation, a different approach or closure. Don't move the criteria simply because the result is disappointing; if the criteria were inappropriate, record why and establish a new test.

### Step 3: Spec Sheet Entry

```markdown
### Phase 1: Design Worth Defending
Intended experience:
Protected player decision or behavior:
Current mechanism:
Hypothesis and predicted observations:
Competing explanation:
Evidence that would weaken the hypothesis:
Implementation requirements for a credible test:
Decision owner:
```

## Phase 2: Diagnose What Actually Failed

### Step 1: Concept Guardrail

A failed test is not necessarily a failed design. Before you decide whether to abandon an approach, establish whether the player actually encountered the experience you intended to test.

There are three distinct questions:

- Does the implementation behave according to its rules?
- Does the test represent the relevant experience well enough to evaluate it?
- When those conditions hold, does the experience deliver what you intended?

You can answer the first question without answering the second or third. A mechanically correct prototype may still lack information that players need to make a meaningful decision. Equally, a fully functional and readable prototype can expose a design that simply isn't worth playing.

The [[Game Design/Playtesting Iteration and Evidence/Prototype Validation|Prototype Validation]] chapter explains how to match the fidelity of a test to the question it needs to answer. Use [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration|Experimental Design and Controlled Iteration]] to plan comparisons and identify confounding changes.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

For each disappointing result, identify the candidate, the intended behavior, the observed behavior and the conditions under which it occurred. Separate observations from explanations. Identify which conclusions are supported and which require further investigation.

In MW-05, the team reviews its first free-placement candidate, P1. The following evidence is supplied for this fictional exercise. It is not a report of actual player research.

| Evidence | Observation |
|---|---|
| E1: Functional checks | In six authored fixture cases, lure placement, grazer response and crossing eligibility agree with the specified rules. |
| E2: Fixture review | The grazer's feeding response is visible, but its turning and movement cues are difficult to distinguish from ordinary wandering. No equivalent audio cue is present. |
| E3: Exploratory session | Eight unfamiliar players each attempt the same crossing once. Three independently place a lure that clears the route; five do not. Four of those five say they couldn't tell whether the grazer responded to the lure. |
| E4: Facilitated retry | Those five receive an explanation of the response and try the same crossing again. Four clear the route using a lure. |
| E5: Player accounts | Two of the three initial successful players describe preparation as satisfying; one describes it as fiddly. These are individual accounts, not a representative preference estimate. |

The intended experience requires players to interpret behavior before making a placement decision. P1 may not communicate enough information to support that interpretation. E1 establishes functional agreement in six cases, not universal correctness. E3 establishes a difficulty in this fixture, not that free placement is fundamentally unenjoyable. E4 is a facilitated retry with prior exposure; it cannot isolate the effect of explanation from practice.

E5 matters even though the sample is small. It gives the team a reason to investigate whether placement precision adds value or merely adds work. It does not establish which interpretation is correct.

#### Paper exercise: qualify the failure

Read the evidence packet and classify each proposed conclusion.

| Proposed conclusion | Assessment |
|---|---|
| The grazer never responds correctly. | Not supported by E1; failures outside the tested cases remain possible. |
| Players have difficulty interpreting the response in P1. | Supported within the observed fixture by E2 and E3. |
| Teaching the response permanently solves the problem. | Not established; E4 includes facilitation and repeated exposure. |
| Free placement is inherently tedious. | Not established; E5 identifies a concern worth testing. |
| The design is ready because the functional checks pass. | Not supported; the intended experience remains unverified. |

Now propose the smallest credible next experiment. In this case, retain the free-placement rules and crossing conditions while making the grazer's response distinguishable from ordinary wandering. Ask the relevant animation and audio specialists to help establish an appropriate cue. Don't add an automatic placement recommendation: that would change the decision being investigated.

Compare P1 with P2, the cue-corrected candidate, using unfamiliar players in equivalent fixtures. Keep the task, reward, tool rules and facilitation consistent. Record independent interpretation and placement, then ask about preparation separately from the satisfaction of crossing. Include a different layout to investigate whether the behavior transfers rather than merely whether players remember a location.

Before testing, agree that improved comprehension would justify examining the placement decision further, not automatically prove the design enjoyable. If players understand the response but still describe the decision as arbitrary or tedious, investigate the placement mechanism itself.

#### Red Flag Diagnostic 2.1: The Wrong Failure

- **Condition A: Premature Rejection.** You reject the design premise using a test that didn't adequately represent the intended experience.
- **Condition B: Perpetual Excuse.** You dismiss every unfavorable result as an implementation or fidelity problem without identifying a specific defect and a credible way to test its influence.

> Diagnostic status: If either condition applies, qualify the evidence before deciding the future of the design.

#### Resolution Protocols for Red Flag 2.1

##### Protocol A: Fixture Qualification

List the conditions required to evaluate the design claim. Check functional behavior, available information, input, relevant timing and context. Record which conditions were verified and which remain uncertain. If a condition is missing, explain how it could affect the observation and whether a bounded correction is feasible. Do not discard useful observations simply because the fixture was imperfect.

##### Protocol B: Competing Explanations

Write at least two plausible explanations for the disappointing result. For each, predict what you would observe if it were correct. Select a comparison that could distinguish them without changing unrelated variables unnecessarily. If the comparison cannot distinguish them, narrow the conclusion or choose a better test. Record the remaining uncertainty rather than treating the preferred explanation as established.

### Step 3: Spec Sheet Entry

```markdown
### Phase 2: Failure Qualification
Candidate and intended experience:
Observed failure / evidence identifiers:
Functional acceptance and its limits:
Relevant fixture conditions:
Competing explanations:
Supported conclusions:
Unsupported conclusions:
Proposed comparison and held conditions:
Evidence required for the next decision:
Owner / bounded investigation:
```

## Phase 3: Make Iteration Earn Its Cost

### Step 1: Concept Guardrail

Iteration is valuable when it improves the experience or produces knowledge that changes a decision. The number of iterations completed tells you neither.

A designer who spends ten days discovering that a mechanic cannot deliver its intended experience may have made more useful progress than a designer who spends ten days polishing a mechanic without investigating whether it belongs in the game.

Past expenditure matters when accounting for the project, but it cannot be recovered by spending more. Existing reusable work, remaining obligations and the cost of changing direction do matter because they affect future alternatives. Distinguish those from the desire to justify what has already been spent.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

Maintain a learning ledger for successive candidates. Record the question, change, evidence, remaining uncertainty and cost. Separate functional improvements from improvements to the intended experience. A faster implementation or a higher completion rate can be valuable without establishing that the gameplay is more rewarding.

In MW-05, the team authorizes the cue comparison proposed in Phase 2. Before the session, it agrees that comprehension and independent placement must be examined separately from satisfaction with preparation. The exercise uses illustrative evidence rather than actual human research.

| Evidence | Observation |
|---|---|
| E6: Comparison qualification | P1 and P2 pass the same six functional fixture cases. P2 adds distinguishable response cues; the placement rules, crossing conditions and reward are unchanged. |
| E7: Independent interpretation | Twelve unfamiliar participants per candidate, assigned to one candidate each, encounter equivalent tasks without facilitation. Five P1 participants and ten P2 participants correctly explain the response before placement. |
| E8: Independent placement | Four P1 participants and nine P2 participants independently clear the first crossing using a lure. In a second layout, three P1 and eight P2 participants independently clear the crossing. |
| E9: Preparation accounts | Among the ten P2 participants who correctly explain the response, four describe choosing a position as satisfying, four describe it as fiddly or tedious and two give mixed accounts. |
| E10: Observed friction | Six of those ten P2 participants make repeated small placement adjustments. Three of those six describe the adjustments as fiddly or tedious. The observations overlap with E9 and must not be added as separate participants. |

These results support investigating the cue improvement and the placement mechanism separately. The descriptive differences are promising, but the small samples do not establish population effects or isolate animation from audio within the combined cue change. The second layout follows the first and therefore includes learning. It is evidence of performance in that sequence, not an independent replication.

P2 appears to address a communication problem. It has not resolved whether free placement is worth retaining. Improving comprehension is useful progress even when the next finding challenges the original mechanic.

#### Paper exercise: reconcile learning and investment

The team has already spent 24 person-hours on P1 and 16 on P2. It has 24 unallocated person-hours across the relevant disciplines before the next design review: design 8, gameplay engineering 8, animation/audio combined 4, and QA 4. The combined presentation allocation is a fictional scheduling assumption: a named cross-skilled specialist can perform the proposed presentation work. In your own project, reconcile animation and audio separately if they draw on different capacity.

| Proposed next investigation | Design | Engineering | Presentation | QA | Total |
|---|---:|---:|---:|---:|---:|
| A: Refine free-placement precision | 4 | 6 | 0 | 4 | 14 |
| B: Compare authored placement choices | 6 | 8 | 2 | 4 | 20 |
| C: Add another cue polish pass | 2 | 0 | 4 | 2 | 8 |

All three estimates fit the listed capacity individually. A and C together would require 6 QA hours against 4 available. A and B together would require 14 engineering hours against 8 available. B and C together would require 6 presentation hours and 6 QA hours against 4 each. Do not treat the total remaining hours as interchangeable capacity.

A investigates whether precision friction can be reduced while retaining free placement. B investigates whether meaningful observation and choice survive a more constrained interaction. C might improve readability further, but no specific remaining cue defect has been established by E6–E10. Its lower cost does not make it the most useful experiment.

For each alternative, write the result that would change the decision. For A, determine whether reducing adjustments preserves consequential placement choices and improves preparation. For B, determine whether authored positions support different meaningful choices across layouts without becoming a disguised correct-answer prompt. For C, identify a remaining communication problem before authorizing another polish pass.

Use [[Game Design/Game Design Production and Collaboration/Feature Prioritization and Scope Control|Feature Prioritization and Scope Control]] when comparing the remaining investment against other project commitments. The 40 hours already spent do not justify A, B or C. The cue work may be reusable in either A or B, but that reuse must be verified. The team cannot afford to investigate every alternative simultaneously without displacing other commitments.

#### Red Flag Diagnostic 3.1: The Endless Iteration

- **Condition A: Activity Without Learning.** Successive changes have no explicit question, comparison or evidence that could change the decision.
- **Condition B: Sunk-Cost Conviction.** The primary justification for continuing is the work already invested rather than the value and feasibility of the remaining work.

> Diagnostic status: If either condition applies, suspend open-ended iteration and establish a bounded next investment.

#### Resolution Protocols for Red Flag 3.1

##### Protocol A: Learning Ledger

For each candidate, record what changed, why it changed, what the test established and what remains unresolved. Identify whether the iteration improved the experience, qualified the test, reduced uncertainty or merely changed the artifact. Compare the latest evidence with the original hypothesis. Retain unfavorable findings alongside favorable ones.

##### Protocol B: Bounded Investment

Define the next question, the smallest credible comparison, the required effort by responsibility and the decision that follows. Establish a review point and a stopping condition before committing resources. If a test cannot answer the question within the available budget, narrow its scope, seek an explicit allocation decision or stop. Do not silently extend the budget because the result was inconclusive.

### Step 3: Spec Sheet Entry

```markdown
### Phase 3: Iteration Learning & Investment
Candidate history / evidence identifiers:
What improved:
What was learned:
What remains uncertain:
Past expenditure (record, not justification):
Reusable work / remaining obligations:
Next alternatives and effort by responsibility:
Available capacity / displaced commitments:
Decision-changing evidence for each alternative:
Review point / stopping condition:
```

## Phase 4: Decide to Persevere, Pivot or Stop

### Step 1: Concept Guardrail

Defending a design is part of your job when the evidence supports it. So is recommending that it be changed or removed when the evidence no longer supports further investment.

A pivot is not necessarily a rejection of the intended experience. You might retain the player's decision while replacing the interaction that expresses it. Conversely, retaining a mechanic while removing the decision it was meant to support may amount to abandoning the original design.

The decision concerns the next investment, not whether the original idea was good or whether its author is a good designer.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

Compare the alternatives using the same intended experience, evidence and available resources. Include stopping as a genuine alternative. Identify the strongest argument against your preferred path and ask what evidence would change your recommendation.

In MW-05, the team has established that clearer cues warrant retention for further investigation, but has not established that free placement creates satisfying preparation. The Phase 3 estimates apply to investigations, not production implementation or release.

| Path | Next action | Reason to choose | Reason to reconsider |
|---|---|---|---|
| A: Persevere | Refine free-placement precision; 14 hours. | Preserve spatial expression while testing whether adjustments cause avoidable friction. | Precision may not be the underlying problem; the decision may still feel arbitrary. |
| B: Pivot | Compare authored placement choices; 20 hours. | Test whether meaningful observation survives without continuous placement adjustments. | Authored positions may reduce the decision to identifying a predetermined answer. |
| C: Stop | End the lure-placement investigation. | Protect resources for other work if the remaining opportunity is insufficient. | A potentially valuable preparation decision remains unresolved. |

The additional cue polish proposal from Phase 3 is not selected: no specific remaining cue defect has been established. It can be reconsidered if relevant evidence emerges.

Stopping is not automatically free. In this teaching fixture, the prototype is isolated, has no shipped dependencies, and the team estimates two design hours and one QA hour to archive the candidate, evidence and unresolved questions. In production, removal might require substantial work across disciplines.

#### Paper exercise: challenge the preferred decision

The fictional design owner and production representative agree that observation-based preparation remains important to the project. They choose B as a bounded comparison, not approval of authored placement for production. The evidence suggests that continuous adjustments may be a source of friction; B tests whether removing that interaction preserves the decision. A is also defensible if spatial expression is a protected requirement or if a cheaper credible precision test can distinguish the explanations. Neither condition has been established here.

B uses 6 design, 8 engineering, 2 presentation and 4 QA hours. Against the available 8, 8, 4 and 4, the remaining capacity is 2, 0, 2 and 0 respectively. The team cannot assume another experiment fits merely because four hours remain. Closure work also requires QA capacity; if needed, it must be scheduled explicitly rather than silently added to this allocation.

Before implementation, the team agrees on a comparison between P2 and P3, an authored-position candidate with the same response cues, crossing rules and reward. Both must pass functional checks and provide distinguishable consequences for at least two available placement choices in each test layout. Use unfamiliar participants, twelve per candidate, equivalent tasks, consistent facilitation and the same layout sequence. Record comprehension, independent crossings, placement reasoning and preparation accounts. Ask about preparation before discussing the completion reward.

For this exercise, the team adopts the following prospective review criteria. These are local decision rules for a small exploratory comparison, not universal thresholds or statistical proof:

- At least nine of twelve P3 participants correctly explain the response before placement.
- At least eight of twelve independently clear each crossing; report the two layouts separately.
- At least eight of twelve explain a placement choice in terms of creature behavior and layout, rather than simply following a highlighted answer.
- At least eight of twelve describe preparation as satisfying, and no more than two describe it as tedious or fiddly. Record mixed and missing accounts separately.
- No confirmed violation of the crossing eligibility rule or automatic recommendation that replaces the protected decision.

Apply the same measures to P2 in the new comparison; do not substitute the earlier sample or its conditional preparation accounts. If P3 meets these criteria and P2 does not, consider a bounded next investment in P3, subject to evidence quality and capacity. If both meet them, compare their remaining costs and experience differences rather than declaring a winner from the threshold alone. If neither meets them, do not authorize another implementation pass automatically. Review whether a specific unresolved question warrants a separately funded investigation or whether to close the design. If the fixture is invalid, qualify the result and seek a new allocation only if the correction is justified.

Now write a recommendation for each of these three hypothetical outcomes:

| Outcome | Defensible recommendation |
|---|---|
| Both candidates support the intended experience; free placement provides valued expression at acceptable future cost. | Persevere with free placement, provided the evidence supports that additional value and the owner authorizes the investment. |
| Authored positions support observation and satisfying preparation; free placement retains avoidable friction. | Pivot toward authored positions, retaining the protected decision and verifying representative content. |
| Both credible candidates repeatedly fail to produce worthwhile preparation, with no specific affordable investigation likely to change the decision. | Stop the current lure-placement design and reconsider how the project supports the field-specialist experience. |

These outcomes are alternative teaching branches, not findings from MW-05. The actual illustrative comparison is supplied in Phase 5.

#### Red Flag Diagnostic 4.1: The Opinion Verdict

- **Condition A: Authority Substitutes for Evidence.** The recommendation rests on the seniority, confidence or persistence of its advocate.
- **Condition B: Selective Standards.** The preferred approach receives more generous interpretation or lower acceptance requirements than its alternatives.

> Diagnostic status: If either condition applies, reconcile the decision criteria and invite a credible challenge before authorizing work.

#### Resolution Protocols for Red Flag 4.1

##### Protocol A: Decision Comparison

Describe the experience each alternative preserves, its supporting and opposing evidence, remaining uncertainty, future cost and opportunity cost. Include closure and any required dependent work. Compare the alternatives against consistent criteria. Identify the accountable decision owner and any approvals required from other disciplines. Record the chosen path, rejected alternatives and limits of authorization.

##### Protocol B: Evidence Challenge

Ask a colleague to make the strongest evidence-based case against your recommendation. See [[Game Design/Game Design Production and Collaboration/Design Reviews and Feedback|Design Reviews and Feedback]] for structuring that review. Give them access to the unfavorable findings as well as the favorable ones. Identify what would change your decision and whether the next investigation can establish it. Resolve disagreements through evidence where possible; where judgment remains necessary, document the uncertainty and the accountable decision rather than pretending consensus or certainty exists.

### Step 3: Spec Sheet Entry

```markdown
### Phase 4: Conviction Decision
Protected experience / decision:
Alternatives including closure:
Supporting and opposing evidence:
Future effort / opportunity cost:
Strongest challenge to preferred path:
Decision / accountable owner:
Authorized scope and excluded work:
Prospective review criteria:
Stopping or reconsideration conditions:
```

## Phase 5: Validate the Decision and Reopen Responsibly

### Step 1: Concept Guardrail

A decision authorizes an action. It does not establish that the action succeeded. Verify what happened after the decision, whether the original experience survived and whether the remaining investment is still justified.

Closing an investigation is also a decision that requires follow-through. Preserve the findings, resolve dependent work and communicate what is no longer authorized. Don't confuse closure with a claim that the idea could never work.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

Return to the prospective criteria from Phase 4 before reading the new evidence. Evaluate the results against those criteria, qualify their limits and identify the next decision. Do not change the criteria to accommodate the preferred candidate.

The following fictional evidence completes the MW-05 comparison. P2 retains free placement; P3 offers authored positions. Both retain the revised response cues.

| Evidence | Observation |
|---|---|
| E11: Fixture qualification | Both candidates pass the six functional cases. Each layout offers at least two available placement choices with distinguishable consequences; a viable choice need not guarantee a safe crossing. Neither candidate provides an automatic placement recommendation. |
| E12: Comparison conditions | Twelve unfamiliar participants per candidate, assigned to one candidate each, use equivalent tasks, rewards, facilitation and layout sequence. All complete the session and answer the preparation question before discussing the reward. |
| E13: Interpretation and performance | The counts below record independent behavior before assistance. |
| E14: Preparation accounts | Each participant's account is classified once as satisfying, tedious/fiddly or mixed, using the same criteria for both candidates. |
| E15: Integrity and effort | No crossing-rule violation or automatic recommendation is observed in the scoped checks or sessions. The investigation uses the authorized 6 design, 8 engineering, 2 presentation and 4 QA person-hours. |

| Measure | P2: Free placement | P3: Authored positions | Review criterion |
|---|---:|---:|---:|
| Correct response interpretation | 10/12 | 10/12 | 9/12 or more |
| Independent first crossing | 9/12 | 10/12 | 8/12 or more |
| Independent second crossing | 8/12 | 9/12 | 8/12 or more |
| Meaningful placement reasoning | 9/12 | 9/12 | 8/12 or more |
| Satisfying preparation | 5/12 | 8/12 | 8/12 or more |
| Tedious or fiddly preparation | 4/12 | 2/12 | 2/12 or fewer |
| Mixed preparation accounts | 3/12 | 2/12 | Record separately |
| Confirmed rule violations or automatic recommendations | 0 | 0 | 0 |

P3 meets the agreed exploratory criteria. P2 meets the interpretation, performance and reasoning criteria but not the two satisfaction criteria. These are new samples, not additional rows from the Phase 3 comparison. Do not pool them without establishing comparability.

The evidence supports a bounded investment in authored placement. It does not establish that authored placement is universally preferable, that the observed difference will persist across the game or that every participant enjoyed preparation. The second layout includes learning from the first. The comparison also does not isolate every difference introduced by authored positions.

#### Paper exercise: follow the decision through

The design owner recommends retaining P3 as the next development candidate and ending further free-placement refinement for now. Production confirms that no engineering or QA capacity remains in the current allocation. The recommendation therefore does not authorize immediate implementation or closure work beyond the investigation already completed.

Prepare a follow-through record:

| Action | Responsibility | Completion condition |
|---|---|---|
| Record the comparison and decision | Design | Evidence, criteria, limitations and rejected alternatives retained. |
| Preserve P2 and its findings | Design / QA | Candidate and relevant checks archived when closure capacity is authorized. |
| Estimate representative P3 content | Level design / gameplay engineering | Authoring effort, placement constraints and reusable work understood. |
| Review presentation and accessibility | Animation / audio / UX | Response information remains distinguishable under supported conditions. |
| Plan representative validation | Design / QA | New layouts, repeated encounters and relevant edge cases included in a separately authorized test. |

The remaining two design and two presentation hours do not cover the one QA hour needed for the previously estimated closure work. Schedule that work explicitly. Do not declare the archive complete or borrow capacity from another responsibility.

The next investigation should examine whether authored choices remain meaningful across varied layouts, whether repeated encounters become predictable and whether authoring requirements are sustainable. Establish criteria and an allocation before starting. The current evidence is sufficient for the recommendation, not for production acceptance.

#### Reopening exercise

Consider three later developments:

| New information | Response |
|---|---|
| A designer still prefers free placement. | Record the preference if relevant; it is not new evidence that warrants reopening. |
| Representative P3 encounters repeatedly reduce placement to an obvious answer despite credible authoring and readable cues. | Reopen the protected decision and investigate whether authored positions can support meaningful variation. |
| A new placement interaction substantially reduces precision effort without removing spatial expression, and a credible bounded comparison is feasible. | Consider reopening P2 as a new proposal with explicit cost, evidence requirements and authorization. |

A reopened decision need not restore the old solution. It may reveal that both candidates are inadequate. Retain the previous rationale, identify what changed and establish a new decision record.

#### Red Flag Diagnostic 5.1: The Permanent Verdict

- **Condition A: Unverified Resolution.** You treat an authorized pivot, refinement or closure as proof that the design problem has been resolved.
- **Condition B: Uncontrolled Reopening.** You either refuse to reconsider a decision despite materially different evidence or repeatedly reopen it without new information.

> Diagnostic status: If either condition applies, establish follow-through and explicit reopening requirements.

#### Resolution Protocols for Red Flag 5.1

##### Protocol A: Decision Follow-Through

Translate the decision into owned actions, acceptance conditions and a review point. Verify the actual outcome against the original intent and the authorized scope. Record unresolved obligations and distinguish recommended, authorized, implemented and verified work. For closure, preserve useful findings and resolve affected dependencies. Do not report work as complete merely because a decision was made.

##### Protocol B: Reopening Review

Identify the previous decision, its evidence and its limits. Describe the materially new evidence, changed constraint or credible alternative. Explain why it could change the decision and what another investigation would displace. Obtain authorization before restarting work. Keep the original record intact and link the new decision to it.

### Step 3: Spec Sheet Entry

```markdown
### Phase 5: Decision Follow-Through & Reopening
Previous decision / authorized scope:
Actual outcome / evidence identifiers:
Prospective criteria and results:
Evidence limitations:
Current recommendation / authorization status:
Owned follow-through actions and completion conditions:
Remaining obligations / capacity:
Next validation and review point:
Reopening triggers:
Decision history / retained findings:
```

## Master Deliverable: Design Conviction & Iteration Decision Brief

Combine the phase entries into a decision record that another designer, discipline lead or production representative can review without having attended every playtest. The brief is not a defense of your preferred mechanic. It is a record of what the team knows, what it doesn't know and what it intends to do with its remaining resources.

Keep the underlying evidence accessible. Summarize it rather than copying every observation into the brief. Identify candidate versions and test conditions so a later reader can distinguish evidence that remains applicable from evidence that needs to be revisited.

### Master template

```markdown
# Design Conviction & Iteration Decision Brief

## Identification
Design / project:
Decision identifier / date:
Author / accountable decision owner:
Contributors / required approvals:
Candidate versions / evidence locations:

## 1. Design worth defending
Intended player experience:
Protected decisions or behaviors:
Current mechanism and hypothesis:
Predicted observations / disconfirming evidence:
Competing explanations:

## 2. Evidence qualification
Functional acceptance and scope:
Test conditions / missing conditions:
Observed behavior and player accounts:
Supported conclusions:
Unsupported conclusions / remaining uncertainty:

## 3. Iteration and investment
Candidate history / changes / learning:
Past expenditure:
Reusable work / remaining obligations:
Available capacity by responsibility:
Future alternatives / estimates / displaced work:
Decision-changing evidence:

## 4. Decision
Persevere / Pivot / Stop:
Reason for recommendation:
Strongest counterargument:
Rejected alternatives and rationale:
Accountable owner / approval status:
Authorized work / excluded work:
Prospective criteria / review point:

## 5. Follow-through
Actual outcomes against criteria:
Evidence limitations:
Current recommendation / authorization status:
Actions / owners / completion conditions:
Remaining capacity and obligations:
Next validation / review point:
Reopening triggers:
Previous decision records:
```

### Worked example: Project Marsh Warden MW-05

#### Identification

MW-05 investigates whether independently observing a reed grazer and selecting a lure position creates satisfying preparation for a crossing. This is a fictional, isolated prototype investigation. The design owner is accountable for the recommendation; production authorizes the allocation with the relevant discipline owners. Candidate and evidence identifiers refer to the teaching packets in this workbook.

#### 1. Design worth defending

The player should feel like a capable field specialist who interprets creature behavior, prepares a response and adapts to the environment. The protected decision is selecting a useful lure position based on the creature and layout. Free placement is a candidate implementation, not an established requirement. The crossing becomes safe only when the creature clears it and becomes unsafe again if it returns.

The original hypothesis is that independent spatial placement makes observation consequential and satisfying. Correctly understood rules followed by consistently arbitrary or tedious choices would weaken that hypothesis. A competing explanation is that players value completing the crossing but not the preparation itself.

#### 2. Evidence qualification

P1 passes six functional checks but does not clearly distinguish the grazer's response from ordinary wandering. In E3, three of eight unfamiliar participants independently clear the crossing. Four of the five unsuccessful participants report difficulty interpreting the response. The facilitated retry in E4 cannot separate explanation from practice.

P2 adds clearer response cues. E6–E10 compare twelve unfamiliar participants per candidate. Correct interpretation increases descriptively from five to ten, and independent first-crossing completion from four to nine. Among the ten P2 participants who correctly interpret the response, four describe preparation as satisfying, four as tedious or fiddly and two as mixed. Repeated adjustments are observed in six of those ten.

These observations justify retaining the cue improvement for further investigation and examining placement friction. They do not establish that free placement is inherently unenjoyable, that the cue change alone explains all differences, or that the small samples represent the eventual audience.

#### 3. Iteration and investment

P1 and P2 consume 24 and 16 person-hours respectively. Those 40 hours are historical expenditure, not a reason to retain free placement. Cue work is retained in the comparison; wider production reuse remains unverified.

The next allocation is 8 design, 8 engineering, 4 presentation and 4 QA hours. Free-placement refinement requires 14 hours (4/6/0/4); authored placement comparison requires 20 (6/8/2/4); further cue polish requires 8 (2/0/4/2). Each fits individually but no pair fits all discipline allocations. Immediate closure is estimated at 3 hours (2/0/0/1), assuming the isolated prototype has no production dependencies.

The opportunity cost of selecting authored placement is foregoing free-placement refinement and additional cue polish within this allocation. No specific external displaced feature has been identified; do not invent one.

#### 4. Decision record MW-05-D1

The design owner and production authorize a bounded pivot investigation: compare P2 with P3, retaining the cues, crossing rules and reward while replacing free placement with authored positions. The strongest counterargument is that reducing precision friction within free placement might preserve valuable spatial expression at lower investigation cost. That alternative remains credible but is not selected. Further cue polish lacks a specific established defect. Immediate closure is not selected because the protected experience remains important and an affordable comparison can address the remaining uncertainty.

The authorization covers 20 person-hours for the comparison only. It does not approve production implementation, new content or additional refinement.

Before testing, the team establishes the Phase 4 criteria: correct interpretation at least 9/12, independent completion of each layout at least 8/12, meaningful reasoning at least 8/12, satisfying preparation at least 8/12, tedious accounts at most 2/12, and no confirmed rule violations or automatic recommendations. Both candidates use the same measures. Review occurs after the bounded comparison; further work requires a separate allocation.

#### 5. Follow-through record MW-05-D2

E11–E15 qualify the comparison within its stated conditions. P2 and P3 respectively achieve interpretation 10/12 and 10/12; first crossing 9/12 and 10/12; second crossing 8/12 and 9/12; meaningful reasoning 9/12 and 9/12. Preparation accounts are satisfying 5/12 and 8/12, tedious 4/12 and 2/12, mixed 3/12 and 2/12. No confirmed integrity violation or automatic recommendation is observed. P3 meets the exploratory criteria; P2 fails both satisfaction criteria.

The design owner recommends retaining P3 for representative validation and ending P2 refinement for now. This is a recommendation, not authorization for another implementation pass. The comparison does not prove universal preference, long-term satisfaction, accessibility or scalable authoring. The second layout includes prior learning, and the samples are small.

The authorized comparison consumes 6/8/2/4 hours, leaving 2/0/2/0. Total historical investigation expenditure is now 60 person-hours. Closure requires a separately scheduled QA hour and two design hours; it is not complete. Design records the decision, design and QA preserve P2 when capacity is authorized, level design and engineering estimate representative content, presentation and UX review supported cue conditions, and design and QA propose a representative validation plan. These are proposed follow-through responsibilities, not claims that work has been completed.

Reopen if credible representative encounters lose meaningful choice, if a new interaction addresses the precision problem and warrants a bounded comparison, or if materially changed constraints alter the decision. Preference alone does not justify reopening. Retain D1 and its original criteria alongside D2.

## Lightweight alternative: everyday iteration decision

Not every tuning change or prototype adjustment warrants a full brief. Use this short record when the decision is local, reversible and has limited dependencies. Escalate to the full brief when the cost, uncertainty, impact or disagreement makes the decision difficult to reverse.

```markdown
### Iteration decision note
Candidate / intended experience:
What changed and what did we learn?
What remains uncertain?
Persevere / Pivot / Stop, and why:
Next authorized action / owner / effort:
What would change our decision?
Review or stopping condition:
```

For example, after P1 the short record could recommend retaining free placement for one cue comparison, because the observed interpretation difficulty prevents a credible evaluation of the intended decision. The next action is a bounded cue investigation, not a commitment to finish the mechanic. Review after the comparison; reconsider free placement if comprehension improves but preparation remains unsatisfying. Record the actual allocation and owner before starting.

## Review your brief

Give the brief to someone who wasn't involved in the investigation. Ask them to identify the protected experience, why the previous candidate was reconsidered, which work is authorized, what the evidence cannot establish and what would justify reopening the decision. If they cannot do so without your explanation, revise the record. For a solo project, a later reread is useful but is not independent reader verification.

Use [[Game Design/Workbooks & Tools/Cross-Production/Game Design Documentation Workbook|Game Design Documentation Workbook]] to maintain the decision record and [[Game Design/Workbooks & Tools/Post-Mortem/Design Autopsy Workbook|Design Autopsy Workbook]] to investigate lessons from a discontinued design.

## Closing perspective

Conviction is not measured by how long you defend an idea. It is measured by the quality of the reasoning and evidence behind your decision to continue, change direction or stop.

Experience can help you recognize promising designs and avoid familiar mistakes. It cannot tell you in advance how every player will experience a particular implementation. Process can make your investigations more useful, but it cannot replace playing, testing and evaluating the game.

Protect the experience, challenge the mechanism and make the next investment earn its place.

