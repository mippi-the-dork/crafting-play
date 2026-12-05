---
{"dg-publish":true,"permalink":"/game-design/technical-game-design/feature-contracts-and-gameplay-interfaces/","dg-note-properties":{}}
---

> **Status: Under Review.** Describe what another system can rely on.

A pickup asks the inventory to accept an item. If the inventory is full, the pickup should remain in the world. If the request succeeds, it should be removed once. That sounds obvious until three different pickup implementations each decide what success means.

A contract specifies how features communicate. A programming interface is one way to express it. The contract also includes the timing, ownership, conditions and expected outcomes that aren't apparent from the function name.

## Write the contract before wiring up the content

| Part | Pickup example |
|---|---|
| Request | Attempt to add item ID and quantity for this player. |
| Preconditions | Quantity is positive, item exists, pickup is available. |
| Owner | Inventory decides how much can fit. |
| Result | Accepted quantity plus failure reason if not fully accepted. |
| Consequence | Remove only the accepted quantity from the pickup. |
| Failure | Invalid data reports an authoring error. Full inventory produces player feedback. |
| Duplicate | One pickup transaction cannot grant the same quantity twice. |

Decide whether partial pickup is allowed before implementation. A request with quantity 5 and room for 3 could accept 3 or reject all 5. Neither choice is inherently correct. The difference affects the world object, sound, HUD and potentially multiplayer consistency.

Separate what the player attempted from what the authoritative system actually did. A successful animation isn't proof that the inventory changed. The completion event should represent a confirmed result, not a guess based on the animation.

Use [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|mechanic specifications]] for rule definitions, [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering\|event ordering]] for communication timing and [[Game Design/Multiplayer Design/Network-Aware Game Design\|network-aware design]] when more than one machine can observe the interaction.

## Example: separate the operation from its notification

A powered gate has a request to open, a state change to Opening and a later confirmed Open state. The interaction, animation, map update and navigation system can all observe this contract without independently changing the gate's state.

```mermaid
flowchart TD
    A["Open request"] --> B{"Eligible?"}
    B -->|No| R["Rejection"]
    B -->|Yes| C["Opening"]
    C --> D{"Passage clear?"}
    D -->|No| F["Blocked"]
    D -->|Yes| E["Open confirmed"]
```

Define the state owner, request identifier, result states and what listeners may do. Loading a saved Open gate should establish the current state without re-triggering the original one-time reward. Don't treat a notification as permission to resolve the operation again. See [[Game Design/Core Mechanics and Systems Design/Designing Player Actions and Interactions\|Designing Player Actions and Interactions]], [[Game Design/Core Mechanics and Systems Design/Mechanics Rules and Game State\|Mechanics Rules and Game State]] and [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA\|Acceptance Criteria and Working with QA]].

## Return enough information for the caller to act correctly

A gate receives an interaction request while it is already opening. A Boolean result alone might leave the caller unable to distinguish a rejected interaction from one that is still in progress.

| Result | Caller behavior |
|---|---|
| Accepted | Track the operation, don't announce completion yet. |
| Busy | Leave existing operation running. |
| Missing prerequisite | Show the relevant requirement. |
| Open confirmed | Update access and success feedback. |
| Cancelled or blocked | Apply the agreed recovery behavior. |

These are possible contract outcomes, not a universal interface. Include an operation identifier where a delayed response needs to be associated with the request that caused it.

If an earlier operation is cancelled and a new one starts, a delayed callback from the earlier operation must not complete the new one. Check the identifier and lifecycle before applying the result.

Test a repeated request, an interruption and a result arriving after the owner has changed state. See [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering\|Events Messages and Gameplay Ordering]] and [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles\|Gameplay State Ownership and Lifecycles]].

For the study path, see [[Game Design/Technical Game Design/Technical Game Design\|Technical Game Design]].

For the pickup example, the inventory owns the accepted quantity. The world object consumes only what the inventory actually accepted.

```mermaid
sequenceDiagram
    participant P as Pickup
    participant I as Inventory
    P->>I: Request item and quantity
    I->>I: Validate and resolve capacity
    I-->>P: Accepted quantity and reason
    P->>P: Remove accepted quantity only
```

Use [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering\|event ordering]] when other systems must react to the confirmed transaction.

