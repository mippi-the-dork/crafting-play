---
{"dg-publish":true,"permalink":"/game-design/combat-design/boss-design/","dg-note-properties":{}}
---

> **Status: Under Review.** Working guide to boss encounters, phases and distinctive combat challenges.

A boss with three times the health of an ordinary enemy doesn't automatically create a more interesting encounter. If the player learns everything they need in the first ten seconds, the rest may be repetition.

A boss is a distinctive encounter that emphasizes a particular opponent, threat or situation. It can test established skills, change the context in which those skills work, teach a new rule or advance the story. It doesn't have to be a health-based duel.

## Establish what makes the encounter different

| Purpose | Example approach |
|---|---|
| Test mastery | Combine familiar threats in a demanding but readable sequence. |
| Test adaptation | Introduce a new interaction using established actions. |
| Create a narrative moment | Change the objective in response to a story event. |
| Develop a unique space | Make movement and positioning central to the fight. |
| Provide a contrast | Slow a fast game down, or create a brief burst of unusual pressure. |

If the encounter removes the player's entire toolkit for a one-off mechanic, ask whether that change is worth the teaching and production cost. A unique action can be appropriate when it serves the experience. It doesn't have to replace the rules players have spent the game learning.

## Plan phases as changes in the situation

A phase is a period of the encounter governed by a particular set of conditions or behaviors. A health threshold is one way to trigger a transition. Other possibilities include time, defeated supports, a completed objective or changes in the arena.

| Phase | Design intent | Transition |
|---|---|---|
| 1 | Establish a familiar cue and response. | Boss health reaches or passes 60. |
| 2 | Add an area hazard that changes positioning. | Boss health reaches or passes 20. |
| 3 | Combine established pressure in a shorter final sequence. | Boss defeated or objective resolved. |

These are hypothetical thresholds for a boss with 100 starting health. Specify what happens if a large hit crosses both thresholds or reaches zero. Does the boss skip an intermediate phase, queue a transition or clamp damage at a threshold? Each option has a different effect on player expectations and production.

Define transition safety, pending attacks, checkpoint behavior and whether the boss can be damaged during transitions. A cinematic should not leave an invisible attack resolving unless that is intended and clearly delivered.

## Work from prototypes

Itay Keren's *Boss Up* talk and Ramon Huiskamp's talk about prototyping boss encounters in *Sackboy: A Big Adventure* are useful ways to study the discipline. Try examining what the encounter asks players to do and how it evolves, not just its spectacle.

Start with temporary geometry, cues and the core interaction. Then coordinate the requirements for animation, VFX, sound, environment and cinematics. See [[Game Design/Combat Design/Combat Documentation and Production\|production]].

## Exercise

Design a boss using two attacks players already know and one change to the situation. Specify the phase transitions and two edge cases for each. Test a checkpoint restart, rapid damage, defensive play and a player who doesn't recognize the new rule.

## Further reading

- Itay Keren, *Boss Up: Boss Battle Design Fundamentals and Retrospective*, GDC (2018).
- Ramon Huiskamp, *Designing Bosses For 'Sackboy: A Big Adventure'*, GDC (2022).
- Adam Noonchester, *Refining the Rogues Gallery: Building Boss Fights in 'Marvel's Spider-Man 2'*, GDC presentation.
