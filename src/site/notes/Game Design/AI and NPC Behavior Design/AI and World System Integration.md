---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/ai-and-world-system-integration/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on coordinating agent decisions with shared environmental state, quests and access.

A pump drains a tunnel. The player can use it, but every NPC still takes the high road. Or worse, an NPC uses the tunnel while it is flooded.

The world condition is shared information. The agent's knowledge of it and its ability to act on it may not be.

## Track world facts and agent-specific rules

| World change | Agent consequence to define |
|---|---|
| Gate opens | Navigation permits eligible agents, discovery or report may update their knowledge. |
| Workstation breaks | Reservations and interactions cancel or fail safely. |
| Alarm activates | Relevant agents receive a defined alert event. |
| Region unloads | Simulation detail changes, authoritative state persists. |
| Quest advances | Agent role or required availability may change. |

Avoid giving every agent perfect knowledge of every world change. An agent may discover the blocked route when attempting it. Some shared navigation constraints need to update immediately to prevent invalid movement even if the NPC hasn't learned the cause.

## Handle authored moments

A story scene may require a character to reach a destination or be available for dialogue. Define how it interacts with ongoing behavior. Interruptions may be allowed, deferred or resolved through a fallback. Don't let a quest advance to a state that requires an NPC who has already been permanently removed unless recovery is designed.

Use [[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|environmental persistence]], [[Game Design/World Design and Environmental Systems/World Streaming and Simulation Boundaries\|simulation boundaries]], [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|quest states]] and [[Game Design/AI and NPC Behavior Design/AI Knowledge Memory and Beliefs\|agent knowledge]]. The two practica in this revision model route availability and limited agent knowledge separately so their results can be inspected before combining them in a build.

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].
