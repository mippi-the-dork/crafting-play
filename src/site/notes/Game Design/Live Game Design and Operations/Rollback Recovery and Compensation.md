---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/rollback-recovery-and-compensation/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

Rolling back a feature normally restores a previous version of rules or configuration. It doesn't automatically restore every account to its previous state.

```mermaid
flowchart TD
    A["Unintended behavior"] --> B["Stop new exposure"]
    B --> C["Restore safe rules"]
    C --> D["Identify affected records"]
    D --> E{"Recovery needed?"}
    E -->|Yes| F["Apply verified correction"]
    E -->|No| G["Monitor and communicate"]
    F --> G
```

Suppose an intended daily grant is 10 credits. A bad revision grants 15 to some accounts. Restore 10 for future grants. Don't silently delete earned credits without considering fairness, evidence and the economy. If an account earned a reward but never got it, verify eligibility and absence of a prior grant before restoring it.

Idempotency means repeating a request doesn't apply the effect more than once. For a daily reward, use one stable grant key per account, event and eligible day, independent of configuration revision. An authoritative operation must check and record the grant together. Two simultaneous retries must not both succeed.

## Define the recovery policy

Record affected time and version, eligibility, ownership before and after, exceptions, approval and communication. Test repeated claims, partial failures, interruptions and concurrent operations.

Engineering owns durable transactions and recovery mechanisms. Design specifies player-facing outcomes and reward policy. QA and support help verify that the right accounts are helped. See [[Game Design/Live Game Design and Operations/Live Game Design Practice Exercise\|Harbor Festival]], [[Game Design/Advanced Systems and Economy Design/Economy Exploits and Resilience\|Economy Exploits and Resilience]] and [[Game Design/Live Game Design and Operations/Live Incident Triage\|Live Incident Triage]].

## Recovery when other systems have already reacted

Suppose three accounts received an extra item during a bad revision. One still owns it, one spent it crafting an upgrade and one traded it to another player who paid the normal price.

Removing an item from the first inventory looks straightforward. But the same correction doesn't describe the other situations. Removing a crafted upgrade changes the original owner's loadout. Removing a traded item could punish a buyer who followed the rules.

| Account state | Question for the recovery policy |
|---|---|
| Extra item still owned | Can it be left without harming the economy? |
| Consumed for crafting | Which later recipes and items depend on it? |
| Traded | What did each participant give up? |
| Grant missing | Is there verified evidence of eligibility? |

The team may choose to preserve excess items, correct only specific proven cases or take another approved approach. Don't assume a global inventory subtraction is safe. Assess persistent effects before writing the policy.

Use stable correction IDs so a recovery operation can be retried without issuing the same compensation again. Rehearse on representative synthetic account histories and compare the final inventory, transaction records and ownership. See [[Game Design/Social and Community Systems Design/Social Exchange and Shared Ownership\|Social Exchange and Shared Ownership]] and [[Game Design/Advanced Systems and Economy Design/Economy Exploits and Resilience\|Economy Exploits and Resilience]].

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.

### Reconcile missing grants independently of excess grants

Consider a fictional event with four verified eligible completions. Each should grant ten credits. The authoritative ledger contains grants of ten, fifteen and ten credits for three distinct completion keys. The fourth completion has no grant.

| Measure | Credits |
|---|---:|
| Intended grants | 40 |
| Existing grants | 35 |
| Missing grant | 10 |
| Excess grant already committed | 5 |

The total difference between intended and existing grants is five credits. Granting five to the missing participant would not satisfy their individual entitlement. The aggregate difference combines two distinct problems.

Suppose the approved recovery policy preserves the excess grant and restores the full missing entitlement. After recovery, total granted credits are 45. The remaining excess is five, and the missing participant has received the intended amount.

This is a fictional recovery policy, not a recommendation to retain every erroneous grant. The actual decision depends on the affected economy, ownership history, player commitments and responsible approvals.

