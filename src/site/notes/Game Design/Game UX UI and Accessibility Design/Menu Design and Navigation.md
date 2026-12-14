---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/menu-design-and-navigation/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on menus, screen flows and focus behavior across input methods.

A player opens the inventory with a controller, selects a weapon and opens its details. They press Back, and the menu returns to the first item rather than the weapon they were inspecting. Now they have to find it again.

The menu is functional, but it makes the player repeat work.

## Define how navigation behaves

Focus is the control or item currently targeted by navigation input. Selection is a choice the player has made. Activation performs the focused action. These can coincide, but they're different. Moving focus onto Delete shouldn't delete anything.

On a screen with six items, define where focus begins, how it moves, what happens at the edges and which item receives focus when the player returns from a detail screen.

| Situation | Behavior to specify |
|---|---|
| Enter screen | Initial focus and screen name. |
| Navigate | Directional order, wrapping, scrolling and visibility. |
| Open details | Which context is retained. |
| Return | Restore meaningful focus where possible. |
| Disabled action | Explain unavailability in an accessible way. |
| Confirmation dialog | Restrict relevant input to the dialog until it closes. |
| Change input device | Preserve context and update prompts. |

## Make the confirmation worth its cost

Ask for confirmation when an unintended action would be costly or difficult to reverse. For ordinary reversible changes, an Apply and Undo flow or immediate application may work better. Extra dialogs can slow a frequent task without preventing the errors that matter.

A modal dialog temporarily takes over a task. If it asks the player to delete a save, background navigation and activation shouldn't continue. Give it clear actions, deliberate focus behavior and a way to back out.

Test all supported navigation alternatives, including digital inputs where applicable. If a control can't receive focus because the normal path skips it, provide a readable explanation elsewhere or a way to inspect the unavailable choice. Don't rely on mouse hover alone.

The [[Game Design/Game UX UI and Accessibility Design/Game UX Design Practice Exercise\|Equipment Bench exercise]] gives you a small state model to build and test. See [[Game Design/Game UX UI and Accessibility Design/Information Architecture for Games\|Information Architecture for Games]], [[Game Design/Game UX UI and Accessibility Design/Error Prevention and Recovery\|Error Prevention and Recovery]] and [[Game Design/Game UX UI and Accessibility Design/Input Design and Control Schemes\|Input Design and Control Schemes]].

## Define focus restoration when the content changes

A player focuses the third item in a list and opens its details. While the details are open, the item is sold or removed by another valid game action. Returning to list index three might focus an unrelated item or nothing at all.

Restore focus by stable item identity when the item still exists. If not, use a declared fallback, such as the next available item or the previous item if the next doesn't exist. If the list is empty, focus a valid action that lets the player continue or leave.

| Situation | Example fallback |
|---|---|
| Previously focused item remains | Restore that item |
| Item removed, next item exists | Focus next item |
| Removed item was last | Focus previous item |
| No items remain | Focus a meaningful empty-state action |
| Confirmation closes | Restore the invoking control or a safe valid alternative |

### Make the active modal own navigation

Consider a tool list with a confirmation dialog containing Cancel and Apply. While the dialog is open, the list remains visible behind it. The player moves focus between the confirmation choices and presses Back.

The list must not also interpret those navigation inputs. Otherwise the item behind the confirmation may change without the player's knowledge, and Apply could affect a different item from the one named in the dialog.

| Input while confirmation is open | Intended effect |
|---|---|
| Next | Move within dialog choices |
| Previous | Move within dialog choices |
| Back | Cancel and restore appropriate context |
| Activate | Perform focused dialog action |

The pending target should remain identifiable throughout the interaction. If the item becomes unavailable, the confirmation needs an appropriate rejection or refresh policy. Do not silently redirect the purchase or equipment change to another item.

Test keyboard, controller and pointer navigation together where supported. Include switching input methods while the dialog is open, clicking outside it and closing it after the underlying list changes. Specify whether those actions dismiss the dialog or leave it active.

For a nested dialog, restore focus to a meaningful control in the previous context rather than assuming a fixed index still identifies the same thing. The interaction contract must support returning to the task, not merely closing the topmost screen.

## Separate focus from choice

Moving a cursor onto equipment shouldn't equip it unless your design deliberately uses preview-on-focus and distinguishes that from commitment. A controller user moving through a list and a pointer user hovering over rows need consistent information, even if their navigation differs.

Microsoft's [XAG 112](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-112-ui-navigation) and [113](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-113-ui-focus-handling) cover navigation and communicating focus. [XAG 114](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-114-ui-context) addresses giving players context before activation. Test that all intended paths are reachable with supported inputs and that focus is visible after screen transitions, dialog cancellation and content refresh.

Use [[Game Design/Game UX UI and Accessibility Design/Game UX Design Practice Exercise\|Equipment Bench]] to model a small flow before adding more screens.

## Interactive exercise: Focus restoration

```play-lab
focus-restoration
```

Open details for B, remove it while inspecting it, then return. The model restores C, the next item in the original order. Repeat with C to observe the previous-item fallback. Returning without removing anything preserves identity. The fixture displays a logical focus target using button selection state, rather than moving actual browser keyboard focus. In production, verify both the stored identity and real input focus. Test content refreshes while a modal is open, and don't silently activate the fallback item.

## Further reading

- Microsoft, [*Xbox Accessibility Guidelines*](https://docs.xbox.com/build/game-principles/accessibility/xbox-accessibility-guidelines), [112](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-112-ui-navigation) (UI navigation) and [114](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-114-ui-context) (UI context).

## Restore focus by identity after a list is reordered

A fictional equipment menu shows three tools in the order A, B and C. A player opens the details for B. While inspecting it, the list refreshes and its sort order becomes C, A and B. All three tools still exist.

Returning to the second row would now focus A. Returning to the original tool identity correctly focuses B in the third row. Neither action should automatically equip the newly focused tool.

| Refresh condition | Example return policy |
|---|---|
| B remains in the list but moves | Restore B |
| B disappears and C remains | Restore C, the next surviving item in the original order |
| B and C disappear | Restore A, the previous surviving item |
| All tools disappear | Focus a meaningful empty-state action |

This contract prioritizes the previous task over the current row number. It differs from a policy that selects the nearest row in the newly sorted list; either may be appropriate, but the distinction must be intentional. The existing Focus restoration exercise illustrates removal and fallback, not arbitrary list reordering.

Test sorting, filtering, asynchronous refresh and removal separately. If B remains owned but is hidden by a filter, decide whether returning restores the filter, clears it or places focus on an available control without changing the filter. Do not quietly change the player's equipment because a menu entry disappeared.

Run the same task using keyboard, controller and pointer where supported. Record the stored selection identity, the actual focused control and the equipped item as separate observations. A correct logical selection does not prove that keyboard focus has been restored.

See [[Game Design/Game UX UI and Accessibility Design/Information Architecture for Games|Information Architecture for Games]] and [[Game Design/Game UX UI and Accessibility Design/Error Prevention and Recovery|Error Prevention and Recovery]] for preserving task context and preventing unintended commitment.
