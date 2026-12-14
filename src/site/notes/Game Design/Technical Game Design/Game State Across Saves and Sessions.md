---
{"dg-publish":true,"permalink":"/game-design/technical-game-design/game-state-across-saves-and-sessions/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Specify what loads, resets, migrates and stays consistent.

The player closes a game while a quest reward is halfway through its animation. On return, should the quest be complete? Should the reward be in their inventory? These aren't independent questions. A save can capture a state that is internally inconsistent if the completion flag and grant aren't recorded under the same rule.

## Classify the data

- Persistent player progression and owned items.
- Persistent world changes such as opened routes and quest outcomes.
- Temporary encounter state that may reset at a checkpoint.
- Presentation state that can be reconstructed from the actual gameplay state.
- Authoring data and content versions, which an existing save may reference.

Write save and restore expectations for meaningful transitions. For a one-time reward, record the claim and grant consistently or use a recovery strategy that cannot issue the same grant again. A designer defines what the player is owed. The engineer defines a durable storage and recovery implementation.

Content changes can invalidate references. Use stable IDs instead of display names or row positions. If an upgrade is removed, decide whether an old save refunds its cost, migrates to another upgrade or retains a compatible legacy entry. Don't quietly reinterpret it as an unrelated item.

Test saves before, during and after the transition. Include old versions, missing referenced content, load into the wrong location, interrupted operations and repeated loads. Work with QA and engineering on failure recovery and backups. [[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|world persistence]] covers the world side and [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration\|identity and migration]] covers the authoring side.

## Walk through a claimed reward

The player earns a unique reward. A save is taken before the grant. Another is taken after the grant. Decide which facts distinguish those cases and how recovery avoids a second grant.

```mermaid
%%{init: {"flowchart":{"nodeSpacing":12,"rankSpacing":24,"padding":7}}}%%
flowchart TD
    A["Reward request"] --> B{"Already claimed?"}
    B -->|"Yes"| C["No new grant"]
    B -->|"No"| D["Commit grant and<br/>claim consistently"]
    D --> E["Restore committed<br/>state on load"]
    E --> B
```

This is a conceptual contract, not a storage algorithm. In a real game, engineering needs to handle interruptions and define whether claim and inventory changes are atomic or recoverable by another mechanism. Test save and restore before the request, after success and after an interruption if one is possible.

Use [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|feature contracts]] for request identity and [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration\|migration]] to handle renamed or removed rewards.


## Decide whether a timed action survives loading

The player starts charging a lock, spends one tool charge and saves with one tick remaining. A save can either preserve the in-progress action or normalize it to a defined recoverable condition. Both choices need rules.

For a resume policy, store the charge, countdown and completion state together. Restoring the state should not spend another charge or announce the one-time unlock. The next legal simulation update can continue the countdown.

For a cancel-on-load policy, decide whether the consumed charge remains spent or is refunded. If the player repeatedly saves and loads, they shouldn't be able to duplicate charges or receive an unlock without meeting the agreed condition.

Test a save before activation, during the charge, after cancellation and after completion. In each case compare the resulting inventory, operation state and world access.

The [[Game Design/Technical Game Design/Technical Design Practice Exercise\|Technical Design Practice Exercise]] includes an end-of-tick restore model. It doesn't establish how a particular save system handles interrupted writes. Engineering and QA need to verify that implementation separately. See [[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|Environmental State and Persistence]].

## Restore dependencies before announcing readiness

The player loads into a room containing a door controlled by a quest. The door's saved open state is restored before the quest system finishes loading. If the door asks the quest system for permission during initialization, the answer may be a default value rather than the restored fact.

Define a loading boundary where gameplay requests are not yet accepted. Restore authoritative records, resolve references, then rebuild derived state such as collision, navigation and presentation. Only announce that gameplay is ready when required dependencies are available.

```mermaid
flowchart TD
    A["Read saved records"] --> B["Migrate and resolve references"]
    B --> C["Restore authoritative state"]
    C --> D["Rebuild dependent state"]
    D --> E["Enable gameplay"]
```

If an optional decoration fails to load, the recovery may be different from a missing quest definition. Don't let a missing mandatory reference leave the player in a room with no usable exit.

Test the same save with the door initialized before and after the quest system. The final access rules should agree. Check that restoring the door does not replay a historical reward or one-time dialogue.

