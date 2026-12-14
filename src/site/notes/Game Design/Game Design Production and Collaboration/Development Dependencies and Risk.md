---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/development-dependencies-and-risk/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on finding blockers and uncertain assumptions before they turn into missed commitments.

A level designer can block out a room before the new climbing system is finished. They can't confirm that the room's ledges work until the agreed movement metrics are available. That's a dependency, and it's more useful to describe it than to label the whole room blocked.

## Name the deliverable, not just the team

A dependency says what one task needs from another. Specify the required output, its owner, what can happen in parallel and what happens if it arrives late.

| Dependency | Work that can proceed | Work that must wait |
|---|---|---|
| Climb metrics | Room layout sketches. | Final ledge positioning and traversal validation. |
| Enemy state interface | Encounter planning. | Reliable scripting of enemy transitions. |
| Localized objective keys | Quest flow and placeholder text. | Language-specific layout and final text validation. |

A critical path is the longest chain of dependent work in a simplified task network. It establishes a lower bound on completion time. Limited staff, integration queues and shared equipment can make the actual plan longer. Independent tasks on paper aren't necessarily independent if the same person must perform them.

## Keep a small risk register

A risk describes something that might happen. An issue is already happening. Record both without treating every concern as a catastrophe.

| Risk | Trigger | Owner | Response |
|---|---|---|---|
| Climb height may be reduced | Test character fails target ledge repeatedly | Movement feature owner | Verify metrics before final art. |
| Cue may be masked in combat | Players miss it in representative combat tests | Audio and design leads designate an owner | Try alternate timing and redundant cues. |
| Save data may become incompatible | Old test save loads invalid state | Engineering owner | Agree on migration or supported reset before release. |

Identify likelihood and impact separately. Coarse labels can support discussion but don't magically become reliable probabilities. State the assumptions and when you'll review them.

A timeboxed investigation of an unknown can make a plan more credible. If it doesn't resolve the question, decide whether to extend it, reduce scope or stop. Use [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility\|feature scoping]] to revise the plan and [[Game Design/Game Design Production and Collaboration/Design Production Practice Exercise\|the Workshop Access exercise]] to try a small dependency schedule.

For the study path, see [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|Game Design Production and Collaboration]].

[[Game Design/Technical Game Design/Game State Across Saves and Sessions\|Save compatibility]] and [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration\|stable references]] are examples of dependencies that can outlast the current milestone.

## A dependency graph isn't a staffing plan

Suppose an approved mechanic requires a two-day implementation, followed by two separate one-day integration tasks, then a one-day test. Both integration tasks depend on implementation, and testing requires both integrations.

With two available integration owners, the shortest elapsed schedule is four days. If one person needs to complete both integration tasks, it takes five, assuming no other work. The prerequisite graph hasn't changed. The resource constraint has.

```mermaid
flowchart TD
    A["Implementation: 2 days"] --> B["Integration A: 1 day"]
    A --> C["Integration B: 1 day"]
    B --> D["Test: 1 day"]
    C --> D
```

A useful plan identifies the actual constrained owner, not just the number of parallel branches. The diagram shows a four-day dependency lower bound, not a promise of four-day delivery.

## Investigate the cheapest high-impact uncertainty

If the feature needs AI navigation through a door, verify whether the door can expose an appropriate traversal contract before finalizing every encounter. A one-hour test may reveal a week of work the schedule didn't account for.

Write a risk response as an action with a trigger. If three representative routes fail for the agreed agent type, stop final layout work and review the movement contract. The trigger makes it easier for people to know when the risk has become an issue.

Use [[Game Design/Game Design Production and Collaboration/Design Production Practice Exercise\|Workshop Access]] for a worked scheduling example and [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility\|Feature Scoping and Feasibility]] for effort estimates.

## Identify which work can proceed without the final asset

