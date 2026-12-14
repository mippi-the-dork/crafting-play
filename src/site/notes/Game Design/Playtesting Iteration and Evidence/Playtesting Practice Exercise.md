---
{"dg-publish":true,"permalink":"/game-design/playtesting-iteration-and-evidence/playtesting-practice-exercise/","dg-note-properties":{},"title":"Playtesting Practice Exercise"}
---

> **Status: Polished.** Original practice study for Crafting Play. The example dataset is invented for teaching, not the result of human playtests.

This exercise takes the paper version of [[Game Design/Level and Encounter Design/Level Design Practice Exercise\|Relay Annex]] and gives you a concrete research question. You don't need an engine, a research lab or a large audience to practice the process. You do need a consistent procedure and an honest account of what the evidence can tell you.

## The design question

Players must choose between the exposed yard and the protected hall. Both paths can reach the relay and exit. The yard saves one time unit on the direct route but costs two more energy units than the hall. The hall also connects to the optional store.

We want to know whether presenting the route costs at the junction helps first-time players understand the trade-off and the requirement to activate the relay before exiting.

The hypothesis is that a concise decision-point cue improves comprehension without changing the game rules. Independent completion is a secondary measure, not proof of a better experience.

## Prepare two versions

Use the exact paper rules from [[Game Design/Level and Encounter Design/Level Design Practice Exercise\|Relay Annex]]. Start at Entry with 10 time, 5 energy, an inactive relay and no salvage. Both versions use the same layout, costs, legal actions, win condition and publicly available rules.

| Version | Material |
|---|---|
| A | Original map, full travel cost table and rules |
| B | The same map and rules, with the route comparison below available at the junction before choosing a route |

Copy this cue onto a separate card for version B. It shows the cost from the junction to the relay, not the full cost to exit.

| Route from junction to relay | Time | Energy |
|---|---:|---:|
| Yard | 3 | 3 |
| Hall | 4 | 1 |

The hall connects to the optional store. Activate the relay before exiting. Activation costs 1 time. Exiting costs 1 time and 1 energy.

Do not change the graph, costs or state transitions. For version A, don't hide information already present in the original rules. You're testing a difference in presentation, not whether one group can succeed without the necessary rules.

## Run a session

Recruit consenting first-time players. You can run a few exploratory sessions if that's all you have access to. Don't treat them as a representative sample. If comparing the versions with separate fresh participants, decide assignment in advance without matching a version to your preferred player. See [[Game Design/Playtesting Iteration and Evidence/Recruiting and Selecting Playtesters\|recruitment]] and [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|controlled iteration]].

1. Introduce the session, the voluntary nature of participation and how you will use the notes. Ask permission before recording anything.
2. Provide the same task in both versions. "Restore the relay and get out. You can recover salvage if you want."
3. At the first arrival at the junction, give version B its comparison card. Give no extra instruction to version A.
4. Ask both groups the same neutral questions before the first route choice. "What options do you see? What do you expect each to cost? What needs to happen before you can exit?" Record answers without correcting them.
5. Let the player continue. Record choices, resource state and invalid actions. If they ask for help, offer a standard prompt such as "You can consult the rules provided." Note any help and whether it changes their behavior.
6. End when the player wins, can no longer reach a legal winning state, chooses to stop or reaches a predefined session limit. Agree on that limit before testing. Mark incomplete observations separately.
7. Ask why they chose their route, what surprised them and what they would do differently.

The questions at the junction may prompt participants to look for costs more carefully than they normally would. They are part of this procedure, so the comparison is about comprehension under that procedure. A follow-up could use silent observation to investigate unprompted behavior.

## Define the record

For this exercise, comprehension means correctly identifying the two route costs from the junction to the relay (both time and energy) and the activation requirement. Record partial answers too, even though the illustrative dataset uses a simple yes/no score.

An independent win means the participant reaches the exit with an active relay and no moderator help beyond the standardized instructions and assessment questions. An assisted win occurs after extra moderator help. A loss is a session in which winning becomes impossible under the rules. Voluntary stops and reaching the session limit without a win are separate outcomes. A technical interruption or missing record is incomplete. Count all eligible starts when reporting wins by the defined limit, and report missing outcomes separately rather than treating them as known losses.

