---
{"dg-publish":true,"permalink":"/game-design/workbooks-and-tools/cross-production/finding-the-fun-designing-rewarding-gameplay-workbook/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This workbook helps you investigate whether the activity a player performs is worth doing, rather than relying on the reward they receive for completing it. Project Marsh Warden MW-07 and its teaching records are fictional.

## How to Use This Workbook

### 1. Purpose & Mindset: Make the Journey Worth Taking

Imagine a game in which players spend twenty minutes completing objectives to earn a new piece of equipment. The equipment changes how they can approach the next encounter. Players are excited when they receive it. During those twenty minutes, however, they repeatedly perform actions they find uninteresting.

Is the game rewarding, or is the reward compensating for the game?

An objective can give an activity purpose. A reward can make the outcome more meaningful, acknowledge an accomplishment, establish a new goal or introduce new gameplay. Neither automatically makes the activity itself enjoyable. If the player would rather skip the activity to receive its outcome, you may have a problem worth investigating.

This does not mean that every second of a game must be exciting or that every activity must be enjoyable in isolation. Preparation, uncertainty, tension, recovery and anticipation can all contribute to a satisfying experience. A quiet walk through an unfamiliar environment can make the eventual discovery more meaningful; a difficult encounter can make victory feel earned. The question is what those activities contribute to the player's experience and whether the contribution justifies the effort required from the player.

As a designer, your responsibility is to help the team find the fun. Experience helps you recognize potential, identify familiar problems and choose promising directions more quickly. Education introduces useful concepts and methods. A good process helps you investigate those directions with less avoidable work. None of them can guarantee that an idea will be enjoyable once people play it.

You need to build, play, test, listen, evaluate and iterate.

The mindset of this workbook is to **make the experience earn the reward**:

- **Identify the Activity:** Establish what players actually do between their current state and the desired outcome.
- **Protect the Experience:** Establish why that activity belongs in the game and what it should contribute to the player fantasy.
- **Find the Source of Satisfaction:** Distinguish the value of performing the activity from the value of completing it.
- **Test Your Explanation:** Establish what a credible comparison can reveal and what it cannot.
- **Invest Responsibly:** Improve, restructure or remove activities based on evidence and their contribution to the intended experience.

### 2. Prerequisites: What to Bring to This Session

Bring an activity you can inspect in a playable build or represent in a small prototype, its intended audience and experience, the reason a player undertakes it, the expected outcome and any available observations. If you are using a live game, choose a bounded activity rather than treating an entire session as one observation.

If you cannot build or recruit for a test, use the fictional exercises to practice structuring the investigation. Do not substitute your predictions or paper exercise results for actual player evidence.

The [Prototype Planning & Evaluation Workbook](/game-design/workbooks-and-tools/pre-production/prototype-planning-and-evaluation-workbook/) helps you qualify an experiment. The [Design Conviction, Iteration & Pivoting Workbook](/game-design/workbooks-and-tools/cross-production/design-conviction-iteration-and-pivoting-workbook/) helps you decide whether an implementation deserves further investment. This workbook focuses on diagnosing and improving the experience of performing an activity.

### 3. The 3-Step Micro-Framework

1. **Concept Guardrail:** Separate the intended experience of the activity, its outcome and the reasons players participate.
2. **Stress-Test Audit & Diagnostics:** Investigate the player's actions, decisions, feedback, effort and possible sources of satisfaction or dissatisfaction.
3. **Spec Sheet Entry:** Record the experience hypothesis, evidence, candidate changes and the next verification question.

### 4. Protocol: Three Investigation Paths

- **Path A: Improve the Activity.** Retain what the player does and address a specific issue such as poor feedback, insufficient variation or unnecessary input friction.
- **Path B: Restructure the Journey.** Change the activity or its place in the experience while preserving its intended contribution. This can include reducing repetition, redistributing decisions or changing the relationship between preparation and execution.
- **Path C: Remove or Replace the Activity.** Stop requiring an activity when its contribution does not justify its cost. Identify what would be lost, including pacing, context, learning or consequences, before replacing it.

Changing a reward is a valid design intervention when the reward itself is the problem. Do not use it as the default solution to an activity that is understood but not satisfying.

### 5. Recommended Execution Flow

Complete the phases in order when investigating an activity whose value is uncertain. Use the quick worksheet for a narrow issue during production. Compare the intended experience with the observed experience before deciding which path to pursue. Return to the relevant phase when new evidence changes the explanation.

## Quick worksheet: investigate one gameplay activity

```markdown
### Gameplay experience card
Activity / player goal:
What the player actually does:
What the activity should contribute to the experience:
Outcome / reward and its purpose:
Observed satisfying and unsatisfying moments:
What the evidence cannot establish:
Candidate explanation / protected experience:
Smallest credible comparison:
Decision owner / authorized investment:
Evidence required for the next decision:
```

## Phase 1: Separate the Journey from the Destination

### Step 1: Concept Guardrail

A player can enjoy playing an activity, enjoy finishing it, or enjoy both. They can also dislike an activity while valuing what it makes possible. Avoid treating attendance, completion or reward collection as proof that performing the activity was satisfying.

In Project Marsh Warden, the player acts as a field specialist who observes creatures, adapts their tools to the environment and makes practical decisions about how to complete assignments. The independent MW-07 investigation concerns collecting field samples from a series of small wetlands to earn access to an additional tool.

The current candidate asks players to approach each site, inspect environmental signs, select a placement for a sampling tool, wait for the sample to become available and collect it. The reward is access to a tool that expands future options. The team wants the player to feel capable through observation, preparation and adaptation. The unlock is meaningful because it changes later gameplay, but the team has not yet established that the sample-collection activity makes those moments of preparation satisfying.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

Describe your activity without referring to its reward. Describe its outcome without describing what the player does to reach it. Then identify what the journey should contribute that the outcome alone cannot provide. If you find yourself describing the same benefit in every field, revisit the intended experience.

| Element | MW-07 teaching example |
|---|---|
| Activity | Inspect the site, choose a sampling-tool placement, wait and collect. |
| Intended experience | Feel capable by reading conditions and selecting an effective approach. |
| Immediate outcome | Acquire a field sample. |
| Subsequent reward | Unlock a tool that expands future choices. |
| Protected player decision | Evaluate site conditions and independently choose a placement. |
| Open question | Does the sample-collection activity make the observation and placement worthwhile? |

The exercise does not assume that waiting is bad. Waiting might allow the player to observe a creature, reconsider a plan or manage another task. If it creates no useful experience and only delays completion, its purpose should be reconsidered. The same duration can have a different effect in a different context.

#### Paper exercise: identify what the player would miss

Consider three hypothetical versions of MW-07:

- The original activity and the unlock remain unchanged.
- The activity remains unchanged, but the player receives a different reward of comparable importance.
- The player receives the unlock immediately and does not perform the activity.

Write what each version preserves and removes. If the third version removes an important learning opportunity, the immediate unlock is not an equivalent replacement. If players can explain what they would miss about collecting samples itself, that can help identify a source of satisfaction worth investigating. Do not treat your hypothetical answers as player findings.

The second version is not automatically a valid experiment. A different reward can change a player's motivation, expectations and subsequent gameplay. Later phases establish how to compare the journey without carelessly changing the meaning of its destination.

#### Red Flag Diagnostic 1.1: Reward Compensation

- **Condition A: Completion Equals Enjoyment.** You use completion or retention evidence alone to claim the activity is satisfying.
- **Condition B: Reward Substitution.** You increase the reward whenever players describe the activity as repetitive or uninteresting, without investigating the activity itself.

> Diagnostic status: If either condition applies, separate the experience of playing from the value of the outcome before authorizing changes.

#### Resolution Protocols for Red Flag 1.1

##### Protocol A: Journey and Destination Separation

Describe the player's current goal, activity, immediate outcome and subsequent reward separately. Identify the experience each contributes. Ask what the activity would lose if its decisions or feedback were removed and what the game would lose if the reward were removed. Investigate the interaction between them rather than assuming independent effects.

##### Protocol B: Experience Evidence

Identify observations and neutral questions that distinguish the reasons a player participates from their account of performing the activity. Ask about particular moments before discussing the overall result. Record the conditions and what your evidence does not establish. Avoid leading questions that frame the activity as tedious or the reward as desirable.

### Step 3: Spec Sheet Entry

```markdown
### Phase 1: Journey and destination
Activity / intended audience:
Player goal:
Actions, choices and immediate feedback:
Intended contribution of the activity:
Immediate outcome / subsequent reward:
Protected player decision:
Potential source of satisfaction or frustration:
Evidence the explanation needs:
```

## Phase 2: Diagnose the Activity

### Step 1: Concept Guardrail

An activity is not a single design element. It is a sequence of actions, decisions, changes in the game state and feedback. Each element can contribute something different to the player's experience. Before you replace an activity, establish which part is not delivering its intended value.

Consider a lock-picking interaction. The player might enjoy interpreting the lock, choosing a tool and responding to its feedback, but dislike holding a button after finding the correct position. Removing the entire interaction could remove the part the player enjoys along with the part they don't. Making the interaction faster could also remove the time needed to interpret its clues. Diagnose the friction before changing its duration.

A meaningful decision is one in which the available information, alternatives and consequences give the player a reason to choose one approach over another. A decision does not need to be difficult or have many alternatives. Two clearly distinguishable routes can produce a useful decision. Ten routes that lead to the same experience, at the same cost and with the same information available, may produce little more than extra work.

This is not a requirement that every action contain a decision. Execution can be satisfying because of timing, precision, expression, movement or feedback. Observing an environment can be satisfying even when the player is not making a consequential choice. The purpose of a particular action depends on the intended experience.

For MW-07, protect the act of reading a wetland and choosing an effective sampling position. If you simplify placement, change the waiting period or introduce feedback, verify that the player still makes that decision independently.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

Play the activity from start to finish. Break it into moments that you can distinguish in a recording or observation sheet. Include transitions, preparation, retries and recovery rather than only the most distinctive gameplay.

For each moment, record:

- **Action:** What the player actually does, including what they observe or wait for.
- **Decision:** What the player can choose and why one choice could be preferable.
- **Feedback:** What information the player receives about the situation, their action or its consequences.
- **Experience contribution:** What the moment is supposed to add, such as mastery, anticipation, discovery, expression or relief.
- **Effort:** What the activity demands from the player, including attention, time, precision and repeated inputs.
- **Uncertainty:** What would help establish whether the moment contributes the intended experience.

Do not use this inventory as a checklist for adding more mechanics. You may find that several existing actions contribute the same thing. You may also find that a moment with few inputs contributes something important to the overall experience.

#### MW-07: establish the baseline

For this fictional isolated prototype, the player must collect one valid sample from each of three wetlands to unlock a field tool. Each site offers two marked sampling positions. A visible environmental sign indicates which position is suitable under that site's conditions. The suitable position varies between sites. This is an observation and interpretation exercise, not a dexterity challenge.

The player can inspect the sign, select either position and deploy the sampler. Both positions take 15 seconds to process. A suitable deployment produces a valid sample; an unsuitable deployment produces an invalid sample that does not count toward the goal. The player can collect the result and retry without losing resources. They cannot move to a different site while the sampler is running in this prototype. The sampler displays its progress, but the result's validity is revealed when the player collects the completed sample.

The prototype uses a fixed set of three sites and an identical unlock for each participant. These rules establish a specific comparison fixture. They are not a proposal for the final game.

| Moment | Intended contribution | Question to investigate |
|---|---|---|
| Approach the wetland | Establish the environment and its conditions. | Does the approach help the player understand the site or merely separate objectives? |
| Inspect the sign | Interpret environmental information. | Is inspection useful, understandable and relevant at each site? |
| Choose a position | Apply that information independently. | Does the player choose based on conditions or a memorized rule about location? |
| Deploy the sampler | Commit to the choice and receive feedback. | Does the feedback communicate that the chosen position and deployment were registered? |
| Process the sample | Anticipate the result of the decision. | Is the wait contributing anticipation, or does the player feel unable to do anything useful? |
| Collect and inspect the result | Learn whether the choice was effective. | Can the player understand why a sample is invalid and make a different choice? |
| Move to the next site | Apply previous learning under new conditions. | Does the new site require adaptation or repeat the same solved problem? |

#### Fictional exploratory evidence packet

Six unfamiliar participants each attempt the three-site baseline. They use the same site order, controls and unlock. All eventually complete the assignment without facilitator assistance. The following observations are fictional teaching data. They are supplied to practice diagnosis, not to claim that the game has been tested.

| Evidence | Recorded observation |
|---|---|
| E01: Fixture qualification | Both placement positions can be selected at each site. Validity follows the stated sign rule, invalid samples do not count, and the unlock occurs after three valid samples. |
| E02: First attempts | Fourteen of eighteen site-first deployments are valid. The other four initial deployments are invalid and are followed by one successful retry each. |
| E03: Processing effort | Twenty-two deployments complete; each processes for 15 seconds. No other site activity is available while processing. |
| E04: Player accounts of placement | Four of six participants describe interpreting site conditions and choosing a position as satisfying; two describe the choice as unclear or perfunctory. |
| E05: Player accounts of processing | Four of six describe the processing period as unwanted waiting; one describes it as anticipation; one reports neither. |
| E06: Player accounts of the outcome | Five of six say the unlock was desirable. All six collect the final reward. |
| E07: Observation limits | The sites use a fixed order, each participant completes one assignment, and there is no matched comparison candidate or repeat session. |

The first-attempt and retry counts reconcile. Eighteen required valid samples plus four invalid deployments produces twenty-two total deployments. At 15 seconds each, the six participants collectively encounter 330 seconds of processing, or an average of 55 seconds per participant. Each successful assignment requires at least 45 seconds of processing; retries add 60 seconds across the group. This calculation excludes inspection, movement, input and collection time, so it is not the total session duration.

The arithmetic establishes the duration imposed by the rule. It does not establish how much of that time players experienced as wasted. E05 supplies individual accounts relevant to that question, but the overlap between those accounts and unsuccessful first attempts is not provided. Do not assume the participants who disliked waiting were the same participants who made invalid deployments.

Likewise, four participants who describe placement as satisfying and five who value the unlock do not establish how many value both. Those measures answer different questions. A useful comparison will retain the meaning of the protected placement decision while investigating whether its feedback and processing period improve or undermine that experience.

#### Worked exercise: productive and unnecessary friction

Friction is the effort required to move from an intention to an outcome. Some friction is central to gameplay. Some is incidental to it.

An enemy that requires the player to learn a pattern creates a different experience from an enemy that requires twenty additional identical attacks after the player has mastered that pattern. More effort does not necessarily mean more depth. Removing all effort does not necessarily improve the experience either.

| Form of effort | Potential contribution | What could make it unnecessary |
|---|---|---|
| Reading an environmental sign | Learning, anticipation and informed decisions. | The information never changes the player's choice. |
| Executing a difficult action | Skill expression and satisfaction through mastery. | The action is imprecise because the controls or feedback are unreliable. |
| Waiting for a result | Tension, preparation or recovery. | The result is inevitable, no useful action is available and the delay provides no meaningful anticipation. |
| Repeating a task in a new context | Applying knowledge and adapting a strategy. | The conditions, effective strategy and feedback remain identical. |
| Recovering from failure | Understanding a consequence and adjusting your approach. | The retry imposes time or work without helping the player understand what failed. |

Classify the MW-07 processing period twice: once as part of a correct deployment and once following an invalid deployment. In the former case, anticipation of confirmation might contribute to the experience for some players. In the latter case, a player cannot learn that their chosen position was invalid until the delay ends. What would change if a diagnostic signal appeared soon after deployment? The signal might improve learning but remove suspense if it reveals the outcome too early. Establish what uncertainty is worth preserving before prescribing an instant result.

Now consider reducing the processing period from 15 seconds to 5 seconds. The baseline sequence of eighteen valid and four invalid deployments would take 110 seconds of processing instead of 330, assuming all choices remain unchanged. That is a reduction of 220 seconds across the six assignments, not an estimate of observed time savings in a new build. A shorter delay could change behavior, including the willingness to inspect signs or retry. You must test that possibility rather than carry the baseline behavior forward as a fact.

#### Paper exercise: diagnose rather than optimize

For each proposed change, identify the problem it might solve and the experience it could compromise.

| Proposal | Hypothesis | Protected concern |
|---|---|---|
| A: Shorter processing period | The inactive wait contributes more cost than anticipation. | Retain the environmental decision and readable result. |
| B: Diagnostic feedback during processing | Players need information that helps them understand their choices and plan corrections. | Do not automatically choose a suitable position or eliminate the need to interpret conditions. |
| C: More varied site conditions | Applying the same learned solution across sites becomes repetitive. | New conditions must change a useful decision, not simply add cosmetic differences or authoring work. |
| D: Larger final unlock reward | Completion currently lacks sufficient value. | E06 does not establish that the reward is too weak; a larger reward may leave the disliked wait unchanged. |

Select the question that most deserves investigation given E01 through E07. A useful response identifies a supported concern, an alternative explanation and a candidate comparison. The evidence suggests that processing deserves investigation, but it does not prove that duration is the sole issue. It also gives a reason to examine result feedback, especially after an invalid deployment. E07 prevents concluding that repetition across many assignments is already a demonstrated problem.

Write down one change you would not make yet and explain why. Do not authorize all four proposals and then try to determine which one improved the activity. Phase 3 establishes the comparison and its decision criteria.

#### Transfer exercise: diagnose a quiet moment

A platforming game requires a player to pause on a small ledge before entering a room with moving hazards. During the pause, the player can see the timing of the hazards and plan their route. Another ledge has an equivalent pause, but all hazards beyond it are obscured until the player enters.

Neither pause is inherently good or bad. Describe what each contributes, what unnecessary effort might exist and what observation could distinguish planning from waiting. Explain why automatically reducing both pauses by the same duration might remove useful preparation from one without addressing the information deficiency in the other.

#### Red Flag Diagnostic 2.1: Misdiagnosed Friction

- **Condition A: Duration Equals Quality.** You shorten or remove actions purely to reduce their time or input count, without identifying their contribution to the experience.
- **Condition B: Effort Equals Depth.** You retain repeated actions, delays or difficult inputs because they demand effort, without establishing what the effort contributes.

> Diagnostic status: If either condition applies, identify the affected moment and qualify its purpose before approving a change.

#### Resolution Protocols for Red Flag 2.1

##### Protocol A: Activity Decomposition

Record the actions, decisions, feedback, effort and transitions of the activity. Mark the moments that support the intended player fantasy and the moments whose contributions remain uncertain. Compare what you observe with what the activity is supposed to accomplish. Establish whether the concern belongs to the rule, its presentation, its input, its context or the transition between them. Invite relevant specialists if their expertise could distinguish these explanations.

##### Protocol B: Friction Qualification

Describe the effort under investigation and the experience it is meant to produce. Predict what would happen if you reduced it, removed it or replaced it with a different form of effort. Specify a protected decision or contribution that the change must preserve, then identify observations that could support or challenge the prediction. Compare the experience before and after the change; don't assume you have improved the game because a completion time decreased or an activity became easier.

### Step 3: Spec Sheet Entry

```markdown
### Phase 2: Activity diagnosis
Activity / candidate / fixture:
Sequence of player actions and decisions:
Moment / intended experience contribution:
Information, input and feedback:
Observed behavior and player accounts / evidence IDs:
Productive or unnecessary friction hypothesis:
Alternative explanation / evidence limits:
Protected decision or experience:
Candidate change / expected effect:
Next comparison question:
```

## Phase 3: Design a Credible Experience Comparison

### Step 1: Concept Guardrail

A test should help you decide what to do next. It is not a demonstration arranged to prove that your preferred design is better. Start by identifying the experience you want to improve, the contribution you want to preserve and the uncertainty that prevents you from making a responsible decision.

In MW-07, the exploratory evidence suggests that interpreting environmental signs and selecting a sampling position can be satisfying, while processing can feel like unwanted waiting. The desirable unlock gives players a reason to complete the assignment. It does not establish that the processing period contributes to their satisfaction.

Do not remove the unlock from every test in an attempt to measure pure fun. Goals and rewards are part of the designed experience. Removing them can change the meaning of the activity, the player's willingness to take risks and the way they interpret feedback. Instead, keep the reward equivalent when investigating the activity, and investigate reward motivation separately when it becomes the question you need to answer.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

Choose a question that can change a decision. Write a prediction and a plausible competing explanation. Identify the smallest playable comparison that distinguishes them. Establish the criteria before collecting results, including what would cause you to retain the baseline, revise the candidate or stop the investigation.

| Question | Comparison | What the comparison cannot establish |
|---|---|---|
| Does inactive waiting undermine sampling? | Baseline versus shorter processing, with equivalent feedback and reward. | Whether additional feedback would improve learning. |
| Does diagnostic feedback improve understanding? | Baseline versus additional feedback, with equivalent duration and reward. | Whether shorter processing would improve the same experience. |
| Does repeated sampling lose its decision value? | Repeated assignments with controlled variation in meaningful conditions. | Long-term retention from a single session. |
| Does the unlock motivate completion? | Equivalent activities with different disclosed reward conditions. | Whether the activity itself improved. |

A useful comparison does not have to isolate every variable in the game. It needs to isolate enough of the relevant change to support the decision. A combined candidate can be appropriate when the question concerns the combined experience, but it cannot tell you which component caused the difference.

#### MW-07 comparison fixture

Retain the baseline and authorize A and B as separate prototype candidates, subject to capacity approval. C and D remain proposals, not rejected ideas. A changes processing from 15 to 5 seconds. B retains 15 seconds and adds a diagnostic indication of the environmental condition detected at the selected position, appearing two seconds after deployment. The indication does not identify the correct alternative position or change sample validity. Final validity feedback remains at collection. These are proposed fictional test specifications, not implemented or tested changes.

| Property | Baseline | A | B |
|---|---|---|---|
| Sites and positions | Three sites, two positions each | Same | Same |
| Processing | 15 seconds | 5 seconds | 15 seconds |
| Diagnostic indication during processing | None | None | At 2 seconds |
| Final validity feedback | At collection | Same | Same |
| Validity rule and retry | Existing rule | Same | Same |
| Unlock | Existing reward | Same | Same |

B may make the result more predictable. That is part of the candidate, not a hidden variable to ignore. If the diagnostic indication removes meaningful uncertainty or makes later placements automatic, record that as a possible cost. Do not add an unrelated minigame merely to keep players busy while the sampler processes.

Use a new baseline group and two candidate groups, eight unfamiliar participants per group, each completing one three-site assignment. Allocate participants without selecting them for expected preference; distribute relevant prior experience as evenly as practical. Use two qualified site orders, four participants per order in each group, so that the last site is not always the same. Verify that both orders preserve the required rules and teaching prerequisites. Use equivalent instructions, reward disclosure, input conditions and facilitator behavior. Record deviations and missing observations. The earlier six-person exploratory packet informs the hypotheses but is not pooled with the new baseline.

Eight participants per group is a fictional resource-limited teaching choice, not a statistical sample-size recommendation. The comparison supports a bounded iteration decision, not a population-wide claim. If the team needs stronger evidence, plan recruitment and analysis appropriate to that decision.

#### Worked exercise: measure the journey and destination separately

Ask neutral questions after the assignment. Before asking about the unlock, ask the player to describe a moment they found satisfying, frustrating or uninteresting. Ask what they were trying to accomplish when choosing a position, and what information influenced that choice. Then ask what the unlock meant to them. Finally, offer an optional fourth site with no additional progression reward, explicitly disclosed before the choice. Keep the optional site and its conditions equivalent across groups. Record whether the player chooses it and why; do not interpret declining as proof of boredom. Fatigue, available time, curiosity and the desire to finish can all influence the choice.

| Measure | Recording rule |
|---|---|
| Placement satisfaction | Participant describes a specific satisfying observation or placement decision; record the reason in their own words. |
| Unwanted waiting | Participant identifies processing as unwanted inactive time; distinguish this from disliked difficulty or uncertainty. |
| First-attempt validity | Count valid first deployments out of 24 required sites per complete group; report missing sites separately. |
| Independent placement reasoning | Participant explains the relevant environmental condition and its relationship to their choice without coaching. |
| Outcome satisfaction | Participant describes the value of the unlock separately from the activity. |
| Optional continuation | Count acceptance of the fourth site and record stated reasons, without treating the count as a direct fun score. |

Do not ask whether the new version is more fun if the participant has never played the old version. Do not tell them the test is about waiting before they play. Use the same neutral prompts in every condition. Preserve contradictory observations rather than converting all responses into a single score. A participant can enjoy the placement decision, dislike the wait and still want the reward.

#### Prospective decision criteria

For this fictional exercise, establish the following criteria before examining the Phase 4 results. They are local decision aids, not industry benchmarks.

| Criterion | Candidate target |
|---|---|
| Unwanted waiting | At most 2/8 and at least two fewer participants than the matched baseline. |
| Placement satisfaction | At least 5/8 and no lower than the matched baseline count. |
| Independent placement reasoning | At least 6/8 and no lower than baseline. |
| First-attempt validity | At least 18/24 and no more than two fewer valid first attempts than baseline. |
| Functional qualification | All six checks pass. |
| Protected requirements | Zero observed violations in qualified checks. |

Outcome satisfaction and optional continuation are contextual measures, not mandatory gates. For B, improved reasoning with unchanged unwanted waiting may justify a separate learning investigation, but it does not satisfy the waiting-improvement objective. A candidate that misses a criterion may still teach you something. Record the result and decide whether the evidence justifies another bounded experiment rather than moving the threshold after seeing the data.

The six functional checks are: both positions selectable; validity follows the sign rule; processing completes at the specified duration; invalid samples do not count and allow retry; collection registers a valid sample only once; the unlock occurs after three valid samples. Check separately that no candidate automatically selects a position, changes the required interpretation or grants a different reward. Passing the fixture checks does not establish that the experience is enjoyable.

#### Paper exercise: qualify the comparison before spending capacity

Use this fictional planning estimate for prototype and evaluation work. It excludes final asset production and release verification.

| Discipline | Shared fixture and evaluation | A | B | Available hours |
|---|---:|---:|---:|---:|
| Design | 3 | 1 | 2 | 6 |
| Engineering | 1 | 1 | 3 | 5 |
| UX | 2 | 0 | 2 | 4 |
| QA | 3 | 1 | 2 | 6 |
| Total | 9 | 3 | 9 | 21 |

The planned work consumes all 21 available hours. Recruitment, participant scheduling and facilitation are assumed to be separately arranged; confirm those arrangements before authorizing the test. There is no contingency in any listed discipline. If a new two-hour QA requirement appears, identify what work could be deferred or what additional capacity must be authorized. Do not quietly omit a protected check to preserve the schedule. If only A can be tested, retain B as an open hypothesis and avoid claiming the comparison ruled it out.

#### Transfer exercise: rewards that change the activity

A racing game awards a vehicle upgrade after five races. The upgrade changes handling. A designer proposes removing the upgrade from a test to determine whether racing is enjoyable without rewards. Explain why a comparison that includes races after the upgrade would confound reward value with changed driving behavior. Design one comparison that keeps handling equivalent while investigating the journey, and a separate investigation that examines the value of the upgrade. Identify what each can and cannot establish.

A credible answer preserves the driving conditions for the journey comparison and treats the upgrade's effect on future gameplay as part of its value. It does not assume that reward-free racing is the intended product experience.

#### Red Flag Diagnostic 3.1: The Confirmation Test

- **Condition A: Moving the Goalposts.** Success criteria are selected or revised after the results are known.
- **Condition B: Reward Substitution.** Completion, reward desirability or continued play is used as proof that the activity itself improved.
- **Condition C: Unqualified Comparison.** Several changes are bundled together, but the conclusion attributes the result to one of them without supporting evidence.

> Diagnostic status: If any condition applies, qualify the comparison and narrow the conclusion before authorizing further investment.

#### Resolution Protocols for Red Flag 3.1

##### Protocol A: Experience Comparison Design

Record the question, prediction, alternative explanation, candidate changes and conditions held equivalent. Qualify the playable fixture and identify relevant differences between participant groups or sessions. Select measures that distinguish activity satisfaction, outcome value, comprehension and motivation. Record what the comparison cannot establish. Choose the smallest credible investigation that can change the next decision.

##### Protocol B: Prospective Decision Contract

Agree on the criteria, protected requirements, functional checks, available capacity and stopping conditions before collecting results. Establish how incomplete observations will be reported. If the investigation changes, preserve the original contract and record the revision and reason; do not retroactively treat revised criteria as prospective. Review results with the relevant contributors and distinguish a decision to investigate further from approval to release.

### Step 3: Spec Sheet Entry

```markdown
### Phase 3: Experience comparison plan
Question / decision this informs:
Intended activity contribution / protected requirements:
Prediction / competing explanation:
Baseline / candidates / changed variables:
Equivalent conditions / fixture qualification:
Participants / exposure / allocation:
Activity, outcome, comprehension and motivation measures:
Prospective criteria / functional checks:
Capacity / authorization / stopping condition:
Limitations / missing-data handling:
```

```markdown
### Participant observation record
Participant ID / condition / site order:
First-attempt results / retries / missing observations:
Observed decisions / independent reasoning:
Activity satisfaction / specific reason:
Processing experience / specific reason:
Outcome satisfaction / specific reason:
Optional continuation / stated reason:
Fixture deviations / protected requirement concerns:
```

## Phase 4: Iterate, Compare and Learn

### Step 1: Concept Guardrail

Experience helps you recognize familiar problems and anticipate consequences. Intuition helps you choose a promising direction when information is incomplete. Education gives you principles and methods for investigating that direction. Process helps you spend less time repeating avoidable work. None establishes that a particular implementation is enjoyable for its intended audience.

A veteran may recognize that a fifteen-second processing delay is likely to frustrate players. A junior designer may notice that the delay gives players time to anticipate the result. Both observations deserve consideration. Neither is a substitute for playing the activity and observing others play it. The value of expertise is in forming better questions, choosing useful experiments and interpreting their results, not in avoiding verification.

Iteration is not simply changing something until the team likes it. Each useful iteration should improve the experience, reduce uncertainty or establish why a direction is not worth pursuing. Sometimes the most valuable result is discovering that the original design was already doing something important.

### Step 2: Stress-Test Audit & Diagnostics

#### Fictional MW-07 comparison results

The following authored teaching records represent a hypothetical completed comparison, not real participant data. All three groups contain eight unfamiliar participants, four in each qualified site order. Each participant completes three required sites. The unlock and placement rules remain equivalent. No missing required sites or fixture deviations are reported in this fictional packet.

| Measure | Baseline | A: shorter processing | B: diagnostic feedback |
|---|---:|---:|---:|
| Unwanted waiting | 5/8 | 1/8 | 3/8 |
| Placement satisfaction | 6/8 | 6/8 | 7/8 |
| Independent placement reasoning | 6/8 | 6/8 | 7/8 |
| Valid first attempts | 19/24 | 18/24 | 22/24 |
| Unlock described as desirable | 7/8 | 7/8 | 7/8 |
| Optional fourth site accepted | 3/8 | 5/8 | 6/8 |
| Functional checks | 6/6 | 6/6 | 6/6 |
| Observed protected violations | 0 | 0 | 0 |

The following first-attempt counts provide a reconciliation exercise. Each entry is the number of valid first attempts out of three for a fictional participant. Rows do not represent matched individuals across groups.

| Participant within group | Baseline | A | B |
|---|---:|---:|---:|
| 1 | 3 | 3 | 3 |
| 2 | 3 | 2 | 3 |
| 3 | 2 | 2 | 3 |
| 4 | 2 | 3 | 2 |
| 5 | 3 | 2 | 3 |
| 6 | 2 | 2 | 3 |
| 7 | 2 | 2 | 2 |
| 8 | 2 | 2 | 3 |
| Total | 19 | 18 | 22 |

#### Instructions for the Creator

Retrieve the prospective criteria from Phase 3 before making a recommendation. Evaluate every gate separately. Do not combine the measures into a weighted fun score: a high reward rating cannot compensate for a protected requirement violation, and an increase in optional participation cannot establish that waiting improved.

| Criterion | A | B |
|---|---|---|
| Waiting: at most 2/8 and reduction of at least two | Pass: 1/8, reduction 4 | Fail: 3/8, reduction 2 |
| Placement satisfaction: at least 5/8 and no decline | Pass: 6/8 | Pass: 7/8 |
| Reasoning: at least 6/8 and no decline | Pass: 6/8 | Pass: 7/8 |
| Validity: at least 18/24 and decline no greater than two | Pass: 18/24 | Pass: 22/24 |
| Functional checks | Pass | Pass |
| Observed protected violations | Pass | Pass |

A satisfies the agreed criteria. B does not satisfy the waiting objective, even though its validity and reasoning counts are promising. A is the current direction for further verification. B remains a learning hypothesis rather than an approved change. Neither result establishes release readiness or statistical certainty.

#### Worked exercise: contradictory evidence

B has the highest optional continuation count, yet three participants describe processing as unwanted waiting. These observations can coexist. One player might enjoy interpreting a result but dislike waiting for it. Another might accept the optional site to understand a new diagnostic indicator. The count alone cannot tell you which explanation applies.

Consider these illustrative fictional observation excerpts, not additional participants: A02 describes enjoying choosing a position and appreciating the shorter delay; B03 describes learning from the indicator but wanting the result sooner; B07 accepts the optional site to see whether the indicator works in a different location. Record the behavior and explanation separately. Do not infer that everyone in a group shares the same motivation.

Calculate the validity changes relative to baseline: A loses one valid first attempt, B gains three. A remains within the prospective tolerance. This does not prove that shorter processing causes more errors, nor that B's feedback causes the improvement. Small independent groups, participant differences and site interactions limit the inference. Site-order allocation reduces one possible imbalance but does not eliminate every source of variation.

#### Paper exercise: choose the next iteration

You have three possible directions: retain A and verify it in more representative conditions; investigate whether B's diagnostic information can improve learning independently of processing duration; combine both changes. Write a prediction and a stopping condition for each. Explain which question a combined A+B condition could answer and which it could not answer without suitable comparison conditions.

A combined condition is not automatically better. Feedback delivered at two seconds leaves three seconds before processing completes in the combined candidate rather than thirteen in B. Collection may occur later. Players may have less time to interpret it, and its usefulness may depend on the presentation sequence. A comparison of A against A+B can investigate the incremental effect of feedback at the shorter duration. It cannot establish every interaction between duration and feedback. A full four-condition comparison could investigate that interaction if the decision warrants the cost.

The original 21-hour estimate has no contingency and is not a record of actual expenditure. Obtain a new estimate and authorization before committing to another experiment. Do not assume that a promising result creates available engineering or QA time.

#### Worked exercise: when your intuition was wrong

Suppose you advocated B because you believed processing should provide a learning opportunity. A meets the waiting objective and B does not. Your original reasoning was not worthless: B suggests a useful question about feedback and comprehension. But you cannot replace the agreed objective with the one B performed best against. Record the new question separately and decide whether it deserves investment.

Conversely, if you advocated A, do not dismiss B simply because A met the criteria. The learning evidence might help improve a different part of the activity. A useful designer preserves what the team learned even when the proposed implementation is not selected.

#### Transfer exercise: the reward is doing the work

A dungeon activity awards a rare cosmetic after ten completions. Completion rises after the reward is introduced, but players describe the encounters as repetitive. A designer proposes doubling the reward. Identify what the observed completion increase establishes and what it does not. Design a comparison that preserves the reward while varying encounter decisions, and explain how you would distinguish novelty from sustained improvement. Consider whether the activity is intended to be a brief supporting task or a recurring centerpiece; the appropriate investment differs.

#### Red Flag Diagnostic 4.1: Iteration Without Learning

- **Condition A: Authority as Evidence.** Seniority or confidence is used to dismiss contradictory observations.
- **Condition B: Change Without a Question.** Successive builds change several variables without identifying what the team expects to learn.
- **Condition C: Premature Closure.** A passing prototype, increased completion or a favorable comment is treated as proof that the experience is ready to ship.

> Diagnostic status: If any condition applies, recover the original question and evidence before authorizing another iteration.

#### Resolution Protocols for Red Flag 4.1

##### Protocol A: Evidence Reconciliation

Compare observations against the prospective contract. Reconcile denominators, missing records and fixture deviations. Preserve conflicting evidence and distinguish behavior, reported experience and interpretation. Record what each candidate establishes, what remains uncertain and what would change the recommendation. If a new question emerges, give it its own criteria rather than retroactively changing the original ones.

##### Protocol B: Bounded Iteration and Verification

Select the next investigation based on its expected decision value, cost and protected requirements. Record the changed variables, prediction, owner, authorized capacity and stopping condition. Retest the relevant experience and functional conditions. Stop when the decision is sufficiently supported for its current scope, the authorized investigation ends or further investment is no longer justified. A decision to advance a candidate is not release approval.

### Step 3: Spec Sheet Entry

```markdown
### Phase 4: Iteration and evidence decision
Question / build / comparison contract:
Results by criterion / missing observations:
Conflicting evidence / alternative explanations:
What each candidate taught us:
Decision / rationale / confidence limits:
Next hypothesis / changed variables / protected requirements:
Owner / authorized capacity / stopping condition:
Verification / conditions for reopening:
```

## Phase 5: Preserve and Scale the Fun

### Step 1: Concept Guardrail

A successful prototype establishes something about the conditions under which it was evaluated. It does not establish that the activity will remain satisfying across an entire campaign. The first time a player interprets a wetland sign, they may enjoy discovering its meaning. The tenth time, the same sign may be a routine instruction. Neither observation makes the original design inherently wrong. Learning changes what the activity demands of the player.

Preserve the contribution of the activity rather than every detail of its implementation. A familiar decision can provide a welcome moment of competence or recovery between demanding encounters. It does not need to become more complicated every time it appears. Conversely, a recurring centerpiece may need new relationships, constraints or opportunities for expression to remain worthwhile after its basic rules are understood.

Rewards can acknowledge mastery and give players reasons to revisit familiar activities. They become a concern when the team increases the required repetition or the reward's desirability to maintain participation without investigating declining satisfaction. Do not assume that every player who pursues a reward dislikes the journey, or that every player who stops has become bored.

### Step 2: Stress-Test Audit & Diagnostics

#### Instructions for the Creator

Identify the experience contribution that justified advancing the candidate. Separate it from the fixture details that can change. Identify how the activity will appear across the intended game: frequency, duration, surrounding activities, audience experience, progression state and available alternatives. Choose representative conditions rather than testing only the best authored example.

For MW-07, A is the direction for further verification. The player still reads a sign and independently selects a sampling position; processing takes five seconds. B's diagnostic feedback remains an open learning hypothesis. Neither is approved for release. The following content proposals are exercises for planning future work, not additional observed results.

| Proposed variation | What changes | Experience question |
|---|---|---|
| New wetland appearance | Art and surroundings; same sign relationship | Does presentation support readability without changing the decision? |
| Reversed suitable position | Spatial arrangement; same sign rule | Does the player interpret the sign rather than memorize a location? |
| Different qualified environmental condition | Relevant information and its relationship to suitability | Can the player apply prior learning to a new decision? |
| More distant sampling positions | Traversal effort | Does the journey add useful observation or merely delay deployment? |
| Larger assignment reward | Outcome value | Does participation change independently of activity satisfaction? |

The first variation can be valuable for atmosphere even if it adds no mechanical depth. The second helps expose memorized responses but may become routine once the sign is understood. The third requires a qualified rule and readable feedback before it can be tested. The fourth may contribute pacing in a full level even if it would be unnecessary in the isolated fixture. The fifth is a reward investigation, not a gameplay improvement by itself.

#### Paper exercise: meaningful variation

Create six proposed sampling sites. For each, identify the relevant sign, the two possible positions, the rule that determines suitability and the information needed to make the decision. Keep the original rule for at least two sites. Propose a new condition for another site and explain how the player would learn it before being assessed on it. Identify one site that offers a useful change in atmosphere without claiming a new mechanical challenge.

Now remove the artwork descriptions and compare the decisions. If all six sites can be solved using the same memorized position, the collection offers less decision variety than its presentation suggests. If all six require unrelated rules, the collection may undermine learning and mastery. Revise the family according to its intended role, not a requirement that every site be unique.

#### Worked exercise: the cost of repetition

Consider a hypothetical expanded assignment with twelve required valid samples and one deployment per site. At the original fifteen-second duration, processing alone takes 180 seconds. At A's five-second duration, it takes 60 seconds. The difference is 120 seconds. With three additional unsuccessful deployments, the totals become 225 and 75 seconds respectively, a difference of 150 seconds. These are arithmetic scenarios, not predicted completion times or satisfaction results. They exclude travel, inspection, selection and collection, and assume the same number of deployments in each condition.

A designer could reduce the assignment from twelve sites to six, vary the decisions or distribute sampling between other activities. Each addresses a different question. Shortening the timer reduces inactive time per deployment; reducing the site count changes exposure and potentially the perceived accomplishment; variation changes what the player needs to understand. Do not treat these interventions as equivalent because they all might reduce complaints.

#### Plan a sustained-experience investigation

Use a qualified A fixture before expanding its content. The first follow-up should verify the original decision in representative conditions using the Phase 3 contract and a comparable baseline. A later investigation can compare a repeated-rule content family against a family with qualified meaningful variation. Keep processing duration, assignment length, reward disclosure and relevant presentation quality comparable. Use a new question and prospective criteria for sustained experience; do not reuse the original waiting gate as proof of long-term enjoyment.

For a fictional planning example, recruit two groups of eight participants for three assignments on separate sessions, with three required sites per assignment. Each complete group provides 72 required site opportunities across the three sessions, but only eight participants. Record missing sessions and opportunities separately. Compare early and late observations within each participant where available; do not treat the 72 opportunities as independent people. Establish equivalent session spacing and instructions, and record previous experience and outside exposure where relevant.

| Proposed follow-up measure | Why record it |
|---|---|
| Placement satisfaction by session, with reasons | Distinguish continued decision value from initial novelty. |
| Independent reasoning on unfamiliar qualified conditions | Investigate transfer rather than memorization. |
| Unwanted waiting and retry effort | Detect recurrence of the original problem. |
| Outcome desirability and optional continuation reasons | Investigate motivation without equating participation with enjoyment. |
| Missing sessions and reasons where available | Avoid interpreting only the experiences of participants who return. |

For this planning exercise, propose a local decision contract before recruitment: at least six of eight participants in the variation group should complete all three sessions for the planned paired review to be usable; among those with complete records, at least five should describe a specific satisfying placement decision in the final session, and the count should not decline by more than one from their first session. These are illustrative feasibility and experience gates, not population estimates or universal standards. If fewer than six complete, report the limitation and reconsider the investigation rather than declaring the candidate unsuccessful on enjoyment. Compare the same measures in the repeated-rule group; a passing variation group alone does not establish superiority. Set any superiority criterion before collecting evidence if that is the decision being made.

#### Regression and content acceptance

A content author can inadvertently replace interpretation with a visible marker that always points to the correct position. A presentation change can obscure the sign. A new reward can encourage players to rush through a decision. A timing change can break result collection. Functional correctness and experience quality need separate checks.

| Representative check | Expected behavior | Review responsibility |
|---|---|---|
| Both positions selectable | Player can independently choose either position | QA / Engineering |
| Valid and invalid deployment | Result follows the qualified sign rule; invalid samples do not count | QA / Design |
| Processing and collection | Five-second candidate duration; correct result at collection | QA / Engineering |
| Retry | Player can retry without resource loss in the current fixture | QA |
| Assignment completion | Unlock only after three valid samples in the original fixture | QA / Design |
| Readability in representative sites | Relevant sign can be perceived and interpreted without revealing the answer automatically | Design / UX / relevant artists |
| Repeated exposure | Player accounts and observed reasoning support the intended contribution | Design / UX |

The table is proposed follow-up coverage, not a replacement for the six functional checks recorded in Phase 4. Adapt completion checks if an authorized future assignment changes its required count. Record the applicable fixture and revision rather than silently changing the original contract. Use the [Content Design & Scaling Workbook](/game-design/workbooks-and-tools/production-and-maintenance/content-design-and-scaling-workbook/) when the activity needs a reusable content family and authoring acceptance process.

#### Worked exercise: when to stop iterating

Suppose a follow-up verifies A against the original criteria and representative content, with no new protected violations. The team has a limited milestone budget and another core activity remains untested. A further sampling experiment might yield a small improvement, but it would displace that investigation. Record the value of the unanswered question, the cost of resolving it and the consequences of leaving it open. Retaining A for the current milestone may be appropriate even if a better version is conceivable. This hypothetical outcome does not close MW-07's actual fictional evidence record; the follow-up has not occurred.

If the follow-up instead reveals that players cannot interpret signs in common environments, reopen the relevant experience requirement. If a larger reward increases participation while accounts of repetitive decisions worsen, investigate the activity and reward separately. If the activity is a minor supporting task and its effort exceeds its contribution, consider reducing or replacing it rather than building a new progression system around it.

#### Red Flag Diagnostic 5.1: Scaling the Reward Instead of the Experience

- **Condition A: Novelty Mistaken for Durability.** A first-session result is used to justify repeated exposure without further investigation.
- **Condition B: Quantity Mistaken for Variety.** Content counts increase while the relevant decisions remain unchanged, despite an intended need for adaptation.
- **Condition C: Reward Escalation as Repair.** Participation is maintained through stronger incentives while known gameplay concerns remain unexamined.

> Diagnostic status: If any condition applies, identify the activity's intended role and the evidence needed before expanding its scope.

#### Resolution Protocols for Red Flag 5.1

##### Protocol A: Experience Preservation and Variation

Record the activity's protected contribution, qualified rules, variable content properties and intended exposure. Identify representative combinations and learning prerequisites. Compare repeated and unfamiliar conditions where the decision warrants it. Preserve useful familiarity as well as opportunities for adaptation. Do not add complexity solely to make a content family appear varied.

##### Protocol B: Regression and Investment Review

Establish functional and experience acceptance separately. Assign verification and content responsibilities to the appropriate contributors. Review new evidence against the intended role and available capacity. Retain, revise, restructure or remove the activity as justified. Record unresolved concerns, the stopping condition and what would reopen the decision. Do not equate a completed implementation with a verified experience.

### Step 3: Spec Sheet Entry

```markdown
### Phase 5: Experience preservation and scaling
Activity role / expected exposure:
Protected experience / qualified rules:
Variable properties / meaningful variation / learning prerequisites:
Representative content and regression cases:
Sustained-experience question / comparison / prospective criteria:
Evidence limits / missing conditions:
Owners / authorized capacity / acceptance responsibilities:
Investment decision / stopping and reopening conditions:
```

## Master deliverable: Gameplay Experience & Iteration Brief

Use this record to communicate the current investigation and its decision. Link to existing playtest, specification and content records rather than duplicating them. A small investigation may only need the quick worksheet.

```markdown
### Identification and Intent
Activity / question ID / build / audience:
Player goal / outcome / intended experience contribution:
Protected requirements / role in the overall game:
### Activity Diagnosis
Actions / decisions / feedback / effort:
Observed satisfaction and dissatisfaction / reward motivation:
Evidence / alternative explanations / unknowns:
### Comparison Contract
Baseline / candidates / controlled conditions:
Prospective criteria / recording rules / functional checks:
Owners / authorized scope / capacity:
### Iteration Decision
Results by criterion / contradictory evidence / limitations:
Decision / rationale / what each candidate taught us:
Next hypothesis / verification / authorization:
### Preservation and Scaling
Protected contribution / variable content properties:
Representative conditions / sustained-experience question:
Regression ownership / acceptance / stopping and reopening conditions:
```

### Worked example: MW-07

**Identification and Intent:** The player collects one valid sample from each of three wetlands to unlock a field tool. The intended experience is interpreting environmental conditions and independently choosing a suitable sampling position. Preserve the choice, validity rule, retry and unlock contract.

**Activity Diagnosis:** E01 through E07 describe the exploratory fixture and six participants. Four describe placement as satisfying and four describe processing as unwanted waiting; five find the unlock desirable. All complete the assignment. These accounts do not establish that reward desirability caused completion. Twenty-two deployments at fifteen seconds impose 330 seconds of processing across the group.

**Comparison Contract:** A reduces processing to five seconds. B retains fifteen seconds and adds diagnostic information at two seconds. The three groups of eight use equivalent rules and reward disclosure, with two qualified site orders. The 21-hour estimate covers shared work and both candidates with no contingency; actual expenditure is not supplied. Use the prospective Phase 3 criteria without revision.

**Iteration Decision:** Baseline/A/B unwanted waiting is 5/1/3 of eight; placement satisfaction 6/6/7; reasoning 6/6/7; valid first attempts 19/18/22 of 24. Each passes six functional checks with zero observed protected violations. A meets the agreed gates; B misses the waiting gate but raises a useful feedback hypothesis. Advance A for further verification, not release. A combined candidate is untested and requires a new comparison and authorization.

**Preservation and Scaling:** Preserve interpretation and independent choice. Qualify new site conditions and investigate repeated exposure before expanding required sampling. The proposed multi-session comparison and regression coverage are future work, not results. Obtain capacity approval. Reopen the decision if representative verification fails or evidence changes the intended contribution. No release decision has been made.

## Evidence index and review

| Record | Location | Disposition |
|---|---|---|
| E01 through E07 (exploratory fixture and observations) | Phase 2 | Fictional baseline diagnosis; not pooled with later groups |
| Comparison specifications and criteria | Phase 3 | Prospective fictional contract |
| Capacity estimate | Phase 3 | Planning estimate, not expenditure |
| Comparison results and participant validity counts | Phase 4 | Fictional evidence supporting a bounded next decision |
| Combined candidate and follow-up proposals | Phases 4 and 5 | Untested hypotheses and planning exercises |

Before handing the brief to another contributor, ask whether they can identify what the activity contributes, which observations support the diagnosis, why the candidate was selected and what remains unverified. Ask them to distinguish the reward's value from the activity's value. If the brief cannot support those distinctions, improve the evidence or clarify the decision rather than adding more documentation.

## Related workbooks

Use the [Playtest Planning & Iteration Workbook](/game-design/workbooks-and-tools/production-and-maintenance/playtest-planning-and-iteration-workbook/) to plan participant recruitment, observation and retesting. Use the [Balance & Tuning Workbook](/game-design/workbooks-and-tools/production-and-maintenance/balance-and-tuning-workbook/) when the investigation concerns established parameter relationships. Use the [Design Health Check Workbook](/game-design/workbooks-and-tools/production-and-maintenance/design-health-check-workbook/) when the activity is one symptom of a wider playable-build problem.

## Closing exercise

Choose an activity in your own game that players repeat to achieve a desirable outcome. Play it at its intended frequency, not only once. Identify a moment worth preserving, a moment whose contribution is uncertain and a reward that gives the activity purpose. Write one testable question and a bounded comparison. Invite another person to challenge your explanation. Record what you learn, including evidence that contradicts your preferred solution.

The destination matters. So does the journey. Your job is to understand how they work together and make the experience worth the player's time. No amount of seniority, confidence or documentation replaces the work of finding out.
