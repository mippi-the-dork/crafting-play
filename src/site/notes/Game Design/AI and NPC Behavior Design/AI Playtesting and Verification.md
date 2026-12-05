---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/ai-playtesting-and-verification/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on testing agent decisions, execution and player interpretation.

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

Malte Skarupke's *Automated AI Testing: Simple tests will save you time* in the 2021 online edition of *Game AI Pro* is further reading. The [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Practicum\|Gatehouse Watch]] exercise provides a small testable decision model rather than a full NPC implementation.

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].

[[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|Fixtures]] help repeat a decision test before observing real gameplay. [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries\|Timing contracts]] identify which step owns a transition.
