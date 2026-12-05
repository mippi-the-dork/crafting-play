---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/social-safety-defaults-and-privacy/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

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

Read [[Game Design/Social and Community Systems Design/Social Affordances and Consent\|Social Affordances and Consent]], [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations\|Accessibility Design and Accommodations]] and [[Game Design/Social and Community Systems Design/Reporting Moderation and Appeals\|Reporting Moderation and Appeals]]. Microsoft's Xbox Accessibility Guidelines 119 and 120 provide platform guidance on accessible communication.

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
