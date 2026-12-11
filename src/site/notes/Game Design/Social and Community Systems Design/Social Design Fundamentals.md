---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/social-design-fundamentals/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

Ask what a player should be able to do with another person that they couldn't do alone. Sometimes the answer is simply share a moment. Other times it's solve a problem that requires another person's information, tools or judgment.

## Different kinds of being together

| Pattern | Example | Design risk |
|---|---|---|
| Presence | Other people visible in a shared hub | Noise without useful interaction |
| Parallel play | Work nearby on separate goals | Competition for needed resources |
| Assistance | Help someone finish their task | Pressure to accept or repay help |
| Coordination | Decide together how to act | One person dictates every choice |
| Competition | Oppose each other under shared rules | Hostility exceeds intended contest |
| Community | Persistent groups and recurring relationships | Exclusion or excessive obligations |

A shared space doesn't have to force cooperation. In *Alone Together? Exploring the Social Dynamics of Massively Multiplayer Online Games* (CHI 2006), Nicolas Ducheneaut, Nicholas Yee, Eric Nickell and Robert J. Moore examined grouping in World of Warcraft. Their work is useful for questioning the assumption that being in a multiplayer world means players are always directly playing together. It describes a particular game and period, not every community.

## Specify the social promise

Write who can interact, what they can do for or to each other, how they opt in or leave, what persists, and how undesirable outcomes are prevented or repaired. Test strangers and established friends separately. Their expectations and coordination differ.

Use [[Game Design/Social and Community Systems Design/Social Affordances and Consent\|Social Affordances and Consent]] for contact rules and [[Game Design/Social and Community Systems Design/Interdependence and Shared Agency\|Interdependence and Shared Agency]] for cooperative mechanics. The [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity model]] helps make those rules understandable.

See [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] for related chapters.

### Treat participation as a choice, not just proximity

Imagine a public workshop where players can repair a shared bridge, inspect equipment or pass through to another area. These three activities coexist in the same space. A player standing near the bridge may be interested in helping, waiting for a friend or simply moving through the workshop.

| Observable event | What it establishes |
|---|---|
| Enter workshop | Presence in the space |
| Inspect bridge objective | Interest in available information |
| Accept a repair invitation | Agreement to the declared activity |
| Submit repair contribution | Participation recorded by the rules |

Presence alone does not establish consent to a shared interaction. Inspection does not have to create membership or an obligation to contribute.

Design a way to move from observation into participation deliberately. The player can understand the activity, discover what is expected and choose whether to take part. Also provide an understandable way to stop participating without erasing unrelated progress.

Prototype this sequence before adding persistent community features. Observe people who want to help, people who prefer solitary play and people who are unsure what the activity requires. Can all three use the workshop without being forced into the same relationship?

A social system is useful when it supports the intended relationships. Counting how many people enter a space is not enough to establish that those relationships occurred or that participants welcomed them.

## Map the needs of everyone involved

Imagine a player who wants help opening a chest, a nearby player who wants to help and a third player who is simply passing through. All three encounter the same object, but have different goals.

If interacting with the chest broadcasts an assistance request to everyone nearby, the third player may be interrupted every time someone uses a chest. If the helper can open it by themselves, the first player might lose the opportunity to solve it. Neither problem is solved by making the button prettier.

| Participant | Desired option |
|---|---|
| Requester | Ask for a specific kind of help or continue alone |
| Helper | Understand what help is wanted and decline |
| Bystander | Pass through without being recruited |
| Departing participant | Leave without losing unrelated progress |

Write down what each person can see and what each can change. Identify whose experience gets interrupted when another player acts.

Weszt Hart describes considering multiple participants in *Being Multi-Minded: How Player Dynamics Designers Think* (Riot Games, 2022). Apply this approach to a mechanic, not merely a social menu. See [[Game Design/Social and Community Systems Design/Social Affordances and Consent\|Social Affordances and Consent]] and [[Game Design/Social and Community Systems Design/Interdependence and Shared Agency\|Interdependence and Shared Agency]] for ways to make these choices explicit.

## Exercise: review participation without assuming cooperation

Use a public repair station with a shared contribution target. Create three participant roles: someone who wants to finish the repair, someone who wants to observe, and someone passing through. Specify which actions each can perform without joining the activity.

Run the fixture twice, first with automatic invitations and then with invitations requested explicitly. Record unwanted interruptions, voluntary contributions and whether leaving preserves personal progress. Do not interpret a higher participation count as proof of a better social experience.

Compare the intended relationship with [[Game Design/Social and Community Systems Design/Social Affordances and Consent|consent rules]] and [[Game Design/Social and Community Systems Design/Community Health Measurement|community measurement]].
