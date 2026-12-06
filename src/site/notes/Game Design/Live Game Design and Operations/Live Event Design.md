---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/live-event-design/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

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

Build an event using [[Game Design/Live Game Design and Operations/Live Game Design Practice Exercise\|Harbor Festival]]. Document success, rejection and cancellation with [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|Mechanic Specifications and System Validation]]. Further study: Simon Hade, *Life After Launch: How to Grow Mobile Games with In-Game Events*.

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
