---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/procedural-mission-design/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on generating missions with coherent objectives, dependencies and consequences.

A mission generator chooses an agent, a target, a location and a reward. It asks the player to retrieve an item from someone who already gave it away in an earlier quest.

The text may read well. The mission doesn't make sense in the world.

## Separate mission logic from presentation

A mission template describes an activity and its requirements. A generated instance fills that template with actual world entities, locations and values. The instance needs a valid start state, legal objectives and a result that the game can resolve.

| Step | Example |
|---|---|
| Select purpose | Rescue a captive, recover an item or travel to a site. |
| Resolve roles | Identify a valid quest giver, target and affected characters. |
| Check prerequisites | Confirm the target exists and the player can reach it. |
| Build dependencies | Access leads to rescue, then extraction. |
| Bind presentation | Provide objective text, markers and dialogue consistent with the instance. |
| Resolve outcome | Update the world and grant or withhold the appropriate reward. |

Joris Dormans and Sander Bakkes distinguish mission structure from physical space in their research on generation for action-adventure games. That distinction is useful in practice. Decide what must happen before deciding exactly where it happens, then verify that the space can support the activity.

### Distinguish mission eligibility from instance validity

A generated delivery template requires an available source, a recipient and a usable connection between them. At the time of the offer, two source depots and two recipients are eligible. Once the player accepts an instance, it binds a particular parcel from depot A to recipient X.

If depot B later closes, the accepted mission is unaffected because it does not depend on that depot. If recipient X becomes unavailable, the instance needs an explicit recovery policy. Automatically changing the recipient to Y would create a different commitment from the one the player accepted.

| World change | Possible instance policy |
|---|---|
| Unused depot closes | Keep accepted instance |
| Bound source closes before collection | Provide supported recovery or fail with explanation |
| Bound source closes after collection | Preserve the collected parcel and recheck remaining requirements |
| Bound recipient becomes unavailable | Apply declared wait, replacement or failure policy |

Replacement can be useful, but it needs to preserve the meaning of the mission. A parcel intended for a particular character may not be interchangeable with another delivery. If the game changes the commitment, communicate it and establish whether the player can decline.

Test both generation eligibility and the lifecycle of the accepted instance. Record which world identities remain bound after saving, loading and subsequent generation. A new valid template result must not overwrite a player's existing mission merely because the generator can find another eligible destination.

## Handle a changing world

A target may leave its location after the mission is accepted. A route might be closed by another event. A teammate might complete an objective before the player arrives.

Specify which information is bound at acceptance and which is evaluated later. A mission can adapt when an entity becomes unavailable, but the replacement must fit the stated objective. Changing the target without communicating it may make the player think the game lost their progress.

Check for missing entities, contradictory conditions, impossible timed objectives, duplicate rewards and missions whose dependencies become circular. A fixed fallback is useful only if it can work in the relevant world state.

See [[Game Design/Narrative and Quest Design/Quest and Mission Design\|Quest and Mission Design]], [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|Quest States and Dependencies]], [[Game Design/Narrative and Quest Design/Objective Design and Communication\|Objective Design and Communication]], [[Game Design/Narrative and Quest Design/Systemic and Emergent Storytelling\|Systemic and Emergent Storytelling]] and [[Game Design/Multiplayer Design/Multiplayer Progression\|Multiplayer Progression]].

## Bind a mission to the world that exists

A generated delivery requires the player to collect a sealed part from one station and deliver it to another. Choose locations that can be reached in the current progression state. Then bind the actual item identity, source and recipient to the accepted mission instance.

| World change | Rule to decide |
|---|---|
| Recipient moves | Update the destination if the mission still makes sense. |
| Route closes | Supply a valid alternate route or defined recovery. |
| Part is lost | Recover it under the agreed ownership rule. |
| Recipient becomes unavailable | Resolve cancellation, replacement or a story consequence. |

Don't silently regenerate an accepted mission whenever a requirement changes. The player may already have invested time or resources. Keep progress and the feedback consistent with the response to the change.

