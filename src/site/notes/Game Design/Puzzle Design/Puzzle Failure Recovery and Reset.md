---
{"dg-publish":true,"permalink":"/game-design/puzzle-design/puzzle-failure-recovery-and-reset/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on recovery, reversibility and the cost of a wrong attempt.

The player pushes a heavy block into a corner and can no longer move behind it. The exit is still locked. The game hasn't told them they've made the puzzle unsolvable, so they spend ten minutes searching for a different switch.

That's a recovery problem, not necessarily a difficult puzzle.

## Decide which states can be recovered

A dead end is a state from which the goal can't be reached with the current rules. A softlock is a situation where the game continues to run but intended progress is blocked. A puzzle might deliberately allow dead ends if it provides a clear recovery method.

| Recovery method | Useful when |
|---|---|
| Undo | Players need to explore reversible choices cheaply. |
| Reset puzzle | Restoring one room is sufficient to repair its state. |
| Checkpoint | The puzzle is part of a larger activity with consequences. |
| Reclaim or respawn object | The required object can be lost or trapped. |
| Alternate route | The rules support another way to progress. |

Don't make an object respawn where it might duplicate itself. Specify what is removed, what is restored and which progress remains.

A reset is a state transition, not a reward operation. This example separates whether recovery is needed from how it is performed.

```mermaid
%%{init: {"flowchart":{"nodeSpacing":12,"rankSpacing":24,"padding":7}}}%%
flowchart TD
    A["Player cannot<br/>progress"] --> B{"Reachable goal?"}
    B -->|Yes| C["Continue or<br/>offer hint"]
    B -->|No| D["Offer defined<br/>recovery"]
    D --> E["Restore valid state"]
    E --> F["Verify dependencies"]
```

## Write the boundaries of a reset

Imagine a room contains one battery. The player can take it outside the room and use it elsewhere. When they reset the first room, do they get a new battery? Does the remote machine lose power? What if another player has it?

A reset that restores only the objects inside a trigger volume may leave the larger system in an inconsistent state. Treat reset as a defined transition with known effects. The correct boundary depends on the puzzle's dependencies.

Test reset during movement, object attachment, delayed feedback, failure and success. Verify that undo doesn't accidentally repeat rewards or restore an item that another system has consumed. If completion is permanent, decide whether solving again is allowed and whether rewards can be granted again.

Keep recovery easy to discover. If a deliberate irreversible move is part of the challenge, communicate its commitment and provide an appropriate restart route. Players can learn from failure when the cost fits the intended decision.

See [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|Mechanic Specifications and System Validation]], [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|Quest States and Dependencies]] and [[Game Design/Multiplayer Design/Multiplayer Session Design\|Multiplayer Session Design]].

## Make recovery part of the state model

Suppose a puzzle permits a battery to fall into a pit. If the exit needs that battery and no other power source exists, dropping it creates a dead end unless recovery is available.

Specify what reset means before letting other systems use the battery. The simplest local reset can restore the battery to its initial position, remove the lost instance and clear any incomplete powered state. If another puzzle consumes the battery, that reset boundary is no longer sufficient.

Test recovery from the initial configuration, a partially completed puzzle, a missing battery and a completed puzzle. Decide what should happen to permanent completion and earned rewards rather than automatically resetting those too.

A generated variant should not rely on hidden recovery to compensate for an invalid layout. Validate the normal solution path separately from reset behavior. See [[Game Design/Procedural Content Design/Generation Validation and Repair\|Generation Validation and Repair]] and [[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|Environmental State and Persistence]].

## Preserve what makes a failed attempt informative

Undo and reset can be generous without revealing the solution. If a player makes an illegal move, keep the preceding valid state where the design permits it. Show which part of the move was rejected. This is different from automatically repairing a bad move and quietly producing a successful result.

The [[Game Design/Core Mechanics and Systems Design/Productive Failure and Experimentation\|Relay Workshop rejection example]] compares a generic error cue with feedback showing the cause, then separately changes the recovery cost. Choose which question is important to the puzzle before changing both at once.

## Test reset across connected systems

Use the pressure platform from [[Game Design/Puzzle Design/Systemic and Physics-Based Puzzles\|Systemic and Physics-Based Puzzles]]. A crate and weights provide the supported load. The gate latches after success. The puzzle grants no inventory reward, but registers completion with the mission.

Suppose a weight rolls down a slope outside the reset volume. Restoring a new weight at its original position without removing the original duplicates it. A later system might then count both.

