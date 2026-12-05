---
{"dg-publish":true,"permalink":"/game-design/design-tooling-and-data-driven-design/versioned-data-and-import-workflows/","dg-note-properties":{}}
---

> **Status: Under Review.** Move authored data between tools without losing intent.

A designer edits damage values in a spreadsheet while someone else changes the same weapon definitions in the editor. The next import overwrites the newer edits. Neither person intended to replace the other's work.

Define where an authored value is authoritative. There can be several editing surfaces, but the synchronization and conflict rules must be clear.

## Before an import

- Inspect the schema version and required fields.
- Parse numeric values using documented units and locale conventions.
- Resolve stable IDs and check duplicate records.
- Validate the candidate data before saving it.
- Show additions, modifications, removals and errors in a preview.
- Leave current content unchanged when an all-or-nothing import fails.

A partial import can be a legitimate feature. It needs an explicit result for each record and a clear way to retry the rejected records. Don't call a partially imported dataset fully successful. If rollback is promised, test dependencies and changes outside the primary table as well.

Keep version control on the authoritative data and the importer code. A generated asset may also need to be tracked depending on how the build works. Agree with engineering on regeneration and merge behavior. Include the old and new schema versions when reporting migrations.

See [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration\|identity and migration]], [[Game Design/Game Design Production and Collaboration/Managing Design Changes\|managing changes]] and [[Game Design/Design Tooling and Data-Driven Design/Authoring Defaults and Validation Rules\|validation]]. [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Practicum\|the tooling exercise]] gives a small example of an all-or-nothing import.

## Make the source of truth explicit

Two designers edit equipment data. One adds a new item to the spreadsheet. The other changes a cost in the editor. An import based on an old export might overwrite that cost.

| Choice | Consequence |
|---|---|
| Spreadsheet authoritative | Editor edits need to be blocked or exported into the same tracked source before import. |
| Editor authoritative | Spreadsheet imports are deliberate changes with a preview and conflict checks. |
| Both can edit | Define a base version, a conflict resolution procedure and ownership of the merged result. |

For a batch that fails validation, check more than the visible table. References, generated assets and cached preview data must remain consistent with the accepted version. If the implementation cannot roll back all of those effects, narrow the promised transaction scope and handle the remaining failures explicitly.

[[Game Design/Design Tooling and Data-Driven Design/Design Tooling Practicum\|Workshop Ledger]] is a small test of a full-replacement import. Expand it with two versions of the same record to practice conflict handling.


For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].

A published data revision can affect persistent player state. See [[Game Design/Live Game Design and Operations/Live Configuration and Event Authoring\|Live Configuration and Event Authoring]] and [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation\|Rollback Recovery and Compensation]].

