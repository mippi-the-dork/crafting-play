---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/social-and-community-systems-design/","dg-note-properties":{}}
---

> **Status: In Development.** Study path under active development.

A multiplayer game can put people in the same room without giving them anything worth doing together. Add a friend list, chat and guilds, and you still haven't necessarily designed a good social experience.

Social design concerns the interactions between people, the relationships those interactions can support and the rules that shape them. It includes the things people do without talking, the ways they can avoid unwanted contact and the reasons they might want to play together again. A cooperative encounter and a competitive match can both support friendly behavior.

## Where to start

| Design problem | Study |
|---|---|
| Establish social intent | [[Game Design/Social and Community Systems Design/Social Design Fundamentals\|Social Design Fundamentals]], [[Game Design/Social and Community Systems Design/Social Affordances and Consent\|Social Affordances and Consent]] |
| Create places and groups | [[Game Design/Social and Community Systems Design/Social Spaces and Encounter Topology\|Social Spaces and Encounter Topology]], [[Game Design/Social and Community Systems Design/Party Formation and Group Continuity\|Party Formation and Group Continuity]], [[Game Design/Social and Community Systems Design/Guilds and Persistent Communities\|Guilds and Persistent Communities]] |
| Give players reasons to cooperate | [[Game Design/Social and Community Systems Design/Interdependence and Shared Agency\|Interdependence and Shared Agency]], [[Game Design/Social and Community Systems Design/Mentorship and Helping Systems\|Mentorship and Helping Systems]], [[Game Design/Social and Community Systems Design/Asynchronous Social Play\|Asynchronous Social Play]] |
| Design exchanges and recognition | [[Game Design/Social and Community Systems Design/Social Exchange and Shared Ownership\|Social Exchange and Shared Ownership]], [[Game Design/Social and Community Systems Design/Reputation and Commendation Systems\|Reputation and Commendation Systems]] |
| Manage conflict and unwanted contact | [[Game Design/Social and Community Systems Design/Conflict Resolution and Group Recovery\|Conflict Resolution and Group Recovery]], [[Game Design/Social and Community Systems Design/Social Safety Defaults and Privacy\|Social Safety Defaults and Privacy]], [[Game Design/Social and Community Systems Design/Reporting Moderation and Appeals\|Reporting Moderation and Appeals]] |
| Arrange suitable matches | [[Game Design/Social and Community Systems Design/Matchmaking Constraints and Search\|Matchmaking Constraints and Search]], [[Game Design/Social and Community Systems Design/Skill Ratings and Uncertainty\|Skill Ratings and Uncertainty]], [[Game Design/Social and Community Systems Design/Sportsmanship and Competitive Social Design\|Sportsmanship and Competitive Social Design]] |
| Teach and evaluate social systems | [[Game Design/Social and Community Systems Design/Community Onboarding and Belonging\|Community Onboarding and Belonging]], [[Game Design/Social and Community Systems Design/Community Health Measurement\|Community Health Measurement]], [[Game Design/Social and Community Systems Design/Social Playtesting and Abuse Case Testing\|Social Playtesting and Abuse Case Testing]] |
| Practice the work | [[Game Design/Social and Community Systems Design/Social Design Practice Exercise\|Harbor Crew]] |

```mermaid
flowchart TD
    A["Opportunity to interact"] --> B["Voluntary participation"]
    B --> C["Shared or competing activity"]
    C --> D["Understandable outcome"]
    D --> E["Choose future contact"]
    E --> A
```

Read [[Game Design/Multiplayer Design/Multiplayer Cooperative and Competitive Design\|multiplayer design]], [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS]], [[Game Design/Multiplayer Design/Social Systems and Player Behavior\|Social Systems and Player Behavior]] and [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] alongside this material. They're useful for the system, motivation and live support questions that social design creates.

For further study, see Robert E. Kraut and Paul Resnick's [*Building Successful Online Communities: Evidence-Based Social Design*](https://mitpress.mit.edu/9780262528917/building-successful-online-communities/) and the [*Digital Thriving Playbook*](https://digitalthrivingplaybook.org/) from the Thriving in Games Group and Joan Ganz Cooney Center.

### Follow a social interaction from invitation through recovery

