---
{"dg-publish":true,"permalink":"/game-design/narrative-and-quest-design/narrative-design-fundamentals/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working introduction to narrative design as a playable discipline.

Games can tell stories with dialogue, but dialogue isn't the whole job. The player who breaks into a shelter, uses the last battery to power its radio and sends a message has participated in a story even if no character speaks.

Narrative design shapes how story information, character actions, game rules and player decisions work together. Writing develops the language, characters and story material. Quest design arranges playable tasks and their consequences. There's plenty of overlap between those roles, especially on small teams.

## Separate the parts

| Part | Example |
|---|---|
| Situation | A storm disrupts the station's communications. |
| Character goal | The technician wants to warn people before the next outage. |
| Player activity | Find the transmitter, inspect evidence and choose a recipient. |
| Rules | One transmission is available before the power runs out. |
| Presentation | A battery gauge, radio chatter and a response from the recipient. |
| Consequence | The world acknowledges the chosen message and changes accordingly. |

The situation can be authored. The resulting experience depends on what players do and what the game recognizes. [[Game Design/Core Mechanics and Systems Design/Mechanics Rules and Game State\|Game state]] is part of narrative design because it determines which responses make sense.

### Distinguish an authored event from the player's participation

Imagine a damaged station where a gate closes when the power fails. That event can be delivered through a cinematic, an observed world change or an interaction that the player initiates by redirecting power. The same closure has different implications in each version.

If the closure is authored and unavoidable, the player activity might be finding another route. If the player knowingly causes it, the activity may be choosing which connection to preserve. If it follows an opaque simulation change, the activity may become interpreting a new condition.

| Delivery | Intended player question |
|---|---|
| Authored closure | How do I adapt to the changed situation? |
| Deliberate power transfer | Which service should remain available? |
| Observed simulation change | What changed, and what can I do about it? |

The distinction is useful before writing the scene. A dramatic performance can communicate the closure, but it cannot create the resource decision if the underlying rules never permit one. Likewise, a fully interactive simulation is unnecessary if the intended experience depends on a carefully timed authored event.

Prototype the same gate with temporary cues and compare what participants believe they influenced. Preserve the relevant feedback and test the playable decision before investing in the final presentation.

Narrative design establishes the relationship between events, player activity and interpretation. Writing develops the expression of those events. Other disciplines help establish the behavior and delivery. The resulting story should be understandable through the experience the game actually provides.

## Story versus delivery

A story can unfold in a fixed sequence while gameplay allows flexible approaches. A conversation can branch while the broader story remains unchanged. A simulation can produce incidents the team didn't script individually. None is automatically better.

A linear story benefits from reliable timing and a controlled sequence of information. Branches can support different outcomes but require more content and testing. Systemic stories can offer surprising experiences but need shared rules that produce recognizable consequences.

Henry Jenkins's essay *Game Design as Narrative Architecture* (2004) discusses how spaces can support stories. The player may learn from the arrangement of objects or from an event they cause. See [[Game Design/Level and Encounter Design/Environmental Storytelling\|environmental storytelling]].

## Work with the game you are making

If the game rewards exploration, a story that constantly demands speed may create a conflict. If it's meant to be a tense escape, a long optional conversation may undermine that urgency. Not every discrepancy needs removal. Sometimes the tension between a character's goals and the player's freedom is intentional. Decide what the game communicates about it.

A story beat should have a job. It might establish stakes, explain a rule, change a relationship, reveal a new goal or give a player time to process an outcome. If it has no effect on understanding or experience, consider delivering it elsewhere.

## Exercise: tell a story through rules

Design a situation where a character has to give up one thing to get another. Write a short playable sequence using three actions and one consequential state change. Remove all dialogue, then ask whether someone can still understand what happened. Add only the information they need to understand the situation.

## Make the story visible in the rules

A game tells the player that power is scarce. But every device in the level operates forever, batteries are free and the player's actions never affect the supply. The setting and the rules tell different stories. That mismatch may be intentional, but if scarcity is supposed to influence decisions, give the player a rule they can actually experience.

Imagine the player repairs a remote station with one spare battery. They can restore the lift or the radio, but not both immediately. The lift creates access to another area. The radio reestablishes contact with someone outside. The same premise supports a meaningful decision even without a cinematic.

| Design responsibility | What to establish |
|---|---|
| Worldbuilding | Why the station is isolated and why power matters. |
| Writing | How people describe the situation and reveal character. |
| Narrative design | How the player's choices affect the story and its delivery. |
| Quest design | The available actions, requirements and response to completion. |
| Level design | Where the devices are and what the routes communicate. |

Those roles overlap. The narrative designer doesn't need to own the electrical simulation or every animation. They should help establish the story implications of the systems before production depends on them.

Henry Jenkins' *Game Design as Narrative Architecture* (2004) is useful for thinking about space as part of story delivery, rather than assuming narrative happens only in dialogue. See [[Game Design/World Design and Environmental Systems/Environmental Storytelling at World Scale\|environmental storytelling]] and [[Game Design/Narrative and Quest Design/Systemic and Emergent Storytelling\|systemic storytelling]] for practical ways to make those relationships playable.

## Exercise: separate what happened from what the player learned

A pumping station fails before the player arrives. The player can inspect the damage, speak to a witness or restore the machinery without learning the original cause.

Document the historical event, the current world state and the facts available to the player as separate records. Repairing the pump changes the world but does not retroactively establish that the player heard the witness's account.

A later conversation may acknowledge the repair for every player while discussing its cause only when that information was acquired. See [[Game Design/Narrative and Quest Design/Dialogue Design|dialogue design]] for choosing responses from relevant facts.

## Further reading

- Steve Ince, [*Writing for Video Games*](https://www.bloomsbury.com/us/writing-for-video-games-9780713677614/) (2006).
- Henry Jenkins, *Game Design as Narrative Architecture* (2004; [MIT OpenCourseWare reading citation](https://ocw.mit.edu/courses/cms-300-introduction-to-videogame-studies-fall-2011/pages/readings/)).

## Separate the event, its physical consequence and its acknowledgment

A station loses its radio connection. An authored fault has already occurred before the player arrives. The player can restore the connection by repairing the antenna or by using an emergency transmitter. They can also leave without restoring communications.

The antenna and transmitter use different equipment but both provide an operational connection in this example. An operator at a distant station can acknowledge the restoration only after receiving a successful test signal.

| Player action | Connection operational | Restoration confirmed to operator |
|---|---|---|
| Leave without repair | No | No |
| Repair antenna, no test | Yes | No |
| Use transmitter, no test | Yes | No |
| Restore by either method and send test | Yes | Yes |

The physical result and the operator's knowledge are separate facts. A shared line such as "We've received your test" is appropriate after either valid method and a successful test. It would be premature merely because the antenna was repaired.

This lets the narrative recognize the player's contribution without requiring unique dialogue for every implementation detail. If the chosen method also creates a cost or leaves equipment unavailable, preserve that fact separately rather than discarding it when the shared response plays.

Specify which event occurred, what changed in the world, who can know about that change and what feedback is required. Coordinate the player-facing behavior with quest design and engineering before writing the final exchange.

Use [[Game Design/Narrative and Quest Design/Quest States and Dependencies|quest states]] and [[Game Design/AI and NPC Behavior Design/AI Knowledge Memory and Beliefs|character knowledge]] to distinguish the underlying facts from the delivery.