| Field | Record |
|---|---|
| Participant ID | P01, P02, etc., no unnecessary personal details |
| Build and variant | A or B, paper rules version |
| Initial understanding | Correct, partial or incorrect answer and what was said |
| First route | Yard, hall or other action |
| Event sequence | Action, location, time, energy, objective state |
| Intervention | What was said and at which action |
| Outcome | Independent win, assisted win, loss, voluntary stop, limit reached or incomplete |
| Interview notes | Participant's own description and possible explanations |

Use [[Game Design/Playtesting Iteration and Evidence/Telemetry and Gameplay Analytics\|telemetry]] to translate the event sequence into a log if building a digital version.

## Analyze the invented example

These twelve rows are synthetic. No person was recruited and no playtest actually occurred. Correct is the defined comprehension score. Invalid counts rejected requests.

**Version A**

| ID | Correct | Route | Outcome | Invalid |
|---|---|---|---|---:|
| P01 | Yes | Yard | Independent win | 0 |
| P02 | No | Hall | Independent win | 1 |
| P03 | No | Hall | Assisted win | 2 |
| P04 | No | Yard | Loss | 2 |
| P05 | Yes | Hall | Independent win | 0 |
| P06 | No | Yard | Loss | 1 |

**Version B**

| ID | Correct | Route | Outcome | Invalid |
|---|---|---|---|---:|
| P07 | Yes | Hall | Independent win | 0 |
| P08 | Yes | Yard | Independent win | 0 |
| P09 | Yes | Hall | Independent win | 1 |
| P10 | No | Yard | Loss | 1 |
| P11 | Yes | Yard | Independent win | 0 |
| P12 | Yes | Hall | Independent win | 0 |

Count the outcomes for both versions from the raw rows above. Write down an interpretation and one alternative explanation before revealing the comparison.

> [!EXAMPLE]- Reveal the example analysis
>
> | Measure | A | B |
> |---|---:|---:|
> | Correct understanding | 2 of 6 | 5 of 6 |
> | Independent wins | 3 of 6 | 5 of 6 |
> | Assisted wins | 1 of 6 | 0 of 6 |
> | Losses | 2 of 6 | 1 of 6 |
> | Invalid requests, total | 6 | 2 |
> | First approach, hall | 3 of 6 | 3 of 6 |
>
> Version B has more correct answers and independent wins in this invented example. The number choosing the hall is unchanged. That's useful because comprehension doesn't require everyone to make the same choice. One participant in A succeeds despite an incorrect initial explanation, and one in B still fails.
>
> The sample is far too small to make a confident population claim. The synthetic rows do not establish any real preference, causal effect or player behavior. They are a way to practice interpreting mixed outcomes and examining exceptions. See [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|measurement limits]].

### Check what was actually measured

Suppose a thirteenth participant assigned to B reaches the junction but the comparison card is accidentally missing. No valid outcome is recorded. B now has five recorded independent wins from seven assigned participants, with one incomplete session. Among the six complete records, five are independent wins.

Keep those two summaries distinct. The first is the documented win count relative to assignment, not a claim that the missing participant lost. The second excludes the incomplete record and may be biased. Report the protocol error and decide whether to repeat that condition. Don't quietly remove the participant to keep the better-looking fraction.

The invented original dataset contains no incomplete records. Its independent win difference is 2 of 6, or about 33 percentage points. Its comprehension difference is 3 of 6, or 50 percentage points. Neither difference measures enjoyment.

## Make a decision

If you observed a similar pattern in a real exploratory test, inspect the incorrect answers and the action records. Did players confuse time and energy, forget the cost to exit or misunderstand the activation condition? If the comparison card helped them compare routes but not interpret the relay's state, the next change might be a clearer activation cue.

Record the decision using the [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check]]. Record the observed problem, proposed explanation, evidence limits, owner and next test. Keep the baseline available. Repeat with fresh players after changing the presentation.

