---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/asynchronous-social-play/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

Asynchronous social play allows people to affect one another without needing to be present at the same time. A message, ghost replay, shared project or delayed gift can connect players with different schedules.

| Interaction | State that survives |
|---|---|
| Route suggestion | Position, label and validity conditions |
| Ghost replay | Versioned input or movement record |
| Community project | Accepted contributions and current target |
| Gift | Sender, recipient, entitlement and claim state |
| Challenge | Defined rules, result and expiration |

Don't assume an action remains valid after a patch. A route marker might point through a door that has moved. A replay might depend on a changed simulation. Decide whether old records are migrated, annotated, hidden or retired.

```mermaid
flowchart TD
    A["Player contributes"] --> B["Validate and store"]
    B --> C["Recipient discovers it later"]
    C --> D{"Still valid and permitted?"}
    D -->|Yes| E["Use or acknowledge"]
    D -->|No| F["Explain or omit safely"]
```

A shared project shouldn't require someone to stay logged in until the final contribution happens. Separate contribution eligibility from award claim time. Respect current privacy and block rules when displaying old interactions.

Read [[Game Design/Technical Game Design/Game State Across Saves and Sessions\|Game State Across Saves and Sessions]], [[Game Design/Live Game Design and Operations/Live Configuration and Event Authoring\|Live Configuration and Event Authoring]] and [[Game Design/Social and Community Systems Design/Social Exchange and Shared Ownership\|Social Exchange and Shared Ownership]]. Test an expired record and a recipient who changed communication settings after the record was created.

See [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] for related chapters.
