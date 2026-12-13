---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/world-design-and-environmental-systems/","dg-note-properties":{}}
---

> **Status: In Development.** This study path establishes the foundations. Specialized techniques, production case studies and deeper implementation topics will continue to be developed.

A world isn't simply a collection of levels with a map connecting them. Its layout, routes, state and evolving activities determine what players can discover and how they plan their journeys.

Start with [[Game Design/World Design and Environmental Systems/World Design Fundamentals\|world design fundamentals]], then use [[Game Design/World Design and Environmental Systems/World Topology and Spatial Organization\|world topology]] to examine connectivity and [[Game Design/World Design and Environmental Systems/Macro Progression and World Gating\|macro progression]] to establish how access changes.

## Find the problem you're working on

| Chapter | What you'll practice |
|---|---|
| [[Game Design/World Design and Environmental Systems/World Design Fundamentals\|World Design Fundamentals]] | Turning a collection of locations into a playable world. |
| [[Game Design/World Design and Environmental Systems/World Topology and Spatial Organization\|World Topology and Spatial Organization]] | Mapping connections, dependencies and meaningful routes. |
| [[Game Design/World Design and Environmental Systems/Open Linear and Hub-Based Worlds\|Open Linear and Hub-Based Worlds]] | Choosing world structure around player activity and production needs. |
| [[Game Design/World Design and Environmental Systems/Macro Progression and World Gating\|Macro Progression and World Gating]] | Controlling access without undermining exploration. |
| [[Game Design/World Design and Environmental Systems/Regions Districts and Spatial Identity\|Regions Districts and Spatial Identity]] | Making large-scale areas distinguishable through play. |
| [[Game Design/World Design and Environmental Systems/Landmarks and Large-Scale Navigation\|Landmarks and Large-Scale Navigation]] | Helping players build and use a mental model of the world. |
| [[Game Design/World Design and Environmental Systems/Exploration Loops and Discovery\|Exploration Loops and Discovery]] | Giving curiosity a repeatable gameplay purpose. |
| [[Game Design/World Design and Environmental Systems/Traversal Networks and Shortcuts\|Traversal Networks and Shortcuts]] | Designing changing route choices across the world. |
| [[Game Design/World Design and Environmental Systems/Environmental Hazards and Conditions\|Environmental Hazards and Conditions]] | Designing environmental pressure as readable gameplay. |
| [[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|Environmental State and Persistence]] | Making world changes reliable across visits and saves. |
| [[Game Design/World Design and Environmental Systems/Systemic Environmental Interactions\|Systemic Environmental Interactions]] | Interacting world rules and the consequences of combining them. |
| [[Game Design/World Design and Environmental Systems/Time Weather and Environmental Cycles\|Time Weather and Environmental Cycles]] | Introducing changing conditions without undermining player planning. |
| [[Game Design/World Design and Environmental Systems/Settlements and Points of Interest\|Settlements and Points of Interest]] | Designing destinations with a reason to exist and a reason to visit. |
| [[Game Design/World Design and Environmental Systems/Interiors Exteriors and Vertical Worlds\|Interiors Exteriors and Vertical Worlds]] | Connecting spaces that differ in scale, access and orientation. |
| [[Game Design/World Design and Environmental Systems/World Density and Content Distribution\|World Density and Content Distribution]] | Spacing meaningful opportunities and estimating content workload. |
| [[Game Design/World Design and Environmental Systems/World Pacing and Travel\|World Pacing and Travel]] | Shaping the rhythm between destinations and activities. |
| [[Game Design/World Design and Environmental Systems/World Streaming and Simulation Boundaries\|World Streaming and Simulation Boundaries]] | Designing around loaded regions, changing simulation detail and transitions. |
| [[Game Design/World Design and Environmental Systems/Environmental Storytelling at World Scale\|Environmental Storytelling at World Scale]] | Communicating history and change across connected places. |
| [[Game Design/World Design and Environmental Systems/World Design Documentation and Production\|World Design Documentation and Production]] | Coordinating world structure, content and environmental rules across teams. |
| [[Game Design/World Design and Environmental Systems/World Design Playtesting and Validation\|World Design Playtesting and Validation]] | Testing connectivity, progression, pacing and player interpretation. |
| [[Game Design/World Design and Environmental Systems/World Design Practice Exercise\|World Design Practice Exercise]] | Route graphs, gates, shortcuts and persistent world state. |

### Follow a world change through the whole design

Use a small example: a repaired pump makes a previously flooded route available. That change affects more than the appearance of the water.

```mermaid
flowchart TD
    A[Commit world change] --> B[Resolve access]
    B --> C[Update affected systems]
    C --> D[Communicate condition]
    D --> E[Test complete journey]
```

This is a design dependency sketch, not an instruction that engineering must execute every update serially.

Use [[Game Design/World Design and Environmental Systems/Systemic Environmental Interactions|environmental interactions]] to establish the trigger and its consequences. [[Game Design/World Design and Environmental Systems/Environmental State and Persistence|persistence]] defines which facts survive leaving the area, while [[Game Design/World Design and Environmental Systems/Traversal Networks and Shortcuts|traversal networks]] establishes what the newly available route contributes.