For [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise#Production variant: take Signal Crossing into a playable build\|the Signal Crossing production variant]], final animation is useful for the integration review, but it is not required to verify the resource rule. Treat the gameplay contract as an early dependency. A placeholder device, temporary accepted cue and test map can support the first test while final presentation is being explored.

| Deliverable | Depends on |
|---|---|
| First rule test | Approved state and resource contract |
| Representative cues | Event meanings and supported access requirements |
| Integrated review | Working gameplay plus representative presentation |
| Second placement | Authoring instructions and validated configuration |

A dependency is not a staffing estimate. If one person authors the test map and the widgets, work competing for that person may still need to be sequenced. Production and the responsible leads decide the plan.

Don't declare the feature blocked because an asset is missing if a meaningful test can proceed. Don't use that same placeholder result to claim that final readability or polish is ready. See [[Game Design/Game Design Production and Collaboration/Prototypes and Vertical Slices#Choose the readiness question before adding polish\|the slice example]] and [[Game Design/Game Design Production and Collaboration/Feature Handoff and Release Readiness#Hand off the second placement\|the handoff requirements]].

## Identify float without assuming the team can spend it anywhere

A small feature has an approved contract, two parallel implementation tasks and a final integration test. In this example, the contract takes one day, the core behavior takes four days, the presentation takes two and integration takes one. The two implementation tasks use separate people and both depend on the contract.

| Task | Earliest days | Latest days for Day 6 completion |
|---|---|---|
| Contract | 1 | 1 |
| Core behavior | 2 through 5 | 2 through 5 |
| Presentation | 2 through 3 | 4 through 5 |
| Integration | 6 | 6 |

Presentation has two days of scheduling float under these assumptions. It could finish on Day 5 without moving the integration date. A three-day delay would instead cause a Day 7 completion.

```mermaid
flowchart TD
    A["Contract: 1 day"] --> B["Core: 4 days"]
    A --> C["Presentation: 2 days"]
    B --> D["Integration: 1 day"]
    C --> D
```

Float belongs to the schedule and its assumptions. It isn't automatically two extra days of available effort for every discipline. If the presentation owner is also needed on another feature, a resource conflict may change the plan. If presentation is required to review core behavior before integration, the dependency graph is incomplete.

Use float to discuss which delays can be absorbed and which require a new decision. Recalculate it after a meaningful scope or dependency change rather than treating the original schedule as permanent.

See [[Game Design/Game Design Production and Collaboration/Design Production Practice Exercise|Workshop Access]] for the difference between dependency constraints and shared staffing constraints.

## Plan around a dependency that changes the design question

A movement prototype depends on a temporary capsule and placeholder animation. A final animation is not needed to establish whether a jump can cross a gap, but may be essential to judge whether landing recovery is readable.

Separate the two questions and identify the minimum evidence each requires. The first can proceed with a measured trajectory; the second needs representative feedback and timing.

```mermaid
flowchart TD
    A["Movement contract"] --> B["Trajectory fixture"]
    A --> C["Representative animation"]
    B --> D["Crossing feasibility"]
    B --> E["Integrated landing review"]
    C --> E
```

This does not mean the animation team should wait until trajectory testing finishes. It means the review has two different dependencies. Record which assumptions remain provisional until integration, and avoid presenting the earlier test as final experience validation.

## Establish a trigger for acting on a risk

A feature depends on a new navigation capability. The team has a fallback encounter design that avoids it, but changing to the fallback late would require rebuilding several rooms.

Record a trigger that leaves enough time to act. Assume the final integration review is on Day 12, the fallback requires three working days and its verification requires two more. With consecutive working days and no overlap, the fallback must begin no later than Day 8 to finish on Day 12.

| Risk record | Example |
|---|---|
| Uncertainty | Navigation capability not yet verified in representative content |
| Evidence needed | Successful traversal of the supported obstacle |
| Trigger | No adequate evidence before work begins on Day 8 |
| Response | Adopt fallback scope and verify its route |
| Owner | Feature owner with production and engineering |

A trigger is not a prediction that the dependency will fail. It is a point at which the team must make a decision to retain the ability to deliver.

See [[Game Design/Game Design Production and Collaboration/Milestones and Readiness Gates|readiness gates]].
