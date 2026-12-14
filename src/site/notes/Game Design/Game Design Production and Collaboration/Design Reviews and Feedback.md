---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/design-reviews-and-feedback/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on getting useful decisions from design reviews.

A review where ten people list things they'd change isn't necessarily a useful design review. If the designer leaves with twenty contradictory action items, the team has made the problem bigger.

## Set up the review

Say what decision you need. Include the current feature intent, the build or artifact, the question being reviewed and any constraints. Let people know whether they're reviewing a rough experiment or a candidate for approval.

A rough combat prototype might need a decision about attack commitment. Reviewing its temporary particle effects as if they were final art isn't a good use of that time. But if the particles make it impossible to read the attacks, they're relevant to the test.

## Separate observations from prescriptions

| Feedback | Useful follow-up |
|---|---|
| "I got hit three times while opening the door." | Identify when control was restricted and what the player saw. |
| "Add a dodge cancel." | Identify the problem the cancel is meant to solve and test alternatives. |
| "This doesn't fit our game." | Identify the pillar or experience that conflicts with it. |
| "We can't build this by Friday." | Identify the dependency, capacity or scope constraint. |

A senior developer's opinion can help identify a risk, but their title doesn't replace evidence. A design review is also not a representative player study. Use [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior\|observation]] and [[Game Design/Playtesting Iteration and Evidence/Player Interviews and Feedback\|player interviews]] to investigate experience problems with the intended audience.

An effective review separates the evidence from possible solutions. The decision has an owner and a test.

```mermaid
flowchart TD
    A["Show current build and intent"] --> B["Record observations"]
    B --> C["Identify design problem"]
    C --> D["Compare possible changes"]
    D --> E["Choose owner and next test"]
```

## Leave with a decision

Record which changes are agreed, which require investigation, and which recommendations were declined. For each action, identify an owner and a point at which the team will review the result.

If the review can't resolve a disagreement, identify who has authority over that decision. See [[Game Design/Game Design Production and Collaboration/Feature Ownership and Decision Making\|feature ownership]]. A decision to test two variants is a valid outcome if the evidence needed and the time allowed are clear.

Give useful feedback without turning it into a judgment of the person who did the work. The goal is a better game. If the review reveals that different departments were working from different requirements, fix that communication problem as well as the feature.

For the study path, see [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|Game Design Production and Collaboration]].

## Separate the kind of review from the kind of evidence

A review of a puzzle prototype is about whether the rule creates an interesting problem. A review of its final presentation may focus on whether clues are readable. Both are useful, but mixing them without a clear goal can send the designer in several directions at once.

| Review | Question | Useful evidence |
|---|---|---|
| Exploration | Is this worth developing? | Playable alternatives |
| Design contract | Do we understand the desired behavior? | Rules, states and failure cases |
| Integration | Do the parts work together? | Shared build and reproducible examples |
| Readiness | Can we accept the current result? | Agreed criteria and known gaps |

When someone says a jump feels floaty, ask where in the experience they noticed it. A slow upward curve, a delayed landing response and a camera that lags behind the character can produce similar descriptions. They require different investigations.

## Record what was decided, not just what was said

A useful decision record might say: reduce landing input lock for this test because players understood the obstacle but couldn't respond after touchdown. Owner: movement designer. Verify in the landing fixture and the representative combat encounter. Revisit if the shorter recovery enables unintended attack cancels.

Record options that weren't chosen and the reason if it matters to future work. Don't treat the rejected idea as a personal defeat or add it to the backlog by default.

Use [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes\|Diagnosing Symptoms and Root Causes]] and [[Game Design/Camera Movement and Traversal Design/Movement Tuning and Playtesting\|Movement Tuning and Playtesting]].

## Run a review from evidence rather than taste

Invite the owners needed for a specific relay review. One person has observed repeated cancellations, another wants a shorter animation, and another wants a clearer success sound. Before choosing a solution, identify which moment is actually causing a problem.

Start the shared build at the same state. Demonstrate one cancelled attempt and one completed attempt. Compare the visible progress with the declared result and the charge counter. Ask each owner what they observed and which decision would resolve the uncertainty.

| Finding | How to follow it up |
|---|---|
| Charge spent during cancellation | Reproduce and fix against the approved rule |
| Player expects immediate completion | Investigate the accepted and completed cues |
| Hold is tiring even when understood | Evaluate timing and alternative supported inputs |
| Animation owner needs a different duration | Review the intended commitment rule and presentation |

The meeting ends when a decision or an investigation has an owner and an expected outcome. It does not need to end with a vote on every creative suggestion. Use [[Game Design/Game Design Production and Collaboration/Cross-Disciplinary Collaboration#Review a feature where every part works alone\|the integrated review]] and [[Game Design/Playtesting Iteration and Evidence/Prioritizing Design Changes#Copy-ready decision record\|the decision record]].

## Decide whether disagreement is about goals, evidence or solutions

For a related analytical lens, see [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK Model]]. Use the model's review questions to identify the specific decision that needs revisiting. The framework is a way to frame the question, not a substitute for testing the feature.

During a combat review, one designer says an enemy is too difficult and another says the enemy is doing exactly what it should. A discussion about health values can continue indefinitely if the team has not established what each person is evaluating.

Ask each reviewer to describe the observed behavior and the intended experience.

| Disagreement | Example | Useful next step |
|---|---|---|
| Goal | Should this be a teaching encounter or a mastery challenge? | Resolve the encounter's purpose |
| Evidence | Did players recognize the windup before being hit? | Review recordings or gather observations |
| Interpretation | Was a late dodge caused by cue readability or reaction demands? | Compare plausible explanations |
| Solution | Reduce damage or increase recovery time? | Test alternatives against the agreed problem |

The appropriate action depends on the disagreement. If the encounter's purpose is unresolved, comparing damage values won't establish the answer. If the goal is clear but the observed behavior is disputed, gather the relevant evidence instead of voting on a diagnosis.

A reviewer can have a useful observation without having the right solution. Record that observation separately so the team can investigate it even if the proposed change is rejected.

End the review with a decision, a defined experiment or an explicit escalation to the person responsible for the unresolved goal. Don't leave five contradictory suggestions in the task list as though all of them were approved changes.

See [[Game Design/Game Design Production and Collaboration/Feature Ownership and Decision Making|decision ownership]] and [[Game Design/Playtesting Iteration and Evidence/Playtesting Iteration and Evidence|playtesting and evidence]].

For using reviews to develop a designer's judgment, see [[Game Design/Game Design Production and Collaboration/Design Leadership and Developing Designers|Design Leadership and Developing Designers]].

## Preserve a rejected alternative without making it an active task

A review compares shortening an enemy windup with making its existing cue easier to distinguish. The team chooses to investigate cue readability first. The other proposal may still be useful if the investigation reveals a timing problem.

Record the approved investigation separately from alternatives that were considered but not selected.

| Decision record | Example |
|---|---|
| Approved next action | Test the clearer cue at existing timing |
| Deferred alternative | Shorten the windup only if evidence supports a timing problem |
| Revisit evidence | Players recognize the cue but cannot respond under intended conditions |
| Owner | Encounter designer, with animation and QA support |

A rejected solution is not necessarily a bad idea; it may address a different problem or be inappropriate under current constraints. Keeping it as context avoids repeating the same debate, while keeping it out of the active task list avoids conflicting changes.

See [[Game Design/Game Design Production and Collaboration/Feature Ownership and Decision Making|decision ownership]] and [[Game Design/Game Design Production and Collaboration/Iterative Design in Production|iteration]].
