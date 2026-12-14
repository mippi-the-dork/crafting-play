---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/design-leadership-and-developing-designers/","dg-note-properties":{}}
---

> **Status: In Progress.** Original working chapter with practical examples; further review and presentation verification pending.

Leading a design team is not the same job as being the person who makes every design decision. A lead needs to protect the game's direction, help designers make good decisions independently and ensure that the team can evaluate the actual experience.

The exact responsibilities vary by studio. A lead may also own features, mentor designers or manage people. A design director may establish creative direction across multiple teams. Agree on the responsibilities rather than relying on a title to settle ownership.

## Delegate a decision with a clear boundary

Suppose a designer owns a traversal mechanic. They should have enough authority to investigate jump timing, movement assistance and representative obstacles without asking for approval after every adjustment.

A change that affects the entire game's movement scale or invalidates another team's committed content may need wider review. The boundary should be established before the designer discovers it by accident.

| Decision | Typical responsibility |
|---|---|
| Tune within the agreed movement contract | Feature designer |
| Change a shared movement metric | Relevant design owners with lead review |
| Choose controller implementation | Engineering in collaboration with design |
| Change delivery commitments | Design and production with affected owners |
| Resolve a conflict between creative pillars | Accountable creative or design lead |

See [[Game Design/Game Design Production and Collaboration/Feature Ownership and Decision Making|decision ownership]] and [[Game Design/Game Design Production and Collaboration/Design Pillars and Creative Direction|design pillars]]. These are examples of responsibilities, not universal reporting structures.

## Review the problem before prescribing the answer

A designer presents a combat prototype where players rarely use defense. A lead could immediately instruct them to increase enemy damage. That might produce more defensive behavior, but it could also conceal a poorly communicated threat or an unusable response window.

Ask the designer to explain the intended decision, show the relevant behavior and identify competing explanations. Help them choose the next useful test. If an urgent decision is needed, make it explicit that direction is being given rather than pretending the designer still owns that decision.

Use [[Game Design/Game Design Production and Collaboration/Design Reviews and Feedback|design reviews]] for the shared review process. The leadership responsibility is to make the designer more capable of conducting that process, not to supply every answer.

## Develop skill through appropriate ownership

Give a developing designer a bounded feature with a real player-facing question, clear constraints and a way to obtain feedback. Avoid assigning only documentation or repetitive data entry when the intended development goal is design judgment.

| Current need | Useful support |
|---|---|
| Unfamiliar with a system | Demonstrate a representative workflow and provide practice. |
| Can execute but struggles to diagnose | Review competing explanations and ask for evidence. |
| Can diagnose but lacks decision confidence | Delegate a bounded decision and review the result. |
| Ready for cross-feature ownership | Include dependency and stakeholder decisions in the assignment. |

The same designer can be experienced in one discipline and developing in another. Do not treat seniority as proof of expertise in every area.

## Protect the team's ability to find the fun

A lead needs to notice when designers are spending most of their time repairing workflows, coordinating repetitive handoffs or producing documents that nobody uses. Some of that work may be necessary, particularly at a small studio. The question is whether the arrangement is deliberate and whether it leaves enough time for design evaluation.

If a dependency repeatedly consumes design time, investigate it with the appropriate owner. A designer can define authoring requirements without becoming responsible for maintaining every tool. Work with production on the actual cost of blocked iteration. See [[Game Design/Game Design Production and Collaboration/Game Design in Production|design in production]] and [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Fundamentals|tooling fundamentals]].

## Exercise: run a developmental review

Choose a small feature that another designer owns. Before the review, agree on which decision they can make, which constraints they must honor and what evidence would help.

During the review, distinguish a question, a suggestion, a requirement and a decision. If you require a change, explain why and record the new constraint. If you merely suggest an experiment, do not convert it into a mandatory task without discussion.

Afterward, ask the designer to summarize the decision and their next investigation. Review the resulting build rather than evaluating their development solely by how closely they followed your preferred solution.

A useful measure of leadership is whether the team can make increasingly sound decisions without waiting for the lead. That does not remove the lead's responsibility for direction or difficult cross-feature decisions.

For the study path, see [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration|Game Design Production and Collaboration]].

## Increase ownership as the designer demonstrates judgment

A designer is learning to build combat encounters. The lead could specify the exact enemy placement for every room, or delegate all encounters at once. Neither approach necessarily creates useful opportunities to develop judgment.

Give the designer a bounded encounter problem, an agreed set of enemies and a clear intended player decision. Let them choose the arrangement and explain the evidence that supports it. Review the build, not just its compliance with the lead's preferred placement.

| Observed difficulty | Useful leadership response |
|---|---|
| Designer cannot identify the intended decision | Clarify the experience and model an analysis |
| Designer identifies the problem but struggles to isolate it | Help design a focused experiment |
| Designer finds a workable alternative to the lead's proposal | Evaluate it against the agreed criteria |
| Designer repeatedly demonstrates sound decisions | Broaden the scope of delegated ownership |

Do not confuse reducing oversight with removing support. The lead remains responsible for shared direction, cross-feature conflicts and the quality of the team's work. A designer should know which decisions are theirs and when they need to involve another owner.

See [[Game Design/Game Design Production and Collaboration/Feature Ownership and Decision Making|decision ownership]] and [[Game Design/Game Design Production and Collaboration/Design Reviews and Feedback|design reviews]].
