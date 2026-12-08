---
{"dg-publish":true,"permalink":"/game-design/level-and-encounter-design/environmental-storytelling/","dg-note-properties":{}}
---

> **Status: Established.** Introduction to the relationship between spatial design and narrative.

A room can tell a story before anybody speaks. A workbench with tools left halfway through a repair suggests something different from one that's been emptied and cleaned. A barricade facing inward tells the player that somebody was worried about what was inside, provided the space makes that interpretation plausible. [[Game Design/Narrative and Quest Design/Narrative Pacing\|Narrative pacing]] helps decide which story facts need to reach the player during traversal and which can remain discoveries. If that detail also supplies evidence for a puzzle, decide how players can discover and interpret it using [[Game Design/Puzzle Design/Puzzle Clue Design and Information\|clue design]]. [[Game Design/Procedural Content Design/Authored Moments in Procedural Experiences\|Authored moments in procedural content]] considers which spatial and narrative relationships to preserve when the surrounding layout can change.

Environmental storytelling uses the world and its arrangement to communicate events, relationships or circumstances. It can be authored, produced through play or a mixture of both.

[[Game Design/World Design and Environmental Systems/Environmental Storytelling at World Scale\|World-scale environmental storytelling]] takes the same approach across several connected locations and changing world states.

## Decide what the player should learn

Henry Jenkins's essay *Game Design as Narrative Architecture* (2004) examines the ways game spaces support narratives. His discussion includes spaces that evoke familiar stories, allow events to be enacted, hold embedded narrative information or enable stories to arise during play. These ideas are a useful lens, not four mandatory features of every level.

In a damaged relay station, you might want the player to infer that the technicians tried to reroute power before evacuating.

| Evidence | Possible inference |
|---|---|
| An open electrical panel with tools nearby | Someone was working on the equipment |
| A spare fuse left by a damaged cable | The repair was interrupted or unsuccessful |
| A blocked access corridor and marked service route | The usual route became unavailable |
| A working backup generator | Someone prepared an alternate way to keep power running |

The inference isn't guaranteed. A player might think the equipment has been abandoned for years. If the timing matters to the plot, add evidence that distinguishes recent damage from old damage. If the distinction doesn't matter, avoid overexplaining it.

## Space, state and consequence

Environmental storytelling isn't confined to static props. A flooded room that drains when the player restores power changes the story of what happened and what can happen next. A previously occupied workshop that becomes empty after an evacuation can develop a narrative through state change.

Connect these changes to [[Game Design/Core Mechanics and Systems Design/Mechanics Rules and Game State\|game state]] and [[Game Design/Frameworks & Models/DORK Model/Consistent World Logic - Nurturing Player Engagement\|world logic]]. If a character claims a corridor was sealed, but players can walk through a visibly open door, investigate whether the story or the rules need to change.

A player-created story can arise from interacting rules, such as rescuing another player during a failed escape. This differs from reading the aftermath of an authored event. Both can coexist. See [[Game Design/Core Mechanics and Systems Design/Systemic Design and Emergence\|systemic design]].

## Make essential information hard to miss

Not every detail needs to be discovered, and an optional clue can reward attentive exploration. But don't hide the one piece of information needed to complete the mandatory objective in an optional space without a reliable alternative.

| Information | Placement considerations |
|---|---|
| Required goal | Put it on a reliable progression path or offer another way to access it |
| Useful shortcut clue | Communicate it where exploration can lead to a real benefit |
| Background history | Give players room to discover it at their own pace |
| Ambiguous evidence | Decide whether multiple interpretations are intentional |

A heavily decorated scene can compete with gameplay cues. Work with narrative, art, lighting and audio to establish priority. A story clue shouldn't look exactly like a pickup if it isn't one. A readable puzzle shouldn't be lost among decorative panels.

## Keep the evidence consistent when the state changes

Use a small fictional pump room where the player can restore power or leave it off. The room contains a pump, a flooded pit and a warning placard. Set up two versions of its state.

| State | Evidence in the room |
|---|---|
| Pump off | Still water, inactive controls, blocked low passage |
| Pump running | Water visibly drains, active controls, passage opens once clear |

Don't make the passage accessible at the press of the button if the world communicates that it is still flooded and unsafe. If there is a drain interval, represent it as a separate state. The player should be able to distinguish a request to start draining from an available route.

Ask someone who has not seen the brief what they believe happened and what they think they can do next. Then have them revisit the room after the state changes. Record the evidence they used separately from the inference they made. A player might understand that the pump drained the room without inferring who installed it. Those are different narrative questions.

See [[Game Design/Narrative and Quest Design/Consequences Without Branching|Consequences Without Branching]] for recognizing changes to the world, and [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication|Feedback and State Communication]] for communicating the progress and completion states.

## Exercise: tell the story twice

Build a simple room and communicate one event through the arrangement of objects rather than a note or dialogue. Ask someone what they think happened, and which pieces of evidence led them there. Now change the room's layout or state to communicate a different event with the same objects. If their interpretation stays the same, determine which relationship between objects needs to change.

## Further reading

- Henry Jenkins, [*Game Design as Narrative Architecture*](https://web.mit.edu/~21fms/People/henry3/games%26narrative.html) (2004), in *First Person: New Media as Story, Performance, and Game*.
- Christopher W. Totten, [*An Architectural Approach to Level Design*](https://www.routledge.com/Architectural-Approach-to-Level-Design-Processes-and-Experiences/Totten/p/book/9781351116305), second edition (2019).
- [[Game Design/Frameworks & Models/DORK Model/Narrative Branching\|Narrative Branching]] and [[Game Design/Frameworks & Models/Emotioneering Model/Thematic Consistency\|Thematic Consistency]] for related Crafting Play material.
