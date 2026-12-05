---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/input-design-and-control-schemes/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on designing controls around player actions, context and access needs.

A player presses the same button to reload, interact and pick up an item. In a quiet room, the mapping makes sense. In combat, they try to reload and pick up another weapon instead.

The problem isn't necessarily a shortage of buttons. It's a conflict between actions and contexts.

[[Game Design/Camera Movement and Traversal Design/Control Design for Play\|Control design for play]] covers movement bases and the difference between requested direction and actual character motion. [[Game Design/Camera Movement and Traversal Design/Input Buffering and Forgiving Mechanics\|Forgiving mechanics]] develops timing and cancellation rules.

## Separate action from physical input

An action is something the game allows the player to request, such as Jump or Interact. A binding maps a physical input to that action. A control scheme is a collection of mappings and the rules governing their use.

| Design question | Example |
|---|---|
| What triggers the action? | Press, release, hold or repeated input. |
| When is it available? | Grounded movement, aiming, menu navigation or a vehicle. |
| What happens if requests conflict? | Interact takes priority only when a target is selected. |
| Can the action be interrupted? | Release a charged input to fire, or cancel with another action. |
| Can the input be adjusted? | Remap the action, use a toggle or adjust sensitivity. |

Input buffering retains an eligible input request briefly so that it can execute when the relevant condition becomes available. If the player presses Jump just before landing, the game may accept the queued request on landing. Decide which actions can buffer and how long requests remain meaningful. Avoid letting an old input trigger unexpectedly in a new context.

## Design for different input needs

Test bindings on the supported input devices. A mouse gesture may not translate to a controller, and a simultaneous chord may be inaccessible to someone using switches or a different physical controller. Where feasible, provide equivalent digital actions and alternatives to sustained holds or rapid repeated presses.

Update prompts after remapping or device changes. Check conflicts, unreachable menu actions, and whether players can restore a usable mapping. Don't make the only way to restore controls depend on a binding the player might have removed.

Consider dead zones, sensitivity and inversion when analog input is involved. A dead zone is an input range in which small movements are ignored, often to avoid unwanted movement around a resting stick. Different devices and players may need different settings.

Work with input engineering and accessibility specialists on implementation and hardware support. See [[Game Design/Core Mechanics and Systems Design/Game Feel and Responsiveness\|Game Feel and Responsiveness]], [[Game Design/Frameworks & Models/DORK Model/Creating Intuitive Controls - A Deliberate Approach\|intuitive controls]], [[Game Design/Game UX UI and Accessibility Design/Menu Design and Navigation\|Menu Design and Navigation]] and [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations\|Accessibility Design and Accommodations]].

## Test input during context changes

Actions and physical bindings are separate, but the mapping needs a clear lifecycle. Imagine the player holds sprint, opens a radial menu, then releases sprint while the menu is open. Returning to gameplay shouldn't leave the sprint logically held because the release was routed to a different context.

| Test | What to verify |
|---|---|
| Binding reassigned while held | Old action is released or canceled according to policy |
| Device disconnect | No stuck command, readable recovery |
| Toggle changed to hold | State is explicitly reconciled |
| Menu closes with button held | No unintended action from a stale press |
| Input device changes mid-action | Prompt and permissions remain accurate |

Relevant accessibility guidance includes Microsoft *Xbox Accessibility Guidelines* 107 (Input). Use [[Game Design/Camera Movement and Traversal Design/Control Design for Play\|Control Design for Play]] for reference frames and [[Game Design/Camera Movement and Traversal Design/Input Buffering and Forgiving Mechanics\|Input Buffering and Forgiving Mechanics]] for how requests survive timing changes.

## Further reading

- Microsoft, *Xbox Accessibility Guidelines*, 107 (Input).