A player standing on either approach needs to understand the change. Use [[Game Design/World Design and Environmental Systems/Landmarks and Large-Scale Navigation|navigation references]] and [[Game Design/World Design and Environmental Systems/Environmental Hazards and Conditions|hazard communication]] to identify the information required at each decision point. Check whether agents can use the connection with [[Game Design/AI and NPC Behavior Design/AI Navigation and Movement|AI navigation]].

Finally, use [[Game Design/World Design and Environmental Systems/World Design Playtesting and Validation|world validation]] to test the objective and return route, not merely the restored pump. Record the resulting shared contract in [[Game Design/World Design and Environmental Systems/World Design Documentation and Production|world documentation]].

This study approach helps you identify dependencies before proposing a new environmental feature. A small state change can produce meaningful play across existing locations without requiring a large amount of new terrain.

## Connect the study paths

The [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]] study path addresses the agents that inhabit the world. Use [[Game Design/AI and NPC Behavior Design/AI and World System Integration\|AI and world integration]] to coordinate agent behavior with the environmental state. [[Game Design/Level and Encounter Design/Level and Encounter Design\|Level and Encounter Design]] addresses individual spaces, while [[Game Design/Procedural Content Design/Procedural Content Design\|procedural content]] covers generated content. [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]] establishes the player capabilities these routes depend on.

Try [[Game Design/World Design and Environmental Systems/World Design Practice Exercise\|Tidebreak Basin]] to test a small world graph before building geometry.

## Build a small region before building a world

Use [[Game Design/World Design and Environmental Systems/World Design Practice Exercise\|Tidebreak Basin]] as a study project, not a required template for every game. Start with six locations and a route table. Decide what the player can do there, which states change access and what they're supposed to understand at each junction.

| Work to do | Relevant chapter |
|---|---|
| Establish the playable purpose of the region | [[Game Design/World Design and Environmental Systems/World Design Fundamentals\|World Design Fundamentals]] |
| Draw and test connections | [[Game Design/World Design and Environmental Systems/World Topology and Spatial Organization\|World Topology and Spatial Organization]] |
| Define access and recovery conditions | [[Game Design/World Design and Environmental Systems/Macro Progression and World Gating\|Macro Progression and World Gating]] |
| Communicate direction and route state | [[Game Design/World Design and Environmental Systems/Landmarks and Large-Scale Navigation\|Landmarks and Large-Scale Navigation]] |
| Share environmental changes between systems | [[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|Environmental State and Persistence]] |
| Test the rules, geometry and player understanding | [[Game Design/World Design and Environmental Systems/World Design Playtesting and Validation\|World Design Playtesting and Validation]] |

Complete the baseline [[Game Design/World Design and Environmental Systems/World Design Practice Exercise\|World Design Practice Exercise]] before trying the repeating flood variant. Once the paper model works, build the routes at actual character scale. Use a rough camera, movement and collision setup so you can test views, crossings and return trips. Save detail work for after you understand how the locations relate.

Expand the world only when the small region demonstrates the experience and production workflow you're after. This doesn't mean every region needs identical activities. You're learning which pieces are reusable and which require their own authored work.

## Further reading

- Nels Anderson and Jake Rodkin, [*Designing for Exploration and Choice in Firewatch*](https://www.gdcvault.com/play/1022108/Designing-for-Exploration-and-Choice) (GDC, 2015).
- Joel Burgess, [*Level Design in a Day: How We Used Iterative Level Design to Ship Skyrim and Fallout 3*](https://www.gdcvault.com/play/1020171/) (GDC, 2014).
- Philippe Bergeron, [*Level Design Workshop: 360 Approach for Open World Mission Design*](https://www.gdcvault.com/play/1023140/Level-Design-Workshop-360-Approach) (GDC, 2016).
- Nicholas Routhier, [*Assassin's Creed Origins: Monitoring and Validation of World Design Data*](https://gdcvault.com/play/1025054/-Assassin-s-Creed-Origins) (GDC, 2018).

[[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability\|Graph reachability]] models connected spaces, while [[Game Design/Technical Game Design/Game State Across Saves and Sessions\|save contracts]] and [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration\|stable references]] help retain world changes.


## Choose the smallest world model that answers the question

Before building a region, identify which relationships need to be represented. A route sketch may answer whether two destinations connect, but not whether the player can afford the trip or whether the connection remains useful after a world change.

Consider a fictional survey region with a camp, a remote station and a repair shelter. The station is reachable from camp in three travel units. The player has a five-unit travel allowance and must return to camp. A return connection also costs three units unless the player restores a shortcut at the station, making the return cost two. Restoration does not consume travel allowance in this example.

| Question | Representation | Result to establish |
|---|---|---|
| Can the player reach the station? | Connection graph | Yes |
| Can the player complete the round trip? | Weighted route graph and allowance | Not with the original route |
| Does restoring the shortcut solve the trip? | State-dependent route costs | Yes, exactly five units |
| Can the player recognize the opportunity? | Playable space and cues | Requires observation |
| Does the shortcut survive a return visit? | Persistent world state test | Requires a persistence contract |

The repair shelter may be useful for a different question, such as recovery during an expedition. It does not need to participate in this first calculation. Add its rules when they become relevant instead of trying to represent every part of the world at once.

Use [[Game Design/World Design and Environmental Systems/World Topology and Spatial Organization|topology]] for connections and [[Game Design/World Design and Environmental Systems/Environmental State and Persistence|persistence]] for committed changes. The result of a paper model should guide the next prototype, not substitute for testing the space with the player controller.
