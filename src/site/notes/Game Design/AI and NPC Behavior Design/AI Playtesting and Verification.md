---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/ai-playtesting-and-verification/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on testing agent decisions, execution and player interpretation.

A guard never spots the player. That could be correct because the player hid successfully, or the guard's sight might be broken. Testing only the resulting win or loss won't explain the difference.

## Test rules separately

| Test type | Example |
|---|---|
| Decision | Visible confirmed target takes priority over a sound. |
| Execution | Move action reports failure if the destination becomes unreachable. |
| Memory | Agent retains last-seen position, not hidden current player position. |
| Interruption | Disabled agent releases its reservation. |
| Integration | Opening a gate updates route eligibility for the appropriate agents. |
| Scale | Many agents can operate under the agreed simulation constraints. |

Script stimuli and expected decisions for logic tests. Use build tests for actual movement, collision, perception and animation. Use a controlled seed where randomness matters, but also test varied seeds and conditions.

## Watch the player's interpretation

Observe whether the agent's cues convey what it is doing. A correctly implemented search can feel unfair if the player cannot tell that the guard heard a disturbance. An ally that follows every rule may still distract from play.

Ask about the player's expectation before describing the internal system. Test several geometry configurations and roles, including non-combat activities. Use [[Game Design/Playtesting Iteration and Evidence/Playtesting Iteration and Evidence\|playtesting and evidence]] for investigation methods.

Malte Skarupke's *Automated AI Testing: Simple tests will save you time* in the 2021 online edition of *Game AI Pro* is further reading. The [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Practice Exercise\|Gatehouse Watch]] exercise provides a small testable decision model rather than a full NPC implementation.

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].

[[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|Fixtures]] help repeat a decision test before observing real gameplay. [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries\|Timing contracts]] identify which step owns a transition.

## Keep the decision test from depending on movement

A guard hears a sound, selects Investigate and requests movement. You can test that decision with synthetic sensory inputs without loading a level. Then separately test the movement action in a controlled environment and finally test the connected behavior in the actual encounter.

| Test | Input | Pass condition |
|---|---|---|
| Logic | Sound at mill, no sight | Investigate mill |
| Memory | Sight lost, continuation remains | Search last-known location |
| Execution | Valid destination and route | Reach within declared tolerance |
| Interruption | Agent disabled during movement | Cancel action and release claims |
| Integration | Destination becomes blocked | Defined failure or fallback |
| Experience | Player sees and hears the guard | Player can identify the opportunity to hide |

The first five can produce explicit expected results. The last requires observing the player. An AI that passes every automated test can still make an encounter boring or confusing.

## Test invariants as well as specific traces

An invariant is a rule that should always hold. A disabled guard never initiates a new attack. A one-slot object never has two accepted owners. A sound never becomes confirmed sight just because both occurred at the same coordinates.

Enumerate reachable states when the rule space is small, as in [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Practice Exercise\|Gatehouse Watch]]. For large systems, combine targeted tests with varied scenarios and controlled randomness. Retest interrupted actions, simultaneous events and missing dependencies.

Use [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|Design Test Fixtures and Regression Checks]] to create fixtures the team can rerun when tuning changes. Then use [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior\|Observing Player Behavior]] to distinguish a technically correct response from a good player experience.

## Test one creature behavior in two layouts

For the proposed blocked-lure behavior in [[Game Design/AI and NPC Behavior Design/AI and World System Integration#Coordinate a lure with the environment\|the environment integration example]], establish a known starting position, reachable destination and creature response before inviting players to test it.

| Fixture | Expected observation |
|---|---|
| Clear route | Grazer investigates the sound normally |
| Obstacle with a valid alternate route | Grazer follows a valid route |
| No path to the source | Grazer reaches the approved fallback or reports a defined failure |
| Lure removed | Grazer transitions according to the approved end rule |

Write the fallback and end rule with AI design and engineering before testing. Failing to find a path is not automatically a bad behavior. Getting stuck forever when the approved rule calls for recovery is a reproducible issue.

Then watch players. Do they understand that the creature cannot reach the lure, or believe the tool did nothing? The gameplay behavior might be correct, while the player-facing investigation cue is missing. That belongs in a shared review with the relevant disciplines. See [[Game Design/AI and NPC Behavior Design/AI and World System Integration#Coordinate a lure with the environment\|the shared assumptions]] and [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes#Copy-ready diagnosis worksheet\|the diagnosis worksheet]].
