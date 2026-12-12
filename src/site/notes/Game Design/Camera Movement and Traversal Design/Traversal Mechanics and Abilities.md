---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/traversal-mechanics-and-abilities/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on traversal as a system of capabilities and route choices.

Traversal is more than getting the player from one location to another. It can be the game itself. Grappling, swimming, climbing, flying, sliding and dashing change which routes are possible, how long they take and what the player risks along the way.

## Give each ability a purpose

| Ability | Possible design purpose | Dependencies |
|---|---|---|
| Sprint | Cross exposed space quickly. | Braking, stamina, camera preview distance. |
| Dash | Reposition within a limited distance or window. | Collision, interruption, recovery and alternative routes. |
| Grapple | Reach distant points and change momentum. | Anchor eligibility, targeting, camera visibility and release rules. |
| Swim | Navigate a region with different movement constraints. | Surface transitions, orientation, camera and optional resource rules. |
| Glide | Trade downward motion for horizontal reach. | Launch height, steering, landing and route gating. |

These are examples, not universal properties. A dash may have no cooldown, and a swimming game may not use oxygen as a resource at all.

Define where the ability is available, its input, initial conditions, effect, duration and exit. Include limits, interruptions and consequences for failure. If an ability can cross a locked route, decide whether that is an intended alternate solution or a bypass.

## Design transitions and combinations

A grappling character releases over water and enters a swim state. The camera changes from tracking a swinging character to tracking an underwater view. The control scheme may change from horizontal steering to movement in three dimensions. Without an explicit transition rule, holding the same input could do something unexpected.

Test abilities together, not only independently. If a dash adds velocity to a jump, its range may exceed both abilities' individual estimates. If dash cancels climbing, make the resulting motion and permissions clear.

A movement ability can also alter pacing. A faster way to cross familiar spaces may reduce tedium while introducing less time to notice hazards. Consider the cost of adding more traversal verbs against the depth they create. See [[Game Design/Core Mechanics and Systems Design/Systemic Design and Emergence\|systemic design]] and [[Game Design/Level and Encounter Design/Critical Paths and Optional Exploration\|critical paths and exploration]].

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].

[[Game Design/World Design and Environmental Systems/Macro Progression and World Gating\|World gating]] uses traversal capabilities as access conditions. Check unintended bypasses in the route graph as well as actual geometry.

### Test the return route separately from the entry route

A dash crosses a gap in one direction and consumes the player's only available charge on acceptance in this fixture. The destination is a ledge that does not restore the charge. If the return gap also requires a dash, the player can reach the ledge but cannot return under those rules. A geometric connection is not necessarily a reversible gameplay connection.

Design the destination with the intended consequence in mind. An optional one-way drop could lead to a checkpoint or an alternate exit. A reversible exploration route needs a legal way back, such as a recharge surface or a different traversal action.

Record location and remaining ability charges together when testing reachability. If a route contains a consumable resource, include it in the state being evaluated. Don't count arriving at a destination as success if the objective still requires returning with an item. Test the complete objective and the recovery path, including what happens when an ability is interrupted before arrival.

## Track the routes an ability creates

A new movement verb changes more than the controller. It creates connections between parts of the level. A single dash might open an optional shortcut, bypass a locked gate and allow players to retreat from a fight in ways the encounter wasn't designed for.

Use a small route graph before building the new ability everywhere. Imagine a courtyard, balcony and roof. The courtyard connects to the balcony by stairs, the balcony to the roof by a locked door. Adding a grapple from courtyard to roof makes the roof reachable before the door opens. If that's intentional, support the consequences. If the door controls story progression, the ability needs a different route or the progression needs a different rule.

Test traversal combinations with an explicit ability budget. Suppose a dash adds 3 m of direct horizontal displacement to a 4 m ideal jump without changing airtime or horizontal speed. Under those simplified assumptions the range becomes 7 m. If the dash instead replaces existing velocity for part of the flight, that addition isn't valid. For example, replacing 0.25 s of a 4 m/s, one-second jump with a dash that covers 3 m leaves 3 m of ordinary travel plus 3 m of dash travel, for a total of 6 m rather than 7 m. Measure each combination.

Check ability cooldown, charge consumption and reset triggers when landing on moving or temporary surfaces. A reset on any contact could allow infinite chaining off a wall if you only meant grounded landings. Use [[Game Design/Camera Movement and Traversal Design/Locomotion States and Transitions\|state contracts]] and [[Game Design/World Design and Environmental Systems/Traversal Networks and Shortcuts\|route networks]] to examine the content impact.

## Track ability charges along a route

A movement budget can make two geometrically reachable routes play differently. Imagine a character that can dash once before touching approved ground. In this paper example, the dash crosses one marked connection. A wall grip is not approved ground, and only standing on the balcony restores the charge.

```mermaid
%%{init: {"flowchart":{"nodeSpacing":12,"rankSpacing":24,"padding":7}}}%%
flowchart TD
    A["Start: 1 charge"] -->|"Dash"| B["Wall grip: 0"]
    B -->|"Climb"| C["Balcony: refill"]
    C -->|"Dash"| D["Roof"]
    B -.->|"Needs charge"| D
```

The route from the grip directly to the roof is not currently legal, even though the roof is within geometric dash range. A climb to the balcony restores the charge and opens the second dash. If any wall contact also refills it, the direct grip-to-roof path becomes legal and the balcony is no longer required.

Test the route as location plus charge, not location alone. If a failed dash consumes its charge, include a recovery route or explicitly accept the risk of failure. Test the reset event on moving platforms, temporary surfaces and interrupted landings. [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability|Graphs Paths and Reachability]] describes why state matters when evaluating reachability.

A useful traversal spec identifies the legal route and the combinations that create new ones. A geometry-only test cannot establish whether the intended resource restriction survived.

## Exercise: distinguish replenishment from repeated contact

A dash charge returns when a character establishes a stable landing. A bouncing contact with a moving platform produces several collision notifications before the character actually settles.

If every contact restores a charge, even a controller capped at one available charge may allow extra dashes if a dash consumes that charge between contacts. A capacity limit alone does not enforce the landing requirement. Define the eligible transition and whether repeated notifications within the same landing can restore resources again. For a once-per-landing policy, record whether the current landing has already granted its refill and reset that permission only on a new qualifying landing.

Test a normal landing, a brief wall touch, an interrupted landing and a platform moving away during contact. Record actual charge changes alongside the visible character state. The number of collision callbacks is not the gameplay definition of a landing.
