# Publication maturity policy

The register is a review queue, not a publication claim. Existing public status callouts remain unchanged until individual assessments are approved.

## Stages

- Draft: a reviewer identifies a substantial conceptual or instructional gap and records why.
- In Progress: useful material or an unreviewed page; one or more publication criteria remain unverified.
- Published: every applicable criterion has passed, with recorded evidence and a named reviewer. Not applicable requires an explicit justification. Publication does not mean the page will never change.

Unreviewed legacy labels, including Polished, are not evidence of readiness. No automatic promotion or demotion of public labels occurs. The default queue stage is In Progress, not an assertion that a page has been assessed.

## Required checks

| Criterion | Pass condition |
|---|---|
| Accuracy | Definitions, rules and claims are correct within stated scope. |
| Depth | Explains how, when and why; identifies meaningful limits and trade-offs. |
| Application | Gives a usable method or directs readers to an appropriate practical resource. |
| Examples | Examples support the lesson, distinguish hypothetical evidence and identify assumptions. |
| Verification | Relevant calculations, rules and exercises independently checked. |
| Readability | Practical language, consistent terminology, useful structure and no needless repetition. |
| Integration | Appropriate contextual links, resolved pages and section targets. |
| References | External claims attributed to reliable sources; access and edition are accurate. |
| Presentation | Relevant diagrams, math, tables, downloads and controls inspected in the rendered site. |
| Completeness | No known material omission that prevents the intended use. |

Not applicable is appropriate only when the reviewer explains why the criterion does not apply. A global CI pass is supporting evidence, not a substitute for individual review.

## Register workflow

Run `npm run audit:maturity` from the repository root. It produces CSV and JSON registers, also uploaded by CI. CSV columns can be filtered by legacy status, proposed stage, review state and each criterion. JSON retains evidence. Every current Markdown note is included; source SHA-256 binds the review to the reviewed version. A changed source reopens the review conservatively.

Record manual assessments in `docs/maturity-assessments.json`, keyed by note path relative to src/site/notes. Each record has sha256, reviewer, optional stage, checks and evidence maps keyed by criterion. Valid passing values are Pass and Not applicable; any other value prevents promotion. Evidence must describe the actual check performed. No record is pre-populated with invented evidence.

The earlier canonical register has not been recovered. This is a new repository-native register. It does not restore any prior spreadsheet filters or override earlier decisions.

## Review queue distinctions

The generated register includes queue, outstanding and contentDeficiencies fields. A failed criterion requires correction or remediation; a Pending verification, references or presentation criterion records work not yet performed. Verification outstanding is reserved for current records with all other criteria satisfied and explicit Pending entries only in those three categories. An incomplete record stays Review incomplete. Stale and unreviewed records are separate. Ready for approval is not an automatic public status change.
