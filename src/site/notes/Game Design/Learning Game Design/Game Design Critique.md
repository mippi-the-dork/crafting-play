---
{"dg-publish":true,"permalink":"/game-design/learning-game-design/game-design-critique/","dg-note-properties":{}}
---

> **Status: In Progress.** Original working chapter with practical examples; further review and presentation verification pending.

Critique is the work of examining how a design produces an experience and deciding where it succeeds or falls short. It is different from a recommendation to buy a game, a review of its entertainment value or an account of your personal preferences.

You can dislike a game and recognize that it serves its intended experience well. You can love a game and identify a mechanic that undermines one of its own goals. Both are useful skills for a designer.

## Establish the basis for the critique

Start with the experience the game appears to support. A developer's published design statement can help establish an intended goal, but do not invent private intentions from your own play. If the goal is inferred, state that it is an interpretation.

| Kind of statement | Example |
|---|---|
| Observation | I waited at the doorway until the guard passed. |
| Interpretation | The route encourages waiting for an opening. |
| Evaluation | Waiting may undermine the intended sense of urgency. |
| Hypothesis | The risk of moving is too high relative to the cost of waiting. |
| Proposal | Introduce a consequence for waiting or a safer active route. |

Keep these statements separate. An observation can be accurate even if the interpretation is wrong. A plausible proposal can still damage a useful part of the design.

See [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior|observing behavior]] and [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses|design hypotheses]] to develop this distinction.

## Examine a decision in context

Imagine a stealth game in which a guard follows a predictable route through a corridor. Assume waiting eight seconds guarantees a safe crossing and has no other cost in this fictional example. Moving immediately spends one limited resource that the player may need later.

If the experience is about patience and careful observation, waiting can be exactly the intended solution. If the game promises tense choices under time pressure, guaranteed safe waiting without a meaningful cost may undermine that experience.

Before recommending a change, inspect the conditions elsewhere in the game. A time limit, a moving objective or a later encounter might supply the missing cost. A local mechanic should not be evaluated as if its surrounding systems do not exist.

Use [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs|meaningful decisions]] to examine the alternatives, and [[Game Design/Frameworks & Models/MDA Framework/MDA Framework|MDA]] to trace the relationship between rules, behavior and experience.

## Compare alternatives without treating preference as evidence

Propose at least two changes that address the same problem. A time-sensitive objective changes the cost of waiting. A second crossing route changes the available opportunities. Faster patrols might change both the time cost and the execution demand.

Each proposal has trade-offs. Record the behavior you expect to change, what you want to preserve and the new problem the change might create.

If possible, construct a small fixture. Do not claim that a change would improve the shipped game solely because it works in a simplified test. The fixture can establish whether the proposed relationship exists under its assumptions.

## Exercise: critique one repeated activity

Choose a short activity in a game you understand. Play it with at least two reasonable approaches. Note the rules you can establish, the information available before each decision and the consequences you observe.

Write one thing the design does well, one possible contradiction with its apparent purpose and two alternatives. For each alternative, state an observation that would lead you to reject it. For instance, if the goal is to create urgency, a deadline that still leaves waiting as the cheapest safe approach may not change the decision. If a second crossing route makes the existing route irrelevant, it may remove a useful choice rather than add one.

```
Game and activity:
Stated or inferred experience goal:
Observed behavior and conditions:
Useful part of the current design:
Potential contradiction:
Alternative A and trade-offs:
Alternative B and trade-offs:
Evidence needed:
Limits of the analysis:
```

If you cannot determine why the rule exists, frame a question rather than asserting a failure. Compare your analysis with another person's reading of the same activity. Their preferences need not match yours for the comparison to be useful.

See [[Game Design/Theory/Analysis of Successful Game Designs|design analysis]] for game-theory-oriented case studies and [[Game Design/Game Design Production and Collaboration/Design Reviews and Feedback|design reviews]] for evaluating work within a production team.

For the study path, see [[Game Design/Learning Game Design/Learning Game Design|Learning Game Design]].
