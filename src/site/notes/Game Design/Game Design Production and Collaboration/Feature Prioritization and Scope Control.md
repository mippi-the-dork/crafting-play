---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/feature-prioritization-and-scope-control/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on protecting player value when production capacity changes.

You have time for two more features. One is a new weapon type. One solves a problem with the existing combat loop. One adds a better inventory flow. Which matters most?

You can't answer that by sorting ideas according to how exciting they sound.

## Compare options against the current problem

| Factor | Useful question |
|---|---|
| Player impact | Which experience or barrier does this address? |
| Evidence | What observations suggest it needs work? |
| Dependency | Does it unblock other approved work? |
| Cost and uncertainty | Who needs to contribute, and what isn't known yet? |
| Reversibility | Can we test a cheaper alternative before committing? |
| Obligation | Is there a release, accessibility or platform requirement that must be met? |

A simple high, medium or low rating can help organize a conversation. Don't multiply arbitrary scores and pretend the result is a precise measure of value. The team still has to make a decision.

Separate the scope you need for a complete experience from the ways you might expand it. A required recovery path is different from a fourth enemy variant. Some requirements aren't optional even if they don't increase excitement in a playtest.

## Cut outcomes deliberately

Suppose your game has a weapon modification system with six upgrade families. Testing shows that three families create distinct builds and the others mostly duplicate existing choices. Cutting the redundant families may reduce content and verification costs without changing the intended player experience.

But cutting a feature means checking everything that references it. Remove or replace obsolete rewards, tutorials, objectives, icons and save entries as appropriate. Don't leave an inaccessible menu item or an objective that asks for something the player can no longer obtain.

Keep the rejected idea in your discovery notes if it might be useful later. A deferred idea isn't an implicit promise for the next release.

Use [[Game Design/Playtesting Iteration and Evidence/Prioritizing Design Changes\|prioritizing design changes]] for evidence-based triage, and [[Game Design/Game Design Production and Collaboration/Managing Design Changes\|managing design changes]] to make a scope adjustment visible. Production and the accountable leads need to agree which commitments change and which dates or quality requirements remain.

For the study path, see [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|Game Design Production and Collaboration]].

## Don't trade a required outcome for an optional improvement

Imagine a release with three candidate tasks and six available design-days. A checkpoint bug can cause players to lose an earned key. Fixing the design contract and verifying the affected content needs two days. An optional enemy variant needs four. An improved equipment comparison needs three.

| Option | Design-days | Player consequence |
|---|---:|---|
| Checkpoint recovery | 2 | Prevent loss of required progress |
| Enemy variant | 4 | Adds a new encounter option |
| Equipment comparison | 3 | Helps players make informed choices |

These fictional estimates cover only design work. The checkpoint problem is a required outcome under the agreed release gate. After reserving two days, the other two options compete for four remaining days. Choose based on current player evidence, dependencies and the rest of the team's capacity. Don't treat their estimates as a reason to skip the required recovery.

A smaller equipment comparison could be a separate proposal if it retains the information players need. Obtain a revised estimate rather than assuming that cutting a field saves a fixed amount of time.

## Record the effect of a cut

If a new enemy is postponed, identify any rewards, tutorial text and encounters that already depend on it. If the enemy is essential to teaching another mechanic, deferral may require redesign rather than merely deleting an asset.

Use [[Game Design/Game Design Production and Collaboration/Managing Design Changes\|Managing Design Changes]] to trace those consequences and [[Game Design/Game Design Production and Collaboration/Milestones and Readiness Gates\|Milestones and Readiness Gates]] to distinguish optional work from agreed release criteria.

## Protect decisions when cutting scope

The Marsh Warden team has time to build either a third creature variant or a second location for the existing creatures. Both sound like more content. They test different questions.

| Proposed work | Question it helps answer |
|---|---|
| Third creature variant | Can the rules support another distinct behavior? |
| Second location | Can the same learned rule produce a useful decision in a new situation? |
| Larger selection of tools | Does choosing equipment add worthwhile preparation? |
| Better observation cues | Can players already understand the two existing behaviors? |

If existing testers have not learned the creature rules, the most useful work may be improving observation and feedback. A third creature would add to the uncertainty. If the rules are understood but the decision becomes identical in every encounter, a second location might reveal more about the design.