See [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration\|reference migration]] and [[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|world persistence]].

For the study path, see [[Game Design/Technical Game Design/Technical Game Design\|Technical Game Design]].

Live reward recovery needs a stable claim identity across revisions. See [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation\|Rollback Recovery and Compensation]] and try [[Game Design/Live Game Design and Operations/Live Game Design Practice Exercise\|Live Game Design Practice Exercise]].

## Define the consistency boundary for a compound operation

A player uses a key to open a permanent gate. Before the operation, the player owns one key and the gate is closed. After successful completion, the key is consumed and the gate is open.

| Restored key count | Restored gate state | Interpretation |
|---:|---|---|
| 1 | Closed | Before operation |
| 0 | Open | After operation |
| 0 | Closed | Key lost without access |
| 1 | Open | Access granted without consumption |

For this fictional contract, only the first two combinations are valid snapshots of that operation. Writing the inventory and gate independently may expose an inconsistent intermediate combination if the process is interrupted. The design requirement is that recovery preserves one of the valid outcomes. The storage and transaction strategy belongs to engineering.

Decide whether the operation can legitimately be interrupted before completion. If a player can cancel the gate animation but the key has already been consumed, specify what happens to the key and access state. That intermediate gameplay state might be valid, but it must be modeled explicitly rather than appearing as an accidental save inconsistency.

Test loading before the action, after the committed result and at each supported save boundary during the action. Where interruption of storage is in scope, work with engineering and QA to test recovery from an incomplete write.

This model does not prescribe database transactions or a particular save format. See [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces|feature contracts]] and [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation|recovery and compensation]] for related distinctions between an aggregate result and individual entitlements.

## Decide how old saves acquire new gameplay facts

A new update adds a door-unlock reward to an existing quest. Players who completed the quest before the update have the completion fact but no record of receiving the new unlock.

Three policies are plausible: grant it retrospectively, require a new optional task, or keep the reward exclusive to new completions. Each changes the player experience. Define the intended policy before engineering implements migration.

| Save fixture | Expected under retrospective unlock |
|---|---|
| Quest incomplete | Door remains locked |
| Quest complete, old save | Door becomes unlocked |
| Quest complete, new save | Door remains unlocked |
| Migrated save loaded again | No additional grant or duplicate notification |

The migration must preserve legitimate exceptions, such as a door intentionally disabled by a later story event. Use stable fact identities, not a display name that may change during localization.

Design owns the expected player outcome; engineering owns the migration implementation and recovery strategy. QA should retain representative older saves and verify the resulting state, not only that the load succeeded. See [[Game Design/Narrative and Quest Design/Quest States and Dependencies|quest facts]].

## Keep optional presentation failures separate from missing gameplay dependencies

A saved quest requires an opened passage and an associated decorative marker. After an update, a marker asset is missing, but the passage and quest definitions still exist.

Treat the missing marker as a recoverable presentation failure if it has no gameplay responsibility. A missing passage definition is different: the player may have a progression fact that cannot be applied to the world.

| Fixture | Expected design response |
|---|---|
| Missing optional marker | Restore quest and access; use approved fallback |
| Missing required passage | Do not report the route as ready; apply defined recovery |
| Passage renamed with stable identity retained | Restore normal access |

Specify whether recovery may relocate the player, substitute a route or block loading with an explanation. Engineering owns the recovery mechanism; design owns which outcomes preserve legitimate progression. QA should verify that an attempted recovery never silently revokes a completed quest.

See [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles|state ownership]].

## Interactive exercise: Gate save consistency

```play-lab
save-consistency
```

Choose a write policy, then interrupt between writes. With the atomic snapshot policy the old committed state remains visible until both facts commit. Key first exposes a missing key and closed gate; gate first exposes an open gate and unspent key. Before and after the operation all three policies yield valid snapshots in this model.

Predict the restored facts before selecting each boundary. The nine combinations illustrate the consistency contract, not the mechanics of a filesystem, database transaction or crash recovery. Use the compound operation table above if the tool is unavailable.

For an implementation-specific example of atomicity, SQLite's [Atomic Commit](https://www.sqlite.org/atomiccommit.html) documentation explains how a database transaction can present a single committed result despite multiple physical writes. The article describes rollback-journal mode and its assumptions. It is not a recommendation to use SQLite for game saves; the gate exercise defines a consistency requirement independent of storage technology.
