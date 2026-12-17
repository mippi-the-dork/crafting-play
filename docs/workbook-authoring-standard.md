# Crafting Play workbook authoring standard

Established in development pass 270. This is an internal editorial standard, not a published instructional chapter. The reference edition is commit 72f1f33134d8ccf93d19e5f10197729df0ea5c95.

## 1. Reference collection

The four original workbooks are the source of the collection's identity. Use them as the comparative reference for every new workbook, rather than starting from a generic worksheet template.

| Reference workbook | Source words | Guided phases | Final artifact |
|---|---:|---:|---|
| Unfiltered Ideation & The Context Dump | 3,569 | 4 | Living Context Brief |
| Concept Stress-Test Workbook | 7,954 | 5 | Concept Stress-Test Brief |
| Design Health Check Workbook | 6,239 | 5 | Mid-Dev Design Health Brief |
| Design Autopsy Workbook | 5,772 | 5 | Design Autopsy Brief |

Counts are whitespace-delimited Markdown source counts, including templates and markup, not editorial targets. The source contains 19 guided phases, of which 15 use the three-step diagnostic framework. The ideation workbook deliberately uses capture, clustering, vision anchoring and synthesis instead. Do not force diagnostic evaluation into divergent ideation.

Reference paths, relative to src/site/notes/Game Design/Workbooks & Tools/:

- Ideation & Discovery/Unfiltered Ideation & The Context Dump.md
- Pre-Production/Concept Stress-Test Workbook.md
- Production & Maintenance/Design Health Check Workbook.md
- Post-Mortem/Design Autopsy Workbook.md

## 2. Collection identity and scope

### Workbook names

Use a concise, recognizable name, preferably two to four words before “Workbook.” Prefer established game development terminology, with memorable names such as Finding the Fun when they convey the subject clearly. Avoid subtitles and unnecessary qualifiers; explain the scope, intended reader and output in the introduction instead. Preserve the original four workbook names and Balance & Tuning Workbook. Keep the filename, permalink, directory labels, internal links and review-register keys aligned whenever a name changes.

A workbook guides a designer through a recognizable development problem and produces a usable artifact. It is not a chapter with a long questionnaire attached. Before drafting, identify the intended reader, triggering situation, inputs, decisions, deliverable, completion boundary, and neighboring workbook that already owns any overlapping activity.

The collection supports solo designers and multidisciplinary teams. Allow entry at any relevant stage; preceding workbooks supply useful inputs, not mandatory paperwork. Keep the scope within game design. State what design owns and where production, engineering, art, audio, UX, analytics or QA must contribute or approve. Scale the investigation to the consequences and reversibility of the decision.

## 3. Authorial voice

- Address the reader directly, using practical verbs: identify, compare, record, test, revise, defer. Use contractions naturally.
- Start from a recognizable situation in development, not an abstract introduction about the importance of the topic. Explain the mechanism behind the problem and why the designer should care.
- Preserve established vocabulary: Core Fantasy, Design Pillars, out-of-scope guardrails, Core Loop, Red Flag Diagnostic, Spec Sheet Entry, Master Deliverable, decision record, load-bearing mechanic, and related terms where relevant. Introduce a new named concept only when it identifies a genuinely different idea; define it in plain language.
- Use concrete gameplay examples, explicit rules and representative production constraints. A short analogy can establish a mental model; do not let it substitute for instructions or evidence.
- Use direct conditional guidance, not unqualified prescriptions. Separate a warning from a diagnosis, a proposed fix from a validated fix, and a feature commitment from an unresolved proposal.
- Distinguish practitioner heuristics and fictional examples from published findings. Avoid fabricated experience, attributed intent, fabricated player quotes presented as real evidence, or universal claims about motivation.
- Maintain the direct, approachable tone of the source workbooks. Avoid em dashes, promotional language, generic motivational filler, redundant summaries and artificial transitions. Do not imitate source typos or inconsistent heading levels.

## 4. Instructional architecture

For diagnostic or evaluative workbooks, the default is the architecture shared by Concept Stress-Test, Health Check and Autopsy:

1. Status callout with scope and evidence limitations.
2. How to Use This Workbook: Purpose & Mindset; Prerequisites: What to Bring to This Session; The 3-Step Micro-Framework; any necessary protocol or execution-flow explanation.
3. Quick worksheet: a small copy-ready card with a worked example that solves one focused problem.
4. Guided phases using the sequence below.
5. Master Deliverable with synthesis instructions, copy-ready Markdown, ownership, evidence and follow-up.
6. Completion criteria and handoff to relevant workbooks or chapters; references where appropriate.

The number of phases follows the decisions that need to be made. The original diagnostic workbooks each use five; this is not a required count. For exploratory work, use the capture-oriented precedent: objectives, mindset, execution rules, trigger prompts, clustering, anchors, master template, readiness check, worked example. Document any deliberate architectural departure in the editorial review.

### Phase structure

**Step 1: Concept Guardrail.** Explain the underlying design rule, the failure it helps avoid, when it applies and a meaningful limitation. Link to existing theory rather than reproducing entire chapters.

