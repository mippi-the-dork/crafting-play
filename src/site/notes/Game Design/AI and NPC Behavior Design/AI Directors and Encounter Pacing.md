---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/ai-directors-and-encounter-pacing/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on coordinating encounters and pressure above the individual agent level.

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

### Distinguish pressure requests from permitted world changes

A fictional encounter director may request a new wave when estimated pressure falls below a threshold. That request does not make every spawn location or moment legal. A protected dialogue sequence, an occupied entry point or an unfinished mandatory interaction may prevent the wave from being introduced.

Suppose pressure is low at three successive evaluations. At the first, the player is in a protected story moment. At the second, the only permitted entry point is occupied. At the third, the story moment is over and an entry is clear. For a policy that retains at most one pending wave request, only one wave can be introduced at the third evaluation.

Without that limit, the director might accumulate three requests and release them together. The resulting spike would contradict its reason for requesting additional pressure in the first place.

Give pending requests a lifetime and reconsider them before execution. Conditions may change while a request waits. If pressure rises naturally before the third evaluation, the original wave may no longer be appropriate.

Test the scheduling rules independently from the pressure estimator. A correct estimate does not guarantee a good encounter if the execution layer violates pacing constraints. Record requested intervention, rejection or deferral reason, and the actual committed world change.

## Avoid constant intervention

Set constraints on spawn positions, timing and repeated actions. Protect quiet or authored moments. If the director reacts to every difficulty spike by removing threat, players may not learn the intended challenge. If it reacts by always escalating, it may eliminate recovery.

For example, a director may allow no new combat encounters during a scripted recovery room, cap the number of active threats and choose from authored spawn opportunities once the group leaves. The individual agents still decide how to behave.

Michael Booth's [*Replayable Cooperative Game Design: Left 4 Dead*](https://cdn.fastly.steamstatic.com/apps/valve/2009/GDC2009_ReplayableCooperativeGameDesign_Left4Dead.pdf) (GDC, 2009) is further reading on replayable cooperative design. Use [[Game Design/World Design and Environmental Systems/World Pacing and Travel\|world pacing]], [[Game Design/Procedural Content Design/Procedural Encounter Design\|procedural encounters]] and [[Game Design/Multiplayer Design/Multiplayer Playtesting\|multiplayer playtesting]] to evaluate the actual experience.

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].

## Author a pressure cycle with limits

A director should create opportunities for rising tension and recovery, not spend every decision update trying to make the game harder or easier.

Imagine a director with a pressure estimate from 0 to 100. It can introduce an encounter when pressure is below 60 and a legal spawn opportunity exists. At pressure 80 or above, it enters Recovery and stops introducing additional encounters. Once pressure falls to 40 or below, start an uninterrupted recovery interval. If pressure rises above 40 during that interval, reset it. Once the interval has elapsed, return to ordinary selection. Between 60 and 80 outside Recovery, don't introduce new encounters, but don't enter Recovery yet.

```mermaid
flowchart TD
    A[Update recovery] --> B{In recovery?}
    B -->|Yes| W[Wait]
    B -->|No| C{Below 60?}
    C -->|No| W
    C -->|Yes| D{Legal spawn?}
    D -->|No| W
    D -->|Yes| E[Select encounter]
```

Repeat this evaluation on each update. The state of recovery persists until its exit conditions hold. Otherwise one small change in pressure could cause repeated alternation between escalation and recovery. Existing enemies don't disappear when new encounters are suspended unless that is an explicit rule.

These fictional thresholds are only a tuning example. Michael Booth's [*The AI Systems of Left 4 Dead*](https://www.valvesoftware.com/en/publications) (AIIDE 2009) describes an approach to adaptive encounter pacing based on estimated intensity. The estimate is a useful control signal, not direct access to what players feel.

Protect authored events, safe spaces, spawn visibility and resource budgets. Test a player who moves quickly between areas, one who deliberately waits and one who stays in low health for an extended period. Use [[Game Design/Level and Encounter Design/Spatial Pacing and Intensity\|Spatial Pacing and Intensity]] and [[Game Design/Procedural Content Design/Procedural Encounter Design\|Procedural Encounter Design]] to define the opportunities a director can choose.

## Compare recovery with the same encounter budget

Create two recorded pressure traces for a fictional director using the preceding thresholds. The director can evaluate at five-second intervals. It enters Recovery at pressure 80 or higher and needs pressure to remain at or below 40 for 10 seconds to leave it. If pressure rises above 40, the recovery interval resets. Both players have the same maximum of two new encounter opportunities. For this example, a new encounter requires a legal spawn point and pressure below 60 while outside Recovery.

