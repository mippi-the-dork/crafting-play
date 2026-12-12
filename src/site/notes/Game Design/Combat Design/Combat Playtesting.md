---
{"dg-publish":true,"permalink":"/game-design/combat-design/combat-playtesting/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working guide to investigating combat behavior, skill expression and access barriers.

A tester says that a boss is unfair. Increasing the player's health might help them survive, but it won't fix an attack they can't see or a dodge the game refuses to accept. When testing combat with other players, use [[Game Design/Multiplayer Design/Multiplayer Playtesting\|multiplayer playtesting]] to account for the group and connection conditions. [[Game Design/Game UX UI and Accessibility Design/Game Usability Testing\|Usability testing]] helps separate a difficult combat decision from difficulty using the controls or interpreting the cues.

Start by identifying what happened.

## Separate functional behavior from experience

| Observation | Investigation |
|---|---|
| A hit appears to connect but doesn't damage | Contact, eligibility, protection and target reaction. |
| A player is hit during a dodge | Actual input time, state, protection interval and position. |
| The player never uses an ability | Availability, understanding, cost and usefulness. |
| A fight lasts much longer than intended | Hit opportunities, action choices, misses, recovery and resources. |
| A player calls an enemy unfair | Their expected response, cue recognition, actual result and alternative responses. |

Functional QA verifies that the system behaves as specified. A design playtest investigates whether that behavior produces the experience we want. See [[Game Design/Playtesting Iteration and Evidence/Playtesting Fundamentals\|playtesting fundamentals]].

## Record enough context to explain the result

At minimum, record the encounter version, loadout, starting state and relevant events. If you're investigating a timing issue, collect the input request, action acceptance or rejection, action phase, collision event and applied result. Context matters when several actions overlap.

Define a metric's denominator. If an attack hits 30 times across 50 accepted attempts, its hit rate is 60% under that definition. Excluding attempts against blocked or invulnerable targets may be useful for a different question, but don't quietly change the definition between comparisons.

Track time spent learning, time lost to recovery after defeat and whether the player notices the intended openings. Don't treat defeat rate as proof of difficulty quality.

## Test different kinds of players

A designer who knows every attack can avoid problems a new player encounters. Include people with differing familiarity, input preferences and access needs. Test difficulty options and assistance in real encounters, not only in an isolated settings screen.

Microsoft's Xbox Accessibility Guidelines discuss input methods, alternate cue channels and difficulty options. Adam Oliver's GDC talk about combat accessibility in *God of War Ragnarok* is a useful production case for distinguishing intended demands from unintended barriers.

A player may understand exactly what to do but be unable to execute it within the available time. Another may have the required motor skill but not understand a cue. These require different investigations.

### Record the point where the intended response fails

An encounter test produces twenty eligible threat presentations. For this fictional observation set, the tester identifies the threat on sixteen occasions. On twelve of those occasions they choose a permitted response. On nine of those twelve occasions they execute it successfully. Define identification, choice and success before collecting data. Use the same criteria for every presentation.

| Stage | Observed count | Conditional proportion |
|---|---:|---:|
| Recognize threat | 16 of 20 | 80% |
| Choose valid response after recognition | 12 of 16 | 75% |
| Succeed after valid choice | 9 of 12 | 75% |

Nine successes out of twenty presentations is 45% overall. That alone doesn't identify the cause of failure. Four presentations were not recognized. Four recognized presentations did not lead to a valid choice. Three valid choices failed during execution. The categories are mutually exclusive under the declared observation procedure.

These are event counts, not independent participant counts. Repeated events from one player may reflect the same misunderstanding. Do not treat the twenty events as twenty independent people or infer population-level confidence from this example.

Use the stage where failure occurs to choose the next investigation. A clearer warning may help recognition. A better explanation of the rules may help response selection. A change to the input or timing window may help execution. Lower damage might make mistakes less costly without improving any of these stages.

## Change one thing you can learn from

If players identify the correct threat but frequently respond late, compare cue timing or response availability before changing damage. If the same threat goes unnoticed, investigate visual priority, sound and camera coverage first.

Use [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|controlled iteration]] and [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior\|observation]] to plan the comparison. The [[Game Design/Combat Design/Combat Design Practice Exercise\|Clearance Drill]] has deterministic rules so students can separate a failed plan from a real-time execution problem.

## Separate challenge from access barriers

A slow response might be caused by a demanding timing window, an unfamiliar cue, a difficult physical input or a camera that hides the threat. Lowering enemy damage changes the cost of failure but doesn't necessarily make the action possible or understandable.

| Observed barrier | Variant worth testing |
|---|---|
| Player identifies danger but can't act in time | Wider response window or adjustable game speed where supported. |
| Player cannot distinguish warnings | Alternate cue channels and clearer cue differences. |
| Player struggles with simultaneous buttons | Remapping, toggle alternatives or simplified input. |
| Player loses sight of threats | Camera or indicator options. |
| Recovery from defeat is costly | Shorter retry, checkpoint or other recovery option. |

