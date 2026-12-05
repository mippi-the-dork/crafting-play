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

For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].