Agree on the decision that cannot be removed without changing the intended experience. If a cut removes the observation phase, the project may become a game about acting on instructions. That might be a valid smaller game, but it is a different promise.

The level designer should not have to personally solve every tool interaction or AI issue to preserve the experience. Agree on the shared gameplay requirements and let the relevant disciplines resolve the implementation. Use the smallest playable test that answers the remaining question before investing in content production.

See [[Game Design/Game Design Production and Collaboration/Design Pillars and Creative Direction#Make the fantasy a decision rule\|the pillar example]] and [[Game Design/Game Design Production and Collaboration/Design Production Practice Exercise\|the design production practice exercise]].

## Copy-ready feature trade-off card

Compare a feature with the cheapest plausible alternative that preserves its intended outcome. A cut isn't free if it changes save data, network state, content, UI or other features. Ask the affected disciplines to estimate their own work.

```markdown
### Feature trade-off
- Current problem or desired outcome:
- Required player behavior:
- Current feature:
- Alternative or smaller version:
- Evidence of value:
- Build and upkeep cost:
- Dependencies and required access:
- What is lost if reduced or removed:
- Work displaced by keeping it:
- Decision and owner:
- Migration and validation checks:
- Conditions for revisiting:
```

| Option for the fictional tracker | Trade-off |
|---|---|
| Automatically recommend routes | Requires route evaluation and may remove player judgment |
| Communicate creature behavior | Supports learning, requires readable cues |
| Keep observation unaided | Lower feature cost, may leave information inaccessible |

Compare the options against the intended experience, not the number of features. Confirm with engineering and UX what the options cost. If a required cue or accessibility feature is involved, preserve the outcome even if its implementation changes. Use [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook#Quick worksheet: turn a symptom into a decision\|the health check]] for changes to an existing build and [[Game Design/Playtesting Iteration and Evidence/Prioritizing Design Changes#Copy-ready decision record\|the decision record]] to record the outcome.

## Evaluate a cut against the complete playable route

A dungeon route requires the player to acquire a tool, learn how to use it, cross an obstacle and reach a reward. The team proposes cutting the introductory encounter because it is less exciting than the final challenge.

The introductory encounter might not be independently essential, but the knowledge it establishes could be.

```mermaid
flowchart TD
    A["Acquire tool"] --> B["Learn the interaction"]
    B --> C["Apply it under pressure"]
    C --> D["Reach reward"]
```

If the first encounter is removed, identify where the player will learn the interaction instead. The team might move a safe practice opportunity into the approach to the final challenge or simplify the first application so players can discover the rule without immediate punishment.

Compare complete alternatives, not the estimated savings of deleting an isolated asset. Suppose removing the introduction saves five person-days, but moving the required teaching into the remaining route costs two and re-verification costs one. The net illustrative saving is two person-days, not five.

This calculation doesn't establish whether the redesigned route teaches effectively. Observe unfamiliar players using the remaining experience before accepting that outcome.

Avoid retaining an entire expensive section merely because it contains one important function. Likewise, don't remove the function just because its current implementation is costly.

Record the player-facing consequence of the cut, its replacement if required and who verifies the revised route. See [[Game Design/Game UX UI and Accessibility Design/Game UX UI and Accessibility Design|game UX and accessibility]] and [[Game Design/Game Design Production and Collaboration/Managing Design Changes|change management]].

## Compare the cost of keeping an option open

A team wants to preserve the possibility of adding a second playable character after launch. Supporting the option now might require shared equipment definitions and a stable character-selection interface. It does not necessarily require building the second character.

Suppose a small extension point costs two person-days now. If the second character is approved later, it could avoid an estimated six person-days of rework. If the feature is never approved, the two days do not recover themselves.

Under a simplified expected-effort comparison, the extension point breaks even when the probability of later approval is one third. That estimate assumes no maintenance cost, no other benefit, and no change in the predicted rework. It is a discussion aid, not a reliable probability forecast.

Consider the near-term cost to the current player experience and the risk of designing an abstraction around requirements that do not yet exist. Sometimes preserving an option means documenting a supported boundary rather than implementing extra architecture.

See [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility|scoping]] and [[Game Design/Technical Game Design/Technical Prototyping and Feature Hardening|feature hardening]].
