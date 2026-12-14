---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/live-balance-changes-and-player-trust/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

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

### Compare the breakpoint the player actually experiences

A fictional weapon deals eight damage per successful hit. An enemy has twenty-four health, and no other modifiers apply. The weapon needs three hits to defeat it. A proposed update reduces damage to seven per hit.

The numerical damage reduction is 12.5%, but the required number of successful hits increases from three to four.

| Damage per hit | Hits required | Total damage at defeat |
|---:|---:|---:|
| 8 | 3 | 24 |
| 7 | 4 | 28 |

Assume the first hit occurs immediately and later hits occur every 0.5 seconds. Under those simplified conditions, the time from the first hit to defeat increases from one second to 1.5 seconds. This is a 50% increase in that interval, not a prediction of complete encounter duration.

The result depends on the target's health, attack schedule and other rules. A small numerical adjustment may have no effect on some targets and change a significant breakpoint on others.

Test representative equipment configurations against the activities players actually use. Include a build that previously relied on the three-hit outcome, another with an appropriate damage modifier and an encounter where the number of required hits does not change.

Communicate the numerical adjustment accurately, along with any intended change to the role of the weapon. Do not promise that every encounter becomes exactly 12.5% harder. The relevant player experience emerges from the interaction between the changed value and the rest of the rules.

## Preserve a build when changing a rule

A fictional player spent 100 upgrade materials improving a weapon with a 0.2-second attack interval. A proposed change makes that interval 0.25 seconds while leaving its 10 damage per hit unchanged. Ideal sustained damage drops from 50 to 40 per second. That's a 20% reduction before considering reloads, misses or attack startup.

The player may have invested in the weapon specifically for rapid interrupts. Lowering the damage instead of slowing the interval might preserve that role, but it would also change different kill thresholds. Test both against the original problem before deciding which parameter to change.

| Treatment | Consequence |
|---|---|
| Apply change to all | Clear shared rules, changed investment |
| Grandfather old items | Persistent version differences |
| Refund materials | Another investment becomes possible |
| Free respec | Build changes without new cost |

Grandfathering can be appropriate for a cosmetic entitlement, but a permanently stronger version of a competitive item may create fairness problems. A refund avoids destroying the investment but cannot restore the time someone spent learning the weapon. A respec helps only if another build can fulfill a useful role.

For this example, keep the original item available, apply the same combat rule to everyone and offer an optional refund of exactly the spent materials. Test a player who accepts the refund, one who keeps the weapon and one who disconnects during the refund. The refund should consume the old upgrade investment and grant its replacement once. It shouldn't leave both the upgraded weapon and the full materials unless that additional compensation is intentional.

Communicate the mechanical change, the affected investments and any recovery options. See [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation\|Rollback Recovery and Compensation]] for persistent entitlement recovery, and [[Game Design/Social and Community Systems Design/Social Exchange and Shared Ownership\|Social Exchange and Shared Ownership]] for atomic changes to ownership.

## Compare the intended role across several encounter conditions

A fictional guardian weapon interrupts an enemy when a hit lands during an exposed interval. The team wants to reduce its sustained damage without removing its usefulness as an interrupt tool. The current weapon deals ten damage every 0.2 seconds. Two proposals reduce ideal sustained damage to forty per second.

| Version | Damage per hit | Hit interval | Ideal damage per second |
|---|---:|---:|---:|
| Current | 10 | 0.20 s | 50 |
| Lower damage | 8 | 0.20 s | 40 |
| Slower attacks | 10 | 0.25 s | 40 |

For a controlled paper fixture, assume hits land at time zero and every hit interval thereafter. Consider an enemy that becomes interruptible from 0.35 seconds through, but not including, 0.45 seconds. Every hit during that interval interrupts regardless of its damage.

The current weapon and lower-damage variant land a hit at 0.4 seconds. The slower variant lands hits at 0.25 and 0.5 seconds and misses the interval. If the interval instead spans 0.45 to 0.55 seconds, only the slower variant lands a hit within it. These are simplified timing comparisons with fixed starting phase, not estimates of actual player success.

Two changes with the same sustained damage can alter the opportunities to perform a role differently. The relevant question is not merely which version produces forty damage per second. It is whether each version resolves the balance problem while preserving the intended decisions.

Repeat the fixture with different attack phases, startup times and interruption rules. Include enemies where neither change affects the role. Communicate the changed attack behavior and expected role rather than describing the alternatives as mechanically equivalent. If an investment becomes unsuitable, review the available build recovery options separately.

See [[Game Design/Live Game Design and Operations/Live Experimentation and Guardrails|Live Experimentation and Guardrails]] for comparable tests and [[Game Design/Live Game Design and Operations/Community Feedback and Patch Communication|Community Feedback and Patch Communication]] for communicating player-facing consequences.
