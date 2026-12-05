---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/party-formation-and-group-continuity/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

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
