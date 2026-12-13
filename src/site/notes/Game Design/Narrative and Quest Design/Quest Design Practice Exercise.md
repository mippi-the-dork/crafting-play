---
{"dg-publish":true,"permalink":"/game-design/narrative-and-quest-design/quest-design-practice-exercise/","dg-note-properties":{},"title":"Quest Design Practice Exercise"}
---

> **Status: Needs Polish.** Original practice project. Build this quest on paper or with simple prototype tools before adding production assets.

## Last Transmission

You're a technician at a remote communications station. The station is losing power. One usable power cell remains, enough for one transmission. You can warn a nearby settlement about the outage or send the fault report to a repair crew.

The station has a maintenance manifest and an engineer who can explain the situation. Neither is required to use the radio. Your decision is about who receives the message, not whether you can discover a hidden correct answer.

There is no running timer in this exercise. The limited cell creates the constraint. The distant outcome isn't simulated.

## Build the state

| Field | Starting value | Allowed values |
|---|---|---|
| Quest state | Offered | Offered, Active, Resolved, Abandoned |
| Cells | 1 | 0, 1 |
| Evidence inspected | False | False, True |
| Engineer consulted | False | False, True |
| Recipient | None | None, Settlement, Repair Crew |

The flags represent information the player has received. They don't change which recipient is available. Only one of the two recipients can receive a transmission in this quest.

## Action contract

| Action | Condition | Effect |
|---|---|---|
| Accept | Offered | Move to Active. |
| Decline | Offered | Remain Offered, no change. |
| Inspect manifest | Active, evidence flag False | Set evidence flag True. Show manifest fact. |
| Consult engineer | Active, engineer flag False | Set engineer flag True. Show engineer's explanation. |
| Send to settlement | Active, one cell | Consume cell, store Settlement, move to Resolved. |
| Send to crew | Active, one cell | Consume cell, store Repair Crew, move to Resolved. |
| Abandon | Active | Move to Abandoned, retain cell and flags. |

Any invalid action is rejected without changing state. Repeated optional interactions may display the already-known fact without recording it again. Resolved and Abandoned are terminal states, which means progression actions are no longer available. A new exercise starts from the initial state.

## Present the information

| Moment | Suggested content |
|---|---|
| Offer | "The station's losing power. We have one cell left, enough for one transmission." |
| Active objective | Choose who receives the final transmission. |
| Radio option 1 | Warn the settlement. |
| Radio option 2 | Send the fault report to the repair crew. |
| Manifest fact | The settlement has only one backup generator. |
| Engineer fact | The crew can use the report to plan a repair, but their arrival isn't guaranteed. |
| Settlement resolution | "The settlement received the warning." |
| Crew resolution | "The crew received the fault report." |
| Abandon | "No message sent." |

When the player reaches a terminal state, the prototype can also show optional context acknowledgments. If the evidence flag is True, record that the player read about the backup generator. If the engineer flag is True, record that the engineer explained the value and limits of the fault report. Don't disclose either fact if its flag is False. Keep those lines separate from the recipient confirmation.

## Check the combinations

Optional interactions can occur in either order. Four Active flag combinations exist. Each combination can lead to either recipient or abandonment.

| Flags | Settlement | Repair Crew | Abandoned |
|---|---|---|---|
| Neither | S00 | C00 | A00 |
| Manifest only | S10 | C10 | A10 |
| Engineer only | S01 | C01 | A01 |
| Both | S11 | C11 | A11 |

Count one Offered state, four Active states, eight Resolved states and four Abandoned states. That's 17 distinct reachable states in this model, not 17 different story scenes. Different action sequences can reach the same state.

## Acceptance tests

