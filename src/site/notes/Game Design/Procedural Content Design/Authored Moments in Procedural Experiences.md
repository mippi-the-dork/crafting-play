---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/authored-moments-in-procedural-experiences/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on protecting deliberate gameplay and narrative moments within variable content.

The player reaches a ridge just as the storm clears and a distant structure becomes visible. The moment depends on orientation, timing and the player's ability to stop and look. A terrain generator that places the ridge behind an obstruction can break the scene without producing an invalid map.

Some experiences need to be authored deliberately.

## Define what must remain intact

A designer can reserve a specific moment within a generated structure. That reservation might include a fixed location, a required activity sequence or a set of conditions that must be satisfied before the moment occurs.

| Authored moment | What surrounding content must respect |
|---|---|
| Tutorial demonstration | Required mechanic and clear feedback. |
| Environmental reveal | Sightline, approach direction and readable framing. |
| Character encounter | Relevant people, world state and interaction space. |
| Tactical setpiece | Entry routes, threat relationships and counterplay. |
| Quiet recovery | Enough separation from threats and interruptions. |

The location doesn't always need to be fixed. A generator can place the moment in any compatible space. What needs to stay fixed is the relationship that supports it. If the reveal depends on seeing the structure from below, the system needs to preserve that view rather than simply place a marker at an arbitrary point.

## Design the transitions

A strong authored scene can lose its effect when variable content immediately before it changes the player's state. A character might deliver a solemn line during a fight, or the player might arrive at a carefully tuned boss encounter with far more equipment than expected.

Define the acceptable state range before the moment. It might include completed objectives, available equipment, camera conditions or threat pressure. If a player arrives outside that range, decide whether the design adapts, delays the scene or permits a different outcome.

Avoid forcing the player into a scripted sequence simply because the generator placed the scene there. If they can approach from several directions, test those approaches instead of assuming the route you used while authoring.

Use [[Game Design/Narrative and Quest Design/Narrative Pacing\|Narrative Pacing]], [[Game Design/Level and Encounter Design/Environmental Storytelling\|Environmental Storytelling]], [[Game Design/Level and Encounter Design/Spatial Pacing and Intensity\|Spatial Pacing and Intensity]], [[Game Design/Procedural Content Design/Designer Intent and Creative Control\|Designer Intent and Creative Control]] and [[Game Design/Procedural Content Design/Procedural Level and World Design\|Procedural Level and World Design]].

[[Game Design/AI and NPC Behavior Design/AI Directors and Encounter Pacing\|AI directors]] can select systemic encounters while respecting authored moments and recovery intervals.

## Specify what a generated approach must preserve

In [[Game Design/Procedural Content Design/Procedural Content Design Practice Exercise\|Field Station]], the beacon is fixed between Challenge and Extraction. Imagine that the beacon activation includes a deliberate reveal of the extraction route. Reserving the beacon room alone doesn't guarantee that moment.

Give the room a small contract. It needs a completed challenge, a safe observation position and enough space for the camera. Its exit must lead into a valid extraction module. Decorative objects must not obstruct the view.

| Property | Fixed or variable? |
|---|---|
| Beacon interaction and reveal | Fixed relationship. |
| Exact room position | Variable within compatible layouts. |
| Approach activity | Variable, with arrival state validated. |
| Extraction route | Variable, previewed from the beacon. |

An authored moment can itself contain systemic gameplay. The player may choose when to activate the beacon, where to stand and which route to take afterward. Don't confuse deliberate placement with a cutscene.

Inspect the scene from each supported arrival direction after generating the surroundings. If the generator can't place a valid reveal, reject that placement rather than quietly sacrificing the moment. See [[Game Design/Procedural Content Design/Procedural Content Design Practice Exercise\|Procedural Content Design Practice Exercise]] and [[Game Design/Camera Movement and Traversal Design/Camera Framing and Composition\|Camera Framing and Composition]].

## Keep authored meaning when prior events vary

An authored line saying the workshop was saved should depend on whether it was actually saved. If a procedural approach can make the pump unavailable, the subsequent scene must support that state or the generator must prevent it when the pump is required. Keep the story's fixed milestone separate from the facts that can vary. The [[Game Design/Narrative and Quest Design/Consequences Without Branching\|Harbor Relay scene contract]] offers a compact way to document those responsibilities.
