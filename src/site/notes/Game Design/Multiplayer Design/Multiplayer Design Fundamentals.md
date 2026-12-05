---
{"dg-publish":true,"permalink":"/game-design/multiplayer-design/multiplayer-design-fundamentals/","dg-note-properties":{}}
---

> **Status: Under Review.** Working introduction to multiplayer design as a set of interactions between participants.

In a single-player platformer, pausing freezes the game. Add three online players. Who gets to pause? Can one player stop the other three from moving? What happens to someone who needs to step away? [[Game Design/Game UX UI and Accessibility Design/Menu Design and Navigation\|Menu design]] also needs to reflect whether the game can actually pause while a menu is open.

Even a familiar feature becomes a different design problem when more than one person participates.

## Describe the relationship

| Relationship | What players are doing |
|---|---|
| Cooperative | Working toward a shared outcome. |
| Competitive | Pursuing outcomes that conflict with other participants' goals. |
| Mixed | Sharing some interests while competing over others. |
| Parallel | Playing alongside others with limited direct influence on their actions. |

These categories describe the relationship in a particular activity, not necessarily the whole game. Two teammates cooperate in a competitive match. Two friends in a shared world might pursue entirely independent activities.

Synchronous play involves participants acting during the same time period. Asynchronous play allows actions at different times, such as taking a turn later. Local play shares a machine or physical space. Networked play exchanges state between machines. Those are separate design dimensions. A turn-based game can still be synchronous, and a cooperative game can be local.

## Specify participation before adding content

Consider a four-player expedition. Does the mission require exactly four players or support one to four? Do enemies scale when someone joins? Can a player leave the group and continue alone? Does a late joiner receive rewards for objectives completed before they arrived?

These questions affect encounter composition, resource budgets, progression and the session lifecycle. The decisions need to be explicit before the team builds content around them.

A simple first specification might establish:

- Number and types of participants.
- Shared and individual goals.
- Actions that affect other players.
- Information each participant can access.
- Who decides the result of a disputed action.
- Entry, exit and recovery conditions.

See [[Game Design/Multiplayer Design/Multiplayer Session Design\|session design]] and [[Game Design/Multiplayer Design/Network-Aware Game Design\|network-aware design]] for the last two.

## Design the interaction, not just the shared space

If two players shoot separate targets and never need to consider one another, it may be a perfectly valid parallel experience. Don't call it interdependent cooperation just because both are present.

A small rule can change the relationship. One player might create an opening that the other can use. In a competitive game, the same action could create an opportunity for an opponent to respond.

Tom Cadwell's GDC session on teamplay and counterplay discusses the importance of designing gameplay for teammates and opponents as well as the acting player. Use that as a question when reviewing a multiplayer mechanic: what does this action ask of everyone else?

## Try it

Take a solo prototype. Add a second participant and identify three rules whose meaning changes. Keep one rule shared, one individual and one that requires an agreement or resolution policy. Play the result before adding another feature.

## Further reading

- Tom Cadwell, *Counterplay and Teamplay in Multiplayer Game Design*, GDC (2013).
- Katie Salen and Eric Zimmerman, *Rules of Play: Game Design Fundamentals* (2003).

The coordination between network engineering, design and QA is part of [[Game Design/Game Design Production and Collaboration/Cross-Disciplinary Collaboration\|cross-disciplinary collaboration]].

[[Game Design/AI and NPC Behavior Design/Companion and Ally Behavior\|Ally behavior]] and [[Game Design/AI and NPC Behavior Design/Group AI and Coordination\|group coordination]] cover related AI roles when a game includes automated teammates.
