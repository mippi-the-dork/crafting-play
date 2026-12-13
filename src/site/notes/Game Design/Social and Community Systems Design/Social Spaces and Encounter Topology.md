---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/social-spaces-and-encounter-topology/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

Social spaces are places where players can see, meet, watch or interact with other people. The shape of the space and the tasks inside it influence which interactions happen.

A hub where every route leads past a workbench creates repeated encounters. A hub where the only exit is blocked by a crowd creates a different experience. Don't confuse frequency of contact with quality of contact.

## Design opportunities and exits

```mermaid
flowchart TD
    A["Arrival"] --> B["Courtyard"]
    B --> C["Group activity"]
    B --> D["Solo route"]
    C --> E["Departure"]
    D --> E
```

This is a route graph, not a floor plan. The shared courtyard provides visibility and a chance to join. The solo route means contact isn't a toll paid to continue.

| Spatial choice | Question to test |
|---|---|
| Central landmark | Can players meet without lengthy directions? |
| Shared tasks | Can someone watch before deciding to join? |
| Seating or idle space | Does waiting block someone else's activity? |
| Private room | Are access and visibility clear? |
| Multiple routes | Can players leave or bypass unwanted contact? |

Use [[Game Design/World Design and Environmental Systems/World Topology and Spatial Organization\|World Topology and Spatial Organization]] and [[Game Design/Level and Encounter Design/Wayfinding and Environmental Communication\|Wayfinding and Environmental Communication]] for the physical spaces. [[Game Design/Social and Community Systems Design/Social Affordances and Consent\|Social Affordances and Consent]] addresses the interaction permissions.

Greybox a hub with a social activity and independent access to necessary services. Watch people who want company and people who don't. Record whether either group is forced to wait or interact.

See [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] for related chapters.

## Put the social activity beside the traffic

Picture a town with a crafting bench, a mission board and a repair minigame. Putting the minigame directly between the entrance and every necessary service causes lots of contact, but also forces people who aren't interested through a crowd.

Move it into a visible side space near the route instead. A player can see the activity while approaching the mission board, pause to watch, then enter or move on. This gives observers a way to learn the activity before committing to it.

| Layout variable | Inspect during a greybox test |
|---|---|
| Sightline into activity | Can a passerby understand what others are doing? |
| Entry width | Do spectators obstruct participants? |
| Independent routes | Can a player reach essential services alone? |
| Interaction range | Can someone choose a target in a crowded area? |
| Quiet space | Can players wait without repeated unsolicited contact? |

Compare a forced central route with an optional side route. Use identical objectives and measure how often players voluntarily join, how long essential travel takes and whether unwanted interruptions occur. A longer visit isn't necessarily a better social experience.

Use [[Game Design/Level and Encounter Design/Wayfinding and Environmental Communication\|Wayfinding and Environmental Communication]] for route readability and [[Game Design/Social and Community Systems Design/Social Affordances and Consent\|Social Affordances and Consent]] for joining behavior.

### Measure the cost of declining a social activity

Imagine a hub with an entrance, a mission board and an optional group workshop. In the first layout, reaching the board requires passing through the workshop. In the second, a separate corridor reaches the board directly.

```mermaid
flowchart TD
    A[Hub entrance] --> B[Shared junction]
    B --> C[Mission board]
    B --> D[Optional workshop]
    D --> C
```

Assign abstract walking costs of two units from the entrance to the junction, three from the junction to the board, two from the junction to the workshop and four from the workshop to the board. The direct route costs five units. The workshop route costs eight.

If the direct connection is removed, every trip to the board costs at least eight units and passes through the workshop. Restoring it gives people a way to decline the social opportunity without preventing others from using it.

The difference of three units is not inherently excessive. The design question is whether the extra travel and contact are part of the intended experience or an unnecessary condition of accessing an ordinary service.

Test the hub with people seeking interaction and people trying to reach a specific service quickly. Observe whether players recognize the optional activity, whether they can approach it deliberately and whether leaving it is straightforward. A crowded workshop may indicate unavoidable traffic rather than successful social participation.

## Compare the same services in two layouts

Set up two greyboxes using the same mission board and workbench. In the first, the group activity occupies the only path between arrival and the services. In the second, a player can reach the board without entering the activity. Both layouts let someone approach the activity from the arrival area.

### Mandatory crossing

```mermaid
flowchart TD
    A[Arrival] --> G[Group activity]
    G --> S[Services]
    S --> E[Exit]
```

### Optional gathering

```mermaid
flowchart TD
    A[Arrival] --> S[Services]
    S --> E[Exit]
    S <-->|Optional| G[Group activity]
```

These diagrams show reachability, not wall placement. In the optional layout, keep the group activity visible from the services. Provide enough room for a spectator to pause without standing inside the interaction volume. Make the exit legible from the activity, and ensure a player can leave without getting another person's permission.

Give ten testers the same task, such as collect a contract and return to the entrance. Ask half to look for a group activity and half to complete the task alone. Swap assignments and layout order on the next run. Use the results to identify behavior worth investigating, not to estimate a population-wide participation rate from ten people.

| Observation | Interpretation to investigate |
|---|---|
| People enter then leave immediately | They may not understand the activity |
| Solo trips take longer | The social space may obstruct essential travel |
| People pause outside the group | They may want to watch before joining |
| Unwanted interaction repeats | Check target selection and consent |
| People return to the group later | Check what made returning worthwhile |

Record voluntary entrances separately from forced crossings. Count whether the player actually chose to participate, rather than treating everyone who passed through the activity as socially engaged.

> [!tip] Test the busy version
> A layout with two characters may be comfortable while one with twenty is difficult to navigate. Test overlapping prompts, player collision and repeated invitations with realistic occupancy and with non-voice communication.

If the optional activity is ignored, investigate its visibility and value before moving it into the required route. Use [[Game Design/World Design and Environmental Systems/Settlements and Points of Interest\|Settlements and Points of Interest]] to check the cost of repeated visits.

## Check whether observation can occur without entering the interaction

A shared performance space contains an entrance, a viewing balcony, a stage and an exit. Anyone can enter the balcony. Stage access requires accepting a participation invitation. The intended activity lets spectators watch without receiving performer controls or taking up a performer slot.

Consider two directed route graphs with the same four destinations.

```mermaid
flowchart TD
    A[Entrance] --> V[Viewing balcony]
    V --> E[Exit]
    V -->|Accept invitation| S[Stage]
    S --> E
```

In the alternate layout, remove the balcony-to-exit connection. A spectator must enter the stage to leave, unless another recovery rule exists. If they decline participation, there is no permitted route to the exit.

| Layout | Can watch without joining? | Can leave without joining? |
|---|---|---|
| Independent balcony exit | Yes | Yes |
| Exit only through stage | Yes | No |

The problem is not the amount of walking involved. It is that a permission boundary has become a mandatory traversal requirement. Restoring an independent exit solves the reachability problem without requiring unrestricted access to the stage.

A route graph cannot establish that the resulting space is comfortable or accessible. In the greybox, also check sightlines, collision, interaction ranges and whether a spectator can recognize the exit while the performance is active.

Use [[Game Design/Social and Community Systems Design/Social Affordances and Consent|participation permissions]] and [[Game Design/World Design and Environmental Systems/World Topology and Spatial Organization|world topology]] to identify where the physical layout and the interaction rules depend on one another.
