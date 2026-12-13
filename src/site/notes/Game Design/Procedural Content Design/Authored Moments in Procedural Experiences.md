---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/authored-moments-in-procedural-experiences/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on protecting deliberate gameplay and narrative moments within variable content.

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

### Reserve the conditions, not just the room

Imagine a beacon reveal that needs the player to arrive from a particular approach, with the beacon initially unlit and enough uninterrupted time to recognize the extraction route. A fixed room is only part of that contract. The generated challenge before it might leave an unresolved pursuit, an unavailable interaction or an arrival direction that hides the reveal.

| Required property | Generation responsibility |
|---|---|
| Beacon starts unlit | Preserve initial world fact |
| Reveal readable on entry | Select compatible entrance |
| Player can activate beacon | Satisfy interaction requirements |
| Opportunity to inspect exit | Preserve appropriate transition conditions |

A protected moment does not need to be identical every time. The approach, surrounding scenery and previous activities can vary while the relationships in the table remain intact. Conversely, placing the same room in every mission does not guarantee that the player experiences the same moment.

Test two deliberately different generated approaches using the same authored scene. Capture the player state at entry, active threats, camera view and actual available interactions. If the scene depends on a resource that the previous module can consume, the generator must account for that dependency or the scene must support the resulting state.

Work with narrative, level design and engineering to identify which conditions are mandatory and which are preferences. Reserving every aesthetic detail as a hard constraint can unnecessarily eliminate useful variation. Reserve the conditions that make the authored activity work, then evaluate the remaining differences in play.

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

## Exercise: preserve the conditions of a reveal

A generated approach leads to a fixed overlook where the player should first see a landmark. One generated route already exposes the landmark from a preceding room. The overlook still exists, but its intended reveal no longer works.

Define the necessary visibility conditions before and at the overlook. Test alternative arrival paths, camera heights and optional routes. If early visibility is acceptable, change the moment's purpose from first reveal to orientation or confirmation.

A protected authored location is only part of the contract. The generator also needs to preserve the relevant preceding experience or explicitly support its variation.

## Preserve a protected moment across different arrival times

An authored overlook should give the player four uninterrupted seconds to recognize a beacon before a threat begins. The player can move freely throughout the scene. The generator selects either a short approach taking six seconds or a long approach taking ten seconds. A threat is scheduled at absolute time twelve seconds after entering the approach. Assume no other demands, and that the approach ends precisely when the player arrives at the overlook.

| Approach | Arrival | Threat begins | Uninterrupted time at overlook | Meets four-second requirement? |
|---|---:|---:|---:|---|
| Short | 6 s | 12 s | 6 s | Yes |
| Long | 10 s | 12 s | 2 s | No |

Both approaches connect to the correct room, and neither requires changing the authored geometry. The failure concerns the relationship between two activities rather than the placement of either activity.

Consider a policy that begins the threat at the later of its original scheduled time and four seconds after arrival. The short approach retains the twelve-second trigger; the long approach moves it to fourteen seconds. The required opportunity is now preserved in both fixtures. This is an authored timing rule, not a guarantee that the player spends four seconds looking at the beacon. If leaving early is permitted, specify what happens when the player does so; don't lock movement merely to satisfy the measurement.

A threat that is already active before arrival cannot be corrected merely by delaying a new spawn. Account for pursuit, existing hazards and player-controlled interruptions when defining the transition. Observe actual recognition and threat perception in a playable build. See [[Game Design/AI and NPC Behavior Design/AI Directors and Encounter Pacing|encounter scheduling]] and [[Game Design/World Design and Environmental Systems/World Pacing and Travel|uninterrupted recovery]].
