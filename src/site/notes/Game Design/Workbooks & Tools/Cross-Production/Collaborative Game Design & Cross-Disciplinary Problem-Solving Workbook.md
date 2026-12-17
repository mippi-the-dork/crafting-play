---
{"dg-publish":true,"permalink":"/game-design/workbooks-and-tools/cross-production/collaborative-game-design-and-cross-disciplinary-problem-solving-workbook/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Project Marsh Warden MW-06 and its evidence records are fictional teaching examples, not actual production or playtest findings.

## How to Use This Workbook

### 1. Purpose & Mindset: Own the Problem, Not the Idea

A creature attack feels unfair. Your first instinct is to extend its anticipation. An animator suggests changing the pose instead. An audio designer suspects the warning sounds too much like the creature's ordinary searching behavior. Which of these people is doing game design?

All three are contributing to the design of the experience. Being responsible for that experience does not make you the exclusive source of its solutions. Your job is to understand what needs to work, bring the appropriate expertise into the investigation, help evaluate proposals and make sure the resulting decision serves the player.

Collaboration is not a vote on every detail. A designer should be able to make decisions within their authority, and specialists should retain authority over the implementation decisions entrusted to them. A useful collaboration makes those responsibilities clearer rather than distributing them until nobody owns the outcome.

A useful distinction is between ownership of a problem, ownership of a decision and ownership of an implementation. These can belong to different people. A designer might own the intended encounter experience, a lead might authorize a change to the encounter budget, and an animator might own the pose and transition work. None of these responsibilities requires the other two people to surrender their expertise.

Consider a door that players repeatedly fail to notice. Increasing its interaction radius might make it easier to activate, but it cannot help someone who never approaches it. A lighting artist might establish a stronger focal point; a level designer might change the approach; UX might identify an ambiguous interaction indicator. The designer's responsibility is to establish which player behavior needs to change, not to prescribe every adjustment to the door.

There is also a cost to collaboration. Asking six people to review a routine tuning change can consume more time than the change itself. Use the smallest group that can answer the question, and widen it when the evidence crosses a boundary. The objective is a better decision, not maximum participation.

### 2. Prerequisites: What to Bring to This Session

Bring a playable problem, an intended experience, observations from a known build, relevant contributors and an understanding of available production capacity. If you are working alone, separate your own disciplinary assumptions and seek an outside review where possible. Use the fictional records below if you do not have a project.

### 3. The 3-Step Micro-Framework

1. **Concept Guardrail:** Describe the intended experience and protected requirements without prescribing the solution.
2. **Stress-Test Audit & Diagnostics:** Investigate the problem with relevant expertise and evaluate competing explanations.
3. **Spec Sheet Entry:** Record the decision, implementation responsibilities and verification requirements.

### 4. Protocol: Choose the Appropriate Collaboration

Resolve routine decisions within the responsible discipline. Consult a specialist when their knowledge could materially change the diagnosis. Convene a bounded joint investigation when several systems interact. Escalate only decisions that exceed the team's authority or available resources. Do not make a meeting the default response to uncertainty.

### 5. Recommended Execution Flow

Complete the five phases for a contested cross-disciplinary problem. Use the quick worksheet for smaller issues. Revisit the diagnosis when evidence changes it. Preserve the original observation and decision history.

## Quick worksheet: Collaborative Problem Note

```markdown
Problem / intended experience:
Observation / build:
Relevant contributor / question:
Candidate change / protected requirement:
Decision owner / authorization:
Verification / unresolved concern:
```

## Phase 1: Own the Problem, Not the Idea

### Step 1: Concept Guardrail

In MW-06, the player is a field specialist who reads creature behavior and responds before danger becomes unavoidable. The creature's searching state is distinct from its attack anticipation. The player should recognize the transition and independently select an appropriate response. The creature must remain threatening; a successful warning is not an instruction that automatically resolves the encounter.

The current anticipation lasts 1.5 seconds. Design proposes 2.5 seconds after observing missed warnings. That is a candidate implementation, not the problem definition. A longer warning might help a player who recognizes the cue too late. It might do little for someone who never recognizes the cue at all.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

Write your proposed solution, then remove it from the problem statement. Describe the observed behavior, the intended behavior and what remains unknown. Separate recognition, interpretation, decision and execution. A player who recognized the attack but chose poorly presents a different problem from one who never noticed the warning.

| Observation | Possible explanation | Investigation |
|---|---|---|
| Player reacts after attack begins | Warning too short | Compare timing after recognition |
| Player continues searching | Warning resembles searching | Compare animation and sound cues |
| Player loses sight of creature | Layout obstructs warning | Compare sightlines |
| Cue plays after interruption | Presentation state mismatch | Inspect event and interruption behavior |

#### Paper exercise

Rewrite “Increase anticipation to 2.5 seconds” as a problem brief. Identify two observations that would make you abandon the timing proposal. Identify one requirement that must survive any solution.

#### Worked exercise: identify the failure before selecting the fix

Imagine three observations from an encounter review. One player identifies the anticipation immediately but cannot finish a dodge before the attack. Another keeps looking for resources until the attack begins. A third begins moving before the warning because the creature always attacks at the same location. All three might report that the encounter feels unfair, but they do not establish the same problem.

| Observation | First question | What not to conclude yet |
|---|---|---|
| Recognized cue, late dodge | Is there sufficient time for the available response? | All players need a longer warning. |
| Continued resource search | Was the state change perceptible and interpretable? | The player ignored a warning they understood. |
| Moved before warning | Did the player read the creature or memorize the fixture? | The warning successfully communicated anticipation. |

For your own problem, write three plausible observations that would support different explanations. For each, identify a change that might improve one explanation while leaving the others untouched. If you cannot distinguish those outcomes, your investigation needs a more specific observation before it needs another implementation.

A suitable MW-06 problem statement is: unfamiliar players sometimes fail to recognize the transition into attack anticipation early enough to make an independent response decision. We have not established whether recognition, available response time, visibility or state consistency is responsible. This statement leaves room for a timing change without making it inevitable.

#### Red Flag Diagnostic 1.1: The Idea Owner

- **Condition A:** The task names a solution but contains no observation.
- **Condition B:** Alternative proposals are treated as challenges to the designer's authority.
- **Condition C:** Success is defined as implementing the original request.

#### Resolution Protocol 1.1: Problem Reframing

Record the observation and intended behavior separately. Identify the smallest claim that the evidence supports. Ask what other explanations remain plausible. Convert the original request into a candidate rather than an instruction until its justification is established.

#### Resolution Protocol 1.2: Protected Requirements

Separate experience requirements from implementation preferences. Identify who may authorize a change to each requirement. In MW-06, the player must still make a response decision; attack interruption must remain correct; threat should not be removed merely to improve recognition. A timing change is allowed as an experiment, not automatically as a shipping decision.

### Step 3: Spec Sheet Entry

```markdown
### Problem brief
Observation / build:
Intended player behavior:
Current hypothesis:
Alternative explanations:
Protected requirements:
Decision owner:
```

## Phase 2: Look Beyond Your Discipline

### Step 1: Concept Guardrail

The source of a player-facing problem is not necessarily the discipline that receives the bug. A combat designer may see an attack balance problem where the animator sees an unreadable silhouette, the audio designer hears indistinguishable cues, or the level designer recognizes an obstructed view. Each explanation should be investigated on its merits.

### Step 2: Stress-Test Audit & Diagnostics

#### Historical case: Wolfenstein: Enemy Territory

In a 2019 People Make Games interview with Ed Stern, Chris Bratt examined why the sound of a gun had to be changed in Wolfenstein: Enemy Territory (2003). The Thompson and MP40 had equivalent gameplay statistics, yet the Thompson was perceived as more powerful and was associated with more kills. The developers attributed the difference to its sound and reduced its bass. This account illustrates why numerical equivalence does not guarantee equivalent player experience. It does not establish that audio explains every observed difference or that a particular department independently solved the issue.

Source: People Make Games, [Why the Sound of a Gun Had to Be Nerfed in Wolfenstein: Enemy Territory](https://www.youtube.com/watch?v=RDxiuHdR_T4) (2019).

#### Instructions for the Creator

Identify contributors by the question they can answer, not by the number of departments you can invite. Ask animation what distinguishes the states visually; ask audio what distinguishes them acoustically; ask level design where the warning can be observed; ask engineering whether presentation follows gameplay state; ask QA which interruption cases remain untested; ask UX how recognition works without audio.

#### Paper exercise: choose the next contributor

Suppose the creature warning is readable in an isolated animation review but not in the encounter. You have time for two short consultations before the next build. Choose the contributors and write one question for each. Explain what answer would change your next action.

A useful first consultation could be Level Design, asking whether the intended observation position provides a view of the warning throughout the approach. A second could be Audio, asking whether searching and anticipation remain distinguishable under the encounter's actual sound mix. If a recording instead shows a cue continuing after the attack is interrupted, Engineering and QA become more relevant. There is no universal correct pair; the observation determines the value of the consultation.

#### Worked example: inspect the boundaries

| Boundary | Question | Useful evidence |
|---|---|---|
| Gameplay to presentation | Does the presentation reflect the current creature state? | State and cue traces for an uninterrupted and interrupted attack. |
| Animation to environment | Can the player see the distinguishing movement? | Recordings from actual approach positions, not just an animation preview. |
| Audio to encounter mix | Can the warning be distinguished from searching and competing sounds? | Comparison in the encounter mix at representative listening conditions. |
| Presentation to decision | Does the player understand what the warning means? | Observed responses and neutral post-encounter questions. |

Do not treat these inspections as proof that a subsystem is defective. They are ways to narrow the investigation. A correctly functioning animation can be difficult to see in a particular encounter. A correctly triggered sound can be difficult to distinguish. Fixing either issue may require cooperation without implying that anyone did their job poorly.

#### Red Flag Diagnostic 2.1: The Disciplinary Blind Spot

- **Condition A:** Every problem is expressed in the parameters your discipline controls.
- **Condition B:** A specialist is contacted only after the solution is selected.
- **Condition C:** A local improvement is assumed to improve the whole experience.

#### Resolution Protocol 2.1: Expertise Mapping

For each plausible explanation, identify a contributor, a question and an observable result. Avoid assigning a specialist an investigation that cannot affect the decision.

#### Resolution Protocol 2.2: Boundary Investigation

Trace the player-facing event through gameplay state, animation, audio, environment and input. Identify where the expected signal differs from the observed signal. Inspect the boundary before requesting a new system.

### Step 3: Spec Sheet Entry

```markdown
### Expertise map
Question / hypothesis:
Contributor:
Evidence or inspection needed:
Decision this could change:
Dependency / capacity:
```

## Phase 3: Invite Expertise, Not Just Execution

### Step 1: Concept Guardrail

A request to make an animation longer is an execution request. A request to help players distinguish anticipation from searching invites the animator to contribute expertise. Both are useful at different points. Once the solution is established, precise execution instructions may be appropriate. Before that point, premature specificity can prevent a better solution.

### Step 2: Stress-Test Audit & Diagnostics

MW-06 candidates:

| Candidate | Proposed change | Owner contribution |
|---|---|---|
| A | Extend anticipation from 1.5 to 2.5 seconds | Design |
| B | Distinguish searching and anticipation cues at 1.5 seconds | Animation and Audio |
| C | Improve observation sightline | Environment Art and Level Design |
| D | Shared presentation event contract, only if a deficiency is demonstrated | Engineering and Design |

Authorize A and B as bounded experiments. Defer C implementation because QA capacity is constrained, but include both existing sightline conditions in testing. D remains conditional. Do not treat a deferred proposal as rejected or a conditional proposal as authorized.

| Discipline | Estimated hours for A+B+C | Available hours |
|---|---:|---:|
| Design | 3 | 5 |
| Engineering | 2 | 4 |
| Animation | 4 | 4 |
| Audio | 4 | 4 |
| Environment / Level Design | 3 | 3 |
| QA | 5 | 5 |
| Total | 21 | 25 |

This is a planning estimate for the combined scope, not actual expenditure or the authorized A+B budget. Spare hours in one discipline do not automatically replace unavailable QA time. The combined estimate leaves no QA contingency for newly identified interruption and accessibility cases. Re-estimate the authorized subset before scheduling.

#### Paper exercise: rewrite an execution request

Start with this task: “Animation: extend the attack windup to 2.5 seconds and make the creature raise its head.” Rewrite it as a collaborative investigation brief. Preserve the intended experience, the current observation, the testable question and the constraints. Leave the pose decision with Animation unless a specific gameplay dependency requires otherwise.

A useful brief might ask whether searching and anticipation can be made visually distinguishable within the existing 1.5-second window, while preserving the attack transition and interruption behavior. The animator can propose a pose, movement rhythm or silhouette change. Design can explain the timing and response requirements; Engineering can identify transition constraints. The team agrees on a review fixture before producing polished assets.

#### Worked exercise: capacity is not interchangeable

The combined estimate leaves four hours of apparent spare capacity. Calculate where those hours exist. Design has two spare hours and Engineering has two; Animation, Audio, Environment / Level Design and QA have none. A new two-hour QA investigation cannot be funded merely by pointing at the four-hour total.

Choose between deferring C, displacing another QA commitment or obtaining additional authorized capacity. Record who must agree to each option. Deferring C is the MW-06 decision, but it does not establish the exact savings because the combined estimate does not itemize candidate costs. Request an A+B estimate rather than subtracting invented numbers.

When a specialist proposes a more expensive solution, ask what uncertainty the additional work resolves. A rough cue prototype may answer the immediate recognition question without final assets. Conversely, a prototype that omits the actual transition or encounter mix might be cheap but unable to answer the question. The appropriate fidelity is the minimum needed to make the evidence useful.

#### Red Flag Diagnostic 3.1: The Human Compiler

- **Condition A:** Specialists receive only instructions to execute.
- **Condition B:** Their concerns are translated into tasks without investigating the underlying issue.
- **Condition C:** The designer becomes a bottleneck for every implementation decision.

#### Resolution Protocol 3.1: Collaborative Briefing

Present the problem, intended experience, evidence, constraints and decision owner. Ask specialists to explain possible causes and propose alternatives. Agree which implementation details are delegated and which require review.

#### Resolution Protocol 3.2: Joint Investigation

Agree on a question, a bounded investigation and the evidence needed to resolve it. Assign responsibilities and record dependencies. Stop when the question is answered or the authorized investigation ends; do not convert an investigation into an open-ended feature task.

### Step 3: Spec Sheet Entry

```markdown
### Collaborative briefing
Problem / intended experience:
Evidence / uncertainty:
Protected requirements:
Contributor questions:
Candidate investigations:
Authorized scope / capacity:
Delegated decisions / escalation:
```

```markdown
### Investigation record
Question:
Owner / contributors:
Method / fixture:
Cost / displaced work:
Expected evidence:
Stopping condition:
```

## Phase 4: Evaluate Ideas on Their Merits

### Step 1: Concept Guardrail

The designer's proposal is not the baseline against which all other ideas must justify themselves. Every candidate, including the original, must address the same intended experience and protected requirements. Agree on evaluation criteria before examining results.

### Step 2: Stress-Test Audit & Diagnostics

The following fictional acceptance thresholds are prospective teaching criteria for MW-06, not general industry standards.

| Measure | Threshold |
|---|---|
| Recognize anticipation | At least 9/12 |
| Independently select and execute appropriate response | At least 8/12 |
| Report warning as unpredictable | At most 3/12 |
| Functional checks | 7/7 |
| Protected requirement violations | 0 |

Use separate unfamiliar groups for baseline, A and B. Each group contains twelve players, six per sightline condition. Four per group participate without audio; this is a subset, not an additional sample. Record recognition and appropriate response independently; a player may respond appropriately without correctly identifying the state.

| Measure | Baseline | A | B |
|---|---:|---:|---:|
| Recognize anticipation | 5/12 | 7/12 | 10/12 |
| Independent appropriate response execution | 4/12 | 8/12 | 9/12 |
| Unpredictable warning reports | 7/12 | 5/12 | 2/12 |
| Clear sightline recognition | 4/6 | 5/6 | 6/6 |
| Obscured sightline recognition | 1/6 | 2/6 | 4/6 |
| No-audio recognition | 1/4 | 2/4 | 2/4 |
| Functional checks | 7/7 | 7/7 | 7/7 |

B meets the three aggregate player-facing thresholds and functional checks. A meets the response threshold but not recognition or unpredictability. Neither candidate establishes reliable no-audio recognition. B's obscured sightline results remain weaker than its clear sightline results. Protected requirement violations have not been supplied in the fictional evidence; do not assume zero. The samples are small and use separate participant groups, and do not establish statistical certainty or isolate the contributions of animation and audio within B.

#### Paper exercise

Choose a next investigation, not a shipping candidate. Explain why B is promising, what A teaches, why C remains relevant and what evidence would justify D. Write a recommendation that would remain the same if the names of the proposal authors were swapped.

#### Worked exercise: distinguish a promising result from a resolved problem

Calculate the recognition improvement in counts: A improves by two players over baseline, B by five. The clear and obscured condition counts sum to the aggregate in each group: 4+1=5, 5+2=7 and 6+4=10. The no-audio subset must not be added to those totals. We do not know how that subset overlaps each sightline condition.

Now compare two recommendations. “B passed, ship it” ignores the unconfirmed protected checks and the weaker visual-only result. “B failed because two no-audio players missed the cue” also overstates the evidence: no prospective subgroup threshold was supplied. The defensible decision is to advance B as a promising candidate and establish explicit follow-up criteria before the next test.

A follow-up could compare the visual cue in representative clear and obscured conditions without audio, while retaining the same response rules. Agree on recruitment, exposure, observation and acceptance criteria first. If the aim is to isolate the contributions of animation and audio, test those changes separately; the existing combined B result cannot do that work.

#### Exercise: challenge the preferred explanation

Write an alternative explanation for B's improvement that does not assume cue differentiation was solely responsible. Consider group differences, fixture familiarity or other implementation changes. Identify which possibilities can be checked from build records and which require new observations. Do not invent a confound as if it occurred; distinguish a plausible limitation from a documented defect.

#### Red Flag Diagnostic 4.1: Authority Bias

- **Condition A:** A proposal receives preferential treatment because of its author's seniority.
- **Condition B:** Criteria change after the results are known.
- **Condition C:** Aggregate success conceals a failed condition important to the intended audience.

#### Resolution Protocol 4.1: Proposal Comparison

Compare candidates using common criteria, fixtures and protected requirements. Record differences in implementation and test conditions. Identify what each candidate teaches, including unsuccessful candidates. Avoid averaging away failures that matter to the experience.

#### Resolution Protocol 4.2: Evidence Challenge

Ask a contributor to identify an alternative interpretation, missing condition or unsupported conclusion. Record the challenge and whether it changes the decision. Do not require unanimity, but do require an accountable explanation of unresolved concerns.

### Step 3: Spec Sheet Entry

```markdown
### Candidate comparison
Candidate / hypothesis:
Test fixture / population:
Prospective criteria:
Observed results:
Protected requirement checks:
Limitations / competing explanation:
Recommendation:
```

```markdown
### Evidence challenge
Claim:
Supporting evidence:
Challenge / missing evidence:
Effect on decision:
Follow-up owner:
```

## Phase 5: Build Shared Solutions and Accountability

### Step 1: Concept Guardrail

Collaboration does not mean design by committee. The accountable decision owner selects the next action within their authority, after considering the evidence and relevant expertise. Specialists own the implementation work entrusted to them. Production coordinates capacity and scheduling. QA verifies agreed functional conditions; design and UX evaluate the intended experience with appropriate contributors.

### Step 2: Stress-Test Audit & Diagnostics

Advance B for further investigation, not production release. Investigate visual recognition without audio and the obscured sightline condition. Confirm protected requirement checks and additional interruption cases. Re-estimate capacity with production. Authorize C or D only when the relevant evidence and capacity justify them. Record the contributions of Animation and Audio without implying that the designer originated their solution.

#### Paper exercise: close a decision without closing the problem

Imagine Animation is ready to refine B, Audio has another scheduled task, and QA has identified an untested interruption. Write a decision record that authorizes only the next bounded investigation. Identify who coordinates the schedule, who owns the visual implementation, who verifies the interruption and who decides whether the experience meets the agreed criteria. Do not assign every responsibility to Design simply because Design owns the experience.

A useful record states that B is the current investigation direction, not an approved shipping solution. Animation owns the proposed visual refinement within the agreed constraints. Production coordinates availability with the relevant leads. QA and Engineering agree on the interruption fixture; Design and UX establish the recognition evaluation. Any scope change that exceeds the authorized capacity returns to the appropriate decision owner.

#### Worked example: when to reopen

| New observation | Appropriate response |
|---|---|
| Visual-only recognition improves and protected checks pass | Review the remaining spatial concern and agreed release criteria. |
| Cue is readable but response execution remains too late | Revisit the timing hypothesis using the new evidence. |
| Cue persists after interruption | Investigate the state boundary; authorize D only if the deficiency warrants it. |
| Sightline remains the limiting condition | Re-estimate C and seek authorization. |
| All implementation tasks are complete but verification is absent | Keep the experience problem open. |

These are hypothetical follow-up outcomes, not additional MW-06 findings. A decision record should make it possible for someone who missed the meeting to understand what to do next and why.

#### Red Flag Diagnostic 5.1: The Design Committee

- **Condition A:** Nobody can identify who makes the decision.
- **Condition B:** Every contributor must approve every implementation detail.
- **Condition C:** A meeting ends with agreement but no owner, verification or next action.

#### Resolution Protocol 5.1: Decision Closure

Record the decision, rationale, owner, authorized scope, dissent and unresolved concerns. Communicate it to affected contributors. Identify the condition that would reopen it. A decision to investigate further is not approval to ship.

#### Resolution Protocol 5.2: Integrated Verification

Verify the combined implementation in representative conditions, including interruptions and dependencies. Separate functional acceptance from experience acceptance. Record failures against the original criteria and assign follow-up ownership. Do not close the problem merely because all implementation tasks are complete.

### Step 3: Spec Sheet Entry

```markdown
### Decision and verification record
Decision / accountable owner:
Rationale / evidence:
Authorized scope / implementation owners:
Deferred or rejected candidates:
Functional and experience checks:
Unresolved concerns / reopen condition:
```

## Fictional evidence records

| ID | Record | Interpretation / limitation |
|---|---|---|
| E01 | Baseline anticipation 1.5 seconds | Timing alone does not establish cause |
| E02 | A anticipation 2.5 seconds | Timing candidate |
| E03 | B differentiated cues at 1.5 seconds | Combined presentation candidate |
| E04 | C sightline proposal | Deferred implementation |
| E05 | D event contract proposal | Conditional on demonstrated deficiency |
| E06 | Combined scope 21/25 hours | Estimate, not actual cost |
| E07 | Recognition 5, 7, 10 of 12 | B meets aggregate criterion |
| E08 | Response 4, 8, 9 of 12 | A and B meet criterion |
| E09 | Unpredictability 7, 5, 2 of 12 | B meets criterion |
| E10 | Clear sightline 4, 5, 6 of 6 | Condition-specific recognition |
| E11 | Obscured sightline 1, 2, 4 of 6 | Remaining spatial concern |
| E12 | No-audio 1, 2, 2 of 4 | Remaining accessibility concern |
| E13 | Functional 7/7 for all | Limited to supplied checks |
| E14 | Additional QA and UX investigations requested | Open work, not completed evidence |

## Master deliverable: Collaborative Design Problem-Solving Brief

```markdown
### Identification and Intent
Problem ID / build:
Observed behavior:
Intended experience / protected requirements:
### Shared Investigation
Contributors / questions:
Evidence / uncertainty:
### Candidate Proposals
Candidates / hypotheses / costs:
Authorized scope / deferred work:
### Evaluation
Prospective criteria / fixtures:
Results / limitations / challenges:
### Decision and Accountability
Decision / owner / rationale:
Implementation responsibilities / contributions:
### Follow-Through
Verification / open concerns:
Next action / reopen condition:
```

### Worked example: MW-06

**Identification and Intent:** Players miss the transition from searching to attack anticipation. Preserve independent response decisions and a threatening creature. The baseline warning is 1.5 seconds.

**Shared Investigation:** Design investigates timing, Animation and Audio investigate cue differentiation, Environment Art and Level Design investigate sightlines, Engineering investigates event consistency if warranted, QA identifies interruption cases and UX investigates no-audio recognition.

**Candidate Proposals:** A and B authorized for testing. C deferred, existing sightlines included in fixtures. D conditional. Combined A+B+C planning estimate 21/25 hours with no QA contingency; authorized subset requires its own estimate.

**Evaluation:** B meets aggregate recognition, response and unpredictability criteria and supplied functional checks. A meets response only among the three player-facing criteria. B has unresolved no-audio and obscured sightline recognition; protected requirement violation count is unconfirmed. Small separate groups limit inference.

**Decision and Accountability:** Design decision owner advances B for bounded investigation, not release. Animation and Audio retain credit and implementation responsibility for cue differentiation. Production coordinates re-estimation; QA and UX define follow-up coverage. C and D remain conditional on evidence and authorization.

**Follow-Through:** Verify visual-only recognition, spatial conditions, interruption behavior and protected requirements. Reopen the candidate decision if the next investigation fails agreed criteria or reveals an unacceptable cost or requirement violation.

## Review your completed brief

Before handing the brief to another contributor, ask them to read it without your explanation. Can they identify the observed problem, distinguish the intended experience from the preferred solution, identify the question they own and understand the limits of their authorization? If they cannot, revise the brief rather than relying on another meeting to supply missing context.

For a small change, the quick worksheet may be enough. For a contested problem with multiple dependencies, the master brief provides a durable record. Neither format replaces the actual investigation. A perfectly completed template with weak evidence is still a weak decision.

Use the following review questions to assess your work:

- Does the problem statement describe player behavior rather than a requested implementation?
- Is each contributor invited for a question that could change the decision?
- Are estimates, authorizations, observations and hypotheses distinguishable?
- Were criteria established before interpreting results?
- Are unresolved conditions and protected requirements visible rather than hidden by aggregate results?
- Can the next owner identify the authorized work, verification and stopping condition?

If an answer is missing, identify the smallest useful correction. A missing owner might require a decision from a lead; a missing observation might require a playtest; an ambiguous requirement might require clarification from Design. Do not use the same remedy for every missing field.

## Transfer exercise: a problem outside combat

A traversal tutorial asks players to cross a flooded walkway using a temporary platform. Players repeatedly wait at the entrance, although the platform works correctly. Design proposes making the platform move faster. Environment Art suspects the destination is visually obscured, and UX suspects players do not understand that the platform can be called back.

Write a Collaborative Problem Note before selecting a proposal. Establish whether players notice the destination, understand the platform rules and attempt to act. Ask each contributor what observation would distinguish their explanation from the others. Identify a protected requirement: players must independently decide when to cross rather than be carried automatically.

For a first investigation, observe players approaching the walkway without coaching. Record whether they look toward the destination, attempt to call the platform and board it when available. If they understand the mechanism but dislike waiting, timing becomes a more credible candidate. If they never attempt to call it, faster movement may not address the problem. These are hypothetical interpretations, not test results.

Now assume the level designer proposes moving the destination marker, but the change would affect a nearby encounter. Identify who can authorize that scope change and what dependent behavior needs verification. A useful proposal is not automatically an authorized proposal.

### Review your reasoning

A strong answer separates the observation from the diagnosis, invites contributors for specific questions, preserves the independent crossing decision and identifies the cost of changing adjacent content. A weak answer assigns every contributor a task before establishing which explanation deserves investigation. There is no required winning proposal because the exercise deliberately supplies no test results.

## Related workbooks

Use the [[Game Design/Workbooks & Tools/Pre-Production/Prototype Planning & Evaluation Workbook|Prototype Planning & Evaluation Workbook]] to plan experiments that distinguish competing explanations. Use the [[Game Design/Workbooks & Tools/Cross-Production/Design Conviction, Iteration & Pivoting Workbook|Design Conviction, Iteration & Pivoting Workbook]] when the evidence raises a broader question about whether to retain or replace an approach.

## Closing exercise

Apply the quick worksheet to a real problem. Ask a contributor outside your discipline to challenge the diagnosis before you prescribe a solution. Record what changed, what did not and why. If nothing changed, explain what their contribution helped establish. Collaboration is useful because it improves the decision, not because every discussion must produce a different idea.
