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
