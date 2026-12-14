---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/milestones-and-readiness-gates/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on reviewing progress against evidence rather than presentation alone.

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

## Re-evaluate evidence after a candidate changes

A feature passes its acceptance review on Build A. Before the milestone, a shared input system changes and the team produces Build B. The original evidence remains useful, but it does not automatically establish that the new candidate meets every criterion.

Identify which claims the change could affect.

| Criterion | Build A | Build B after input change |
|---|---|---|
| Door restores from checkpoint | Passed | Review dependency; retain evidence only if justified |
| Interaction works with supported inputs | Passed | Retest required |
| Locked cue is readable | Passed | Retest if timing or presentation changed |
| Route remains traversable | Passed | Review affected dependencies |

An evidence state of retest required is different from failed. The team has identified a reason that previous evidence may no longer be sufficient. Don't change it to passed until appropriate evidence exists.

Define the candidate by an identifiable build and relevant data revision. If a test used a local override that isn't present in the candidate, record that difference.

```mermaid
flowchart TD
    A["New candidate"] --> B["Identify changed dependencies"]
    B --> C["Review affected criteria"]
    C --> D["Collect required evidence"]
    D --> E{"Gate requirements met?"}
    E -->|Yes| F["Accept candidate"]
    E -->|No| G["Resolve or defer decision"]
```

Not every change requires a complete rerun of every test. The responsible owners should agree on the regression scope based on the actual dependencies and risk. See [[Game Design/Game Design Production and Collaboration/Feature Handoff and Release Readiness|release readiness]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks|regression checks]].

## Exercise: distinguish a waiver from a passed criterion

A milestone candidate meets every required criterion except a documented accessibility issue. The authorized owner decides that an internal review may proceed while the issue remains open. That decision does not make the criterion pass.

Record the actual evidence state, the scope of the exception, the responsible owner, and the condition that must be met before a later release decision. An internal review exception must not silently carry into a public release.

Use [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA|acceptance criteria]] to keep the test result separate from the release decision.

## Separate the candidate's evidence from the decision to proceed

A production review requires four results: verified traversal, readable feedback, checkpoint restoration and a representative performance capture. The first two pass, the checkpoint fails and the performance capture has not been performed.

| Criterion | Evidence state |
|---|---|
| Traversal | Pass |
| Feedback | Pass |
| Checkpoint restoration | Fail |
| Performance capture | Not tested |

Two of four criteria passing does not establish that the feature is 50% ready. The missing evidence may concern mandatory release requirements, and a failed checkpoint may make the delivery unacceptable regardless of the number of successful tests.

The authorized owner might permit an isolated internal demonstration that avoids reloading. Record that as a limited decision to proceed, not an acceptance of the feature. Keep the failed and untested states intact and identify what must happen before a broader review.

If the candidate changes, inspect which evidence still applies. A corrected checkpoint implementation needs appropriate regression testing, while unchanged and independent evidence may remain useful.

See [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA|acceptance criteria]] and [[Game Design/Game Design Production and Collaboration/Feature Ownership and Decision Making|decision ownership]].

## Interactive exercise: Readiness Review

```play-lab
readiness-review
```

Start with passing traversal and feedback, failed checkpoint restoration and untested performance. Authorize an isolated internal demonstration and inspect the decision: the evidence stays unchanged. In this fictional policy the demonstration requires passing traversal and feedback and excludes the unresolved behaviors; it never authorizes release. Set both remaining criteria to Pass to reach Ready for acceptance decision, not automatic approval. Change one to Retest required to see the gate reopen. The preceding evidence table provides the fallback.
