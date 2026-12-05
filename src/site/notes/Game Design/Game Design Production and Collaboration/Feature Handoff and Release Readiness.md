---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/feature-handoff-and-release-readiness/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on moving from accepted design to maintainable shipped behavior.

A feature is implemented, the designer has moved on, and the next person trying to use it has no idea which parameters are safe to change. The work isn't ready for handoff.

## Give the next person what they need

A feature handoff should make it possible for another developer to use, test and maintain the feature without relying on the original author's memory.

| Handoff item | Example |
|---|---|
| Current contract | Approved rules, inputs, states and exceptions. |
| Authoring guidance | Valid placements, allowed ranges and example assets. |
| Reproduction | Build, test map, setup and expected outcomes. |
| Dependencies | Required systems and known integration constraints. |
| Support | Owner, known issues and diagnostic information. |
| Change history | Important decisions and compatibility considerations. |

Ask a teammate to use the feature from the documentation. If they need the original designer for every step, that tells you where the tooling or guidance needs work.

## Feature complete isn't ready to ship

A feature might pass its local tests before it passes the wider release requirements. Check the integration with related features, supported inputs and configurations, localization, accessibility, performance, save behavior and the project's relevant platform requirements. The exact requirements belong to the responsible specialists and release owners.

A release candidate is a build being considered for release. If a fix produces a different candidate, evaluate which evidence still applies and what must be rerun. Don't assume a pass from one build automatically applies to the next.

Open defects need disposition. Some can be accepted with documented impact and approval, if project requirements allow it. Others must block release. Design should explain the player consequences, not unilaterally waive another team's requirements.

## Carry the knowledge forward

After release or the end of a feature cycle, compare the outcome to the original intent. Use the [[Game Design/Workbooks & Tools/Post-Mortem/Design Autopsy Workbook\|Design Autopsy]] to examine assumptions, production choices and what you'd do differently. If the game is still being supported, track issues and changes through the same decision and verification process.

The goal of an autopsy is to improve how the team works, not to identify someone to blame for a design problem that became visible late.

For the study path, see [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|Game Design Production and Collaboration]].

After launch, verify compatibility and decide how to contain problems during deployment. See [[Game Design/Live Game Design and Operations/Feature Rollouts and Compatibility\|Feature Rollouts and Compatibility]] and [[Game Design/Live Game Design and Operations/Live Incident Triage\|Live Incident Triage]].

