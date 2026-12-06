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

## Specify a hazard players can plan around

In [[Game Design/World Design and Environmental Systems/World Design Practice Exercise\|Tidebreak Basin]], imagine that a low industrial walkway becomes impassable when the water rises. The high path remains usable. Treat this as a route state rather than an arbitrary volume that immediately kills the player.

| Phase | Readable cue | Gameplay rule |
|---|---|---|
| Dry | Exposed walkway and dry gauge | Enter and cross normally. |
| Rising | Audible warning and water approaching the walkway | Crossing still allowed under the stated timing rule. |
| Flooded | Visible water over the walkway, closed entry | No new crossing. |
| Draining | Water receding, entry still closed | Wait until the route is confirmed usable. |

For this example, an in-progress crossing is allowed to finish even if the entry closes. That is an explicit gameplay rule, not a simulation of water. If the game instead pushes the player off the walkway, specify safe recovery positions, the cost of failure and how the player anticipates it.

Test each phase from both ends. Can the player see the gauge from the actual decision point, and can they find the high route after turning away? A warning at the destination is too late if the intended decision is made at the entrance.

Use [[Game Design/World Design and Environmental Systems/Time Weather and Environmental Cycles\|Time Weather and Environmental Cycles]] for timing rules and [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|Feedback and State Communication]] to match effects, audio and access.

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].
