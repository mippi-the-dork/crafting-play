---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/live-event-design/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

A live event is a temporary activity or rule change. Its strongest reason to exist is a different experience worth playing, not a popup asking people to return.

## Specify the event lifecycle

```mermaid
stateDiagram-v2
    [*] --> Scheduled
    Scheduled --> Active: Start
    Active --> Closed: End
    Active --> Suspended: Safety stop
    Suspended --> Active: Resume
    Suspended --> Closed: Cancel
    Closed --> Archived: Claims resolved
```

Scheduled can mean visible but not playable. Active means eligible players can participate. Closed means new participation stops, but pending rewards may need resolution. Archived means support and reporting records remain according to retention policy.

| Contract | Example |
|---|---|
| Eligibility | Completed tutorial |
| Interval | Start inclusive, end exclusive, UTC |
| Activity | Complete a harbor delivery |
| Reward | 10 credits once per eligible account per day |
| Completion | Server confirms delivery |
| Recovery | Verified missing grant can be restored |
| Exit | Base activities remain available |

Test a request arriving exactly at cutoff and one accepted before cutoff but resolved afterward. Define whether acceptance or completion controls eligibility. Give players enough time and information to choose.

Build an event using [[Game Design/Live Game Design and Operations/Live Game Design Practice Exercise\|Harbor Festival]]. Document success, rejection and cancellation with [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|Mechanic Specifications and System Validation]]. Further study: Simon Hade, [*Life After Launch: How to Grow Mobile Games with In-Game Events*](https://www.gdcvault.com/play/1023771/Life-After-Launch-How-to).

## Give the event a mechanical identity

Suppose the harbor delivery system normally rewards the fastest route. During a festival you could make bridges temporarily unavailable and introduce wind-assisted ferry crossings. Now players decide whether to risk a faster exposed crossing or take the reliable longer route. The new decision is the event's identity. The reward is an incentive to try it.

Before authoring content, identify what changes in the player's loop and what doesn't. If the base route teaches players that a bridge is safe, give the changed bridge a readable warning and an alternate route. See [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] and [[Game Design/Narrative and Quest Design/Objective Design and Communication\|Objective Design and Communication]].

## Treat the cutoff as a gameplay rule

Consider an event from 12:00 to 18:00 UTC. A delivery accepted at 17:58 completes at 18:02. You could allow already accepted deliveries to finish during a declared grace period, or require completion before 18:00. Either can work, but the interface must communicate which one applies.

| Case | Grace period policy example |
|---|---|
| Accept at 17:59 | Allowed |
| Accept at 18:00 | Rejected |
| Finish at 18:04 with accepted delivery | Allowed |
| Finish at 18:05, grace ends at 18:05 | Rejected |
| Claim verified reward later | Use recovery policy |

Test these boundaries using the authoritative game clock rather than relying on a player's device clock. Also check that a suspended event doesn't leave players stranded in the altered level.

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.

### Decide which event conditions persist after entry

Imagine a fictional festival activity where a player chooses a delivery route when accepting a mission. One route uses a bridge that closes when the event enters its final phase. The player accepted the bridge route while it was valid, but has not reached the crossing when the phase changes.

There are several supported contracts. The activity might preserve the route for existing missions, require players to use a known alternate path or end the mission under an explicit cancellation policy.

| Policy | Player-facing requirement |
|---|---|
| Preserve accepted route | Existing participants can still complete it |
| Change route during mission | Communicate the change and support a valid alternative |
| Cancel affected mission | Explain what progress and costs are preserved |

Do not promise a completion grace period if the world conditions during that period make the accepted objective impossible. A valid activity deadline does not guarantee a valid route.

Test a mission accepted just before the phase change, a mission already at the crossing and one accepted after the new phase begins. Include a participant reconnecting during the transition. Record which rule revision or world conditions govern each mission.

The purpose of the event phase should guide the decision. If changing the environment is central to the activity, preserving a static route may remove the intended challenge. If the phase change only schedules new content, disrupting an accepted commitment may add no useful decision.

## Distinguish activity completion from reward claims

Extend the harbor delivery example with three separate windows. Eligible players can start a delivery from 12:00 until 18:00 UTC, excluding the end. An accepted delivery can finish before 18:05. A verified reward can be claimed before 19:00. These are fictional rules for one event, not a recommendation that all events end at these times.

```mermaid
flowchart TD
    A[Event open] --> B[Accept delivery]
    B --> C{Finish before cutoff?}
    C -->|Yes| D[Reward earned]
    C -->|No| E[Return to base]
    D --> F[Claim window]
    F --> G[Resolve claims]
```

The reward entitlement is created by verified completion. Claiming delivers it to the player. An event may no longer accept new activities while still allowing previously earned rewards to be claimed. Record those states separately, so disabling the activity doesn't accidentally invalidate the entitlement.

| Test time or case | Expected result |
|---|---|
| 17:59:59 accept | Allowed if eligible |
| 18:00:00 accept | Rejected |
| 18:04:59 finish | Entitlement recorded |
| 18:05:00 finish | No event reward |
| 18:59:59 claim | Deliver once |
| 19:00:00 claim | Claim window closed |
| Repeat successful claim | No duplicate grant |

For this example, unclaimed earned rewards are automatically delivered by the service after the window. A player who lost connection at 18:04 should have their verified completion checked on reconnect. If the delivery was never completed, don't create a reward entitlement. If completion was verified, preserve the entitlement and resolve it through the claim or automatic delivery process.

> [!warning] Suspension and closure need different rules
> Suspending new activity for a safety issue doesn't automatically cancel earned rewards. Define whether active runs can finish, what happens to players in altered spaces and which pending operations can still complete.

Create a test account for each state: ineligible, eligible, active run, completed but unclaimed, claimed and interrupted. Advance the authoritative test clock to the boundary values. Test reopening after restart and verify inventory rather than relying on the event screen.

Use the [encounter scheduling workbook](/downloads/encounter-wave-timing.xlsx) when planning the order of encounters *inside* a delivery activity. It doesn't replace the lifecycle or the [[Game Design/Live Game Design and Operations/Live Content Cadence and Roadmaps\|rolling capacity plan]] for producing that activity.

Further study: Simon Hade's [*Life After Launch: How to Grow Mobile Games with In-Game Events*](https://www.gdcvault.com/play/1023771/Life-After-Launch-How-to) (GDC Europe 2016), an official conference session record.

## Specify whether accepted work survives a suspension

A fictional festival offers delivery contracts. New deliveries are suspended at 15:00 UTC because a route is producing invalid results. Under the approved example policy, already accepted deliveries on unaffected routes may finish before 15:10; affected deliveries are cancelled and their reserved materials are returned. Previously earned entitlements remain claimable.

| State when suspension takes effect | Expected outcome |
|---|---|
| No accepted contract | Cannot start a new delivery |
| Active, unaffected route | Can finish before 15:10 |
| Active, affected route | Cancel and release reservation |
| Verified completion | Preserve earned entitlement |
| Settled reward | Preserve settled ownership |

An unaffected delivery completes at 15:09:59 and earns its reward. At 15:10:00 it no longer qualifies under the declared exclusive cutoff. A cancellation releases only materials still reserved; the example does not authorize refunding materials already consumed by unrelated activities.

If the event resumes at 16:00, a cancelled delivery does not automatically reopen. The player may accept a new contract if eligible. An earned entitlement created before suspension must not be replaced with a new one when the event resumes.

Test suspension arriving just before acceptance, just after acceptance, and after completion but before the response reaches the player. The authoritative ordering determines which policy applies. Do not use the visibility of the event banner as proof that a contract is accepted, cancelled or settled.

This policy requires an approved method of distinguishing affected routes. If the team cannot reliably distinguish them, a broader suspension and recovery policy may be necessary. Design defines the permitted outcomes; engineering and incident owners establish whether they can be enforced safely.

See [[Game Design/Live Game Design and Operations/Live Incident Triage|Live Incident Triage]] for containment and [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation|Rollback Recovery and Compensation]] for reservation and entitlement reconciliation.
