---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/social-spaces-and-encounter-topology/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

Social spaces are places where players can see, meet, watch or interact with other people. The shape of the space and the tasks inside it influence which interactions happen.

A hub where every route leads past a workbench creates repeated encounters. A hub where the only exit is blocked by a crowd creates a different experience. Don't confuse frequency of contact with quality of contact.

## Design opportunities and exits

```mermaid
flowchart TD
    A["Arrival"] --> B["Shared courtyard"]
    B --> C["Optional group activity"]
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
