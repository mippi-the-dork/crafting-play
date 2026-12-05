---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/live-balance-changes-and-player-trust/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

Players invest time learning a weapon, unlocking a build or developing a strategy. Sometimes those investments need to change for the game to remain healthy. Changing numbers without explaining why can undermine trust.

| Before prescribing a change | Ask |
|---|---|
| Identify problem | Is there a dominant build or misleading metric? |
| Identify affected players | Which roles and progression stages depend on it? |
| Compare interventions | Would changing context solve the problem? |
| Preview effect | What happens to an existing legal build? |
| Communicate | What can people expect, and when? |

Popularity alone doesn't prove a sword is overpowered. It may be the first good item, easy to understand or simply fun. Compare its performance under similar conditions and watch actual matches.

## Keep previous commitments in view

If a patch changes an upgrade path, decide whether spent resources are refundable or transferable. Don't casually revoke promised entitlements. Coordinate with product, support, engineering and policy owners.

Use [[Game Design/Live Game Design and Operations/Live Economy Tuning\|Live Economy Tuning]] for persistent economic consequences. Read [[Game Design/Frameworks & Models/DORK Model/Building and Maintaining Player Trust\|Building and Maintaining Player Trust]], [[Game Design/Live Game Design and Operations/Community Feedback and Patch Communication\|Community Feedback and Patch Communication]] and [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation\|Rollback Recovery and Compensation]] when designing a migration.

Try describing a proposed nerf without using the word nerf. State the specific mechanical change, its reason, affected builds and how you'll judge the result. If you can't explain that, the change needs more work.

## Tune the actual advantage

A rapid weapon deals 10 damage every 0.2 seconds. A slower weapon deals 25 every 0.5 seconds. Both have an ideal sustained damage rate of 50 per second before reloads, misses and travel time.

Against an enemy with 25 health, if the first hit occurs immediately and every shot connects, the slower weapon defeats it on the first hit. The rapid weapon needs three hits, with 0.4 seconds between its first and last hit. Against a different enemy, the rapid weapon might waste less damage on the final hit.

| Factor | Rapid weapon | Slow weapon |
|---|---|---|
| Aim correction | More frequent opportunities | More cost per missed shot |
| Short exposure | Depends on attack window | High damage per hit |
| Finishing low-health targets | Small damage increments | More wasted damage possible |

Before adjusting damage, check the encounters in which each weapon is used. A weapon outperforming others in a map full of short exposure windows may indicate a level design issue instead of a global damage issue.

Write a patch hypothesis tied to a specific situation. Test the proposed change in intended roles, common builds and unusual combinations. Use [[Game Design/Combat Design/Combat Playtesting\|Combat Playtesting]] and [[Game Design/Design Tooling and Data-Driven Design/Parameters Units and Tuning Ranges\|Parameters Units and Tuning Ranges]] to record changes in a way the whole team can reproduce.

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.
