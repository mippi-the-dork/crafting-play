---
{"dg-publish":true,"permalink":"/game-design/puzzle-design/reasoning-discovery-and-experimentation/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on how players develop and revise their understanding during puzzles.

A player notices that a powered object changes its behavior near a metal surface. They move it closer, see a stronger effect and try another surface. Each action gives them information, even if it hasn't brought them closer to the exit.

That's useful experimentation.

## What kind of thinking are we asking for?

Deduction involves drawing a conclusion that must follow from the available premises, assuming the premises are true. Induction involves using observed cases to form a general expectation that might be wrong. Abduction involves choosing a plausible explanation for something observed. Games regularly mix these forms of reasoning.

| Player behavior | Example |
|---|---|
| Recognize a pattern | Notice which symbols appear together. |
| Deduce a restriction | Eliminate a location because it violates a known rule. |
| Form a hypothesis | Suspect the lever changes all gates, not just the nearest one. |
| Experiment | Flip the lever and compare gate states. |
| Plan | Work backward from the exit to decide which object to move first. |

When feedback is weak, players can perform the right experiment and learn the wrong lesson. If a gate opens at the same moment an enemy dies, the player might conclude the death opened the gate even if it was a timer. Control the conditions of early demonstrations.

## Make wrong ideas testable

Suppose a light is activated by pressure rather than proximity. A player might initially believe it activates when they approach. Provide a movable object they can leave on the plate and a safe position from which to watch the light. Now they can test both ideas.

Avoid building a puzzle where the only way to distinguish two plausible theories requires replaying a ten-minute section. Cheap experiments let players pursue their own ideas. Longer consequences can be interesting when planning and commitment are intended, but the game needs to communicate the risk.

A blind guess can succeed. Don't use completion alone as evidence of understanding. Present a second puzzle with the same rule in a different arrangement and watch whether the player can apply it without repeating the first route from memory.

Use [[Game Design/Puzzle Design/Puzzle Clue Design and Information\|Puzzle Clue Design and Information]], [[Game Design/Puzzle Design/Puzzle Failure Recovery and Reset\|Puzzle Failure Recovery and Reset]] and [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior\|Observing Player Behavior]] to examine what the player actually learned.

## Let players distinguish two plausible rules

A switch changes a group of gates. In the first layout the player only sees one nearby gate when operating it. They may reasonably assume the switch affects only that gate.

Place a second gate in view during a safe demonstration, or give both gates a shared symbol and readable state feedback. The player can now test whether the rule is local or applies to the whole group.

In a second layout, put the affected gate elsewhere. Observe whether players operate the switch when they reach that gate or conclude they need another control. This tests whether they learned the general relationship.

Avoid adding an unrelated state change during the demonstration. If a timer opens a third gate at the same moment, players may associate that gate with the switch too.

See [[Game Design/Puzzle Design/Teaching Puzzle Mechanics\|Teaching Puzzle Mechanics]] and [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]].

## Exercise: find a test that distinguishes two explanations

A light turns on when the player stands on a plate. It might be activated by the player's proximity to the plate, or by eligible mass on the plate. In this separate paper example, the proximity rule would activate the light whenever the player is inside a marked region. The load rule would activate it whenever an eligible object or the player is on the plate.

| Situation | Proximity rule | Load rule |
|---|---|---|
| Player on plate | On | On |
| Player beside plate, inside region | On | Off |
| Crate on plate, player outside region | Off | On |

The first observation supports both explanations. The other two distinguish them. Give the player a safe way to test the relationship rather than explaining the rule immediately after the first success.

Keep the feedback visible when the player moves away. If the light disappears behind the camera, the experiment might be legal but the evidence isn't available. See [[Game Design/Puzzle Design/Teaching Puzzle Mechanics|Teaching Puzzle Mechanics]] and [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding|prediction tests]].

## Give observation and prediction a place in the loop

Emmanuel Guardiola's 2016 gameplay activity model distinguishes actions with direct game representation from perceptual and cognitive activities that may not appear as an input. Searching and making a plan can be part of gameplay even when no button is pressed.

When reviewing a puzzle trace, record how long the player had a view of the relevant information and what they did next. A pause might be reasoning, confusion or distraction. You can't identify which from the pause alone.

Use the prediction cases in [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding\|Testing Player Understanding]] to investigate an explanation without assuming that every moment spent outside an input is wasted.

Reference: Guardiola, Emmanuel. [*The Gameplay Loop: a Player Activity Model for Game Design and Analysis*](https://doi.org/10.1145/3001773.3001791). ACE, 2016, Methodology for a Gameplay Loop.

## Design an experiment that changes one relevant fact

A puzzle contains a door and two switches. The player suspects that both switches must be on. Another plausible explanation is that only the second switch matters.

Starting with both switches off, turning both on and seeing the door open does not distinguish the explanations. Both predict that result.

| A | B | Both required | Only B required |
|---|---|---|---|
| Off | Off | Closed | Closed |
| On | Off | Closed | Closed |
| Off | On | Closed | Open |
| On | On | Open | Open |

The third row provides a discriminating experiment. It is useful because the competing explanations predict different outcomes.

Make that experiment possible without requiring the player to reset a large amount of unrelated progress. If switch states cannot be inspected or the door closes too quickly to observe, the player may have to guess despite the underlying rule being deterministic.

This does not mean every puzzle should expose an explicit truth table. The designer can use the table to ensure that the available interactions let players investigate the rule. The actual presentation can remain spatial, physical or narrative.

Record the player's prediction before the experiment and their interpretation afterward. A correct action alone does not reveal whether they understood the rule.

See [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses|competing explanations]] and [[Game Design/Puzzle Design/Puzzle Playtesting|puzzle playtesting]].

## Exercise: avoid testing two changed conditions at once

A player suspects that a door opens because a nearby lamp is lit. Their first successful attempt also places a weight on a pressure plate. Both explanations remain possible.

Keep the lamp lit while removing the weight, then restore the weight and extinguish the lamp. Record the resulting door state in each case. A rule requiring both conditions differs from a rule requiring either; testing just the original successful arrangement cannot distinguish them.

If the experiment cannot be repeated because the door latches open, provide a separate test fixture or observable evidence of its triggering condition. The design need not expose its implementation, but it should support the intended investigation.

## Compare experiments by the explanations they can eliminate

A door has three switches. A player considers three possible rules: the door opens when A is on, when B is on, or when both A and B are on. Switch C is decorative in this example. Assume the player already observed the door open with all three switches on.

| Test setting (A, B, C) | A required | B required | A and B required |
|---|---|---|---|
| On, On, Off | Open | Open | Open |
| On, Off, On | Open | Closed | Closed |
| Off, On, On | Closed | Open | Closed |

The first test changes a visible control but cannot distinguish any of the three explanations. The second can establish the A-only rule if the door opens. If the door stays closed, the third separates the remaining explanations.

Under these deliberately restricted hypotheses, at most two discriminating tests are needed to identify the rule. One binary observation cannot distinguish all three possible explanations in every case. Other hypotheses may exist in an actual game, and a player may not have formed these three in the first place.

Let players observe the door after each change, and ensure that the result belongs to the current setting rather than a previous latched state. An experiment should yield interpretable evidence even when it does not advance the objective. See [[Game Design/Puzzle Design/Puzzle Clue Design and Information|information design]] and [[Game Design/Puzzle Design/Puzzle Failure Recovery and Reset|experiment recovery]].
