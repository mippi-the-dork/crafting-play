---
{"dg-publish":true,"permalink":"/game-design/multiplayer-design/griefing-prevention-and-player-safety/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on reducing harmful interaction and protecting participation. Specific moderation and safeguarding policies require specialist review.

A player joins a cooperative mission and blocks the only exit. The rest of the team can either wait indefinitely or abandon the mission. The game's shared collision rules give one person control over everyone else's session.

Griefing generally describes deliberately disrupting another person's play. But a blocked exit alone doesn't prove intent. Someone could be away from their controls, confused or experiencing a connection failure. Improve the rule that permits the disruption before trying to classify the person.

## Identify who can affect whom

| Interaction | Failure case | Design options to test |
|---|---|---|
| Friendly collision | Blocking required routes | Alternate routes, limited collision, recovery |
| Shared inventory | Taking all necessary supplies | Personal access limits, recovery supplies |
| Team damage | Repeated attacks on teammates | Friendly-fire rules, protection windows |
| Group voting | Removing someone unfairly | Eligibility, clear reasons, protected rejoin rules |
| Messages | Repeated unwanted contact | Mute, block, rate limits, reporting |

These changes have costs. Removing friendly collision might also remove intentional formation play. Disabling friendly fire changes the risk of attacking into a crowded space. Test the change against the experience you want rather than applying one rule to every mode.

The design can prevent opportunities for harm and give players a recovery path. Review and enforcement are separate from immediate protection.

```mermaid
flowchart TD
    A["Player interaction"] --> B{"Rules permit it?"}
    B -->|No| X["Prevent action"]
    B -->|Yes| C["Resolve interaction"]
    C --> D["Offer protective controls"]
    D --> E["Route reports for review"]
```

## Don't make the affected player do all the work

A mute button helps with unwanted communication. It doesn't fix a player destroying a teammate's mission progress. Give the person a practical way to continue playing or leave safely. Explain what the available tools do, including whether a block affects future communication, invitations or matchmaking.

Reporting is a separate function from muting or blocking. A report supplies information for review. It shouldn't be treated as an automatic verdict. Avoid exposing reporters or personal information to the person being reported. Work with the player safety and online operations teams on handling, escalation, age-appropriate protections and appeals.

Test protections without asking participants to endure real harmful behavior. Use scripted, consented scenarios and accounts with dummy data. Test accidental misuse as well as deliberate abuse. If one protection makes newcomers more vulnerable, revisit the design.

See [[Game Design/Multiplayer Design/Social Systems and Player Behavior\|Social Systems and Player Behavior]], [[Game Design/Multiplayer Design/Competitive Integrity\|Competitive Integrity]] and [[Game Design/Multiplayer Design/Multiplayer Session Design\|Multiplayer Session Design]].

Design protective defaults before implementing reporting. See [[Game Design/Social and Community Systems Design/Social Safety Defaults and Privacy\|Social Safety Defaults and Privacy]] and [[Game Design/Social and Community Systems Design/Reporting Moderation and Appeals\|Reporting Moderation and Appeals]] for the interaction boundaries and review flow.

## Further reading

- Fair Play Alliance and the ADL Center for Technology and Society, *Disruption and Harms in Online Gaming Framework* (2020).
