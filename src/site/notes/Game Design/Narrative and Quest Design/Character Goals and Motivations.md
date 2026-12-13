---
{"dg-publish":true,"permalink":"/game-design/narrative-and-quest-design/character-goals-and-motivations/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working notes about designing characters whose goals create playable situations.

A character can have a detailed biography and still be useless to a quest. If their goals don't affect what happens, the history becomes background information. Start with what they want right now and what they're willing to do to get it.

## Goals create friction

| Character | Goal | Constraint | Possible behavior |
|---|---|---|---|
| Technician | Restore communications | One transmission cell | Ask the player to choose where to send the warning |
| Settlement representative | Get evacuation information | Limited knowledge of the fault | Requests a warning without being able to guarantee safety |
| Repair crew | Prevent further damage | Can't reach the station without location data | Requests coordinates and fault details |

These are original examples. They aren't a claim that every character needs a conflict. Even a friendly guide can have a goal and a reason to help.

A character's behavior should make sense within their knowledge and available actions. They don't need to be rational or truthful. If they lie, have a reason and decide what evidence allows the player to recognize the contradiction.

### Distinguish a character's goal from their proposed solution

A station engineer wants to restore access to an elevated platform. They ask the player to repair a powered lift. The lift is one solution to their problem, but the player might instead reopen a maintenance staircase.

If the engineer's actual goal is access, the staircase may satisfy it. If the engineer needs to transport heavy equipment that cannot use the stairs, the lift remains important. The same initial dialogue can describe two very different motivations.

| Situation | Goal is personal access | Goal is equipment transport |
|---|---|---|
| Lift repaired | Satisfied | Satisfied |
| Staircase reopened | Satisfied | Still unresolved |
| Neither route available | Unresolved | Unresolved |

State the reason for the request before deciding what counts as success. A quest that recognizes only the requested action may ignore an equally valid solution. Conversely, a quest that accepts any new route may contradict the character's needs.

Write a short response for each outcome that explains the relevant distinction without requiring the character to recite the entire rule. Let the player discover whether an alternative is useful through evidence and conversation.

This doesn't require every quest to support alternate solutions. It does require the designer to establish why a proposed solution is necessary when it is the only accepted one. Narrative, quest design and level design should agree on that reason before building the supporting interactions.

## Connect character goals to systems

A character can change a quest state's conditions, offer information, refuse access or alter a relationship. Decide which of those behaviors the game actually supports.

A trust variable is a design representation, not the person's entire personality. If the guard lets the player pass at a trust value of three, the player needs some way to understand what made that happen. Avoid using one number to represent every relationship if it produces contradictory behavior.

Use [[Game Design/Core Mechanics and Systems Design/Mechanics Rules and Game State\|state modeling]] to separate what the character knows, what they want and what they can do.

## Write for a changing situation

A character who asks for a fuse should respond differently if the player already has it. If the generator is repaired, they shouldn't keep talking as if it were broken. Track the relevant facts and write the lines that communicate them.

Voice, animation, behavior, timing and environment all contribute to characterization. Work with writing, animation, audio, art and gameplay teams instead of treating characterization as a dialogue-only problem.

## Exercise: make a goal playable

Give two characters different goals that depend on the same resource. Write one request from each. Define what happens if the player helps one, helps neither or tries to help both. Identify what the player needs to know to make the decision and what each character can reasonably know about the outcome.

## Give a character an action when their request fails

A repair technician asks the player for a component. What happens if the player refuses? If the character simply repeats the same request forever, their motivation may feel less believable than the biography suggests. That repetition may be acceptable for a simple quest giver, but decide what the game actually needs.

Consider a station engineer who wants to restore the communications system and has a backup plan. They know the fault location but can't leave their post. If the player agrees, they provide the location. If the player refuses, they seek help from another crew when that behavior is supported. If the station is already repaired, they acknowledge that fact and stop requesting the component.

| Situation | Character's knowledge | Possible response |
|---|---|---|
| Fault discovered | Knows source of failure | Request help |
| Player refuses | Knows the refusal | Offer alternative or accept loss |
| Repair completed unseen | Doesn't know yet | Continue until informed |
| Repair confirmed | Knows system restored | Change goal |

Define how knowledge is acquired. A character can infer, guess or misinterpret an event. If they respond to a hidden global flag they couldn't know about, the result may contradict the story.

Motivation doesn't always require an AI simulation. A small conditional dialogue set may be enough. Use [[Game Design/AI and NPC Behavior Design/Social NPCs and Relationships\|social NPCs]] for behavior and [[Game Design/Narrative and Quest Design/Dialogue Design\|dialogue design]] for conveying the character's response. The [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK model]] is another useful lens for checking consistent expectations and character behavior.

## Exercise: make a character choose between two responsibilities

A harbor keeper wants to preserve the town's food supply and keep the evacuation route open. Both goals are compatible until the last cart is needed to move either provisions or injured residents.

Specify what the keeper knows, which responsibility they prioritize in this situation and what could make them reconsider. A player offering another cart changes the situation rather than necessarily changing the keeper's personality.

Write an observable response for each outcome, including refusal of the player's proposed solution. The character's motivation should explain their behavior without requiring the player to read an internal relationship score.

## Further reading

- Steve Ince, [*Writing for Video Games*](https://www.bloomsbury.com/us/writing-for-video-games-9780713677614/) (2006).
- [[Game Design/Frameworks & Models/Emotioneering Model/Forging Emotional Bonds - Player Empathy and Connection\|Player empathy and connection]].
- [[Game Design/Frameworks & Models/Emotioneering Model/Exploring and Identifying Player Motivations and Goals\|Player motivations and goals]].

[[Game Design/AI and NPC Behavior Design/Behavior Intent and Agent Roles\|Agent roles]] translates motivation into observable behavior without requiring the designer to prescribe a specific AI implementation.

## Reevaluate a request when the situation changes

A harbor keeper needs six units of provisions delivered before the next departure. A cart carries up to four units. A second cart is initially unavailable. The keeper can request the player's help carrying the remaining provisions, but does not request help when the entire requirement is already covered.

Assume the first cart is loaded to capacity and its delivery is confirmed. The second cart may then arrive carrying zero, one or two units of provisions that also count toward the goal.

| Confirmed provisions | Remaining requirement | Request still relevant? |
|---:|---:|---|
| 4 | 2 | Yes |
| 5 | 1 | Yes |
| 6 | 0 | No |

A request written as "Bring two more units" is accurate after the first delivery but becomes outdated after another unit arrives. A request written around the goal can be updated to reflect the remaining need. When the requirement is satisfied, the keeper should stop asking for provisions and move on to whatever responsibility the story supports next.

Keep the confirmed delivery separate from a cart being promised or merely approaching the harbor. If the keeper has not learned about an arrival, decide how they receive that information. A character may make a reasonable request based on incomplete knowledge without the objective system treating that request as a new obligation.

This example requires a small set of conditional responses, not a general-purpose motivation simulation. Use [[Game Design/Narrative and Quest Design/Dialogue Design|dialogue conditions]] and [[Game Design/Narrative and Quest Design/Objective Design and Communication|objective updates]] to make the changed need understandable.
