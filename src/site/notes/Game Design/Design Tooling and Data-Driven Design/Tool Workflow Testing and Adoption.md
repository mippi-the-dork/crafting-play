---
{"dg-publish":true,"permalink":"/game-design/design-tooling-and-data-driven-design/tool-workflow-testing-and-adoption/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Test whether an authoring improvement actually helps a team.

An editor tool reduces the clicks needed to create an encounter. The first designer tests it on a fresh map and loves it. Another designer tries it on a large existing level and loses the existing encounter overrides.

Test workflows with the kinds of content the team already maintains, not only ideal examples.

## Compare old and new workflows

Pick a few representative tasks. Include first-time use, repeated work, correction of a mistake, and editing existing content. Give authors the same goal and comparable data, and record where they stop or need help. Avoid treating a designer's familiarity with the old tool as proof that the new tool is inherently worse.

| Measure | What it tells you |
|---|---|
| Task completion | Whether authors can reach the intended result. |
| Time and repeated steps | Where the workflow consumes effort. |
| Error recovery | Whether mistakes are detected and reversible. |
| Output correctness | Whether the generated or edited data is usable. |
| Maintenance | Who can fix a broken tool or update it for a schema change. |

Introduce changes with documentation, examples and a way to report problems. If old and new workflows run in parallel, specify the migration boundary and prevent conflicting edits. Keep a fallback until the replacement has established its value.

Katharine Neil's GDC session [*Game Design Tools: For When Spreadsheets and Flowcharts Aren't Enough*](https://www.gdcvault.com/play/1023975/Game-Design-Tools-For-When) is further reading on choosing tools for design work. [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Fundamentals\|tooling fundamentals]] and [[Game Design/Game Design Production and Collaboration/Design Reviews and Feedback\|design reviews]] help decide which improvements are worth pursuing.

## Measure the cost of correcting a mistake

A new batch editor makes applying one setting to twenty actors quicker. But if an author accidentally includes the wrong object, the tool also needs an understandable way to identify and reverse the change.

Compare the old and new workflows using the same set of existing actors, including local overrides. Ask authors to change one common field, preserve unrelated values, discover an intentionally invalid input and undo the change.

Record completion, time, incorrect edits, recovery attempts and help requests. Check the resulting assets rather than relying entirely on the author's impression of success.

A fast tool that regularly changes the wrong data can cost more time in review and repairs than it saves in editing. Keep a fallback and a migration plan until the new workflow is proven with real content. See [[Game Design/Design Tooling and Data-Driven Design/Designer-Facing Tool UX\|Designer-Facing Tool UX]] and [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Fundamentals\|Design Tooling Fundamentals]].

## Test a tool with new and experienced authors

An experienced level designer knows all the shortcuts in an existing placement workflow. A new designer doesn't. A replacement can be easier to learn while still being slower for the experienced author.

Measure those separately. Give each participant comparable tasks with representative content and allow reasonable training. If testing both workflows repeatedly, vary the order so that familiarity with the task doesn't always benefit the second tool.

| Task | What to observe |
|---|---|
| First placement | Can the author find and use the control? |
| Repeated placement | How much effort remains once learned? |
| Revisiting old content | Are existing settings preserved? |
| Recovering from failure | Can the author correct the issue without help? |

Keep the team involved in adoption. A small pilot group can report problems before a new workflow becomes mandatory. Establish who owns support and how authors can fall back safely while the replacement is being evaluated.

> [!TIP] Measure time to a correct result
> A tool that produces output in 30 seconds but takes five minutes to repair hasn't completed the task in 30 seconds.

Use [[Game Design/Playtesting Iteration and Evidence/Playtesting Iteration and Evidence\|observational research]] and [[Game Design/Design Tooling and Data-Driven Design/Designer-Facing Tool UX\|editor UX]] for designing the pilot.

For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].

## Measure whether the tool transfers work to someone else

A level designer uses a new encounter authoring tool. The setup becomes faster, but an engineer now needs to repair generated references and a QA tester needs to identify which generated variants are actually valid. Measuring only designer time hides those costs.

Consider a fictional batch of ten comparable encounters.

| Work | Previous workflow | New workflow |
|---|---:|---:|
| Designer authoring | 180 min | 90 min |
| Engineering support | 10 min | 60 min |
| QA verification and repair retests | 50 min | 100 min |
| Total | 240 min | 250 min |

Designer time fell by 90 minutes, but total work increased by ten minutes. This does not automatically mean the tool should be discarded. Designer availability may be the binding constraint, and early support costs may decline after onboarding. The team needs to distinguish those possibilities instead of presenting a single time saving as the complete result.

Measure comparable output quality and record which work is recurring versus a one-time introduction cost. If engineering support is required for every batch, treat that as part of the workflow. If it is a fix to an importer that will benefit later batches, measure again after the fix.

Track blocked tasks as well as completed tasks. A tool that is fast on supported content but cannot handle a necessary encounter may force the team to maintain two workflows indefinitely.

Use [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Fundamentals|tool investment estimates]] and [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility|production scoping]] when deciding whether to extend, simplify or retire the tool.

## Interactive exercise: Workflow cost comparison

```play-lab
workflow-cost
```

Compare the previous ten-correct-output workflow (240 minutes) with the new authoring, repair and QA costs. Lowering authoring time alone doesn't prove the new workflow is better. Reduce the number of correct outputs to investigate how failed output changes time per correct result. Zero correct outputs makes that metric undefined, not zero.

Use comparable tasks, representative content and equivalent quality criteria. Record one-time implementation costs separately from recurring workflow costs. The fixture is an accounting model, not a prediction of actual staff productivity.

## Decide whether a tool should be maintained, replaced or retired

A custom encounter editor saved time during production of the first region. Later, the standard editor gains equivalent bulk editing and validation features. Maintaining both workflows now costs time and creates uncertainty over which one is authoritative.

Evaluate the remaining useful lifetime of the custom editor, rather than treating its original development cost as a reason to retain it.

Suppose retaining the custom editor costs four staff hours of support per month. Moving to the standard editor requires 12 staff hours of migration and training, followed by one staff hour of support per month. Assuming equivalent authoring outcomes and no other costs, the transition breaks even after four months.

| Months remaining | Retain | Replace |
|---:|---:|---:|
| 2 | 8 h | 14 h |
| 4 | 16 h | 16 h |
| 8 | 32 h | 20 h |

The estimate does not include differences in iteration speed, migration risk or missing functionality. Test those before deciding.

Retirement also needs an owner. Existing content must remain usable, documentation needs updating, and authors need to know where to report problems. If the custom tool provides a unique operation that remains valuable, moving that operation into a smaller supported extension may be preferable to keeping the entire editor.

See [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Fundamentals|tool investment]] for the initial investment decision. Review the decision again when the production context changes.
