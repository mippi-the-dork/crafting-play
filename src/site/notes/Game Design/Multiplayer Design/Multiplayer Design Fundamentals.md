---
{"dg-publish":true,"permalink":"/game-design/multiplayer-design/multiplayer-design-fundamentals/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working introduction to multiplayer design as a set of interactions between participants.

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

### Identify which actions actually depend on another player

Imagine two technicians collecting supplies in the same workshop. Each can collect one crate and return it to a station. If the crates, routes and rewards are entirely independent, both can complete their activity without considering the other.

Now introduce a shared lift that can carry only one crate at a time. Their routes remain independent until they reach the lift. They must then decide who uses it first, whether to wait or whether to use an alternate route.

| Version | Relationship between participants |
|---|---|
| Independent routes and rewards | Parallel activity |
| Shared lift capacity | Competing access to a shared resource |
| One player operates lift for the other | Functional cooperation |
| Either player can operate an alternate route | Optional assistance |

Each version can be appropriate for a different experience. The shared lift does not automatically make the game cooperative. It can create competition, negotiation, inconvenience or mutual assistance depending on the remaining rules.

Prototype the access decision with paper tokens and a simple timing model. Record whether each participant has an alternative when the lift is occupied. Then decide whether the interaction should encourage coordination, impose a dependency or simply preserve convenient shared use.

Adding more players increases the number of possible interactions, but it does not guarantee meaningful interaction. The design responsibility is to define the relationships that serve the activity and ensure the participants can understand them.

## Design the interaction, not just the shared space

If two players shoot separate targets and never need to consider one another, it may be a perfectly valid parallel experience. Don't call it interdependent cooperation just because both are present.

A small rule can change the relationship. One player might create an opening that the other can use. In a competitive game, the same action could create an opportunity for an opponent to respond.

Tom Cadwell's GDC session on teamplay and counterplay discusses the importance of designing gameplay for teammates and opponents as well as the acting player. Use that as a question when reviewing a multiplayer mechanic: what does this action ask of everyone else?

## Try it

Take a solo prototype. Add a second participant and identify three rules whose meaning changes. Keep one rule shared, one individual and one that requires an agreement or resolution policy. Play the result before adding another feature.

## Choose the scale of interaction deliberately

A four-player mission doesn't automatically have four times the decision space of a solo mission. A puzzle with one usable console still gives one person control of the console. If every other player waits for that person, increasing the group size may make the puzzle worse.

Consider a room with three pressure valves. In a solo version, the player visits each valve in sequence. In a cooperative version, you could place each valve in a different room and ask players to coordinate pressure while watching their local gauges. In a competitive version, you could let opposing teams contest the valves and decide which ones to defend. Each version uses similar objects but changes the relationships, information and timing.

| Design dimension | Example decisions |
|---|---|
| Space | Shared camera, independent viewpoints or remote information |
| Time | Simultaneous actions, alternating turns or asynchronous requests |
| Goals | Common objective, conflicting objectives or both |
| Influence | Can players move, damage, help or obstruct each other? |
| Persistence | Does an outcome belong to a person, party, session or world? |

## Separate intent from the resolution rule

Two players press the same switch. One intends to open a door while the other intends to close it. If the switch simply toggles on every request, two accepted requests return the door to its initial state. Neither player may understand what happened.

An alternative is to let each person explicitly request Open or Close, then resolve conflicting requests according to a defined rule. Another option is a single-use interaction that locks once the door begins moving. Test both against the intended activity.

For a first prototype, record the player's action, intended effect, accepted effect and information shown to everyone affected. This helps distinguish an unclear rule from a technical fault. Use [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|Feature Contracts and Gameplay Interfaces]] and [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering\|Events Messages and Gameplay Ordering]] before expanding a shared object's behavior.

## Further reading

- Tom Cadwell, [*Counterplay and Teamplay in Multiplayer Game Design*](https://gdcvault.com/play/1018158/Counterplay-and-Teamplay-in-Multiplayer), GDC (2013).
- Katie Salen and Eric Zimmerman, [*Rules of Play: Game Design Fundamentals*](https://mitpress.mit.edu/9780262240451/rules-of-play/) (2003).

The coordination between network engineering, design and QA is part of [[Game Design/Game Design Production and Collaboration/Cross-Disciplinary Collaboration\|cross-disciplinary collaboration]].

[[Game Design/AI and NPC Behavior Design/Companion and Ally Behavior\|Ally behavior]] and [[Game Design/AI and NPC Behavior Design/Group AI and Coordination\|group coordination]] cover related AI roles when a game includes automated teammates.

## Distinguish a supported group size from a viable group size

A station encounter has three tasks that must remain staffed simultaneously. Each participant can staff at most one task, and an unattended task immediately stops contributing. The encounter does not support automated workers or persistent switches.

| Participants present | Maximum staffed tasks | Encounter completion possible? |
|---:|---:|---|
| 1 | 1 | No |
| 2 | 2 | No |
| 3 | 3 | Yes |
| 4 | 3 | Yes |

A lobby that accepts one to four players is not enough to establish that the encounter supports those group sizes. Under these rules, one or two participants cannot succeed regardless of skill. A fourth participant may help with recovery or preparation if those activities exist, but otherwise has no necessary staffing responsibility.

A designer could change the required number of tasks with group size, introduce a persistent mechanism, or require three participants before starting. Each changes the experience. Reducing the requirement may remove the intended interdependence, while a persistent mechanism may create opportunities to alternate responsibilities instead of maintaining constant staffing.

Consider the group dropping from three participants to two during the encounter. A rule that only scales at the beginning will not resolve that interruption. Decide whether the group can recover, restart, receive a substitute or accept failure.

Keep lobby capacity, minimum viable participation and intended contribution opportunities separate in the specification. Work with [[Game Design/Multiplayer Design/Multiplayer Session Design|session design]] on changes in participation and [[Game Design/Multiplayer Design/Team Composition and Player Roles|team roles]] on the activities available to additional participants.
