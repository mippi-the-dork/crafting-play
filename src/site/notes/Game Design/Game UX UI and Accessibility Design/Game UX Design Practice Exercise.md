---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/game-ux-design-practice-exercise/","dg-note-properties":{},"title":"Game UX Design Practice Exercise"}
---

> **Status: Needs Polish.** Original paper interaction-flow exercise. The finite state model and test cases have been checked. Human usability testing and actual device integration have not been performed.

## Equipment Bench

A player is preparing for an expedition and wants to equip a tool. Three tools appear in a list. Two are available and one is locked. The exercise is to make it possible to inspect every tool, change equipment deliberately, cancel without losing the previous choice and leave the menu.

You can prototype this with paper cards. One person acts as the player, the other operates the interface according to the rules below.

| Tool | ID | Availability |
|---|---|---|
| Scanner | A | Available, equipped initially |
| Grapple | B | Available |
| Thermal lens | C | Locked, requires a training certificate |

The certificate can't be obtained during this exercise. The locked tool stays visible and inspectable. Use a text label such as Locked, not color alone.

### Interaction states

The model has four screens: List, Detail, Confirm and Closed. The starting screen is List, with A focused and equipped.

Track the focused item in List, the inspected item in Detail and Confirm, and the equipped item throughout. Confirm also tracks which of its two choices has focus. The list remembers the inspected item when returning. Closed retains only the equipped item and ends the exercise.

The four abstract input events are Next, Previous, Activate and Back. Map them to any appropriate input method without changing their meanings. Repeated events are separate requests. This model doesn't simulate input timing, device detection or simultaneous events.

| Screen | Next / Previous | Activate | Back |
|---|---|---|---|
| List | Move through A, B, C. Stop at the ends. | Open Detail for the focused item. | Close the bench. |
| Detail | No change. | If locked, show why. If already equipped, show that state. Otherwise open Confirm. | Return to List with inspected item focused. |
| Confirm | Next focuses Apply, Previous focuses Cancel. No wrapping. | Cancel returns to Detail. Apply equips the inspected item and returns to List with it focused. | Cancel and return to Detail. |
| Closed | No change. | No change. | No change. |

When Confirm opens, focus starts on Cancel. The dialog identifies the inspected tool and the currently equipped tool. While Confirm is open, navigation affects only its choices and not the item list. There is no equipment change until Apply is activated.

For this exercise we deliberately use a confirmation even though equipment is reversible. In a real game, the added interaction cost might not be justified. Compare with immediate equipment changes and an undo option when evaluating that decision.

## Interactive exercise: Equipment Bench

```play-lab
equipment-bench
```

Use the four abstract action buttons to reproduce the original interaction trace. Confirm mode starts on Cancel; the immediate variant commits on the available item's Detail action. Changing policy restarts the exercise. The displayed focus is logical selection, not actual controller or keyboard focus. Input count includes attempted boundary actions. Reset restores the original confirmation policy and starting equipment.

## Test the flow

| Goal | Input sequence from initial state | Expected result |
|---|---|---|
| Equip B | Next, Activate, Activate, Next, Activate | List, B focused, B equipped |
| Cancel B with Back | Next, Activate, Activate, Back | Detail of B, A equipped |
| Cancel B with Activate | Next, Activate, Activate, Activate | Detail of B, A equipped |
| Inspect C and attempt equip | Next, Next, Activate, Activate | Detail of C, A equipped, locked reason shown |
| Return from C | Next, Next, Activate, Back | List, C focused, A equipped |
| Check an equipped tool | Activate, Activate | Detail of A, A equipped, already-equipped message |
| Test list end | Previous, Previous | List, A focused, A equipped |
| Leave after equipping | Next, Activate, Activate, Next, Activate, Back | Closed, B equipped |

When Next is requested at C or Previous at A, focus stays on that item. When Next or Previous is requested on Detail, there is no change. None of those boundary actions changes equipment.

## Verify the state model

