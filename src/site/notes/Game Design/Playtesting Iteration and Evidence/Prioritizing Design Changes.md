---
{"dg-publish":true,"permalink":"/game-design/playtesting-iteration-and-evidence/prioritizing-design-changes/","dg-note-properties":{}}
---

> **Status: Under Review.** Practical notes on selecting changes after playtesting.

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

## Verify the fix, not just the ticket

If a change addresses a navigation issue, run a fresh first-time test. If it changes a rule, verify the functional behavior and look for effects on other systems. A closed ticket doesn't establish that players understand the new version.

Record which findings were resolved, which were deferred and why. If you intentionally keep a difficult encounter, write down the design reason and the evidence that supports it. New information can change that decision later.

## Exercise: choose three changes

Take five findings from a playtest or use the table above. Assume the team has time for three small changes or investigations. Choose what to address now, what to defer and what to escalate. Explain the cost of being wrong about each decision. Then write one acceptance criterion and one design-validation question for the most important change.

## Further reading

- Pejman Mirza-Babaei, *Reporting user research findings to the development team* (2018), in *Games User Research*.
- Steve Bromley, *How To Be A Games User Researcher* (2021).

When changes compete for limited staff and time, combine your evidence with [[Game Design/Game Design Production and Collaboration/Feature Prioritization and Scope Control\|feature prioritization and scope control]].
