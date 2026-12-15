---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/dork-model/creating-intuitive-controls-a-deliberate-approach/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This page applies Deliberate Design and Reliable Consistency from Mippi's [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK Model]] to input design.

The player presses a button to vault a low wall. Instead, their character opens a nearby door. Both actions use the same button, the game recognizes the input correctly, and neither feature has a bug when tested on its own. [[Game Design/Puzzle Design/Puzzle Accessibility\|Puzzle accessibility]] looks at separating input demands from the intended reasoning challenge. See [[Game Design/Game UX UI and Accessibility Design/Input Design and Control Schemes\|input design]] for context conflicts, remapping and alternative inputs.

The problem is the relationship between the player's intent and the action the game chooses. The [[Game Design/Frameworks & Models/AGE Framework/AGE framework\|AGE framework]] distinguishes the action itself from the activities formed by combining actions and rules. A control mapping is one part of that relationship, not the whole mechanic.

An intuitive control scheme is one players can understand, learn and use to carry out their intended actions. Familiarity helps, but not every control needs to follow a convention. If an unfamiliar control makes an activity more expressive or appropriate for the game, the design can teach it. [[Game Design/Core Mechanics and Systems Design/Game Feel and Responsiveness\|Game feel and responsiveness]] explains how timing, motion and input handling affect the result of that mapping.

## Understanding player expectations

Research the activities players need to perform before choosing physical inputs. Don Norman's [*The Design of Everyday Things*](https://www.hachettebookgroup.com/titles/don-norman/the-design-of-everyday-things/9780465050659/) discusses mapping, signifiers, constraints and feedback as important aspects of interaction design. In a game, these help connect a control to an action and make its purpose understandable.

| Consideration | What to investigate |
| --- | --- |
| Audience | Prior experience, preferred input methods, access needs and the actual playing context. |
| Genre | Common mappings and practices in games with comparable activities. |
| Platform | Available physical inputs, operating-system or device conventions, and limitations of touch, keyboard, controller and other supported devices. |
| Project | Intended player fantasy, frequency of actions and combinations the player needs to perform. |
| Evidence | Observed attempts, accidental actions, successful tasks and player explanations. |

A trigger used to fire is familiar to many controller users, but that doesn't make it the right default for every game. A third-person action-adventure game might need to prioritize camera movement, navigation, combat and interaction. Test whether players can move between them without losing control of the character.

Use [[Game Design/Frameworks & Models/Emotioneering Model/Crafting and Navigating Player Expectations\|Crafting and Navigating Player Expectations]] and [[Game Design/Frameworks & Models/Emotioneering Model/Creating Detailed Personas\|Creating Detailed Personas]] when defining the audience and their likely assumptions.

## Map actions before mapping buttons

Start here when the game selects the wrong action or the mapping is difficult to learn. If the action is correct but its result is unclear, use [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|action feedback]] instead.

Write down what the player can do independently of the device. An action is the game-level request, such as jump, interact or attack. A binding is the physical input assigned to that action.

| Action | Example controller binding | Example keyboard/mouse binding | Design consideration |
| --- | --- | --- | --- |
| Move | Left stick | WASD | Support the intended range of movement and simultaneous camera control. |
| Look | Right stick | Mouse | Tune sensitivity, acceleration and inversion for the supported input types. |
| Jump | Face button | Space | Ensure the player can jump while moving and looking when the game requires it. |
| Attack or fire | Trigger or shoulder button | Mouse button | Consider aiming, movement and repeated use. |
| Interact | Face or shoulder button | Key near movement controls | Resolve competing nearby interaction targets predictably. |
| Inventory | Menu or other available button | Tab or another key | Separate from urgent actions where possible. |

These are illustrative defaults, not a universal control layout. The right binding depends on the game, device, accessibility requirements and the combinations of actions players need. Equivalent actions across platforms don't require identical physical motions.

Frequent and time-sensitive actions generally need accessible placements. Secondary actions can use other inputs or menus where the time cost makes sense. But consider simultaneous use as well as frequency. A button might be easy to press on its own and awkward while holding another one.

### Context-sensitive controls