Enumerate all reachable states by starting with the initial state and applying each of the four events. Continue until no new state is found. Count state configurations separately from events that produce no change.

| Screen | Reachable states |
|---|---:|
| List | 6 |
| Detail | 6 |
| Confirm | 4 |
| Closed | 2 |
| Total | 18 |

There are 72 state and event pairs, including rejected or no-change events and events at Closed. The four Confirm states cover both valid equipment changes (A to B and B to A) with either Cancel or Apply focused.

Verify these invariants:

- C cannot become equipped.
- Only Activate on Apply in Confirm changes equipment.
- Cancelling preserves the old equipment and inspected item.
- Confirm navigation doesn't change the inspected item.
- Closing retains the equipped item and no further event changes it.

Every reachable state and event pair has been checked against the specified rules.

## Compare a variant

Set initial Confirm focus to Apply instead of Cancel. The sequence Next, Activate, Activate, Activate now equips B instead of cancelling. Both versions still support an intentional equip and an intentional cancellation. The change affects the cost of accepting and the risk of repeated activation. Test which default supports the intended action with real players rather than assuming one is universally better.

Next, add a pointer or touch alternative. Define direct item selection and explicit Apply and Cancel actions, but keep the equipment and modal rules unchanged. Those additional events aren't included in the 72-pair baseline.

Ask a player to equip B, inspect C and return to the previous equipment. Observe whether they understand what is equipped, what is inspected, why C is locked and where focus goes. Try again with a different navigation method or an accessible representation that exposes the same labels and states. A paper test can expose design problems, but can't establish actual screen reader compatibility or controller behavior.

Use [[Game Design/Game UX UI and Accessibility Design/Menu Design and Navigation\|Menu Design and Navigation]], [[Game Design/Game UX UI and Accessibility Design/Input Design and Control Schemes\|Input Design and Control Schemes]], [[Game Design/Game UX UI and Accessibility Design/Error Prevention and Recovery\|Error Prevention and Recovery]] and [[Game Design/Game UX UI and Accessibility Design/Game Usability Testing\|Game Usability Testing]] to plan the next iteration.

### Exercise: restore focus to the equipped item

Return to the original Equipment Bench model, including Confirm and its Cancel default. Change only the Back action from Detail: instead of returning to List with the inspected item focused, return with the equipped item focused.

Predict what happens when the player inspects locked tool C and presses Back while A remains equipped. The new policy returns to A rather than C. Equipment has not changed.

> [!EXAMPLE]- Reveal the expected results
>
> The original model still has six List configurations, six Detail configurations, four Confirm configurations and two Closed configurations. All remain reachable because the player can navigate to every listed item.
>
> The total remains 18 states and 72 state/event pairs. The six possible Detail Back transitions now return to the equipped item, but only four differ from the original because two already inspect the equipped item.
>
> The original five-input path to equip B is unchanged. Inspecting C and returning changes focus behavior without changing availability, equipment or the confirmation rule.

Compare a player inspecting several tools in succession with a player returning to their currently equipped item after an unsuccessful search. The first may benefit from remembering the inspected item. The second may prefer returning to their active equipment. Test both tasks rather than assuming one restoration policy is universally appropriate.

This example demonstrates why state count is not sufficient to characterize an interaction. Two models can have identical reachable configurations and different transitions between them. The transition difference can materially affect repeated navigation even though no gameplay rule or screen was added.

Use the original and variant as separate paper fixtures. Do not change the Confirm default or list navigation boundaries during this comparison.

## Add a recovery trace to the exercise

Take an interaction from the existing exercise and assume the user accidentally chooses the wrong target. Record whether the action is reversible, what changed, what the player can still do and what feedback identifies the affected target.

| Result | UX response |
|---|---|
| Nothing committed | Let the player correct selection |
| Reversible change | Offer a clear undo when appropriate |
| Irreversible change | Explain the consequence before commitment |
| Outcome pending | Distinguish waiting from success |

