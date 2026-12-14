---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/feature-rollouts-and-compatibility/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

A rollout makes a change available to a live population. A feature flag enables or disables a supported behavior. Neither guarantees that old and new clients, rules and saved state can safely coexist.

| Scenario | Expected behavior |
|---|---|
| Old client, old config | Existing behavior |
| New client, old config | Existing behavior or migration |
| Old client, new config | Compatible behavior or safe version gate |
| New client, new config | New rule |
| Missing config | Known fallback or clear failure |

A staged rollout might start with a test population, expand to a limited eligible population, then continue if guardrails hold. Choose scope based on risk, not a universal percentage. A flag can stop future activity but doesn't necessarily reverse saved rewards.

```mermaid
flowchart TD
    A["Test environment passed"] --> B["Limited release"]
    B --> C{"Guardrails hold?"}
    C -->|Yes| D["Expand"]
    C -->|No| E["Pause and recover"]
    D --> C
```

Figure out how multiplayer participants share rules if clients differ. Does a match use a shared rules version, or do incompatible clients fail to join? Work with engineering to define requests already in flight.

Read [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles\|Gameplay State Ownership and Lifecycles]], [[Game Design/Multiplayer Design/Network-Aware Game Design\|Network-Aware Game Design]], [[Game Design/Live Game Design and Operations/Live Experimentation and Guardrails\|Live Experimentation and Guardrails]] and [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation\|Rollback Recovery and Compensation]]. Test version combinations before opening a feature to players.

## Freeze rules at a meaningful boundary

Suppose a three-player activity starts at 11:58 using revision 4. At 12:00 revision 5 changes the completion target from 10 contributions to 15. If you apply the new target in the middle of the match, a group expecting to finish may discover more work appeared without warning.

A sensible policy for this activity is to capture the rules at match creation. New matches use revision 5 while existing matches finish on revision 4. If a safety issue requires stopping revision 4 immediately, use a separate defined cancellation and recovery path.

```mermaid
flowchart TD
    A["New match request"] --> B["Select supported revision"]
    B --> C["Store revision with match"]
    C --> D["Run matching rules"]
    D --> E["Resolve rewards once"]
```

This assumes you can keep the old rule implementation available until active matches end. Confirm that with engineering before relying on it.

Canary releases expose a limited population to a change and evaluate its safety before widening release. Betsy Beyer and Steve Davidovic describe this process in *Canary Analysis Service* (2018). Adapt the principle to game-specific guardrails such as save integrity and reward correctness. A safe infrastructure rollout doesn't prove the design is good. See [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles\|Gameplay State Ownership and Lifecycles]].

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.

## Work through a versioned release

Consider a fictional cooperative festival match. This is a separate scenario from the daily delivery rules in Harbor Festival. Build A understands rule revision 4 only. Build B supports revisions 4 and 5. The service captures the rule revision when the match starts. Revision 4 requires ten contributions and revision 5 requires fifteen. A completed match earns one festival reward per eligible participant, identified by match and participant.

| Situation | Intended result |
| --- | --- |
| A joins a revision 4 match | Allow |
| B joins a revision 4 match | Allow |
| A requests a revision 5 match | Reject with a supported update path |
| B requests a revision 5 match | Allow |
| B reconnects to revision 4 | Resume the captured revision |
| Revision 5 rolled back before an active match ends | Follow the declared completion or cancellation policy |
| A delayed claim arrives twice | Resolve the single entitlement once |

For this exercise, returning to revision 4 stops new revision 5 matches. Existing revision 5 matches may finish unless the fault requires cancellation. Do not remove the revision 5 rule implementation until those matches have ended or been recovered.

Check saved state as well. A participant who unlocked a reward under revision 5 might return using build A. If A cannot interpret that reward, either provide an approved representation or prevent that incompatible session. Never silently discard the reward.

### Treat saved-state compatibility as a separate release gate

A fictional inventory stores a tool's installed upgrade using a persistent identifier. A new content revision changes the upgrade's displayed name and description. Its identity and gameplay rules remain unchanged.

A saved account containing the old identifier should continue to resolve the same upgrade. Treating a display name as identity could make the equipment appear missing even though its ownership record remains intact.

Now consider a second revision that removes the upgrade's gameplay effect. That is a different change. It requires a policy for existing ownership, migration and any refund or replacement approved for the product.

| Change | Required investigation |
|---|---|
| Display name only | Preserve identity and presentation mapping |
| Numerical effect | Verify affected builds and existing equipment |
| Removed capability | Define supported replacement or recovery |
| Changed saved representation | Verify migration and compatible clients |

Disabling new access to a feature does not necessarily undo changes already written to saved accounts. A rollback plan needs to distinguish those operations before the rollout begins.

Test an old saved account in the new build, a newly created account and a supported account that has already encountered the new revision. Where downgrade is permitted, check the resulting state with the older compatible build. Where it is not permitted, make that restriction explicit.

The designer specifies the player-visible meaning of preserved progress and any approved changes to it. Engineering determines the storage and compatibility mechanisms. Do not mark a feature ready solely because a clean account can enter the new activity.

## Specify the release boundary

```text
Rule revision to capture:
Supported client and rule combinations:
Saved state compatibility:
In-flight match and reward policy:
What disables new exposure:
Conditions requiring cancellation:
Responsible decision owner:
Recovery and verification evidence:
```

> [!WARNING] A flag is not a migration
> Stopping the creation of new revision 5 matches does not undo saved rewards or end existing matches. The recovery path is separate.

Compare the entitlement boundary in [[Game Design/Live Game Design and Operations/Live Game Design Practice Exercise#Extend Harbor Festival with a lost response\|the separate Harbor Festival lost-response exercise]]. Its grant key is based on an eligible day rather than a match. Use [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation#Trace the recovery ledger\|the recovery ledger]] for the delayed claim and [[Game Design/Live Game Design and Operations/Live Incident Triage#Record the decision and the evidence\|the incident decision record]] if the change needs to be contained.

## Distinguish enabling entry from supporting an existing activity

A fictional expedition has two rule revisions. Build A supports revision 1 only. Build B supports revisions 1 and 2. A rollout initially allows revision 2 for eligible accounts using Build B. An account can have one accepted expedition at a time.

The feature flag is then disabled. For this exercise, disabling the flag stops new revision 2 expeditions but does not cancel existing ones.

| Account state | Client | Expected result after disable |
|---|---|---|
| No expedition | A | May start revision 1 |
| No expedition | B | May start revision 1 |
| Active revision 1 | B | Continue revision 1 |
| Active revision 2 | B | Continue revision 2 |
| Active revision 2 | A | Cannot resume on this client |

The last case is not permission to delete the accepted expedition. The account still has a commitment under revision 2. Provide a supported update path or an approved cancellation and recovery option. Do not open another expedition while leaving the existing one active if the rules permit only one.

Suppose the normal expedition expiry is one hour after acceptance. A client incompatibility may prevent someone from returning before expiry. The team needs to decide whether ordinary expiry remains appropriate or whether an approved exception applies. Make the consequences visible before a player attempts a downgrade, where the product supports that action.

Test new entry, reconnect, completion, expiry and reward settlement after disabling the flag. Also test removal of the old implementation: it should not occur while supported commitments still depend on it, unless those commitments have been explicitly recovered.

These are policy expectations, not a guarantee that a flag implements them. See [[Game Design/Live Game Design and Operations/Live Event Design|Live Event Design]] for active-work boundaries and [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation|Rollback Recovery and Compensation]] for recovering commitments that cannot continue.
