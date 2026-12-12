---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/ai-simulation-and-performance-budgets/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on defining acceptable agent detail and behavior at scale.

A city has two hundred visible and distant residents. Fully evaluating every decision on every simulation update may be unnecessary. But reducing detail can cause visible changes or break consequences players care about.

## Separate simulation detail from visual detail

| Agent condition | Possible policy |
|---|---|
| Engaged with player | Detailed sensing, decision and action execution. |
| Nearby but inactive | Less frequent decisions until a relevant event occurs. |
| Distant | Abstract schedule or selected events with persistent facts. |
| Unloaded | Preserve identity and required state, reconstruct when needed. |

These are examples, not recommended rates. The appropriate budget depends on platform, agent count, gameplay, code and other systems.

Work with engineering to measure costs and select suitable update policies. Design owns which behavior must stay reliable. If a fast player reaches a distant agent before it is fully updated, make sure interaction is ready or a valid fallback exists.

### Compare average demand with burst demand

Use a simplified scheduling fixture with 120 agents. Each requests one query every six simulation updates. If all agents share the same schedule phase, one update receives 120 requests followed by five updates with none. If the requests are evenly distributed across six phases, each update receives 20.

```mermaid
xychart-beta
    title "Queries per update"
    x-axis [1, 2, 3, 4, 5, 6]
    y-axis "Requests" 0 --> 120
    line [120, 0, 0, 0, 0, 0]
    line [20, 20, 20, 20, 20, 20]
```

Both schedules average 20 requests per update. Their peak request counts differ by a factor of six. The chart compares demand, not measured CPU time. Queries can vary in cost, and threading or shared caches can affect how that demand translates to frame performance.

Staggering routine work can reduce bursts, but some events need an immediate response. A forced disable should not wait several updates merely because a routine decision query is assigned to a later phase. Establish which work can be deferred and what maximum delay is acceptable for the intended behavior.

Test new agents joining, regions becoming active and large numbers of agents changing fidelity simultaneously. Have engineering profile representative builds before treating the query count as a production performance budget.

## Make fidelity changes safe

An agent that stops simulating while holding a shared reservation can leave another character waiting forever. Release or persist claims according to a defined policy. If a distant event changes a quest, record the result even if no animation played.

Test high population, rapid travel, changes in simulation detail and load restoration. Compare the player's experience, not just frame time. See [[Game Design/World Design and Environmental Systems/World Streaming and Simulation Boundaries\|streaming]] and [[Game Design/AI and NPC Behavior Design/AI Authoring and Debugging\|debugging]].

## Define a transition between simulation tiers

A distant guard may advance through a schedule without running the same perception and movement queries as a nearby guard. When the player arrives, agree on where the guard should appear, which facts are preserved and what happens if the expected route is blocked.

| Rule | Example expectation |
|---|---|
| Persistent facts | A disabled guard stays disabled. |
| Time-dependent facts | A scheduled shift advances according to the defined world clock. |
| Transient facts | A recent sound expires under a documented timing rule. |
| Physical placement | Restore at a legal position, not inside a locked door. |

Don't assume that two simulation tiers are equivalent merely because the NPC ends up in the same location. Lost information or a skipped interaction can change a quest. Make a test that moves the player across the transition threshold twice while a guard is carrying a relevant object. Compare the resulting state with a run that stays nearby. Use [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles\|state lifecycles]] and [[Game Design/Technical Game Design/Game State Across Saves and Sessions\|persistence]] to decide which differences are intentional.


For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].

## Estimate query demand before measuring actual cost

Suppose 40 nearby agents each perform 10 perception queries per second. Another 160 distant agents perform two each per second. Together that's 400 + 320 = 720 queries per second. If all 200 ran at 10 per second, the count would be 2,000.

| Policy | Nearby queries/s | Distant queries/s | Total |
|---|---:|---:|---:|
| All detailed | 400 | 1600 | 2000 |
| Split detail | 400 | 320 | 720 |

```mermaid
xychart-beta
    title "Query count by policy"
    x-axis ["All detailed", "Split detail"]
    y-axis "Queries/s" 0 --> 2000
    bar [2000, 720]
```

