---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/regions-districts-and-spatial-identity/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on making large-scale areas distinguishable through play.

If every district has the same street width, enemy layouts and interaction rules, changing the color of the buildings only goes so far. Players recognize a place through what they see and what they do there.

Give regions their own role in the world.

| Region | Physical identity | Gameplay identity |
|---|---|---|
| Floodplain | Low paths and raised platforms. | Changing access and route planning. |
| Industrial ridge | Large silhouettes and machinery. | Vertical movement and power routes. |
| Market district | Dense stalls and intersecting streets. | Information, trade and social activity. |

The differences need to remain compatible with the shared rules. A marked traversal surface shouldn't lose its meaning just because the art set changes. Build on [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] and [[Game Design/Camera Movement and Traversal Design/Traversal Affordances and Environmental Communication\|traversal affordances]].

## Design borders and transitions

An abrupt edge can be a useful threshold between activities. A gradual transition may make geography more convincing. Consider what the player learns while approaching. Distant silhouettes, ambient activity, terrain and route signs can communicate that a new kind of space is ahead.

Assign each area a purpose, expected entry points, required capabilities, activity range, major landmarks and relationships with neighbors. Art, narrative and audio can then develop an identity that supports the same purpose.

If two areas do the same job, they may still be worth keeping for variety, pacing or fiction. But don't assume more named regions automatically create more meaningful exploration. Check what the player learns and how their decisions differ in each.

## Define identity through decisions, then develop the art

Two neighboring parts of an industrial basin use the same movement system. The floodplain asks players to read water conditions and look for raised routes. The ridge asks them to read height, slopes and the connections between platforms.

| Design dimension | Floodplain | Ridge |
|---|---|---|
| Route choice | Safe high walkway or conditional lower route | Longer switchback or unlocked bridge |
| Main cue | Water level marker | Visible paths and bridge frame |
| Typical movement | Flat travel, stepping around hazards | Ascents, descents and turns |
| Quiet activity | Inspect machinery | Survey the surrounding basin |

This gives environment art and audio a direction without specifying every material or sound. They can develop the location's aesthetic while sharing the gameplay language for valid traversal and danger.

When moving from floodplain to ridge, show the high route before the player needs it. A view of rising terrain and a familiar bridge frame can connect both identities.

Test whether players can describe the distinguishing rule of each place after visiting it. Recognition of a color palette alone isn't evidence of a meaningful gameplay difference. See [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] and [[Game Design/World Design and Environmental Systems/Environmental Storytelling at World Scale\|Environmental Storytelling at World Scale]].

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].

## Sketch the threshold before building the region

Ridge Walk is a fictional route between a settlement and a hillside survey station. At the settlement the player navigates by destinations and signposts. On the exposed hillside, the player chooses paths based on elevation and visible landmarks.

The sketch shows decision order, not geographic scale.

```mermaid
flowchart TD
  A[Settlement square] --> B[View of ridge]
  B --> C[Trail junction]
  C --> D[Low path]
  C --> E[High path]
  D --> F[Survey station]
  E --> F
```

The view of the ridge is a threshold. It introduces the next region's navigation language before the junction. From there, the player should be able to identify the station or a useful intermediate landmark and understand at least one difference between the routes.

| Place | Design intent | Evidence to seek |
| --- | --- | --- |
| Square | Orient toward the ridge | Player can identify the departure direction |
| View | Establish a distant goal | Player notices the station or its landmark |
| Junction | Make a meaningful route choice | Player distinguishes the two options |
| Station | Confirm arrival and orientation | Player can explain where they came from |

On the return journey, the settlement should have its own recognizable approach. A landmark that's only readable from one direction may not serve the return route.

### Region identity card

```
Region name and purpose:
Characteristic player decision:
Approach and threshold:
Recognizable landmarks:
Shared world rules:
Departure/readability on return:
What we expect players to describe:
```

Test the route with temporary graybox geometry and a few readable markers before requesting final art. If players can't distinguish the decision at the junction, determine whether the issue is route design or presentation. Use [[Game Design/World Design and Environmental Systems/World Design Playtesting and Validation#Keep three separate test layers\|the three test layers]] to separate those questions.
