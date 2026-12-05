---
{"dg-publish":true,"permalink":"/game-design/design-tooling-and-data-driven-design/tool-workflow-testing-and-adoption/","dg-note-properties":{}}
---

> **Status: Under Review.** Test whether an authoring improvement actually helps a team.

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

Katharine Neil's GDC session *Game Design Tools: For When Spreadsheets and Flowcharts Aren't Enough* is further reading on choosing tools for design work. [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Fundamentals\|tooling fundamentals]] and [[Game Design/Game Design Production and Collaboration/Design Reviews and Feedback\|design reviews]] help decide which improvements are worth pursuing.

## Measure the cost of correcting a mistake

A new batch editor makes applying one setting to twenty actors quicker. But if an author accidentally includes the wrong object, the tool also needs an understandable way to identify and reverse the change.

Compare the old and new workflows using the same set of existing actors, including local overrides. Ask authors to change one common field, preserve unrelated values, discover an intentionally invalid input and undo the change.

Record completion, time, incorrect edits, recovery attempts and help requests. Check the resulting assets rather than relying entirely on the author's impression of success.

A fast tool that regularly changes the wrong data can cost more time in review and repairs than it saves in editing. Keep a fallback and a migration plan until the new workflow is proven with real content. See [[Game Design/Design Tooling and Data-Driven Design/Designer-Facing Tool UX\|Designer-Facing Tool UX]] and [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Fundamentals\|Design Tooling Fundamentals]].

For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].
