---
{"dg-publish":true,"permalink":"/game-design/multiplayer-design/multiplayer-cooperative-and-competitive-design/","dg-note-properties":{}}
---

> **Status: In Development.** This study path introduces the design of multiplayer experiences. More specialized work on large online worlds, competitive formats, persistent communities and advanced network behavior is planned.

Add a second player to a puzzle and you don't necessarily have a cooperative puzzle. You might have one person solving it while the other waits. Give two teams the same weapons and you don't necessarily have a fair competition. The map, information, spawn rules and objectives may favor one team.

Multiplayer design starts with what people can do to and with one another. Their decisions become part of the game state. Someone else can help, compete, surprise, misunderstand or leave.

## Find the problem you're working on

| Chapter | What you'll practice |
|---|---|
| [[Game Design/Multiplayer Design/Multiplayer Design Fundamentals\|Multiplayer Design Fundamentals]] | Define participation, interaction, outcomes and scope. |
| [[Game Design/Multiplayer Design/Cooperative Game Mechanics\|Cooperative Game Mechanics]] | Create reasons to cooperate and ways to contribute. |
| [[Game Design/Multiplayer Design/Competitive Game Mechanics\|Competitive Game Mechanics]] | Design opposing objectives, decisions and fair opportunities. |
| [[Game Design/Multiplayer Design/Asymmetric Gameplay\|Asymmetric Gameplay]] | Give players different actions, information or goals. |
| [[Game Design/Multiplayer Design/Team Composition and Player Roles\|Team Composition and Player Roles]] | Develop useful responsibilities and interactions within a team. |
| [[Game Design/Multiplayer Design/Shared Objectives and Resources\|Shared Objectives and Resources]] | Handle shared costs, ownership and concurrent requests. |
| [[Game Design/Multiplayer Design/Player Communication\|Player Communication]] | Support coordination and understandable information flow. |
| [[Game Design/Multiplayer Design/Matchmaking and Skill Differences\|Matchmaking and Skill Differences]] | Separate skill estimation, grouping and visible rank. |
| [[Game Design/Multiplayer Design/Competitive Integrity\|Competitive Integrity]] | Define fair rules, results and contested situations. |
| [[Game Design/Multiplayer Design/Social Systems and Player Behavior\|Social Systems and Player Behavior]] | Design invitations, groups, norms and social incentives. |
| [[Game Design/Multiplayer Design/Griefing Prevention and Player Safety\|Griefing Prevention and Player Safety]] | Reduce avoidable disruption and support affected players. |
| [[Game Design/Multiplayer Design/Multiplayer Progression\|Multiplayer Progression]] | Manage long-term growth and differences in player access. |
| [[Game Design/Multiplayer Design/Multiplayer Session Design\|Multiplayer Session Design]] | Define joining, readiness, disconnects, recovery and results. |
| [[Game Design/Multiplayer Design/Network-Aware Game Design\|Network-Aware Game Design]] | Specify shared state, timing and behavior under network constraints. |
| [[Game Design/Multiplayer Design/Multiplayer Playtesting\|Multiplayer Playtesting]] | Test interactions, player groups and network conditions. |
| [[Game Design/Multiplayer Design/Multiplayer Design Practice Exercise\|Multiplayer Design Practice Exercise]] | Build an original two-player coordination exercise. |

### Follow a shared interaction through its responsibilities

Consider a cooperative station with one shared battery charge and two controls. Each player can request a different use of that charge. The mechanic must establish which requests are legal, how a conflict is resolved, what each participant sees and how they recover afterward.

```mermaid
flowchart TD
    A[Define player relationship] --> B[Specify available actions]
    B --> C[Resolve shared result]
    C --> D[Communicate to each player]
    D --> E[Test both perspectives]
    E --> F[Revise interaction]
    F --> B
```

Use [[Game Design/Multiplayer Design/Multiplayer Design Fundamentals|multiplayer fundamentals]] to define how the participants influence one another. [[Game Design/Multiplayer Design/Shared Objectives and Resources|shared resources]] establishes ownership and transaction rules. [[Game Design/Multiplayer Design/Network-Aware Game Design|network-aware design]] identifies the authoritative result and the treatment of pending requests.

If the players are teammates, [[Game Design/Multiplayer Design/Cooperative Game Mechanics|cooperative mechanics]] and [[Game Design/Multiplayer Design/Team Composition and Player Roles|player roles]] can help establish why the interaction is useful to each participant. In a contest, [[Game Design/Multiplayer Design/Competitive Game Mechanics|competitive mechanics]] and [[Game Design/Multiplayer Design/Competitive Integrity|competitive integrity]] address the contest rules and valid result.

Evaluate the interaction using [[Game Design/Multiplayer Design/Multiplayer Playtesting|multiplayer playtesting]]. Include the losing request and the affected participant's recovery, not just the successful action.