Reconcile each completion key before comparing aggregate balances. Test a recovery retry and a delayed ordinary grant request for the repaired key. Neither should create additional ownership under the declared once-only entitlement.

Design establishes the expected rewards and player-visible consequences. Engineering and operations establish the safe reconciliation mechanism, with product and support reviewing the actual recovery policy. A balanced aggregate total is not sufficient evidence that individual entitlements were restored correctly.

## Trace the recovery ledger

In a separate fictional festival scenario, one credit token is awarded per eligible completed match. The rules here allow crafting, unlike the Harbor Festival daily-grant exercise. During a faulty revision, account A receives two tokens, B receives nothing, and C receives one. A spends both tokens on a legitimate two-token recipe before the incident is contained.

For this fictional scenario the approved policy is to preserve committed recipes and restore missing rewards. It does not reclaim the extra token from A. The team has explicitly accepted the remaining discrepancy for this example.

| Account | Awarded | Spent | Current balance |
| --- | ---: | ---: | ---: |
| A | 2 | 2 | 0 |
| B | 0 | 0 | 0 |
| C | 1 | 0 | 1 |

Verify entitlement independently of wallet balance. A zero balance doesn't mean a grant is missing. C already has its legitimate award.

| Account | Approved correction | Final balance |
| --- | --- | ---: |
| A | None | 0 |
| B | Grant one token | 1 |
| C | None | 1 |

A's crafted item remains. At the end, four tokens have been created in total, two have been consumed and two remain in wallets. Under correct original rules only three would have been created. Record the extra token as an accepted policy exception, not a magically corrected economy.

B's correction has a stable recovery identifier linked to the original entitlement. If the service applies it and loses the response, a retry must return the previous result. No second token is created.

> [!WARNING] Do not use the current balance as an entitlement ledger
> The balance is a result of many transactions. It cannot prove which rewards were earned, granted, traded or consumed.

Test a retry before commit, after commit with lost response, and after a player spends the corrected grant. Verify both the correction and the entitlement policy. Engineering must define how a restored entitlement prevents a later ordinary claim from awarding it again. See [[Game Design/Live Game Design and Operations/Live Incident Triage#Record the decision and the evidence\|the incident decision record]] and [[Game Design/Live Game Design and Operations/Live Metrics and Telemetry#Trace attempts and outcomes separately\|the event outcome example]].

## Distinguish an entitlement correction from additional compensation

A fictional expedition promises one reward crate for each eligible completion. A faulty revision fails to grant crates for two verified completions. The approved response restores each missing crate and grants a separate inconvenience token to each affected account, regardless of how many completions were affected.

Both missing completions belong to account A. Account B has a verified completion and already owns its granted crate. For this fixture, B did not suffer the specified incident and is not eligible for compensation.

| Operation | Identity scope | Expected new grant |
|---|---|---|
| Restore A's first missing crate | Original completion 1 | One crate |
| Restore A's second missing crate | Original completion 2 | One crate |
| Compensate A | Incident and account | One token |
| Restore B's existing crate | Original completion 3 | None |
| Repeat A's compensation | Same incident and account | None |

After all operations settle, A owns two restored crates and one inconvenience token; B retains its existing crate. The restoration rule follows the original entitlements. The compensation rule follows the approved incident policy. They are not interchangeable.

If compensation were keyed by completion, A could receive two tokens despite the stated once-per-account policy. If restoration were keyed only by account, A might receive just one crate despite having two distinct missing entitlements.

Test each operation twice, including a lost response and a delayed ordinary claim for a restored crate. The original entitlement and its correction must share the once-only settlement protection. Additional compensation needs its own stable identity and approval record.

Do not assume every incident warrants a bonus, or that a bonus substitutes for an owed reward. Product and support owners determine the appropriate policy with the relevant specialists. See [[Game Design/Live Game Design and Operations/Live Incident Triage|Live Incident Triage]] for affected-account evidence and [[Game Design/Social and Community Systems Design/Social Exchange and Shared Ownership|Social Exchange and Shared Ownership]] for transaction identity and committed ownership.
