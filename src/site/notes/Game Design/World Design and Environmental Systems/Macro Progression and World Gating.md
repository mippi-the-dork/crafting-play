---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/macro-progression-and-world-gating/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on controlling access without undermining exploration.

The player can see the old dam long before finding a way inside. When they repair a power relay, the bridge opens and that familiar landmark becomes a destination.

This is a progression gate. It ties access to a condition rather than merely placing a barrier in the way.

## Define gate types

| Gate | Condition |
|---|---|
| Capability | Acquire a movement verb or tool. |
| Knowledge | Learn a code, route or solution. |
| World state | Restore power, drain a passage or change an area's state. |
| Narrative | Complete an agreed quest dependency. |
| Resource | Have the required item or payment. |
| Soft gate | Threat or cost discourages entry without forbidding it. |

A soft gate isn't a reliable hard prerequisite. If a skilled player can survive the high-level area, decide whether that should be supported. Don't write a story event that assumes every player took the easier route if the game lets them skip it.

### Find circular prerequisites before building the world

A fictional maintenance region requires a key to enter a workshop. The workshop contains the only tool capable of opening a storage room. The storage room contains the only key to the workshop. All three facts are initially false: the player has no key, no tool and no access to either destination.

```mermaid
flowchart TD
    A[Workshop access] --> B[Acquire tool]
    B --> C[Storage access]
    C --> D[Acquire key]
    D --> A
```

The dependency cycle has no initial entry point. Listing each individual gate as valid does not establish that the complete objective is achievable.

One solution is to place the key somewhere already reachable. Another is to give the workshop a supported alternate entrance that does not require the key. Those solutions create different activities. The first preserves the access sequence, while the second makes discovering another connection useful.

Test the smallest initial state before adding optional objectives. Enumerate what the player can actually acquire, then reevaluate the gates after each acquisition. If the set of reachable facts stops changing before the required objective is available, investigate the missing prerequisite.

A cycle is not inherently wrong. A repeatable production system may intentionally reuse its outputs, provided it has the starting resources needed to begin. The defect here is the absence of a legal starting transition. Use this distinction when reviewing progression dependencies rather than rejecting every cyclic relationship.

## Check both access and return

Write the gate condition, its cue, who can change it, whether it can close again and what happens if a player is already inside. If a checkpoint can restore the old world state, verify that the character isn't stranded on the wrong side.

A shortcut might depend on opening a gate from within a region rather than obtaining an external key. This can let the player discover the layout before they compress the route. In an open world, keep mandatory dependencies separate from optional discoveries. See [[Game Design/Level and Encounter Design/Critical Paths and Optional Exploration\|critical paths]], [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|quest state dependencies]] and [[Game Design/Advanced Systems and Economy Design/Progression Curves and Gates\|progression gates]].

## A gate is a rule shared by several systems

The pump is required to reach the beacon in [[Game Design/World Design and Environmental Systems/World Design Practice Exercise\|Tidebreak Basin]]. The player can reach the gatehouse from the ridge without activating the pump, so the gatehouse approach needs to communicate the remaining condition.

| State | Mill tunnel | Beacon gate | Player response |
|---|---|---|---|
| Pump inactive | Closed | Closed | Find pump control or return. |
| Pump active | Open | Open | Reach beacon using either available approach. |

The baseline pump action is irreversible. If you introduce a reversible pump, you've changed more than a switch interaction. A player already beyond the gate might lose their return path. Add a rule for reopening from inside, a separate exit, or protection against closing the gate while it would strand the player.

Consider a skilled player jumping over the gate. If this route is intentionally supported, the objective's prerequisites must account for it. If not, verify the barrier using actual maximum movement capabilities, not just the default walk speed.

Create a test case for each entrance before and after activation. Observe whether the player understands why the route is closed and what can change it. A locked door with no feedback isn't automatically a useful goal. See [[Game Design/World Design and Environmental Systems/World Design Practice Exercise\|World Design Practice Exercise]], [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|Quest States and Dependencies]] and [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|Movement Metrics and Level Integration]].

## Separate forward access from return access

Consider a fictional maintenance complex. The player needs to turn on a relay in the yard to open a powered bridge. The bridge leads to a control room. From inside the control room the player can turn off the relay. The initial design has no other route back across the bridge.

```mermaid
flowchart TD
    Y[Relay yard] -->|Power on| B[Bridge]
    B --> C[Control room]
    C -->|Power off| X[Bridge closes]
```

The first part of the journey is reachable. The last transition can strand the player. If the control room contains the exit objective, that may be acceptable after completion, but if the player needs to return to the yard or retrieve equipment it is a progression failure.

Define an explicit return rule before building the level. One option is a mechanical exit latch that opens a separate maintenance hatch from the control room regardless of power. Another is to disallow turning off the relay if doing so would strand the player, with a readable reason. These options produce different kinds of play. A return latch allows the player to experiment with power. A lockout prevents a particular action.

| Starting state | Test action | Expected outcome with hatch |
|---|---|---|
| Yard, power off | Approach bridge | Bridge unavailable |
| Yard, power on | Cross bridge | Control room reachable |
| Room, power off | Use return hatch | Yard reachable |
| Saved in room, power off | Reload | Hatch remains usable |

For a small graph, you can enumerate states by pairing the player's location with the relevant world flags, rather than checking the map once. If power is binary and there are three rooms, there are at most six such combinations before adding more variables. Some may not be reachable at all. The goal is to find reachable states from which a required objective or recovery path is no longer possible.

> [!warning] Test the checkpoint, not just the doorway
> If loading restores a player's location but not the corresponding gate state, a route that works during normal play can fail after a reload. Test the stored combination of location, state, required item and recovery access.

A project can deliberately allow sequence breaks. Write the supported bypass in the objective dependency rules, and verify later events and access from the skipped state. See [[Game Design/Level and Encounter Design/Critical Paths and Optional Exploration\|Critical Paths and Optional Exploration]].

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].


## Test whether optional spending consumes a mandatory prerequisite

A fictional survey station requires two power cells to open its exit. The player starts with three cells, and no more can be acquired during this visit. An optional archive costs two cells to open. Both interactions permanently consume their stated cost, and each can be completed only once. The exit ends the visit.

| Starting choice | Cells remaining | Can open exit? |
|---|---:|---|
| Preserve all cells | 3 | Yes |
| Open archive | 1 | No |
| Open archive with four starting cells | 2 | Yes |

The archive is individually affordable in the baseline, but spending on it prevents completion of the mandatory objective. A resource gate must account for competing uses of the same resource, not just the minimum inventory needed at the gate itself.

One recovery policy reserves two cells for the exit, rejecting archive access when it would violate that reserve. Another adds a one-cell recovery cache accessible after opening the archive. Both preserve a winning continuation, but the reserve removes an optional spending decision while the cache introduces another activity. A third possibility is to make the archive and exit consume different resources.

Enumerate the reachable resource and gate states before deciding which solution fits the intended experience. If deliberate failure is allowed, communicate the commitment before spending and establish what restarting or recovering costs. Use [[Game Design/Advanced Systems and Economy Design/Resource Sources and Sinks|resource flow]] and [[Game Design/World Design and Environmental Systems/World Topology and Spatial Organization|state-dependent topology]] to check the complete route rather than each gate in isolation.
