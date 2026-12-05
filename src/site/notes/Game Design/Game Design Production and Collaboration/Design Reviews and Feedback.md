---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/design-reviews-and-feedback/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on getting useful decisions from design reviews.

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
