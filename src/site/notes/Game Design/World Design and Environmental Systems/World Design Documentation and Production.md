---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/world-design-documentation-and-production/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on coordinating world structure, content and environmental rules across teams.

The map says the bridge is open, the quest spreadsheet says it requires power, and an NPC route uses it before the player reaches the generator. The project has three versions of the same world rule.

Give the team a shared reference for connections and conditions.

## Useful world artifacts

| Artifact | What it records |
|---|---|
| World graph | Regions, routes, direction, access conditions and costs. |
| Region brief | Role, identity, goals, entry points and activity patterns. |
| State contract | Authoritative facts, transitions and persistence. |
| Content inventory | Locations, activity types, dependencies and owners. |
| Metrics reference | Character and camera requirements, travel assumptions. |
| Test matrix | Route, state, arrival and recovery cases. |

Use stable identifiers for locations and connections so a moved bridge doesn't require renaming every reference. Keep the current state contract linked to quests, AI navigation and world art. This doesn't mean every discipline must edit the same document.

## Prove the workflow

Build a representative region with actual traversal, environmental changes, NPC interactions and a save or return cycle. Measure what it takes to produce another region using the intended tools. Don't estimate the whole world from one hand-built showcase.

Engineers and technical designers can provide validation and visualization tools. Designers specify which data relationships matter and what an invalid result means. Production coordinates capacity and dependencies. See [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|3Cs specifications]], [[Game Design/Game Design Production and Collaboration/Prototypes and Vertical Slices\|vertical slices]] and [[Game Design/AI and NPC Behavior Design/AI Authoring and Debugging\|AI authoring and debugging]].

Joel Burgess's *How We Used Iterative Level Design to Ship Skyrim and Fallout 3* (GDC, 2014) is further reading on iterative production at world scale.

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].
