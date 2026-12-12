---
{"dg-publish":true,"permalink":"/game-design/combat-design/ranged-combat-design/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working introduction to ranged combat, fictional aiming mechanics and pressure at a distance.

The player fires at an enemy and moves behind cover. The enemy responds by taking a different position. Good ranged combat can create a constant negotiation over distance, visibility and when to expose yourself.

A ranged action applies an effect away from its source. It might use an instantaneous trace, a projectile with travel time, a targeted area or a sustained beam. The implementation affects the decisions the player makes.

## Define the action type

| Type | Design properties | Typical trade-off |
|---|---|---|
| Hitscan | Resolve a trace when an accepted shot occurs. | Immediate resolution, less travel-time prediction. |
| Projectile | Move an entity or simulated effect over time. | Travel time creates opportunities to reposition. |
| Area effect | Resolve within a specified region. | Position and timing matter, including unintended targets. |
| Sustained effect | Apply an effect over a duration or at intervals. | Exposure, resource use and interruption matter. |

A hitscan action can have visual travel effects without simulated projectile travel. Decide what the player is meant to predict, and make the presentation match the resolution rule.

## Read the geometry

Suppose a fictional projectile travels at a constant 20 world meters per second. A stationary target 10 meters from its origin would be reached after 0.5 seconds on an unobstructed straight path, ignoring acceleration and other effects.

That isn't the same as input-to-hit time. Startup, spawning, impact detection and other implementation delays may contribute. When targets move or the projectile curves, the simplified calculation no longer describes every hit.

Range, line of sight and line of fire are separate constraints. A target may be visible but obstructed by a barrier relative to the action's origin. A third-person camera can see around a corner that the character's weapon can't shoot through. Communicate the actual result.

### Compare pressure patterns using abstract projectile lanes

Use a side-view arcade fixture with three horizontal lanes and a drone occupying exactly one lane. A warning identifies the lane that a fictional pulse will cross on the next beat. The player can move to an adjacent lane or remain still. Movement resolves before the pulse. There is no damage outside the announced lane.

Begin in the middle lane. A pulse through the left lane can be avoided by remaining still or moving right. A pulse through the middle lane requires a move. Now add a second simultaneous pulse through the right lane. The only safe response is to move left.

Change the starting state to the right lane under the same middle-and-right threat. There is no safe reachable lane within one action. This is a property of the combined pattern and movement contract, not the nominal number of projectiles. The designer could stagger the pulses, allow a different defensive response or intentionally require earlier positioning, provided that requirement is readable.

Use the fixture to evaluate each allowed starting lane. If every position must have a safe immediate response, the pattern fails that requirement. If the design instead asks players to anticipate the next wave, communicate the schedule early enough for that earlier decision. Keep the analysis in the game's abstract lane model before testing the actual collision shapes and timing.

## Give accuracy and restraint a purpose

Aiming, spread, recoil presentation, movement restrictions, firing cadence, ammunition and reload rules can shape the rhythm of an exchange. Decide which parts ask for precision and which parts ask for a strategic choice.

If a game supports input devices with different aiming behavior, work with the input and accessibility owners to investigate appropriate assistance. Test the experience of aiming under representative pressure, not only against stationary targets.

## Build the encounter around movement

A ranged enemy that applies constant pressure may make cover useful. If it never gives the player a readable opening, leaving cover can feel arbitrary. A second threat can encourage relocation, provided the player can recognize and act on the combined pressure.

See [[Game Design/Combat Design/Enemy Group Composition\|enemy composition]] and [[Game Design/Level and Encounter Design/Wayfinding and Environmental Communication\|environmental communication]] for using spaces and cues to support those decisions.

## Exercise

Prototype two fictional ranged actions with similar nominal damage but different resolution types. Compare a stationary target, a moving target and an obstructed target. Identify which decisions change because of travel time, resource limits or visibility. Avoid designing the tools as direct copies of existing game weapons.

[[Game Design/Camera Movement and Traversal Design/First-Person Camera Design\|First-person camera design]] and [[Game Design/Camera Movement and Traversal Design/Third-Person Camera Design\|third-person camera design]] discuss aim and view alignment.

[[Game Design/Mathematics for Game Designers/Trigonometry Angles and Circles\|Trigonometry]] and [[Game Design/Mathematics for Game Designers/Kinematics Speed and Acceleration\|idealized projectile motion]] can establish a firing pattern before collision and presentation are added. Try [[Game Design/Mathematics for Game Designers/Game Mathematics Practice Exercise\|Relay Turret]] for an abstract directional test.

## Decide when the player commits to the target

A ranged action may sample the player's aim at the button press, when the action becomes active, or continuously during an effect. These are separate rules. A charged pulse that locks aim at startup asks for prediction. A beam that follows aim during its active phase asks for sustained tracking.

| Stage | Example policy |
|---|---|
| Press | Record the request, check action availability. |
| Startup | Permit aiming until the launch landmark. |
| Launch | Resolve the selected direction and resource cost. |
| Travel | Follow the projectile's defined simulation. |
| Contact | Check eligibility, obstruction and effect. |

These are design choices for fictional games. A continuous beam might update selection each simulation tick, a placed area might resolve a location chosen before the input is accepted.

A targeted camera can change the player's understanding of what's available. If the reticle sits over an eligible target but the actual origin is obstructed, the game should communicate that before resolution where feasible. See [[Game Design/Camera Movement and Traversal Design/First-Person Camera Design\|first-person camera design]] and [[Game Design/Camera Movement and Traversal Design/Third-Person Camera Design\|third-person camera design]].

## Check projectile groups as a readable pattern

For an arcade hazard game, consider a series of fictional projectiles that form an opening the player can move through. The space between projectiles must account for the player's collision shape and movement rules, not just rendered effect size. A visually obvious gap can be mechanically unusable.

Build one moving pattern, draw its actual collision regions and check the route at several player speeds. If later waves add overlapping patterns, verify how their available paths interact. Use [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|movement metrics]] and [[Game Design/Combat Design/Enemy Group Composition\|combined pressure]].


## Evaluate a pattern across more than one decision

Return to the abstract three-lane arcade fixture. Use lanes L, M and R, one adjacent move or wait per beat, and movement before the announced effect. There are two beats. Beat one threatens M; beat two threatens M and R. The drone starts at M.

| First response | Safe after beat one? | Safe continuation on beat two? |
|---|---|---|
| Move to L | Yes | Yes, remain in L |
| Wait in M | No | Attempt ends |
| Move to R | Yes | No, only R or M reachable |

The first beat permits two locally successful responses, but only one preserves a successful continuation. If both beats are announced before the first choice, this can be a planning exercise. If the second pattern is hidden until after the first move, the player cannot distinguish the two choices using the information in this fixture.

Now change beat two to threaten L and M instead. The winning first response changes to R. The number of threats is unchanged, but the route through the pattern changes.

Use this small model to distinguish immediate clearance from future reachability. A warning that arrives in time for the current movement might still arrive too late for the earlier positioning decision it requires. Test the full sequence with the actual player footprint and movement limits before interpreting a paper solution as a playable opening.

See [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability|state-aware reachability]] and [[Game Design/Level and Encounter Design/Encounter Design and Composition|overlapping encounter demands]].
