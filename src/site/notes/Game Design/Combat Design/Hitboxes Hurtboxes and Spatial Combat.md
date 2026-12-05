---
{"dg-publish":true,"permalink":"/game-design/combat-design/hitboxes-hurtboxes-and-spatial-combat/","dg-note-properties":{}}
---

> **Status: Under Review.** Working guide to spatial combat rules and the relationship between collision and presentation.

The player swings at an enemy who appears to be within reach, but nothing happens. On the next attempt, the attack lands from farther away. Before increasing attack range, find out what the game actually checks.

A hitbox is a region used to detect an attack's potential contact. A hurtbox is a region that can receive that contact. The names and underlying collision implementations vary between games. Some systems use sweeps, ray tests, volumes or target eligibility checks rather than literal boxes.

## Specify the spatial contract

| Property | What to decide |
|---|---|
| Origin | Weapon, character, projectile or another reference point. |
| Shape | Region or trace used for detection, including width or radius. |
| Active interval | When the test runs and when an effect may be applied. |
| Target eligibility | Team, state, invulnerability, target type and other conditions. |
| Contact limits | Once per target per attack, repeated at intervals, or another rule. |
| Obstruction | What geometry or other objects can stop or modify the effect. |

Collision and damage aren't the same thing. A contact may produce a block, a deflection, an immune response or no valid hit. Define the distinction before adding hit reactions.

## Make reach match the action

A hypothetical attack reaches 2 meters from its origin. A target's center is 2.4 meters away and its hurt region extends 0.5 meters toward the attacker. Under a simple aligned distance model, the nearest point is 1.9 meters away. Contact is possible even though the target's center is beyond the attack range.

A center-distance check would produce a different result. A three-dimensional sweep with intervening geometry may also behave differently. Decide which abstraction supports the game, then make the animation and targeting feedback agree with it.

The attacker may move during an attack. If a fast weapon passes through a target between discrete collision samples, work with engineering on an appropriate detection method. A swept test is one way to consider movement between samples. It isn't a complete solution to every collision or network timing problem.

## Control movement and facing

If an attack tracks a moving target, specify how long it tracks, how far it can rotate and when it commits to a direction. An enemy that can rotate its entire attack at the last moment may invalidate the player's earlier positioning decision.

Consider camera perspective, vertical differences, narrow geometry and multiple targets. Use [[Game Design/Level and Encounter Design/Spatial Metrics and Gameplay Geometry\|spatial metrics]] to make rooms and combat distances compatible.

## Test the boundaries

- Target just inside, on and outside the intended reach.
- Attack while moving and while facing away.
- Obstructed and unobstructed contact.
- Several hurt regions on the same actor.
- A target entering the area after the active interval.
- A target that becomes invulnerable during the interval.

The accepted hit event should specify which attack and target were involved. It should not apply damage twice just because two hurt regions registered contact, unless multiple contacts are intended. See [[Game Design/Combat Design/Combat Documentation and Production\|combat documentation]].

## Exercise

Create a test room with marked distances and three target shapes. Record successful contacts for the same action at different positions. Compare the detection result with what the animation looks like. Adjust the rule or presentation based on which one fails to support the intended reach.

Check the [[Game Design/Camera Movement and Traversal Design/Camera Collision and Occlusion\|camera collision and occlusion]] rules separately from character collision and attack tests.

[[Game Design/Mathematics for Game Designers/Geometry Bounds and Intersection Tests\|Geometry and intersection tests]] develops the shape calculations. [[Game Design/Design Tooling and Data-Driven Design/Gameplay Debug Visualization\|Debug visualization]] helps compare the actual hit test with the intended volume.
