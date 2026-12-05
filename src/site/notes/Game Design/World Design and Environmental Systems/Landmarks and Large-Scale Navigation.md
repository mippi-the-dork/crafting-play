---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/landmarks-and-large-scale-navigation/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on helping players build and use a mental model of the world.

A tall tower can tell the player where they are without asking them to open a map. It can also mislead if the tower looks reachable but every route toward it is blocked without explanation.

A landmark is a recognizable reference point. It becomes useful when the player can relate it to their position, direction or destination.

## Use references at different scales

| Scale | Example | Job |
|---|---|---|
| World | Mountain or distant antenna. | General orientation across regions. |
| District | Distinct building, gate or bridge. | Recognizing an area or approach. |
| Local | Sign, stair or unusual doorway. | Choosing the next route. |

Don't make every landmark a tall object. A noise, a lighting pattern, a coastline or the layout of a familiar plaza can help players recognize a place. Provide alternatives when one sensory cue may be unavailable.

## Test the view as it actually occurs

A landmark visible in an overhead editor may be obscured by hills at player height. Check it at the decision points, with the actual camera, weather and supported view settings. Use [[Game Design/Camera Movement and Traversal Design/Camera Framing and Composition\|camera framing]] and [[Game Design/Level and Encounter Design/Wayfinding and Environmental Communication\|wayfinding]].

Maps, compasses and objective markers can supplement environmental navigation. They can also draw attention away from surroundings. Choose how much navigational support fits the experience, and offer suitable options. Don't remove all assistance on the assumption that getting lost is always worthwhile.

Ask a player to return somewhere without coaching. Observe where they look, what they recognize and which wrong turns they make. This helps distinguish an interesting search from unintentionally ambiguous geography.

## Make landmarks useful from several approaches

In a basin, a beacon is visible from the dock and ridge. It disappears behind the mill on the lower path. The mill's chimney becomes a secondary reference there.

Make a sightline table before placing detail art.

| Decision point | Expected reference | If obscured |
|---|---|---|
| Dock exit | Beacon silhouette | Direction sign and coastline. |
| Square junction | Mill chimney | Route markings and local signage. |
| Ridge descent | Beacon and dock | Distinct descent entrance. |
| Mill interior exit | Door label and light | Local floor sign. |

Use the actual camera height, field of view and weather. Take screenshots facing likely arrival directions rather than showing every landmark from a privileged editor viewpoint. Record when art or geometry changes remove a useful silhouette.

The reference must answer a question. A lighthouse behind the player can still help them work out which direction leads back to the dock, but it might not tell them where to turn at the next junction.

Run an uncoached return trip after players reach the ridge. Record the points where they stop, rotate the camera or open the map. Keep navigation aids available according to the game's accessibility options. See [[Game Design/Level and Encounter Design/Wayfinding and Environmental Communication\|Wayfinding and Environmental Communication]] and [[Game Design/Level and Encounter Design/Spatial Pacing and Intensity\|Spatial Pacing and Intensity]].

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].
