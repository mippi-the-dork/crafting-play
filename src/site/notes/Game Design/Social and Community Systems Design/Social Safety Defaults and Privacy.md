---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/social-safety-defaults-and-privacy/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

Social safety starts with who can reach whom, what information is visible and how a player can end contact. These decisions belong in the interaction specification, not just the moderation backlog.

| Surface | Design question |
|---|---|
| Presence | Who can see that a player is online or where they are? |
| Invitations | Who can send them, how often and under what permissions? |
| Voice and text | Can players configure channels and mute specific people? |
| Profile | What is public, shared among friends or private? |
| Discovery | Are unsolicited recommendations appropriate for this audience? |
| Blocking | Does it prevent unwanted contact across relevant surfaces? |

Distinguish mute from block. Muting typically stops selected communication. Blocking should follow a defined contact policy and be consistent across invitations, messaging and other supported paths. It may not always guarantee a person is never in the same match. Make the actual behavior clear.

Treat age-appropriate design, privacy, parental controls and legal or platform requirements as matters for qualified specialists. Use protective defaults, collect only data needed for stated purposes, and avoid exposing exact real-world location or sensitive identity details.

Test with fresh accounts, blocked accounts, group leaders, cross-platform parties and reconnects. Ensure protective actions are discoverable without exposing private reports.

Read [[Game Design/Social and Community Systems Design/Social Affordances and Consent\|Social Affordances and Consent]], [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations\|Accessibility Design and Accommodations]] and [[Game Design/Social and Community Systems Design/Reporting Moderation and Appeals\|Reporting Moderation and Appeals]]. Microsoft's Xbox Accessibility Guidelines [119](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/119) and [120](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/120) provide platform guidance on accessible communication.

See [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] for related chapters.

## Check the same rule from every entry point

A player blocks another player from a profile screen. The social menu correctly prevents direct invitations, but a recent match list still has an invite button and a group browser exposes the blocked player's presence.

The feature isn't finished just because the first screen works. Define a contact policy that every applicable surface uses. The design should make clear what blocking does and doesn't change, including shared matches if those remain possible.

| Surface | Example expected behavior after a block |
|---|---|
| Direct messaging | Blocked sender cannot start contact |
| Recent players | Invitation attempt rejected |
| Group invitation | Enforce the stated contact rule |
| Historical messages | Hide or retain under the defined privacy policy |
| Shared match | Respect communication restrictions |

These are example decisions, not a universal blocking standard. Get the actual policy approved and keep it consistent. Don't expose the reason for a rejected invitation if doing so would reveal unnecessary private information.

Engineering should enforce the rule at the authoritative boundary, so a stale screen can't bypass it. Designers need to define the feedback and recovery behavior. Test after account relogin, a party leadership change and a delayed invitation request. See [[Game Design/Social and Community Systems Design/Social Affordances and Consent\|Social Affordances and Consent]].

## Use a contact policy matrix

Suppose a fictional game defines mute as a local communication restriction and block as a durable contact restriction covering both parties' new direct messages and invitations. Existing party members can leave independently. Shared public matches may still occur, but direct communication between blocked accounts is restricted. These are example rules, not a recommendation to use the same policy for every game.

| Surface | Mute | Block |
| --- | --- | --- |
| Direct text | Hide selected messages | Reject new direct contact |
| Voice channel | Suppress selected voice | Suppress communication between accounts |
| Recent-player invitations | Unchanged | Reject invite |
| Presence | Unchanged | Hide restricted presence |
| Existing shared match | Continue | Continue with communication restrictions |
| New boost offer | Unchanged | Reject |

The game must also account for the platform's own controls and restrictions. Qualified privacy, accessibility, safeguarding and platform specialists need to review the actual policy before release. Do not assume a feature that works on one platform has the same behavior elsewhere.

### Evaluate information visibility independently of interaction permission

Imagine a cooperative game where a player can join a public activity without sharing their private party status. Other players may see their character in the public area, but cannot inspect their private group membership or issue direct invitations unless the current contact policy permits it.

