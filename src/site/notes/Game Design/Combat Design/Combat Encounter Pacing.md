---
{"dg-publish":true,"permalink":"/game-design/combat-design/combat-encounter-pacing/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working guide to changes in intensity during and between fights.

A combat encounter can have a high damage rate but little tension if the player has already found a safe routine. A single uncertain opening may create more tension than ten enemies performing the same attack. When encounter selection varies, [[Game Design/Procedural Content Design/Procedural Pacing and Difficulty\|procedural pacing]] considers both the total threat estimate and the order of encounters.

Combat pacing is how threats, action opportunities, information and recovery change over time. It operates during a fight, across a level and over a longer gameplay session.

## Separate intensity from enemy count

| Variable | Possible effect |
|---|---|
| Attack frequency | More frequent response decisions. |
| Concurrent threats | More competing priorities. |
| Cue visibility | Easier or harder recognition of incoming pressure. |
| Resource availability | Changes willingness to commit or recover. |
| Spatial access | Changes escape, positioning and attack opportunities. |
| Recovery opportunities | Changes when players can reassess and prepare. |

Changing two variables at once can produce a very different encounter. Increasing enemy attack frequency and restricting movement might remove the response windows a player used earlier.

## Map the sequence

A hypothetical encounter could begin with one threat, introduce a second that encourages movement, give the player time to recover and then change the objective. The details depend on how long each action takes and where the player is when the next event occurs.

Avoid assuming that every player reaches the next moment at the same time. Consider triggers based on state rather than a fixed timeline when they make the encounter more reliable. A wave that spawns at ten seconds may overlap with the previous wave for a struggling player, yet leave an experienced player waiting.

### Measure openings by the action they support

Two fictional encounter schedules each contain six safe seconds within a twelve-second interval. Schedule A provides one uninterrupted six-second opening. Schedule B provides three two-second openings separated by danger. Assume the player can begin a recovery action only while safe and that the entire action must finish before danger resumes. A successful recovery takes three seconds, with no persistent progress from interrupted attempts.

| Schedule | Total safe time | Longest opening | Recovery possible? |
|---|---:|---:|---|
| A | 6 s | 6 s | Yes |
| B | 6 s | 2 s | No |

The safe time is identical but its usefulness differs. Even a two-second opening may permit a quick attack, relocation or a moment to interpret a new cue. The three-second recovery has no legal window in B.

```mermaid
xychart-beta
    title "Continuous safe time per opening"
    x-axis ["A1", "B1", "B2", "B3"]
    y-axis "Seconds" 0 --> 6
    bar [6, 2, 2, 2]
```

A1 belongs to schedule A and the other three samples belong to schedule B. This chart compares opening lengths, not their chronological positions. If your game requires recovery, test the longest usable interval as well as total downtime. If recovery can be interrupted and resumed, specify whether progress persists and what that changes about the player's choices.

The same method applies to reading a new enemy, completing an interaction and moving to a safe position. Avoid calling an interval a rest period solely because no new enemy spawns during it.

## Build and release pressure

An opening isn't necessarily a pause in the action. It can be a moment when an enemy commits to something and the player has enough freedom to act. Recovery can be a safe position, a short period of low pressure, a replenishment opportunity or access to a new route.

Decide what that recovery is meant to restore. Health, stamina, attention and confidence aren't interchangeable. A player may have full health but still need time to understand the situation.

Tom Cole, Paul Cairns and Marco Gillies' [*Emotional and Functional Challenge in Core and Avant-garde Games*](https://research.uca.ac.uk/4117/) (2015) distinguishes kinds of challenge discussed in game reviews. That's a useful reminder that the emotional demand of a fight isn't the same as its mechanical demand. Don't infer a causal relationship or a universal intensity curve from their qualitative analysis.

## Exercise

Map an encounter across six beats. Mark threats, safe actions, resources and significant information. Then test a fast player, a cautious player and someone learning the rules. Does the encounter still provide usable openings at different speeds?

See [[Game Design/Level and Encounter Design/Spatial Pacing and Intensity\|spatial pacing]], [[Game Design/Narrative and Quest Design/Narrative Pacing\|narrative pacing]] and [[Game Design/Combat Design/Enemy Group Composition\|composition]] for other ways the sequence can change.

## Treat intensity as an observation, not a number of enemies

Two players enter the same fight. One quickly clears the first threat, leaving a long wait for the next wave. The other is still defending when the second wave begins. A fixed schedule makes those experiences very different.

Imagine an encounter with reinforcement at 10 s, or when the first group is defeated, depending on the variant. Compare the two versions for first-group clears at 6, 10 and 14 s.

| Clear time | Fixed timer at 10 s | State-triggered immediately on clear |
|---:|---|---|
| 6 s | 4 s wait | No wait |
| 10 s | Same time | Same time |
| 14 s | 4 s overlap | No overlap |

Neither is universally better. The overlap might be part of the pressure, or it could create threats that remove every response. The wait might offer recovery, or make the player feel that the game has stopped.

A hybrid could allow a short recovery after the clear but enforce a minimum interval between waves. Specify the trigger, fallback and any cap on concurrent threats. If the objective is survival, a timer may be the intended challenge.

Sketch intensity as expected moments of pressure, opportunity and recovery, then mark actual encounter events underneath it. Avoid interpreting your sketch as measured player emotion. Use [[Game Design/AI and NPC Behavior Design/AI Directors and Encounter Pacing\|director rules]] and [[Game Design/Level and Encounter Design/Encounter Design and Composition\|encounter design]] to adjust scheduling and spatial conditions.

## Separate combat pressure from a difficult judgment

A designer may want the player to regret pulling a trigger, but the combat encounter requires attention to ammunition, aim, damage and incoming attacks. There may be no opportunity to interpret the situation before the act. That's a pacing problem if the judgment is important to the design.

Try moving the decision before the next wave, or give the player enough room to act without also defending against a new threat. Test both versions. Cole, Cairns and Gillies' 2015 study identifies emotional and functional challenge in critics' accounts of games. The finding gives us a question to investigate, not a rule that mechanics and emotion can't coexist. The [[Game Design/Core Mechanics and Systems Design/Emotional and Functional Challenge\|Last Ferry exercise]] shows how to compare the demands separately.

## Compare wave triggers in a spreadsheet

[Download the encounter wave scheduling workbook (.xlsx)](/downloads/encounter-wave-timing.xlsx). Open it in Excel or import it into Google Sheets through File > Import > Upload. Edit the green cells to compare fixed, clear-based and hybrid triggers without replacing the formulas.

### Build the sheet yourself

Use columns A through E for clear time, fixed spawn time, clear-based spawn time, signed gap for the fixed trigger and signed gap for the clear trigger. Put 6, 10 and 14 in A2:A4, and 10 in B2:B4. Enter these formulas in row 2 and fill down.

| Cell | Formula |
|---|---|
| C2 | `=A2` |
| D2 | `=B2-A2` |
| E2 | `=C2-A2` |

Positive gaps mean waiting after clearing a wave. Negative gaps mean the new wave starts while the old wave is still active. The fixed trigger yields 4, 0 and -4 seconds. The clear trigger yields zero for all three. This assumes no other requirements or spawn delay.

To compare all three policies without replacing a formula, add hybrid spawn (s) in F1 and hybrid gap (s) in G1. Put recovery time (s) in A7 and 2 in B7.

| Cell | Formula |
|---|---|
| F2 | `=MAX(B2,A2+$B$7)` |
| G2 | `=F2-A2` |

Fill F2:G2 down through row 4. With a fixed spawn of 10 seconds, the hybrid gaps are 4, 2 and 2 seconds. The supplied workbook also checks for missing or negative inputs.

> [!TIP] Test the slow clear
> Change the third clear time to 18 seconds. Compare the overlap from the fixed trigger with the recovery time from the hybrid trigger. Decide which risk fits the encounter's intended pressure. Compare recovery time rather than judging only the total encounter duration.

## Interactive exercise: compare wave triggers

Adjust the clear time while holding the fixed spawn time constant. Compare the gap between the first wave ending and the next beginning under three trigger policies. Negative values mean overlap; positive values mean recovery. The hybrid policy waits until both the scheduled time and the minimum recovery have passed.

```play-lab
wave-trigger
```

Try a clear time of 14 seconds, a fixed spawn at 10 and minimum recovery of two. The fixed trigger overlaps by four seconds; the hybrid gives two seconds of recovery. Then try clearing in six seconds. This model measures timing, not experienced intensity. Test enemy combinations and useful recovery actions separately.

## Exercise: compare timestamps with recovery gaps

The wave tool reports each policy's next-wave timestamp and its signed gap separately. With clear time 14, scheduled time 10 and recovery 2, fixed begins at 10 (four seconds of overlap), on-clear begins at 14 (zero gap), and hybrid begins at 16 (two seconds of recovery).

Change clear time to six. Fixed and hybrid both begin at ten, leaving four seconds of recovery; on-clear starts at six. The hybrid policy guarantees at least the specified recovery, not exactly that duration.

The timeline shows trigger positions, not the second wave's lifetime. Use [[Game Design/Level and Encounter Design/Spatial Pacing and Intensity|spatial pacing]] to investigate whether the player can actually recover during the gap.

## Measure recovery from the end of actual pressure

Return to the hybrid wave trigger. A group is defeated at second 10, but its last persistent field remains dangerous until second 13. The next wave has a scheduled earliest start of second 11 and the designer wants at least two uninterrupted seconds without danger before it begins.

| Trigger policy | Next wave starts | Gap after field expires |
|---|---:|---:|
| Fixed at scheduled time | 11 s | -2 s |
| Hybrid based on group defeat | 12 s | -1 s |
| Hybrid based on pressure ending | 15 s | 2 s |

The defeat-based hybrid guarantees two seconds after the group is defeated, not after its effects expire. The third policy instead uses the later of group defeat and field expiration as the recovery anchor.

This fixture assumes no other pressure, immediate next-wave danger and a safe player position once the field expires. In a playable encounter, the end of a field may not be the start of useful recovery if the player is still moving out of danger, completing a committed action or dealing with another enemy.

Define the conditions that start the recovery clock. Decide what happens if a new threat interrupts the recovery: restart the interval, pause it or continue counting according to the encounter's intent. Also establish a fallback if a persistent effect can remain indefinitely. A scheduler that waits for a condition that cannot become true may stop the encounter entirely.

Record enemy defeat time, last dangerous effect time, player recovery eligibility and next threat time separately. Use [[Game Design/Combat Design/Enemy Group Composition|group pressure]] and [[Game Design/Level and Encounter Design/Spatial Pacing and Intensity|spatial pacing]] to investigate the usable interval rather than assuming that a wave-clear event guarantees it.

## Further reading

- Tom Cole, Paul Cairns and Marco Gillies, [*Emotional and Functional Challenge in Core and Avant-garde Games*](https://research.uca.ac.uk/4117/) (2015).
- Michael Barclay, Sam Howels and Pete Ellis, [*Creating Conflict: Combat Design for AAA Action Games*](https://www.gdcvault.com/play/1023791/Creating-Conflict-Combat-Design-for), GDC Europe (2016).

[[Game Design/AI and NPC Behavior Design/AI Directors and Encounter Pacing\|AI directors]] covers pacing decisions above the level of a single enemy.
