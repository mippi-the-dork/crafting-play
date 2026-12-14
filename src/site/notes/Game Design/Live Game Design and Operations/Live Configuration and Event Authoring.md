---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/live-configuration-and-event-authoring/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

Live configuration lets a team change supported values and schedules without rebuilding every client. It's still a release. A bad data edit can break the game as thoroughly as a bad code change.

| Field | Validation |
|---|---|
| Event ID | Stable and unique |
| Revision | Immutable published version |
| Start and end | UTC, start earlier than end |
| Reward | Integer within approved bounds |
| Eligibility | Known condition references |
| Compatibility | Supported clients |
| Rollback target | Previously validated revision |

```mermaid
flowchart TD
    A["Author draft"] --> B["Validate data"]
    B --> C["Preview in test environment"]
    C --> D["Approve revision"]
    D --> E["Publish using release controls"]
    E --> F["Monitor active revision"]
```

Design defines editable parameters, meaningful defaults, bounds and previews. Engineering owns service behavior, access controls, atomic publication and deployment. QA verifies the tool and actual game.

Don't let two people silently overwrite each other's edits. Record who approved a revision and what configuration a player encountered. A scheduled change should have a known fallback when configuration is unavailable.

Try defining an event with a reward bound of 0 to 20. Reject 21, an end before start, an unknown reward ID and an unsupported client. See [[Game Design/Design Tooling and Data-Driven Design/Data-Driven Gameplay Definitions\|Data-Driven Gameplay Definitions]], [[Game Design/Design Tooling and Data-Driven Design/Versioned Data and Import Workflows\|Versioned Data and Import Workflows]] and [[Game Design/Live Game Design and Operations/Feature Rollouts and Compatibility\|Feature Rollouts and Compatibility]]. Further study: Microsoft's PlayFab [*Title Data quickstart*](https://learn.microsoft.com/en-us/xbox/playfab/live-service-management/game-configuration/titledata/quickstart) and [*Live Service Management Overview*](https://learn.microsoft.com/en-us/xbox/playfab/live-service-management/overview) documentation. These Microsoft Learn pages provide background on remote configuration; consult the current Xbox documentation linked from the archived pages for implementation details.

## Validate relationships between values

Field validation is only the first layer. A reward of 15 may be within its allowed range and an event may have valid start and end times. That doesn't make the combination valid for the progression budget.

Suppose an event grants up to 15 credits per completion, allows 4 completions per day and has a daily maximum budget of 40 credits per account. The proposed fields allow up to 60. Reject the revision or define a visible partial-reward rule. Don't secretly cut the last grant without telling players.

| Validation level | Example |
|---|---|
| Field | Reward is between 0 and 20 |
| Relationship | Daily grant maximum fits the event budget |
| Reference | Reward item exists in the supported build |
| Temporal | Claim window doesn't end before participation |
| Compatibility | Every targeted version can interpret the data |

An authoring preview should show what a player will encounter at several times, including boundaries and suspension. It should also show which revision is currently active so a designer doesn't confuse a draft with live rules.

Use [[Game Design/Design Tooling and Data-Driven Design/Authoring Defaults and Validation Rules\|Authoring Defaults and Validation Rules]] and [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration\|Data Identity References and Migration]] to design these checks. Ask QA to load an otherwise valid draft containing one invalid relationship and verify the service keeps the last accepted revision.

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.

### Validate overlapping windows for the same entitlement

Consider two fictional event configurations. Both award a daily completion token for the same delivery activity. Configuration A is active from hour zero until hour twelve, excluding its end. Configuration B is active from hour ten until hour twenty-four, also excluding its end.

Each window has valid start and end values. Together they overlap for two hours. If both configurations can independently grant the same daily entitlement, a player may receive more than the intended daily allowance.

| Hour | Active configurations |
|---:|---|
| 9 | A |
| 10 | A and B |
| 11 | A and B |
| 12 | B |

Decide whether the overlap is intentional. If the two configurations are merely different presentations of the same entitlement, their grant identity should reflect that shared rule. If they represent separate rewards, include both in the approved economic budget.

