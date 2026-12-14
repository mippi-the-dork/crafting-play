---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/live-content-cadence-and-roadmaps/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

Cadence is the rhythm at which a game receives changes. Players learn when to expect content, and the team learns what it can afford to produce.

## Plan from the work, not the calendar

| Work | Constraint |
|---|---|
| Configuration change | Validation, compatibility and review |
| Reused activity | New combinations still need testing |
| New quest or level | Art, design, narrative and QA dependencies |
| New mechanic | Implementation, teaching and integration |
| Repair | Severity, risk and recovery plan |

A calendar with one big event every month isn't proof the team can make it. Estimate the work to author, localize, test, release, monitor and maintain each update. Reserve time for defects and recovery.

```mermaid
flowchart TD
    A["Available team capacity"] --> B["Choose commitments"]
    B --> C["Build and verify content"]
    C --> D["Release"]
    D --> E["Support and learn"]
    E --> A
```

### Separate independent releases from shared dependencies

A fictional team plans two events for consecutive weeks. Both require a revised reward service. Event A also needs new encounter content, while Event B uses an already verified activity with different objectives.

```mermaid
flowchart TD
    A[Shared reward change] --> B[Compatibility verification]
    B --> C[Event A integration]
    B --> D[Event B integration]
    C --> E[Event A readiness]
    D --> F[Event B readiness]
```

If the shared reward change is not ready, neither event can safely use it. Finishing Event A's encounter content does not remove that dependency.

Give each event a documented fallback. Event B might retain its previously supported reward contract, provided the revised event is still useful and the old contract has been verified. Event A may need to wait for a later window.

A fallback is not simply removing whatever work is unfinished. It must preserve a complete activity with supported progression, feedback and recovery. Review the reduced scope as its own release candidate.

Use the roadmap to identify where several commitments depend on the same uncertain work. Schedule verification and support capacity around those shared dependencies rather than treating each release date as an independent promise.

Production coordinates capacity and dependencies. Design establishes the smallest complete experience that can be released responsibly. Engineering and QA establish whether the supporting change meets its release requirements. A date alone does not demonstrate readiness.

## Keep options open

A roadmap can show themes and likely windows without guaranteeing an untested feature. Separate approved commitments from proposed ideas. If a feature misses its readiness gate, a smaller tested event may be better than shipping a risky mechanic.

Try a six-week paper roadmap. Reserve one week for unexpected repairs, then schedule two small activities and one larger addition. Identify dependencies and what moves if QA needs more time. Read [[Game Design/Live Game Design and Operations/Sustainable Live Production\|Sustainable Live Production]] and [[Game Design/Game Design Production and Collaboration/Feature Handoff and Release Readiness\|release readiness]].

