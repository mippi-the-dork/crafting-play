---
{"dg-publish":true,"permalink":"/game-design/puzzle-design/puzzle-difficulty-and-sequencing/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on difficulty, knowledge dependencies and ordering puzzles.

Two puzzles take the same number of moves to solve. One has two obvious choices at every step. The other has six objects that can each be manipulated in different ways. The shortest path length is the same, but the player has a very different problem to work out. [[Game Design/Procedural Content Design/Procedural Pacing and Difficulty\|Procedural pacing]] considers how variable sequences can preserve the intended demands.

Difficulty isn't a single number.

## Identify the source of challenge

| Variable | What it changes |
|---|---|
| Number of relevant rules | What the player needs to understand and combine. |
| Branching factor | How many legal choices are available at a state. |
| Depth | How far ahead the player may need to plan. |
| Information availability | How easily the player can discover and interpret evidence. |
| Execution precision | How accurately or quickly the player must perform an action. |
| Error cost | How much work is lost after a wrong choice. |

Increasing one of these may change the nature of the puzzle rather than just make it harder. An extra object that serves no purpose can increase visual scanning without increasing meaningful reasoning.

## Order by knowledge dependencies

Suppose puzzle A introduces switches, B introduces movable weights and C requires a weight on a switch. If C is mandatory, make both concepts available first. That doesn't mean A must always precede B. Design a dependency diagram to separate required knowledge from preferred order.

A branch can allow the player to work on another puzzle when stuck, but it can also allow them to reach a challenge before learning its rule. Decide whether the later puzzle is self-contained or depends on an earlier lesson, then support the route structure accordingly.

| Puzzle | Required knowledge | Intended new idea |
|---|---|---|
| A | Basic interaction | Switch changes a gate. |
| B | Moving objects | Weight holds down a plate. |
| C | A and B | Persistent activation can replace a second participant. |
| D | C | One activation must end before another begins. |

The GameFlow model from Penelope Sweetser and Peta Wyeth (2005) distinguishes challenge, skill, control, goals and feedback as factors to examine. Its initial evaluation used expert reviews of two real-time strategy games, so treat it as a lens for discussing these puzzle problems, not a validated puzzle difficulty formula.

Don't rank puzzles by how quickly you solve them. You already know the answer. Test first-time players, note which knowledge is missing and record whether they can make progress without a hint. Inspect difficulty separately from frustration caused by unclear feedback.

See [[Game Design/Level and Encounter Design/Spatial Pacing and Intensity\|Spatial Pacing and Intensity]], [[Game Design/Level and Encounter Design/Critical Paths and Optional Exploration\|Critical Paths and Optional Exploration]] and [[Game Design/Puzzle Design/Puzzle Playtesting\|Puzzle Playtesting]].

## A nine-action solution can hide different reasoning demands

[[Game Design/Puzzle Design/Puzzle Design Practice Exercise\|Switchyard Nine]]'s generated switch locations all have a nine-action minimum, but the number of shortest sequences is not identical. Players still need to discover which gates depend on which mode and decide when to collect each seal.

Instead of using the shortest path length as a difficulty rating, record the knowledge dependencies, opportunities to recover and decisions that appear plausible to a new player. An extra move along an obvious corridor can extend the solution without requiring more thought. A single switch with several changing connections might create a meaningful planning problem.

Try ordering the variants by the evidence available from the starting position. If a player can see the relevant switch and gate relationship in one layout but not another, that can affect the learning curve without changing the underlying graph.

See [[Game Design/Puzzle Design/Puzzle Design Practice Exercise\|Puzzle Design Practice Exercise]] and [[Game Design/Puzzle Design/Puzzle Playtesting\|Puzzle Playtesting]].

## Check learning prerequisites on every route

If two branches teach different mechanics, a later puzzle that combines them must account for players who only visited one branch. Mark each idea as required, optional or available in the later puzzle itself. Don't assume the player learned it just because a room exists.

```mermaid
flowchart TD
A["Start"] --> B["Power limit"]
    A --> C["Read machine"]
    B --> D["Combine both"]
    C --> D
```

Neither branch alone supplies both prerequisites in this example. Place the missing teaching opportunity before the combined challenge or make the final room teach it.

For example, a mandatory door needs knowledge of a shared power limit and a way to read an inactive machine. A branch that only teaches the second idea isn't enough on its own. Provide the first idea on the required route or make the final room itself teach it. Test arrival from each branch with first-time players. See [[Game Design/Core Mechanics and Systems Design/Player Learning and Mental Models\|Player Learning and Mental Models]] and [[Game Design/Level and Encounter Design/Teaching Mechanics Through Level Design\|Teaching Mechanics Through Level Design]].

## Verify knowledge after a branch rejoins

Imagine an introductory area where the player chooses either a raised walkway or the service tunnels. The walkway teaches that powered gates close when power is removed. The tunnels teach that a battery can be moved between sockets. A final puzzle requires both ideas.

Instead of requiring every player to visit both branches, include a short optional practice interaction near the final room. The missing idea needs to be discoverable from either route. Give experienced players a reason to bypass the practice if they already understand the relationship.

| Arrival | Prior lesson | Still needed |
|---|---|---|
| Walkway only | Power-dependent gates | Move a battery |
| Tunnels only | Move a battery | Power-dependent gates |
| Both branches | Both ideas | Combine them |
| Skip or checkpoint | Unknown | Both ideas available locally |

The final room could begin with an accessible spare socket beside a gate and a safe place to try moving the battery. This teaches the missing relationship without solving the combined puzzle. The test is whether a player arriving from either branch can predict the gate's response before attempting the required combination.

If the player presses the switch repeatedly because the gate's feedback is unclear, repeating the tutorial may not solve the problem. Use [[Game Design/Puzzle Design/Puzzle Clue Design and Information\|Puzzle Clue Design and Information]] to diagnose the evidence at the decision point.

## Separate knowledge prerequisites from physical prerequisites

In the branch example, a player can complete the walkway or tunnels without understanding the lesson. Visiting both rooms proves neither concept was learned. Record whether the required evidence was encountered, whether the player predicted the result correctly and whether the interaction worked.

Make a small transfer test near the final puzzle. A spare socket powers a gate while the battery is connected. A second socket is available and neither requires permanent commitment. Ask what will happen to the first gate when the battery is moved. This tests both concepts without requiring the final route to be revealed.

If a player cannot discover the second socket, investigate the layout before concluding that they can't combine the rules. If they predict the first gate will remain open, investigate the feedback or the prior lesson. Use [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding|predictions before action]] to distinguish the two cases.


## Compare planning demands with execution length

Two puzzles use the same movement rules. The first has one corridor requiring twelve moves. The second has a six-move solution, but at a junction the player must choose which of two resources to preserve for a later gate.

The longer puzzle requires more actions, but the shorter puzzle may require more planning. That distinction matters when arranging a difficulty progression.

| Dimension | Corridor puzzle | Resource puzzle |
|---|---|---|
| Minimum movement actions | 12 | 6 |
| Relevant route choices | None | At least one |
| Need to anticipate later state | Low | Potentially important |
| Cost of a wrong commitment | Depends on reset | Depends on resource recovery |

These descriptions are hypotheses about the authored demands, not measured difficulty ratings.

When introducing a new rule, consider reducing unrelated execution work so the player can concentrate on its consequences. Later puzzles can combine previously understood rules without necessarily increasing the number of moves.

A mastery challenge may deliberately limit action count. In that case, a shortest-path model helps establish the lower bound, but it doesn't tell you how readily players recognize that route.

Ask players to explain their plan at a useful decision point. Compare their understanding with the number of actions they actually take. See [[Game Design/Puzzle Design/Puzzle Design Practice Exercise|Switchyard Nine]] and [[Game Design/Puzzle Design/Teaching Puzzle Mechanics|teaching mechanics]].

## Further reading

- Penelope Sweetser and Peta Wyeth, [*GameFlow: A Model for Evaluating Player Enjoyment in Games*](https://doi.org/10.1145/1077246.1077253) (2005).

## Verify that optional lesson routes preserve the opportunity to learn

A level has two optional lesson rooms. Room A demonstrates a persistent latch, and room B demonstrates a movable battery. A later mandatory puzzle needs both concepts. Before its entrance, the player may have visited neither room, either room or both rooms.

Assume visits make the relevant lesson available but do not prove that the player understood it. A local practice station can demonstrate either concept independently without revealing the mandatory puzzle's solution.

| Prior lessons available | Missing teaching opportunities | Minimum additional demonstrations |
|---|---|---:|
| Neither | Latch and battery | 2 |
| A only | Battery | 1 |
| B only | Latch | 1 |
| Both | None | 0 |

A policy that disables the local practice station whenever the player has visited any lesson room leaves two of the four arrival profiles without an opportunity to learn a required concept. Keeping both demonstrations independently available covers all four profiles, even if the player chooses not to use them.

The number of additional demonstrations is a property of this teaching inventory, not a measure of difficulty. A single well-designed combined demonstration might teach both concepts, but that would be a different teaching contract.

Record the concepts each mandatory puzzle requires, the evidence each route offers, and the availability of local practice after checkpoints or skips. Keep that record distinct from player comprehension. Players who already know the mechanic may reasonably skip a demonstration; players who visited it may still need help.

See [[Game Design/Puzzle Design/Teaching Puzzle Mechanics|teaching mechanics]] and [[Game Design/Level and Encounter Design/Critical Paths and Optional Exploration|optional route design]].
