---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/accessibility-design-and-accommodations/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on accessible game design. Specific needs, standards and platform requirements need review with relevant specialists and players.

A game asks the player to decide which enemy to engage first. The only distinction between attackable and protected enemies is a small color shift. Players who can't perceive that shift cannot make the intended decision using the information provided.

Accessibility is about removing avoidable barriers to participating in the game. It isn't an assumption that every player wants an easier experience.

## Examine the demands

| Demand | Possible accommodation |
|---|---|
| Read text and symbols | Scalable text, readable contrast, labels and narration where supported. |
| Distinguish cues | Meaningful alternatives across visual, audio or haptic channels. |
| Execute input | Remapping, digital alternatives, adjustable timing or hold/toggle options. |
| Follow dialogue | Subtitles, speaker identification and useful captioning of relevant sounds. |
| Navigate interfaces | Predictable focus, accessible labels and alternative input paths. |
| Manage presentation | Options for motion, camera behavior and potentially harmful visual effects. |
| Interact under time pressure | Adjustable or removable time limits where compatible with the activity. |

An accommodation is a way to support an access need, such as remapping a repeated input or changing how information is presented. It should address the relevant barrier. Adding an audio cue doesn't help a player who can't hear it, and a screen reader must receive meaningful labels and state, not just pronounce generic control names.

## Plan access from the beginning

Identify core activities and their required sensory, physical and cognitive demands. Work with specialists to separate what is intrinsic to the intended experience from what can be adapted. A puzzle about recognizing patterns might work with several ways to inspect them. A rhythm game may need a different approach to preserving timing and music relationships.

Offer options early enough to be useful. Let players configure supported settings before the tutorial and test combinations, not only individual toggles. A larger text size might change layout and focus behavior. A remap might change every contextual prompt.

Test with disabled players who have relevant access needs and compensate them appropriately. Don't ask people to disclose medical information to justify feedback. Use applicable platform guidance, but don't treat a completed checklist as proof that everyone can use the game.

For specific work, see [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing\|Accessibility Testing]], [[Game Design/Puzzle Design/Puzzle Accessibility\|Puzzle Accessibility]], [[Game Design/Multiplayer Design/Player Communication\|Player Communication]], [[Game Design/Game UX UI and Accessibility Design/Input Design and Control Schemes\|Input Design and Control Schemes]] and [[Game Design/Game UX UI and Accessibility Design/Game Usability Testing\|Game Usability Testing]].

Communication tools and protective controls need to remain accessible in a social activity. See [[Game Design/Social and Community Systems Design/Social Safety Defaults and Privacy\|Social Safety Defaults and Privacy]] and [[Game Design/Social and Community Systems Design/Community Onboarding and Belonging\|Community Onboarding and Belonging]].

## Start with the required task and its barriers

Imagine a lock puzzle where the player has to identify one of three pressure levels and turn a valve when the pressure is safe. The original design uses a green light, a yellow light and a red light. The interesting decision is when to operate the valve, not whether the player can distinguish those colors.

| Required information or action | Barrier to investigate | Alternative to prototype |
|---|---|---|
| Identify pressure | Color-only signal | State labels, shapes, supported spoken or audio cues |
| Find the valve | Small or ambiguous target | Readable object cue and navigation aid |
| Operate the valve | Sustained hold required | Toggle or timed single-press action |
| Read the result | Brief display disappears | Persistent state or reviewable feedback |

The alternatives should communicate the same information that is otherwise available to the player. Don't assume that adding a sound covers all visual barriers, or changing color covers all hearing barriers.

### Preserve the decision while changing the demand

A fictional machine has two operating modes. The player must choose the mode appropriate to the current load, then commit to an uninterrupted two-second operation. The original control requires holding a button throughout those two seconds. An alternative uses one press to start and a second press to cancel.

Both versions can preserve the decision about which mode to use and when to commit. They differ in the physical demand placed on the player.

| Requirement | Hold control | Start and cancel control |
|---|---|---|
| Select operating mode | Required | Required |
| Maintain action for two seconds | Required | Required |
| Sustain physical button pressure | Required | Not required |
| Cancel before commitment | Release | Press cancel |

In both cases, the action should remain subject to the same gameplay interruption rules. If a machine becomes unavailable during the operation, the alternative input should not silently bypass that condition.

Identify what the game is intended to test before changing the interaction. If maintaining physical input is itself the intended skill, the design may need a different accommodation. If it merely represents commitment, the alternative can preserve the underlying challenge without the same physical demand.

Test the complete task with the accommodation enabled, including initiation, interruption, rejection and repeated use. Include a player switching the setting during a pending action. Decide whether that change cancels the action or takes effect at a safe boundary. A paper comparison establishes intended equivalence, not actual accessibility or compatibility with a particular assistive device.

## Test combinations of accommodations

