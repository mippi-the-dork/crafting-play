---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/ai-decision-making-and-behavior-architecture/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on choosing decision models that support the intended behavior.

Don't start an AI feature by arguing over behavior trees versus state machines. Start with what the agent has to decide, how often the decision changes and how you want to author it.

## Compare common approaches

| Approach | How it chooses | Useful when |
|---|---|---|
| Finite-state machine | Explicit states and transitions. | Behavior has a small number of clear modes. |
| Behavior tree | Evaluates a structured hierarchy of tasks and conditions. | Reusable behavior and readable conditional logic matter. |
| Utility selection | Scores eligible choices and selects by a rule. | Several goals compete on changing conditions. |
| Action planning | Searches for action sequences that satisfy a goal. | Multiple ways can reach a goal and conditions change. |
| Scripted sequence | Executes an authored sequence with declared branches. | Timing, choreography or narrative constraints dominate. |

These can coexist. A utility selector may choose a goal, a tree execute the selected behavior and a state machine handle movement. The choice of architecture belongs to the people responsible for implementation and maintainability.

## Separate choice from execution

A chosen action should have requirements, an expected effect and a result. If requirements become invalid while it runs, decide whether to continue, cancel or reselect. A planner may select opening a door, but the door can become blocked before execution.

Avoid changing decisions every update without a reason. Define commitments, interruption conditions and fallback behavior. The agent should be able to explain why it chose something through debug information.

See [[Game Design/AI and NPC Behavior Design/Finite State Machines for Game AI\|state machines]], [[Game Design/AI and NPC Behavior Design/Behavior Trees for Game Designers\|behavior trees]], [[Game Design/AI and NPC Behavior Design/Utility-Based AI\|utility AI]] and [[Game Design/AI and NPC Behavior Design/Goal-Oriented Planning\|goal-oriented planning]]. Pick the simplest approach that supports the experience and authoring workflow.

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].

Choice and execution have different responsibilities. A rule can invalidate the chosen action while it runs.

```mermaid
flowchart TD
    A["Read relevant facts"] --> B["Choose action"]
    B --> C["Check requirements"]
    C --> D["Execute and observe"]
    D --> E{"Still appropriate?"}
    E -->|Yes| D
    E -->|No| B
```

