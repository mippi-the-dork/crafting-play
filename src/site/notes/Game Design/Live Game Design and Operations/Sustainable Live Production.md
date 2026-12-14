---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/sustainable-live-production/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

A live game needs capacity to create, verify, release and support changes. If every release depends on one designer staying awake all night, the cadence is broken. That's a planning problem, not evidence of commitment.

| Stage | Work to account for |
|---|---|
| Design | Intent, scope, contract |
| Implementation | Systems and authoring |
| Verification | QA, accessibility and localization |
| Release | Deployment and communication |
| Support | Monitoring, triage and repair |
| Maintenance | Tooling, old content, dependencies |

Reuse reliable components. Give designers tools to configure recurring events without bespoke scripts. Reserve time to repair those tools and review recurring incidents.

Define an owner for important decisions. A designer may rotate through live review duty, but service monitoring and infrastructure response need trained owners. Make escalation and backup responsibilities explicit.

## Review capacity with evidence

Look at lead times, defects, interruptions and unfinished work. If the team is consistently overcommitted, reduce concurrent changes or lower cadence while preserving quality. A small release that works is preferable to one that repeatedly damages the game.

See [[Game Design/Game Design Production and Collaboration/Game Design in Production\|Game Design in Production]], [[Game Design/Game Design Production and Collaboration/Feature Ownership and Decision Making\|Feature Ownership and Decision Making]], [[Game Design/Live Game Design and Operations/Live Content Cadence and Roadmaps\|Live Content Cadence and Roadmaps]] and [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]]. Shawna Williams' GDC presentation [*Live Service Release Planning: Maintaining 'Destiny 2'*](https://gdcvault.com/play/1034336/Live-Service-Release-Planning-Maintaining) discusses release planning and multidisciplinary release responsibilities.

## Count invisible recurring work

A recurring event takes a designer two days to configure, another day to update descriptions and two days to verify with QA. The feature implementation itself was completed months ago. Every recurrence still consumes five person-days across those roles.

Suppose an improved configuration tool saves one authoring day and half a QA day on each recurrence. It costs six person-days to build and verify. At four recurrences, the estimated labor savings equal the initial investment. At eight, the gross savings are twelve person-days and the net savings are six, ignoring maintenance and other costs.

This doesn't mean a designer and QA tester can always substitute for each other. Look at capacity by discipline and what work is actually waiting. A tool that saves designer time but requires a programmer to babysit each release may move the bottleneck rather than remove it.

Use [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Fundamentals\|Design Tooling Fundamentals]] to define the tool's job and [[Game Design/Design Tooling and Data-Driven Design/Tool Workflow Testing and Adoption\|Tool Workflow Testing and Adoption]] to measure whether the workflow improved. Keep a rotating release owner and backup rather than relying on a single person who knows the hidden steps.

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.

## Plan against capacity by discipline

The earlier example estimates five person-days of recurring labor. Suppose design owns the two configuration days and one description day, while QA owns two verification days. The team has four person-days from design and three from QA available each week for this event after other commitments.

| Work | Design days | QA days |
| --- | ---: | ---: |
| One event | 3 | 2 |
| Reserved interruptions | 1 | 1 |
| Remaining capacity | 0 | 0 |
| Two events, before interruptions | 6 | 4 |

Even if there is unused time in another discipline, the two events cannot fit these design and QA budgets without changing scope, staffing or schedule. The reserve is capacity for unplanned work, not another recurring assignment.

Consider the tool investment from the earlier example. It saves one design day and half a QA day per recurrence. Suppose ongoing maintenance costs 0.25 design days and 0.25 QA days per recurrence. Net savings are now 1 person-day per recurrence across both roles.

| Recurrences | Savings before maintenance | Net savings after build and maintenance |
| --- | ---: | ---: |
| 4 | 6 | -2 |
| 6 | 9 | 0 |
| 8 | 12 | 2 |

The revised break-even point is six recurrences under these assumptions. A team might still want the tool for reducing mistakes or making otherwise impossible changes. The labor model is one decision input.

### Include interruption capacity in recurring work

A fictional weekly release has six available design person-days and four QA person-days. Ordinary maintenance consumes two design days and one QA day. The release itself requires three design days and two QA days.

| Discipline | Available | Maintenance | Release | Unallocated |
|---|---:|---:|---:|---:|
| Design | 6 | 2 | 3 | 1 |
| QA | 4 | 1 | 2 | 1 |

An incident then requires one additional design day and two QA days. Design can absorb its share within the unallocated capacity. QA exceeds its available capacity by one day.

The total labor demand cannot be resolved simply by comparing combined person-days. A spare day in one discipline is not automatically transferable to another, particularly when verification requires specific expertise or access.

Review which release work can be deferred without invalidating the remaining scope. If a required regression test no longer fits, the release may need to move rather than treating verification as optional. A reduced event must still provide a complete supported experience.

Use actual interruption and maintenance history when planning future capacity. Keep an explicit buffer for uncertain work and review whether recurring releases consistently consume it. These fictional figures illustrate a planning relationship, not a universal staffing ratio.

The sustainable response to repeated overcommitment may be reducing release frequency, reducing simultaneous work or improving authoring and verification tools. Avoid relying on indefinite overtime as a substitute for a feasible production plan.

## Capacity review checklist

- [ ] Count recurring work that happens after the initial feature ships.
- [ ] Separate discipline capacity and dependencies.
- [ ] Reserve support and interruption time.
- [ ] Include authoring, testing, localization and maintenance.
- [ ] Compare forecast with actual time and defects.
- [ ] Reduce scope or frequency if there is no responsible way to deliver.

Design can propose simpler event rules and better tools. Production owns staffing and scheduling with the relevant leads, and engineering owns technical operations. Use [[Game Design/Live Game Design and Operations/Live Content Cadence and Roadmaps\|the content cadence chapter]] and [[Game Design/Design Tooling and Data-Driven Design/Tool Workflow Testing and Adoption\|tool workflow testing]] when reviewing the plan.

## Decide whether recurring content can justify its own tooling

A small team repeatedly configures and verifies an encounter rotation. The manual workflow requires three design days and two QA days per recurrence. A proposed tool requires four design days and six engineering days to build. After release, it reduces recurring authoring to one design day and verification to one QA day. Each recurrence also consumes half an engineering day for tool maintenance.

Assume these fictional estimates cover the same content scope and quality requirements. Compare the cumulative labor with the existing workflow.

| Recurrences | Manual total days | Tool-assisted total days | Net days saved |
|---:|---:|---:|---:|
| 2 | 10 | 15 | -5 |
| 4 | 20 | 20 | 0 |
| 6 | 30 | 25 | 5 |
| 8 | 40 | 30 | 10 |

The aggregate break-even point is four recurrences. But the team still needs six engineering days before the tool can be used. At four recurrences, engineering has spent eight days, design has spent eight instead of twelve, and QA has spent four instead of eight. Equal total labor does not mean the same schedule is feasible.

The proposed tool may be attractive when design or QA is the bottleneck and engineering has available capacity. It may be unsuitable if the engineering work would displace a critical reliability improvement. A smaller validation tool could be another option.

Track actual authoring time, error frequency, verification work and tool maintenance. If the tool creates new manual steps during release, count them. Don't declare success just because its authoring interface is faster.

Discuss the decision with the relevant leads using [[Game Design/Live Game Design and Operations/Live Content Cadence and Roadmaps|Live Content Cadence and Roadmaps]] for scheduling and [[Game Design/Design Tooling and Data-Driven Design/Tool Workflow Testing and Adoption|Tool Workflow Testing and Adoption]] for workflow evidence.
