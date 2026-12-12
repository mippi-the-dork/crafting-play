---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/landmarks-and-large-scale-navigation/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on helping players build and use a mental model of the world.

A tall tower can tell the player where they are without asking them to open a map. It can also mislead if the tower looks reachable but every route toward it is blocked without explanation.

A landmark is a recognizable reference point. It becomes useful when the player can relate it to their position, direction or destination.

## Use references at different scales

| Scale | Example | Job |
|---|---|---|
| World | Mountain or distant antenna. | General orientation across regions. |
| District | Distinct building, gate or bridge. | Recognizing an area or approach. |
| Local | Sign, stair or unusual doorway. | Choosing the next route. |

Don't make every landmark a tall object. A noise, a lighting pattern, a coastline or the layout of a familiar plaza can help players recognize a place. Provide alternatives when one sensory cue may be unavailable.

### Separate recognizing a place from choosing a connection

A fictional plaza has a tower visible to the north and two paths that initially head north. One path leads around a canal toward the tower. The other ends at a closed service gate. The tower is an excellent reference for general direction, but it cannot by itself distinguish the useful path.

Give each path a cue that explains its local relationship to the destination. A bridge sign, visible opening or recognizable continuation can establish the usable route. Avoid adding another equally distant tower just because players choose the wrong path.

Test three questions independently. Can the player identify the tower? Can they establish which direction it lies in? Can they select a connection that actually reaches it? Record where the first incorrect answer occurs.

| Observed behavior | Investigation |
|---|---|
| Tower not recognized | Silhouette, scale or prior introduction |
| Direction misunderstood | View coverage and spatial orientation |
| Correct direction, wrong path | Local connection information |
| Correct path, unexpected closure | Access condition and alternate route cues |

Repeat the test on the return journey, when the tower may be behind the player. A useful landmark network does not require every reference to remain visible at all times. It supplies enough overlapping information for players to recover their orientation when a reference disappears. This is especially important in layered spaces where the apparent direction of a destination is not the direction of its entrance.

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

## Test orientation when the main landmark disappears

Build a short route in a greybox. The player starts at the dock and needs to reach the ridge. A beacon is visible above the ridge from the dock, but a building hides it along the mill approach. A chimney remains visible from the mill and a distinctive stair leads toward the ridge.

```mermaid
flowchart TD
    Dock[Dock] --> J[Square]
    J --> M[Mill approach]
    J --> R[Ridge stairs]
    M --> R
    R --> B[Beacon]
```

This diagram shows connections, not sightlines. Walk each approach using the actual player camera. At the square, the beacon should help establish the general direction. At the mill, the chimney identifies the current location, but the stair still needs to be distinguishable as a route. A distant landmark and a usable local turn are different pieces of information.

### Compare two navigation conditions

Use the same layout, destination and initial instructions. In one version, retain an objective marker. In another, present the environmental references without that extra directional marker, where participants can comfortably use that condition. Keep other accessibility aids available. Test first-time approaches with comparable groups rather than asking the same player to forget a route they have learned.

Record at each junction:

- [ ] Does the player identify the destination or a useful reference?
- [ ] Do they choose a route that can reach the destination?
- [ ] Can they recognize where they are once the main landmark disappears?
- [ ] Can they return to the dock from the ridge?
- [ ] Does night, rain or a different camera setting remove the information they relied on?

Don't equate a slower return trip with a failure. A player may choose to investigate something on the way. Ask them where they intended to go before classifying a wrong turn.

> [!tip] Distinguish orientation from route selection
> The player can know that the beacon is north and still not know how to get around the mill. If they consistently face the correct direction but select an impassable approach, add information about the usable connection rather than another distant landmark.

For practical examples of navigation aids, see [Wayfinding in The Level Design Book](https://book.leveldesignbook.com/process/blockout/wayfinding).

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].


## Check landmark coverage across approaches and conditions

A fictional basin has three decision points: Dock, Mill and Ridge. For each point, identify at least one reference that provides enough orientation for the next intended route decision. In this small fixture, each listed reference is assumed recognizable, correctly interpreted and sufficient for that specific decision. Those assumptions need separate verification in a greybox.

| Decision point | Clear conditions | Fog |
|---|---|---|
| Dock | Beacon, coast marker | Coast marker |
| Mill | Beacon, chimney | None |
| Ridge | Beacon, stair marker | Stair marker |

All three points have a reference in clear conditions, but only two do in fog. Adding a fourth distant landmark that is also obscured in fog does not improve the fog coverage. Adding a readable local route marker at Mill restores coverage to three of three.

Now test arrivals from the reverse direction. If the coast marker cannot be seen from the return approach to Dock, that arrival is a separate uncovered decision point. A location having one useful landmark somewhere nearby does not establish coverage for every approach.

Use a coverage table to find missing information before adding more visual landmarks. The count is a design diagnostic, not a measure of player comprehension. Verify visibility with actual geometry, camera settings and environmental conditions, then observe whether the player understands the connection. See [[Game Design/Camera Movement and Traversal Design/Camera Framing and Composition|camera framing]] and [[Game Design/World Design and Environmental Systems/Time Weather and Environmental Cycles|environmental variation]].
