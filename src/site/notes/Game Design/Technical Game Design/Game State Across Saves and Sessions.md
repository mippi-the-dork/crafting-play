---
{"dg-publish":true,"permalink":"/game-design/technical-game-design/game-state-across-saves-and-sessions/","dg-note-properties":{}}
---

> **Status: Under Review.** Specify what loads, resets, migrates and stays consistent.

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
flowchart TD
    A["Reward request"] --> B{"Already claimed?"}
    B -->|"Yes"| C["No new grant"]
    B -->|"No"| D["Commit grant and claim consistently"]
    D --> E["Restore committed state on load"]
    E --> B
```

This is a conceptual contract, not a storage algorithm. In a real game, engineering needs to handle interruptions and define whether claim and inventory changes are atomic or recoverable by another mechanism. Test save and restore before the request, after success and after an interruption if one is possible.

Use [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|feature contracts]] for request identity and [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration\|migration]] to handle renamed or removed rewards.


## Decide whether a timed action survives loading

The player starts charging a lock, spends one tool charge and saves with one tick remaining. A save can either preserve the in-progress action or normalize it to a defined recoverable condition. Both choices need rules.

For a resume policy, store the charge, countdown and completion state together. Restoring the state should not spend another charge or announce the one-time unlock. The next legal simulation update can continue the countdown.

For a cancel-on-load policy, decide whether the consumed charge remains spent or is refunded. If the player repeatedly saves and loads, they shouldn't be able to duplicate charges or receive an unlock without meeting the agreed condition.

Test a save before activation, during the charge, after cancellation and after completion. In each case compare the resulting inventory, operation state and world access.

The [[Game Design/Technical Game Design/Technical Design Practicum\|Technical Design Practicum]] includes an end-of-tick restore model. It doesn't establish how a particular save system handles interrupted writes. Engineering and QA need to verify that implementation separately. See [[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|Environmental State and Persistence]].

For the study path, see [[Game Design/Technical Game Design/Technical Game Design\|Technical Game Design]].

Live reward recovery needs a stable claim identity across revisions. See [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation\|Rollback Recovery and Compensation]] and try [[Game Design/Live Game Design and Operations/Live Game Design Practicum\|Live Game Design Practicum]].

