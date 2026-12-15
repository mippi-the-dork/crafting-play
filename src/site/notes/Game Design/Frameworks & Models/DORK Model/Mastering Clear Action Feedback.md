---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/dork-model/mastering-clear-action-feedback/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This page applies the Deliberate Design and Reliable Consistency principles of the [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK Model]] to player actions, using the [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] as a complementary lens for communication.

The player presses jump and nothing appears to happen. They press it again. The character jumps, then performs another action when it lands. [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|Feedback and state communication]] covers the difference between a pending request and a confirmed result.

Was the first input ignored? Was it buffered? Did the character jump because of the second input? The player needs to understand enough of the response to make their next decision.

Clear action feedback is the information the game provides about a player's action request, its execution and its consequences. It connects what the player wanted to do with what actually happened. The [[Game Design/Core Mechanics and Systems Design/Designing Player Actions and Interactions\|action design chapter]] breaks this sequence into input, intent, permission, execution and consequences.

This isn't just a matter of making every action feel immediate. Some actions have a wind-up, a commitment window, a travel time or a delayed result. A charged attack should take time if charging is part of the mechanic. The player still needs to understand that the request was accepted and what stage of the action they're in.

## Trace the action from input to outcome

This chapter follows a single action from request to consequence. For the shared language used across different features, see [[Game Design/Frameworks & Models/DORK Model/Crafting Clarity - The Art of Clear Feedback Mechanisms\|feedback mechanisms]]. For input conflicts, see [[Game Design/Frameworks & Models/DORK Model/Creating Intuitive Controls - A Deliberate Approach\|intuitive controls]].

| Stage | Question | Example for a charged attack |
| --- | --- | --- |
| Request | Did the game receive a relevant input? | Player holds the attack button. |
| Validation | Can the action begin now? | Character has enough resources and isn't in a restricted state. |
| Acknowledgment | What tells the player the accepted request is underway? | Character begins a readable charging pose. |
| Execution | When and how does the action occur? | Player releases the input and the character performs the attack. |
| Outcome | What changed as a result? | Attack hits, misses, is blocked or is interrupted. |
| Recovery | What can the player do next? | Character finishes the recovery state and other actions become available. |

This is a design trace, not a mandatory engine architecture. Some stages are simultaneous or unnecessary for a simple action. Others may be separated across animation, physics, simulation or network systems. [[Game Design/Combat Design/Combat Game Feel\|Combat game feel]] develops the relationship between accepted contact, reaction and perceived impact.

Keep the actual state separate from its presentation. An animation can suggest that an attack connected even when the hit was blocked. A sound may confirm a button press without confirming that an action was possible.

See [[Game Design/Frameworks & Models/DORK Model/Crafting Clarity - The Art of Clear Feedback Mechanisms\|Crafting Clarity - The Art of Clear Feedback Mechanisms]] for shared feedback conventions and [[Game Design/Frameworks & Models/DORK Model/Creating Intuitive Controls - A Deliberate Approach\|Creating Intuitive Controls - A Deliberate Approach]] for input mapping.

## Responsiveness and intended timing

Responsiveness concerns how promptly and reliably the game acknowledges and executes actions relative to the intended interaction. Latency is the elapsed time between relevant events. Define the endpoints when measuring it, for instance physical input to visible response, or action start to damage application.

An attack can have a deliberate wind-up without feeling unresponsive if the game promptly begins the appropriate state and communicates its timing. Conversely, an animation that starts immediately can still feel wrong if gameplay effects occur at unexpected points.

| Delay or timing issue | What to investigate |
| --- | --- |
| Input-to-visible-response delay | Input processing, frame scheduling, hardware, presentation and relevant network conditions. |
| Intended wind-up | Whether the animation, audio and rules communicate the commitment. |
| Buffered input | Which requests are stored, when they expire and when they execute. |
| Hit timing | Whether animation and the authoritative gameplay outcome agree closely enough for the intended experience. |
| Recovery | Whether available follow-up actions and cancel windows match the intended rules. |

There isn't one correct response time for every action. A turn-based order, a racing input and a precise platforming jump have different requirements. Measure the interaction on relevant hardware and under conditions that matter to the game, then tune against the intended experience.

