# Workbook scope reconciliation and collection roadmap

Pass 272. Editorial plan, not published instructional content. Reference source: 2d23568535fe24c1d5bcf674ea43d3b69333b034. Apply docs/workbook-authoring-standard.md to every new workbook.

## Scope reconciliation

The repository inventory contains 464 Markdown notes and four existing workbooks. The following decisions derive from a targeted review of relevant chapter openings, headings, practice exercises, and selected specification chapter source, plus the earlier full comparative workbook review. This is not an exhaustive paragraph-level review of all 464 pages. Recheck detailed overlap when drafting each candidate.

| Candidate | Existing coverage | Decision and unique output |
|---|---|---|
| Feature Design & Specification | Game Design Documentation; Mechanic Specifications and System Validation; Acceptance Criteria and Working with QA; Feature Ownership and Decision Making; Workshop Access | First batch. Guided specification from intent through rule boundaries, shared contracts, independent interpretation and handoff. Feature Design Specification. |
| Playtest Planning & Iteration | Playtesting Practice Exercise; Experimental Design and Controlled Iteration; Diagnosing Symptoms and Root Causes; Playtest Evidence Workbench | First batch. Apply the full investigation cycle to the reader's project, rather than reproducing Relay Annex. Playtest and Iteration Plan with decision and retest record. |
| Prototype Planning & Evaluation | Concept Stress-Test; Prototype Validation; Prototypes and Vertical Slices | First batch. Execute the test plan, select fidelity, validate the fixture and interpret evidence. Prototype Evaluation Record; do not repeat pitch stress-testing. |
| Systems & Dependencies | Systemic Design and Emergence; Development Dependencies and Risk; Circuit Works; Health Check dependency phase | First batch. Map shared gameplay rules, inputs, outputs, invariants and failure propagation; distinguish design relationships from production scheduling. Systems Dependency Map and integration test plan. |
| Content Design & Scaling | Content Variation and Authoring Budgets; Content Coverage Builder; discipline-specific authoring chapters | First batch. Establish a reusable content family, contrast examples, variation coverage, constraints and review criteria. Content Design Framework. |
| Player Experience Definition | Context Dump; Player Fantasy Motivation Framework; Design Pillars and Creative Direction; fantasy alignment card | Defer pending first-batch review. Distinct scope would be operationalizing intended experiences into behaviors and evidence, not repeating vision capture. |
| Reference Game Analysis | Design Autopsy external track; Game Design Critique; Genre Dissection | Prefer an explicit pre-production reference-analysis route through existing material first. Reconsider standalone workbook only if a distinct comparative design opportunity brief warrants it. |
| Vertical Slice Readiness | Prototypes and Vertical Slices; Milestones and Readiness Gates; Readiness Review | Defer. Focus on evidence for design repeatability and representative experience, not whole-studio approval. |
| Balance & Tuning | Balancing and Tuning Mechanics; Spreadsheets and Balance Models; Progression Sensitivity | Defer. A future workbook should guide a complete tuning investigation with baseline, relationships, breakpoints and retest, not duplicate models. |
| Scope Reduction & Feature Triage | Health Check phases 3–5; Feature Prioritization and Scope Control; feature trade-off card | Consolidation candidate. Extend the existing Health Check route if a missing decision exercise is identified. Do not delete existing content or create a parallel workbook by default. |
| Design Readiness & Release | Feature Handoff and Release Readiness; Acceptance Criteria and Working with QA; readiness gates | Defer. Focus on design risks, experience acceptance and ownership after release; certification and release engineering remain other disciplines' responsibilities. |
| Player Feedback & Live Iteration | Player Interviews and Feedback; Telemetry and Gameplay Analytics; Telemetry Event Inspector | Defer. Focus on live evidence, affected cohorts, prioritization, bounded interventions and monitoring. |
| Design Process Retrospective | Design Autopsy; Design Reviews and Feedback; Game Design in Production | Defer. Evaluate communication, decision flow and iteration effectiveness rather than the shipped game's mechanics. |

