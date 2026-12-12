---
{"dg-publish":true,"permalink":"/game-design/combat-design/hitboxes-hurtboxes-and-spatial-combat/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working guide to spatial combat rules and the relationship between collision and presentation.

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

A contact test identifies a possible hit, not a guaranteed damage event. The simplified trace separates geometry, eligibility and the authoritative effect.

```mermaid
flowchart TD
    A["Attack active"] --> B{"Shape contacts target?"}
    B -->|No| X["No hit"]
    B -->|Yes| C{"Eligible and unobstructed?"}
    C -->|No| X
    C -->|Yes| D{"Contact limit allows?"}
    D -->|No| X
    D -->|Yes| E["Resolve and confirm effect"]
```

## Make reach match the action

A hypothetical attack reaches 2 meters from its origin. A target's center is 2.4 meters away and its hurt region extends 0.5 meters toward the attacker. Under a simple aligned distance model, the nearest point is 1.9 meters away. Contact is possible even though the target's center is beyond the attack range.

A center-distance check would produce a different result. A three-dimensional sweep with intervening geometry may also behave differently. Decide which abstraction supports the game, then make the animation and targeting feedback agree with it.

The attacker may move during an attack. If a fast weapon passes through a target between discrete collision samples, work with engineering on an appropriate detection method. A swept test is one way to consider movement between samples. It isn't a complete solution to every collision or network timing problem.

### Separate candidate regions from target identity

Consider a fictional sweep with an effect of three integrity damage and a limit of one accepted hit per target per action. Target A has two overlapping hurt regions and target B has one. Both are valid and unobstructed. Three candidate contacts are reported during the active interval, but the expected result is six total damage: three to A and three to B.

A different attack could have a single shared contact budget for the entire action. Under that rule only one target receives the effect. Specify which target wins when contacts are simultaneous, rather than relying on the order in which a collision query happens to return them.

| Contact policy | A damage | B damage |
|---|---:|---:|
| One per target | 3 | 3 |
| One total, A selected first | 3 | 0 |

For the second policy, establish a stable selection rule, such as a declared target priority followed by a stable tie-break. If A is ineligible, decide whether B may receive the effect. Rejected candidates should not consume a budget unless the rules intentionally say so.

Ask engineering to expose the candidate contact list and accepted effect list separately. If a target takes six damage instead of three, the designer can identify a contact-budget defect without changing the attack's damage or shape. Test contact order permutations, repeated overlaps and a target destroyed during resolution.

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

## Review contact while the pose changes

Capture the collision shape and the rendered pose during startup, contact, recovery and transitions. If the weapon extends during a blend but its gameplay shape remains attached to the old position, the attacking player and target may read different threats. A rapidly moving hitbox may also pass through a small target between samples if the implementation only tests discrete overlaps. Work with engineering on appropriate sweeps or other detection methods.

Make the intended reach independent of incidental cosmetic animation where appropriate, but keep the visual contact understandable. Test crouched, airborne and interrupted targets, as well as the edge of the collision volumes. See [[Game Design/Camera Movement and Traversal Design/Animation and Gameplay Integration\|Animation and Gameplay Integration]] and [[Game Design/Combat Design/Combat Game Feel\|Combat Game Feel]].

## Track candidate contact separately from accepted contact

An attack's trace may touch the same large enemy during five simulation updates, or overlap two hurt regions on the same actor. If the intended rule is one hit per target per action, neither case should multiply damage.

Record the action instance, the candidate region or actor, the eligibility result and the reason an effect was accepted or rejected. The whole attack can have one contact budget, or an individual budget for each target. Those produce different outcomes in crowds.

| Fixture | Expected under one hit per target |
|---|---|
| One target overlaps for five ticks | One accepted hit |
| Two regions on one target overlap together | One accepted hit |
| Two different eligible targets overlap | One accepted hit on each |
| New action begins on same target | Can hit again |
| Target blocked by geometry | No accepted hit if obstruction rules deny it |

Whether a blocked hit consumes the contact budget is a separate decision. State it explicitly so an overlapping attack doesn't try again on every update until the guard happens to drop.

## Test the gap between samples

In a simple one-dimensional fixture, a narrow attack region moves from x = 0 to x = 1 between two updates. A target occupies x = 0.45 to 0.55. Point samples at the endpoints both miss, but a sweep covering the interval detects a candidate. The actual game may use different shapes, rotation, moving targets and multiple substeps.

Use this test to examine detection behavior with engineering rather than simply inflating reach. See [[Game Design/Mathematics for Game Designers/Geometry Bounds and Intersection Tests\|geometry]] and [[Game Design/Camera Movement and Traversal Design/Animation and Gameplay Integration\|animation integration]]. In multiplayer, authoritative contact rules and any rewind policy need separate verification by the networking owner.

## Specify which contact wins when several arrive together

A sweeping attack may contact a shield region and a body region in the same simulation step. If the game allows only one accepted hit per target per action, the order of collision callbacks must not accidentally decide whether the target takes damage.

One possible contract is to collect candidate contacts, group by target identity, resolve the guard rule and then consume the contact budget.

```mermaid
flowchart TD
    A["Candidate contacts"] --> B["Group by target"]
    B --> C{"Guard valid?"}
    C -->|Yes| D["Resolve blocked hit"]
    C -->|No| E["Resolve body hit"]
    D --> F["Record contact budget"]
    E --> F
```

This diagram assumes a valid guard takes precedence and a blocked contact consumes the budget. Other games may use earliest contact, attack direction or a different priority. Document the intended rule rather than copying this example blindly.

Test the same shield/body fixture with reversed candidate order and duplicate body contacts. Under the stated contract, the outcome should remain one blocked hit. If the intended rule is earliest time of impact, test ties separately.

Engineering owns the collision implementation; design defines the player-facing meaning of these outcomes. See [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering|gameplay ordering]].


## Keep repeated effects independent of collision sampling frequency

Consider a fictional sustained field that applies two integrity damage to each eligible target immediately on contact and then no more often than once every 200 ms per target. Its active interval is 0 to before 650 ms. For this fixture, an accepted hit sets that target's next eligible time to the accepted contact time plus 200 ms. There is no catch-up damage for missed intervals, and leaving the field does not reset eligibility.

A target stays inside for the entire active interval. With contact checks every 50 ms, it receives effects at 0, 200, 400 and 600 ms. With checks every 100 ms, it receives the same four effects. With checks every 150 ms, it receives effects at 0, 300 and 600 ms. The rule is consistent, but the coarse sampling delays eligibility recognition and changes the total.

| Contact check interval | Accepted effect times | Total integrity damage |
|---:|---|---:|
| 50 ms | 0, 200, 400, 600 | 8 |
| 100 ms | 0, 200, 400, 600 | 8 |
| 150 ms | 0, 300, 600 | 6 |

If the intended mechanic delivers an effect on a fixed pulse schedule, define that schedule independently of arbitrary overlap callback frequency. A global pulse schedule and a per-target cooldown can also differ when a target enters late. Decide which behavior the game needs and specify how entry, exit and re-entry affect it.

Test more than one target, duplicate hurt regions, a missed pulse and the exact end of the active interval. Ask engineering to expose accepted effect times and per-target eligibility in the debug view. Design owns the intended cadence and meaning; engineering selects a suitable detection and scheduling implementation.

See [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries|simulation boundaries]] and [[Game Design/Mathematics for Game Designers/Rates Time and Frame Independence|frame independence]].