Separate selection-time validation from execution-time checks. See [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|Quest States and Dependencies]], [[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|Environmental State and Persistence]] and [[Game Design/AI and NPC Behavior Design/Goal-Oriented Planning\|Goal-Oriented Planning]].

## Revalidate a mission after the world changes

A generated delivery mission binds a medicine package to a specific recipient at a field clinic. A bridge connects the player's current region to the clinic. At generation time, the route and recipient are valid.

The mission has three stages: offered, accepted and delivered. ==Acceptance commits the recipient's identity and delivery requirement.== A route can change without changing the recipient.

```mermaid
flowchart TD
A["Accepted"] -->|Bridge closes| B{"Path exists?"}
    B -->|Yes| C["Reroute"]
    B -->|No| D["Blocked policy"]
    C -->|Deliver| E["Delivered"]
```

This shows a route closure after acceptance. A missing recipient is a different failure and needs the replacement or failure policy below.

| World change | Before acceptance | After acceptance |
| --- | --- | --- |
| Bridge closes, alternate path exists | Validate route again | Update directions to same clinic |
| Clinic becomes unreachable | Reject candidate | Enter declared blocked or reroute policy |
| Recipient relocates | Bind valid destination | Reveal new destination for same recipient |
| Recipient no longer exists | Reject candidate | Apply declared failure or replacement policy |
| Package already delivered | Don't offer duplicate | Preserve completed state |

A replacement recipient is a new narrative commitment, not simply a new waypoint. If that substitution is permitted, explain it in the mission and define what happens to the original reward and package. Don't silently reroll the objective that the player accepted.

### Mission binding card

```
Mission identity and stage:
Committed actors and objects:
Requirements that must stay true:
Bindings that may change:
Revalidation triggers:
Block, failure or replacement rules:
Player-facing status:
Reward commitment identity:
```

Test closure before generation, during acceptance, while the player is in transit and just before delivery. Repeating the same world event shouldn't create another reward or reset the mission.

> [!NOTE] Valid when generated is not valid forever
> A mission may remain in a save for hours. Decide which assumptions must be checked again when the player resumes.

See [[Game Design/Procedural Content Design/Procedural Pacing and Difficulty\|procedural pacing]] for a separate set of checks on the experience produced by valid content.

## Further reading

- Joris Dormans and Sander Bakkes, *Generating Missions and Spaces for Adaptable Play Experiences* (2011). [institutional record and published paper](https://research.hva.nl/p/en/research-outputs/generating-missions-and-spaces-for-adaptable-play-experiences).

## Prevent valid missions from committing the same exclusive resource

A mission board generates three delivery offers. Each is individually valid against the current world state. Depot inventory contains two distinct parcels, P and Q. Each parcel can satisfy only one active delivery and is consumed when delivered.

| Offer | Parcel | Recipient |
|---|---|---|
| A | P | Clinic |
| B | P | Workshop |
| C | Q | Observatory |

The board can display all three offers if the contract allows competing offers before acceptance. The player may accept any one. The system must then revalidate the remaining offers against committed resources.

| First accepted offer | Other offers still eligible | Committed parcel |
|---|---|---|
| A | C | P |
| B | C | P |
| C | A, B | Q |

There are three possible individual commitments, but only two valid unordered pairs of commitments: A + C and B + C. A + B cannot both be active under the stated exclusivity rule.

Treat acceptance as a change to authoritative state rather than an interface selection. If two acceptance requests target P, the implementation must prevent both from succeeding, even if both requests originally saw P as available. If cancellation is supported before collection, define when the reservation is released. If cancellation occurs after delivery, it must not recreate a consumed parcel.

The generator may still present competing offers as an intentional choice. The important distinction is that offer validity does not establish simultaneous commitment validity. Record the identity being reserved and when the reservation becomes durable, including restoration from a save.

This paper model assumes exclusive parcels and no replenishment. It does not demonstrate actual transaction safety or multiplayer replication. See [[Game Design/Narrative and Quest Design/Quest States and Dependencies|quest lifecycle]] and [[Game Design/World Design and Environmental Systems/Environmental State and Persistence|persistent state]] to specify the corresponding implementation and regression fixtures.
