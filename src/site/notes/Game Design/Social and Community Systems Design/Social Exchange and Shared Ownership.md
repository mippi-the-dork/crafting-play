---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/social-exchange-and-shared-ownership/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

A shared inventory is a social contract as well as an economy. If anyone can take every item, the group needs to understand that's possible. If the game promises a personal reward, don't put it in a container that another person can empty.

## Make ownership explicit

| Item type | Possible rule |
|---|---|
| Personal earned item | Only owner can spend or transfer |
| Group stock | Authorized members withdraw within limits |
| Loan | Return, expiration and ownership stated |
| Trade | Both sides confirm final offer |
| Shared project | Contributions assigned to project, not a single member |

A trade offer needs a stable revision. If someone changes the contents, both confirmations should become invalid. Engineering owns the authoritative transaction and duplicate-request protection. Design specifies the cases and the messages people see.

```mermaid
flowchart TD
    A["Offer version"] --> B["Both sides review"]
    B --> C{"Offer unchanged?"}
    C -->|No| A
    C -->|Yes| D["Both confirm"]
    D --> E["Validate and commit once"]
```

If the offer changes after confirmation but before commit, the operation must fail or use the exact approved version under a defined rule. Neither side should lose an item if the transfer cannot complete.

See [[Game Design/Advanced Systems and Economy Design/Resource Sources and Sinks\|Resource Sources and Sinks]], [[Game Design/Advanced Systems and Economy Design/Economy Exploits and Resilience\|Economy Exploits and Resilience]] and [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation\|Rollback Recovery and Compensation]]. Test simultaneous withdrawals, declined trades, changed offers, duplicate messages and a departure from a group holding shared resources.

See [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] for related chapters.

## Work through an offer revision

A offers a lens to B in exchange for two gears. Both can inspect the offer before confirming. B changes the offer to one gear. Even if A's confirmation arrived at the service after B made the change, it must not count as acceptance of the new offer.

| Step | Offer revision | Valid confirmations |
|---|---:|---|
| A offers lens, B offers 2 gears | 1 | None |
| A confirms revision 1 | 1 | A |
| B changes gears to 1 | 2 | None |
| Old A confirmation arrives | 2 | None |
| B confirms revision 2 | 2 | B |
| A confirms revision 2 | 2 | A and B |

At commit, check both participants still own the exact offered items and can transfer them. If B used the last gear in a recipe, the whole exchange fails without transferring the lens. If both still own the items, transfer them together exactly once.

This example treats confirmation as approval, not reservation. A different implementation could reserve items during negotiation, but it needs an expiry and cancellation contract.

Use [[Game Design/Design Tooling and Data-Driven Design/Versioned Data and Import Workflows\|Versioned Data and Import Workflows]] for revision conflicts and [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles\|Gameplay State Ownership and Lifecycles]] for the ownership transitions. Check the final inventory after each failed or repeated request, not only whether the trade UI closed.

### Separate a reserved item from a transferred item

Imagine A offers B two spare gears. A has five gears before creating the offer. The service reserves two while the offer remains pending. The reservation prevents A from spending those two elsewhere but does not yet transfer ownership to B.

| Event | A owns | A reserved | A available | B receives |
|---|---:|---:|---:|---:|
| Before offer | 5 | 0 | 5 | 0 |
| Offer pending | 5 | 2 | 3 | 0 |
| Offer cancelled | 5 | 0 | 5 | 0 |
| Alternative: offer accepted and committed | 3 | 0 | 3 | 2 |

The last row is an alternative to cancellation, starting from the pending state. Total gear ownership stays at five across both participants throughout this fixture. No new gears are created by the offer.

Decide whether the recipient can decline without the sender's approval and what happens when either participant's eligibility changes before commitment. An expired reservation should release only the items associated with that offer.

Show the difference between owned, reserved and available quantities. If the player sees five gears and cannot spend four, they need an understandable explanation. Likewise, the recipient should not see two gears as spendable before the transfer commits.

Test acceptance, cancellation, expiry and a repeated acknowledgment. The design contract specifies ownership and available quantities. Engineering determines how the service protects the atomic transfer and reservation lifetime. QA should inspect the resulting inventory records rather than trusting the presentation alone.

## Test the transaction, not just the offer screen

Use two saved accounts in a test environment. A owns one lens and no gears. B owns three gears and no lenses. For revision 2, A offers the lens for one gear. A successful commit leaves A with zero lenses and one gear, and B with one lens and two gears. Total ownership stays at one lens and three gears. There is no change to either inventory while the offer is being reviewed.

| Case | Required result |
|---|---|
| Both approve revision 2 | Exchange once |
| Both change revision 2 | Reject stale edit or create a new revision |
| A cancels before commit | Neither inventory changes |
| B spends the offered gear | Reject if no offered gear remains |
| A disconnects before commit | Cancel under the declared policy |
| Disconnect after commit | Recover the committed result |
| Commit request repeats | No second transfer |

For the simultaneous edit case, create both requests against revision 2. Whichever is accepted first produces revision 3. The other request still references revision 2 and must not silently overwrite revision 3. Show the current offer to both people and clear their approvals. Alternatively, allow changes to independent sides of the trade, but make the combined result a new revision that both must inspect.

For the disconnect case, define the point at which cancellation is no longer possible. When cancellation and commit arrive close together, whichever authoritative operation wins determines the result. If commit wins, the player who reconnects should find the items in the expected inventory and a completed trade record. If cancellation wins, the original items remain. A loading spinner is not evidence of either outcome.

> [!warning] Don't compensate for an unknown result
> A missing confirmation message doesn't prove the exchange failed. Look up the original transaction before repeating it or granting replacement items. Work with engineering and support on a recovery policy.

### Copy-ready exchange specification

```text
Offer identifier:
Current revision:
Items and owners before commit:
Who may edit each side:
Conditions for confirmation:
Reservations and expiry:
Cancellation boundary:
Commit preconditions:
Ownership after success:
Ownership after failure:
Reconnect and duplicate request result:
Player-facing messages:
```

Use [[Game Design/Social and Community Systems Design/Social Playtesting and Abuse Case Testing\|Social Playtesting and Abuse Case Testing]] to identify cases involving unwanted pressure, misleading offers or a repeatedly interrupted trade. Preventing an item duplication bug does not automatically make an exchange socially safe.