| Requested information or action | Example policy |
|---|---|
| Observe character in shared public area | Permitted |
| Inspect private party membership | Not permitted |
| Send direct invitation | Requires applicable contact permission |
| Join an independently available public activity | Evaluated by activity rules |

These are separate permissions. Hiding a player from a private contact list does not necessarily require removing their character from an otherwise permitted public match. Conversely, seeing a character does not establish permission to inspect private information.

Test profile views, search results, recent-player lists and party invitations against the same approved policy. Avoid disclosing restricted information indirectly through a detailed rejection message. A generic unavailable result may be more appropriate when explaining the exact reason would reveal another person's private settings.

Give the player an understandable explanation of what the privacy setting controls before they change it. Verify the resulting behavior after reconnecting and across supported entry points.

The appropriate default depends on the game, intended audience and applicable requirements. Product, privacy, legal and trust-and-safety specialists must review the real policy. The example is a design fixture for separating visibility, contact and participation rather than a claim about legal compliance.

## Check contact policy changes at commitment

A sends B a boost offer. B blocks A before accepting. A's outdated screen still shows the offer as pending. The server or other authoritative owner must reject a delayed acceptance or start request. B should not be moved.

If both are already in a committed animation, apply the declared safe interruption rule. If a player signs out and returns, still apply the durable block. Clearing a local screen does not remove the underlying policy.

- [ ] Fresh and returning accounts receive the intended defaults.
- [ ] A stale entry point cannot perform restricted contact.
- [ ] Pending requests respect the latest permitted state.
- [ ] Rejection feedback doesn't reveal private settings.
- [ ] Shared matches preserve the declared communication restrictions.
- [ ] Protection remains available without group approval or reporting.

The designer's job is to make the policy understandable, reachable and compatible with play. Engineering enforces it, specialists approve the policy and QA tests the complete set of supported surfaces. See [[Game Design/Social and Community Systems Design/Social Affordances and Consent#Trace competing offers\|the permission trace]] and [[Game Design/Social and Community Systems Design/Reporting Moderation and Appeals#Trace a report without exposing a player\|the report flow]].

## Trace a stale request

```mermaid
flowchart TD
    A["A sends offer"] --> B["B blocks A"]
    B --> C["Old offer still visible"]
    C --> D["Delayed accept"]
    D --> E["Recheck current policy"]
    E --> F["Reject, no movement"]
```

This trace applies only to the pending offer example above, not an animation that has already committed. Leave private settings out of the rejection message. The blocked player needs to know what can happen next, not which private action another player took.

## Check whether a restricted fact can be inferred from an allowed response

Imagine a player who has hidden their private party membership. The profile correctly omits the party name, but the invitation interface returns a different message depending on whether the recipient is alone or already in a private party. A sender can infer the hidden state without ever opening the profile.

For this fictional policy, unsolicited invitations are unavailable in both of the following states. The sender has no permission to distinguish the underlying reason.

| Hidden state | Invitation permitted | Sender-facing response |
|---|---|---|
| Recipient alone, invitations disabled | No | Invitation unavailable |
| Recipient in private party, invitations disabled | No | Invitation unavailable |

The recipient's own settings screen can explain their choice in more detail because they are authorized to inspect it. The sender does not need that explanation to understand that the invitation cannot proceed.

Check the whole observable result, including the availability of a button, returned counts, notification behavior and differences between supported entry points. A generic error message alone is insufficient if another part of the interface exposes the same restricted fact. Conversely, don't hide useful information from someone who is authorized to see it merely to make every screen identical.

Write a paired-state test: hold the observer's permissions constant, change only a fact they are not permitted to know, and compare the intended observations. Include a permitted public activity as a control so that the test doesn't pass simply by disabling all social features.

Design specifies what each audience may learn and what actions remain useful. Engineering and security assess indirect disclosure, including service responses and timing; privacy and safeguarding specialists approve the actual policy. The example is a starting point for that review, not a proof that the system preserves privacy.

See [[Game Design/Social and Community Systems Design/Asynchronous Social Play|Asynchronous Social Play]] for delayed disclosures and [[Game Design/Social and Community Systems Design/Social Affordances and Consent|Social Affordances and Consent]] for audience-specific permissions.
