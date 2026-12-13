---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/procedural-pacing-and-difficulty/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on shaping the order, spacing and intensity of generated activities.

Two generated levels contain the same four encounters and the same amount of ammunition. One spaces the battles apart and lets players recover. The other places all four fights back to back. Their resource totals are equal, but their demands on the player are different.

Pacing depends on sequence.

## Think beyond an overall budget

A generator can assign a rough pressure value to each module. That value is a design estimate, not a measurement of a player's stress. Track how those values combine over parts of the route.

Consider the following two sequences, using a hypothetical pressure scale from 0 to 4.

| Step | Route A | Route B |
|---|---:|---:|
| Entry | 1 | 1 |
| Encounter 1 | 4 | 4 |
| Next section | 0 | 4 |
| Next section | 4 | 0 |
| Exit | 1 | 1 |
| Total | 10 | 10 |

If the intent is to prevent two consecutive high-pressure sections, Route B violates the rule despite having the same total. A sliding window is one way to evaluate neighboring steps, such as limiting the sum of each pair to five. In this example Route A passes and Route B doesn't.

```mermaid
xychart-beta
    title "Pressure by module"
    x-axis "Module" [1, 2, 3, 4, 5]
    y-axis "Estimated pressure" 0 --> 4
    bar [1, 4, 0, 4, 1]
    line [1, 4, 4, 0, 1]
```

Bars are Route A and the line is Route B. Each position is a module, not elapsed time. The adjoining peaks of Route B violate the pair limit.

### Count sequences that preserve a continuous opening

Consider four distinct high-pressure modules H1 through H4 and two distinct recovery modules R1 and R2. For this fixture, ignore the identity differences and examine only the pattern of high-pressure and recovery positions. Every pattern contains four H positions and two R positions, and all have equal total authored pressure.

There are 15 patterns because choosing two recovery positions among six determines the remaining positions. Require that no more than two high-pressure modules occur consecutively. Six patterns meet that requirement.

| Pattern | Longest high-pressure run | Accepted? |
|---|---:|---|
| H H R H H R | 2 | Yes |
| H R H R H H | 2 | Yes |
| H H H R H R | 3 | No |
| R R H H H H | 4 | No |

To reproduce the count, distribute the four H positions among the three gaps before, between and after the two R positions. Each gap can contain zero, one or two H positions. The accepted gap lengths are the three permutations of (2, 2, 0) and the three permutations of (2, 1, 1). This gives six accepted patterns out of fifteen, or 40%.

The rule constrains ordering rather than overall difficulty. It does not establish how long the player experiences any particular run. A short high-pressure module and a long one might share the same classification. If duration is important, include a time or activity estimate in the constraint.

Recovery also needs to be useful. A module labeled R may be unable to provide a recovery opportunity if threats follow the player into it or the required action takes longer than the available interval. Validate the module's entry and exit conditions rather than assuming its category alone guarantees the experience.

Compare the accepted patterns in a playable fixture. The goal is to preserve useful changes in pressure while keeping enough sequence variation to support the intended activity.

## Preserve opportunities for recovery

A low-pressure section can give players time to inspect equipment, plan or simply breathe. It doesn't have to feel empty. Consider what players can actually do there and whether threats can follow them into the space.

Difficulty may depend on equipment, knowledge, enemy composition, geometry and execution. A generator can adjust its selections using known player capabilities or a chosen difficulty setting. Be careful about using poor performance as automatic evidence that someone wants an easier experience. Test the adaptation and communicate it where appropriate.

Design an intended range of outcomes, not just an average. Check the worst combinations, unusually long sequences and situations where several individually acceptable pieces compound the challenge.

Use [[Game Design/Combat Design/Combat Encounter Pacing\|Combat Encounter Pacing]], [[Game Design/Level and Encounter Design/Spatial Pacing and Intensity\|Spatial Pacing and Intensity]], [[Game Design/Puzzle Design/Puzzle Difficulty and Sequencing\|Puzzle Difficulty and Sequencing]] and [[Game Design/Procedural Content Design/Generation Validation and Repair\|Generation Validation and Repair]].

[[Game Design/World Design and Environmental Systems/World Pacing and Travel\|World pacing]] applies pacing to larger travel and recovery intervals, while [[Game Design/AI and NPC Behavior Design/AI Directors and Encounter Pacing\|directors]] coordinate encounter opportunities.