The counts include both nearby and distant queries. These are model outputs, not measured frame costs.

> [!note] Query count is not CPU time
> The split reduces query count by 64% in this example. It doesn't establish a 64% improvement in CPU time. Query costs vary with the scene, agent state, implementation and what other work the agents perform. A costly navigation search and a cheap cached fact check shouldn't be treated as equivalent operations.

## Budget spikes and transitions

At 60 frames per second, a frame has about 16.7 ms. That isn't an AI budget. It's the time available for producing a frame, and which work fits within it depends on the game's threading and actual bottlenecks. Work with engineering to allocate and profile the AI work.

If every nearby agent updates on the same frame, an otherwise reasonable average query rate can produce spikes. Staggering some updates may help, but check the resulting delay before the agent reacts to the player. Critical events may need a different update policy from routine evaluation.

Test a dense crowd, a sudden alarm and the player rapidly entering a previously quiet region. Log the number of detailed agents, decisions, expensive queries and worst-case frame costs. Review gameplay behavior at the tier boundaries as well as performance. See [[Game Design/Technical Game Design/Performance-Aware Gameplay Design\|Performance-Aware Gameplay Design]] and [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries\|Gameplay Timing and Simulation Boundaries]].

## Interactive exercise: compare sensing cost and responsiveness

Assume every agent performs one query per regularly scheduled sample. A player travels at constant speed across a detection boundary, with detection occurring immediately at the next sample.

```play-lab
sensor-frequency
```

120 agents at 10 Hz produce 1,200 queries per second. A player moving at six meters per second can travel up to 0.6 meters during the ideal sampling delay. Doubling the frequency doubles query demand and halves that bound. These counts are not measured runtime costs. Scheduling stalls, occlusion, query processing and movement changes can alter actual detection. Profile representative content with engineering.

## Exercise: trade sample frequency for population

Compare 120 agents at 10 Hz with 60 agents at 20 Hz in the existing sensing exercise. Both configurations request 1,200 samples per second. At six meters per second, the ideal travel bound falls from 0.6 m to 0.3 m in the second configuration.

If the scene still needs 120 agents, consider assigning 60 nearby agents 20 Hz and 60 distant agents 5 Hz. This requests 1,500 samples per second, not 1,200. A mixed schedule must account for every tier.

The interactive fixture represents one uniform population. Calculate mixed populations separately by summing agent count multiplied by frequency for each tier. The result is a query count, not milliseconds of CPU time.

Test whether agents change tier before the player can exploit a slow response. A nearby threat entering a fast tier may still carry a stale observation until a fresh query completes. Define whether a tier transition requests an immediate sample and measure any resulting burst.


## Budget the work caused by changing simulation tier

Consider 60 agents promoted to a higher-detail tier on the same update. Routine work already consumes 20 queries per update. The agreed illustrative limit is 40 queries per update, and each promoted agent needs one additional initialization query. Assume all queries count equally toward this request limit; this is not a CPU-time model.

| Promotion policy | Additional queries on successive updates | Peak total requests |
|---|---|---:|
| Initialize everyone immediately | 60, 0, 0 | 80 |
| Initialize at most 20 per update | 20, 20, 20 | 40 |
| Initialize at most 10 per update | 10, 10, 10, 10, 10, 10 | 30 |

The second policy finishes initialization on the third update, and the third finishes on the sixth. If every newly nearby agent must support a critical interaction by the end of the second update, neither bounded policy satisfies that requirement for all 60 agents. The team needs a different budget, earlier promotion, a smaller critical subset or a valid interaction fallback.

Specify readiness separately from tier membership. An agent can be assigned to a higher tier without having completed the work necessary to provide its intended behavior. Define which interactions must wait and which urgent events bypass ordinary scheduling.

Profile the actual transition burst with engineering. Query counts do not establish frame time or whether parallel execution is safe. See [[Game Design/Technical Game Design/Performance-Aware Gameplay Design|performance-aware design]] and [[Game Design/AI and NPC Behavior Design/AI Perception and Awareness|sensing latency]].