For a jumping mechanic, test the moment of input, takeoff, airborne control and landing. A landing effect should help communicate contact, not mask an inconsistent jump height or a collision failure.

## Communicating outcomes

Imagine a real-time strategy game. The player selects several units and issues a move order. The order marker appears, but one unit is blocked by geometry.

The marker can acknowledge receipt of the command. It shouldn't imply that every unit actually reached the destination. The game could communicate the blocked unit separately, or make the pathing behavior understandable through movement and state feedback.

| Outcome | What the feedback should distinguish |
| --- | --- |
| Accepted | The command has been accepted, but might still be in progress. |
| Queued | The command will execute later when appropriate. |
| Rejected | The command can't be performed under current conditions. |
| Partial success | Some effects occurred, while others did not. |
| Interrupted | The action started but was prevented from completing. |
| Completed | The intended action or task has finished under the game's rules. |

These states don't all need their own UI widget. Character motion, environmental changes, animation, audio and interface elements may express them naturally. Choose a response appropriate to the stakes and information needs.

A failed action can teach players something useful. If a spell fails because an enemy resists that damage type, communicate enough of the outcome for the player to adapt. If the game deliberately withholds specific information, maintain that uncertainty without falsely presenting success.

## Game feel and multiple sensory channels

Game feel describes the experienced qualities of interacting with a game, including the perceived responsiveness, weight, timing and presentation of movement or action. Feedback contributes to game feel, but isn't the whole of it.

In a racing game, steering, vehicle acceleration, tire behavior, engine audio, camera movement and vibration can all contribute to the experience of driving. The player needs to distinguish a loss of traction from an ordinary change in engine sound.

In a shooter, gunfire may have visible recoil, an audio report and optional vibration. The response for firing is different from the response for striking a target, and both are different from confirming damage.

The goal is meaningful coordination, not maximum intensity. Too many overlapping effects may hide an important warning or make different outcomes indistinguishable.

Follow the shared signal language and allow suitable options for reducing motion, changing feedback intensity or using alternate sensory channels. Microsoft's Xbox Accessibility Guideline 103 offers guidance on presenting important visual and audio cues through additional methods. Don't require haptics for essential information when a player doesn't have or use a vibrating controller.

See [[Game Design/Frameworks & Models/Emotioneering Model/Visual and Audio Representation in Emotional Design\|Visual and Audio Representation in Emotional Design]] and [[Game Design/Frameworks & Models/DORK Model/Creating and Maintaining Consistent Visual Language\|Creating and Maintaining Consistent Visual Language]].

## Consistency across actions

Consistent meaning doesn't require identical timing or presentation. Different weapons can feel different while retaining understandable distinctions between firing, hitting, blocking and dealing damage.

Decide which parts of the response belong to a shared convention and which are specific to the action.

| Shared convention | Action-specific variation |
| --- | --- |
| Accepted interaction starts a recognizable response. | Opening a door and picking up an item take different amounts of time. |
| Damage feedback indicates that health or another relevant resource changed. | Different materials, weapons and damage types can use different effects. |
| Rejected actions communicate relevant limitations. | Different states may need different feedback, or communicate through an existing indicator. |
| A completed task updates the world or relevant progress state. | A puzzle, rescue and crafting action can have distinct presentation. |

Document those patterns and review new actions against them. Good conventions allow players to carry knowledge from one feature to the next. See [[Game Design/Frameworks & Models/DORK Model/Consistent World Logic - Nurturing Player Engagement\|Consistent World Logic - Nurturing Player Engagement]].

## Edge cases and interrupted actions

An action can behave correctly when tested in isolation and break when it overlaps other systems.

Consider a new flight mechanic added to an action-adventure game. A ground attack can no longer assume that the character is on the ground when the animation ends. Feedback for takeoff, landing, airborne actions and interrupted transitions needs to reflect the actual state.

| Test condition | Expected behavior to define |
| --- | --- |
| Invalid action | No unintended execution or false success cue. |
| Repeated input | Behavior follows intended repeat, buffer or cancel rules. |
| Interrupt during wind-up | The action and its feedback transition to the correct interrupted state. |
| Competing actions | The chosen action follows the intended priority and is communicated appropriately. |
| Save or reload during a transition where supported | Restored state and feedback remain compatible. |
| Delayed network confirmation or correction | Provisional feedback and confirmed outcomes aren't confused. |
| Remapped input, muted audio or disabled vibration | Essential information remains available through appropriate channels. |