For a follow-up, run the same process in a playable blockout. Test whether players recognize both route entrances and understand the cue under actual movement and camera conditions. The paper results won't answer those questions.

## Deliver your study

Save the test brief, both versions, consent and recording procedure, anonymized or appropriately de-identified notes, observations, result table and decision record. Do not include private participant information in a public portfolio. If you lack real participants, analyze the synthetic dataset and label your work as a practice analysis rather than a conducted study.

Use [[Game Design/Workbooks & Tools/Post-Mortem/Design Autopsy Workbook\|Design Autopsy]] to reflect on what your procedure could not establish and what you would change in another round.

## Variant: compare understanding and success without treating them as equivalent

Use the original twelve synthetic participant records above. Preserve the original definitions, including the distinction between independent and assisted wins. Construct a cross-tabulation for each version using initial correct understanding and independent win as separate fields.

Before revealing the results, identify whether every participant who correctly explained the route costs and activation requirement also won independently. Then identify whether any participant won independently despite an incorrect initial explanation.

> [!EXAMPLE]- Reveal the cross-tabulation
>
> | Version | Correct, independent win | Correct, other outcome | Incorrect, independent win | Incorrect, other outcome |
> |---|---:|---:|---:|---:|
> | A | 2 | 0 | 1 | 3 |
> | B | 5 | 0 | 0 | 1 |
> | Combined | 7 | 0 | 1 | 4 |
>
> All seven correct-understanding records correspond to independent wins in this invented dataset. One of the five incorrect-understanding records also corresponds to an independent win.

The combined table describes an association within twelve fictional rows. It does not show that understanding caused success, and it does not establish that comprehension is necessary or sufficient for success in the actual game. The two versions differ in presentation, and other participant characteristics are not recorded.

Inspect P02, who wins independently despite an incorrect explanation. The participant might have corrected their mental model while playing, guessed a successful route or understood part of the rule but failed the full comprehension score. The dataset does not distinguish these possibilities.

### Plan a follow-up

- [ ] Identify the initial misunderstanding without supplying the correct answer.
- [ ] Record predictions at a later decision opportunity using the same neutral procedure.
- [ ] Separate changes in understanding from assistance and successful execution.
- [ ] Preserve the original outcome categories and report incomplete observations.
- [ ] Test transfer to a new layout with the same underlying rule.

The follow-up would require new observations; do not invent them to resolve the synthetic example. Use [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding|understanding tests]] and [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|measurement limits]] to interpret the resulting evidence.

## Extension: define the handling of interrupted observations

Return to the invented twelve-participant comparison. Preserve every original row and its recorded outcomes. Now design a follow-up study in which a recording may end before the participant finishes the task.

For a separate fictional cohort of six starts, suppose three independent completions are observed, one assisted completion is observed, one participant reaches the declared limit without completing, and one recording is interrupted before the outcome is known.

| Classification | Count |
|---|---:|
| Independent completion | 3 |
| Assisted completion | 1 |
| Observed non-completion | 1 |
| Unknown outcome | 1 |

Independent completion among all starts is at least 3/6 and at most 4/6 if the missing outcome could have been independent success. Among the five known outcomes it is 3/5. Those summaries describe different quantities; none supplies the missing observation.

Write a study handling rule before collecting new data. Identify whether a technical interruption permits a fresh attempt and how prior exposure will affect its classification. Keep the original attempt rather than silently replacing it with a successful retry.

Do not merge this separate six-start exercise with the original twelve fictional records. Compare your proposed report against [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|missing outcomes]] and [[Game Design/Playtesting Iteration and Evidence/Recruiting and Selecting Playtesters|participant selection]].

## Interactive exercise: Playtest Evidence Workbench

```play-lab
playtest-evidence
```

Use the original twelve invented records above. Filter by version, predict the independent win and comprehension counts, then reveal the summary. The optional incomplete B record reproduces the thirteenth-participant protocol error, not the separate six-start extension. The recorded independent wins remain five; the upper bound of six assumes the missing outcome could have been an independent win. Neither bound establishes a population effect.
