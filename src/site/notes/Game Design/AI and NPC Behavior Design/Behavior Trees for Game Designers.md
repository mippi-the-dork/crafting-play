---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/behavior-trees-for-game-designers/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on reading behavior trees as structured decisions and actions.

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

Example priority tree, expressed in evaluation order:

| Priority | Required conditions | Task |
|---:|---|---|
| 1 | Threatened and retreat possible | Retreat |
| 2 | Player visible and attack available | Attack |
| 3 | Sound known | Investigate |
| 4 | No earlier branch succeeds or runs | Patrol |

Each sequence must define what happens if the condition changes while an action is running. Retreat might interrupt patrol but should release its reserved destination when canceled.

The example tree prioritizes retreat, attack, investigate, then patrol. The compact diagram shows initial eligibility on one evaluation, not the full tick or failure semantics. The table above specifies the actual conditions. Read it alongside your implementation's execution rules.

```mermaid
%%{init: {"flowchart":{"nodeSpacing":12,"rankSpacing":24,"padding":7}}}%%
flowchart TD
    S["Selector, highest<br/>priority first"] --> R{"Retreat eligible?"}
    R -->|Yes| A["Retreat"]
    R -->|No| Q{"Attack eligible?"}
    Q -->|Yes| B["Attack"]
    Q -->|No| I{"Sound known?"}
    I -->|Yes| C["Investigate"]
    I -->|No| P["Patrol"]
```

### Trace the status of a sequence across evaluations

Consider a sequence with three tasks: reserve an interaction slot, travel to its approach point and use the object. Assume a memory sequence that resumes the currently running child instead of restarting successful children on every evaluation. This is an explicit fixture assumption, not a rule shared by all behavior tree implementations.

| Evaluation | Reserve | Travel | Use | Sequence result |
|---|---|---|---|---|
| 1 | Success | Running | Not visited | Running |
| 2 | Not revisited | Running | Not visited | Running |
| 3 | Not revisited | Success | Running | Running |
| 4 | Not revisited | Not revisited | Success | Success |

Now interrupt the sequence during evaluation two. Its outstanding travel request must be canceled or made irrelevant to the new behavior. The reservation must be released if no other activity owns it. A later travel callback cannot cause the old sequence to use an object that another agent has reserved.

The sequence's Running status is not proof that useful progress is occurring. Test a travel request that remains blocked and establish a timeout or a meaningful failure condition. A fallback branch needs to handle that result.

A reactive sequence might revisit earlier conditions on subsequent evaluations. That can be useful for detecting changed eligibility, but a reservation task must not create a new claim on every revisit. Check the chosen tree implementation's actual task lifetime and abort semantics with engineering. Describe the intended observable behavior before deciding which node type to use.

## Build reusable behaviors

A move action can accept a target and travel constraints. A search behavior can accept a remembered location. Shared tasks reduce duplication, but don't hide meaningful differences behind poorly named configuration values.

Make debug views show the selected branch, active leaf, relevant facts and failure reason. If a movement leaf fails, determine whether the tree chooses a fallback or simply retries forever. Test a running action that never completes.

Alex J. Champandard and Philip Dunstan's [*The Behavior Tree Starter Kit*](https://www.gameaipro.com/) in *Game AI Pro*, chapter 6, is further reading. Use [[Game Design/AI and NPC Behavior Design/AI Authoring and Debugging\|AI authoring and debugging]] for making decision logic inspectable.

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].

## Trace a running branch rather than reading only the graph

A guard's tree selects a sequence containing Find Cover, Move to Cover and Attack. Finding cover succeeds, movement returns Running and the attack hasn't started. On the next decision update a grenade lands nearby, making Retreat eligible.

| Evaluation | Current outcome |
|---|---|
| Find Cover | Success, destination reserved |
| Move to Cover | Running |
| Retreat becomes eligible | Depends on interrupt policy |
| Move is aborted | Release the cover reservation |
| Retreat starts | Select a valid destination |

In a reactive priority tree, a higher-priority condition may interrupt a running branch. A tree with different memory or abort policies may continue the current action. Don't assume the drawing alone specifies that behavior.

A task returning Success should mean its declared result actually occurred. If Move to Cover returns Success as soon as it submits a movement request, the next task might attack from the original position. Distinguish accepted requests from completed actions.

## Avoid accidental fallback loops

If Find Cover fails because every position is occupied, the tree may fall through to another branch. If no fallback offers a valid action, repeated evaluation can create rapid retries with no useful change.

A fallback might hold the current position, request a different set of candidates or retry after a relevant change. Make failures visible in the debug trace. A Retry node isn't a substitute for an exit policy.

Epic's [*Behavior Tree Overview*](https://dev.epicgames.com/documentation/en-us/unreal-engine/behavior-tree-in-unreal-engine---overview) documentation describes Unreal Engine's event-driven approach. Other tree implementations can use different evaluation and interruption semantics. Use [[Game Design/AI and NPC Behavior Design/AI Authoring and Debugging\|AI Authoring and Debugging]] to expose active branches and [[Game Design/AI and NPC Behavior Design/AI Affordances and Smart Objects\|AI Affordances and Smart Objects]] to verify cancellation of shared claims.


## Test what happens when a previously successful requirement changes

A station attendant reserves a counter, travels for two evaluations and then performs service. The counter becomes unavailable after the first travel evaluation. Compare a memory sequence that does not revisit the reservation requirement with a reactive policy that checks ownership before continuing travel. Assume service itself also requires valid ownership at commit.

| Evaluation | Memory sequence | Reactive policy |
|---:|---|---|
| 1 | Reserve succeeds; travel running | Reserve succeeds; travel running |
| 2 | Travel succeeds; service rejected because claim is invalid | Ownership check fails; abort travel and choose fallback |
| 3 | Fallback may run | Fallback may continue |

Neither policy permits an invalid service effect. The difference is how early the changed requirement interrupts the activity. A reactive policy must not acquire a fresh reservation on every evaluation; its ownership check should be free of duplicate acquisition effects.

If the memory sequence has no final eligibility check, it could commit an invalid effect. If the reactive policy repeatedly retries a closed counter without a changed condition, it may never reach a useful fallback. Define the failure result and retry conditions separately from the tree shape.

See [[Game Design/AI and NPC Behavior Design/AI Affordances and Smart Objects|interaction claims]] and [[Game Design/AI and NPC Behavior Design/AI Decision Making and Behavior Architecture|interruption policy]].
