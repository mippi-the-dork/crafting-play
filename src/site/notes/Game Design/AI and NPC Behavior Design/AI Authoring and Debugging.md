---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/ai-authoring-and-debugging/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on helping designers inspect, tune and maintain agent behavior.

An enemy doesn't attack. Without useful debug information, the team may spend hours adjusting attack scores when the actual problem is an invalid navigation destination.

Designers need tools that explain the behavior, not just a graph full of nodes.

## Useful information to expose

| Debug view | What it answers |
|---|---|
| Agent role and active mode | What behavior is supposed to be running? |
| Perception and memory | What facts were received, when and from where? |
| Decision trace | Which options were eligible and why was this one selected? |
| Action status | Is the action running, complete, blocked or canceled? |
| Navigation | What destination and route were requested and what failed? |
| Shared claims | Who owns the reservation or attack permission? |

Record recent events with a useful order or timestamp. A single live value may change before the designer can inspect it. Provide a way to reproduce a situation and compare tuning variants.

### Make a decision capture reproducible

A useful capture should let the team reconstruct the first unexpected choice without requiring someone to reproduce an entire play session. Suppose a guard selects an investigation point even though a higher-priority alert appears to be active. The selected action alone cannot explain why.

Record the values that the decision actually consumed, not merely the current values in the inspector after the choice. Include the evaluation update, relevant evidence identities, eligible candidates, rejection reasons, scores or priorities, chosen action, and the result reported by execution. Include configuration identity when designers compare behavior variants.

```markdown
Fixture and agent:
Decision update:
Evidence available to the agent:
Current action and commitment:
Candidate actions:
Rejected candidates and reasons:
Selection rule and chosen action:
Execution request and result:
Expected behavior:
```

Use the capture to distinguish a valid decision made from stale information from a decision that violates the intended rules. If the agent correctly selected an unreachable destination because reachability was not considered, changing a priority might conceal the underlying problem. Add a better eligibility requirement or an explicit failure response instead.

Engineering owns the implementation and cost of instrumentation. Design and QA should agree on the questions the evidence needs to answer. Keep verbose traces optional, especially for large crowds, so routine authoring does not require the entire simulation to run with expensive diagnostics enabled.

## Build safe authoring patterns

Expose meaningful parameters with units, sensible ranges, validation and clear names. Let designers reuse behavior assets or templates without requiring them to know every technical detail. Avoid silent invalid configurations.

Work with engineers and technical designers to maintain tools. A designer should describe the needed workflow and expected behavior. Jonas Gillberg's GDC 2016 session [*AI Behavior Editing and Debugging in Tom Clancy's The Division*](https://gdcvault.com/play/1023055/AI-Behavior-Editing-and-Debugging) is further reading on authoring and managing behavior complexity. See [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|shared specifications]] and [[Game Design/Game Design Production and Collaboration/Game Design Documentation\|documentation]].

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].

[[Game Design/Technical Game Design/Debugging Gameplay Behavior\|Gameplay debugging]] and [[Game Design/Design Tooling and Data-Driven Design/Gameplay Debug Visualization\|debug visualization]] apply to behavior traces, while [[Game Design/Design Tooling and Data-Driven Design/Designer-Facing Tool UX\|tool UX]] helps make those traces useful to designers.

## Trace from the first wrong decision

A designer notices a guard who keeps running toward a closed door. The debug overlay only shows its destination. That's not enough to tell whether the guard knows the door is locked, believes it can open it or is repeatedly trying a route that has already failed.

A useful trace might look like this:

| Time | Layer | Explicit result |
|---:|---|---|
| 1.0 | Perception | Heard sound at mill |
| 1.1 | Decision | Investigate selected |
| 1.2 | Navigation | Partial route, locked gate |
| 1.3 | Execution | Move rejected, no usable route |
| 1.4 | Decision | Alternate route requested |

The last entry gives you a specific outcome to verify. If instead the guard repeats Investigate with the same invalid destination every update, investigate its failure policy. Don't start by making it walk faster.

## Build authoring tools around real tasks

A designer tuning awareness needs to see the sight range, cone, occlusion checks and current exposure separately. A tactical designer needs the invalid candidates as well as the chosen position. Show why invalid options were rejected.

Preserve the agent ID, relevant tuning revision, inputs and selected actions in a reproducible trace. For random choices, capture the seed and relevant state where feasible. Avoid relying on a seed alone if execution order or other inputs affect results.

Use [[Game Design/Design Tooling and Data-Driven Design/Gameplay Debug Visualization\|Gameplay Debug Visualization]] and [[Game Design/Design Tooling and Data-Driven Design/Designer-Facing Tool UX\|Designer-Facing Tool UX]] for readable tools and [[Game Design/Design Tooling and Data-Driven Design/Data-Driven Gameplay Definitions\|Data-Driven Gameplay Definitions]] for keeping shared tuning distinct from runtime instance state.

## Separate decision failure from action failure

An enemy on a balcony fails to move into cover. The debug record shows that two points were evaluated.

| Decision layer | Recorded result |
|---|---|
| Perception | Player visible |
| Eligibility | Point A occupied, B available |
| Scoring | B scores 0.82 |
| Commitment | Reserve B succeeds |
| Action | Route to B becomes invalid |
| Recovery | Release B and reevaluate |

The selection was valid when it happened. Increasing the cover score won't repair an invalid route. The first incorrect behavior would be keeping the reservation or trying the same blocked route without an appropriate recovery policy.

When reporting this to engineering or a technical designer, include the agent's role, the scene, the relevant inputs, the candidate list and rejection reasons, the reservation outcome and the action result. If the failure occurs after an environmental change, record the change relative to the decision. An isolated screenshot of a target point won't contain that information.

```
AI issue record
- Scenario and starting state:
- Expected player-facing behavior:
- Agent role:
- Relevant perception and memory:
- Candidate validity and scores:
- Selected action and reservation:
- Action result:
- Expected recovery:
- First unexpected result:
- Reproduction and owner:
```

A designer can use this record to identify whether to tune the intended behavior, adjust the layout or ask engineering to investigate shared state and navigation. Don't require every designer to debug the underlying implementation before reporting a reproducible defect.


## Capture the decision's inputs rather than the inspector's latest values

A fictional service drone evaluates Repair and Recharge at update 12. Both activities are eligible. The authored rule selects the higher score, with no switching margin in this fixture. Recharge wins with 0.7 against Repair at 0.4. At update 13, a new fault report raises Repair to 0.9. The drone has not yet reached its next scheduled decision opportunity.

| Captured value | Update 12 decision | Update 13 inspector |
|---|---|---|
| Repair score | 0.4 | 0.9 |
| Recharge score | 0.7 | 0.7 |
| Selected activity | Recharge | Recharge |
| New decision evaluated? | Yes | No |

An inspector showing only the latest scores makes Recharge appear to violate the selection rule. The selection was valid when evaluated. Whether waiting until the next decision opportunity is acceptable depends on the declared interruption and update policies.

For a useful trace, associate the chosen activity with the exact evaluation identity, configuration revision and input snapshot. Distinguish values evaluated for selection from values updated afterward. Include rejected candidates and reasons, not merely scores for the winner.

Test an ordinary changed input, an urgent event that requires immediate reevaluation and an invalidated current action. The trace should help identify which policy applies rather than encourage arbitrary score adjustments. See [[Game Design/AI and NPC Behavior Design/Utility-Based AI|utility comparisons]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks|repeatable fixtures]].
