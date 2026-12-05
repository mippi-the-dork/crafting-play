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

## Give the report a useful context

A player reports unwanted chat after a match. They may remember the behavior but not the exact account name. The match result already knows the participants, so let them select a recent participant without asking them to type an identifier.

Offer relevant categories and a description field where appropriate. Explain what context is submitted, keep private information restricted and provide a receipt. The report should not publicly announce who sent it.

| Outcome of an action | What the player should understand |
|---|---|
| Report accepted | The concern has been submitted |
| Network error | Submission wasn't confirmed, retry may be safe |
| Contact blocked | Applicable contact restrictions take effect |
| Review complete | Only permitted outcome information is shared |
| Appeal submitted | The appropriate review process has begun |

Avoid designing public punishment feedback that lets a group infer which person reported them. A report ID can help support locate a case without exposing the contents to other players.

Electronic Arts' *Positive Play Charter* and its account restriction appeal documentation are examples of distinguishing conduct expectations, protection and enforcement processes. They aren't a substitute for policies tailored to your game. See [[Game Design/Social and Community Systems Design/Social Safety Defaults and Privacy\|Social Safety Defaults and Privacy]] and [[Game Design/Social and Community Systems Design/Community Health Measurement\|Community Health Measurement]].