Thirteen candidates: five selected for initial development, six deferred, two preferentially routed into existing material. These are editorial scope choices, not permanent exclusions or publication promises.

## First workbook: Feature Design & Specification

Use the three-step diagnostic architecture of Concept Stress-Test and Health Check. The source chapters already teach minimum contracts, state transitions, exact boundaries, interruption, persistence, duplicate requests, shared rules, requirements versus illustrative examples, and QA collaboration. Link to these rather than reproducing them.

Proposed five phases, each with Concept Guardrail, Stress-Test Audit & Diagnostics, Red Flag Diagnostic, Resolution Protocols and Spec Sheet Entry:

1. Intent and feature boundaries: distinguish a player's intended decision from an implementation proposal.
2. Observable behavior and state: establish eligibility, input, transitions, cost, results, feedback and rejection.
3. Interactions and exceptions: identify shared rules, conflicts, interruption, persistence and relevant invariants.
4. Acceptance and interpretation: compare independent readings of the specification, record functional and experiential checks separately.
5. Ownership and handoff: agree authority, tuning scope, unresolved decisions, affected work and review conditions.

Quick worksheet: one small mechanic contract with a decision-critical ambiguity. Master Deliverable: Feature Design Specification. The phase records must contribute to this document. A worked case should cover a concrete feature including a failed request and an unresolved rule, not imply every design problem can be solved by documentation. Use MW-01 where it clarifies how an agreed lure interaction preserves the observation decision; do not silently invent accepted mechanics or real test findings. Other examples should demonstrate applicability beyond creature behavior.

Review the original four and the authoring standard before publication; conduct a comparative review after the first new workbook before expanding the batch.

## Collection navigation plan

Use a published directory in the existing Workbooks & Tools hierarchy, with a unique permalink and existing site theme. Confirm how the navigation tree renders the directory before publication. Use two complementary routes: development stage and current design problem. Stages are not mandatory sequential gates.

Initial public directory must link only to the four existing published workbooks. Add the following entries as new workbooks are published, not as broken links or promises.

| Stage | Existing | Planned first batch |
|---|---|---|
| Ideation & Discovery | Unfiltered Ideation & The Context Dump | None initially |
| Pre-Production | Concept Stress-Test Workbook | Prototype Planning & Evaluation; Systems & Dependencies |
| Production & Maintenance | Design Health Check Workbook | Feature Design & Specification; Playtest Planning & Iteration; Content Design & Scaling |
| Release & Live Operations | None | Later evaluation |
| Post-Mortem | Design Autopsy Workbook | None initially |

Problem-based entry prompts: organize ideas; stress-test a pitch; diagnose a playable build; extract a reusable lesson. Add specification, prototype investigation, playtest iteration, interacting rules and content scaling prompts when their destinations exist. Keep stage grouping flexible for cross-stage use. Link from relevant orientation and study path pages only when the directory exists. No new interface component or color palette.

## Proposed development sequence

- Pass 273: publish directory with four existing destinations; validate navigation, links, maturity and presentation registration.
- Pass 274: Feature Design & Specification Workbook.
- Pass 275: comparative editorial review against original four; correct meaningful differences.
- Pass 276: Playtest Planning & Iteration Workbook.
- Pass 277: Prototype Planning & Evaluation Workbook.
- Pass 278: Systems & Dependencies Workbook.
- Pass 279: Content Design & Scaling Workbook.
- Pass 280: collection integration and reassessment of remaining candidates.

Sequence may change based on validation, scope overlap and editorial priorities. Continue existing maturity work; don't equate an expanded collection with completed verification.


## Pass 280 outcome

Initial five additions completed in passes 274, 276–279; comparative review in 275. Collection integration and remaining candidate reassessment recorded in docs/workbook-collection-integration-review.md. Prioritize existing workbook verification. Balance & Tuning and Player Feedback & Live Iteration are the strongest remaining standalone candidates, not approved publication commitments.