The pressure values are illustrative inputs, not measured human emotion. Start both traces in Recovery after reaching pressure 85.

| Elapsed | Player A | Player B |
|---:|---:|---:|
| 0 s | 85 | 85 |
| 5 s | 55 | 45 |
| 10 s | 35 | 35 |
| 15 s | 30 | 48 |
| 20 s | 25 | 35 |
| 25 s | 35 | 30 |
| 30 s | 50 | 25 |

```mermaid
xychart-beta
    title "Recovery pressure"
    x-axis "Seconds" [0, 5, 10, 15, 20, 25, 30]
    y-axis "Pressure" 0 --> 100
    line [85, 55, 35, 30, 25, 35, 50]
    line [85, 45, 35, 48, 35, 30, 25]
```

The two traces start together. Trace A (blue) descends to 25 at 20 seconds, then rises. Trace B (gray) has a rebound at 15 seconds and reaches 25 at 30 seconds. The table provides the exact values in case the lines are difficult to distinguish. Assuming the threshold remains satisfied between samples, A completes Recovery at 20 seconds. B resets its interval at 15 seconds and completes Recovery at 30 seconds.

Recovery ending only makes selection available again. It doesn't force the director to introduce a new enemy. In this example, a selection can occur on the same evaluation as Recovery ends if all other requirements are met.

| Guardrail | Test |
|---|---|
| Two-encounter budget | Never admit a third encounter |
| Legal spawn | Reject a visible spawn or blocked entry |
| Authored quiet area | No new encounters while inside |
| Existing agents | Continue their current behavior |

When comparing real runs, also record damage, available resources, player position, time spent on objectives and what players say about the recovery opportunity. A director that always postpones encounters for players with low health may encourage deliberate damage or prolonged waiting. Define a policy for that situation before tuning thresholds.

See Michael Booth's [*The AI Systems of Left 4 Dead*](https://cdn.fastly.steamstatic.com/apps/valve/2009/ai_systems_of_l4d_mike_booth.pdf) for the original presentation published by Valve. The thresholds and traces above are an original teaching example, not the game's implementation.

## Interactive exercise: inspect the director's recovery cycle

Configure enemy lifetime, concurrent capacity and recovery duration. Each tick decrements existing enemy lifetimes and removes expired enemies. Recovery begins when the last enemy expires. The request is evaluated after these changes; a new enemy receives its full configured lifetime.

```play-lab
director-cycle
```

With lifetime four, capacity two and recovery two, request spawns on three consecutive ticks. The first two are accepted; the third is blocked by capacity. Stop requesting until the final enemy expires and observe the recovery interval. Try lifetime one to isolate the recovery ordering. A recovery duration of zero permits immediate replacement. Changing a setting restarts the trace.

This deterministic fixture models lifetime, occupancy and recovery, not spatial spawn eligibility, enemy behavior or measured player pressure. A director still needs those inputs to make useful production decisions.

## Exercise: predict the next request after existing lifetimes advance

The director tool now previews whether a request on the next tick would be accepted, blocked by capacity or blocked by recovery. With lifetime four, capacity two and recovery two, request two spawns. The next request is blocked by capacity.

Continue without requesting until the last enemy expires. The preview accounts for expiry and recovery decrement before evaluating the hypothetical request. It does not advance the trace or create an enemy.

Compare this forecast with the actual next request. In a production system, avoid presenting a deterministic forecast when spatial eligibility or other inputs can change before evaluation.


## Measure how long a deferred intervention remains useful

A fictional encounter director requests an activity at beat one because pressure is low. A protected interaction prevents introducing the activity until beat four. Requests are valid for three beats, including the requesting beat and excluding the expiration beat. A request must also pass the current pressure and world eligibility checks before execution.

| Situation at beat four | Expected result |
|---|---|
| Old request still pending | Discard: expired |
| Pressure low, fresh request permitted, entry clear | Accept one fresh request |
| Pressure high, entry clear | No new request |
| Pressure low, entry occupied | Defer a fresh request under its own lifetime |

A pending request is not a promise that the world will eventually change. An expired request should not accumulate behind a protected activity and then produce an unintended burst. Conversely, expiration need not prohibit a new request if current conditions justify one.

For this fixture, expire old requests before evaluating new ones, retain at most one pending request, and permit at most one accepted intervention per beat. If the game needs a guaranteed authored encounter, give that obligation a separate contract rather than relying on a discretionary pressure request.

Record the reason for the intervention, the reason for any delay, the current eligibility and the actual committed event. See [[Game Design/AI and NPC Behavior Design/AI and World System Integration|world integration]] and [[Game Design/Combat Design/Combat Encounter Pacing|encounter pressure and recovery]].
