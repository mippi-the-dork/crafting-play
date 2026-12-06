---
{"dg-publish":true,"permalink":"/game-design/puzzle-design/puzzle-failure-recovery-and-reset/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on recovery, reversibility and the cost of a wrong attempt.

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
flowchart TD
    A["Player cannot progress"] --> B{"Reachable goal?"}
    B -->|Yes| C["Continue or offer hint"]
    B -->|No| D["Offer defined recovery"]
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
