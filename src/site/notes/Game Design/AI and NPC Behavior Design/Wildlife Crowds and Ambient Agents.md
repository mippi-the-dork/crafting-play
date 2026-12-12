---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/wildlife-crowds-and-ambient-agents/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on populating a world with useful behavior at appropriate simulation detail.

A flock of birds flies away when the player approaches. That small reaction can help a space feel inhabited without requiring each bird to have a long-term goal or personality.

Ambient agents can establish activity, communicate conditions and sometimes create gameplay opportunities.

## Choose the role before the population

| Agent type | Possible purpose |
|---|---|
| Wildlife | Indicate danger, supply resources or create encounters. |
| Crowd | Communicate density, social activity, or a moving obstacle. |
| Background worker | Show what a place does. |
| Vehicle traffic | Establish flow and crossing decisions. |

Don't give every background actor the same level of simulation as a companion. A decorative crowd can use simpler rules, but if the player interacts with a member, its behavior and the resulting state must remain understandable.

### Preserve a usable route independently of crowd density

Imagine a market passage that is three meters wide. Reserve a continuous 1.2-meter-wide corridor for the player's required movement. Decorative crowd agents may occupy the remaining space if their collision and movement remain outside that corridor. The total remaining width is 1.8 meters, but that number alone cannot establish how many agents fit: the side regions, agent dimensions, movement and local obstacles all matter.

The important constraint is the usable route rather than the population count. A small crowd can block the passage if agents gather at its narrowest point. A larger crowd can remain compatible with movement if its permitted positions preserve clearance.

Create fixtures for ordinary walking, two groups approaching from opposite directions, a player stopping unexpectedly and an agent entering the area during movement. Test what happens when the preferred waiting position is occupied.

If crowd agents are intended to yield, establish when yielding begins, how they select a legal destination and what happens if no destination is available. Requiring every agent to move away from the player can still create congestion at the same exit.

Decorative population may use simplified behavior, but the consequences for a mandatory route remain gameplay concerns. The level designer provides the intended usable envelope, design specifies the interaction policy, and engineering chooses an appropriate navigation and avoidance solution.

## Use population constraints

Define valid spawn places, movement bounds, density, recovery and despawn conditions. Avoid creating an agent visibly inside the player or removing one in a way that breaks a recent interaction. Agents should not block mandatory routes indefinitely.

Group movement may use local spacing, attraction and avoidance rules, but these don't automatically produce safe global routes. Test bottlenecks, transitions and reactions under crowd pressure.

Use [[Game Design/AI and NPC Behavior Design/AI Simulation and Performance Budgets\|simulation budgets]], [[Game Design/World Design and Environmental Systems/Environmental Hazards and Conditions\|environmental conditions]] and [[Game Design/AI and NPC Behavior Design/AI Directors and Encounter Pacing\|directors]] when populations respond to the broader world.

## Design the contact with the player

A crowd standing in a market is decorative until somebody needs to pass through it. Decide who yields, how much physical space is required and what happens if there is no legal route. If the crowd opens a path automatically, the player should be able to see where it is forming. If the crowd is meant to obstruct movement, communicate that cost before the player commits to a route.

For wildlife, consider whether approach, noise or speed changes its behavior. A startled animal may flee instead of attacking. Give the player enough indication of that transition to react, especially if the animal's movement changes a puzzle or nearby NPC behavior.

Test different player speeds and approach angles at the same population. Then change population separately. A performance adjustment that simply removes animals near a player may also remove opportunities they were planning around. See [[Game Design/AI and NPC Behavior Design/AI Simulation and Performance Budgets\|simulation budgets]] and [[Game Design/Design Tooling and Data-Driven Design/Gameplay Debug Visualization\|debug visualization]].


For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].

## Build recognizable movement from small rules

A flock doesn't need a unique script for every bird. Individual agents can respond to nearby neighbors with separation (avoid crowding), alignment (move in a similar direction) and cohesion (stay near the group). Craig W. Reynolds' [*Flocks, Herds, and Schools: A Distributed Behavioral Model*](https://red3d.com/cwr/boids/) (SIGGRAPH 1987) is a foundational reference for this approach.

Those rules can produce convincing motion, but they don't guarantee that the flock stays out of buildings or follows a safe migration path. Add environmental constraints appropriate to the game. A designer should be able to define usable spaces, movement speeds and reaction distances without writing individual flight paths.

## Decide how much the player can disrupt

A school of fish in a river might react to an approaching player by moving away. If the fish also provide resources, their flight changes the time and effort required to gather those resources. That needs a different level of state persistence than decorative fish.

| Situation | Design requirement |
|---|---|
| Decorative flock flies away | Recover believable ambient activity |
| Collectible wildlife removed | Preserve earned resource and population policy |
| Crowd blocks a route | Allow a readable path or intended challenge |
| Agent leaves the loaded region | Preserve relevant identity or consequences |

Test a crowd near a doorway, a flock approaching an obstacle and a fast player crossing several population regions. Look for repeated spawn/despawn, stuck agents and abrupt changes in density. See [[Game Design/AI and NPC Behavior Design/AI Navigation and Movement\|AI Navigation and Movement]] and [[Game Design/AI and NPC Behavior Design/AI Simulation and Performance Budgets\|AI Simulation and Performance Budgets]].


## Preserve population consequences across simulation detail

A fictional river contains six collectible fish and four decorative fish. Only the collectible fish contribute to the player's inventory. The collectible population starts at capacity six. Each successful collection removes one collectible and grants one resource. Every completed regeneration interval restores two collectibles up to capacity. The interval effect is committed once; decorative fish have no effect on this ledger.

| Event | Collectible population | Earned resources |
|---|---:|---:|
| Initial state | 6 | 0 |
| Collect three | 3 | 3 |
| Region becomes inactive | 3 | 3 |
| One regeneration interval completes | 5 | 3 |
| Second interval completes | 6 | 3 |
| Region becomes active | 6 | 3 |

The same trace should produce the same resource and population counts while the region remains loaded, assuming identical accepted collection events and regeneration intervals. An inactive simulation can omit individual swimming paths without omitting these persistent effects.

If the player returns after only one interval, the population must be five rather than six. Simply repopulating every region to capacity on activation would make crossing a streaming boundary a way to accelerate resource recovery. Conversely, retaining only the original depleted population would prevent intended regeneration.

Distinguish the authoritative collectible population from the number of actors currently rendered. If a performance mode displays fewer collectible agents than the ledger contains, specify how the player can discover and access the remaining opportunities. Do not silently reduce available resources or grant them without a valid interaction.

Test activation at an interval boundary, duplicate regeneration events and a region containing no collectible fish. Define the intended recovery behavior before choosing a simulation representation. See [[Game Design/AI and NPC Behavior Design/AI and World System Integration|world reconciliation]] and [[Game Design/Advanced Systems and Economy Design/Resource Sources and Sinks|resource sources and sinks]].
