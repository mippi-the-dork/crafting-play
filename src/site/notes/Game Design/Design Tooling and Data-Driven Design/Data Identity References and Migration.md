---
{"dg-publish":true,"permalink":"/game-design/design-tooling-and-data-driven-design/data-identity-references-and-migration/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Keep references stable as content changes.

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

## Test renames separately from replacements

A rename changes a label. A replacement changes the target identity. A migration may change stored fields or redirect old identities under an explicit rule.

```mermaid
flowchart TD
    A["Quest reference:<br/>brass_key"] --> B["Definition ID:<br/>brass_key"]
    B --> C["Display name:<br/>Old Key"]
    B --> D["New display name:<br/>Brass Key"]
```

The two display names are successive versions, not simultaneous item definitions. The quest keeps referring to the same record. If the old key is removed and a new item created, that is a different operation. Preserve the previous ID as a compatible alias only when the new meaning really is equivalent.

Write a migration fixture with a saved reference to the old definition. Load it after a rename and after a replacement. Check the resulting item and the rest of the save. Don't treat a successful file load as proof that the referenced content still means the same thing.


## Protect references when a content library changes

A designer renames a weapon's display label from Field Rifle to Scout Rifle. A quest still refers to weapon_014. The rename should not create a new weapon or invalidate an existing inventory.

Now suppose someone duplicates the record to produce a weaker rifle. The duplicate needs its own identity, even if every other field initially matches. A duplicated stable ID makes it ambiguous which definition existing references should resolve.

| Change | Identity policy |
|---|---|
| Rename or localization edit | Retain ID. |
| Duplicate for a new variant | Create a new ID. |
| Replace with a genuinely different item | Establish an explicit reference or migration policy. |
| Reorder a table | Preserve row identities. |

Keep a reference inventory so authors can see which quests, rewards and assets depend on a record before removing it. A valid import of the equipment table alone doesn't prove all those external dependencies are valid.

Test a save created before the rename, another using the old weapon before replacement and a duplicate ID at import. Work with engineering on a compatible migration rather than treating display labels as a substitute for stable IDs. See [[Game Design/Design Tooling and Data-Driven Design/Versioned Data and Import Workflows\|Versioned Data and Import Workflows]] and [[Game Design/Technical Game Design/Game State Across Saves and Sessions\|Game State Across Saves and Sessions]].

## Split a record without guessing what old saves mean

Suppose a single medkit definition becomes two records, a field medkit and a trauma kit. Older saves store the ID medkit_01 and a quantity. Neither the label nor the quantity tells you which new item the player should own.

Choose a compatibility policy with the game and economy designers.

| Policy | Effect |
|---|---|
| Convert to field medkit | Predictable mapping, healing may change |
| Keep legacy definition | Preserves behavior, adds maintenance |
| Exchange for a defined reward | Changes inventory, may introduce exploits |
| Ask player to choose | Adds interaction and needs a recovery path |

A migration from schema 2 to schema 3 should handle an older record once. If the game loads that already migrated save again, it shouldn't grant another exchange reward.

> [!WARNING] A redirect isn't always harmless
> A map from old IDs to new IDs may be enough for an equivalent asset replacement. It isn't a substitute for deciding how saved quantities, upgrades and quest requirements change.

Create fixtures with zero and several medkits, a quest that requests the old item and a save that already uses the new IDs. Check the output and reload it. See [[Game Design/Technical Game Design/Game State Across Saves and Sessions\|save migration]] and [[Game Design/Advanced Systems and Economy Design/Resource Sources and Sinks\|resource sources and sinks]] for economic consequences.

For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].

## Preserve identity when content is duplicated or forked

A designer duplicates a reward definition to create a harder encounter's reward. The original has an identifier that is referenced by a quest and a persistent claim record. A duplicate initially contains the same presentation and reward values, but it represents a separate entitlement.

| Operation | Identity behavior in this example |
|---|---|
| Rename original reward | Retain original ID |
| Move it to another folder | Retain original ID |
| Duplicate for a new entitlement | Allocate a new ID |
| Replace with equivalent content | Preserve or explicitly redirect identity |
| Retire the entitlement | Apply the documented retirement policy |

Copying a display name is harmless if names aren't used as identity. Copying the stable ID into two authoritative definitions makes it ambiguous which reward a saved claim represents. Conversely, generating a new ID every time an asset is renamed can make a legitimate claim appear unclaimed.

Define what the duplicate operation does to outgoing references. A copied reward may deliberately share its currency definition, but a copied quest chain may need internal references remapped to newly allocated quest IDs. A blanket rule that replaces every reference can be just as destructive as retaining them all.

Test duplication of a single record and a connected group. Compare the new IDs, internal references, external references and the original records. Reopen a saved claim associated with the original reward and verify that it still resolves there. The correct behavior depends on whether the new content represents a new entitlement.

See [[Game Design/Technical Game Design/Game State Across Saves and Sessions|persistent gameplay state]] and [[Game Design/Design Tooling and Data-Driven Design/Versioned Data and Import Workflows|versioned imports]].

## Retain enough information to diagnose a migrated reference

A migration that runs without an error is not necessarily a correct migration. Suppose an old save contains the reward ID reward_07. The new data library replaces it with reward_12. A migration record needs to describe why that replacement is valid, not merely that both records have a similar name.

| Old value | Migration policy |
|---|---|
| reward_07 | Map to reward_12 if the entitlement is unchanged |
| reward_08 | Retain as a retired entitlement if already claimed |
| Unknown ID | Report unresolved identity; do not invent a replacement |

Keep the original identifier in diagnostic evidence where appropriate. If the migration fails, the team needs to distinguish a missing mapping from a corrupted source record or an unsupported source version.

Test direct migration from each supported source version, or explicitly require a sequence of supported intermediate versions. Applying the migration again must not award a previously claimed reward a second time. Rejecting an already migrated document can also be a valid policy if that behavior is explicit and leaves the document intact.

Before removing a compatibility mapping, establish which saved data, authored dependencies and supported versions still need it. A successful scan of current assets does not establish that old player saves are safe.

See [[Game Design/Design Tooling and Data-Driven Design/Versioned Data and Import Workflows|versioned data workflows]] for the publication and recovery side of the migration.

## Exercise: audit a compatibility mapping

For each retired ID, record its original meaning, replacement, supported save versions, claim-preservation policy and expected result for an unknown ID. Create three fictional saves: one with an unclaimed retired reward, one with a claimed reward, and one with an unknown ID. Predict the migration result, then run the migration twice and compare the accepted save states. A claimed reward must not become claimable solely because its identifier changed. Keep unresolved rows visible rather than assigning an arbitrary replacement.
