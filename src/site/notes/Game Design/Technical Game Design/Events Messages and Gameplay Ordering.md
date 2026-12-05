---
{"dg-publish":true,"permalink":"/game-design/technical-game-design/events-messages-and-gameplay-ordering/","dg-note-properties":{}}
---

> **Status: Under Review.** Define when communication happens and in what order.

A damage event says a hit was resolved. A damage request asks the system to resolve a hit. Mixing the two makes it easy to show damage numbers for a hit that was blocked, or to award rewards twice when two listeners react to the same message.

Events communicate something that happened. Commands request something to happen. Queries ask for information. Some engines use different names, but the distinction is useful even when they're implemented through the same messaging system.

## Example: a lethal hit

| Order | Operation |
|---:|---|
| 1 | Accept and validate the attack request. |
| 2 | Resolve target, mitigation and final damage. |
| 3 | Commit health change and death state. |
| 4 | Announce the confirmed damage and death results. |
| 5 | Update feedback and other consequences under their own rules. |

If two hits arrive together, define an ordering rule or collect and resolve them as a batch. Don't rely on incidental object iteration order. A listener that triggers a new hit during step 4 also needs a rule. Does the new request run immediately, get queued or wait until the next simulation step?

Avoid a giant chain of events whose only documentation is a collection of arrows in an editor. Log the request ID, owner, result and reason. Keep event subscriptions scoped to the listener's lifetime so destroyed objects aren't still receiving callbacks.

Use [[Game Design/Combat Design/Damage Health and Survivability\|damage rules]] for the actual combat model, [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles\|state ownership]] for committed changes and [[Game Design/Technical Game Design/Debugging Gameplay Behavior\|debugging]] when the observed order differs from the expected order.

## Decide what happens when requests compete

Two attacks target an enemy with 10 health in the same simulation step. One deals 8 damage and one deals 6. Assume no other effects and require health to stop at zero. A sequential rule resolving the 8-damage attack first applies 8, then 2, and the second request records the lethal result. Resolving the 6-damage attack first applies 6, then 4, and the other request records the lethal result.

The final health is zero in both cases, but attribution differs. This matters if kill credit, rewards or special effects depend on the result. A different design could resolve both as a batch and explicitly share attribution.

Define the relevant order. Where a listener can issue another command, decide when that command becomes eligible. Queuing it for a later resolution phase can avoid accidentally reentering the same partially completed operation.

See [[Game Design/Combat Design/Damage Health and Survivability\|Damage Health and Survivability]], [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries\|Gameplay Timing and Simulation Boundaries]] and [[Game Design/Multiplayer Design/Network-Aware Game Design\|Network-Aware Game Design]].

For the study path, see [[Game Design/Technical Game Design/Technical Game Design\|Technical Game Design]].

The attack request and the confirmed result are separate messages. The health owner commits the change before presentation reacts.

```mermaid
sequenceDiagram
    participant A as Attacker
    participant R as Resolver
    participant H as Health owner
    participant F as Feedback
    A->>R: Attack request
    R->>R: Validate and calculate result
    R->>H: Commit damage and death state
    H-->>R: Confirmed result
    R-->>F: Announce committed result
```

