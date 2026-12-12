---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/companion-and-ally-behavior/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on supporting player intentions through allied NPCs.

A companion can be powerful and still feel unhelpful if they keep stepping into the player's sightline, starting fights or reaching a puzzle before the player has worked it out.

Start with how the ally supports the experience.

## Establish responsibilities

| Activity | Useful contract |
|---|---|
| Follow | Maintain a useful distance, choose valid routes and recover from separation. |
| Combat | Support the intended player role, obey target and engagement constraints. |
| Interaction | Reserve shared objects and avoid blocking player actions. |
| Commands | Acknowledge, attempt or explain inability to obey. |
| Story | Preserve needed presence and appropriate dialogue timing. |

A companion needn't follow the player's exact path. The player may climb a ledge while the companion uses a door. Define when the ally can catch up, use another route or relocate out of view. Relocation must respect the fiction, critical state and applicable visibility rules.

### Establish the boundary of delegated agency

Consider a puzzle room where the player can ask a companion to operate one of two switches. The player must first decide which switch is useful. The companion can acknowledge the selected switch, travel to it and report completion. It should not select the correct switch independently if discovering that relationship is the player's intended activity.

Provide a distinct request for a hint if the game supports assistance. A hint might remind the player about the circuit's visible state without performing the solution. A direct order and an optional hint serve different purposes.

| Player request | Companion responsibility |
|---|---|
| Follow | Preserve proximity without obstructing the task |
| Operate selected switch | Attempt the specified interaction |
| Wait | Maintain the agreed position while legal |
| Request hint | Reveal only the information permitted by the assistance policy |

Now make the requested switch unreachable. The companion should communicate that it cannot complete the instruction. Automatically selecting the other switch may change the puzzle state without permission and conceal the reason the original command failed.

Decide whether the player can cancel a command after acknowledgment and before commitment. If the switch has already changed the world, cancellation should not reverse that effect unless the interaction explicitly supports reversal.

Test players who want guidance and players who want to solve the room unaided. An ally's success should be measured by how well it supports the intended player activity, not by how often it completes tasks without assistance.

## Avoid solving play for the player

If a companion is meant to help with puzzles, decide whether they give an optional hint, execute an assigned action or solve part of the problem. Automatic solutions can remove agency when the player wants to discover them.

Test waiting, rapid travel, restricted spaces, enemy encounters and player interruption. Make commands and refusals readable. See [[Game Design/AI and NPC Behavior Design/AI Navigation and Movement\|navigation]], [[Game Design/Puzzle Design/Puzzle Hint Systems\|hint systems]] and [[Game Design/Narrative and Quest Design/Player Identity and Role\|player role]].

John Abercrombie's [*Bringing BioShock Infinite's Elizabeth to Life: An AI Development Postmortem*](https://www.gdcvault.com/play/1020831/Bringing-BioShock-Infinite-s-Elizabeth) (GDC, 2014) is further reading on the production challenges of companions.

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].

## Design around where the player wants to be

A companion following exactly two meters behind can still be frustrating. The player turns around to aim, and the companion occupies the weapon's sightline. The player backs away from a threat, and the companion blocks the route.

Follow behavior is a spatial problem as well as a distance problem. Consider current movement direction, camera framing, available paths and the ally's intended role. A combat companion may need a different preferred position from a civilian following the player.

| Situation | Ally response to test |
|---|---|
| Player aiming | Avoid useful firing and viewing lanes where possible |
| Player enters narrow passage | Follow through rather than stand beside them |
| Player stops | Choose a useful idle space without crowding |
| Player crosses unique traversal | Use a supported route or recovery policy |
| Player requests stealth | Avoid starting an unauthorized fight |

## Commands need more than an acknowledgment

A command to hold position might be accepted but later become impossible because the floor collapses. Distinguish acceptance, execution, completion and failure. If the ally must move for self-preservation, communicate that it can no longer follow the order.

Give story or hint behaviors an explicit priority relative to player control. A companion shouldn't answer a puzzle before the player has an opportunity to reason through it. An optional hint request or a declared inactivity condition can give the designer control over when guidance becomes available.

Watch whether players spend their time playing or managing the companion. Use [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|3Cs Specifications and Production]] and [[Game Design/Game UX UI and Accessibility Design/Onboarding and First-Time Player Experience\|Onboarding and First-Time Player Experience]] to assess the impact on control and learning.

## Test a command through interruption and recovery

The player tells a companion to hold down a pressure plate while they investigate the next room. The command should be acknowledged, attempted, maintained until canceled or interrupted, and reported as unable to continue when necessary.

```mermaid
%%{init: {"flowchart":{"nodeSpacing":12,"rankSpacing":24,"padding":7}}}%%
flowchart TD
    A[Command received] --> B{Can attempt?}
    B -->|No| C[Refuse with reason]
    B -->|Yes| D[Move to plate]
    D --> E{Reached?}
    E -->|Yes| F[Hold position]
    E -->|No| G[Report failure]
    F -->|Hazard or cancel| H[Release and report]
```

Acknowledging the command isn't the same as occupying the plate. If a locked door blocks the route, the companion should report that it couldn't reach the plate. If the plate becomes dangerous and self-preservation overrides the order, the player needs information that the plate is no longer held. The gate's behavior should follow actual plate occupancy rather than the command's requested state.

| Fixture | Expected result |
|---|---|
| Plate reachable | Move and maintain pressure |
| Route blocked | Report inability |
| Hazard begins | Release under agreed policy |
| Player cancels | Stop and release |
| Save during hold | Restore or explain changed state |

A different character might deliberately refuse to enter danger, even if the path is valid. Establish that behavior before the player is required to rely on the companion.

Test whether the player can recover from each failure without issuing the same command repeatedly. A command UI can look polished while the gameplay still leaves the player without information or recourse.


## Preserve the player's latest instruction through delayed results

In a fictional puzzle, a companion can operate either of two switches. A command is acknowledged immediately if accepted, but movement and the interaction take time. The player can replace an uncommitted command. Each successful switch operation changes its switch state once.

| Event | Current command | Expected world effect |
|---|---|---|
| Player requests switch A | Command 1 | None yet |
| Player requests switch B before A commits | Command 2 | Cancel command 1 |
| Delayed arrival for command 1 | Command 2 | No change to A |
| Command 2 completes | None | B changes once |
| Duplicate completion for command 2 | None | No additional change |

A separate test begins with command 1 completing before command 2 is accepted. In that case both switches change, once each, because replacing a future instruction does not undo an already committed effect.

The command interface should reflect whether a request is accepted, underway, canceled or completed. Do not show switch A as activated solely because the companion acknowledged the first instruction. If the companion cannot reach B, report that failure rather than silently returning to A.

Decide which commands may be replaced and whether any committed activity must finish first. The design owns the player's delegation rules; engineering owns reliable command identity and event handling. See [[Game Design/AI and NPC Behavior Design/Finite State Machines for Game AI|state instance lifetimes]] and [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication|feedback and state communication]].
