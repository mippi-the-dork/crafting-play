---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/party-formation-and-group-continuity/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

A party is a group of players who agree to play together. Design what happens before the activity starts, while it's running and after the result. The game should not surprise players about who can join or what the leader can do.

```mermaid
stateDiagram-v2
    [*] --> Forming
    Forming --> Ready: Requirements met
    Ready --> Active: Start
    Active --> Regroup: Activity ends
    Regroup --> Ready: Play again
    Regroup --> [*]: Disband
    Forming --> [*]: Disband
```

This is one possible party lifecycle. The group can persist across activities, unlike an individual match. Read [[Game Design/Multiplayer Design/Multiplayer Session Design\|Multiplayer Session Design]] for match lifecycle rules.

| Group rule | Specify |
|---|---|
| Invitation | Who may invite and who must consent? |
| Leadership | Who selects mode and makes settings changes? |
| Ready check | Can one member start without the others? |
| Departure | Can someone leave without losing unrelated rewards? |
| Reconnect | Does the empty place remain reserved, and for how long? |
| Rematch | Is continued participation voluntary? |

A failed matchmaking attempt shouldn't disband everyone if they intended to stay together. A removed or departed player shouldn't be automatically placed back into a party that blocked them.

Test host departure during formation, membership changes during a ready check, a rejected invite and a member declining a rematch. See [[Game Design/Social and Community Systems Design/Matchmaking Constraints and Search\|Matchmaking Constraints and Search]] and [[Game Design/Social and Community Systems Design/Conflict Resolution and Group Recovery\|Conflict Resolution and Group Recovery]].

See [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] for related chapters.

## Treat a ready check as agreement to a proposal

A leader selects a ten-minute exploration mission. All four members confirm. Before the search completes, the leader changes it to a forty-minute competitive activity. The previous ready confirmations no longer describe the activity.

Capture a revision of the proposed activity when a member confirms. Changes to material settings, such as mode, difficulty or expected commitment, invalidate the affected confirmations. Cosmetic settings that don't change the proposal may not need to do so.

```mermaid
flowchart TD
    A["Propose activity"] --> B["Collect ready confirmations"]
    B --> C{"Proposal changed?"}
    C -->|Yes| A
    C -->|No| D{"All required ready?"}
    D -->|No| B
    D -->|Yes| E["Start matching"]
```

If a teammate disconnects during the search, define whether the party returns to forming, waits for reconnect or can continue with consent. The party and the matchmaking request are different pieces of state. Don't make one disappear just because the other failed.

Check leader departure, changing the proposal while a confirmation is in flight and cancellation while a match is being offered. See [[Game Design/Social and Community Systems Design/Matchmaking Constraints and Search\|Matchmaking Constraints and Search]] and [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles\|Gameplay State Ownership and Lifecycles]].

## Specify ready-state changes

A fictional harbor crew consists of A, B, C and D. Each confirmation applies to the current proposal and membership. The proposal includes the mission, its duration and the difficulty. A starts as leader. The party exists independently of a matchmaking request.

| Action | Rule for this exercise |
| --- | --- |
| All four confirm proposal 1 | Search may start |
| D leaves during a search | Cancel request, keep party |
| C changes difficulty as authorized leader | Create new proposal, clear confirmations |
| B loses connection before match | Hold place briefly, invalidate search |
| A leaves and C becomes leader | Reconfirm if proposal or membership changes |
| Search finds no match | Remain together with explicit retry option |
| A player declines rematch | Retain earned rewards and do not requeue them |

In the first trace, everyone confirms proposal 1. D leaves while the matching service is searching. Cancel that request. The remaining three are still a party, but they haven't all agreed to a three-person mission. Create proposal 2 and request new confirmations.

A delayed match offer for proposal 1 arrives after cancellation. It must not start an activity. Match offers and ready confirmations need to carry the identities of the intended group and proposal. Engineering defines the authoritative checks and race handling.

### Preserve the group while changing the activity

A fictional party of four finishes a cooperative expedition. Two members want to repeat it, one wants to inspect their rewards and one wants to leave. The party has a persistent membership record, but the completed expedition and the next search are separate activities.

```mermaid
flowchart TD
    A[Expedition complete] --> B[Return to party]
    B --> C[Propose next activity]
    C --> D{Required agreement received?}
    D -->|Yes| E[Begin new search]
    D -->|No| F[Remain in party]
```

Leaving the completed expedition does not have to dissolve the party. Remaining in the party does not have to accept the next mission. Those are distinct commitments.

Specify whether the next proposal waits for every member, supports a smaller participating subset or requires a different group structure. If a participant is inspecting rewards, do not interpret their silence as agreement unless the session contract explicitly establishes that behavior.

Test an automatic return from the results screen, a member declining the next proposal and a delayed search result belonging to the previous activity. The next session must not accidentally inherit outdated confirmations.

The design should make it convenient for friends to continue playing without trapping someone in a sequence of automatic commitments. A party is a relationship container, not blanket authorization for every activity its organizer selects.

## Prepare a party transition fixture

```text
Initial members and leader:
Proposal and membership revision:
Confirmation state per member:
Current search request:
Incoming action or delayed result:
Expected party state:
Expected search state:
Expected player feedback:
```

Run the fixture again with leader departure, a failed search and a disconnect after a match actually starts. A party may reserve a slot while a match has different reconnect rules. Specify both rather than assuming they are interchangeable.

See [[Game Design/Multiplayer Design/Multiplayer Session Design\|Multiplayer Session Design]] for the match lifecycle and [[Game Design/Social and Community Systems Design/Conflict Resolution and Group Recovery#Choose a decision rule for a shared resource\|the shared resource decision]] for group agreement.

## Separate the reconnect reservation from the decision to wait

A four-person expedition needs three active players to continue. One disconnects. The other three can finish the current encounter, but the disconnected player's place is reserved for 90 seconds. That reservation protects their opportunity to return; it does not necessarily require everyone else to stop playing.

For this example, the group can continue through an encounter while the reservation is active, but cannot invite a replacement into the reserved place. At expiry, the place becomes available. A returning player after expiry must request admission under the current party rules.

| Seconds since disconnect | Reserved place | Replacement eligible |
|---:|---|---|
| 0 | Yes | No |
| 45 | Yes | No |
| 89 | Yes | No |
| 90 | No | Yes |

Decide what happens to rewards separately. A disconnected player might retain a reward already earned without qualifying for subsequent encounters. Don't use the party slot as the sole evidence of contribution.

Consider two deadlines: the reservation expiry and the next activity's admission cutoff. If the cutoff arrives at 60 seconds, a return at 75 seconds may restore party membership but not entry into that particular activity. The player needs feedback explaining both outcomes.

Test the boundary at expiry and simultaneous reconnect and replacement requests. Engineering must resolve these authoritatively so two players cannot occupy the same place. Design specifies which outcomes are acceptable, whether a player can appeal a mistaken removal, and what the rest of the party sees.

See [[Game Design/Social and Community Systems Design/Interdependence and Shared Agency|Interdependence and Shared Agency]] for the distinction between one player's decision and the group's ability to proceed. See [[Game Design/Social and Community Systems Design/Social Affordances and Consent|Social Affordances and Consent]] when deciding whether a returning player inherits previous permissions.
