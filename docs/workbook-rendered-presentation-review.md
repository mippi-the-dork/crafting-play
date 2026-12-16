# Rendered workbook presentation review, pass 284

## Scope and evidence

Reviewed the deployed Workbook Directory and all nine workbook destinations using the live browser at a measured 1363 × 936 CSS-pixel viewport (1348 px document client width, 1014 px main content column). Source comparison: main at 3124aa0b896d441d99332857ebe3179488c64a50; Vercel status successful. The browser did not expose a viewport-resizing capability; 390, 768 and 1440 px checks remain pending. This is a partial rendered inspection, not a completed responsive/accessibility or independent learner study.

Pass 283 push workflow 49753551017 (run 899) completed successfully.

## Rendered inventory

| Page | Tables | Pre blocks at initial observation | Rendered diagrams | Quick heading found | H1 count | Upward heading-level skips |
|---|---:|---:|---:|---|---:|---:|
| Workbook Directory | 3 | 0 | 0 | N/A | 1 | 0 |
| Unfiltered Ideation & The Context Dump | 6 | 4 | 1 | Yes | 1 | 1 |
| Concept Stress-Test | 10 | 8 | 0 | Yes | 8 | 7 |
| Prototype Planning & Evaluation | 10 | 8 | 1 | Yes | 8 | 7 |
| Systems & Dependencies | 12 | 8 | 1 | Yes | 8 | 7 |
| Feature Design & Specification | 13 | 8 | 1 | Yes | 8 | 7 |
| Playtest Planning & Iteration | 10 | 8 | 0 | Yes | 8 | 7 |
| Content Design & Scaling | 11 | 8 | 1 | Yes | 8 | 7 |
| Design Health Check | 7 | 7 | 1 | Yes | 8 | 7 |
| Design Autopsy | 3 | 7 | 0 | Yes | 3 | 2 |

All ten titles loaded. All 85 measured tables and 66 initially measured pre elements fit their available desktop content width; document width did not exceed viewport width. Pre counts include diagrams and other fenced blocks, not solely Markdown worksheets. All nine quick-worksheet IDs matched their directory anchor fragments; all nine workbook pages contained a return link to the directory. No duplicate heading IDs were observed on the nine workbooks. Six Mermaid containers produced SVGs after rendering, measured widths 186, 254, 716, 412, 275 and 266 px within the 1014 px column. Two content-scaling math containers and one Health Check arrow math container were present. These are DOM/rendering observations, not exhaustive legibility or accessibility verdicts.

## Confirmed defects and follow-up

| ID | Priority | Evidence | Proposed action / acceptance |
|---|---|---|---|
| WB-P01 | High | Directory's Find the workbook you need table and Connect the deliverables table each contain nine non-clickable raw wiki-link fragments. Browser screenshot and DOM both show truncated [[ paths. Ordinary links in the stage-based list work. Source contains unescaped alias pipes inside Markdown table cells. | Correct all 18 cells with table-safe links. Re-render and require readable labels, one correct clickable destination per cell and no raw wiki syntax. Preserve stage and quick links. Add a focused regression check if supported by the existing validation system. |
| WB-P02 | Medium | All nine workbooks contain heading-level skips; 52 skips total. Eight have multiple H1 elements, including page name and internal sections. Seven have eight H1s; Autopsy has three. | Normalize section hierarchy consistently without changing instructional content or heading text. Preserve quick worksheet IDs and incoming section links. Verify TOC hierarchy and keyboard navigation. |
| WB-P03 | Investigation | No dedicated copy control was observed in the main content on nine workbooks; quick worksheet Markdown remains rendered in pre/code. A representative Autopsy block uses 18 px text, pre-wrap and automatic overflow. | Determine whether manual selection meets the copy-ready intention. Test actual clipboard content, including multiline records, before considering a shared control. Do not assume absence of a button is a functional defect. |

The directory's problematic tables still displayed the correct number of rows, which explains why source-level link reconciliation alone did not expose the broken link presentation. No raw wiki fragments were observed in the nine workbook content tables.

## Remaining verification

- Exact 390, 768 and 1440 px responsive layouts and table/diagram scrolling, including the widest Systems diagram.
- Visual inspection of every diagram, connector and label; theme and callout link contrast measurements and math accessibility.
- Actual quick-anchor scrolling, keyboard focus order, TOC behavior and clipboard interaction. Anchor target existence alone does not demonstrate scrolling or usable focus.
- Independent learner completion and actual completion-time measurement.
- Targeted correction and rendered regression checks in pass 285.

No public page, theme, interactive tool, workflow or maturity assessment was changed. No new maturity criteria passed. Pass 284 provides direct desktop evidence and a prioritized correction queue; it does not close the original presentation review request.