Sharing a binding can make a limited input scheme practical. A controller button might open a door, pick up an item or start a conversation. The game needs a reliable rule for selecting the action when multiple targets are available.

| Situation | Potential conflict | Design response |
| --- | --- | --- |
| Near a vaultable wall and a door | Traverse versus interact. | Use separate actions where appropriate, or a stable target selection rule and readable prompt. |
| Beside an item during combat | Reload versus pick up. | Define action priority and avoid changing the selected action unexpectedly. |
| Entering dialogue | World interaction versus selecting a response. | Clearly change the input context and handle the transition. |
| Switching to a vehicle | Character controls versus vehicle controls. | Preserve comparable meanings where possible and communicate new actions. |

When using taps, holds, double taps or modifier combinations, define how the gesture is recognized and when the action is committed. Holding an input may conflict with an immediate tap, and a double tap may cause unintended delay. These patterns aren't inherently bad, but they need to serve the intended activities and provide alternatives where appropriate.

See [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] for shared conventions and [[Game Design/Frameworks & Models/DORK Model/Consistent World Logic - Nurturing Player Engagement\|Consistent World Logic - Nurturing Player Engagement]] for predictable behavior.

## Reduce confusion without removing meaningful complexity

Players can learn complex controls when the game makes the relationship between inputs and actions understandable. [[Game Design/Combat Design/Attack Timing and Commitment\|Attack timing]] examines how buffering and cancellation can affect a combat input.

- Introduce controls through relevant tasks instead of explaining the whole scheme at once.
- Make contextual prompts reflect the actual available action and current binding.
- Use consistent action names, input icons and terminology across menus, tutorials and gameplay.
- Let players practice an action in a manageable situation before demanding precise use under pressure.
- Give useful feedback when an expected action is unavailable. A stamina-dependent action might need a readable stamina cue rather than a popup every time the player attempts it.
- Support a reference screen or a way to revisit important controls after a break.

A tutorial is not a substitute for an understandable action. If people keep pressing the wrong button after the tutorial, look at the mapping, the situation and the feedback before adding another reminder.

### Accessibility and customization

Microsoft's Xbox Accessibility Guideline 107 recommends in-game remapping among its input accessibility practices. Treat remapping as part of the control system rather than a separate settings feature.

Consider:

- Configurable bindings, including conflict handling and a way to restore usable defaults.
- Hold and toggle alternatives, repeated-input alternatives and adjustable timing where the mechanic supports them.
- Sensitivity, dead zones, inversion and other device-specific settings.
- Adjustable touch target size and layout when touch is supported.
- Alternative input methods, including assistive devices or voice control where viable.
- Dynamic prompts that reflect remapped actions and the active input method.

Validate the settings and menus as well as gameplay. If someone remaps the interaction button, the tutorial, controller reference and contextual prompt all need to reflect that change.

Some options affect competitive balance or the intended challenge. Investigate those constraints directly and collaborate with appropriate accessibility expertise. Don't assume one default or setting makes the game accessible to everyone.

## Practical illustrations across game types

| Game type | Possible approach | What to test |
| --- | --- | --- |
| Mobile puzzler | Drag and drop pieces, with an alternative selection and placement method. | Finger occlusion, touch targets, accidental drags and placement feedback. |
| Real-time strategy (RTS) | Mouse selection and commands on PC, controller-based selection and contextual commands on console. | Group selection, simultaneous camera movement, issuing orders and distinguishing the selected command. |
| First-person shooter (FPS) | Independent movement and aim controls with accessible bindings for fire, reload and relevant tactical actions. | Aiming while moving, repeated inputs, contextual conflicts and readable device prompts. |
| Arcade racer | Analog steering and triggers where supported, with appropriately tuned keyboard or other alternatives. | Steering curves, acceleration and braking, simultaneous inputs and recovery from a mistake. |

Digital and analog inputs give different kinds of control. A keyboard key is usually either pressed or released, while a stick can represent varying amounts of movement. A good control implementation accounts for that difference rather than assuming a keyboard binding is an exact replacement for analog handling.

## Responding to input

