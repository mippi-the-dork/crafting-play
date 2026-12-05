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

For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].
