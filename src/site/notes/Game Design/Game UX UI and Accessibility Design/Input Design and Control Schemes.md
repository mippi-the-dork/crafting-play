---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/input-design-and-control-schemes/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on designing controls around player actions, context and access needs.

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

### Define how held actions behave when a context changes

Imagine a character running while the player holds a movement modifier. The player opens a menu, releases the modifier and returns to gameplay. If the gameplay action only listens for releases while its own context is active, it may incorrectly remain engaged.

```mermaid
flowchart TD
    A[Gameplay action held] --> B[Enter menu context]
    B --> C[Release physical input]
    C --> D[Return to gameplay]
    D --> E[Resolve current action state]
```

The diagram identifies a sequence that needs an explicit contract. It does not require a particular engine input implementation.

For this fixture, entering the menu cancels the active movement modifier. Returning to gameplay does not resume it automatically. The player must make a new supported input request. Another game might restore a held action from the current physical input state, provided doing so is deliberate and consistent.

| Case | Expected under cancellation policy |
|---|---|
| Release while menu open | Remain inactive on return |
| Continue holding through menu | Remain inactive until new request |
| Change binding in menu | Do not retain obsolete action state |
| Device disconnects during hold | Clear or recover under declared policy |

Test the same transitions with toggle and hold alternatives. A persistent toggle can have a different intended lifetime from a physical hold, so do not assume identical reset behavior is appropriate.

Design establishes which actions survive context changes and how the player can recognize their current state. Engineering establishes reliable input tracking and context handling across the supported devices.

## Test input during context changes

Actions and physical bindings are separate, but the mapping needs a clear lifecycle. Imagine the player holds sprint, opens a radial menu, then releases sprint while the menu is open. Returning to gameplay shouldn't leave the sprint logically held because the release was routed to a different context.

| Test | What to verify |
|---|---|
| Binding reassigned while held | Old action is released or canceled according to policy |
| Device disconnect | No stuck command, readable recovery |
| Toggle changed to hold | State is explicitly reconciled |
| Menu closes with button held | No unintended action from a stale press |
| Input device changes mid-action | Prompt and permissions remain accurate |

Relevant accessibility guidance includes Microsoft [*Xbox Accessibility Guidelines*](https://docs.xbox.com/build/game-principles/accessibility/xbox-accessibility-guidelines) [107](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-107-input) (Input). Use [[Game Design/Camera Movement and Traversal Design/Control Design for Play\|Control Design for Play]] for reference frames and [[Game Design/Camera Movement and Traversal Design/Input Buffering and Forgiving Mechanics\|Input Buffering and Forgiving Mechanics]] for how requests survive timing changes.

## Choose how a request survives context changes

A player presses Jump 80 ms before landing. The game has a fictional input buffer of 100 ms. If the request is still valid when the character lands, the jump can execute. If the player opened a menu 30 ms after the press, decide whether the buffered request is cancelled or preserved.

| Event | Example policy |
|---|---|
| Jump pressed before landing | Buffer for up to 100 ms |
| Landing before expiry | Consume valid request once |
| Buffer expires before landing | Discard request |
| Gameplay context closes | Cancel buffered gameplay actions |
| Player remaps Jump | Reconcile active inputs and update prompts |

This policy defines a buffer interval as start inclusive and end exclusive. At exactly 100 ms the request has expired. The numbers are made up for the example. Work with engineering on the actual simulation and input timing.

```mermaid
flowchart TD
A["Jump pressed"] --> B["Buffered"]
    B --> C{"Valid landing in time?"}
    C -->|Yes| D["Consume once"]
    C -->|No| E["Discard"]
```

The landing branch also requires the gameplay context to remain open. Expiry or context closure discards the request. Test the context-close event at the same update as landing using the game's declared ordering.

Don't confuse an input buffer with coyote time, a short interval after leaving a ledge during which a jump may still be permitted. One retains a request until a later opportunity. The other extends the availability of the action. They can coexist.

## Preserve the action when offering an input alternative

A repair requires two seconds of uninterrupted commitment. Holding a button for two seconds is one way to express that commitment. A press-to-start, press-to-cancel alternative can preserve the same duration and cancellation rules without requiring sustained physical input.

Microsoft's [XAG 107](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-107-input) discusses input alternatives and remapping. Verify the entire path, including menus and prompts, rather than only the gameplay action. See [[Game Design/Camera Movement and Traversal Design/3Cs Interaction Modes\|3Cs Interaction Modes]] and [[Game Design/Camera Movement and Traversal Design/Motion Comfort and Accessibility\|Motion Comfort and Accessibility]].

For application, persistence and reset policies for input options, see [[Game Design/Game UX UI and Accessibility Design/Game Settings and Player Preferences|Game Settings and Player Preferences]].

## Further reading

- Microsoft, [*Xbox Accessibility Guidelines*](https://docs.xbox.com/build/game-principles/accessibility/xbox-accessibility-guidelines), [107](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-107-input) (Input).

## Resolve a held physical input when its meaning changes

A fictional game maps a controller's primary button to Sprint during exploration and Confirm in a menu. A player holds Sprint while opening a menu. The button remains physically held across the context transition.

For this fixture, entering the menu ends the sprint action. Confirm requires a fresh press after the button has been released. The existing held state must not activate a menu choice.

| Event | Expected logical action |
|---|---|
| Press during exploration | Start Sprint |
| Open menu while held | End Sprint; no Confirm |
| Continue holding | No new action |
| Release in menu | Clear held-input suppression |
| Press again in menu | Confirm focused choice |

This is an edge-triggered menu policy, not a rule that every held action must be discarded. A deliberate global push-to-talk action might persist across both contexts, while a movement action should not continue when gameplay input is suspended.

Now consider a press-to-start sprint alternative. The logical sprint state may be active even though the physical button is no longer held. Context closure still needs to resolve that logical state. Treat physical input, logical action and gameplay outcome as distinct pieces of information.

Prepare fixtures for opening and closing the menu, switching input devices, remapping the action while held and disconnecting a controller. Define the expected outcome of a fresh press after each transition. Do not rely on the player's release event arriving under the same context that received the press.

Work with engineering to establish input ownership and ordering. Design specifies which actions persist and what players should experience; UX communicates the resulting bindings and state. See [[Game Design/Game UX UI and Accessibility Design/Menu Design and Navigation|Menu Design and Navigation]] and [[Game Design/Game UX UI and Accessibility Design/Game Settings and Player Preferences|Game Settings and Player Preferences]].
