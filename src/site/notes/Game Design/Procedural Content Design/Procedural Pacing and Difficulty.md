---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/procedural-pacing-and-difficulty/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on shaping the order, spacing and intensity of generated activities.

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
