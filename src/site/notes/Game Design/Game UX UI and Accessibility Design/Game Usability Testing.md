---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/game-usability-testing/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on testing how people interpret and operate the game.

A tester says an equipment menu feels awkward. Another says it works fine. Rather than deciding whose opinion is right, ask each to perform a specific task and observe what happens.

Usability testing examines whether people can accomplish intended tasks with the interface, controls and information available. It overlaps with gameplay playtesting, but the research question determines what you're investigating.

## Give the player a task, not a walkthrough

Ask someone to equip a tool compatible with the next mission. Don't tell them which menu to open or which button to press. Give them the information a normal player would receive and record where they go.

| Observation | What to investigate |
|---|---|
| Wrong screen opened | Labels, categories and expected navigation. |
| Repeated activation | Feedback, request timing and input conflicts. |
| Desired action is unavailable | Whether the restriction and next step are understandable. |
| Focus gets lost | Navigation order and context restoration. |
| Task succeeds after help | Which step required assistance and why. |

Record whether the task was completed, abandoned or completed with assistance. Time and input counts may support the investigation, but faster isn't always better. A player deliberately comparing equipment may take longer because they are making a meaningful decision.

## Test the production conditions

Paper prototypes can expose missing states and confusing labels. Interactive prototypes can expose navigation and feedback issues. Engine tests are needed for actual input behavior, display conditions, accessibility integrations and interaction with game systems.

Test with relevant players, including those using the supported alternative inputs and accessibility options. Establish what the test can and can't tell you. Five people encountering a particular failure is useful evidence that it exists, not an estimate of how often it occurs across everyone's setup.

Use [[Game Design/Playtesting Iteration and Evidence/Recruiting and Selecting Playtesters\|Recruiting and Selecting Playtesters]], [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior\|Observing Player Behavior]], [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing\|Accessibility Testing]], [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|Metrics and Measurement Limits]] and [[Game Design/Game UX UI and Accessibility Design/Game UX Design Practice Exercise\|Game UX Design Practice Exercise]].

## Keep completion separate from independence

A test asks eight players to equip a tool suitable for a mission. Five complete the task without assistance, two complete after a moderator explains where the menu is, and one abandons it.

| Outcome | Count | Share |
|---|---:|---:|
| Independent completion | 5 | 62.5% |
| Completion with assistance | 2 | 25% |
| Abandoned | 1 | 12.5% |
| Total completion | 7 | 87.5% |

Both completion figures are accurate, but they answer different questions. Reporting only 87.5% completion hides the assistance required. These are fictional observations, not population estimates.

Decide in advance what counts as task completion, what counts as a hint and how to record partial success. Don't instruct a participant to click the right button and then describe the result as independent discovery.

### Distinguish successful completion from avoidable detours

Consider a fictional equipment task with an efficient route of five input events. Three participants complete it using five, seven and eleven events respectively. Their additional actions include inspecting equipment, returning from an unrelated menu and correcting a mistaken selection.

| Participant | Inputs | Excess over shortest route |
|---|---:|---:|
| A | 5 | 0 |
| B | 7 | 2 |
| C | 11 | 6 |

The average is 23/3, or approximately 7.67 inputs. That number does not explain whether the extra inputs were useful. A player comparing two legitimate equipment options may be making an intended decision rather than encountering a navigation problem.

Classify additional actions by their purpose. Distinguish voluntary inspection, recovery from misunderstanding and repeated work caused by lost context. Record which information the player was seeking at each detour.

Test the same task with a returning player who already knows which item to equip. A faster route may be more important for that participant than for someone deliberately exploring the available options. Use shortest-path calculations to establish a reference, not a universal target for every player.

The designer should investigate unnecessary interaction costs without removing the useful comparisons that support the decision. Repeat the test after a focused change and check that the original decision remains available.

## Watch the route, not just the final screen

Two players might take the same time to equip a tool. One spends that time comparing meaningful differences. The other repeatedly opens the wrong screen and eventually guesses correctly. Timing alone doesn't distinguish them.

Record the attempted path, requests for help, misleading cues and player explanation of the outcome. Keep observations separate from your proposed solution.

Use [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior\|Observing Player Behavior]] and [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|Metrics and Measurement Limits]] to interpret the evidence. Run the revised flow with a fresh participant group where possible so familiarity doesn't hide the original problem.

## Record a decision before counting success

Use the two HUD wireframes from [[Game Design/Game UX UI and Accessibility Design/HUD Design\|HUD Design]] as a starting point for a playable test. The task is to avoid the charge, continue fighting and find the optional objective afterward. Don't tell the player which part of the HUD to look at.

For each run, record whether they noticed the windup, when a response began and what response they attempted. If the player survived by taking damage, the encounter may be mechanically completable without the intended cue being understood.

### Copy-ready observation sheet

```text
Participant experience:
Variant and presentation settings:
Prior exposure:
Task and starting state:
Cue noticed before response:
Response attempted:
Actual result:
Prompt or assistance required:
Information retrieved afterward:
Observed misunderstanding:
Retest to isolate cause:
```

Use the same encounter and starting state for the second variant. Counterbalance presentation order where practical. An experienced player may dodge based on memory of the first run, so record that exposure and don't treat repeated runs from one person as independent participants.

Compare completion with independent completion. A player who succeeds after the moderator explains the low-ammunition display gives useful evidence about that display, but should not be counted as succeeding without assistance.

Apply the same record to a menu task. The player may reach the right screen after several incorrect branches. The navigation route helps identify a labeling or information architecture problem that a success percentage alone would miss.

## Further reading

- Anders Drachen, Pejman Mirza-Babaei and Lennart E. Nacke (editors), [*Games User Research*](https://academic.oup.com/book/26677) (2018).

When a feature passes functional tests but players still struggle, take both findings into [[Game Design/Game Design Production and Collaboration/Design Reviews and Feedback\|design reviews]] so the team can distinguish defects from experience problems.

Use [[Game Design/Camera Movement and Traversal Design/Movement Tuning and Playtesting\|movement playtesting]] to separate input or view problems from intentional movement challenges.

## Include unfinished tasks when interpreting time and success

A fictional usability session asks six participants to find and equip a repair tool within a three-minute observation window. Four complete the task in 30, 45, 60 and 105 seconds. Two do not complete it before the window closes.

| Observation | Result |
|---|---:|
| Participants attempting task | 6 |
| Participants completing within window | 4 |
| Completion rate | 66.7% |
| Median time among completers | 52.5 s |
| Unfinished observations | 2 |

The median of 52.5 seconds describes the four completed tasks. It does not describe the time all six participants would need to complete the task. The unfinished observations establish only that completion was not observed by the three-minute cutoff.

Do not discard the unfinished participants from the success denominator or enter zero seconds for their completion times. Do not present 180 seconds as their measured completion time either. If you use a capped duration measure for a separate analysis, label the cap and distinguish it from time to completion.

Compare a second interface using the same observation window and task starting state. Suppose all six complete, but their median completion time is 70 seconds. The larger median among completers does not establish that the second interface is worse: it also includes people who might have been unable to finish the first task.

Inspect the actual paths, meaningful comparisons, assistance and rejection states. Record the task cutoff before testing and provide an appropriate stopping or assistance policy. Six fictional observations are not sufficient to establish a general population effect.

See [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|Metrics and Measurement Limits]] for interpreting incomplete observations and [[Game Design/Game UX UI and Accessibility Design/Onboarding and First-Time Player Experience|Onboarding and First-Time Player Experience]] for separating assisted from independent success.
