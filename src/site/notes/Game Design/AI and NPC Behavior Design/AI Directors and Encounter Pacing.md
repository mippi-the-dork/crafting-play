---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/ai-directors-and-encounter-pacing/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on coordinating encounters and pressure above the individual agent level.

A director looks at the current experience and chooses whether to introduce an encounter, create a recovery interval or change the mix of threats. It isn't the same as an enemy deciding where to move.

## Define inputs and constraints

| Input | Potential use |
|---|---|
| Recent encounters | Avoid immediate repetition. |
| Player state | Consider recovery or escalating pressure. |
| Location and route | Choose legal encounter opportunities. |
| Active objective | Protect authored events or required interactions. |
| Population budget | Limit concurrent agents and effects. |

A director can use authored rules, scoring or another selection approach. Don't assume it needs to predict emotions from telemetry. A health value or damage count is only a proxy for part of the experience.

## Avoid constant intervention

Set constraints on spawn positions, timing and repeated actions. Protect quiet or authored moments. If the director reacts to every difficulty spike by removing threat, players may not learn the intended challenge. If it reacts by always escalating, it may eliminate recovery.

For example, a director may allow no new combat encounters during a scripted recovery room, cap the number of active threats and choose from authored spawn opportunities once the group leaves. The individual agents still decide how to behave.

Michael Booth's *From Counter-Strike to Left 4 Dead: Creating Replayable Cooperative Experiences* (GDC, 2009) is further reading on replayable cooperative design. Use [[Game Design/World Design and Environmental Systems/World Pacing and Travel\|world pacing]], [[Game Design/Procedural Content Design/Procedural Encounter Design\|procedural encounters]] and [[Game Design/Multiplayer Design/Multiplayer Playtesting\|multiplayer playtesting]] to evaluate the actual experience.

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].
