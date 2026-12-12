---
{"dg-publish":true,"permalink":"/game-design/combat-design/boss-design/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working guide to boss encounters, phases and distinctive combat challenges.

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

### Preserve the purpose of a phase transition

Consider a fictional arena boss whose second phase opens a new traversal route. The transition is triggered when integrity first falls to 60 or below. The route is essential because the next phase asks the player to reach a control station on the far side of the arena.

A large hit that crosses several integrity thresholds may skip a phase under some designs. That is acceptable only if the dependencies of the next active phase are satisfied. If the route remains closed because the skipped phase owned the opening event, the player can reach a mechanically invalid encounter.

Separate the encounter's phase from persistent world changes. In this example, opening the route is a required consequence of crossing the first threshold, even if the boss immediately advances to a later phase. Decide whether an intermediate performance must play or can be omitted. The required route change is not optional.

| Starting condition | Test |
|---|---|
| Just above threshold | Ordinary transition opens route. |
| Large accepted hit | Skipped presentation doesn't omit required world changes. |
| Interrupted transition | Next phase cannot require a route that is still unavailable. |
| Checkpoint restored | Route state agrees with active phase. |

Give each phase a clear entry contract: required arena state, valid targets, active threats, player permissions and available recovery routes. On exit, invalidate pending phase-specific events that must no longer resolve. The design is complete when the transition supports play, not when the animation finishes.

## Work from prototypes

Itay Keren's *Boss Up* talk and Ramon Huiskamp's talk about prototyping boss encounters in *Sackboy: A Big Adventure* are useful ways to study the discipline. Try examining what the encounter asks players to do and how it evolves, not just its spectacle.

Start with temporary geometry, cues and the core interaction. Then coordinate the requirements for animation, VFX, sound, environment and cinematics. See [[Game Design/Combat Design/Combat Documentation and Production\|production]].

## Exercise

Design a boss using two attacks players already know and one change to the situation. Specify the phase transitions and two edge cases for each. Test a checkpoint restart, rapid damage, defensive play and a player who doesn't recognize the new rule.

## Give every phase a different question

A phase change should change the situation the player is reading. It doesn't need to add more damage, faster animations and new effects all at once. A new obstacle in the arena can make a familiar attack require a different route.

Imagine a boss that emits a pulse into one of two marked zones. In phase one, the player can easily relocate. In phase two, a moving barrier changes which crossing route is available. In phase three, the barrier stops moving and the player has a short objective window. Each phase asks something different while the pulse retains its learned meaning.

## Verify large hits and transitions

Consider the earlier boss with 100 health and phase thresholds at 60 and 20. Start a test at 70 health and apply 55 damage. Without clamping, health becomes 15 and both thresholds are crossed.

| Policy | Expected result |
|---|---|
| Skip earlier phase | Enter phase 3 at 15 health. |
| Queue both | Resolve phase 2 and then phase 3 according to a defined transition schedule. |
| Clamp to next threshold | Stop at 60, enter phase 2, handle excess damage according to an explicit rule. |

All three can serve a purpose. But a player may feel cheated when a high-damage action produces no visible progress because of a hidden clamp. Communicate invulnerability, transition conditions and any special objective state.

Save and restore the encounter during each phase and immediately before a transition where saving is supported. Test defeat during transition, fast repeated damage and a reset with hazards still present. Work with [[Game Design/Combat Design/Combat Documentation and Production\|production]] and [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|objective state]] to define the outcome once, rather than relying on several independent scripts to agree.

## Make phase transitions repeatable without repeating their rewards

Consider a fictional boss with 100 integrity and thresholds at 60 and 20. Crossing 60 opens a bridge permanently and grants one preparation charge. Crossing 20 activates a final console. The next active phase is selected from the remaining integrity. For this fixture, defeat at zero takes precedence over entering another phase; crossing consequences are still applied once, including the bridge and console changes.

| Accepted damage history | Final integrity | Phase | Bridge | Preparation charges granted | Console |
|---|---:|---|---|---:|---|
| 40 | 60 | 2 | Open | 1 | Inactive |
| 40, 40 | 20 | 3 | Open | 1 | Active |
| 85 | 15 | 3 | Open | 1 | Active |
| 100 | 0 | Defeated | Open | 1 | Active |

The preparation charge is a count of grants, not the player's current inventory. Re-evaluating the phase or restoring a saved state must not grant it again. Keep the one-time transition consequence distinct from the current phase and the presentation of that transition.

A checkpoint may deliberately restart a phase with a new resource allocation. That is a separate policy, not a repeated threshold reward. Document which values are restored and which are reinitialized. Test a save after the charge has been spent, and another after both thresholds have been crossed in one hit.

These rules are one possible boss contract. Another game might suppress the console or preparation reward on defeat, but should explicitly test that policy. The important relationship is that phase selection, required world changes and one-time grants agree.

See [[Game Design/World Design and Environmental Systems/Environmental State and Persistence|environmental persistence]] and [[Game Design/Combat Design/Combat Documentation and Production|combat production]].

## Further reading

- Itay Keren, [*Boss Up: Boss Battle Design Fundamentals and Retrospective*](https://www.gdcvault.com/play/1024921/Boss-Up-), GDC (2018).
- Ramon Huiskamp, [*Designing Bosses For 'Sackboy: A Big Adventure'*](https://www.gdcvault.com/play/1028082/Designing-Bosses-For-Sackboy-A), GDC (2022).
- Adam Noonchester, [*Refining the Rogues Gallery: Building Boss Fights in 'Marvel's Spider-Man 2'*](https://gdcvault.com/play/1034367/), GDC (2024).
