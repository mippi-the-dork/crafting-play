---
{"dg-publish":true,"permalink":"/game-design/playtesting-iteration-and-evidence/prioritizing-design-changes/","dg-note-properties":{}}
---

> **Status: Polished.** Practical notes on selecting changes after playtesting.

Playtesting can produce more problems than the team has time to address. If every observation becomes a task, the backlog grows faster than the game improves. The designer needs a way to decide which work moves the game toward its intended experience.

Don't confuse an issue's visibility with its importance.

## Separate severity, reach and confidence

| Dimension | Question |
|---|---|
| Severity | What happens when the issue occurs? |
| Reach | Which players, situations or systems are affected? |
| Confidence | What supports the explanation, and what remains unknown? |
| Design relevance | Does it affect a core goal, optional content or intentional challenge? |
| Cost and risk | What would the change require, and what else might it break? |

An occasional progression blocker can be more important than an everyday cosmetic annoyance. An issue that affects a small group of players may still prevent them from playing the game. Treat severity and accessibility as distinct from frequency.

The categories aren't a universal mathematical formula. Use them to make the trade-offs visible.

## Example triage

| Finding | Evidence | Action |
|---|---|---|
| Relay activation does not persist after loading | Reproduced in a functional test | Fix or escalate to the owner, then regression test |
| People misunderstand route costs | Two observations and interview accounts | Test a clearer cue before changing the rules |
| Store is rarely visited | Three first-time sessions omit it | Investigate whether omission is intentional |
| Player dislikes the energy budget | One preference report | Record it and compare against intended experience |
| Scanner warning can't be perceived with a supported setting | Reproduced access barrier | Address with accessibility, design and relevant implementation owners |

Not every observation needs a feature. Sometimes you need a new test. Sometimes you need to preserve a behavior that is working as intended.

## Make a decision record

Use a small record with an ID, build, observation, intended behavior, hypothesis, proposed action, owner and acceptance test. Identify affected systems and agree on when to review it.

The [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check]] gives you a place for larger issues and team decisions. The [[Game Design/Workbooks & Tools/Post-Mortem/Design Autopsy Workbook\|Design Autopsy]] helps capture lessons after implementation or at a milestone.

For small teams, the same person may investigate, design and implement. For larger teams, share relevant evidence with the person responsible for the system. Design can explain why an outcome is wrong without prescribing a technical implementation that belongs to engineering.

### Close the loop on evidence

In a fictional gate review, QA confirms a save/load defect and players also report that the power cue is hard to understand. Give the persistence issue to the responsible feature owner with a reproducible state sequence. Keep the cue issue open as a separate design question.

After the persistence fix, verify the saved states at the defined boundaries. Then compare the cue in a functioning build with fresh participants. If the cue is now understood but the cost still produces poor decisions, investigate the trade-off. Don't close every related finding just because one fix shipped.

## Verify the fix, not just the ticket

If a change addresses a navigation issue, run a fresh first-time test. If it changes a rule, verify the functional behavior and look for effects on other systems. A closed ticket doesn't establish that players understand the new version.

Record which findings were resolved, which were deferred and why. If you intentionally keep a difficult encounter, write down the design reason and the evidence that supports it. New information can change that decision later.

## Exercise: choose three changes

Take five findings from a playtest or use the table above. Assume the team has time for three small changes or investigations. Choose what to address now, what to defer and what to escalate. Explain the cost of being wrong about each decision. Then write one acceptance criterion and one design-validation question for the most important change.

## Copy-ready decision record

One record should explain what changes, why, how the team will know it worked and who owns the decision. Keep linked evidence and dependencies with it.

```markdown
### Design decision
- Finding ID and build:
- Intended experience:
- Evidence and confidence:
- Severity, reach and access impact:
- Candidate actions:
- Decision and rationale:
- Work or dependencies affected:
- Owner and implementation partners:
- Functional acceptance check:
- Experience validation question:
- Follow-up or reason for deferral:
```

Example: a missing creature response cue blocks informed decisions. A reproducible implementation defect gets fixed and regression tested. A cue that works but is easy to miss becomes a targeted experience test. An optional cosmetic effect with no demonstrated contribution can wait, unless it is needed for accessibility or another supported outcome.