A draft validator can detect the overlapping intervals and flag the relevant relationship for review. It should not automatically shorten a window without the author's knowledge. The appropriate correction depends on the event's intended schedule and reward policy.

Test exact start and end boundaries and the combined eligible grant total. Include a revised configuration replacing an earlier one while preserving already committed grants.

An authoring tool needs to communicate why a configuration is held, which records are involved and what the designer can change. A field being within its allowed range is only one part of a valid event contract.

## Build a draft validator

Continue the example of a maximum daily grant of 40 credits. The event runs from hour 0 through hour 24, with the end excluded. Eligible accounts may complete the activity four times. The grant is 10 credits per completion. There is also a two-hour claim period for rewards earned during participation.

| Input | Accepted example |
| --- | --- |
| Grant per completion | 10 credits |
| Maximum completions | 4 |
| Daily grant limit | 40 credits |
| Participation window | [0, 24) hours |
| Claim deadline | Hour 26, excluded |
| Required reward definition | Existing supported ID |
| Rules version | Supported by target build |

The maximum possible grant is 10 × 4 = 40 credits. The draft is valid under these rules. The claim window doesn't allow another completion after hour 24.

| Change one input | Expected validation |
| --- | --- |
| Grant becomes 15 | Reject, maximum is 60 |
| Claim deadline becomes hour 23 | Reject, before participation closes |
| Reward ID doesn't exist | Reject unknown reference |
| Event starts at hour 24 | Reject zero-length window |
| Another event shares an exclusive slot | Reject overlapping participation |
| Target build lacks the rules | Reject incompatible target |

For the last two checks, declare which slots are exclusive and supported combinations in the authoring contract. Two events that are designed to run together need not conflict.

You can construct a simple spreadsheet preview. Put grant, completion count and daily limit in cells B2, B3 and B4. Put participation start, end and claim deadline in B5 through B7. In B8 calculate =B2*B3. In B9 use =AND(B8<=B4,B5<B6,B6<=B7) to check the listed numeric relationships. This simplified sheet is not a full validator. Separate integer, field range, reference and compatibility checks still apply.

> [!TIP] Preview the boundary
> At hour 23.99, an eligible completion may count. At hour 24 it cannot. An already earned reward may be claimed before hour 26. At hour 26 the claim period is closed.

Record why a draft failed and retain the last accepted version. Use [[Game Design/Live Game Design and Operations/Feature Rollouts and Compatibility#Work through a versioned release\|the versioned release example]] to test publication separately from the draft.

## Validate the proposed effective configuration, not just the edited record

A fictional event has a base reward of five credits and a maximum of four completions per eligible day. A regional override changes the reward to eight credits. The approved daily budget is forty credits. Both the base and regional effective configurations satisfy that budget.

An author proposes increasing the base completion limit to six. The regional override inherits that value because it specifies only reward amount.

| Effective configuration | Reward | Completions | Maximum grant |
|---|---:|---:|---:|
| Current base | 5 | 4 | 20 |
| Current region | 8 | 4 | 32 |
| Proposed base | 5 | 6 | 30 |
| Proposed region | 8 | 6 | 48 |

The proposed base record is valid in isolation. Publishing it would make the inherited regional configuration exceed the approved budget by eight credits.

For this exercise, resolve inheritance before validating the applicable grant limit. If an override explicitly provides its own completion limit, use that value instead. Display both the effective value and its source so the author can identify why a proposed change is held.

Try restoring the regional completion cap to four, or lowering the regional reward to six while leaving the inherited limit at six. Both changes fit the daily budget, but create different player experiences. The validator should explain the conflict, not silently select an adjustment.

A preview must use the same precedence rules as the supported runtime contract. Test missing overrides, explicit zero values and references to retired definitions. Zero should not automatically mean that a value was absent.

Design owns the meaning and permitted combinations of editable values. Engineering establishes effective resolution and publication consistency; QA verifies the supported combinations and runtime behavior. See [[Game Design/Live Game Design and Operations/Feature Rollouts and Compatibility|Feature Rollouts and Compatibility]] for publishing related changes and [[Game Design/Live Game Design and Operations/Live Economy Tuning|Live Economy Tuning]] for the economic budget.