The game needs to distinguish an input that it recognizes from an action it can perform. If a jump request is made just before landing, the team may want an input buffer. A buffer temporarily stores the request and allows execution when the relevant conditions are met.

In some movement games, coyote time allows a jump shortly after leaving an edge. Both techniques can make the intended movement more forgiving, but their timing is a tuning decision. A game that values strict commitment or timing may require a different approach.

Define when an action can begin, be interrupted, be queued or be rejected. This prevents features from accidentally competing for the same inputs. Don't falsely indicate that an action succeeded when it was only requested. See [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|Mastering Clear Action Feedback]] for the full action sequence.

## Playtest the controls in context

Test a small playable task with the expected inputs, including alternative bindings and relevant accessibility settings.

| Observation | Possible cause |
| --- | --- |
| Player uses the wrong input. | Mapping is unfamiliar, prompt is misleading or the action isn't understood. |
| Player presses the correct input repeatedly. | The response is delayed, rejected, unrecognized or difficult to perceive. |
| An unwanted action occurs near multiple targets. | Ambiguous context or selection priority. |
| Player struggles to combine camera movement and combat. | Physical binding conflict or unsuitable device tuning. |
| Prompts change unexpectedly. | Input device switching, context changes or incorrect binding display. |

Record the input, the action requested, the actual state and the player's expectation separately. Engineering and QA can inspect implementation and reliability. Design owns the action requirements and tuning intent. UX supports mapping, discoverability and settings, while animation and audio help communicate action and outcome.

Refer to [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|Defining Success Metrics]] for collecting useful evidence and [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check Workbook]] for recording fixes and retests.

## Resolve the action before the player presses the button

Suppose a fictional third-person game shares one input between collecting an item and opening a door. The player stands within range of both. Moving the camera slightly changes the priority while they are pressing the button.

```mermaid
flowchart TD
    A[Find valid targets] --> B[Select target]
    B --> C[Show action]
    C --> D[Input received]
    D --> E[Recheck validity]
    E --> F[Commit or explain]
```

The prompt and the committed action should agree. One possible contract is to retain the selected target during a hold, unless it becomes invalid. If the target is destroyed or the player moves out of range, cancel the attempt and explain the result rather than silently switching to a different action.

| Test | Expected behavior for this contract |
|---|---|
| Press while the door is selected | Open the door if it remains valid |
| Move during a hold | Keep the original target if valid |
| Target disappears | Cancel and explain |
| Release before completion | Cancel without committing |

These are proposed rules for the prototype, not a universal interaction standard. A different game might require rapid retargeting. The important part is that the rule matches what the player sees.

See [[Game Design/Game UX UI and Accessibility Design/Input Design and Control Schemes\|input design]] and [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation#Copy-ready mechanic contract\|the mechanic contract]].

## Test a context change without remapping the player's intent

A fictional third-person game uses a directional input to move relative to the camera. A lock-on mode instead makes movement relative to the target. Both mappings can be useful, but transitioning between them while the player holds a direction can introduce an unintended movement change.

Specify the transition policy rather than only documenting each mode. For example, a prototype may retain the current world-space movement direction until the stick returns to neutral, then interpret the next input using the new reference frame. A different prototype may immediately adopt the new frame.

Test held input, neutral input and a new input after the transition. Keep movement speed, camera position and obstacle placement equivalent. Record the intended direction, actual direction and the player's ability to explain the change. Don't assume the more familiar mapping is automatically better for the intended combat activity.

Use [[Game Design/Camera Movement and Traversal Design/Control Design for Play|control design for play]] to specify reference frames and [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback|action feedback]] to communicate the transition. Engineering should implement the agreed policy and QA should verify its boundary conditions.

## Further reading

- Norman, Don. [*The Design of Everyday Things*](https://www.hachettebookgroup.com/titles/don-norman/the-design-of-everyday-things/9780465050659/). Revised and expanded edition, 2013.
- Microsoft. [*Xbox Accessibility Guideline 107: Input*](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-107-input). Xbox Accessibility Guidelines.

[[Game Design/Camera Movement and Traversal Design/Control Design for Play\|Control design for play]] expands the movement reference frame, input curves and context changes that affect how intuitive controls feel.
