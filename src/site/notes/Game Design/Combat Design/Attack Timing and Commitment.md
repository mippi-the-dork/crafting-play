---
{"dg-publish":true,"permalink":"/game-design/combat-design/attack-timing-and-commitment/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working guide to attack phases, timing and interruption rules.

The player presses Attack, sees their character begin a swing and then presses Dodge. What happens? If the attack can always be cancelled, there may be little risk in starting it. If the attack can't ever be cancelled, the player needs to understand the commitment they made.

## Define the phases

| Phase | What happens | Questions to specify |
|---|---|---|
| Startup | The action begins before its effect becomes active. | When is movement or cancellation allowed? |
| Active | The action can apply its effect. | Which targets qualify, and how often? |
| Recovery | The active effect ended, but some action restrictions remain. | When can the next action begin? |

These are common fighting-game terms that can be useful in other combat genres. A projectile may remain active after the character's recovery ends. A sustained beam can have repeated damage pulses. Don't force every ability into a single hit model.

| Interval (ms) | Phase |
|---|---|
| 0 to before 200 | Startup |
| 200 to before 300 | Active |
| 300 to before 650 | Recovery |
| 650 onward | Complete; ordinary next-action eligibility |

The next action remains restricted until completion unless a defined cancel is available.

Use half-open ranges for the example: startup is 0 to just before 200 ms, active is 200 to just before 300 ms, recovery is 300 to just before 650 ms. The total is 650 ms. A hit detected at precisely 300 ms isn't in that active window.

At a fixed 60 simulation steps per second, a 12-step startup lasts 0.2 seconds. A six-step active phase lasts 0.1 seconds. The example's 350 ms recovery is 21 steps. If your simulation isn't fixed at that rate, don't treat rendered frames as simulation time. Be explicit about the clock.

The three phase durations add up to 650 ms. This chart compares their lengths. The interval table above describes their order and exact boundaries.

```mermaid
xychart-beta
    title "Attack phase duration"
    x-axis ["Startup", "Active", "Recovery"]
    y-axis "Milliseconds" 0 --> 400
    bar [200, 100, 350]
```

## Design input and cancellation

Input buffering stores an otherwise early request for a short period so it can execute when legal. Cancelling ends one action early to begin another permitted action. These are distinct. Buffering a dodge doesn't mean the current attack has already been cancelled.

| Rule | Example |
|---|---|
| Buffer | A dodge requested within the final 100 ms of recovery can execute at the next legal moment. |
| Cancel | A hit-confirmed attack may transition into a follow-up during a specified interval. |
| Interrupt | Receiving a certain hit forces a reaction, if the action isn't protected. |
| Armor | An action resists certain interruptions, but may still take damage. |

Define priority when input, hit reactions and cancellation requests arrive together. A player shouldn't be charged twice for a buffered action or execute a stale request long after the situation has changed.

### Calculate the usable opening, not just attack duration

A fictional training target becomes vulnerable at 400 ms and remains vulnerable until just before 900 ms. The player can start an action at 450 ms. Compare two attacks, each with a single instantaneous contact and no interruption.

| Action | Startup | Contact | Total cycle |
|---|---:|---:|---:|
| Quick | 150 ms | 600 ms | 300 ms |
| Heavy | 450 ms | 900 ms | 700 ms |

Quick reaches the target during the opening. Heavy reaches the exact end boundary and fails under this half-open rule. If the target is invulnerable after 900 ms, increasing Heavy's damage does not solve its problem. Starting earlier, changing its startup or extending the opening would change the available decision.

Quick becomes ready again at 750 ms. Starting a second Quick immediately produces contact at 900 ms, also too late. This fixture has room for one Quick hit, not two, even though the opening lasts longer than Quick's complete cycle.

Test the same rules with contact at 899, 900 and 901 ms. If a designer intends the ending boundary to be inclusive instead, document it and update the acceptance cases together. Keep vulnerability and action phases on compatible clocks.

## Test timing in play

The visual swing, collision window and resource cost need to agree. If timing feels wrong, measure input to action start, animation phase and accepted collision events separately. Use [[Game Design/Combat Design/Combat Game Feel\|combat game feel]] and [[Game Design/Combat Design/Hitboxes Hurtboxes and Spatial Combat\|collision]] before changing the animation's speed.

## Exercise

Specify a quick attack and a slower hit with at least one different commitment. Draw the phases, list allowed follow-ups and test requests just before, at and after every boundary. Try the same specification at different rendering rates. The point isn't to prescribe one frame count for all games. It's to make the timing contract clear.

[[Game Design/Camera Movement and Traversal Design/Input Buffering and Forgiving Mechanics\|Input buffering and forgiving mechanics]] provides examples of how to state timing windows, action priorities and consumption rules.

[[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries\|Gameplay timing]] and [[Game Design/Mathematics for Game Designers/Rates Time and Frame Independence\|rates]] help specify the timing rules before testing the actual feel of the attack.

## Keep the animation landmarks and clocks aligned

If an attack resolves contact 200 ms after acceptance and the animation is retimed, first decide whether that contact time follows playback or remains a fixed gameplay landmark. If animation playback doubles, a marker originally at 200 ms could occur at 100 ms. If gameplay still resolves at 200 ms, the pose might suggest an early hit.

Don't assume a marker owns gameplay just because it is easy to author. Make the rule explicit, including interruptions, repeats and changed playback rates. Test with the actual collision and animation pose. See [[Game Design/Camera Movement and Traversal Design/Animation and Gameplay Integration\|Animation and Gameplay Integration]] for the motion contract and [[Game Design/Combat Design/Combat Game Feel\|Combat Game Feel]] for hit stop and feedback clocks.

## Design commitment around the question being asked

Startup, contact and recovery don't have to share the same movement or targeting permissions. A heavy attack could accept directional corrections during startup, lock its direction when active and allow a defensive cancel late in recovery. A fast attack could have no tracking at all.

Suppose two fictional attacks both start at time zero. Quick contacts at 150 ms and is ready again at 400 ms. Heavy contacts at 350 ms and is ready at 850 ms. An enemy becomes dangerous at 500 ms. If defense needs 100 ms to become active, Quick can just fit under an example rule that accepts defense at readiness and resolves protection before a simultaneous hit. Heavy cannot return to defense unless it has an appropriate cancel. If the hit resolves before defense on that update, even Quick may be too late.

| Question | Quick | Heavy |
|---|---:|---:|
| Contact | 150 ms | 350 ms |
| Ready again | 400 ms | 850 ms |
| Earliest defense protection | 500 ms | 950 ms |

This is a deliberately small timing fixture. It isn't a recommended reaction window. Write the tie-breaking rule and test one simulation step before and after the boundary. Include the case where the target moves outside reach during startup and the attack misses.

A hit-confirm cancel is permission conditioned on a successful hit. A whiff cancel is permission even if the attack misses. The difference can make spacing matter, because a miss leaves the player committed. Check block, immunity and trade outcomes rather than treating every collision as a confirm. See [[Game Design/Combat Design/Hitboxes Hurtboxes and Spatial Combat\|contact resolution]], [[Game Design/Camera Movement and Traversal Design/Input Buffering and Forgiving Mechanics\|input buffering]] and [[Game Design/Camera Movement and Traversal Design/Animation and Gameplay Integration\|animation integration]].

## Review one attack across disciplines

Use the fictional Foundry Guard from [[Game Design/Combat Design/Telegraphing and Combat Readability#Read the attack before choosing the defense\|the telegraphing example]]. For one test attack, choose these illustrative timings relative to its accepted start:

| Stage | Interval in seconds |
|---|---|
| Windup | 0.00 to 0.60 |
| Active hit | 0.60 to 0.80 |
| Recovery | 0.80 to 1.30 |

Declare the active interval as at least 0.60 and less than 0.80 seconds in this model. Agree on the spatial hit rule and what happens if the attack is interrupted before the hit. A candidate animation must make the active phase readable. Damage timing should not shift accidentally because one version of the animation was shortened.

Run a test against a stationary target at a known position, then introduce defense and movement. Ask engineering and animation to establish how the actual game synchronizes with the declared timing. Test the supported frame rates and simulation conditions rather than inferring hit results from a video alone.

The values are test inputs, not standards for attack readability. If players can read the attack but the defense is too costly, that is a tuning decision. If the pose communicates a hit outside the declared interval, investigate synchronization. See [[Game Design/Combat Design/Combat Playtesting#Separate recognizing an attack from defending against it\|the combat test]] and [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA#Cover the behavior that matters\|acceptance criteria]].

## Interactive exercise: inspect an attack window

Adjust windup, active window and recovery to examine how the hit interval changes. The inspect time is measured from the accepted start. The active window includes its start and excludes its end.

With the Foundry Guard example, windup is 0.6 seconds, the active window lasts 0.2 seconds and recovery lasts 0.5 seconds. At 0.6 seconds the attack is active. At 0.8 seconds it is recovering. Increase windup to 0.8 seconds and inspect the same two times to see how the boundary moves.

The bar shows timing, not hit geometry or a player's reaction. Compare the intended counterplay with [[Game Design/Combat Design/Telegraphing and Combat Readability#Read the attack before choosing the defense\|the attack readability example]].

```play-lab
attack-timing
```

## Exercise: inspect the boundary, then change the rule

With the default timing fixture, compare inspect times immediately before and at 0.6 seconds, then immediately before and at 0.8 seconds using the available slider increments. Predict the phase before moving the control.

Next increase windup while keeping active duration unchanged. The contact window moves later without becoming longer. Increasing active duration instead extends the interval during which contact may be accepted; it doesn't necessarily give the player more time to recognize the attack.

For a production feature, repeat this exercise with the actual animation and hit debug display. Check the simulation boundary at full precision rather than inferring it from a rounded UI value.


## Specify which clock owns an action request

An attack begins at simulation time zero and becomes ready again at 650 ms. The controller accepts a buffered dodge during the final 100 ms of recovery, including the opening boundary at 550 ms but excluding completion. A request at completion is handled as an ordinary legal action, not a buffered one. For this fixture, the dodge becomes protective 80 ms after it starts; the buffer holds a single request until completion, unless an interruption clears it.

| Dodge request time | Request handling | Earliest protection |
|---:|---|---:|
| 549 ms | Too early; rejected | None from this request |
| 550 ms | Buffered | 730 ms |
| 649 ms | Buffered | 730 ms |
| 650 ms | Ordinary accepted action | 730 ms |
| 651 ms | Ordinary accepted action | 731 ms |

A threat resolving at 729 ms beats every successful request in the table. At 730 ms, the result depends on whether newly active protection or incoming contact resolves first. The example intentionally leaves that ordering as a design decision; specify it before writing the acceptance fixture.

If a hit interrupts the attack at 600 ms, a previously buffered dodge is cleared under these rules. A different project may preserve it, but it must then define when it becomes legal and whether it expires. Don't treat a buffered input as a promise that the requested action will execute regardless of later state.

These numbers describe an integer-millisecond paper model. A fixed-step implementation must map its clock and boundary rules consistently to simulation updates. See [[Game Design/Camera Movement and Traversal Design/Input Buffering and Forgiving Mechanics|input buffering]] and [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries|simulation boundaries]] for the implementation contract.