Don't prioritize by adding unrelated numbers into a single score. Explain what the priority would change and what other work must move. Use [[Game Design/Game Design Production and Collaboration/Feature Prioritization and Scope Control#Copy-ready feature trade-off card\|the feature trade-off card]] if the change affects committed scope.


## Decide whether the next investment should be a fix or an investigation

A playtest produces three findings. One player becomes permanently stuck after loading a checkpoint. Several players hesitate before opening an optional chest. Another player describes a combat encounter as unfair.

The checkpoint failure is reproducible and violates an agreed rule. The chest behavior is observable, but its significance is uncertain. The combat complaint is meaningful feedback, but the underlying cause has not been established.

| Finding | Useful next investment |
|---|---|
| Reproducible progression blocker | Correct the defect and verify recovery |
| Optional chest hesitation | Determine whether it interferes with the intended decision |
| Unfair combat experience | Inspect the relevant encounter and competing explanations |

Avoid treating investigation as an indefinite delay. Give it a specific question, an owner and an expected decision. For example, compare the player's account with the attack cue and damage trace before choosing between a readability change and a tuning change.

A low-cost reversible experiment can be appropriate even when confidence is limited. A change to shared movement rules affecting dozens of levels needs stronger justification and a plan for checking dependent content.

Consider the cost of being wrong as well as the cost of the work. If a proposed fix removes an interesting decision, improving a completion metric may be a poor trade.

Record whether the team is approving a production change, authorizing an experiment or accepting a limitation. See [[Game Design/Game Design Production and Collaboration/Managing Design Changes|managing changes]] and [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses|research hypotheses]].

## Decide when to stop refining a feature

A feature can be functioning correctly and still have a long list of plausible improvements. Don't confuse that list with work that should be done now. Compare each proposal against the opportunity cost of leaving another part of the game untouched.

| Proposal | Evidence needed before committing |
|---|---|
| Fix a progression blocker | Reproduction and expected behavior |
| Improve feedback for a frequently misread action | Observed misinterpretation and a testable alternative |
| Add another optional mode | A distinct player need or design question |
| Polish an already legible interface | A demonstrated quality gap relative to other priorities |

A useful stopping condition states what must be true for a feature to serve its purpose: the core task is achievable, important state is readable, failure can be understood, and known blockers are addressed. Remaining ideas can stay in the backlog. Reopen the feature when evidence justifies it.

For a small example of workflow opportunity cost, use [[Game Design/Design Tooling and Data-Driven Design/Tool Workflow Testing and Adoption#Interactive exercise: Workflow cost comparison|the workflow cost exercise]]. A similar principle applies to design effort: faster iteration on one feature is not necessarily the best use of the next available day.

## Further reading

- Pejman Mirza-Babaei, [*Reporting user research findings to the development team*](https://academic.oup.com/book/26677/chapter-abstract/195460088) (2018), in *Games User Research*.
- Steve Bromley, [*How To Be A Games User Researcher*](https://www.stevebromley.com/blog/2021/02/09/how-to-be-a-games-user-researcher-book-out-now/) (2021).

When changes compete for limited staff and time, combine your evidence with [[Game Design/Game Design Production and Collaboration/Feature Prioritization and Scope Control\|feature prioritization and scope control]].

## Distinguish a blocked decision from a low-priority improvement

A designer has one day available before a feature review. One proposed change improves a cosmetic animation. Another addresses a possible progression blocker, but the team has not reproduced it. A third concerns a commonly misread warning for which a small alternative already exists.

The useful comparison is not simply the number of reported problems.

| Finding | Immediate decision |
|---|---|
| Possible progression blocker, uncertain cause | Reserve time to reproduce and establish affected conditions |
| Misread warning, testable alternative available | Compare the alternative within the existing fixture |
| Cosmetic animation preference | Record for later review unless evidence changes its priority |

For an illustrative allocation, reserve two hours for investigation, three for the warning comparison and one for recording decisions. Leave the remaining two of an eight-hour day for regression or responding to a confirmed blocker.

This is a planning fixture, not a universal scoring formula. If the investigation establishes a critical release-blocking defect, the plan may change. If the report cannot be reproduced, record the conditions inspected rather than declaring the problem impossible.

Keep the next evidence-producing action separate from the ultimate proposed fix. Production estimates and disciplinary ownership should constrain the decision without replacing the player-facing evidence.

See [[Game Design/Game Design Production and Collaboration/Development Dependencies and Risk|risk triggers]] and [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes|diagnosis]].
