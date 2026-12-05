---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/conflict-resolution-and-group-recovery/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

Not every disagreement is abuse. Two players might prefer different routes, disagree about loot or want different activity lengths. Some tension can make a social activity interesting. Unwanted contact and harmful conduct require different responses from ordinary strategy disagreements.

| Problem | Possible response |
|---|---|
| Different route goals | Visible options and agreement rule |
| Misunderstood task | Shared objective and status |
| Member unavailable | Substitute, safe pause or exit |
| Harassment | Immediate mute/block and report access |
| Repeated disruption | Restrict affected interaction and route to review |

A group vote can answer a legitimate design question. It can also let a majority repeatedly punish an individual for reasons unrelated to the game. Specify who initiates a vote, which actions are possible, visibility, cooldowns, exemptions and recovery rules.

```mermaid
flowchart TD
    A["Group problem"] --> B{"Safety concern?"}
    B -->|Yes| C["Protect affected players"]
    B -->|No| D["Offer coordination options"]
    D --> E["Resume or leave safely"]
    C --> F["Route for appropriate review"]
```

Never require a player to negotiate with someone who is harassing them. Give immediate protective tools independently of whether a formal review has finished.

Use [[Game Design/Multiplayer Design/Griefing Prevention and Player Safety\|Griefing Prevention and Player Safety]], [[Game Design/Social and Community Systems Design/Reporting Moderation and Appeals\|Reporting Moderation and Appeals]], [[Game Design/Social and Community Systems Design/Party Formation and Group Continuity\|Party Formation and Group Continuity]] and [[Game Design/Multiplayer Design/Competitive Integrity\|Competitive Integrity]]. Run a test where the party leader is the source of the problem. Can other players still find the tools they need?

See [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] for related chapters.

## Resolve decisions without giving people unlimited power

Four players disagree about whether to continue into an optional encounter. The activity can be skipped without losing the current reward. A majority vote may be fine for choosing a shared route if everyone agreed to that rule when joining.

A vote to remove a player carries different consequences. The target might lose unfinished participation, access to a party or a deserved reward. Treat removal as a separate policy, with explicit reasons, limits and recovery. Don't automatically remove someone because they disagreed with the route choice.

| Conflict | Useful first response |
|---|---|
| Route preference | Show choices and time commitment |
| Strategy mistake | Clarify the shared state and retry |
| Incompatible time budget | Offer a checkpoint or safe exit |
| Disruptive communication | Protect the recipient and route serious concerns to review |

Provide alternatives before the conflict escalates. If a party can end at a checkpoint and retain completed rewards, players may not feel trapped in a disagreement over continuing.

Test a split vote, no response before the deadline and someone disconnecting during a vote. Also check that protected players can use mute or block without having to convince the rest of the group. See [[Game Design/Social and Community Systems Design/Party Formation and Group Continuity\|Party Formation and Group Continuity]] and [[Game Design/Social and Community Systems Design/Reporting Moderation and Appeals\|Reporting Moderation and Appeals]].
