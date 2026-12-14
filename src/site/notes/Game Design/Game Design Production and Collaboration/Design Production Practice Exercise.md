---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/design-production-practice-exercise/","dg-note-properties":{},"title":"Design Production Practice Exercise"}
---

> **Status: Needs Polish.** Original paper exercise for planning a playable feature, handling dependencies and reviewing a scope change.

## Workshop Access

You're building a small workshop room for an exploration game. The player finds a key, uses it to unlock a door and reaches a repair bench. They're supposed to understand why the door is locked, recover from a failed attempt and keep their progress across a checkpoint reload.

This exercise isn't about predicting a real studio schedule. It's a simplified planning model that makes the dependencies and trade-offs visible. Use paper or a spreadsheet. Assume the seven-day window has already been agreed for a feature review, not a commercial release.

## 1. Establish the feature contract

- The player starts without the key. The door is locked.
- Using a locked door without the key gives a readable locked cue and changes nothing.
- Collecting the key makes it available without further pickups, until an earlier checkpoint is loaded or a new game starts.
- Using the door with the key opens it. Repeat use doesn't consume another key or close the door.
- The open door permits traversal to the bench.
- A checkpoint stores key ownership and door state together. Reloading restores both, including whether the key can still be collected. The player can retry the route from the checkpoint.
- The locked cue has text and an audio cue. The text doesn't rely on color. A successful unlock has its own text confirmation, and the door visibly opens.
- There are no alternate doors, lockpicking, multiplayer or random key placement in this delivery.

Write these requirements in your own feature brief. Use [[Game Design/Game Design Production and Collaboration/Game Design Documentation\|game design documentation]] and [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA\|acceptance criteria]] if you're unsure how to phrase them.

## 2. Plan the work

There is one available person in each discipline, and each person can complete at most one task-day per day. Tasks take the listed consecutive whole days. All prerequisites must finish on an earlier day before a task starts. The team starts on Day 1. No overtime, part-days, task splitting or cross-discipline substitutions. Assume all listed tasks fit their estimates, including the planned bug-fix turn.

| ID | Task | Owner | Days | Prerequisites |
|---|---|---|---|---|
| A | Approve feature contract | Design | 1 | None |
| B | Key, door and checkpoint state | Engineering | 2 | A |
| C | Workshop route and key placement | Level design | 2 | A |
| D | Locked and success text cues | UX | 1 | A |
| E | Hook up locked audio cue | Audio | 1 | B |
| F | Integrate route and door with UX | Engineering | 1 | B, C, D |
| G | Run feature acceptance cases | QA | 1 | E, F |
| H | Fix the known checkpoint defect found at G | Engineering | 1 | G |
| I | Retest and record results | QA | 1 | H |

Assume the defect at G is part of this scripted scenario, not a prediction that QA will always find exactly one defect. For the initial exercise, the door resets to locked after reloading an open-door checkpoint.

Before looking at the worked plan, draw seven columns and schedule each task. Identify the longest prerequisite chain. Can the level designer start work before the engineer finishes B? Can QA start G as soon as the locked audio cue is finished?

## 3. Worked baseline

Schedule the tasks yourself. Compare the earliest start of each task with the dependency list, then compare your result with one valid schedule.

> [!EXAMPLE]- Reveal the baseline schedule
>
> | Day | Design | Engineering | Level design | UX | Audio | QA |
> |---|---|---|---|---|---|---|
> | 1 | A | | | | | |
> | 2 | | B (1/2) | C (1/2) | D | | |
> | 3 | | B (2/2) | C (2/2) | | | |
> | 4 | | F | | | E | |
> | 5 | | | | | | G |
> | 6 | | H | | | | |
> | 7 | | | | | | I |
>
> There are 11 person-days of effort across the team. The seven-day chain A, B, F, G, H, I is a lower bound on completion, and this schedule meets it. The chain through E instead of F also takes seven days. Level placement and UX can proceed against the approved contract in parallel with B. G needs both E and F, so neither is sufficient alone.

## 4. Handle a late request

At the end of Day 3, someone proposes a lockpicking alternative. Assume the proposed additional scope requires:

| ID | Task | Owner | Days | Prerequisites |
|---|---|---|---|---|
| J | Integrate an alternative lockpicking path | Engineering | 2 | B, C, D |
| K | Verify the alternative path and checkpoint behavior | QA | 1 | J, G |

