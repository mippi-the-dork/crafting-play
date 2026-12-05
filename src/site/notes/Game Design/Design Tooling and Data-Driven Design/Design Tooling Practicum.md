---
{"dg-publish":true,"permalink":"/game-design/design-tooling-and-data-driven-design/design-tooling-practicum/","dg-note-properties":{}}
---

> **Status: Under Review.** Original atomic data import and validation exercise.

## Workshop Ledger

Build an importer for a small equipment table. The goal is to learn how an authoring tool can prevent errors without silently changing the designer's work.

The authoritative table starts with these records. IDs are case-sensitive nonempty strings. Cost is an integer from 0 to 100 inclusive. A prerequisite is either empty or the ID of another row. Prerequisite chains must not contain cycles.

| ID | Cost | Prerequisite |
|---|---:|---|
| lamp | 10 | |
| coil | 25 | lamp |
| beacon | 50 | coil |

An import is a full replacement, not a patch. Parse all candidate rows and reject the entire batch if any ID is repeated, a cost is invalid, a required target is missing or a cycle exists. Use exact ID matching. Treat a self-reference as a cycle. Empty tables are valid for this exercise. On success, replace the table. On failure, leave the previous accepted table unchanged.

The importer validates a candidate table before replacing accepted data. In this exercise, failure leaves the complete prior table unchanged.

```mermaid
flowchart TD
    A["Candidate table"] --> B{"Valid IDs and costs?"}
    B -->|"Yes"| C{"References exist?"}
    C -->|"Yes"| D{"No dependency cycle?"}
    D -->|"Yes"| E["Replace accepted table"]
    B -->|"No"| F["Reject entire batch"]
    C -->|"No"| F
    D -->|"No"| F
    F --> G["Keep prior table"]
```

## Cases to test

Each case starts from the original table. Unspecified rows remain unchanged.

| Change to candidate | Expected |
|---|---|
| Change coil cost to 30 | Accept |
| Add a second lamp row | Reject |
| Change lamp cost to -1 | Reject |
| Set beacon cost to 101 | Reject |
| Set coil cost to 2.5 | Reject |
| Set coil prerequisite to missing | Reject |
| Set lamp prerequisite to beacon | Reject |
| Set lamp prerequisite to lamp | Reject |
| Remove beacon | Accept |
| Remove coil but keep beacon | Reject |
| Set lamp cost to 0 and beacon to 100 | Accept |

After rejection, compare the entire table against the original. Don't just compare the row that caused the error. On success, report the IDs added, removed or changed. A production tool would also need persistence, versioning, undo, external references and migration rules. Those aren't part of this finite model.

Use [[Game Design/Design Tooling and Data-Driven Design/Authoring Defaults and Validation Rules\|validation]], [[Game Design/Design Tooling and Data-Driven Design/Versioned Data and Import Workflows\|imports]] and [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration\|identity]] while designing the tool.

## Prevent a valid import from overwriting newer work

Extend Workshop Ledger with a revision number. Start with the original table at revision 1. Each successful replacement increments the revision by one. Each import request includes the revision on which its candidate was based.

The importer checks that the base revision matches the accepted revision before replacing the table. A stale candidate is rejected even if all its rows are otherwise valid. The revision does not change on rejection. In a production implementation, the revision check and replacement need to succeed together under the storage contract.

| Step | Request | Result |
|---:|---|---|
| 1 | Author A changes coil cost to 30, based on revision 1 | Accept, revision 2 |
| 2 | Author B changes beacon cost to 60, based on revision 1 | Reject, stale base |
| 3 | B reads revision 2 and changes beacon to 60 | Accept, revision 3 |
| 4 | Import revision 3 with a duplicate lamp ID | Reject, invalid table |

The final table contains lamp at 10, coil at 30 and beacon at 60, with the original prerequisite chain intact. Replaying the first import against revision 3 must not overwrite the accepted table.

```mermaid
flowchart TD
    A["Candidate and base revision"] --> B{"Base is current?"}
    B -->|No| C["Report conflict"]
    B -->|Yes| D{"Candidate valid?"}
    D -->|No| E["Report data errors"]
    D -->|Yes| F["Commit and advance revision"]
```

Don't automatically merge all stale tables. If both authors changed coil cost to different values, someone needs to resolve that conflict. A tool can show both edits without guessing which value was intended.

Write a test for a valid revision, stale revision, invalid candidate on the current revision and a retry after refreshing the base data. Compare every accepted row and revision after each attempt. See [[Game Design/Design Tooling and Data-Driven Design/Versioned Data and Import Workflows\|Versioned Data and Import Workflows]] and [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration\|Data Identity References and Migration]].

For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].
