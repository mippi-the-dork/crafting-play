---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/sustainable-live-production/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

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

See [[Game Design/Game Design Production and Collaboration/Game Design in Production\|Game Design in Production]], [[Game Design/Game Design Production and Collaboration/Feature Ownership and Decision Making\|Feature Ownership and Decision Making]], [[Game Design/Live Game Design and Operations/Live Content Cadence and Roadmaps\|Live Content Cadence and Roadmaps]] and [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]]. Shawna Williams' GDC presentation *Live Service Release Planning: Maintaining 'Destiny 2'* discusses release planning and multidisciplinary release responsibilities.

## Count invisible recurring work

A recurring event takes a designer two days to configure, another day to update descriptions and two days to verify with QA. The feature implementation itself was completed months ago. Every recurrence still consumes five person-days across those roles.

Suppose an improved configuration tool saves one authoring day and half a QA day on each recurrence. It costs six person-days to build and verify. At four recurrences, the estimated labor savings equal the initial investment. At eight, the gross savings are twelve person-days and the net savings are six, ignoring maintenance and other costs.

This doesn't mean a designer and QA tester can always substitute for each other. Look at capacity by discipline and what work is actually waiting. A tool that saves designer time but requires a programmer to babysit each release may move the bottleneck rather than remove it.

Use [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Fundamentals\|Design Tooling Fundamentals]] to define the tool's job and [[Game Design/Design Tooling and Data-Driven Design/Tool Workflow Testing and Adoption\|Tool Workflow Testing and Adoption]] to measure whether the workflow improved. Keep a rotating release owner and backup rather than relying on a single person who knows the hidden steps.

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.
