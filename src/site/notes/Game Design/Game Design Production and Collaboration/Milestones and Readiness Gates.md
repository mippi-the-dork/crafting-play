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

## Use explicit evidence states rather than percentage complete

A feature review is scheduled for Friday. The team has completed most of its tasks, but the checkpoint case hasn't been tested and the intended controller feedback is still missing. A progress bar saying 90% complete doesn't establish readiness.

| Criterion | Evidence state | Decision |
|---|---|---|
| Base interaction works | Verified in candidate | Met |
| Checkpoint restoration | Not yet tested | Unknown |
| Required cue | Known missing | Not met |
| Representative performance | Verified only in test map | Insufficient evidence |

Unknown is not a pass or a failure. It tells the team what remains to be investigated. A gate based on required criteria should remain open until the relevant evidence is available or an authorized change to the requirement is agreed.

## Distinguish approval to learn from approval to scale

A pre-production review can approve another experiment because the team found a promising direction. A production readiness review may require proof that designers can repeatedly author the intended content with the available tools and budget. Don't require a rough prototype to meet final release standards, but don't use its success to claim those standards are met either.

Record the specific build and evidence behind each decision. If a candidate changes, revisit the affected criteria. Use [[Game Design/Game Design Production and Collaboration/Prototypes and Vertical Slices\|Prototypes and Vertical Slices]] and [[Game Design/Game Design Production and Collaboration/Feature Handoff and Release Readiness\|Feature Handoff and Release Readiness]].
