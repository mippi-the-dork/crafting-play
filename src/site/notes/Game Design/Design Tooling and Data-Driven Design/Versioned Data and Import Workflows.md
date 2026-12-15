---
{"dg-publish":true,"permalink":"/game-design/design-tooling-and-data-driven-design/versioned-data-and-import-workflows/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Move authored data between tools without losing intent.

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

See [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration\|identity and migration]], [[Game Design/Game Design Production and Collaboration/Managing Design Changes\|managing changes]] and [[Game Design/Design Tooling and Data-Driven Design/Authoring Defaults and Validation Rules\|validation]]. [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Practice Exercise\|the tooling exercise]] gives a small example of an all-or-nothing import.

## Make the source of truth explicit

Two designers edit equipment data. One adds a new item to the spreadsheet. The other changes a cost in the editor. An import based on an old export might overwrite that cost.

| Choice | Consequence |
|---|---|
| Spreadsheet authoritative | Editor edits need to be blocked or exported into the same tracked source before import. |
| Editor authoritative | Spreadsheet imports are deliberate changes with a preview and conflict checks. |
| Both can edit | Define a base version, a conflict resolution procedure and ownership of the merged result. |

For a batch that fails validation, check more than the visible table. References, generated assets and cached preview data must remain consistent with the accepted version. If the implementation cannot roll back all of those effects, narrow the promised transaction scope and handle the remaining failures explicitly.

[[Game Design/Design Tooling and Data-Driven Design/Design Tooling Practice Exercise\|Workshop Ledger]] is a small test of a full-replacement import. Expand it with two versions of the same record to practice conflict handling.


## Preview the difference against the accepted revision

A team exports an equipment table and edits a cost. Another author adds a new row before the first author imports their older export. A full-replacement import could remove that row even if every incoming value is valid.

Carry the exported base revision with the candidate. If the base no longer matches, present a conflict and let the author refresh or merge deliberately. A revision check isn't the same thing as a schema check. A current file format can still contain stale content.

For an approved change, display added IDs, removed IDs, modified fields and affected references. Distinguish a preview of what would change from a successful committed import.

Try importing the same file twice. Depending on the documented policy, an unchanged current candidate may produce a no-op or a new revision. A stale candidate should not silently overwrite current work. The [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Practice Exercise\|Design Tooling Practice Exercise]] has an explicit example of this policy. See [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration\|Data Identity References and Migration]].

## Compare three versions when authors edit the same record

A two-way difference tells you the candidate differs from the current table. It doesn't tell you which author changed the field. A three-way comparison includes the shared base revision.

| Field | Base | Current | Candidate |
|---|---:|---:|---:|
| Coil cost | 25 | 30 | 25 |
| Beacon cost | 50 | 50 | 60 |
| Lamp cost | 10 | 12 | 15 |

The first field only changed in Current. The second only changed in Candidate. The third changed differently on both sides and needs a resolution.

If your tool supports merging independent changes, the first two can become 30 and 60. Leave the lamp conflict unresolved until the author chooses the intended value. Don't treat absence in a full-replacement file as a harmless empty cell. It may represent deletion.

Once the merge is complete, validate the whole result again. Individually acceptable edits can create an invalid relationship when combined. Commit against the current revision, not the original base.

Microsoft's [*ETags and concurrency control in Economy v2*](https://learn.microsoft.com/en-us/xbox/playfab/economy-monetization/economy-v2/tutorials/etags-and-concurrency-control) describes a related version-checking approach for service writes. See [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Practice Exercise\|Workshop Ledger]] for a smaller local exercise and [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration\|stable identities]] for matching records.

For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].

A published data revision can affect persistent player state. See [[Game Design/Live Game Design and Operations/Live Configuration and Event Authoring\|Live Configuration and Event Authoring]] and [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation\|Rollback Recovery and Compensation]].

## Distinguish a full replacement from a patch before applying a change

A designer exports a table of items, filters it to the two items they want to rebalance and saves the result. If the importer assumes that the file is a complete authoritative table, every omitted item may be interpreted as deleted.

Suppose accepted data contains lamp at 10, coil at 25 and beacon at 50. The candidate contains only coil at 30.

| Import contract | Result if other constraints allow it |
|---|---|
| Full replacement | Only coil at 30 remains |
| Upsert patch | Lamp 10, coil 30, beacon 50 |
| Update-only patch | Same result here; unknown IDs would be rejected |

For the Workshop Ledger prerequisite chain, the full replacement would actually fail because coil still references lamp. That is a useful additional protection, but a table with no such dependency could lose its omitted records under the replacement contract.

A patch needs an explicit deletion operation if it supports deletion. An absent record cannot simultaneously mean leave unchanged and remove. The file format or import workflow should identify the mode clearly, and the preview should display added, changed and removed IDs before the designer confirms it.

```mermaid
flowchart TD
    A["Candidate and import mode"] --> B["Construct complete proposed state"]
    B --> C["Validate proposed state"]
    C --> D{"Valid and current?"}
    D -->|Yes| E["Commit accepted state"]
    D -->|No| F["Preserve prior state"]
```

Validate the final combined table, not just the changed rows. A patch that deletes lamp can invalidate an unchanged coil. Test unknown IDs, explicit deletion, an empty patch and an empty replacement separately. See [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Practice Exercise|the Workshop Ledger exercise]] for a controlled extension.

## Recover from a failure after validation succeeds

An importer validates 60 equipment definitions and begins writing them. The operation fails after writing 25. A green validation result is not evidence that the complete new revision was published.

For an atomic import, define the accepted state as either the original complete revision or the complete validated replacement. Intermediate writes must not become an accepted revision. The implementation may use a database transaction, a staged artifact with an atomic publication operation, or another mechanism appropriate to the storage system.

| Failure point | Expected accepted state |
|---|---|
| Before validation | Previous revision |
| During staging | Previous revision |
| Publication fails before commit | Previous revision |
| Publication succeeds, acknowledgement is lost | New revision; verify before retrying |

The last case matters because the author may see an error even though publication succeeded. Retrying blindly can repeat side effects or overwrite newer work. Associate the operation with a unique request identity and expose the accepted revision so the author can determine what happened.

For an implementation example, see the PostgreSQL documentation on [transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html), which explains atomic changes within a database transaction. Malcolm Featonby's Amazon Builders' Library article [*Making retries safe with idempotent APIs*](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) discusses explicit request identities and duplicate requests. Neither guarantees atomicity across unrelated storage systems.

Ask engineering to exercise failures at the actual persistence boundary, not just simulate an invalid spreadsheet. Design should specify the intended authoring outcome: no partially accepted table, an understandable error and a clear recovery route.

Extend the [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Practice Exercise|Workshop Ledger exercise]] with a simulated publication failure before connecting it to production storage.
