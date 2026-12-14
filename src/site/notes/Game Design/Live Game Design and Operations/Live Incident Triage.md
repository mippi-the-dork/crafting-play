---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/live-incident-triage/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

A live incident is an unexpected problem in a released game needing coordinated attention. It might be a progression blocker, crash, exploit or outage. The immediate job is to reduce harm and establish facts.

| Question | Evidence |
|---|---|
| Who is affected? | Versions, regions, eligibility |
| What is broken? | Reproduction and confirmed state |
| Can it spread? | Exposure path and persistence |
| Can players recover? | Known safe actions or fallback |
| What can we safely stop? | Feature or service controls |

A designer explains the impact on progression and suggests safe alternatives. An incident lead and engineering determine technical response and operational authority. Don't ask designers to improvise infrastructure changes or directly modify player records.

```mermaid
flowchart TD
    A["Report received"] --> B["Confirm and classify"]
    B --> C["Contain harm"]
    C --> D["Verify recovery"]
    D --> E["Communicate and monitor"]
    E --> F["Review cause and follow-up"]
```

Don't confuse loudness with severity. One issue destroying a save can be more urgent than a hundred complaints about an animation. Have escalation paths for safety, security and privacy issues.

After recovery, record timeline, impact, contributing causes and follow-up actions. Avoid blaming the person closest to the failure. Read [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes\|Diagnosing Symptoms and Root Causes]], [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation\|Rollback Recovery and Compensation]] and [[Game Design/Live Game Design and Operations/Sustainable Live Production\|Sustainable Live Production]]. Further study: Michael Vork Larsen, [*A QA Perspective on Live Game Production*](https://gdcvault.com/play/1026088/A-QA-Perspective-on-Live) (GDC 2019).

## Separate containment from diagnosis

A festival reward is granting two items instead of one. Some players have traded the excess items. The immediate question is not why the reward code failed, but what can be safely contained while the team investigates.

| Phase | Example design input |
|---|---|
| Confirm | Intended one reward per completion |
| Contain | Pause only new festival claims if safe |
| Assess | Which grants and exchanges have occurred? |
| Recover | Protect legitimate ownership and verify missing rewards |
| Reopen | Test claims, duplicates and trade outcomes |

Don't tell affected players to keep trying a broken claim. If repeated attempts can worsen the issue, communicate a known safe alternative or acknowledge that one isn't available.

An incident record should distinguish the scope confirmed by evidence from the scope suspected by the team. A timestamp when a report arrived isn't necessarily when the fault began. Use rule revisions and verified player records to establish the affected interval.

After the incident, turn the missing protection into a test or tool requirement. For example, a test that submits the same reward request twice and checks inventory would directly address a duplicate grant. See [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|Design Test Fixtures and Regression Checks]]. For broader operational context, Betsy Beyer, Chris Jones, Jennifer Petoff and Niall Richard Murphy edited [*Site Reliability Engineering: How Google Runs Production Systems*](https://sre.google/sre-book/table-of-contents/) (2016), available through Google's official first-edition online book.

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.

### Distinguish stopping new exposure from repairing existing state

A fictional festival has two entry points: a mission board and a returning-player shortcut. The team discovers that the current reward revision is granting too much currency. Disabling the mission board prevents new entries through that board, but does not necessarily disable the shortcut or affect activities already accepted.

| Population | Question to resolve |
|---|---|
| Not yet participating | Can new exposure be stopped? |
| Activity accepted | Can the commitment finish under a supported policy? |
| Reward already granted | Which state changes have committed? |
| Verified completion without reward | What recovery is authorized? |

A containment decision should identify its actual boundary. If the team chooses to stop all new participation, verify every supported entry point. If accepted missions remain valid, their reward behavior must be understood before allowing them to finish.

Do not treat an absence of new reports as evidence that every affected state is resolved. Some participants may have left before noticing the problem, and existing grants may still require reconciliation.

Maintain a distinction between confirmed impact, suspected impact and the next evidence needed. Design identifies the affected gameplay promises and potential recovery outcomes. Service operations and engineering establish safe containment, while the appropriate product and support owners approve player-facing recovery.

Reopening should depend on agreed verification of the affected rules and entry paths, not simply the time elapsed since containment.

## Record the decision and the evidence

Use the festival duplicate-reward example. QA reproduces the issue under revision 5. Revision 4 is confirmed to award one item. Support has four reports from revision 5, but the total affected population is not yet known. Engineering confirms a control exists to stop new claims without removing existing ownership.

| Decision | Owner | Evidence or condition |
| --- | --- | --- |
| Containment | Incident lead with engineering | New claims can be paused independently |
| Player impact | Design with support | Intended reward and known affected progression |
| Scope | Engineering and data | Verified grant keys and rule revisions |
| Recovery policy | Accountable feature owner with relevant teams | Approved treatment of missing and excess grants |
| Reopen | Incident lead and QA | Validated fixed path and monitoring plan |

The numbers in reports are not the number of affected accounts. A report might be duplicated, while another affected player may never report the problem. Keep unknown scope explicitly marked unknown.

```text
Player impact:
Confirmed evidence:
Suspected scope:
Immediate containment and owner:
Known safe alternatives:
Decision and reason:
Recovery approval:
Verification and reopening criteria:
Follow-up owner:
```

> [!TIP] Separate decisions from observations
> "Four reports received" is an observation. "Pause new claims until reward correctness is verified" is a decision. "All affected players received two items" is not established by either statement.

QA can rehearse the recovery using synthetic histories. Verify legitimate rewards remain usable, repeated requests never produce another grant, and the expected migration or fallback works on supported versions. Reopening is a separate decision from merging a fix.

Use [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation#Trace the recovery ledger\|the recovery ledger]] to test correction rules and [[Game Design/Live Game Design and Operations/Feature Rollouts and Compatibility#Specify the release boundary\|the release boundary worksheet]] for the safe rollout.

## Separate confirmed affected accounts from unresolved candidates

A fictional festival uses a faulty reward revision for part of the afternoon. The team identifies twelve distinct completion keys under that revision. Eight have the intended ten-credit grant, two have a fifteen-credit grant, and two have verified completion but no grant.

Support also has three reports that cannot yet be matched to a completion key. Those reports might concern the same accounts or a different fault. They are not three additional confirmed affected accounts.

| Evidence | Count | Next action |
|---|---:|---|
| Correctly settled completion keys | 8 | Preserve and regression-test |
| Excess grants | 2 | Review approved treatment |
| Missing grants with verified completion | 2 | Prepare authorized restoration |
| Unmatched reports | 3 | Investigate without assuming eligibility |

There are four confirmed incorrect settlement records in the identified set, not necessarily four distinct accounts. If an account has both an excess grant and a missing grant, those are separate entitlement problems. Do not cancel them out merely because they belong to the same account.

The expected total for the twelve keys is 120 credits. The actual grants total 110. Restoring both missing grants while preserving the excess would bring the total to 130. A ten-credit aggregate shortage does not establish which individual corrections are necessary.

Record the query scope, affected revision and evidence used to classify each record. Expand the investigation if other versions or entry points may be affected. The count remains provisional until the responsible teams establish coverage.

Before reopening, test a fresh eligible completion and an already settled key through the corrected path. Test each authorized correction separately. Design provides the intended outcome; engineering, incident leadership and support establish the approved execution and communication.

See [[Game Design/Live Game Design and Operations/Live Metrics and Telemetry|Live Metrics and Telemetry]] for observation quality and [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation|Rollback Recovery and Compensation]] for individual reconciliation.
