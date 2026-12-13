---
{"dg-publish":true,"permalink":"/game-design/puzzle-design/systemic-and-physics-based-puzzles/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on puzzles built from reusable rules, simulated behavior and combinations of mechanics.

Give the player a rope, a pulley and a movable platform. A scripted puzzle might have one accepted attachment point that starts a canned animation. A systemic puzzle might let them attach the rope to any valid point and work with the resulting forces.

Both approaches can support an interesting problem. They have different production costs.

## Define the behavior players can rely on

Systemic design uses shared rules that apply across objects and situations. Physics-based puzzles rely on simulated effects such as motion, collision or force. A puzzle can be systemic without simulating realistic physics.

| Rule | Design question |
|---|---|
| Carry and place | Which objects can be moved, stacked or attached? |
| Force | How strongly does a push move objects of different mass? |
| Contact | What counts as touching, supporting or activating another object? |
| State change | Does heat, water or an electrical connection change a material? |
| Persistence | Which object states survive leaving and returning? |

A physical result can be difficult to repeat. If an object settles differently after two similar inputs, distinguish an intended sensitivity to skill from an unwanted dependence on frame timing or simulation instability. Work with engineering to identify tolerances and test relevant hardware and performance conditions.

## Compose rules to create new problems

Start with a principle, such as heavier objects resisting the same push more than lighter ones under the same conditions. Create a puzzle that teaches it, then combine it with a second principle, such as a slope or a moving support.

What does the combination reveal? If all it does is make the previous solution take longer, consider changing the layout. Let the designer discover unusual interactions during prototyping before committing to a long content schedule.

The more reusable the interactions are, the harder it can be to predict every legal combination. Decide which game states should be accepted as success. A machine that works using a different arrangement could be a great solution, not a bug.

Use [[Game Design/Core Mechanics and Systems Design/Systemic Design and Emergence\|Systemic Design and Emergence]], [[Game Design/Puzzle Design/Unintended Solutions and Puzzle Exploits\|Unintended Solutions and Puzzle Exploits]] and [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|Mechanic Specifications and System Validation]].

## Define success as a result rather than a specific object

A pressure plate requires a combined load of at least 10 gameplay weight units. Two blocks weigh 6 units each and another weighs 3. If the plate accepts summed weight from eligible objects, the pair of heavy blocks succeeds. One heavy block and the light block provide 9 and fail.

| Arrangement | Combined load | Activated? |
|---|---:|---|
| One heavy block | 6 | No |
| Heavy and light | 9 | No |
| Two heavy blocks | 12 | Yes |

If the design allows shared objects to activate the plate, don't reject a different valid arrangement just because the level designer expected the player to use one particular crate. If weight is counted through a stack, specify that rule rather than assuming the contact model provides it.

Test boundary values, stacked objects, objects falling on the plate and duplicate contact notifications. Decide how long the required load must remain stable before the gate responds if bouncing causes flickering.

See [[Game Design/World Design and Environmental Systems/Systemic Environmental Interactions\|Systemic Environmental Interactions]] and [[Game Design/Puzzle Design/Unintended Solutions and Puzzle Exploits\|Unintended Solutions and Puzzle Exploits]].

## Accept different methods when the required result holds

Build a pressure platform that powers a gate when its supported load reaches at least ten mass units. The load must stay at or above ten for 0.5 uninterrupted seconds. The level contains three movable objects: one crate of mass six and two weights of mass four each. Use authored mass values independent of visual size.

The intended solution combines the crate and one weight. A player may stack them on each other instead of positioning them side by side. If the platform supports their combined load and the objects remain stable, both arrangements satisfy the same rule.

| Supported load | Outcome |
|---|---|
| Single crate: 6 | Insufficient |
| Two weights: 8 | Insufficient |
| Crate plus weight: 10 | Valid if stable |
| All three: 14 | Valid if stable |
| Brief impact exceeds 10 | Not sufficient by itself |

A collision impulse isn't the same quantity as a supported mass. Engineering and design must agree how the game determines which objects are contributing load. A bouncing crate may produce a large contact force, but the gate shouldn't open from that alone if the puzzle is meant to teach accumulated supported mass.

```mermaid
%%{init: {"flowchart":{"nodeSpacing":12,"rankSpacing":25,"padding":8}}}%%
flowchart TD
    A[Read load] --> B{At least 10?}
    B -->|No| C[Reset timer]
    B -->|Yes| D[Update timer]
    D --> E{Held 0.5 s?}
    E -->|Yes| F[Open gate]
    E -->|No| G[Wait]
```

