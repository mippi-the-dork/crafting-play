---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/development-dependencies-and-risk/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on finding blockers and uncertain assumptions before they turn into missed commitments.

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

A timeboxed investigation of an unknown can make a plan more credible. If it doesn't resolve the question, decide whether to extend it, reduce scope or stop. Use [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility\|feature scoping]] to revise the plan and [[Game Design/Game Design Production and Collaboration/Design Production Practicum\|the Workshop Access exercise]] to try a small dependency schedule.

For the study path, see [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|Game Design Production and Collaboration]].

[[Game Design/Technical Game Design/Game State Across Saves and Sessions\|Save compatibility]] and [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration\|stable references]] are examples of dependencies that can outlast the current milestone.