| Test | Sequence | Expected |
|---|---|---|
| T01 | Decline, accept | Active, one cell, no flags. |
| T02 | Accept, send settlement | S00, zero cells, no optional acknowledgments. |
| T03 | Accept, manifest, send crew | C10, zero cells, manifest acknowledgment only. |
| T04 | Accept, engineer, send settlement | S01, zero cells, engineer acknowledgment only. |
| T05 | Accept, engineer, manifest, send crew | C11, zero cells, both acknowledgments. |
| T06 | Accept, manifest, engineer, send crew | Same state and feedback as T05. |
| T07 | Accept, abandon, send settlement | A00, one cell, no transmission. |
| T08 | Accept, send crew, send settlement | C00, zero cells, no second transmission. |
| T09 | Accept, manifest, manifest | Active, one cell, evidence recorded once. |
| T10 | Send crew before acceptance | Offered, one cell, no recipient. |
| T11 | Accept, both optional actions, abandon | A11, one cell, both flags retained, no message. |
| T12 | Accept, consult engineer, save and load, send settlement | S01, zero cells, engineer acknowledgment only. |
| T13 | Load a saved resolved quest, attempt another send | Original recipient and zero cells unchanged. |

Complete the remaining matrix combinations yourself. Check that an invalid recipient and a repeated accept are rejected. If you implement save and load, save each reachable state and verify that the restored state has the same valid actions and feedback.

## Test the experience

Ask a participant to play without an explanation beyond the offer. Observe whether they understand the resource limit, discover the optional information and recognize that the radio choices are mutually exclusive. Afterward, ask why they chose the recipient and what they believe happened.

If they think the repair crew has already fixed the station, the feedback is communicating more than the state supports. If they look for a way to charge the cell, check whether the presentation implies that refilling is an option.

Change one part of the presentation, then test it again. Use [[Game Design/Narrative and Quest Design/Narrative Playtesting\|narrative playtesting]] and [[Game Design/Playtesting Iteration and Evidence/Playtesting Practice Exercise\|the playtesting exercise]] as guides for recording the observations. For the implementation specification, compare [[Game Design/Narrative and Quest Design/Narrative Design Documentation\|narrative documentation]] and [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|quest state]].

### Exercise: require the fault explanation before contacting the crew

Return to the original Last Transmission model, without the confirmation prompt. Change only the eligibility of Send to crew: the engineer must have been consulted. Sending to the settlement remains available in every Active flag combination, and all other actions retain their original requirements and effects.

The purpose of this variant is to compare optional context with a required prerequisite. The engineer's explanation now provides information necessary for the crew transmission. The baseline exercise does not impose this restriction.

Predict which terminal states disappear. Can the player still complete the objective from every Active state? Can they abandon with the original resource and flags intact?

> [!EXAMPLE]- Reveal the expected results
>
> Offered and the four Active combinations are unchanged. The four settlement resolutions remain reachable. Crew resolution now requires the engineer flag, leaving two crew resolutions instead of four. All four Abandoned combinations remain reachable.
>
> The total is 15 reachable states instead of 17. The two removed states are crew resolution with neither optional flag and crew resolution with only the manifest flag.
>
> Every Active state still permits the settlement transmission. A player who wants the crew option can first consult the engineer, unless that interaction is already complete. Abandonment remains unchanged.

Test attempting to send to the crew before consulting the engineer. The request is rejected, the cell remains available and the recipient is not recorded. After consultation, the same request is valid and spends the cell once.

Write an appropriate explanation for the unavailable option. The player should be able to distinguish a missing prerequisite from a permanently unavailable recipient. Consider whether the designer wants the engineer interaction to be mandatory for that route or merely useful context. Compare the two versions in play rather than assuming a smaller state space makes the quest better.

## Extend the prototype

Choose one extension after the base version works. Add an explicit confirmation step, a new recipient with different information needs, or an actual time constraint. Update the transition model and tests before writing new content.

A third recipient changes the consequence matrix. A timer changes when actions are valid. A confirmation step may change the interaction without changing the durable quest state. Treat each as a different design problem.

## Variant: confirm before spending the cell

Return to the original 17-state model. Add a confirmation prompt without changing the two available recipients, the cost or the actual quest outcomes.

