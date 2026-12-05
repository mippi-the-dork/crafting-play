---
{"dg-publish":true,"permalink":"/game-design/narrative-and-quest-design/character-goals-and-motivations/","dg-note-properties":{}}
---

> **Status: Under Review.** Working notes about designing characters whose goals create playable situations.

A character can have a detailed biography and still be useless to a quest. If their goals don't affect what happens, the history becomes background information. Start with what they want right now and what they're willing to do to get it.

## Goals create friction

| Character | Goal | Constraint | Possible behavior |
|---|---|---|---|
| Technician | Restore communications | One transmission cell | Ask the player to choose where to send the warning |
| Settlement representative | Get evacuation information | Limited knowledge of the fault | Requests a warning without being able to guarantee safety |
| Repair crew | Prevent further damage | Can't reach the station without location data | Requests coordinates and fault details |

These are original examples. They aren't a claim that every character needs a conflict. Even a friendly guide can have a goal and a reason to help.

A character's behavior should make sense within their knowledge and available actions. They don't need to be rational or truthful. If they lie, have a reason and decide what evidence allows the player to recognize the contradiction.

## Connect character goals to systems

A character can change a quest state's conditions, offer information, refuse access or alter a relationship. Decide which of those behaviors the game actually supports.

A trust variable is a design representation, not the person's entire personality. If the guard lets the player pass at a trust value of three, the player needs some way to understand what made that happen. Avoid using one number to represent every relationship if it produces contradictory behavior.

Use [[Game Design/Core Mechanics and Systems Design/Mechanics Rules and Game State\|state modeling]] to separate what the character knows, what they want and what they can do.

## Write for a changing situation

A character who asks for a fuse should respond differently if the player already has it. If the generator is repaired, they shouldn't keep talking as if it were broken. Track the relevant facts and write the lines that communicate them.

Voice, animation, behavior, timing and environment all contribute to characterization. Work with writing, animation, audio, art and gameplay teams instead of treating characterization as a dialogue-only problem.

## Exercise: make a goal playable

Give two characters different goals that depend on the same resource. Write one request from each. Define what happens if the player helps one, helps neither or tries to help both. Identify what the player needs to know to make the decision and what each character can reasonably know about the outcome.

## Further reading

- Steve Ince, *Writing for Video Games* (2006).
- [[Game Design/Frameworks & Models/Emotioneering Model/Forging Emotional Bonds - Player Empathy and Connection\|Player empathy and connection]].
- [[Game Design/Frameworks & Models/Emotioneering Model/Exploring and Identifying Player Motivations and Goals\|Player motivations and goals]].

[[Game Design/AI and NPC Behavior Design/Behavior Intent and Agent Roles\|Agent roles]] translates motivation into observable behavior without requiring the designer to prescribe a specific AI implementation.