For multiplayer, engineering should help define where prediction, confirmation and correction happen. Design specifies the desired player-facing experience and rules. Avoid giving a definitive success signal for an outcome the game hasn't confirmed when that distinction matters. The appropriate treatment depends on the mechanic and networking model.

## Auditing action feedback during development

Use a representative playable scenario to review action requests, execution and outcomes. When a feature changes, examine dependent states and shared signals.

A parkour player reports that wall-running feels unreliable and the character misses ledges. Changing the animation may help presentation, but first investigate the actual detection, input timing, geometry, eligibility rules and whether the action is being rejected or failing.

In a puzzle adventure, repeated attempts to place an already accepted object may indicate that players didn't see confirmation. Observe the relevant task without immediately explaining what happened. Compare the player account with the recorded game state and action history.

| Investigation | Evidence | Next step |
| --- | --- | --- |
| Unresponsive jump | Input trace and observed takeoff timing. | Check request handling, movement state and presentation. |
| Repeated puzzle input | Observed interaction and actual completion state. | Check acknowledgment and result communication separately. |
| Missed wall-run | Geometry, movement conditions and action trace. | Verify the rule before changing cues. |
| New aerial actions | Transition and interruption cases in different encounters. | Update shared feedback conventions and regression coverage. |

Test with actual players early. QA verifies behavior against requirements, while user research helps determine whether people interpret the experience as intended. Neither replaces the other.

After release, use appropriate reporting channels to collect actionable examples. Acknowledge confirmed issues, communicate verified changes accurately and retest affected scenarios. See [[Game Design/Frameworks & Models/Emotioneering Model/Post-Launch Assessment\|Post-Launch Assessment]] and [[Game Design/Frameworks & Models/DORK Model/Building and Maintaining Player Trust\|Building and Maintaining Player Trust]].

## Trace a request that outlives the input

Consider a fictional lift interaction with a 0.6-second activation time. The player presses interact, the game accepts the request and the lift begins activating. At 0.4 seconds the player releases the button.

Compare two explicit variants. In the committed variant, release does not cancel activation. In the hold variant, release before completion cancels the activation. Both use the same button and activation duration.

| Observation time | Committed variant | Hold variant |
|---|---|---|
| 0.0s | Request accepted | Request accepted |
| 0.4s, after release | Activating | Cancelled |
| 0.6s | Activation completes | Remains inactive |

For this example, assume release is the only interruption and completion occurs at the stated threshold. Decide separately what happens if release and completion occur at the same instant. Do not leave that boundary to whichever event happens to execute first in a particular build.

An initial click can acknowledge the input in both variants. It must not be the only evidence that activation succeeded. A completion cue belongs to the confirmed result. The cancellation needs a distinct response if the player otherwise expects completion.

Ask engineering and QA for a trace of request, acceptance, release, cancellation and result events. Compare it against what the player saw and heard. Use [[Game Design/Core Mechanics and Systems Design/Game Feel and Responsiveness|game feel and responsiveness]] for timing and [[Game Design/Frameworks & Models/DORK Model/Crafting Clarity - The Art of Clear Feedback Mechanisms|clear feedback mechanisms]] for conventions shared across different features.

## Further reading

- Norman, Don. [*The Design of Everyday Things*](https://www.hachettebookgroup.com/titles/don-norman/the-design-of-everyday-things/9780465050659/). Revised and expanded edition, 2013.
- Swink, Steve. [*Game Feel: A Game Designer's Guide to Virtual Sensation*](https://www.routledge.com/Game-Feel/Swink/p/book/9780123743282). 2009.
- Microsoft. [*Xbox Accessibility Guideline 103: Additional Channels for Visual and Audio Cues*](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-103-additional-cues). Xbox Accessibility Guidelines.

Use [[Game Design/AI and NPC Behavior Design/Stealth Detection and Search\|stealth detection and search]] to consider how feedback communicates changing awareness.
