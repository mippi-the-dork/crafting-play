---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/designing-with-environment-artists/","dg-note-properties":{}}
---

> **Status: In Progress.** Original working chapter with practical examples; further review and presentation verification pending.

Level design and environment art share the same playable space. A greybox establishes spatial and gameplay relationships, while environment art establishes visual identity, material character, composition and the appearance of the world. Neither discipline can work entirely independently of the other.

A designer should explain what the space needs to support and which measurements or relationships are important. Environment artists should have room to solve the visual problem without unintentionally changing the gameplay contract. Exact ownership varies by studio.

## Distinguish requirements from temporary geometry

A greybox doorway might be represented by three plain cubes. The important requirement could be that a player carrying an object can pass through and turn on the other side. The cubes themselves are not necessarily the final design.

| Spatial requirement | What to communicate |
|---|---|
| Traversal clearance | Required occupied space, including carried objects and supported actions. |
| Sightline | What must be visible, from where, and before which decision. |
| Cover | Which positions are protected and which remain exposed. |
| Landmark | What helps players establish orientation. |
| Access state | How a route communicates availability or restriction. |
| Camera space | Where the view must remain usable during representative actions. |

Use [[Game Design/Level and Encounter Design/Level Design Documentation|level design documentation]] to establish the spatial contract and [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration|movement metrics]] to establish its relevant dimensions.

## Review changes in gameplay terms

Suppose an artist adds a decorative beam to an entrance. The passage still looks wide enough, but its collision prevents the player from carrying a required crate through it. Removing every beam is not necessarily the solution.

Review the actual transport path together. The beam might be repositioned, the opening enlarged or the collision changed if the resulting visual relationship remains credible. The designer establishes the required path; the art and engineering owners establish a suitable representation.

Likewise, a change to visual composition may obscure a necessary cue without changing collision. Test both the physical and informational paths through the space.

## Make the important constraints visible in a handoff

Use annotated views, simple proxy volumes and a playable fixture to explain the relevant requirements. Mark dimensions that are strict and those that may vary. Avoid dimensioning every temporary prop when only one clearance or sightline matters.

A useful handoff can include:

```
Player task:
Required approach and exit:
Relevant character and carried-object dimensions:
Important sightlines and decision points:
Collision and affordance requirements:
Flexible visual or spatial elements:
Representative camera positions:
Known performance or content constraints:
Environment art owner and design reviewer:
```

Keep this reference current as the rules evolve. If the required movement clearance changes, identify affected spaces and shared assets rather than expecting every artist to discover the change independently.

## Exercise: review the same space at two stages

Build a small room with an entrance, a required interaction and two exit choices. Establish what the player must be able to see before committing to an exit. Record a baseline traversal using representative character capabilities.

Replace the proxies with a more detailed treatment. Add visual identity and useful environmental cues without assuming the original silhouettes are sacred. Compare collision clearance, recognition of the exits, camera behavior and actual route choices.

If a problem appears, identify the affected requirement before prescribing an asset change. A missed exit might be caused by weak visual emphasis, an obstructed view or an objective that provides no reason to look there.

See [[Game Design/Level and Encounter Design/Greyboxing and Blockouts|greyboxing]], [[Game Design/Level and Encounter Design/Wayfinding and Environmental Communication|wayfinding]] and [[Game Design/Game Design Production and Collaboration/Cross-Disciplinary Collaboration|cross-disciplinary collaboration]].

For the study path, see [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration|Game Design Production and Collaboration]].

## Separate movement clearance from the visual opening

An environment artist replaces a blockout doorway with a detailed frame. The visible opening remains the same width, but decorative collision extends inward. The player can see an apparently usable route that the character cannot traverse.

For a fictional fixture, assume a character needs 0.90 m of unobstructed width in a straight approach. The visual opening is 1.20 m wide. If collision intrudes 0.20 m on each side, the remaining clearance is 0.80 m, which falls short by 0.10 m.

| Fixture | Visible opening | Collision clearance |
|---|---:|---:|
| Blockout | 1.20 m | 1.20 m |
| Detailed doorway | 1.20 m | 0.80 m |
| Required straight approach | Not prescribed | At least 0.90 m |

This simplified calculation is not a universal character dimension or a guarantee that diagonal approaches, animation, cameras or carried objects will fit. Test those separately where supported.

Communicate the required clearance and readable affordance, then let the environment artist propose the visual treatment and work with the collision owner on the implementation. If the required dimensions change, update the spatial contract and inspect affected placements.

See [[Game Design/Level and Encounter Design/Greyboxing and Blockouts|blockouts]] and [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production|character specifications]].
