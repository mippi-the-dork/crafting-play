---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/menu-design-and-navigation/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on menus, screen flows and focus behavior across input methods.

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

The [[Game Design/Game UX UI and Accessibility Design/Game UX Design Practicum\|Equipment Bench practicum]] gives you a small state model to build and test. See [[Game Design/Game UX UI and Accessibility Design/Information Architecture for Games\|Information Architecture for Games]], [[Game Design/Game UX UI and Accessibility Design/Error Prevention and Recovery\|Error Prevention and Recovery]] and [[Game Design/Game UX UI and Accessibility Design/Input Design and Control Schemes\|Input Design and Control Schemes]].

## Further reading

- Microsoft, *Xbox Accessibility Guidelines*, 112 (UI navigation) and 114 (UI context).
