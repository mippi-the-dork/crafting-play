---
{"dg-publish":true,"permalink":"/game-design/design-tooling-and-data-driven-design/data-identity-references-and-migration/","dg-note-properties":{}}
---

> **Status: Under Review.** Keep references stable as content changes.

An item called Old Key gets renamed to Brass Key. If the quest points to the display name, the rename may break its objective. If the quest points to a stable identity, changing the text doesn't need to change the relationship.

A reference identifies another record or object. That target must exist in the appropriate context, or the system needs an explicit way to handle its absence.

| Operation | Expected behavior |
|---|---|
| Rename display text | Keep the same identity and resolve existing references. |
| Duplicate definition | Assign a new identity. |
| Delete referenced definition | Report the affected references before deletion or require a replacement. |
| Change schema | Migrate older data using a versioned rule. |
| Import rows | Match by stable key, validate duplicates and report conflicts. |

Avoid using array positions as persistent IDs unless the ordering is guaranteed and deliberately permanent. A newly inserted row can shift the meaning of every later index.

Distinguish an optional missing target from an invalid required one. The optional effect on a pickup might be absent. Its item definition cannot be absent if the pickup is supposed to grant an item.

Plan migration with engineering and QA. Test an older data file, a renamed display name, a deleted record and a duplicate ID. Don't change shipped save data without an agreed recovery policy. Use [[Game Design/Technical Game Design/Game State Across Saves and Sessions\|save state]] and [[Game Design/Design Tooling and Data-Driven Design/Versioned Data and Import Workflows\|versioned imports]] when these changes extend beyond the editor.

For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].
