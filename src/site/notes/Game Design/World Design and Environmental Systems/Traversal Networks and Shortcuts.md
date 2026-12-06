---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/traversal-networks-and-shortcuts/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on designing changing route choices across the world.

A shortcut isn't interesting merely because it is shorter. It can reveal a relationship the player didn't understand, reward a newly learned verb or remove friction from a route they've already mastered.

## Design routes as choices

| Route | Possible cost or benefit |
|---|---|
| Main road | Easy to read, slower or exposed. |
| Ridge trail | Faster, requires climbing or preparation. |
| Hidden tunnel | Short return trip after unlocking it. |
| Ferry | Wait or payment, bypasses difficult terrain. |

The costs need to matter to the actual mechanics. A dangerous route isn't a trade-off if hazards are trivial, and a scenic route may be valuable even when it is not optimal.

Record travel time, direction, restrictions, expected entry and exit, alternate routes and connections to the wider graph. Distinguish player access from NPC navigation. A character that can mantle a fence may still have companions that need a gate.

## Check newly available abilities

If a late-game dash increases jump reach, revisit barriers and shortcut endpoints. Players may reach an objective from above, bypass a door or leave the intended route. Some outcomes may be excellent discoveries. Others may break required states.

Fast travel is another form of connection. It changes travel cost and access without necessarily removing the geography. Establish when it can be used, which world changes occur during it and what happens on arrival. See [[Game Design/Camera Movement and Traversal Design/Traversal Mechanics and Abilities\|traversal abilities]], [[Game Design/World Design and Environmental Systems/Macro Progression and World Gating\|macro progression]] and [[Game Design/World Design and Environmental Systems/World Design Practice Exercise\|Tidebreak Basin]] for an example of changing route costs.

## Compare the value of a shortcut over repeated use

A route currently costs 6 travel units each time the player traverses it. A repair action costs 4 units and creates a connection costing 2 units per traversal. Assume the repair is available immediately, persists and has no other costs.

| Number of traversals | Original route | Repair then shortcut |
|---:|---:|---:|
| 1 | 6 | 6 |
| 2 | 12 | 8 |
| 3 | 18 | 10 |
| 4 | 24 | 12 |

```mermaid
xychart-beta
    title "Cumulative travel cost"
    x-axis "Traversals" [1, 2, 3, 4]
    y-axis "Travel units" 0 --> 24
    bar [6, 12, 18, 24]
    line [6, 8, 10, 12]
```

Bars represent the original route. The line includes the one-time repair and the cheaper crossings. The second crossing is where the shortcut begins to save total cost.

If the player must take a detour to reach the repair point, add that cost. If the game rarely gives a reason to return, the shortcut may have little practical value even if it looks great on a map.

Playtest both the discovery and later use. Watch for players who unlock the bridge but forget it exists. The shortcut may need a clear view of its familiar exit. See [[Game Design/World Design and Environmental Systems/World Topology and Spatial Organization\|World Topology and Spatial Organization]] and [[Game Design/World Design and Environmental Systems/World Pacing and Travel\|World Pacing and Travel]].

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].