A player enables enlarged text and uses digital-only navigation. A menu may work with enlarged text when using a mouse, and work with digital navigation at its original size. The combination might clip the focused control outside the visible scroll region.

Include representative combinations in the test plan. Review required tasks from startup through gameplay, settings, failure recovery and save management. Include players with relevant access needs and work with specialists to understand findings.

Microsoft's [*Gaming and Disability Player Experience Guide*](https://docs.xbox.com/build/game-principles/accessibility/gadpeg) organizes barriers and related guidance by access needs. Its [*Xbox Accessibility Guidelines*](https://docs.xbox.com/build/game-principles/accessibility/xbox-accessibility-guidelines) cover specific game features. These resources support design and verification, but don't prove a game's accessibility or replace applicable platform checks.

See [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing\|Accessibility Testing]] and [[Game Design/Game UX UI and Accessibility Design/Input Design and Control Schemes\|Input Design and Control Schemes]].

## Keep the gameplay meaning available without sound

In [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise#Production variant: take Signal Crossing into a playable build\|the Signal Crossing production variant]], imagine a relay confirmation sound that is clear when played alone. During play, ambient machinery can compete with it. A player who cannot hear the audio still needs to know whether restoration finished and whether the gate is available.

Begin with required information rather than a list of accessibility features.

| Required information | Example alternatives to compare |
|---|---|
| Attempt accepted | Readable progress indicator and distinct device motion |
| Insufficient charge | Text or symbol with a clear recovery action |
| Completion | Persistent restored appearance and objective state |
| Cancellation | Progress ends without implying success |

Check the cues in the supported settings and representative layouts. Avoid depending exclusively on color or on an animation that the camera can hide. Coordinate with audio and art on cue priority and with UX on readable labels and alternate inputs. Accessibility specialists help evaluate barriers and alternatives. Design owns the decision to preserve the gameplay meaning, not unilateral approval of all accessibility requirements.

If the hold is not intended to be a skill challenge, compare a supported toggle mode with the same commitment duration and explicit cancellation. Agree on the rule first, then test both input modes. See [[Game Design/Game Design Production and Collaboration/Managing Design Changes#Work through a shared rule change\|the interaction change]] and [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing#Test the same interaction with different access needs\|the test example]].

For language-dependent access and interaction requirements, see [[Game Design/Game UX UI and Accessibility Design/Localization-Aware Game Design|Localization-Aware Game Design]].

For the relationship between difficulty options and adjustable demands, see [[Game Design/Core Mechanics and Systems Design/Difficulty Settings and Adaptive Challenge|Difficulty Settings and Adaptive Challenge]].

## Further reading

- Microsoft, [*Xbox Accessibility Guidelines*](https://docs.xbox.com/build/game-principles/accessibility/xbox-accessibility-guidelines) and [*Gaming and Disability Player Experience Guide*](https://docs.xbox.com/build/game-principles/accessibility/gadpeg).

[[Game Design/Camera Movement and Traversal Design/Motion Comfort and Accessibility\|Motion comfort and accessibility]] addresses adjustable camera behavior and movement input barriers. Test alternatives with the actual game and the people who need them.

## Check whether an accommodation changes the demand or the gameplay rule

A fictional relay requires two seconds of continuous repair commitment. The player must remain within range of the relay, and damage interrupts the attempt. The standard input is a sustained button hold. An alternative uses one press to begin and another press to cancel.

Both modes are intended to preserve the duration, target, interruption rules and resource cost. The alternative changes the physical demand of expressing the action, not the requirement to remain exposed while repairing.

| Event during repair | Hold mode | Press-to-start mode |
|---|---|---|
| Valid start | Begin commitment | Begin commitment |
| Move outside range | Cancel | Cancel |
| Take interrupting damage | Cancel | Cancel |
| Deliberate cancellation | Release | Press cancel |
| Two valid seconds elapse | Complete once | Complete once |

Suppose the player takes damage after 1.5 seconds. Neither mode completes. A second uninterrupted attempt needs another two seconds under this fixture. The combined commitment time is 3.5 seconds, excluding any time between attempts. Do not make the alternate input resume from 1.5 seconds unless saved progress is an intentional rule.

Test each mode with remapped actions, a device disconnect, menu interruption and an alternate progress cue. The player needs to know that repair remains active even when they are not physically holding a button. Make the cancellation action discoverable without requiring the player to remember which mode they selected.

This comparison is a design acceptance fixture, not a determination that either mode meets every access need. Work with accessibility specialists and people who use the supported accommodations. Other players may need adjustable timing, different presentation or a different gameplay contract entirely.

See [[Game Design/Game UX UI and Accessibility Design/Input Design and Control Schemes|Input Design and Control Schemes]] for action lifecycles and [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication|Feedback and State Communication]] for active, interrupted and completed states.
