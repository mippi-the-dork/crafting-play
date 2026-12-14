---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/community-feedback-and-patch-communication/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

Players don't read internal design briefs. They experience what changes and decide whether the explanations match the game.

## Write patch notes around player impact

| Internal change | Public description |
|---|---|
| Reward table 15 to 10 | Daily delivery now correctly grants 10 credits |
| Duplicate key handling | Repeated claims no longer grant extra rewards |
| Revised input tolerance | Quick presses near animation end are accepted more reliably |
| Eligibility validation | Event now shows why a player can't join |

Be honest about known issues and what's being investigated. Don't promise compensation until eligibility and the recovery plan are established.

## Interpret feedback before treating it as a vote

People who post are not necessarily a representative sample. A specific report may identify a real problem even if it receives few votes. Keep reports with reproduction steps separate from proposed solutions. Look for the underlying need and compare it with play observations and telemetry.

Work with community, support, localization and accessibility specialists. Design explains rule changes and expected outcomes. Avoid sharing private data, unreleased commitments or exploit steps that increase harm.

Read [[Game Design/Playtesting Iteration and Evidence/Player Interviews and Feedback\|Player Interviews and Feedback]], [[Game Design/Multiplayer Design/Player Communication\|Player Communication]], [[Game Design/Live Game Design and Operations/Live Balance Changes and Player Trust\|Live Balance Changes and Player Trust]] and [[Game Design/Live Game Design and Operations/Live Incident Triage\|Live Incident Triage]]. Valve's Steamworks *Events and Announcements Tools* documentation offers an example of publishing and classifying updates.

## Turn reports into design questions

A player writes that a boss is impossible since the patch. Another says it's finally interesting. Neither statement gives you enough information to tune an attack.

Record the observed situation, affected version, encounter stage and what each player expected. A report might reveal that the shield warning is hard to see with the new lighting, while an experienced player who already knows the timing has no problem. Lowering the boss's health won't repair that warning.

Write the public note around facts the team can support. For a fictional fix:

> The shield charge now uses a distinct animation and sound before the attack. The damage and timing haven't changed. We're checking whether players can identify the charge more reliably in crowded fights.

The note explains what changed and what didn't. It doesn't claim the problem is solved before the evidence is available. If you later discover the timing also changed, correct the note.

For larger patches, separate expected rule changes, known issues, recovery information and the next status update. Work with community and support so a player asking the same question through a different channel gets the same answer. See [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|Feedback and State Communication]] and [[Game Design/Game Design Production and Collaboration/Design Reviews and Feedback\|Design Reviews and Feedback]].

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.

Community communication is different from individual reports and investigations. See [[Game Design/Social and Community Systems Design/Community Onboarding and Belonging\|Community Onboarding and Belonging]] and [[Game Design/Social and Community Systems Design/Reporting Moderation and Appeals\|Reporting Moderation and Appeals]].

### Explain a change through an observable player outcome

Imagine a patch changes a workshop interaction so that a player can inspect an unavailable machine without committing a resource. The old interaction rejected every request when the machine was locked. The new one allows inspection but retains the original commitment requirements.

A public explanation could describe the new behavior directly: players can now inspect locked machines and see their requirements without spending resources. This is more useful than saying the machine interaction system was improved.

| Part of the change | Evidence to establish |
|---|---|
| Inspection now available | Locked machine can display requirements |
| Spending remains restricted | Ineligible commitment changes nothing |
| Previous valid actions remain available | Regression fixtures pass |
| Existing saved state preserved | Old machine and resource records remain valid |

Avoid promising that the change resolves every reported issue involving machines. It addresses one particular interaction. Other complaints may concern unclear requirements, animation, placement or a separate defect.

Use the same examples when briefing support and community teams. If a player still cannot inspect a particular machine, the report can be compared against the declared behavior and relevant build instead of being dismissed because a broad fix was announced.

Write public notes after verifying the released behavior, not merely the proposed design. Communicate important remaining limitations where they affect a player's decision. Patch communication is part of the interaction: it helps people form an accurate expectation of what will happen when they return.

## Trace a report to a design decision

Imagine twelve reports after a shield-charge update. Nine describe being hit without seeing the warning. Three say the new charge is too easy. During a controlled test, eight of ten participants identify the warning when alone with the boss, but only four do so when two additional enemies are present.

Those fictional results suggest the problem may be visibility during a crowded fight. They do not prove that the animation alone is at fault. The player may be looking in another direction, responding to a different cue or unable to distinguish overlapping sounds.

| Record | Example |
|---|---|
| Report | Unexpected shield hit |
| Condition | Crowded encounter |
| Evidence | 4 of 10 recognize warning |
| Alternative explanation | Competing enemy cues |
| Change to test | Distinct windup and sound |
| Unchanged values | Damage and timing |

Run the same test after changing only the warning presentation. Include players who already recognize the cue and players who have not seen it before. Record whether the intended cue was perceived before the attack, which action the player chose and whether it was possible to react. Don't infer understanding from surviving the attack alone.

### Copy-ready report-to-decision record

```text
Build and encounter:
Reported problem:
Affected players or conditions:
Observed behavior:
Evidence and limitations:
Competing explanations:
Proposed change:
Values held constant:
Acceptance and regression tests:
Public patch explanation:
Remaining unknowns:
```

Design should supply the mechanical explanation and evidence. Community and support should help decide how and where to communicate it. If an issue is still being investigated, be specific about its known effects without promising a fix that hasn't been verified.

## Communicate a partial fix without promising complete recovery

Suppose the festival reward fault has been contained. New eligible deliveries now receive the intended ten credits, but some players who completed an earlier delivery still have a missing reward. The team has not finished establishing which completions qualify for recovery.

These are different player-facing states. The repaired delivery path does not establish that historical entitlements have been reconciled.

| Verified condition | Appropriate communication |
|---|---|
| New claims are disabled | Explain the temporary restriction and supported alternatives |
| New claim path verified and reopened | Explain that new eligible claims use the corrected rule |
| Historical scope under investigation | State that earlier missing rewards are being investigated |
| Recovery policy approved | Explain eligibility and the applicable process |
| Recovery applied and verified | Describe the confirmed outcome and remaining exceptions |

A fictional patch note after reopening could read: New eligible festival deliveries now award ten credits. We're still investigating earlier completed deliveries that did not award credits. The correction to new deliveries does not yet restore those missing rewards.

The example deliberately avoids a recovery date, guaranteed compensation or a claim that every affected account has been identified. Include an approved support route and the next communication commitment when those are established. Do not ask players to repeat an activity merely to prove they deserve a reward already earned.

Test the explanation against three readers: someone about to start, someone who received the correct reward, and someone whose reward is missing. Each should understand whether they can play now and whether any action is required. If a player cannot distinguish the current fix from the historical recovery, revise the explanation.

Use [[Game Design/Live Game Design and Operations/Live Incident Triage|Live Incident Triage]] to establish confirmed scope and [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation|Rollback Recovery and Compensation]] to distinguish approved recovery from proposed remedies.