Keep all original tasks and durations. The proposal changes F to also depend on J, and H to also depend on K. The feature is not eligible for acceptance until I is complete. These are assumptions of the exercise, not an estimate for implementing lockpicking in a real game.

If you accept the request, Days 4 and 5 become J, Day 6 becomes F, Day 7 becomes G, Day 8 becomes K, Day 9 becomes H and Day 10 becomes I. E can still happen on Day 4. The new chain A, B, J, F, G, K, H, I takes ten days. Total effort rises to 14 person-days.

You can't fit the revised scope into seven days under these rules. Choose one of these responses and write a decision record:

- Defer lockpicking and retain the seven-day review.
- Extend the review to Day 10 or later with agreement from the appropriate owners.
- Propose an alternative scope, obtain new requirements and estimates, and build a fresh plan. Don't assume removing an unrelated task will shorten the critical path.

Explain which player experience the request serves, what evidence would justify it and what your decision means for people already working on the feature.

## 5. Review the feature

Write acceptance cases before Day 5. The following cases describe the baseline, without lockpicking.

| ID | Setup and action | Expected outcome |
|---|---|---|
| T1 | Start new game, try the door without key | Locked state remains, readable text and audio cue. |
| T2 | Collect key | Key owned, door still locked. |
| T3 | With key, use door | Door opens visibly, success text is shown, key remains owned. |
| T4 | Use open door again | Door remains open, key remains owned. |
| T5 | Proceed through open doorway | Bench reachable without a collision blocker. |
| T6 | Save and reload after key collection but before opening | Key owned, door locked. |
| T7 | Save and reload after opening | Key owned and door open, bench still reachable. |
| T8 | Save and reload before collecting key | Key not owned, door locked, key still obtainable. |

In the scripted scenario, G finds T7 failing. Record expected and actual state, then assign H to correct the restoration behavior. I reruns all eight cases because the fix affects saved state and its dependent traversal. If I fails, the gate is not met at Day 7. The model schedules the attempt to retest, not guaranteed success.

A paper review can check whether these cases follow from the rules. It can't verify collision, sound, text readability or actual save behavior. Build the prototype if you want to gather that evidence. Ask someone unfamiliar with it to play and observe whether the locked cue helps them understand what to do. That is a separate design validation question.

## 6. Hand off the result

Use the [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check]] if players struggle to reach the bench even though the rules pass. Use the [[Game Design/Workbooks & Tools/Post-Mortem/Design Autopsy Workbook\|Design Autopsy]] after the exercise to compare your original plan against the revised plan. Identify one uncertainty you'd investigate earlier next time.

Deliver the brief, schedule, change record, test cases and a decision about feature readiness. Mark all unperformed implementation tests as untested rather than passed.

For the study path, see [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|Game Design Production and Collaboration]].

## Add a resource constraint without changing the longest dependency chain

Run a new variant of the baseline, without lockpicking. Add task L, Integrate checkpoint diagnostics, taking one Engineering day after B. QA needs the diagnostics to verify the feature, so G now requires E, F and L. All other original tasks, owners and estimates remain unchanged.

The new dependency chain A, B, L, G, H, I is also seven days, just like the chain through F. But F and L share the same engineer. Neither may start before Day 4 and they cannot run together.

| Day | Engineering | Audio | QA |
|---|---|---|---|
| 2 to 3 | B | | |
| 4 | F | E | |
| 5 | L | | |
| 6 | | | G |
| 7 | H | | |
| 8 | | | I |

Design, level design and UX retain their original baseline tasks. Total effort is now 12 person-days, and the earliest feasible review is Day 8 under the one-engineer rule. Swapping F and L on Days 4 and 5 gives the same finish.

Now assume a second qualified engineer is available on Day 4 and can complete L independently without additional integration work. F and L can finish together, allowing G on Day 5, H on Day 6 and I on Day 7. The total effort stays at 12 person-days.

This isolates a resource constraint rather than extending a prerequisite chain. It doesn't imply that adding a person to an actual project always saves a day. Coordination, specialist knowledge and shared code can change the estimate.

Write a plan comparing extension, reassignment and deferral. If the diagnostics are necessary to meet the acceptance criteria, don't remove them merely to preserve the date. See [[Game Design/Game Design Production and Collaboration/Development Dependencies and Risk\|Development Dependencies and Risk]] and [[Game Design/Game Design Production and Collaboration/Milestones and Readiness Gates\|Milestones and Readiness Gates]].