Treat these as hypotheses, not diagnoses. Microsoft's [*Xbox Accessibility Guidelines*](https://learn.microsoft.com/en-us/xbox/accessibility/guidelines) [108](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/108) discusses difficulty options as a way to support a range of players. Work with people who use the options and investigate whether they can experience the intended gameplay.

## Keep comparable evidence

For example, 12 of 20 participants notice a warning in version A and 16 of 20 in version B. Those are 60% and 80% recognition in the observed samples, a difference of 20 percentage points. If the same people tried A first, familiarity may account for part of the difference. Counterbalance order when feasible and record who tried which version.

Don't claim a general improvement from the percentages alone. Ask what the player thought the warning meant and whether their next action matched that interpretation. Run the chosen variant in a mixed encounter before accepting it. See [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|controlled iteration]] and [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing\|accessibility testing]].

## Separate recognizing an attack from defending against it

Use one Foundry Guard attack with the rules in [[Game Design/Combat Design/Attack Timing and Commitment#Review one attack across disciplines\|the timing example]]. Suppose a tester is hit several times and says it feels unfair. That report is worth investigating, but it doesn't yet identify what needs changing.

| Observation | Next question |
|---|---|
| No defense attempted | Did the player recognize the warning? |
| Defense attempted outside the window | Did they understand the timing or input? |
| Valid defense still takes damage | Does the functional hit rule match the contract? |
| Successful defense leaves no useful response | Does the outcome support the intended counterplay? |

Check functional behavior with known starting conditions. Then observe players with appropriate experience. Compare only one meaningful change at a time if you want to identify its effect. Don't replace the animation, damage, timing and controls in a single test and credit all improvement to the animation.

Design reviews the experience, animation and audio help diagnose readable cues, QA isolates reproducible cases, and engineering verifies the hit implementation. See [[Game Design/Combat Design/Telegraphing and Combat Readability#Read the attack before choosing the defense\|the cross-discipline attack example]] and [[Game Design/Playtesting Iteration and Evidence/Prioritizing Design Changes#Copy-ready decision record\|the decision record]].

## Compare the same opportunity under different starting commitments

A fictional combat test records twenty presentations of the same warning. Ten occur while the player is ready, and ten occur during a committed action. All twenty are recognized. The response window is the same in both conditions.

| Starting condition | Recognized | Defense attempted | Defense succeeded |
|---|---:|---:|---:|
| Ready | 10 | 8 | 6 |
| Committed | 10 | 8 | 2 |

Both conditions have an 80% attempt rate. Success among attempts differs: 75% when ready and 25% when committed. The aggregate result is eight successes in sixteen attempts, or 50%. That aggregate conceals the difference associated with starting state.

These are hypothetical event counts, not a controlled study or independent participant observations. A commitment may correlate with other factors such as positioning, enemy selection or experience. The table identifies a question, not a proven cause.

For the next test, reproduce the same threat with known initial states. Record the identifying cue, current action, earliest legal defensive acceptance, actual request and protection time. If the response is impossible from a committed state under the intended rules, determine whether the player was expected to avoid the commitment earlier. Check what information was available at that earlier decision.

See [[Game Design/Combat Design/Telegraphing and Combat Readability|cue and commitment budgets]] and [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration|controlled iteration]].

## Further reading

- Adam Oliver, [*Breaking Barriers: Combat Accessibility in 'God of War Ragnarok'*](https://gdcvault.com/free/gdc-23/play/1028726/Breaking-Barriers-Combat-Accessibility-in), GDC (2023).
- Microsoft, [*Xbox Accessibility Guidelines*](https://learn.microsoft.com/en-us/xbox/accessibility/guidelines), [103](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/103), [107](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/107) and [108](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/108).
- Carlo Fabricatore, Miguel Nussbaum and Ricardo Rosas, [*Playability in Action Videogames: A Qualitative Design Model*](https://www.tandfonline.com/doi/abs/10.1207/S15327051HCI1704_1) (2002).

Use [[Game Design/AI and NPC Behavior Design/AI Playtesting and Verification\|AI verification]] to isolate decision, execution and information failures before changing difficulty.

## Record opportunities, not just successful actions

A low parry count can mean players dislike parrying, cannot recognize a parryable attack, or simply encounter few eligible attacks. Use an opportunity as the denominator before drawing conclusions.

| Hypothetical trace | Eligible opportunities | Attempts | Successes |
|---|---:|---:|---:|
| Encounter A | 20 | 10 | 8 |
| Encounter B | 5 | 4 | 3 |

Encounter A has more successes, but players attempt a parry on 50% of opportunities versus 80% in B. Success per attempt is 80% versus 75%. These small fictional samples illustrate different questions, not evidence of a meaningful population difference.

Define eligibility from the actual action contract, including current player state, before counting an opportunity. Record the attack identity and whether competing demands were present. An eligible action isn't necessarily a reasonable choice.

Separate adoption (attempts per opportunity) from execution (successes per attempt). A change to a cue might improve adoption while leaving execution unchanged; a larger timing window might improve execution without making the defense more attractive.

Use [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|measurement limits]] when interpreting small or incomplete samples.
