---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/ai-simulation-and-performance-budgets/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on defining acceptable agent detail and behavior at scale.

A city has two hundred visible and distant residents. Fully evaluating every decision on every simulation update may be unnecessary. But reducing detail can cause visible changes or break consequences players care about.

## Separate simulation detail from visual detail

| Agent condition | Possible policy |
|---|---|
| Engaged with player | Detailed sensing, decision and action execution. |
| Nearby but inactive | Less frequent decisions until a relevant event occurs. |
| Distant | Abstract schedule or selected events with persistent facts. |
| Unloaded | Preserve identity and required state, reconstruct when needed. |

These are examples, not recommended rates. The appropriate budget depends on platform, agent count, gameplay, code and other systems.

Work with engineering to measure costs and select suitable update policies. Design owns which behavior must stay reliable. If a fast player reaches a distant agent before it is fully updated, make sure interaction is ready or a valid fallback exists.

## Make fidelity changes safe

An agent that stops simulating while holding a shared reservation can leave another character waiting forever. Release or persist claims according to a defined policy. If a distant event changes a quest, record the result even if no animation played.

Test high population, rapid travel, changes in simulation detail and load restoration. Compare the player's experience, not just frame time. See [[Game Design/World Design and Environmental Systems/World Streaming and Simulation Boundaries\|streaming]] and [[Game Design/AI and NPC Behavior Design/AI Authoring and Debugging\|debugging]].

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].
