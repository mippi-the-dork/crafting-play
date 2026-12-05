---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/live-content-cadence-and-roadmaps/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

Cadence is the rhythm at which a game receives changes. Players learn when to expect content, and the team learns what it can afford to produce.

## Plan from the work, not the calendar

| Work | Constraint |
|---|---|
| Configuration change | Validation, compatibility and review |
| Reused activity | New combinations still need testing |
| New quest or level | Art, design, narrative and QA dependencies |
| New mechanic | Implementation, teaching and integration |
| Repair | Severity, risk and recovery plan |

A calendar with one big event every month isn't proof the team can make it. Estimate the work to author, localize, test, release, monitor and maintain each update. Reserve time for defects and recovery.

```mermaid
flowchart TD
    A["Available team capacity"] --> B["Choose commitments"]
    B --> C["Build and verify content"]
    C --> D["Release"]
    D --> E["Support and learn"]
    E --> A
```

## Keep options open

A roadmap can show themes and likely windows without guaranteeing an untested feature. Separate approved commitments from proposed ideas. If a feature misses its readiness gate, a smaller tested event may be better than shipping a risky mechanic.

Try a six-week paper roadmap. Reserve one week for unexpected repairs, then schedule two small activities and one larger addition. Identify dependencies and what moves if QA needs more time. Read [[Game Design/Live Game Design and Operations/Sustainable Live Production\|Sustainable Live Production]] and [[Game Design/Game Design Production and Collaboration/Feature Handoff and Release Readiness\|release readiness]].

Further study: Simon Hade, *Life After Launch: How to Grow Mobile Games with In-Game Events* (GDC Europe 2016). Shawna Williams, *Live Service Release Planning: Maintaining 'Destiny 2'* (GDC 2024).

## Plan activities at different scales

Not everything on a roadmap needs to be new. An event can make familiar mechanics interesting by changing which decisions matter. An activity that asks for the same task with a different reward icon, though, may do very little for someone who's tired of the task.

| Cadence example | Change | Production concern |
|---|---|---|
| Weekly | Rotate existing encounter modifiers | Verify every allowed combination |
| Monthly | Add a short authored challenge | Level, audio and localization work |
| Seasonal | Introduce a new progression rule | Migration and downstream balance |
| As needed | Repair a serious issue | Reserve capacity rather than delaying it for the next season |

For a fictional six-week schedule, give the team 18 units of design capacity. Reserve 4 for unexpected work, 3 for maintaining tools and 2 for release support. That leaves 9 for content design. Two activities at 2 units each and a larger feature at 5 fit that budget, but only if the other disciplines can also support them. A shared QA bottleneck may move the larger feature to a later window.

This is a planning model, not an estimate of real staffing. Use [[Game Design/Live Game Design and Operations/Sustainable Live Production\|Sustainable Live Production]] to identify pressure on the team and [[Game Design/Technical Game Design/Reusable Gameplay Components and Patterns\|Reusable Gameplay Components and Patterns]] to find where recurring work could become cheaper.

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.