## Check the recovery gap, not just the pressure total

A generated route has three high-pressure modules and one recovery module. The designer wants at least one low-pressure section between any two high-pressure modules. With only one recovery module, this is impossible if no other sections can act as recovery.

A higher number of generation attempts won't fix the conflict. The authoring tool should either identify the incompatible requirements or return a readable failure after its bounded search.

If the planner adds two recovery modules, the rule can be satisfied with a high, low, high, low, high sequence. That doesn't prove players actually have time to recover. A roaming enemy may follow them into the quiet section, or they may sprint through it.

Treat pressure and recovery as authored constraints, then measure actual resource state and travel time. See [[Game Design/World Design and Environmental Systems/World Pacing and Travel\|World Pacing and Travel]] and [[Game Design/Combat Design/Combat Encounter Pacing\|Combat Encounter Pacing]].

## Compare sequence rules with recovery time

Suppose a generator places three high-pressure modules (H, pressure 4) and two low-pressure modules (L, pressure 0). Every arrangement has total pressure 12. There are ten unique arrangements of these two module types.

Apply a rolling two-module pressure limit of five.

For estimated module pressures $p_i$, require

$$
p_i+p_{i+1}\leq 5
$$

for every adjacent pair $i$ in the sequence.

| Sequence | Highest adjacent sum | Accepted |
| --- | ---: | --- |
| HHLLH | 8 | No |
| HLHHL | 8 | No |
| HLHLH | 4 | Yes |

Only HLHLH passes for this inventory. The limit prevents consecutive high-pressure modules, but doesn't specify how much time the player has to recover.

Give each L module a duration of twelve seconds. If the design requires at least eight uninterrupted seconds of recovery between high-pressure modules, the sequence passes under the assumption that the L modules contain no additional pressure. Change each L duration to five seconds and the same arrangement fails the recovery rule.

This is a structural test, not a validated model of player stress. A low-pressure encounter may still require attention, navigation or resource management that prevents meaningful recovery.

### Generator test worksheet

```
Available modules and counts:
Pressure model and assumptions:
Rolling window and maximum:
Minimum uninterrupted recovery:
Authored moments and placement constraints:
Number of candidates and accepted candidates:
Fallback when no sequence passes:
```

Enumerate all ten arrangements in the exercise, then decrease the number of L modules to one. With three H modules and only one L, no arrangement passes. Decide whether to regenerate the inventory, insert an approved recovery module or use an authored sequence. Don't relax the rule without making that decision visible to the designer.

Use [[Game Design/Procedural Content Design/Procedural Mission Design#Revalidate a mission after the world changes\|mission revalidation]] to separate valid mission bindings from valid pacing. In playtests, record actual gaps between demanding events rather than assuming every module takes its planned duration.

## Test pacing across module boundaries after the route is assembled

A generator constructs a route using four distinct activity modules. Each module has a short internal schedule of pressure and recovery. H represents one second of high pressure, and R represents one second of uninterrupted recovery. There are no overlapping activities in this paper model.

| Module | Internal schedule |
|---|---|
| A | H H R |
| B | R H H |
| C | H R R |
| D | R R H |

Each module independently respects a limit of two consecutive high-pressure seconds. The designer requires the assembled route to obey the same limit. Each module must appear once.

| Route | Longest continuous H interval | Accepted? |
|---|---:|---|
| A, B, C, D | 3 s | No |
| A, C, B, D | 2 s | Yes |
| B, A, C, D | 4 s | No |

Of the 24 possible orderings, eight preserve the two-second limit. The route can fail even though every individual module passes its own test.

A generator can store each module's leading and trailing pressure runs alongside its maximum internal run. When joining two modules, compare the trailing run of the first with the leading run of the second. For this fixture the combined boundary must not exceed two seconds. For a more general generator, a module containing no recovery must carry the accumulated run forward; otherwise the constraint can be violated across three or more modules.

This is a timing contract, not a universal difficulty model. It assumes deterministic durations and exclusive pressure states. If players can rush through recovery or carry threats into the next module, test the actual uninterrupted interval rather than relying on the schedule.

Use [[Game Design/Procedural Content Design/Authored Moments in Procedural Experiences|protected transitions]] and [[Game Design/World Design and Environmental Systems/World Pacing and Travel|world pacing]] to decide which cross-module conditions must remain intact.
