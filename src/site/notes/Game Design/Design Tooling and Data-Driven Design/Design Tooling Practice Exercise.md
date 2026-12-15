---
{"dg-publish":true,"permalink":"/game-design/design-tooling-and-data-driven-design/design-tooling-practice-exercise/","dg-note-properties":{},"title":"Design Tooling Practice Exercise"}
---

> **Status: Needs Polish.** Original atomic data import and validation exercise.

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
%%{init: {"flowchart":{"nodeSpacing":12,"rankSpacing":24,"padding":7}}}%%
flowchart TD
    A["Candidate table"] --> B{"Valid IDs<br/>and costs?"}
    B -->|"Yes"| C{"References exist?"}
    C -->|"Yes"| D{"No dependency<br/>cycle?"}
    D -->|"Yes"| E["Replace<br/>accepted table"]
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
%%{init: {"flowchart":{"nodeSpacing":12,"rankSpacing":24,"padding":7}}}%%
flowchart TD
    A["Candidate and<br/>base revision"] --> B{"Base is current?"}
    B -->|No| C["Report conflict"]
    B -->|Yes| D{"Candidate valid?"}
    D -->|No| E["Report data errors"]
    D -->|Yes| F["Commit and<br/>advance revision"]
```

Don't automatically merge all stale tables. If both authors changed coil cost to different values, someone needs to resolve that conflict. A tool can show both edits without guessing which value was intended.

Write a test for a valid revision, stale revision, invalid candidate on the current revision and a retry after refreshing the base data. Compare every accepted row and revision after each attempt. See [[Game Design/Design Tooling and Data-Driven Design/Versioned Data and Import Workflows\|Versioned Data and Import Workflows]] and [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration\|Data Identity References and Migration]].

## Variant: preview a migration without applying it

Start a separate run with Workshop Ledger revision 1. Introduce schema 2 by renaming the Cost column to Price. Preserve IDs, prerequisite chains and integer bounds. The value is unchanged, so this is a field migration, not an economic rebalance.

| Current row | Candidate after migration |
|---|---|
| lamp, cost 10 | lamp, price 10 |
| coil, cost 25, lamp | coil, price 25, lamp |
| beacon, cost 50, coil | beacon, price 50, coil |

Define two actions: Preview and Apply. Preview produces the complete candidate, diagnostics and a change list. It never modifies accepted state. Apply validates again and checks the preview's base revision before committing.

### Test the new workflow

- [ ] Preview schema 1 data and compare the candidate with the table above.
- [ ] Close the preview without applying. Revision and schema stay at 1.
- [ ] Apply a valid candidate based on revision 1. Revision becomes 2 and schema becomes 2.
- [ ] Attempt to apply the old preview again. The stale base is rejected.
- [ ] Provide a schema 2 record with a missing Price. Reject it and preserve the accepted table.

> [!EXAMPLE]- Extend the test
> Change beacon's prerequisite to lamp during a fresh preview. The change list must include that relationship as well as the field migration. If another author commits before Apply, reject the stale preview.

Use [[Game Design/Design Tooling and Data-Driven Design/Versioned Data and Import Workflows\|versioned imports]] and [[Game Design/Design Tooling and Data-Driven Design/Designer-Facing Tool UX\|preview and recovery]].

For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].

## Variant: apply an explicit patch to Workshop Ledger

Start a new run with the original table at revision 1 and schema 1. Retain the original validation rules and revision check. This variant adds a patch mode alongside the original full replacement mode.

A patch contains a set of operations with distinct target IDs. Upsert provides a complete row and either adds or replaces that row. Delete provides an existing ID and removes it. Unknown deletes and repeated operation IDs are rejected. An empty patch is valid and, for this exercise, increments the revision when committed just like an accepted replacement.

Build the complete proposed table from a copy of accepted data. Apply all distinct operations to that copy, then validate the entire candidate, including unchanged records. Reject the whole patch on any error or stale revision. Operation order does not affect the candidate because targets are distinct.

Each case below starts from the original revision 1.

| Patch | Expected result |
|---|---|
| Upsert coil, 30, lamp | Accept |
| Delete lamp | Reject: coil references lamp |
| Delete beacon | Accept |
| Delete coil and beacon | Accept |
| Delete lamp; upsert coil, 25, empty prerequisite | Accept |
| Upsert lamp, 10, beacon | Reject: cycle |
| Upsert new, 0, lamp | Accept |
| Delete missing | Reject |
| Delete coil and upsert coil, 30, lamp | Reject: duplicate target |
| Empty patch | Accept |

### Verify the authoring contract

- [ ] Accepted patches advance the revision exactly once.
- [ ] Rejected patches preserve every row and the revision.
- [ ] Unmentioned rows remain unchanged on success.
- [ ] Reference validation includes rows that weren't edited.
- [ ] Reordering distinct operations doesn't change the result.
- [ ] A stale patch cannot overwrite newer work.

> [!EXAMPLE]- Challenge: deletion and repair in one batch
> Delete lamp while replacing coil's prerequisite with an empty value. The final table is valid even though deleting lamp on its own would be rejected. Both operations must be committed together.

This extension deliberately validates the final candidate instead of requiring every intermediate operation to produce a valid table. A real importer needs additional rules for permissions, storage and external references. See [[Game Design/Design Tooling and Data-Driven Design/Versioned Data and Import Workflows|import contracts]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks|regression checks]].

## Variant: recover from an ambiguous publication result

Extend Workshop Ledger with a publication acknowledgement that can be lost. The purpose is to distinguish an unsuccessful operation from an unsuccessful notification of its result.

Start with an accepted table at revision 4. Submit a valid candidate based on revision 4 using request identity import_01. For this exercise, a successful publication advances the accepted revision to 5 and records the request identity with its result.

| Scenario | Expected outcome |
|---|---|
| Simulated failure before publication | Revision 4 remains accepted |
| Successful publication | Revision 5 becomes accepted |
| Publication succeeds but response is lost | Revision 5 remains accepted |
| Retry import_01 with the same candidate | Return its original result; do not publish again |
| Reuse import_01 with a different candidate | Reject identity conflict |
| New request based on revision 4 | Reject stale revision |

Keep the accepted table and recorded request results together in the simulated commit. Otherwise, a failure between those two writes can undermine the retry policy.

### Verify the recovery contract

- [ ] No simulated pre-publication failure changes the accepted table or revision.
- [ ] A lost acknowledgement does not reverse successful publication.
- [ ] Repeating the same successful request does not advance the revision again.
- [ ] A reused request identity with different content is rejected.
- [ ] A new request with an outdated base revision cannot overwrite newer work.

This is a deliberately bounded exercise, not a production transaction implementation. Real storage and concurrent requests require engineering verification of the atomicity and identity guarantees.

See [[Game Design/Design Tooling and Data-Driven Design/Versioned Data and Import Workflows|import recovery]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks|regression fixtures]].

## Interactive exercise: Workshop Ledger Recovery

```play-lab
ledger-recovery
```

Lose the acknowledgement, then inspect the accepted state or retry the same request. Compare that with failing before commit. After a successful publication, try a conflicting identity and a new stale request. Reset restores revision 4. This small simulation fixes the original table except for coil cost and uses one accepted receipt; it does not implement real persistence or concurrent transactions.