| State to restore | Reset behavior before success |
|---|---|
| Puzzle objects | Remove or restore owned instances |
| Positions and velocity | Restore stable initial state |
| Supported load | Recompute from restored objects |
| Hold timer | Clear elapsed time |
| Gate | Return to closed state |
| Mission completion | Unchanged if not completed |

After success, the game may allow physical reset for replay without revoking permanent completion. That is a different operation from an initial reset. Specify its effects separately.

Test a reset while the crate is falling, while the timer is at 0.4 seconds and just after the latch opens. For the last case, establish whether the completion record was already committed. When reset and completion arrive in the same update, the agreed ordering determines whether the puzzle completed.

Use unique puzzle-owned object identifiers rather than counting every matching object in the scene. The precise technical implementation is an engineering decision, but the design contract needs to describe what a player expects to remain, disappear or reset.

> [!warning] Recover the problem without manufacturing resources
> Reset must not create another copy of an object that still exists elsewhere or allow a committed reward to be claimed again. Check ownership and persistent state at the reset boundary.

See [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles\|Gameplay State Ownership and Lifecycles]] for the distinction between transient objects and persistent records.

## Specify which state wins when reset and completion overlap

Use the pressure platform's 0.5-second hold as a paper fixture. Suppose the design chooses this ordering before completion: process reset first, then evaluate the new supported load. The initial configuration has no objects on the plate.

| Request | Expected result |
|---|---|
| Reset at 0.4 s | Timer cleared, gate closed |
| Reset on update that would first reach 0.5 s | Timer cleared, no completion |
| Reset after committed completion | Apply the separate replay policy, do not grant completion again |

This ordering is an example contract, not a requirement for every engine. Once completion has been committed, the result can't be quietly cancelled by resetting presentation. If the team chooses completion before reset instead, the middle case needs a different expected result.

Coordinate with engineering and QA on atomic state changes and persistence, and with UX on the visible feedback. See [[Game Design/Puzzle Design/Systemic and Physics-Based Puzzles#Accept different methods when the required result holds|the platform rules]] and [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation|mechanic validation]].

## Compare a local undo with a complete restart

A puzzle contains two independent preparations followed by a final commitment. The player completes both preparations correctly but makes an incorrect final placement.

A complete restart removes all preparation. A local undo restores the state immediately before that placement. The appropriate policy depends on whether retaining earlier decisions would undermine the intended challenge.

| Fact | Local undo | Complete restart |
|---|---|---|
| Earlier valid placements | Retained | Restored to starting state |
| Last placement | Reverted | Reverted |
| Resources spent by last placement | Restored under the undo contract | Restored to starting values |
| Player knowledge | Retained | Retained |

The table assumes an undo that reverses the complete last operation, not just its visible object movement. If that operation changed a timer, triggered another device or collected a persistent reward, those effects need explicit handling.

Suppose the two preparations take 30 seconds each and the final experiment takes five seconds. Three unsuccessful final experiments require 15 seconds of execution if each can be undone immediately. Repeating both preparations before each of the three experiments requires 195 seconds. Both totals exclude undo animation and any final successful attempt.

The difference is useful when the earlier work no longer contributes to reasoning. It may be less appropriate when the challenge is committing to an entire plan without revision.

See [[Game Design/Core Mechanics and Systems Design/Productive Failure and Experimentation|productive failure]] and [[Game Design/Technical Game Design/Game State Across Saves and Sessions|persistent state]].

## Specify what happens to delayed consequences after a reset

A puzzle has a control that schedules a gate-opening event two seconds later. Reset restores the gate to closed. The player activates the control at time zero, resets at time one, and activates the control again at time 1.5.

| Time | Event | Expected gate state |
|---:|---|---|
| 0 | First activation schedules opening at 2 | Closed |
| 1 | Reset invalidates first attempt | Closed |
| 1.5 | Second activation schedules opening at 3.5 | Closed |
| 2 | Old event becomes due | Closed |
| 3.5 | Current event becomes due | Open |

Canceling scheduled events is one possible implementation. Another is associating each event with the attempt that created it and rejecting events belonging to an obsolete attempt. In either case, the first event must not open the gate during the second attempt.

Test reset before the event, at the exact event boundary and after the event has been processed. Specify the ordering when reset and completion occur together. If completion is durable, an already committed reward must not be granted again merely because the physical puzzle is replayed.

The expected player-facing behavior is the design contract. Engineering determines how to implement cancellation or attempt ownership, especially when save restoration or multiplayer is involved. See [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles|state ownership]] and [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries|timing boundaries]].
