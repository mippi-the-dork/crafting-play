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