The shared result is only one part of the design. The players need useful decisions before it occurs and understandable consequences afterward. Start with a paper fixture before asking engineering to implement a particular replication or service architecture.

## Start small

Make a paper game with two players before you build an online service. Give each person a decision that changes the other person's options. See whether they talk, plan independently or wait for the other to decide everything.

The [[Game Design/Core Mechanics and Systems Design/Core Mechanics and Systems Design\|core mechanics section]] covers the actions and state underlying that interaction. [[Game Design/Theory/Game Theory\|Game Theory]] provides models for studying strategic choices, with limits explained in the individual chapters. [[Game Design/Combat Design/Combat Design\|Combat design]] looks at action and threat relationships, while [[Game Design/Advanced Systems and Economy Design/Advanced Systems and Economy Design\|economy design]] covers shared resources and incentives.

Multiplayer isn't an engineering feature you add when the single-player game is finished. It changes what the rules mean. Work with engineering, online services, QA and player safety specialists early.

For designing relationships, voluntary cooperation and community safety, study [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] or try [[Game Design/Social and Community Systems Design/Social Design Practice Exercise\|Social Design Practice Exercise]].

## Follow a mechanic through three perspectives

Imagine a character with a dash that can move through a doorway before enemies reach it. In a solo game, you might tune the dash around the player's movement, collision and recovery time. In a multiplayer game, ask what that dash means to a teammate and an opponent as well.

| Perspective | Questions |
|---|---|
| Acting player | Can I aim and commit to the dash reliably? |
| Teammate | Can I recognize the opening and follow without being blocked? |
| Opponent | Can I read the setup and make a reasonable response? |
| Shared world | What happens if two characters try to occupy the doorway? |

The dash doesn't have to offer identical opportunities to every role. It needs to support the intended relationships and the rules of the contest. A cooperative game could permit teammates to pass through each other during the dash. A competitive mode may need a contestable path and a predictable collision outcome. Those are decisions about the game, not just movement implementation details.

Use this progression when learning the discipline:

1. Prototype the interaction with two people and establish what each can influence.
2. Add the constraints of the actual team size, map, roles and rewards.
3. Decide which state needs to be shared and which belongs to an individual.
4. Introduce realistic timing, connection conditions and interruption cases.
5. Test whether people can still understand and enjoy the original interaction.

Start with [[Game Design/Multiplayer Design/Multiplayer Design Fundamentals\|Multiplayer Design Fundamentals]], use [[Game Design/Multiplayer Design/Multiplayer Design Practice Exercise\|Relay Pair]] to exercise shared rules, then use [[Game Design/Multiplayer Design/Network-Aware Game Design\|Network-Aware Game Design]] and [[Game Design/Multiplayer Design/Multiplayer Playtesting\|Multiplayer Playtesting]] to investigate the implemented experience. Competitive and cooperative rules aren't separate from the [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|3Cs]]. A readable opponent, responsive local input and a camera that shows useful information all affect what choices players can make.

## Further reading

- Tom Cadwell, [*Counterplay and Teamplay in Multiplayer Game Design*](https://gdcvault.com/play/1018158/Counterplay-and-Teamplay-in-Multiplayer), GDC (2013).
- Katie Salen and Eric Zimmerman, [*Rules of Play: Game Design Fundamentals*](https://mitpress.mit.edu/9780262240451/rules-of-play/) (2003).
- Vili Lehdonvirta and Edward Castronova, [*Virtual Economies: Design and Analysis*](https://mitpress.mit.edu/9780262027250/virtual-economies/) (2014).

## Choose which outcomes belong to the group

Two players explore a mine and return resources to a shared base. Each can carry two units. The base needs three units to complete its upgrade. Assume deposited resources cannot be withdrawn.

| Deposited by A | Deposited by B | Base upgraded? | Personal contribution recorded |
|---:|---:|---|---|
| 2 | 0 | No | A: 2, B: 0 |
| 2 | 1 | Yes | A: 2, B: 1 |
| 1 | 2 | Yes | A: 1, B: 2 |

The group outcome and the individual contributions are different facts. If the game awards the upgrade to both participants, that does not require awarding identical personal contribution scores. If the upgrade is a persistent party benefit, decide what happens when one member leaves or another joins.

Now introduce an individual bonus for depositing the final unit. Both players still benefit from the upgrade, but each has a reason to want the other person to deposit earlier. A small reward rule changes the relationship from purely shared progress toward a mixture of cooperation and competition. That may be useful or harmful depending on the intended experience.

When reviewing multiplayer mechanics, identify the owner of each result, the person whose decision causes it and the person who benefits. Do not assume those are always the same.

Use [[Game Design/Multiplayer Design/Shared Objectives and Resources|shared objectives and resources]] to define the contribution and completion rules, then [[Game Design/Multiplayer Design/Multiplayer Progression|multiplayer progression]] to establish who retains the benefit. Test the experience before adding further rewards.