**Step 2: Stress-Test Audit & Diagnostics.** Provide numbered instructions for the creator or team. State what to observe, what inputs to use and what to record. Include an audit table or comparable structured examples that demonstrate how to turn an observation into a question. Use a Red Flag Diagnostic with named conditions and a DIAGNOSTIC STATUS blockquote where the phase concerns a potential failure. A YES indicates a risk to investigate, not a verdict. Provide resolution or extraction protocols with concrete alternatives, conditions and checks. A phase may have one appropriate protocol rather than artificially manufacturing several.

**Step 3: Spec Sheet Entry.** Provide a copy-ready Markdown block with fields that capture the phase output, not a second unrelated exercise. Those fields must contribute to the Master Deliverable.

### Source conventions

Use existing site frontmatter and public status syntax. New pages need unique, verified permalinks. Use descriptive phase headings and consistent heading hierarchy within the new page; the original Autopsy source mixes phase heading levels, which is an inconsistency to avoid, not a defining style feature. Use bold labels in tables, named protocol headings, Markdown blockquotes for diagnostic status, existing callout types where appropriate, fenced Markdown templates and vertical Mermaid diagrams when they explain a process. No custom colors, new components, decorative images, or additional dependencies are required by this standard. Preserve mobile legibility and avoid unnecessarily wide tables. Rendered review remains separate.

## 5. Worked examples and continuity

The existing collection combines full worked cases (Rust & Shadow and the FPS/RTS/automation pitch), smaller audit examples, and the persistent fictional Marsh Warden decision MW-01. Use the same pattern: a worked example should demonstrate how to complete an exercise and interpret an ambiguous outcome, not merely describe a successful result.

MW-01 concerns whether recommended lure placement replaces meaningful observation. The concept test compares recommendation versus independent placement. Production investigates unreadable creature reaction separately from the lure's functionality. Post-mortem records a contextual lesson rather than a universal rule. Preserve this history, including the hypothetical nature of the evidence. Extend it only where a new workbook has a relevant decision; use other genres, team sizes and examples where they teach the subject better.

Include at least one filled example of the key artifact or its decision-critical fields. Include a rejected alternative, unresolved question or failure case where useful. Mark invented numbers, observations and thresholds as illustrative. Give enough inputs for readers to reproduce calculations or rule checks.

## 6. Deliverable and handoff

The quick card, phase outputs and master artifact should use consistent field names for the same information. A designer must be able to copy the Markdown into a project vault without relying on website interaction or completing every phase again. Where applicable, capture the project/build, intended experience, rules, assumptions, evidence, decision ID, alternatives, dependencies, owner, acceptance checks and review plan. Keep unresolved work explicit. Completion means the artifact supports its stated decision, not that every risk has been eliminated.

Explain how to use the artifact with the next relevant workbook or discipline. Avoid a compulsory linear pipeline. Keep previous decisions and evidence accessible rather than overwriting history.

## 7. Editorial acceptance gate

For each new workbook, record evidence for each item before publishing:

- [ ] Distinct production problem, entry conditions, audience and final deliverable; overlap audit completed.
- [ ] Voice compared with at least two original workbooks, including the closest architectural precedent.
- [ ] Terminology matches existing definitions; new terms justified.
- [ ] Architecture matches the appropriate reference pattern; deviations documented.
- [ ] Quick worksheet and guided exercises produce usable outputs.
- [ ] Diagnostic conditions are observable; thresholds qualified; protocols preserve meaningful player decisions.
- [ ] Worked examples demonstrate completed fields and uncertainty; hypothetical evidence labeled.
- [ ] Phase entries map to the master artifact without needless duplication.
- [ ] Completion boundary, ownership, handoff and unresolved risks are explicit.
- [ ] Works independently and scales to smaller teams.
- [ ] Internal links and section targets checked; external attributions inventoried and verified to the extent claimed.
- [ ] Calculations and rule examples independently checked where applicable.
- [ ] Existing theme and Markdown conventions followed; rendered review at 390, 768 and 1440 px requested and recorded separately.
- [ ] Source-hash-bound maturity assessment and presentation manifest registered; no unearned Pass or Polished claim.

Publication to the site may occur with an honest Needs Polish label and outstanding maturity checks. A completed source-based authoring review is not independent learner testing or rendered acceptance. Do not claim either without evidence.

After the first new workbook, conduct a side-by-side editorial comparison with the original four before drafting the next. Correct mismatches in voice, structure and usability before expanding the series. Later improvements may be applied to older workbooks when beneficial; preserve their content and purpose.

## 8. Known source variations, not requirements

The reference workbooks have different word counts, heading levels, numbers of examples, and combinations of blockquotes and callouts. Some older wording is more absolute than the surrounding caveats. Preserve the useful authorial conventions, not accidental inconsistency or unsupported certainty. This standard does not authorize bulk rewriting, automatic classification changes, or changes to the site theme.

Next: audit candidate workbook scopes against existing chapters, worksheets and the four original workbooks before creating new published pages.
