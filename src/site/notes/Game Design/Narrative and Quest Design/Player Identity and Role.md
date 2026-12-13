---
{"dg-publish":true,"permalink":"/game-design/narrative-and-quest-design/player-identity-and-role/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working notes on the player's relationship to their character and role.

The player might control a defined character with established beliefs, a customizable avatar or a whole group of agents. Each arrangement changes what kind of choices make sense and what players expect the game to recognize.

The player isn't necessarily the protagonist. A strategy player may direct several characters. A mystery game might put the player in the role of investigator without giving them control over every event. Define the relationship before designing dialogue options and consequences. [[Game Design/Multiplayer Design/Team Composition and Player Roles\|Team roles]] considers responsibilities inside a group, which may differ from the role a character plays in the story.

## What belongs to whom?

| Question | Defined protagonist | Player-created role |
|---|---|---|
| Who establishes the character's history? | Mostly the authors | The player, within available options |
| What can change? | Actions, relationships or selected beliefs | Many aspects of expression and identity |
| What limits the choices? | Character commitments and situation | World rules, role constraints and scope |
| What needs communication? | Why the character acts this way | What the chosen identity actually affects |

These aren't strict categories. Many games combine them. A defined protagonist may permit extensive role expression through actions without allowing the player to rewrite their past.

## Support the role mechanically

A game tells the player they're a field technician. What makes playing a technician different from playing a fighter? Giving the player diagnostic tools, repair decisions and responsibility for the equipment can support that role. A costume and job title may establish context, but the verbs make the role playable.

Use [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|player fantasy and motivation]] and [[Game Design/Core Mechanics and Systems Design/Designing Player Actions and Interactions\|player actions]] to connect identity to actual behavior. Ask which activities help players express the role rather than just watch it.

## Character knowledge and player knowledge

A player may know something their character doesn't. The character may know the layout of their workplace while the player has never seen it. That difference matters when choosing what information to provide.

Decide whether knowledge gates depend on an actual game state or on the player's ability to deduce the answer. If the player guesses a code before finding a note, is that valid? If you block the code until the note is read, explain why in the fiction or rules.

### Decide which decisions represent professional competence

Imagine a game where the protagonist is a trained field technician. The player arrives at a familiar radio and discovers that it has stopped transmitting. The character should already understand ordinary operation, but the player may never have used the device before.

Separate what the protagonist knows from what the player is being asked to decide. The interface can communicate the normal operating procedure while leaving diagnosis of the unusual fault to the player. A character who explains every solution before the player can investigate removes the professional judgment the role promised.

| Knowledge or action | Possible responsibility |
|---|---|
| Standard operating procedure | Character knowledge made accessible to player |
| Observe unusual symptoms | Player activity |
| Choose which plausible fault to investigate | Player judgment |
| Perform routine mechanical manipulation | Character action, simplified as appropriate |
| Decide which service to restore first | Player commitment |

This is one possible abstraction for a technician fantasy. A detailed simulation might intentionally make physical operation the primary skill. The important question is which part of the work gives the player the intended experience.

Prototype the same fault with automatic diagnosis and with player-directed diagnosis. Keep the resulting repair capability the same. Observe whether the player feels they are exercising judgment or merely following instructions.

A role can be supported through mechanics, available knowledge and consequences without requiring the player to reproduce every real-world task. Establish which decisions are meaningful before adding additional interaction steps.

## Role boundaries

A player should be able to form reasonable expectations about what they can express. Don't offer an option labeled "refuse" when the character immediately agrees without acknowledging the decision. If the story requires acceptance, frame the available choice as how they respond emotionally rather than whether they'll proceed.

[[Game Design/Narrative and Quest Design/Narrative Agency and Meaningful Choices\|Narrative agency]] explains the difference between expressiveness, consequence and scope.

## Exercise: define the role

Choose a scenario with one mandatory objective. Write three possible player roles and three actions that would make each role distinct. Then decide which information and commitments belong to the character and which decisions belong to the player.

## Establish a role contract

The player is told they're a trained technician, but the game asks them to solve every repair as if they have no prior knowledge. This can work if the character is learning a new machine. If the equipment is familiar to them, withholding its basic operation from the player can make the character seem incompetent.

Write down what belongs to the character, what the player chooses and which decisions the rules support.

