---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/behavior-trees-for-game-designers/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on reading behavior trees as structured decisions and actions.

A behavior tree is a hierarchy of nodes used to organize decisions and actions. Designers can often read the tree and see which behavior is eligible, running or failing. That doesn't mean the tree will automatically produce readable gameplay.

## Learn the basic node roles

In a common implementation:

| Node | Typical behavior |
|---|---|
| Selector | Tries children until one succeeds or is running. |
| Sequence | Tries children in order, stopping on failure or running. |
| Condition | Checks a fact or requirement. |
| Action | Attempts an operation and reports status. |
| Decorator | Alters eligibility, timing or the status of a child. |

Execution details vary between implementations. Some trees reevaluate priority branches each update, while others remember a running child until it completes or is interrupted. Agree on the actual semantics.

Example priority tree:

```text
Selector
  Sequence: threatened AND retreat possible -> Retreat
  Sequence: player visible AND attack available -> Attack
  Sequence: sound known -> Investigate
  Patrol
```

Each sequence must define what happens if the condition changes while an action is running. Retreat might interrupt patrol but should release its reserved destination when canceled.

The example tree prioritizes retreat, attack, investigate, then patrol. The compact diagram shows initial eligibility on one evaluation, not the full tick or failure semantics. The text tree above specifies the actual conditions. Read it alongside your implementation's execution rules.

```mermaid
flowchart TD
    S["Selector, highest priority first"] --> R{"Retreat eligible?"}
    R -->|Yes| A["Retreat"]
    R -->|No| Q{"Attack eligible?"}
    Q -->|Yes| B["Attack"]
    Q -->|No| I{"Sound known?"}
    I -->|Yes| C["Investigate"]
    I -->|No| P["Patrol"]
```

## Build reusable behaviors

A move action can accept a target and travel constraints. A search behavior can accept a remembered location. Shared tasks reduce duplication, but don't hide meaningful differences behind poorly named configuration values.

Make debug views show the selected branch, active leaf, relevant facts and failure reason. If a movement leaf fails, determine whether the tree chooses a fallback or simply retries forever. Test a running action that never completes.

Alex J. Champandard and Philip Dunstan's *The Behavior Tree Starter Kit* in *Game AI Pro* is further reading. Use [[Game Design/AI and NPC Behavior Design/AI Authoring and Debugging\|AI authoring and debugging]] for making decision logic inspectable.

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].
