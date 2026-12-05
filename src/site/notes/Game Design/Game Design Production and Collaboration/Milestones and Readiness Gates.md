---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/milestones-and-readiness-gates/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on reviewing progress against evidence rather than presentation alone.

A milestone is a planned point at which the team delivers something or makes a decision. A readiness gate is a decision about whether the work meets the conditions to move forward. They often occur together, but reaching the date isn't the same as meeting the conditions.

## Specify the decision before the review

| Example review | Evidence to bring | Possible decision |
|---|---|---|
| Concept review | Playable experiment, stated intent and known unknowns. | Explore, change direction or stop. |
| Slice review | Representative build, pipeline results and open risks. | Commit, narrow scope or investigate. |
| Feature review | Integrated behavior and acceptance tests. | Accept, return for changes or defer. |
| Release review | Candidate build, regression results and unresolved defects. | Approve, hold or approve a documented exception where allowed. |

Terms such as alpha, beta and content complete vary between publishers and studios. Ask what the milestone actually requires. A content-complete build may still need extensive debugging, balancing and accessibility evaluation.

## Don't confuse a demo with evidence of readiness

A demo level runs at 60 frames per second on the lead developer's machine. That tells you something about that build and machine. It doesn't tell you whether the game meets performance targets everywhere, especially under worst-case loads.

Define representative conditions. If streaming matters, include a route that crosses streaming boundaries. If checkpoints matter, load a save and retry the encounter. If the game supports multiple control methods, include them.

At the review, record which criteria are met, which aren't, what remains unknown and who can authorize a change in scope or quality. A conditional acceptance needs a named condition, owner and follow-up date.

A red milestone isn't permission to cut every remaining test. Work with production and leadership to reset the plan or remove approved scope. Use [[Game Design/Game Design Production and Collaboration/Feature Handoff and Release Readiness\|release readiness]] to distinguish feature approval from the wider decision to ship.

For the study path, see [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|Game Design Production and Collaboration]].