Imagine a shared repair activity that a player can inspect, join, contribute to and leave. Before implementing persistent groups or recognition systems, establish the relationship between the participants and the boundaries of their commitment.

```mermaid
flowchart TD
    A[Expose social opportunity] --> B[Explain commitment]
    B --> C[Accept or decline]
    C --> D[Resolve permitted actions]
    D --> E[Preserve earned outcomes]
    E --> F[Support departure or recovery]
```

Use [[Game Design/Social and Community Systems Design/Social Design Fundamentals|social design fundamentals]] and [[Game Design/Social and Community Systems Design/Social Affordances and Consent|consent]] to define the opportunity and agreement. [[Game Design/Social and Community Systems Design/Interdependence and Shared Agency|shared agency]] examines the useful dependencies between participants.

[[Game Design/Social and Community Systems Design/Social Exchange and Shared Ownership|shared ownership]] establishes which contributions and commitments persist. [[Game Design/Social and Community Systems Design/Conflict Resolution and Group Recovery|conflict recovery]] and [[Game Design/Social and Community Systems Design/Social Safety Defaults and Privacy|safety defaults]] address what happens when people disagree or no longer want contact.

Use [[Game Design/Social and Community Systems Design/Social Playtesting and Abuse Case Testing|social playtesting]] to examine both participants' experiences and [[Game Design/Social and Community Systems Design/Community Health Measurement|community health measurement]] to evaluate evidence over time.

The [[Game Design/Social and Community Systems Design/Social Design Practice Exercise|Harbor Crew exercise]] isolates a small shared contribution model. Use it to distinguish permission, contribution and reward before adding a more complex community structure. A social feature should support a useful relationship rather than merely increase the number of interactions recorded.

## Start with the relationship, not the feature list

Suppose you're designing a small cooperative exploration game. Players often see each other, but everyone is following the same personal waypoint. Adding a guild system won't necessarily give them a reason to work together. First, create a situation where another person offers a meaningful choice.

A player discovers a shortcut and can mark it for someone else. The recipient can use it or continue on their own route. That small interaction may be enough. If playtests show people looking for ways to continue together, a party feature could support a relationship that already has a reason to exist.

| Intended experience | Useful first prototype |
|---|---|
| Shared discovery | Optional markers with controlled visibility |
| Cooperation | Complementary tools and readable goals |
| Repeat companionship | Voluntary party continuation |
| Persistent community | Shared goals with clear ownership and exit rules |

Weszt Hart's [*Player Dynamics Design: Looking Behind the Curtain*](https://www.riotgames.com/en/news/player-dynamics-design-looking-behind-the-curtain) (Riot Games, 2022) discusses social behavior as a design concern throughout development rather than something a moderation team fixes after launch. Start with [[Game Design/Social and Community Systems Design/Social Design Fundamentals\|Social Design Fundamentals]], then use [[Game Design/Social and Community Systems Design/Social Playtesting and Abuse Case Testing\|Social Playtesting and Abuse Case Testing]] to test both the intended experience and unwanted interaction.

## Trace the relationship beyond the first successful interaction

A player attends a public pottery workshop, accepts a request to help another participant finish a piece, then returns to their own activity. The game can support that encounter without automatically creating a persistent relationship.

| Event | State that needs to persist |
|---|---|
| Enter workshop | Current presence |
| Accept assistance request | Permission for the specified assistance |
| Finish shared piece | Completed contribution and earned credit |
| Leave workshop | End the activity's temporary permissions |
| Both accept a separate party invitation | Membership under the party's rules |

The completed contribution should not disappear just because the participants no longer want to interact. Likewise, successful assistance does not establish permission for future invitations, location sharing or persistent membership.

Consider a player who enjoys the workshop but does not want to join a recurring group. That person may be having exactly the experience the feature was designed to support. Treating every encounter as a failed recruitment opportunity can turn a useful activity into an unwanted commitment.

When reviewing the feature, write down the intended relationship, its duration and the evidence that it served the participants. Identify which transitions require a new decision. A useful first interaction may be complete on its own.

Use [[Game Design/Social and Community Systems Design/Party Formation and Group Continuity|party continuity]] to establish how optional relationships extend across activities, and [[Game Design/Social and Community Systems Design/Community Health Measurement|community health measurement]] to distinguish completed interactions from meaningful ongoing participation.