## Variant: introduce a specialist availability constraint

Return to the original seven-day Workshop Access baseline, without lockpicking or the diagnostics task. All tasks, dependencies and durations remain unchanged. In this variant, the audio specialist is unavailable on Day 4 and is available on Day 5 onward. No other discipline may perform E.

Before examining the schedule, identify whether the level designer, UX designer or engineer can use the missing audio day to preserve the original review date. Remember that G requires both E and F.

> [!EXAMPLE]- Reveal a feasible schedule
>
> | Day | Engineering | Audio | QA |
> |---|---|---|---|
> | 2 to 3 | B | | |
> | 4 | F | Unavailable | |
> | 5 | | E | |
> | 6 | | | G |
> | 7 | H | | |
> | 8 | | | I |
>
> Design, level design and UX retain their original baseline schedule. E cannot finish before Day 5, so G cannot begin before Day 6. The remaining G, H and I chain requires three consecutive days at minimum. The earliest feasible review is Day 8. Total effort remains 11 person-days.

Now assume the audio specialist is also unavailable on Day 5. The earliest E completion is Day 6, G starts Day 7 and the earliest review becomes Day 9. Additional engineering availability cannot shorten this chain under the exercise rules.

### Compare the plans

| Audio availability | Earliest review | Effort |
|---|---:|---:|
| Day 4 onward | Day 7 | 11 person-days |
| Day 5 onward | Day 8 | 11 person-days |
| Day 6 onward | Day 9 | 11 person-days |

Write a decision record for the second scenario. Consider moving the review, securing a qualified replacement under a revised staffing contract or proposing a different scope for a preliminary review. A preliminary review without the required audio evidence is not acceptance of the original feature.

- [ ] Preserve the original prerequisites in each schedule.
- [ ] Verify that no task uses an unavailable specialist.
- [ ] Verify that all original tasks are scheduled exactly once.
- [ ] Distinguish calendar duration from person-days.
- [ ] State what evidence remains unavailable if the review scope changes.

See [[Game Design/Game Design Production and Collaboration/Development Dependencies and Risk|dependencies and risk]] and [[Game Design/Game Design Production and Collaboration/Milestones and Readiness Gates|readiness gates]]. The exercise assumes the planned retest succeeds for scheduling purposes only; actual readiness still depends on its result.

## Variant: compare two forms of parallel work

Return to the original Workshop Access baseline without lockpicking or diagnostics. The team considers adding a second qualified engineer from Day 2 onward. The existing tasks and prerequisites remain unchanged, and tasks cannot be split.

There is no way for a second engineer to shorten the seven-day minimum: B takes two consecutive days, F depends on B, G depends on F and E, H follows G, and I follows H. The additional person can help on other work but cannot advance this feature's review under the stated task rules.

Now return to the diagnostics variant, where both F and L require an engineer on or after Day 4 and must finish before G. Compare the two scenarios.

| Scenario | Engineers available | Earliest review | Total effort |
|---|---:|---:|---:|
| Baseline | 1 | Day 7 | 11 person-days |
| Baseline | 2 | Day 7 | 11 person-days |
| Diagnostics | 1 | Day 8 | 12 person-days |
| Diagnostics | 2 | Day 7 | 12 person-days |

For the final row, assume the second engineer is qualified and available on Day 4, and F and L can proceed independently. No coordination overhead is modeled. The second engineer's unused availability is not counted as task effort.

Explain why an additional resource helps in one case but not the other. Draw the prerequisite graph and mark tasks competing for the same specialist. Revisit the decision if the second engineer could instead help another delayed feature.

See [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility|feature feasibility]] and [[Game Design/Game Design Production and Collaboration/Development Dependencies and Risk|dependency planning]].

## Interactive exercise: Workshop Access Planner

```play-lab
production-planner
```

Compare baseline, checkpoint diagnostics and lockpicking. Change engineering capacity and audio availability separately. With one engineer and audio available on Day 4, the baseline finishes on Day 7, diagnostics on Day 8 and lockpicking on Day 10. Two engineers restore the diagnostics schedule to Day 7 but cannot shorten the baseline prerequisite chain. The model schedules the fixed task order with earliest available capacity; it is not a general-purpose optimal scheduler. The original worked tables remain the fallback. The review date assumes retest success, not actual readiness.
