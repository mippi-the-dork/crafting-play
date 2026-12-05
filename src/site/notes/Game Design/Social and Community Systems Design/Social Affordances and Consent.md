---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/social-affordances-and-consent/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

A social affordance is an opportunity to interact that people can discover and understand. An emote, invitation, assist prompt or shared object is an affordance. It should be clear what accepting it allows the other player to do.

| Interaction | Meaningful permission |
|---|---|
| Friend request | Accept, decline or ignore future contact |
| Party invite | Join a specific activity, not automatically every channel |
| Trade | Review the exact offer and confirm it |
| Shared animation | Each participant chooses to take part |
| Spectate | Understand who can watch and what is visible |

Permission to join a party isn't permission to expose someone's location or personal details. Treat permission as specific to the action and allow players to revoke it where appropriate.

```mermaid
flowchart TD
    A["Interaction offered"] --> B{"Recipient accepts?"}
    B -->|Yes| C["Perform agreed interaction"]
    B -->|No| D["No interaction"]
    C --> E["End or revoke permissions"]
```

Don't make declining a request a public humiliation. Limit repeated requests and respect blocks. If a player joins a private activity, make it clear whether other people can join later.

Test what the requester and recipient see when the request expires, is canceled or is declined. Check the boundary between an in-game contact and platform permissions. See [[Game Design/Social and Community Systems Design/Social Safety Defaults and Privacy\|Social Safety Defaults and Privacy]], [[Game Design/Game UX UI and Accessibility Design/Player Interaction Design\|Player Interaction Design]] and [[Game Design/Social and Community Systems Design/Party Formation and Group Continuity\|Party Formation and Group Continuity]].

Further study: Jenova Chen's GDC session *Free-to-Play Summit: Designing to Reduce Toxicity in Online Games* describes consent-based communication as one design approach.

See [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] for related chapters.