Don't automatically require a confirmation dialog for every action. A reversible, frequent interaction may need a faster path. Use [[Game Design/Game UX UI and Accessibility Design/Error Prevention and Recovery\|Error Prevention and Recovery]] and [[Game Design/Core Mechanics and Systems Design/Designing Player Actions and Interactions\|Designing Player Actions and Interactions]].

## Compare an immediate-equip variant

Start a separate variant of Equipment Bench. Keep List, Detail and Closed, including navigation, focus restoration and locked-item behavior. Remove Confirm. On Detail, Activate equips an available, unequipped item immediately and returns to List with that item focused. Inspecting a locked item or the equipped item leaves Detail unchanged and shows the existing explanation.

| Task from initial state | Original | Immediate equip |
|---|---|---|
| Equip B | Next, Activate, Activate, Next, Activate | Next, Activate, Activate |
| Inspect C and try equip | Next, Next, Activate, Activate | Same |
| Equip B, then restore A | 10 inputs | 6 inputs |

The restore path in the immediate variant starts from List with B equipped and focused. Previous focuses A, Activate opens Detail of A and Activate equips it. The original requires the same three inputs plus Next and Activate to apply the confirmation. Both variants preserve inspection, navigation and a deliberate way to restore earlier equipment.

| Reachable screen configurations | Original | Immediate |
|---|---:|---:|
| List | 6 | 6 |
| Detail | 6 | 6 |
| Confirm | 4 | 0 |
| Closed | 2 | 2 |
| Total | 18 | 14 |
| State/event pairs | 72 | 56 |

Only Activate on Detail for an available, unequipped item changes equipment in the immediate variant. C remains locked and Closed stays terminal. Restoring A is another equipment change, not a one-button undo.

Try both versions with players. Watch accidental activations, time spent comparing items and whether they know which item is equipped. The smaller state model and shorter input sequence don't by themselves prove the immediate variant is more usable.

See [[Game Design/Game UX UI and Accessibility Design/Error Prevention and Recovery\|Error Prevention and Recovery]] and [[Game Design/Game UX UI and Accessibility Design/Game Usability Testing\|Game Usability Testing]] to evaluate the actual task.

## Compare confirmation policies using the same player intentions

Return to Equipment Bench. Keep the original A and B availability, locked C, list order and initial equipment. Compare the existing confirmation flow with the immediate-equip variant. Do not change the navigation rules while comparing them.

Consider two separate tasks from the initial state: inspect B without intending to equip it, and intentionally equip B. In both tasks the player first moves focus to B and opens its details.

| Task | Confirmation flow | Immediate-equip flow |
|---|---|---|
| Inspect B and return | Next, Activate, Back | Same |
| Intentionally equip B | Next, Activate, Activate, Next, Activate | Next, Activate, Activate |
| Unintentionally Activate while inspecting B | Opens confirmation with Cancel focused | Equips B |

The immediate variant saves two inputs for intentional equipment changes. It also changes the consequence of an accidental activation on Detail. The confirmation variant protects against that particular single accidental activation because equipment remains unchanged until Apply is deliberately selected.

For a paper fixture, assume a player makes ten intentional equipment changes, each starting from the appropriate List state with the unequipped item one navigation step away. Assume no other interactions. The confirmation variant requires fifty inputs and the immediate variant requires thirty. This count excludes inspection time, mistakes and recovery, and does not establish the better experience.

Now add one unintended equipment change in the immediate variant. Restoring the previous item from List requires three inputs if the prior item is adjacent. The total becomes thirty-four inputs when the accidental activation itself is counted. The confirmation version may instead incur a dialog-opening input and a Back input. These are explicit hypothetical histories, not measured error frequencies.

Test whether participants know when an action commits, whether they can inspect without changing equipment, and whether they notice and recover from a mistake. Keep the original exercise and variant separate so the comparison isolates the confirmation policy.

Use [[Game Design/Game UX UI and Accessibility Design/Game Usability Testing|Game Usability Testing]] to record observed intentions and outcomes, and [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication|Feedback and State Communication]] to distinguish inspection, confirmation and committed equipment.
