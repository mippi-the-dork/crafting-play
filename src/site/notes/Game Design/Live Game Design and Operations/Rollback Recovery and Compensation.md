---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/rollback-recovery-and-compensation/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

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

Engineering owns durable transactions and recovery mechanisms. Design specifies player-facing outcomes and reward policy. QA and support help verify that the right accounts are helped. See [[Game Design/Live Game Design and Operations/Live Game Design Practicum\|Harbor Festival]], [[Game Design/Advanced Systems and Economy Design/Economy Exploits and Resilience\|Economy Exploits and Resilience]] and [[Game Design/Live Game Design and Operations/Live Incident Triage\|Live Incident Triage]].

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.
