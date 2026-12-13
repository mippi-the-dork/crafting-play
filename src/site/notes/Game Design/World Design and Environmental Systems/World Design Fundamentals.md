---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/world-design-fundamentals/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on turning a collection of locations into a playable world.

A player sees a mountain from a village, learns that there's a relay station on it, takes a road through the forest and returns through a tunnel they opened along the way. The individual spaces matter, but so do the relationships between them.

World design is the work of organizing places, routes, activities, progression and environmental rules at the scale of the whole game. Level design deals more closely with the layout and play within a particular space. Those responsibilities often overlap.

## Start with what the player does there

| World promise | Design consequences |
|---|---|
| Explore an unfamiliar place | Recognizable landmarks, meaningful discoveries, reliable travel rules. |
| Survive an unstable region | Supply routes, recoverable shelter, readable changing conditions. |
| Investigate a community | Places and people with relationships, information and consequences. |
| Establish a base | Resources, access routes, expansion space and reasons to return. |

A fictional continent doesn't need every imaginable settlement, river or road. It needs enough of the relationships that support the actual experience. Fictional worldbuilding establishes what the place is and why it exists. World design asks what its geography and rules let the player experience. Work with narrative and art to keep those answers compatible.

### Define the journey before estimating the map size

Imagine a region designed around surveying a damaged industrial basin. The intended activity is to leave a familiar dock, investigate a changing route, make a useful discovery and return with a better understanding of the world. A large map is not required to establish that activity.

Start with the decisions that occur during one expedition. The player needs to select a destination, recognize a condition that changes access, choose whether to wait or reroute, and decide when to return. Place just enough locations to create those decisions. A second expedition can reuse the geography while changing its conditions or the player's knowledge.

| Intended experience | Minimum prototype requirement |
|---|---|
| Recognize a familiar region | A stable origin and recognizable references |
| Plan a journey | At least two relevant route possibilities |
| Adapt to a world change | A readable condition affecting access |
| Value a discovery | Information that changes a later choice |

These are requirements for this particular fictional region, not a checklist for every world. A game about uninterrupted travel may need a different structure.

Only expand the region once the small version demonstrates the intended activity. Extra land area creates more opportunities for scenery and travel, but it also creates work in navigation, content placement, environmental transitions and validation. Establish what the extra space contributes before using area as a measure of scope. The world designer should be able to explain the relationship between the intended journey and the proposed geography.

## Establish the macro structure

Sketch the world as locations and connections before drawing a detailed map. Decide which places are needed for objectives, which provide choices, where players can recover and which routes introduce new abilities. Distinguish a path being physically present from it being usable at that point in progression.

A five-minute journey with two meaningful decisions might be more valuable than a twenty-minute route with nothing to do. But quiet travel can also let players absorb a place, anticipate danger or regain their bearings. Measure the time and experience rather than targeting a universal number of activities per kilometer.

Use [[Game Design/World Design and Environmental Systems/World Topology and Spatial Organization\|world topology]] to define structure, [[Game Design/World Design and Environmental Systems/Macro Progression and World Gating\|macro progression]] to connect capabilities and access, and [[Game Design/World Design and Environmental Systems/World Density and Content Distribution\|world density]] to establish how much content the team needs to build.

Nels Anderson and Jake Rodkin's GDC session [*Designing for Exploration and Choice in Firewatch*](https://www.gdcvault.com/play/1022108/Designing-for-Exploration-and-Choice) (2015) is further reading on world structure in a game built around non-combat exploration and narrative.

## Start with a one-page region brief

Before building detailed terrain, establish what a small industrial basin is meant to offer. The player arrives by boat, learns why the local signal is inactive and works out how to restore it. The route network is part of the challenge.

| Design question | Example decision |
|---|---|
| What is the main goal? | Light the beacon and return to the dock. |
| What does the player learn? | Water conditions and powered access change routes. |
| What choices matter? | High or low route, optional bridge repair. |
| Where can the player recover? | The dock and designated safe spaces. |
| What connects the region visually? | Beacon silhouette, mill and ridge. |
| What can the team defer? | Detailed set dressing until routes and access work. |

Use a quick graph and a plain greybox to test the brief. Does the player have a reason to visit the mill, and can they understand the alternate approach to the gatehouse? A beautiful overview map doesn't answer those questions.

The brief isn't a replacement for narrative worldbuilding or environment art direction. It's the design contract those disciplines can build on. Revise it if the playable result changes the intended experience. See [[Game Design/World Design and Environmental Systems/World Design Practice Exercise\|World Design Practice Exercise]] and [[Game Design/World Design and Environmental Systems/World Design Documentation and Production\|World Design Documentation and Production]].

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].

## Exercise: budget the return journey

A beacon is six minutes from the dock on the outward route. Activating it changes the environment and opens a two-minute shortcut back. The outward route introduces a rule; the return allows the player to use the result.

Compare this with an unchanged six-minute return and with immediate teleportation. Each version changes the value of the intervening space, the opportunity to communicate consequences and the total time spent on the task.

Greybox all three using the same outward route. Observe whether players understand what the activation changed and whether the return provides a useful decision. The shortest return is not automatically the best, but repeating a solved journey needs a reason.


## Give a repeated journey a different purpose without changing the terrain

A survey game sends the player from camp to a relay. Two routes connect them: a canal path costing two travel units and a ridge path costing four. Both are available on the first visit. The player has a six-unit expedition allowance, spent on travel only, and must return to camp.

On the second visit, the canal is flooded and cannot be used until a pump is restored at the relay. Restoration is free in travel units. The return route can then use the canal.

| Expedition | Outward route | Return route | Total travel | Fits allowance? |
|---|---|---|---:|---|
| First, shortest trip | Canal | Canal | 4 | Yes |
| First, survey ridge | Ridge | Canal | 6 | Yes |
| Second, restore pump | Ridge | Canal | 6 | Yes |
| Second, leave pump inactive | Ridge | Ridge | 8 | No |

The same two paths now support a different expedition. On the first visit, the ridge is optional; on the second, it is necessary and restoring the pump becomes important for a successful return. If the player has no way to know that the pump can restore access, the changed route may instead feel like an unexpected trap.

A world change can make existing terrain valuable for a new reason. It does not automatically make the repeated journey enjoyable. Test the time spent traveling, the information available before departure and the decisions made during the return. Establish a recovery policy for players who cannot complete the trip.

Use [[Game Design/World Design and Environmental Systems/Exploration Loops and Discovery|exploration loops]] to define the value of the first survey and [[Game Design/World Design and Environmental Systems/World Pacing and Travel|world pacing]] to evaluate the repeated journey.
