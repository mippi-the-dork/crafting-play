---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/social-affordances-and-consent/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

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
%%{init: {"flowchart":{"nodeSpacing":12,"rankSpacing":24,"padding":7}}}%%
flowchart TD
    A["Interaction offered"] --> B{"Recipient accepts?"}
    B -->|Yes| C["Perform agreed<br/>interaction"]
    B -->|No| D["No interaction"]
    C --> E["End or revoke<br/>permissions"]
```

Don't make declining a request a public humiliation. Limit repeated requests and respect blocks. If a player joins a private activity, make it clear whether other people can join later.

Test what the requester and recipient see when the request expires, is canceled or is declined. Check the boundary between an in-game contact and platform permissions. See [[Game Design/Social and Community Systems Design/Social Safety Defaults and Privacy\|Social Safety Defaults and Privacy]], [[Game Design/Game UX UI and Accessibility Design/Player Interaction Design\|Player Interaction Design]] and [[Game Design/Social and Community Systems Design/Party Formation and Group Continuity\|Party Formation and Group Continuity]].

Further study: Jenova Chen's GDC session [*Free-to-Play Summit: Designing to Reduce Toxicity in Online Games*](https://gdcvault.com/play/1034512/Free-to-Play-Summit-Designing) describes consent-based communication as one design approach.

See [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] for related chapters.

## Permission has a lifetime

A shared traversal action lets one player boost another onto a ledge. The recipient accepts a boost from A. That doesn't authorize A to move them again later, and it doesn't authorize B to boost them.

Define how long permission is valid and what makes it end. An offer might expire after ten seconds. Moving away before acceptance can cancel it, and an accepted action might still be cancelled before the animation begins. Once a committed animation is underway, define a safe interruption policy instead of promising instantaneous cancellation if that isn't supported.

| Situation | Expected result |
|---|---|
| Offer expires | No action starts |
| Recipient declines | Both remain in control |
| Offer accepted but recipient leaves | Cancel before committing |
| Block activated before action | Reject or cancel the pending action |
| Action completes | Permission ends |

Do not make a generic interact button accept a surprising shared action by default. If a player is trying to pick up an item, it's a problem when the same input accepts an invitation they didn't notice.

Use [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|Feature Contracts and Gameplay Interfaces]] to specify the interaction and [[Game Design/Social and Community Systems Design/Social Safety Defaults and Privacy\|Social Safety Defaults and Privacy]] to check what happens when permission changes between clients.

### Define exactly what acceptance authorizes

A fictional cooperative traversal interaction offers a boost onto a particular platform. The recipient accepts an offer from A for that destination. Before the action begins, A changes the proposed destination to another platform.

The original acceptance applied to the original destination. It is not authorization for the changed action. Require a new offer or another explicit agreement if the changed destination alters the meaning of the interaction.

| Event | Authorization |
|---|---|
| Inspect original offer | None |
| Accept original offer | Original action only |
| Change destination before commitment | Original permission no longer applies to changed action |
| Decline revised offer | No revised action permitted |
| Block or withdraw before commitment | Cancel according to declared policy |

After an action has committed, recovery may be different from withdrawal before commitment. If the recipient is already standing on the original platform, revocation cannot necessarily undo their movement. Design a safe way to regain independent control and leave the activity.

Test the recipient's view at each boundary. They should know who offered the interaction, what it will do and how to decline without losing access to unrelated play. A sender's expectation that help would be welcome is not the same as the recipient's acceptance.

Engineering owns enforcement of the permission and transaction boundaries. Design establishes the scope of agreement, the visible commitment and the recovery experience. Keep those meanings consistent across every supported way to request the interaction.

## Trace competing offers

Continue the shared traversal boost example. A and C both offer to boost B. An offer is identified by the sender, recipient and unique offer ID. It expires ten seconds after creation. Accepting an offer reserves that action for B and cancels any competing boost offers. The reserved action can be revoked before commitment.

```mermaid
stateDiagram-v2
    [*] --> Offered
    Offered --> Reserved: Accept
    Offered --> Ended: Decline or expire
    Reserved --> Ended: Revoke
    Reserved --> Committed: Valid start
    Committed --> Ended: Finish or safe stop
    Ended --> [*]
```

Once committed, a boost resolves to a safe standing position if interrupted. The specific animation and collision handling are implementation work. The designer specifies the expected outcome and what the participants can control.

| Incoming event | Expected result |
| --- | --- |
| Accept A while C is pending | Reserve A, close C |
| Late accept for C | Reject closed offer |
| Revoke A before commit | No movement starts |
| Block A before commit | Close reservation |
| Accept at the exact expiry | Reject expired offer |
| Repeated start request after commit | No second boost |

Resolve acceptance and commitment at the authoritative boundary under the contact policy. Check range and eligibility when committing, not just when offering. Delayed UI feedback cannot authorize a stale action.

> [!WARNING] Acceptance is not permanent
> A player agrees to a particular action with a particular participant. A completed boost does not give the other player control over another movement.

Test a sequence where B accepts A, revokes the offer, and then receives A's delayed start request. The expected result is no movement. Test the same sequence after commitment under the defined safe interruption policy. Use [[Game Design/Social and Community Systems Design/Social Safety Defaults and Privacy#Use a contact policy matrix\|the contact policy matrix]] and [[Game Design/Social and Community Systems Design/Social Playtesting and Abuse Case Testing#Write a test for each affected person\|the social test matrix]] to check other entry points.

## Treat permission to help as specific to the action

A player invites a teammate to help arrange equipment. Accepting advice does not necessarily authorize transferring items or changing the player's loadout.

Define separate permissions for viewing, suggesting and committing changes. When the player revokes a permission, distinguish actions already committed from pending actions that must no longer proceed.

Test an invited helper, an uninvited player and a helper whose permission was revoked while a request was pending. Ensure alternate entry points, such as a shortcut menu, enforce the same rule.

The interface should explain who can do what without making the affected player reconstruct a history of invitations. See [[Game Design/Social and Community Systems Design/Social Safety Defaults and Privacy|safety defaults]].

## Separate a permission from the information revealed by its use

A private exhibition lets an invited visitor enter a room, view the displayed objects and optionally leave a public comment. The host may allow entry without allowing comments. The visitor may enter without agreeing to publish their presence to anyone outside the exhibition.

| Permission or action | Result under the example policy |
|---|---|
| Accept entry invitation | Access to the exhibition |
| View displayed objects | No public attendance record |
| Confirm public comment | Comment visible to its stated audience |
| Host revokes entry | Visitor returns to the public lobby |
| Visitor leaves | Entry permission ends |

Assume comments already published remain subject to their own removal and moderation rules. Revoking room access does not silently erase every previous contribution. Conversely, previously contributing a comment does not authorize a visitor to return.

Define the audience for each action before designing the interface. A visitor may be comfortable sharing a comment with the host but not with an entire community. If the feature supports both audiences, make the distinction visible at the point of commitment.

Test invitation acceptance, a changed audience before confirmation, revocation during viewing and return through an old entry link. A room that appears private but exposes attendance through an unrelated presence indicator has a different privacy contract from the one the participants might reasonably expect.

Use [[Game Design/Social and Community Systems Design/Social Safety Defaults and Privacy|privacy defaults]] and [[Game Design/Social and Community Systems Design/Social Exchange and Shared Ownership|contribution ownership]] to define the scope and lifetime of each permission. The actual platform protections and data handling need specialist review.