While Active, selecting a recipient now creates a temporary pending selection. This does not consume the cell, set the committed recipient or change the quest's durable progression state. While a selection is pending, only Confirm or Cancel is permitted. All other requests are rejected without changing state.

| Action | Effect |
|---|---|
| Select settlement | Set pending recipient to Settlement. |
| Select crew | Set pending recipient to Repair Crew. |
| Cancel | Clear pending recipient, remain Active. |
| Confirm | Recheck cell and recipient, apply the original send operation and clear pending selection. |

For this exercise, there are no external resource changes. A save and reload clears the pending prompt while preserving the durable quest state. The optional facts are independent and can't change while the prompt is open.

### Count the reachable states

How many distinct runtime states are reachable if the temporary selection is included in the state description? How many durable states remain if that selection is excluded?

> [!EXAMPLE]- Worked answer
> There are four Active flag combinations. Each can have no pending selection, Settlement pending or Repair Crew pending. That gives 12 Active runtime states.
>
> Offered still has one state, Resolved has eight and Abandoned has four. There are 25 distinct runtime states in total.
>
> The durable state count remains 17 because the pending selection isn't stored in a save. Confirm and Cancel must still be tested even though they don't create new story endings.

### Test the confirmation contract

- [ ] Selecting either recipient leaves the cell unspent.
- [ ] Cancelling returns to Active with the same flags and resource.
- [ ] Confirming spends one cell and resolves the selected recipient.
- [ ] Confirming again after resolution does nothing.
- [ ] Abandon requests while a prompt is open are rejected.
- [ ] Reloading with a pending selection clears the prompt without spending the cell.

A confirmation could reduce accidental commitment, but it also adds a step to every transmission. Test whether it helps players understand the irreversible choice or merely makes a fully understood action slower. The mathematical state count doesn't answer that design question.

Use [[Game Design/Narrative and Quest Design/Narrative Agency and Meaningful Choices\|choice commitment]] and [[Game Design/Narrative and Quest Design/Dialogue Design\|interaction rules]] to decide whether this variation serves the experience.

## Variant: make the cell replaceable before commitment

Return to the original Last Transmission rules, without confirmation and without requiring consultation for either recipient. Add a temporary external loss of power while Active. The station's spare cell may become unavailable, then be restored. Model the two changes as explicit events for this paper exercise, not as a timer.

Loss is legal only while Active with one cell; it changes the cell count to zero. Restore is legal only while Active with zero cells; it changes the count to one. Neither event changes the optional flags. Optional interactions and abandonment remain legal with zero cells. Both send actions still require one cell. Terminal states reject all events. Abandonment preserves the current cell count, which may now be zero.

Predict the reachable state count, the number of terminal states, and whether every Active configuration retains a route to resolution. Assume restore remains available whenever the cell is missing.

> [!EXAMPLE]- Reveal the expected results
>
> | Quest status | Baseline | Replaceable cell |
> |---|---:|---:|
> | Offered | 1 | 1 |
> | Active | 4 | 8 |
> | Resolved | 8 | 8 |
> | Abandoned | 4 | 8 |
> | Total | 17 | 25 |
>
> There are 16 terminal states in the variant. Every Active configuration can reach either recipient: restore the cell first if necessary. Loss and restore do not create any new successful recipient outcomes.

Test Accept, Loss, Send to crew: the send is rejected, the recipient remains unset, and the quest stays Active. Restore, Send to crew then succeeds once. Test abandonment while the cell is missing and verify that restoration cannot change the terminal result.

This variation changes resource availability, not the original quest's stakes after commitment. If restoration were not guaranteed, recoverability would need a different analysis. Compare the additional interaction and communication cost before deciding whether the variation is useful.

See [[Game Design/Narrative and Quest Design/Quest States and Dependencies|quest dependencies]] and [[Game Design/Narrative and Quest Design/Objective Design and Communication|objective guidance]].
