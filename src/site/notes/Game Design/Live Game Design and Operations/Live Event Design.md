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

Build an event using [[Game Design/Live Game Design and Operations/Live Game Design Practicum\|Harbor Festival]]. Document success, rejection and cancellation with [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|Mechanic Specifications and System Validation]]. Further study: Simon Hade, *Life After Launch: How to Grow Mobile Games with In-Game Events*.

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.
