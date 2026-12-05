---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/reporting-moderation-and-appeals/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

Reporting gives someone a way to ask the responsible team to review behavior. It isn't a substitute for immediate protection, and a report is an allegation, not proof.

## Design the player-facing flow

```mermaid
flowchart TD
    A["Report or safety concern"] --> B["Offer immediate protection"]
    B --> C["Submit with relevant context"]
    C --> D["Authorized review"]
    D --> E["Apply policy outcome"]
    E --> F["Communicate permitted result"]
    F --> G["Appeal route where applicable"]
```

The review can result in no action, an intervention or escalation. The reporting player should not be required to wait for a ruling before muting or blocking. Avoid showing private details about another person's account or the underlying investigation.

| Requirement | Why it matters |
|---|---|
| Easy access | Reporting during or after an activity |
| Clear categories | Capture the kind of concern |
| Minimal evidence | Avoid unnecessary personal data |
| Receipt | Confirm submission, not guilt |
| Review ownership | Trained authorized decision-makers |
| Appeal path | Correct mistakes and explain relevant process |

Don't automatically punish someone because several players report them. Coordinated false reports are possible, and raw counts lack context. Safety and moderation specialists define policy and review standards. Designers shape the interactions and recovery experience. Engineering and security own evidence protection and access controls.

Read [[Game Design/Multiplayer Design/Griefing Prevention and Player Safety\|Griefing Prevention and Player Safety]], [[Game Design/Social and Community Systems Design/Community Health Measurement\|Community Health Measurement]] and [[Game Design/Social and Community Systems Design/Social Playtesting and Abuse Case Testing\|Social Playtesting and Abuse Case Testing]]. Test reports after a match, accidental duplicate submissions and the case where the reporter blocked the reported player.

See [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] for related chapters.
