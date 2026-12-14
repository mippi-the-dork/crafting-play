---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/localization-aware-game-design/","dg-note-properties":{}}
---

> **Status: In Progress.** Original working chapter with practical examples; further review and presentation verification pending.

Localizing a game is more than replacing strings. A mechanic can depend on a particular word, a directional convention, a dialogue sequence or a layout that assumes all labels have the same length. Design needs to identify those dependencies before they become expensive to change.

Localization specialists and translators own language adaptation. UX, UI art, engineering, narrative and design share responsibility for making the gameplay and its presentation support that work.

## Identify what must survive translation

| Design dependency | Example | Requirement |
|---|---|---|
| Meaning | A warning distinguishes danger from a failed attempt. | Preserve the distinction, not necessarily the original wording. |
| Rule | A word puzzle depends on an anagram. | Supply a valid equivalent puzzle or explicitly redesign the rule. |
| Timing | Spoken instructions precede a challenge. | Ensure the player has a fair opportunity to receive the information. |
| Layout | A purchase label fits a narrow button. | Support meaningful labels without clipping or hiding cost. |
| Input | A hint names a particular keyboard key. | Display the current binding for the selected input device. |

A localized version may need different authored content to support the same experience. A literal translation of a riddle might have no valid answer. See [[Game Design/Puzzle Design/Puzzle Clue Design and Information|puzzle clues]] for maintaining the intended knowledge relationship.

## Keep gameplay identity separate from displayed language

A quest might track whether the player recovered an item named "Copper Seal." Its state should depend on the item's stable identity, not the displayed text. A renamed or translated item should remain the same item for quest, inventory and save purposes.

Similarly, avoid constructing messages from fragments that assume every language uses the same word order. Give localization enough context to understand the speaker, subject, quantity and gameplay consequence. Engineering and localization can determine how messages are represented.

Use [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration|stable data identities]] and [[Game Design/Narrative and Quest Design/Dialogue Design|dialogue design]] when specifying these requirements.

## Treat timing and layout as gameplay constraints

Suppose a spoken instruction lasts three seconds in the source recording and five seconds in another recording. A challenge that begins four seconds after the line starts permits the first recording to finish but interrupts the second.

Decide whether the challenge begins after a fixed world event, after a communicated instruction, or after an explicit player confirmation. Changing the deadline to accommodate every recording may alter the challenge; changing the instruction or providing a persistent alternative may better preserve it. Test the relevant experience instead of assuming either solution is universally correct.

For interfaces, use representative long strings, variable quantities and different writing directions during implementation. A synthetic long-string test can expose layout assumptions but cannot establish translation quality or linguistic correctness.

## Exercise: localize a timed objective without changing its challenge

A player must activate two switches within ten seconds. An instruction names the switches and explains that the timer starts on the first activation. Design an objective display that still communicates the rule if a translated label becomes longer, if the player skips spoken dialogue, or if the two switches are encountered in the opposite order.

Record which information is required before commitment and which can remain available during the task. Test the timer independently of the presentation. Ask localization specialists to review whether the translated instruction conveys the same rule.

## Review checklist

- [ ] Required gameplay facts remain distinguishable.
- [ ] Text does not serve as a mutable gameplay identifier.
- [ ] Language-dependent puzzles have valid localized solutions.
- [ ] Input instructions follow current bindings.
- [ ] Timing does not accidentally remove essential information.
- [ ] Long labels, quantities and supported writing directions are tested.
- [ ] Subtitles, accessibility options and localized audio agree with the intended interaction.

See [[Game Design/Game UX UI and Accessibility Design/UX Documentation and Production|UX documentation]] and [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA|acceptance criteria]] to include these cases in the feature contract.

For the study path, see [[Game Design/Game UX UI and Accessibility Design/Game UX UI and Accessibility Design|Game UX UI and Accessibility Design]].

## Preserve the relationship between an instruction and its target

A fictional maintenance puzzle has two valves with stable identities: inlet and outlet. The instruction tells the player to open the inlet before opening the outlet. Both valves are labeled, and the instruction can be revisited.

In the source language, the labels fit on separate buttons. A longer localized version causes the inlet label to wrap. The layout moves the outlet button to another row. A controller user must still be able to identify and reach both valves, and the intended order must remain inlet then outlet.

| Change | What must remain true |
|---|---|
| Longer label | The full valve identity remains understandable |
| Reordered visual layout | The instruction still identifies the intended valve |
| Different writing direction | Navigation follows the supported layout |
| Changed input binding | The instruction describes the current action |
| Language changed during play | Previously opened valves retain their state |

Avoid implementing the sequence as "activate the left button, then the right button" unless spatial position is deliberately part of the puzzle. The authored instruction should refer to the gameplay identity that the rule actually uses.

Test a synthetic layout in which the buttons exchange positions. Under the stated identity-based contract, inlet followed by outlet remains valid, while outlet followed by inlet remains invalid. A layout test does not establish that a translated term is understandable or grammatically correct; localization specialists need to review the actual language in context.

Include a player who revisits the instruction after opening the inlet. The remaining objective should identify the outlet without incorrectly asking them to repeat the completed step.

See [[Game Design/Game UX UI and Accessibility Design/Menu Design and Navigation|Menu Design and Navigation]] for focus after layout changes and [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication|Feedback and State Communication]] for keeping objective presentation consistent with gameplay state.
