---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/ai-decision-making-and-behavior-architecture/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on choosing decision models that support the intended behavior.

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

### Decide when an action becomes interruptible

Consider a delivery drone carrying a parcel to a station. A new request appears while it is placing the parcel. The delivery effect is committed only at the end of the placement action. The new request has higher priority than ordinary travel, but it is not an emergency.

Compare two policies. One reselects at every decision opportunity and immediately cancels placement when the new request wins. The other allows travel to be interrupted but permits placement to finish once it enters a declared commitment phase. Both can use the same action library and selection architecture.

| Condition | Immediate reselection | Committed placement |
|---|---|---|
| New ordinary request during travel | Reselect | Reselect |
| New ordinary request during placement | Cancel | Finish placement |
| Forced disable | Cancel | Cancel |
| Delivery already committed | Preserve result | Preserve result |

The last row protects a completed world effect from being undone by a later choice. Do not require a planner to roll back actual world changes simply because its predicted plan is abandoned.

Test whether repeated higher-priority requests prevent the drone from ever completing a useful activity. If so, decide whether the interruption policy, priority values or request frequency is the problem. Choosing a different AI architecture will not automatically resolve a poorly specified commitment contract.

## Compare architectures using the same problem

A wounded guard wants to protect a passage, but an approaching enemy may make healing or retreat more useful. The guard can only move, attack, heal and wait. Several architectures could organize those actions.

| Approach | How the guard might decide |
|---|---|
| FSM | Enter Wounded, then Healing or Retreat according to explicit transitions |
| Hierarchical state machine | Share emergency transitions across active combat states |
| Behavior tree | Try eligible high-priority branches before ordinary defense |
| Utility AI | Score healing, retreat and defense using current facts |
| GOAP | Search for a sequence of actions that achieves a goal such as Safe and Healed |
| HTN | Decompose an authored task such as Recover into a suitable method and its subtasks |

GOAP is goal-oriented action planning. HTN means hierarchical task network planning. Both can produce a sequence of actions, but they organize the search differently. GOAP typically searches through actions that change the represented world state. HTN planning uses authored ways of breaking compound tasks into smaller tasks.

A reactive system can reconsider when information changes. A planner may produce a sequence to execute across several actions. Neither automatically guarantees better behavior, and both need conditions for interruption and failure.

## Separate behavior selection from the action library

A healing action can have the same requirements and effects in all these systems. It requires an available item, starts an animation, restores health only at the declared commit point and reports interruption or completion. Changing from a tree to a planner shouldn't require inventing a different healing rule.

Jeff Orkin describes a combination of action planning and a small state machine in [*Three States and a Plan: The AI of F.E.A.R.*](https://gdcvault.com/play/1013459/Three-States-and-a-Plan) (GDC 2006). Epic's [*StateTree*](https://dev.epicgames.com/documentation/en-us/unreal-engine/overview-of-state-tree-in-unreal-engine) documentation describes a hierarchical state machine with selection and transition mechanisms inspired in part by behavior trees. These are examples of different design and implementation choices, not prescriptions for your project.

Read [[Game Design/AI and NPC Behavior Design/Finite State Machines for Game AI\|Finite State Machines for Game AI]], [[Game Design/AI and NPC Behavior Design/Behavior Trees for Game Designers\|Behavior Trees for Game Designers]], [[Game Design/AI and NPC Behavior Design/Utility-Based AI\|Utility-Based AI]] and [[Game Design/AI and NPC Behavior Design/Goal-Oriented Planning\|Goal-Oriented Planning]]. Choose an approach based on the problems designers will author and debug repeatedly.

## Treat a decision budget as part of the specification

A fictional guard can evaluate nearby patrol points or investigate a reported disturbance. Set a decision budget and define what happens if it cannot evaluate every option before the next update. It could retain its previous valid choice, use an approved fallback, or continue the search at a later update.

| Test condition | Expected design behavior |
|---|---|
| No useful target | Return to a valid patrol or idle |
| Target becomes invalid | Cancel or replace the decision |
| Budget exhausted | Use the stated fallback |
| New urgent event | Reconsider according to priority |

Don't require designers to prescribe thread scheduling or low-level search optimizations. Specify the response the player should see and the conditions under which the NPC may retain, interrupt or replace a decision. Engineers can then choose an implementation that meets that contract.

See [[Game Design/Theory/Case Studies/Upcoming Case Studies/Chess - Game Theory|the chess case study]] for a simple search-cost example and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks|test fixtures]] for repeatable validation.


## Compare interruption policies using the same action library

A fictional station drone performs maintenance tasks that require three consecutive beats. Each completed task earns one service credit. An ordinary inspection request arrives at the beginning of beats two and five, and takes one beat. The drone has six beats, starts maintenance immediately, and resumes maintenance from zero progress after interruption. Inspection requests remain pending until served.

| Policy | Beat 1 | Beat 2 | Beat 3 | Beat 4 | Beat 5 | Beat 6 |
|---|---|---|---|---|---|---|
| Immediate ordinary interruption | M | I | M | M | I | M |
| Finish committed maintenance | M | M | M | I | I | M |

M represents a maintenance beat and I represents inspection. Immediate interruption completes no maintenance tasks and both inspections. Committed maintenance completes one maintenance task and both inspections, but the first inspection waits two beats before starting.

This is not a universal reason to prefer commitment. If the first inspection must start no later than beat two, the second policy fails that service requirement. A third policy could permit interruption when the request has a deadline that cannot otherwise be met. Define emergency interruption separately from ordinary priority.

The action library, task durations and arrival schedule are identical in the two cases. The difference is the interruption contract. A state machine, behavior tree, utility selector or planner could implement either policy.

Record task completions, request wait time and lost progress when comparing architectures. If a selection model supports the required behavior but is difficult for designers to author or debug, that is another valid production concern. See [[Game Design/AI and NPC Behavior Design/AI Authoring and Debugging|AI authoring and debugging]] and [[Game Design/AI and NPC Behavior Design/AI Playtesting and Verification|verification]].