| Role question | Example answer |
|---|---|
| Background | The technician has worked at the station before. |
| Known facts | Recognizes common equipment and local routes. |
| Player expression | Decide whom to prioritize and how to speak to colleagues. |
| Fixed commitments | Cannot intentionally sabotage the station in this version. |
| Mechanical capability | Inspect faults, route power and operate devices. |

If the game requires the technician to protect the station, don't present sabotage as a supported choice unless you're prepared to account for it. Constraints can be part of the role, provided the game communicates them.

## Perspective changes the player's knowledge

A character may know something the player hasn't learned, or the player may see something the character cannot. In a [[Game Design/Camera Movement and Traversal Design/Second-Person Camera Design\|second-person camera]] sequence, the player sees through another subject while still acting through their original character. That changes what the player knows without necessarily changing their role.

Decide what information a later conversation can assume. Did the character witness the event, hear about it or merely benefit from a player's knowledge? See [[Game Design/AI and NPC Behavior Design/AI Knowledge Memory and Beliefs\|knowledge and beliefs]] and [[Game Design/Narrative and Quest Design/Character Goals and Motivations\|character motivations]] for specifying those differences.

## Make the role recognizable in play

A player can be told that they are a respected mechanic, yet spend an entire job waiting for another character to inspect a machine and dictate each repair. The character has a professional title, but the player has not been given professional judgment.

For the Marsh Warden example, separate what the protagonist already knows from what the player needs to notice. An experienced warden might identify a set of tracks by name. The player can still decide whether the tracks suggest a safe approach, what tool to use and when to move.

| Who owns the decision? | Example |
|---|---|
| Authored character | Knows the basic purpose of a lure |
| Player | Chooses the placement and timing based on observations |
| Game rules | Determine how the creature reacts |
| World and characters | Recognize whether the route is safe |

A tutorial can teach a novice without making the authored character incompetent. Let the character explain the equipment in a natural context, then put the consequential decision in the player's hands.

Also describe the boundaries of the role. A warden is not necessarily authorized to enter every settlement building or command its residents. The game can express professional responsibility through limits, provided those limits are readable.

Ask a tester to describe what the game trusted them to handle. If their account is entirely about what another character did, look at who actually owned the decisions before adding more dialogue about their importance.

See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Worked example: Marsh Warden\|Marsh Warden example]] and [[Game Design/Narrative and Quest Design/Narrative Agency and Meaningful Choices\|narrative agency]]. Use [[Game Design/Narrative and Quest Design/Quest Design Practice Exercise\|the quest design practice exercise]] to test player-owned decisions and authored consequences.

## Further reading

- Janet H. Murray, *Hamlet on the Holodeck* (1997; [MIT Press paperback edition, 1998](https://mitpress.mit.edu/9780262631877/hamlet-on-the-holodeck/)).
- Steve Ince, [*Writing for Video Games*](https://www.bloomsbury.com/us/writing-for-video-games-9780713677614/) (2006).

## Distinguish professional authority from physical capability

A harbor inspector can operate a service gate. An emergency dispatcher can issue an access permit but cannot operate the gate personally. Both can inspect the public incident report. During a rescue, the inspector can open the restricted gate only if a permit exists. Assume these are the supported actions, not a complete simulation of either profession.

| Action | Inspector | Dispatcher |
|---|---|---|
| Read report | Allowed | Allowed |
| Issue permit | Unavailable | Allowed |
| Operate gate before permit | Unavailable | Unavailable |
| Operate gate after permit | Allowed | Unavailable |

If the player controls only the inspector, a reachable gate and a working interaction do not establish that the inspector can authorize entry. The player needs a way to request the permit from the dispatcher if opening the gate is a required objective.

If the player directs both roles, the same situation becomes a coordination problem. The player may issue the permit through one character and operate the gate through the other. The physical environment need not change.

Decide whether an unavailable action is outside the character's ability, authority or current circumstances. Communicate that distinction at the interaction. A locked control with no explanation can make the player search for a tool when the intended next action is obtaining authorization.

For a mandatory task, check that the supported player role has a complete route through the dependencies. Do not assume access to an interaction implies permission to perform it. See [[Game Design/Narrative and Quest Design/Quest States and Dependencies|quest dependencies]] and [[Game Design/AI and NPC Behavior Design/Behavior Intent and Agent Roles|agent roles]].
