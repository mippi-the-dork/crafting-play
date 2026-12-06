---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/macro-progression-and-world-gating/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on controlling access without undermining exploration.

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

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].
