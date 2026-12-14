---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/player-interaction-design/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on available actions, signals, mapping and player expectations.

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

### Stabilize selection without concealing a better target

A fictional interaction system assigns each eligible target a score from zero to one. Higher scores represent a better match for the player's aim and distance. The selected target is retained until a different eligible target exceeds its score by more than 0.10.

| Current target score | Challenger score | Result |
|---:|---:|---|
| 0.60 | 0.65 | Retain |
| 0.60 | 0.70 | Retain |
| 0.60 | 0.75 | Switch |

This is a selection hysteresis rule. It can reduce rapid switching when candidates have similar scores. The threshold is deliberately illustrative, and equality retains the current target in this fixture.

Eligibility takes priority over retention. If the selected target becomes unavailable, the system must not preserve it just because the score difference is small. Choose another eligible candidate using the declared policy or clear selection when none remains.

A retention threshold can also make deliberate target changes feel unresponsive. Test slowly moving the aim between adjacent objects, quickly pointing at another object and interacting while the original candidate becomes unavailable. If a supported explicit target-selection action exists, define whether it overrides automatic retention.

The highlight, prompt and committed target should agree under the chosen interaction policy. The score is a design representation of target preference, not evidence that the player actually intended the selected object. Observe selection corrections in play before tuning the threshold.

## Define the targeting contract for crowded spaces

A shelf contains a battery, a switch and a cabinet door. The player points toward the switch, but the nearest-object rule selects the battery instead. Moving slightly closer makes the highlight flicker between both.

You could prioritize distance, aim direction, visibility or a deliberate cycling action. Decide which matters for your control scheme. A first-person game may prioritize the object under the reticle, while a top-down game may need a different selection rule.

| Situation | Expected behavior to define |
|---|---|
| Two valid targets overlap | Show which target is selected |
| Current target leaves range | Clear selection or choose a valid alternative |
| Target becomes unavailable | Explain or remove the action cue |
| Player presses during target change | Resolve according to the declared snapshot or revalidation rule |
| Hold starts on one target | Don't silently redirect progress to another |

A small selection hysteresis can reduce rapid switching near a boundary by keeping the current eligible target until another becomes sufficiently preferable. It shouldn't hold an invalid target indefinitely.

## Make the signifier match the rule

If worn paint identifies climbable edges, artists and level designers need a shared authoring rule for when to use it. A decorative edge with identical paint teaches a false expectation. This is where interaction design becomes a production concern rather than just a prompt.

Use [[Game Design/Camera Movement and Traversal Design/Traversal Affordances and Environmental Communication\|Traversal Affordances and Environmental Communication]] and [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] to define a consistent interaction language. Test cluttered spaces, moving targets, input remaps and invalidated requests with [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|Feature Contracts and Gameplay Interfaces]].

## Further reading

- Don Norman, [*The Design of Everyday Things*](https://www.hachettebookgroup.com/titles/don-norman/the-design-of-everyday-things/9780465050659/), revised and expanded edition (2013).

For traversal and real-time navigation, [[Game Design/Camera Movement and Traversal Design/The 3Cs - Character Camera and Controls\|the 3Cs]] connects the action to available information and resolved movement.

## Separate a selected target from an accepted interaction

A fictional repair tool requires the player to hold an input for two seconds to repair a machine. Two machines are within range. Machine A is selected when the hold begins, but moving the reticle causes machine B to become the most desirable target after one second.

For this example, the accepted repair attempt retains A as its target. It can continue while A remains eligible and the input remains held. Selecting B for a future interaction does not transfer the existing repair progress.

| Event | Expected result |
|---|---|
| Begin hold with A eligible | Accept attempt against A |
| Reticle moves toward B | Retain A as active repair target |
| A becomes ineligible | Cancel attempt and explain why |
| Input released before completion | Cancel under the stated contract |
| Two valid seconds completed | Repair A once |

This is one possible interaction contract, not a universal rule for hold interactions. A scanning tool that intentionally sweeps across several objects would have a different contract.

Show the active repair target distinctly from the prospective target. If the game cannot communicate both clearly, suppress prospective selection during the accepted attempt. The player should not see a progress indicator attached to B while the rules are still repairing A.

Test eligibility loss just before completion and a replacement target becoming available during the hold. Also test an alternative input mode that starts and cancels the same repair without requiring sustained input. Its target and completion rules should remain consistent unless the design explicitly changes them.

The designer specifies the commitment, interruption conditions and required feedback. Engineering determines authoritative action ordering; UX and UI establish recognizable presentation. See [[Game Design/Game UX UI and Accessibility Design/Input Design and Control Schemes|Input Design and Control Schemes]] and [[Game Design/Game UX UI and Accessibility Design/Error Prevention and Recovery|Error Prevention and Recovery]].
