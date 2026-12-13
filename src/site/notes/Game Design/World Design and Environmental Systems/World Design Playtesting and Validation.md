---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/world-design-playtesting-and-validation/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on testing connectivity, progression, pacing and player interpretation.

A world can be technically connected and still be impossible to navigate without a quest marker. Another world can be easy to navigate but have a route that becomes inaccessible after the wrong state change.

Separate these questions before testing.

## Check the model

| Test | What it can establish |
|---|---|
| Graph reachability | A route exists under defined access conditions. |
| State transitions | Actions create allowed changes. |
| Dependency checks | Required goals and recovery routes remain accessible. |
| Weighted route comparison | Costs under the model's assumptions. |
| Content data validation | References and required properties are present. |

==A graph test doesn't establish that the actual level has a usable path.== Follow it with physical traversal, camera, collision and interaction tests.

### Separate reachability from successful navigation

A fictional route test asks participants to reach a station from the dock. There are twenty recorded attempts. In four attempts the player fails to recognize the correct entrance. In three more, the player recognizes the entrance but misunderstands its current access condition. In two more, the player chooses the correct available route but fails a traversal action. The remaining eleven attempts succeed.

| First observed failure | Attempts |
|---|---:|
| Entrance recognition | 4 |
| Access interpretation | 3 |
| Traversal execution | 2 |
| No failure | 11 |

The categories are mutually exclusive by the declared observation procedure. They are illustrative event counts, not twenty independent participants. A player making several attempts may carry the same misunderstanding into each one.

An overall success rate of 55% does not establish which part of the world needs adjustment. A wider ledge might help execution but cannot repair an unreadable entrance. A new directional marker might help recognition without explaining why the gate is closed.

First verify that the requested objective is reachable under the intended initial conditions. Then observe recognition, interpretation and execution separately. Record the actual world state alongside the player's explanation, including whether they intentionally chose an optional detour.

Repeat after changing one relevant cue or rule. Keep movement capabilities and objective instructions constant unless those are the variables being investigated. The purpose is to learn which change addresses the observed failure, not merely to produce a higher completion percentage.

## Observe the player

Ask players to find destinations, return to a familiar region and investigate optional opportunities. Record the following during each task:

- [ ] Wrong turns and recovery attempts.
- [ ] Missed cues.
- [ ] Actual travel time.
- [ ] What the player expected to find.

Different approaches are often valuable information rather than errors.

Test state changes and arrival from several directions. Include a player who skips the optional activities, one who explores extensively and one who returns after a long break. These are test scenarios, not claims about fixed player types.

Use [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior\|observation]], [[Game Design/Camera Movement and Traversal Design/Movement Tuning and Playtesting\|movement playtesting]] and [[Game Design/AI and NPC Behavior Design/AI Playtesting and Verification\|AI testing]]. Nicholas Routhier's GDC 2018 session [*Assassin's Creed Origins: Monitoring and Validation of World Design Data*](https://gdcvault.com/play/1025054/-Assassin-s-Creed-Origins) is further reading on validation at production scale.

## Keep three separate test layers

A player says the lower tunnel isn't working. That could mean the route is logically closed, the collision blocks movement or the player doesn't recognize the entrance. Write tests that distinguish those problems.

| Test layer | Example evidence |
|---|---|
| Data and rules | Pump inactive closes the tunnel. Pump active opens it. |
| Physical implementation | Both directions are traversable with supported movement and camera settings. |
| Player interpretation | Players understand why it was closed and recognize when it opens. |

For a bidirectional route, test both entrances after a state change and after a save reload. Add the cases where the region was unloaded when the change occurred. If the route can close again, test a player on the route at the transition.

An automated reachability check is worthwhile because changes to one world condition can affect several routes. Nicholas Routhier's 2018 GDC presentation [*Assassin's Creed Origins: Monitoring and Validation of World Design Data*](https://gdcvault.com/play/1025054/-Assassin-s-Creed-Origins) discusses using recurring automated checks and reports for world data validation. Use automation to catch data regressions, not to claim that the traversal feels good.

When you run the human playtest, keep the original task wording and record the path, time, missed cues and recovery attempts. See [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|Design Test Fixtures and Regression Checks]], [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior\|Observing Player Behavior]] and [[Game Design/World Design and Environmental Systems/World Design Practice Exercise\|World Design Practice Exercise]].

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].

## Turn a world rule into reproducible tests

Use [[Game Design/World Design and Environmental Systems/World Design Practice Exercise#2. Define state changes\|Tidebreak Basin's state rules]]. Pump activation at the mill opens the mill-gatehouse and gatehouse-beacon connections. The travel costs are abstract units, not seconds.

| Fixture | Action or query | Expected result |
| --- | --- | --- |
| Pump inactive, bridge unrepaired | Find route from dock to beacon | Unreachable |
| Pump inactive, bridge unrepaired | Find route from square to mill | Direct route, cost 2 |
| At mill, pump active | Find route from mill to beacon | Through gatehouse, cost 4 |
| At ridge, bridge repaired | Find route from mill to ridge | Direct bridge, cost 1 |
| At mill after pump activation | Save and restore state | Pump-dependent links remain open |

For graph queries, hold the stated world conditions fixed. This differs from asking whether a player can complete the expedition by performing actions that change those conditions. Include both query types in a regression suite.

Build a graybox test for a valid route. Start at each endpoint and use the supported movement modes. Record blockage, missing collisions, unreadable junctions and camera interference separately. A route that passes the state graph may fail these tests.

Finally, run an observational task without naming the intended route or explaining the pump solution. For example, ask players to reach the beacon and return to the dock. Record whether a closed path is recognized, whether players can infer the pump's role, and how they recover from an incorrect route choice. Don't count a route found through exhaustive wandering as proof that the intended cues are understandable.

### Test report card

```
Fixture and initial world state:
Test layer:
Player task or automated query:
Expected result:
Observed result:
Evidence:
Owner of next investigation:
Retest condition:
```

See [[Game Design/World Design and Environmental Systems/World Streaming and Simulation Boundaries#Specify a failed arrival before specifying the loading effect\|arrival failure fixtures]] for additional tests involving unloaded regions. Record which layers passed instead of marking the entire region as validated after a graph check alone.


## Compare journey fixtures by the conditions they actually cover

A fictional route must work from either entrance, under either of two water conditions, and after either a continuous journey or a save restoration. Treat these as three binary fixture dimensions. There are eight combinations if all combinations are supported.

A small smoke test might use only these four:

| Entrance | Water | Arrival history |
|---|---|---|
| West | Low | Continuous |
| West | High | Restored |
| East | Low | Restored |
| East | High | Continuous |

Every pair of dimensions occurs in all four possible combinations. But the suite never tests East, High, Restored together. A stale access marker that appears only under that combination could pass the smoke test.

Add the missing combination as a targeted regression once that dependency is identified. For this small fixture, running all eight combinations may be simpler than maintaining a reduced suite. For a larger world, choose coverage based on plausible interactions, criticality and actual supported states. Exclude impossible combinations only with a documented reason.

Record the fixture dimensions alongside the expected access, physical traversal and communication outcomes. A coverage count establishes which conditions were exercised, not that any participant understood the resulting route. See [[Game Design/World Design and Environmental Systems/World Streaming and Simulation Boundaries|boundary behavior]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks|regression coverage]].
