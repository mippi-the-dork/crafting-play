---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/ai-directors-and-encounter-pacing/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on coordinating encounters and pressure above the individual agent level.

A director looks at the current experience and chooses whether to introduce an encounter, create a recovery interval or change the mix of threats. It isn't the same as an enemy deciding where to move.

## Define inputs and constraints

| Input | Potential use |
|---|---|
| Recent encounters | Avoid immediate repetition. |
| Player state | Consider recovery or escalating pressure. |
| Location and route | Choose legal encounter opportunities. |
| Active objective | Protect authored events or required interactions. |
| Population budget | Limit concurrent agents and effects. |

A director can use authored rules, scoring or another selection approach. Don't assume it needs to predict emotions from telemetry. A health value or damage count is only a proxy for part of the experience.

## Avoid constant intervention

Set constraints on spawn positions, timing and repeated actions. Protect quiet or authored moments. If the director reacts to every difficulty spike by removing threat, players may not learn the intended challenge. If it reacts by always escalating, it may eliminate recovery.

For example, a director may allow no new combat encounters during a scripted recovery room, cap the number of active threats and choose from authored spawn opportunities once the group leaves. The individual agents still decide how to behave.

Michael Booth's *From Counter-Strike to Left 4 Dead: Creating Replayable Cooperative Experiences* (GDC, 2009) is further reading on replayable cooperative design. Use [[Game Design/World Design and Environmental Systems/World Pacing and Travel\|world pacing]], [[Game Design/Procedural Content Design/Procedural Encounter Design\|procedural encounters]] and [[Game Design/Multiplayer Design/Multiplayer Playtesting\|multiplayer playtesting]] to evaluate the actual experience.

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].

## Author a pressure cycle with limits

A director should create opportunities for rising tension and recovery, not spend every decision update trying to make the game harder or easier.

Imagine a director with a pressure estimate from 0 to 100. It can introduce an encounter when pressure is below 60 and a legal spawn opportunity exists. At pressure 80 or above, it enters Recovery and stops introducing additional encounters. Once pressure falls to 40 or below, start an uninterrupted recovery interval. If pressure rises above 40 during that interval, reset it. Once the interval has elapsed, return to ordinary selection. Between 60 and 80 outside Recovery, don't introduce new encounters, but don't enter Recovery yet.

```mermaid
flowchart TD
    A["Evaluate pressure<br/>and context"] --> B{"Recovery required?"}
    B -->|Yes| C["No new encounters"]
    C --> D["Wait for<br/>recovery conditions"]
    D --> A
    B -->|No| E{"Pressure below 60<br/>and legal?"}
    E -->|Yes| F["Select encounter"]
    E -->|No| A
    F --> A
```

The state of recovery persists until its exit conditions hold. Otherwise one small change in pressure could cause repeated alternation between escalation and recovery. Existing enemies don't disappear when new encounters are suspended unless that is an explicit rule.

These fictional thresholds are only a tuning example. Michael Booth's *The AI Systems of Left 4 Dead* (AIIDE 2009) describes an approach to adaptive encounter pacing based on estimated intensity. The estimate is a useful control signal, not direct access to what players feel.

Protect authored events, safe spaces, spawn visibility and resource budgets. Test a player who moves quickly between areas, one who deliberately waits and one who stays in low health for an extended period. Use [[Game Design/Level and Encounter Design/Spatial Pacing and Intensity\|Spatial Pacing and Intensity]] and [[Game Design/Procedural Content Design/Procedural Encounter Design\|Procedural Encounter Design]] to define the opportunities a director can choose.
