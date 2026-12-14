---
{"dg-publish":true,"permalink":"/game-design/technical-game-design/feature-contracts-and-gameplay-interfaces/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Describe what another system can rely on.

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

## Make retries safe when a result arrives late

A player requests a purchase. The operation succeeds, but the caller doesn't receive the result in time and retries. If the inventory treats every retry as a new purchase, the player might pay twice.

Assign an operation identity before the original request. Retrying the same intended purchase uses the same identity. Initiating another purchase uses a new one.

| Request | Expected result |
|---|---|
| Buy, ID 71 | Spend currency and grant item |
| Retry ID 71, same payload | Return original result, no new grant |
| ID 71, different payload | Reject identity conflict |
| Buy, ID 72 | Evaluate as a new purchase |

A repeated request that doesn't repeat its effect is often called idempotent. The contract needs a scope and lifetime for the remembered operation IDs. A local cache may not survive a service restart or save reload.

> [!WARNING] A timeout isn't a rejection
> The caller might not know whether the operation completed. Define how to recover the confirmed result instead of assuming nothing happened.

Work with engineering to guarantee that charging, granting and recording the outcome stay consistent. See [[Game Design/Technical Game Design/Game State Across Saves and Sessions\|durable results]] and [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering\|event delivery]].

For the study path, see [[Game Design/Technical Game Design/Technical Game Design\|Technical Game Design]].

For the pickup example, the inventory owns the accepted quantity. The world object consumes only what the inventory actually accepted.

```mermaid
%%{init: {"sequence":{"actorMargin":25,"width":100,"messageMargin":25}}}%%
sequenceDiagram
    participant P as Pickup
    participant I as Inventory
    P->>I: Item, quantity
    I->>I: Check capacity
    I-->>P: Quantity, reason
    P->>P: Remove accepted
```

Use [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering\|event ordering]] when other systems must react to the confirmed transaction.

## Agree on the committed result

Use the relay from [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise#Production variant: take Signal Crossing into a playable build\|the Signal Crossing production variant]] to separate a request from a gameplay result. A caller asking to restore the relay cannot assume a valid request has finished.

| Contract element | In the playable variant |
|---|---|
| Request | Attempt to start restoration |
| Accepted | Enter Restoring, no charge spent |
| Rejected | No state change, report the relevant reason |
| Cancelled | Return to Ready without spending charge |
| Committed | Spend two charge and mark the relay restored |
| Query | Read current charge, relay state and exit availability |

The interface should allow a consumer to read current state even if it missed an earlier event. A relay that was already restored when the HUD was created should still display Restored. The one-time completion sound is different from the persistent restored state and should not replay merely because the HUD was rebuilt.

Engineering chooses the interface and how it prevents a duplicate commit. The feature designer defines the behavior another system can rely on. A level author uses the approved contract instead of changing a private flag when an animation ends. See [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles#Keep a single source for the gameplay fact\|state ownership]] and [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA#Exercise: build a relay acceptance matrix\|the acceptance cases]].

## Define what a caller may assume after partial success

A crafting station requests four units of ore from an inventory. The station needs all four to start a recipe. An ordinary pickup, on the other hand, may accept as many units as fit. Sharing one inventory API doesn't mean these two features should share the same acceptance policy.

Suppose the player owns three ore and the station owns none.

| Contract | Inventory afterward | Station afterward | Recipe started? |
|---|---:|---:|---|
| All-or-nothing transfer of 4 | 3 | 0 | No |
| Partial transfer, up to 4 | 0 | 3 | No |

Both preserve the original three units. Only the second leaves material at the station, which creates additional questions about retrieval, cancellation and ownership if the station is destroyed. The difference is a design decision, not merely an implementation detail.

Document whether rejection guarantees no committed change, whether partial acceptance is supported and how the caller learns the amount actually moved. A result such as "failed" is insufficient if some ore was already transferred.

> [!WARNING] Don't compensate blindly
> If a recipe start fails after a partial transfer, returning the originally requested four units would create an extra unit. Reconcile against the confirmed transfer instead.

Test an empty inventory, exactly four units, three units and five units. For each, compare the total across both owners and the recipe state. If the recipe consumes ore upon starting, account for that consumption separately. Work with engineering on atomicity when multiple persistent owners must change together. See [[Game Design/Technical Game Design/Game State Across Saves and Sessions|persistent state]].

## Interactive exercise: Retry an interrupted transaction

One operation identity begins Ready with four currency. Request enters Pending, Commit spends two and grants one item, and Cancel before commit returns to Ready. Repeated requests and commits are ignored when incompatible with the phase.

```play-lab
transaction-debugger
```

Request twice, cancel, request again and commit twice. Exactly two currency is spent and one item is granted. The fixture models one identity in memory, not a durable idempotency implementation. Production retry safety requires persistent operation identity and reconciliation of committed outcomes.

## Exercise: inspect cancellation after the committed result

In the transaction debugger, request and commit the purchase, then attempt cancellation if available. Under the illustrated contract, a committed purchase cannot be undone by canceling a pending request. Check whether the action is disabled or rejected and inspect currency and inventory.

A production refund would be a separate operation with its own eligibility and committed outcome. Treating refund as a late cancel risks returning currency without removing the item, or removing an item the player has since consumed.

```mermaid
flowchart TD
    A["Purchase requested"] --> B["Pending"]
    B -->|Cancel| C["No transfer"]
    B -->|Commit| D["Currency spent; item granted"]
    D --> E["Separate refund request"]
    E --> F{"Refund eligible?"}
    F -->|Yes| G["Commit refund"]
    F -->|No| H["Preserve purchase"]
```

The fixture does not implement refunds. Use it to understand the commit boundary before designing the separate recovery operation. See [[Game Design/Game UX UI and Accessibility Design/Error Prevention and Recovery|error recovery]].

## Define what a result guarantees to a later caller

A repair action restores a bridge. The bridge is then destroyed again before a delayed response reaches the repair tool. A successful repair response may accurately describe the earlier operation without guaranteeing that the bridge is still traversable.

Specify the difference between the outcome of an operation and the current eligibility of an object.

| Observation | Safe interpretation |
|---|---|
| Repair 42 committed | That repair completed |
| Bridge currently traversable | Crossing is presently eligible under the access rules |
| Repair 42 response received twice | No second repair or resource expenditure is implied |

A crossing request must still be validated against the appropriate current state. A receipt can instead use the recorded repair outcome. If the bridge can be repaired more than once, distinguish the identity of the bridge from the identity of each operation.

Test repair, destruction and delayed receipt in that order. Repeat the receipt and inspect material expenditure. This fixture establishes the behavioral guarantee, not a transport protocol. See [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering|message ordering]].

For an engineering example of retry safety, Microsoft's [Retry pattern](https://learn.microsoft.com/azure/architecture/patterns/retry) discusses operations that may have succeeded even when their response was lost, and the importance of idempotency. It concerns remote services; the gameplay examples above specify their own acceptance and cancellation rules.