Repeat the evaluation until success. Specify whether the gate remains open after the condition is lost. For this exercise, it latches open after success. Before success, reducing the supported load below ten resets the timer. After success, moving the weights shouldn't revoke completion or grant another reward.

Test an alternate legal arrangement, a bouncing object, an object partially supported by nearby geometry and removal during the last frame of the hold. Test at supported simulation rates and with small placement differences. Give players a recovery route if an essential object falls outside the puzzle space.

Patrick Traynor's [*System-Centric Puzzle Design in 'Patrick's Parabox'*](https://gdcvault.com/play/1034267/System-Centric-Puzzle-Design-in) (GDC 2024) is a developer talk about deriving puzzle challenges from reusable rules. The pressure platform is an original worked example.

### Check stability and identity separately

For the 0.5-second platform example, consider a paper evaluation of continuous supported-load intervals. The gate starts closed. Each interval is long enough to be measured exactly in this model.

| Supported load and duration | Result |
|---|---|
| 10 for 0.49 s | Closed |
| 10 for 0.50 s | Latched |
| 10 for 0.30 s, then 6, then 10 for 0.30 s | Closed |
| 14 for 0.50 s, then 0 | Remains latched |

Two qualifying intervals separated by a load below the threshold don't add together. They are not 0.6 uninterrupted seconds. The last result shows why the completed state differs from the hold condition.

Count the crate and each eligible weight once. Two contact notifications from the same weight must not turn its contribution from four into eight. Use an identity-based test fixture, not just a total-load fixture. A real implementation may need to account for partial support, settling behavior and discrete simulation updates. This paper test doesn't specify a physics solver or establish frame-rate independence.

See [[Game Design/Puzzle Design/Puzzle Failure Recovery and Reset|reset behavior]] and [[Game Design/Puzzle Design/Puzzle Accessibility|equivalent feedback]] for communicating the interruption and latch.

## Establish a tolerance around the intended physical result

A puzzle requires a beam to align with a receiver. The ideal angle is 30 degrees. Requiring exactly that floating-point value can make an apparently correct arrangement fail, especially when the player adjusts the reflector with continuous controls.

Suppose the fictional rule accepts angular error of at most two degrees around the target. For this limited angle range, the accepted interval is 28 through 32 degrees inclusive.

| Reflector angle | Absolute error | Accepted? |
|---:|---:|---|
| 27.9° | 2.1° | No |
| 28° | 2° | Yes |
| 30° | 0° | Yes |
| 32° | 2° | Yes |
| 32.1° | 2.1° | No |

The tolerance should correspond to the intended precision challenge and the information the player receives. A snapping control might deliberately make exact alignment easy. A free rotation control may require a wider acceptance region or more informative feedback.

The example assumes angles near 30 degrees. A general angular comparison needs to account for wrapping: 359 degrees and 1 degree are two degrees apart along the shortest circular direction, not 358.

If the receiver must remain aligned for a duration, define what happens when the beam briefly leaves the accepted region. A continuous hold, an accumulating timer and a latched completion are different contracts.

Test boundary values and representative control increments. Don't use the paper tolerance as proof of physics or floating-point behavior in the engine. See [[Game Design/Mathematics for Game Designers/Trigonometry Angles and Circles|angles]] and [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries|timing]].

## Separate activation hysteresis from permanent completion

A reusable platform controls a gate using an authored supported-load value. Unlike the earlier latched platform, this gate can close again. It opens at ten units or more and closes below eight units. Between eight and ten, it retains its previous state. Assume instantaneous evaluation and no hold timer for this fixture.

| Load | Gate initially closed | Gate initially open |
|---:|---|---|
| 7 | Closed | Closed |
| 8 | Closed | Open |
| 9 | Closed | Open |
| 10 | Open | Open |

The separation between the opening and closing thresholds is hysteresis. It can prevent rapid switching when the measured load fluctuates near ten. Starting closed, the sequence 10, 9, 10, 8, 7 opens the gate on the first sample and closes it on the last. A single threshold of ten would produce four state changes over the same sequence.

This choice changes the puzzle's rules, not just its visual polish. A player can maintain an already-open gate with nine units even though nine cannot open a closed gate. If the intended challenge requires ten units throughout traversal, this policy changes that requirement. Communicate the difference or choose another stabilization method.

Separate transient activation from durable objective completion. Test both initial gate states and both exact thresholds, then test the actual measurement and feedback at supported simulation rates. See [[Game Design/Puzzle Design/Puzzle Clue Design and Information|state information]] and [[Game Design/Puzzle Design/Puzzle Failure Recovery and Reset|recovery contracts]].