Further study: Simon Hade, [*Life After Launch: How to Grow Mobile Games with In-Game Events*](https://www.gdcvault.com/play/1023771/Life-After-Launch-How-to) (GDC Europe 2016). Shawna Williams, [*Live Service Release Planning: Maintaining 'Destiny 2'*](https://gdcvault.com/play/1034336/Live-Service-Release-Planning-Maintaining) (GDC 2024).

## Plan activities at different scales

Not everything on a roadmap needs to be new. An event can make familiar mechanics interesting by changing which decisions matter. An activity that asks for the same task with a different reward icon, though, may do very little for someone who's tired of the task.

| Cadence example | Change | Production concern |
|---|---|---|
| Weekly | Rotate existing encounter modifiers | Verify every allowed combination |
| Monthly | Add a short authored challenge | Level, audio and localization work |
| Seasonal | Introduce a new progression rule | Migration and downstream balance |
| As needed | Repair a serious issue | Reserve capacity rather than delaying it for the next season |

For a fictional six-week schedule, give the team 18 units of design capacity. Reserve 4 for unexpected work, 3 for maintaining tools and 2 for release support. That leaves 9 for content design. Two activities at 2 units each and a larger feature at 5 fit that budget, but only if the other disciplines can also support them. A shared QA bottleneck may move the larger feature to a later window.

This is a planning model, not an estimate of real staffing. Use [[Game Design/Live Game Design and Operations/Sustainable Live Production\|Sustainable Live Production]] to identify pressure on the team and [[Game Design/Technical Game Design/Reusable Gameplay Components and Patterns\|Reusable Gameplay Components and Patterns]] to find where recurring work could become cheaper.

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.

## Spreadsheet-based rolling capacity planning

[Download the rolling live content capacity workbook (.xlsx)](/downloads/live-content-capacity.xlsx). Open it in Excel or import it into Google Sheets through File > Import > Upload. The amber cells are editable inputs. The workbook includes a six-week fictional schedule with separate design and QA capacity, maintenance, review, support, buffer and content demand.

The example is expressed in person-days within each discipline. Eight design days cannot replace eight QA days. Neither number is a promise about how long an individual feature will take.

| Week 3 demand | Design | QA |
|---|---:|---:|
| Available | 8 | 6 |
| Maintenance | 1 | 1 |
| Review | 1 | 1 |
| Release support | 1 | 1 |
| Buffer | 2 | 1 |
| Content | 3 | 3 |
| Remaining | 0 | -1 |

The QA plan needs one additional day even before a late dependency is considered. In this example, both content rows also have a dependency hold. The design row fits its capacity, but it isn't ready to proceed.

### Set up your own sheet

In Google Sheets, create a worksheet named Capacity. Use the following columns from B through L, starting on row 9:

```text
Week | Discipline | Capacity | Maintenance | Review | Support | Buffer | Content | Dependency | Remaining | Planning result
```

For the first data row, enter the week, discipline and numeric quantities in B10:I10. Use zero for no work, rather than leaving a required quantity blank. Enter Ready or Hold in J10. Put the formulas below in K10 and L10, respectively, then fill them down.

```text
=IF(OR(COUNT(D10:I10)<>6,MIN(D10:I10)<0),"",D10-SUM(E10:I10))
=IF(K10="","Check inputs",IF(K10<0,"Over capacity",IF(I10=0,"No content",IF(J10="Hold","Dependency hold",IF(J10="Ready","Fits","Check dependency")))))
```

Set conditional formatting to highlight negative remaining capacity. Add rows for the same week in each discipline whose work is required. A week fits only if every required row fits or has no content, and every other readiness condition is met.

### Test a late dependency

Move the three design and three QA days in week 3 to week 4 after the dependency is resolved. In the workbook, set I14 and I15 to zero, and I16 and I17 to three. Week 4 now has zero design days and one QA day remaining. The original buffer remains untouched.

Don't move only QA into the next week while leaving a release commitment in week 3. Some work may be completed early, but the content itself cannot ship until the necessary review and verification are complete. Track the actual order of dependencies on the team's production board.

At the end of each week, compare planned and actual work, replace the elapsed week with a new future week and recheck each discipline. If the team continually spends its buffer on normal content, revise its assumptions instead of treating the buffer as a permanent part of the content budget.

See Shawna Williams's [*Live Service Release Planning: Maintaining 'Destiny 2'*](https://gdcvault.com/play/1034336/Live-Service-Release-Planning-Maintaining) (GDC 2024), a public developer presentation on release planning and shipping sustainability. The capacity values here are a teaching example, not Bungie's staffing figures.

## Account for the work a release creates after it ships

A small team has six QA person-days available each week. Two days are reserved for routine maintenance and one for unexpected defects. A new activity needs two QA days before release and one day of follow-up verification in the following week. Assume the follow-up cannot be performed before release.

| Week | Maintenance | Protected buffer | New activity | Prior release follow-up | Remaining QA days |
|---|---:|---:|---:|---:|---:|
| 1 | 2 | 1 | 2 | 0 | 1 |
| 2 | 2 | 1 | 2 | 1 | 0 |
| 3 | 2 | 1 | 2 | 1 | 0 |

The recurring plan fits, but only just. If week two's first release follow-up needs two days instead of one, remaining capacity becomes negative one. Moving the buffer into planned content disguises the shortage rather than solving it.

One option is to delay the second activity until week three, replacing the originally planned third activity. Week two then retains one day after its extended follow-up, while week three has one day remaining if there is no other carryover. The delay also moves the second activity's own follow-up to week four. The displaced third activity needs a new window with sufficient capacity. Don't simply remove that work from the forecast.

The numbers describe one discipline and one constrained schedule. Actual planning also depends on localization, implementation, monitoring and other dependencies. Include those separately rather than converting all work into interchangeable days.

Exercise the rolling capacity workbook with follow-up work represented as planned release support in the subsequent week. Recalculate after a late defect and compare a smaller verified activity with a delayed release. The production team owns the schedule; design identifies which reduced scope remains a complete, worthwhile experience.

See [[Game Design/Live Game Design and Operations/Sustainable Live Production|Sustainable Live Production]] and [[Game Design/Live Game Design and Operations/Live Incident Triage|Live Incident Triage]] for support capacity and unexpected work.
