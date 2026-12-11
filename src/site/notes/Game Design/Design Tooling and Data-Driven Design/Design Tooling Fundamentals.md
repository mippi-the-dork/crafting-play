---
{"dg-publish":true,"permalink":"/game-design/design-tooling-and-data-driven-design/design-tooling-fundamentals/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Choose tools based on the task a designer needs to perform.

A designer spends two minutes changing an enemy's range and twelve minutes rebuilding the scene to find out whether it worked. Improving the range field won't address the biggest cost. Improving the feedback loop might.

Design tools help people create, inspect, change and test game content. They include spreadsheets, editors, asset browsers, visual debuggers, importers, test maps and small scripts. The point isn't to make a tool for every task. It's to reduce recurring work and prevent mistakes without removing useful creative control.

## Observe the actual workflow

| Task | Common problem | Useful direction |
|---|---|---|
| Author a new enemy variant | Many copied assets | Shared definition with explicit overrides. |
| Tune encounters | Slow feedback | Quick preview or repeatable test scene. |
| Set up a quest | Missing dependencies | Reference picker and validation. |
| Check a large level | Invisible invalid objects | Searchable report with links to the source objects. |

Ask the people doing the work what they do before and after clicking the button. A technically impressive editor is of little use if it saves five clicks at the cost of hiding the one property the designer needs. Include artists, level designers and QA when they're affected.

Set a baseline. Measure representative tasks, error frequency and learning time before replacing an established workflow. A one-off script may be cheaper than a generalized editor for a task that happens twice.

Use [[Game Design/Design Tooling and Data-Driven Design/Designer-Facing Tool UX\|tool UX]] and [[Game Design/Design Tooling and Data-Driven Design/Tool Workflow Testing and Adoption\|workflow testing]] to evaluate proposals. [[Game Design/Technical Game Design/Technical Game Design Fundamentals\|technical game design]] describes the relationship between tools and runtime implementation.

## Estimate the repeated cost before requesting a new tool

A team authors 60 encounter variants. Assume each currently needs 12 minutes of repetitive setup, and a proposed tool would reduce that to 4 minutes under the same conditions.

The estimated direct saving is 60 × 8 minutes = 480 minutes, or 8 hours. If developing and maintaining the tool costs 12 hours for this content batch, the time saving alone doesn't justify it yet. At that rate, 90 variants would recover the 12-hour cost.

The value may still be there if the tool prevents expensive errors or lets designers try more encounter ideas. Measure the effort for those cases separately. Don't present an estimate as a measured outcome.

Start with a representative task, including correction and review. Katharine Neil's GDC 2017 talk [*Game Design Tools: For When Spreadsheets and Flowcharts Aren't Enough*](https://www.gdcvault.com/play/1023975/Game-Design-Tools-For-When) offers useful context on choosing tools for design thinking as well as production.

See [[Game Design/Design Tooling and Data-Driven Design/Tool Workflow Testing and Adoption\|Tool Workflow Testing and Adoption]] and [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility\|Feature Scoping and Feasibility]].

## Choose the smallest tool that removes a recurring obstacle

A level designer needs to find every climbable ledge lower than the supported vault height. That might be a report, not an entire ledge editor.

| Tool | Useful when |
|---|---|
| Saved editor filter | Existing metadata already answers the question |
| One-off script | A known conversion is unlikely to recur |
| Validator | Authors repeatedly submit invalid configurations |
| Visual authoring tool | Placement and spatial feedback are part of the task |
| Shared editor workflow | Several roles need safe, repeated editing |

Ask what the author does with the output. A list of invalid ledges is much more useful when each entry opens or selects the relevant object. If the author still needs to search a map manually, the report hasn't removed the whole obstacle.

Before requesting development, make a small example using current tools. Show the original task, desired result and known failure cases. Estimate how often it happens and whether the team already has a supported solution.

> [!TIP] A tool needs an owner
> Agree who updates it when the data format, engine or gameplay rules change. A useful tool that becomes unreliable midway through production creates a new bottleneck.

See [[Game Design/Game Design Production and Collaboration/Feature Scoping and Feasibility\|feature scoping]] and [[Game Design/Design Tooling and Data-Driven Design/Gameplay Debug Visualization\|debug visualization]] for two different ways to make that request concrete.

For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].

## Estimate how much variation actually needs authoring

A team plans twelve enemy variants across four encounter types. Someone requests a generator that creates all 48 combinations. Before agreeing, determine whether the combinations have meaningful differences and whether all of them belong in the game.

Suppose each valid variant takes eight minutes to author and three minutes to verify manually. The proposed generator takes four hours to build and support for the initial batch. Generated variants still take three minutes each to verify.

| Valid variants needed | Manual authoring and checks | Generator plus checks |
|---:|---:|---:|
| 12 | 132 min | 276 min |
| 30 | 330 min | 330 min |
| 48 | 528 min | 384 min |

Under these assumptions the initial investment breaks even at 30 variants. The generator saves eight minutes per valid variant but doesn't remove verification. This estimate excludes ongoing maintenance, author training and the cost of correcting generated mistakes.

If only twelve variants are useful, generating 48 creates work rather than saving it. On the other hand, a validator that detects a serious authoring mistake may be worth building even if it saves little time.

> [!TIP] Count useful content, not output volume
> A tool should make it easier to create the content the game needs. Generating more content is not automatically a production improvement.

Agree on the intended authoring frequency, the range of valid variation and who owns the tool after its first release. See [[Game Design/Design Tooling and Data-Driven Design/Tool Workflow Testing and Adoption|workflow testing]] to measure whether those estimates hold during actual work.

```play-lab
tooling-investment
```

## Reusable worksheet: Tooling investment

[Download the tooling investment worksheet (CSV)](/downloads/tooling-investment.csv).

Open it in a spreadsheet application that supports CSV formulas. Keep the original row positions, edit the labeled input values in column B, and inspect the calculated results beginning at row 9. CSV does not preserve cell styles or validation; save a copy in your preferred workbook format before adding sheets or formatting. If your import treats formulas as text, use the formula bar to activate the trusted formulas in the output rows.

Use nonnegative inputs and a whole number of variants. Zero manual authoring cost cannot recover a positive setup cost; if both are zero, the break-even threshold is zero. Verification remains in both approaches.

Use the default values as a small fixture before replacing them with values from your own project. These are illustrative assumptions, not measured player data.

## Compare the investment at several production volumes

The tooling investment exercise now plots cumulative manual and tool-assisted effort. With four hours of setup, eight minutes of manual authoring and three minutes of verification per useful variant, both workflows cost 330 minutes at 30 variants.

| Useful variants | Manual | Tool-assisted | Net minutes saved |
|---:|---:|---:|---:|
| 15 | 165 | 285 | -120 |
| 30 | 330 | 330 | 0 |
| 60 | 660 | 420 | 240 |

This simplified model assumes tool-assisted authoring has no additional per-variant cost, and verification costs the same in both workflows. It is not a complete estimate of maintenance, support or integration.

If only 15 variants are needed before a feature changes direction, the investment may not recover its setup cost. A reusable tool serving several features may have a different useful lifetime. Estimate both cases rather than counting all technically possible outputs as valuable content.
