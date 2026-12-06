---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/traversal-mechanics-and-abilities/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on traversal as a system of capabilities and route choices.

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

## Track the routes an ability creates

A new movement verb changes more than the controller. It creates connections between parts of the level. A single dash might open an optional shortcut, bypass a locked gate and allow players to retreat from a fight in ways the encounter wasn't designed for.

Use a small route graph before building the new ability everywhere. Imagine a courtyard, balcony and roof. The courtyard connects to the balcony by stairs, the balcony to the roof by a locked door. Adding a grapple from courtyard to roof makes the roof reachable before the door opens. If that's intentional, support the consequences. If the door controls story progression, the ability needs a different route or the progression needs a different rule.

Test traversal combinations with an explicit ability budget. Suppose a dash adds 3 m of direct horizontal displacement to a 4 m ideal jump without changing airtime or horizontal speed. Under those simplified assumptions the range becomes 7 m. If the dash instead replaces existing velocity for part of the flight, that addition isn't valid. Measure each combination.

Check ability cooldown, charge consumption and reset triggers when landing on moving or temporary surfaces. A reset on any contact could allow infinite chaining off a wall if you only meant grounded landings. Use [[Game Design/Camera Movement and Traversal Design/Locomotion States and Transitions\|state contracts]] and [[Game Design/World Design and Environmental Systems/Traversal Networks and Shortcuts\|route networks]] to examine the content impact.
