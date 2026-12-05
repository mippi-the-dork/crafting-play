---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/player-interaction-design/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on available actions, signals, mapping and player expectations.

A door has a large handle. The player walks up and tries to pull it, but the door opens only when a remote switch is activated. The object looks like it supports an action the rules don't allow.

An affordance describes an action made possible by the relationship between an object and a person. A signifier is a perceivable cue that suggests where or how an action can happen. In a game, a ledge may afford climbing if the character can reach and grab it. Worn paint can signify that possibility, but the paint isn't the climbing mechanic.

## Map the interaction

| Stage | Player question | Design example |
|---|---|---|
| Discover | What can I interact with? | A handle, recognizable shape or contextual cue. |
| Understand | What does that action mean? | The lock indicates that a key is required. |
| Execute | How do I perform it? | An input prompt matches the current control mapping. |
| Evaluate | Did the action work? | The lock disengages and the door moves. |
| Continue | What can I do next? | The newly opened route is readable. |

The player forms a mental model, an understanding of how the system behaves. Repeated encounters either reinforce that model or give them reasons to revise it.

## Avoid conflicting signals

Suppose two adjacent controls are both within interaction range. The player wants to use a lever but activates a door instead. Decide how the game selects a target, how the selected target is shown and whether the player can change it before committing.

A prompt that says "Interact" doesn't identify the target. A prompt naming the lever may fix the immediate problem, but shared targeting rules can prevent the same problem across the game.

For interactions that change over time, show when the action is available and what happens if the player releases the input, moves away or interrupts the action. Don't promise success before the authoritative game state accepts it.

See [[Game Design/Core Mechanics and Systems Design/Designing Player Actions and Interactions\|Designing Player Actions and Interactions]], [[Game Design/Frameworks & Models/DORK Model/Creating Intuitive Controls - A Deliberate Approach\|intuitive controls]], [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|Feedback and State Communication]] and [[Game Design/Multiplayer Design/Network-Aware Game Design\|Network-Aware Game Design]].

When another player is affected, include the recipient permission and final transaction state in the contract. See [[Game Design/Social and Community Systems Design/Social Affordances and Consent\|Social Affordances and Consent]] and [[Game Design/Social and Community Systems Design/Social Exchange and Shared Ownership\|Social Exchange and Shared Ownership]].

## Show the selected target before committing

The visible highlight, label and action prompt should describe the same candidate. If the player presses the button during a focus change, use a documented selection snapshot or revalidation policy. Don't let the UI display a lever while the server opens the nearby door.

A held action needs a clear contract as well. Show progress when that progress matters, distinguish completion from cancellation and return the player to a readable state. A hold can be used to express commitment, but sustained input should have an alternative where possible. Test toggle or press alternatives without accidentally changing the action's cost or timing.

Consider the range of input and attention needs when deciding how the player confirms the target. A small reticle can help in a precision game but may be a poor default for reading a crowded inventory or a room full of interactive props. See [[Game Design/Core Mechanics and Systems Design/Designing Player Actions and Interactions\|interaction range and ownership]] and [[Game Design/Game UX UI and Accessibility Design/Input Design and Control Schemes\|Input Design and Control Schemes]].

## Further reading

- Don Norman, *The Design of Everyday Things*, revised and expanded edition (2013).

For traversal and real-time navigation, [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|the 3Cs]] connects the action to available information and resolved movement.
