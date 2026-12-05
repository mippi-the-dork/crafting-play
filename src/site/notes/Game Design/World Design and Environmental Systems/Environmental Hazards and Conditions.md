---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/environmental-hazards-and-conditions/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on designing environmental pressure as readable gameplay.

A rising river can change the route, threaten resources and create a reason to seek higher ground. If the player only discovers the current is too strong after being swept away, the problem might be the cue rather than the hazard.

## Define the hazard contract

| Property | Example question |
|---|---|
| Source | Where does the hazard originate? |
| Extent | Which positions or objects are affected? |
| Timing | When does it activate, change or end? |
| Effect | What happens to movement, health or access? |
| Counterplay | How can players avoid, mitigate or exploit it? |
| Recovery | What happens after failure? |

A weather effect can be presentation only, or it can alter visibility, friction, NPC behavior and traversal. Don't let the same term refer to different authoritative conditions without documenting them.

## Make conditions legible

Give the player enough information to make decisions. A flooded tunnel might have visible water marks and a gate indicator. If weather changes in the background, players need a way to understand whether the condition will clear and what else they can do.

Decide which agents are affected by the same rules. If NPCs can walk through a hazard the player cannot, there should be an intentional reason and a cue when it matters. Use [[Game Design/AI and NPC Behavior Design/AI Navigation and Movement\|AI navigation]] and [[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|environmental state]] to agree on these interactions.

Test overlapping hazards. A slippery surface and strong wind may be manageable separately but create impossible control demands together. Recovery and alternatives need to remain valid under the conditions the game can actually generate.

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].
