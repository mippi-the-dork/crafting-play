---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/traversal-networks-and-shortcuts/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on designing changing route choices across the world.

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

### Measure a shortcut against the remaining journey

A fictional route costs eight travel units in either direction. A shortcut costs five units to unlock and then replaces that crossing with a two-unit connection. Assume the player is at the entrance when deciding whether to unlock it.

For one remaining crossing, unlocking costs seven units instead of eight, saving one. For three crossings, the shortcut costs eleven units in total instead of twenty-four, saving thirteen. The value depends on how many journeys remain.

Now move the unlocking interaction to a side room that adds three travel units to the initial investment. The total investment becomes eight. One crossing now costs ten with the shortcut, so the original route is cheaper. Two crossings cost twelve with the shortcut instead of sixteen without it.

| Remaining crossings | Original route | Shortcut with side-room cost |
|---:|---:|---:|
| 1 | 8 | 10 |
| 2 | 16 | 12 |
| 3 | 24 | 14 |

The player does not need to know the exact future crossing count to make a meaningful decision. They do need a reasonable indication that the connection is reusable and where it leads.

A shortcut can also reduce danger or make a previously difficult return more reliable. Keep those advantages separate from the travel-cost calculation. Test the new connection after the relevant abilities or world states change. A shortcut that was valuable early in the game may have a different purpose once faster traversal becomes available.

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

## Calculate when a shortcut actually pays off

Extend the earlier example. Suppose the original route takes 45 seconds per crossing and the new bridge takes 15 seconds. Reaching and repairing the bridge adds 75 seconds to the first expedition, separate from the crossing itself. Ignore variation in movement speed and danger for this calculation.

Let $n$ be the number of subsequent crossings, $t_o$ the original crossing time, $t_s$ the shortcut time and $c$ the acquisition cost.

$$
T_o = nt_o
$$

$$
T_s = c + nt_s
$$

The shortcut saves time when $n(t_o-t_s)>c$. With a 30-second saving per crossing and a 75-second acquisition cost, the first net saving occurs after three crossings.

| Crossings | Original total | Shortcut total |
|---:|---:|---:|
| 1 | 45 s | 90 s |
| 2 | 90 s | 105 s |
| 3 | 135 s | 120 s |
| 4 | 180 s | 135 s |

This doesn't tell you whether the shortcut is fun. A one-time discovery may be valuable because it gives the player a better understanding of the geography. Equally, a series of mandatory return trips might make the shortcut effectively compulsory. Check the expected use count in actual objectives rather than selecting a repair time that looks balanced in isolation.

### Check the direction of a connection

```mermaid
flowchart TD
    H[Hub] <-->|Original| Y[Yard]
    Y -->|Drop| T[Tunnel]
    T -->|Repair hatch| H
```

A new shortcut from the yard to the tunnel is a one-way drop. The tunnel only returns to the hub after its hatch has been repaired. If the repair consumes an item the player doesn't have, they can't return. An attractive connection has become a trap.

Before admitting the player through the drop, guarantee a usable exit, make the hatch operable from the tunnel without additional resources, or communicate the commitment and provide a recovery path. Test entering with an empty inventory and loading a checkpoint inside the tunnel.

> [!tip] Evaluate actual travel costs
> A route is not automatically better because its geometric length is shorter. Count waits, loading, repeated interactions, stamina recovery and navigation errors as appropriate to the game. Keep these separate from risk or resource expenditure until you have a reason to combine them.

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].

## Compare a shortcut against a changing destination

A lift costs 20 seconds to unlock and reduces each subsequent trip between two hubs from 35 to 25 seconds. It breaks even after two trips and provides a time saving after the third.

If the next mission moves the player to another region permanently, the lift might never repay its setup time. If optional activities repeatedly send players through the hubs, it can become highly valuable.

Record the expected remaining journeys when placing a shortcut. Test a completion-focused route and an exploration-focused route separately. A shortcut can still be a satisfying discovery even if its time savings are small, but the reward should match its communicated purpose.

See [[Game Design/Level and Encounter Design/Critical Paths and Optional Exploration|critical paths]] and [[Game Design/Advanced Systems and Economy Design/Upgrade Systems|investment payback]].


## Compare shortcut value across travel directions

A fictional settlement and observatory connect by a road that takes six travel units in either direction. The observatory contains a one-time repair interaction costing three units. It opens a downhill lift from the observatory to the settlement for one unit. The lift cannot travel uphill.

The player is already at the observatory when deciding whether to repair the lift. Count only subsequent crossings, including the first return to the settlement.

| Remaining return trips | Remaining outward trips | Road only | Repair and use lift | Saving |
|---:|---:|---:|---:|---:|
| 1 | 0 | 6 | 4 | 2 |
| 2 | 1 | 18 | 11 | 7 |
| 3 | 2 | 30 | 18 | 12 |

A symmetric shortcut calculation would incorrectly credit savings on the uphill journey. Here, each downhill crossing saves five units, while each uphill crossing saves nothing. Subtract the one-time repair cost from the total downhill savings.

Now suppose an upgrade reduces the uphill road cost to three units without affecting the downhill road or lift. For two returns and one outward trip, the road-only total becomes fifteen and the repaired route becomes eight. The lift still saves seven units because the changed journey is not one it replaces.

Record direction, availability and the costs the shortcut actually substitutes for. If a lift also accommodates companions that cannot use another descent, document that as a separate benefit. See [[Game Design/World Design and Environmental Systems/Open Linear and Hub-Based Worlds|world structure]] and [[Game Design/AI and NPC Behavior Design/Companion and Ally Behavior|companion traversal needs]].
