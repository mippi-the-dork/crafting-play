---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/settlements-and-points-of-interest/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on designing destinations with a reason to exist and a reason to visit.

A town isn't just a collection of vendors and quest markers. It's a place where players recover, gather information, make decisions and recognize changes in the world.

A point of interest (POI) is a location that offers a meaningful reason to notice or investigate it. This may be an activity, a service, a story or a useful route.

## Give each destination a job

| Destination | Player purpose | Wider relationship |
|---|---|---|
| Market | Restock and exchange resources. | Trade routes and local demand. |
| Watchtower | Orient and observe threats. | Visibility across nearby regions. |
| Ruined mill | Investigate and restore a service. | Changes access along the river. |
| Rest station | Recover and prepare. | Supports a longer expedition. |

Some locations serve multiple purposes. Others exist as believable background with little interaction. Don't communicate that every building is explorable if most doors are decorative. Provide a consistent way to distinguish relevant opportunities.

### Test the service circuit as a complete activity

A fictional expedition hub contains a dock, supply vendor, route board and departure gate. The intended preparation sequence is to obtain supplies, inspect the current route conditions and depart. Suppose a direct circuit takes 20, 15 and 25 seconds of travel between those locations, ignoring interaction time. It costs 60 seconds in total.

If the route board is instead accessible only by returning to the dock after shopping, add a 20-second return and a 15-second walk from the dock to the board. The new total is 80 seconds: 20 to the vendor, 20 back, 15 to the board and 25 to the gate. That increase is meaningful only in relation to what the return provides.

Perhaps the dock is a social gathering space where players receive updates from returning expeditions. If there is no new information or activity there, the extra traversal might simply delay departure.

Test the circuit when the vendor is unavailable and when a route closes while the player is preparing. The settlement needs to communicate the changed condition and offer the intended recovery options. Evaluate service availability, walking distances and the order of decisions together.

Do not optimize every hub into the shortest possible service corridor. A settlement may deliberately encourage wandering, conversation or familiarity. Establish which journeys should be efficient and which are meant to be activities in their own right.

## Plan activity and access together

If a settlement is a recovery hub, ensure players can find its relevant services under normal conditions. A town that closes every service at night might create interesting planning, or it might leave returning players waiting without useful choices. Test what actually happens.

Use [[Game Design/AI and NPC Behavior Design/NPC Routines and Schedules\|NPC schedules]] to bring the place to life, [[Game Design/AI and NPC Behavior Design/Social NPCs and Relationships\|social NPCs]] to give its residents roles, and [[Game Design/World Design and Environmental Systems/World Density and Content Distribution\|content distribution]] to evaluate how the destinations relate to one another.

## Build a settlement around the decisions made there

A dock settlement is the player's return point between expeditions. The player needs three things before leaving again: a way to recover, information about current route conditions and an opportunity to change their equipment.

| Service | Placement intent | Failure case to test |
|---|---|---|
| Recovery | Near the main arrival point | Player returns injured and can't find it. |
| Route board | Visible before choosing an exit | Player misses a flood warning. |
| Supply vendor | Near the preparation area | Required item is unavailable during a schedule change. |
| Optional local story | On a short side route | Players mistake it for a required stop. |

These aren't instructions to place all services in one room. A social game might benefit from shared walking routes and places to gather. A survival game might want protection to be scarce. Place the services to support the intended activity.

A POI can also be read from a distance before players commit to a journey. Give it a memorable shape or function so it becomes useful as a reference on later trips.

Prototype service access without decoration. Ask a returning player to prepare for another trip, and see whether the routes support that task. See [[Game Design/Social and Community Systems Design/Social Spaces and Encounter Topology\|Social Spaces and Encounter Topology]] and [[Game Design/AI and NPC Behavior Design/NPC Routines and Schedules\|NPC Routines and Schedules]].

## Compare the same services in two layouts

A settlement has a clinic, supply vendor, route board and exit toward the ruins. The player arrives at the dock and needs to recover, buy an item and decide whether to take the road out.

The following layouts use hypothetical walking times, with bidirectional paths and no queues. They are small graphs to test circulation, not prescriptions about architecture.

### Layout A: services along the main trip

```mermaid
flowchart TD
    D[Dock] <-->|5 s| C[Clinic]
    C <-->|5 s| V[Vendor]
    V <-->|5 s| B[Route board]
    B <-->|5 s| E[Exit]
```

A returning player can visit all three services on the way out in 20 seconds of walking. An injured player reaches the clinic quickly.

### Layout B: services on separate branches

```mermaid
%%{init: {"flowchart":{"nodeSpacing":12,"rankSpacing":8,"padding":6}}}%%
flowchart LR
    D[Dock] <-->|5 s| S[Square]
    S <-->|10 s| C[Clinic]
    S <-->|10 s| V[Vendor]
    S <-->|5 s| B[Board]
    S <-->|5 s| E[Exit]
```

Board represents the route board. The same trip takes 60 seconds: 5 seconds to the square, two 20-second round trips, a 10-second trip to the board and back, then 5 seconds to the exit.

The second layout may be worthwhile if the square supports social encounters or the clinic visit feels like a visit to a distinct part of town. But four repeated journeys in a preparation loop can make an otherwise appealing town tiring. Decide which visits should be frequent, which are occasional and which are optional.

| Player trip | A | B |
|---|---:|---:|
| Full preparation | 20 s | 60 s |
| Dock to clinic | 5 s | 15 s |
| Dock to exit | 20 s | 10 s |

Try both using primitive shapes. Add an optional conversation near the square and see whether the additional travel creates opportunities for players to choose another activity or simply interrupts their preparation. Keep travel times and outcomes separate from subjective ratings of atmosphere.

Read [Circulation in The Level Design Book](https://book.leveldesignbook.com/process/layout/flow/circulation) for additional discussion of how movement through a layout supports different uses.

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].


## Measure service coverage against the needs of returning players

A fictional region contains a northern camp and a southern camp. A player may return to either after a survey. Preparation for another expedition requires recovery and resupply. Both services take one beat each, and the player has four beats available before the next expedition begins. The camps are three travel beats apart in either direction.

Initially, the northern camp offers both services while the southern camp offers recovery only. Assume the player can depart on the next expedition from either camp.

| Arrival | Preparation plan | Total beats | Meets deadline? |
|---|---|---:|---|
| North | Recover and resupply locally | 2 | Yes |
| South | Recover locally, travel north, resupply | 5 | No |
| South | Travel north, recover and resupply | 5 | No |
| South, local resupply added | Recover and resupply locally | 2 | Yes |

The problem is not simply that the southern camp contains fewer services. It cannot support a particular return state within the intended preparation window.

A duplicate supply vendor resolves that problem, but it is not the only solution. A supply cache that provides just the required expedition item could preserve the northern camp's role as the larger trading destination. Alternatively, a deadline of five beats permits preparation using the original network. These choices affect the settlement's identity, service economy and pacing differently.

Identify the services that are essential for a journey and those that create optional reasons to visit. Test service coverage from representative arrival states before duplicating every feature at every destination. See [[Game Design/AI and NPC Behavior Design/NPC Routines and Schedules|service schedules]] and [[Game Design/World Design and Environmental Systems/World Pacing and Travel|journey pacing]].
