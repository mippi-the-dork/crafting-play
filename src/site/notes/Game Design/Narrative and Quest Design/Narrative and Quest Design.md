---
{"dg-publish":true,"permalink":"/game-design/narrative-and-quest-design/narrative-and-quest-design/","dg-note-properties":{}}
---

> **Status: In Development.** This section introduces the craft of making narrative playable. More specialized work on cinematic design, worldbuilding, procedural missions and long-form interactive stories is planned.

A character tells the player that the town is running out of power. The player spends the next hour collecting decorative items and shooting enemies that will respawn anyway. The story says there's an emergency. The game doesn't give the player a reason to act like there is one. When discovering and interpreting evidence drives the story forward, see [[Game Design/Puzzle Design/Puzzle Design\|puzzle design]] and [[Game Design/Puzzle Design/Logic and Deduction Puzzles\|deduction puzzles]]. For missions or spaces that vary, use [[Game Design/Procedural Content Design/Procedural Mission Design\|procedural mission design]] and [[Game Design/Procedural Content Design/Authored Moments in Procedural Experiences\|authored moments]] to define what must remain consistent. [[Game Design/Game UX UI and Accessibility Design/Diegetic and Non-Diegetic Interfaces\|Diegetic and non-diegetic interfaces]] considers how presenting information can support or interfere with the fiction.

Narrative design is where those two parts meet. It isn't just deciding what happens in the story. It's deciding what the player can do about it, what information they receive, how the world responds and how the narrative survives the things they'll actually do.

## Study path

| Chapter | What you'll practice |
|---|---|
| [[Game Design/Narrative and Quest Design/Narrative Design Fundamentals\|Narrative Design Fundamentals]] | Connect story, rules, space and the player's activity. |
| [[Game Design/Narrative and Quest Design/Player Identity and Role\|Player Identity and Role]] | Establish who the player is, what they can express and what the game expects of them. |
| [[Game Design/Narrative and Quest Design/Narrative Agency and Meaningful Choices\|Narrative Agency and Meaningful Choices]] | Design consequential decisions without promising unlimited freedom. |
| [[Game Design/Narrative and Quest Design/Character Goals and Motivations\|Character Goals and Motivations]] | Make character behavior understandable and playable. |
| [[Game Design/Narrative and Quest Design/Quest and Mission Design\|Quest and Mission Design]] | Turn a situation into an objective, actions and consequences. |
| [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|Quest States and Dependencies]] | Model progression, optional states and recovery. |
| [[Game Design/Narrative and Quest Design/Objective Design and Communication\|Objective Design and Communication]] | Give players enough information to act and adapt. |
| [[Game Design/Narrative and Quest Design/Branching and Reactive Narratives\|Branching and Reactive Narratives]] | Structure alternatives and responses within production scope. |
| [[Game Design/Narrative and Quest Design/Dialogue Design\|Dialogue Design]] | Design conversation as an interaction, not a transcript. |
| [[Game Design/Narrative and Quest Design/Narrative Pacing\|Narrative Pacing]] | Arrange revelations, choices and moments of reflection. |
| [[Game Design/Narrative and Quest Design/Systemic and Emergent Storytelling\|Systemic and Emergent Storytelling]] | Use world state and rules to support player-created stories. |
| [[Game Design/Narrative and Quest Design/Narrative Design Documentation\|Narrative Design Documentation]] | Communicate intent, state, content and dependencies. |
| [[Game Design/Narrative and Quest Design/Narrative Implementation and Production\|Narrative Implementation and Production]] | Coordinate story, scripting, localization, art, audio and QA. |
| [[Game Design/Narrative and Quest Design/Narrative Playtesting\|Narrative Playtesting]] | Investigate comprehension, agency, character and emotional response. |
| [[Game Design/Narrative and Quest Design/Quest Design Practice Exercise\|Quest Design Practice Exercise]] | Build and test an original state-driven quest. |

## How to use this section

Start with [[Game Design/Narrative and Quest Design/Narrative Design Fundamentals\|the fundamentals]] if you're learning the discipline. If you're already implementing a quest, [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|quest state]] and [[Game Design/Narrative and Quest Design/Objective Design and Communication\|objective communication]] are more immediate starting points. If players understand the objective but don't care about it, investigate [[Game Design/Narrative and Quest Design/Character Goals and Motivations\|character motivations]] and [[Game Design/Narrative and Quest Design/Narrative Agency and Meaningful Choices\|narrative agency]] before adding more dialogue. [[Game Design/Combat Design/Combat Encounter Pacing\|Combat encounter pacing]] examines how pressure and recovery can support or interfere with story moments.

This section builds on the [[Game Design/Core Mechanics and Systems Design/Core Mechanics and Systems Design\|mechanics and systems]], [[Game Design/Level and Encounter Design/Level and Encounter Design\|level design]], and [[Game Design/Playtesting Iteration and Evidence/Playtesting Iteration and Evidence\|playtesting]] foundations. [[Game Design/Frameworks & Models/Emotioneering Model/Emotioneering Model\|Emotioneering]] offers ways to think about emotional relationships. [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK]] and [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] help you connect intent, reliable rules and communication. Use those models as tools rather than requirements for every story.

### Trace a choice from its promise to its consequence

Start with a fictional station where one remaining power cell can restore either of two services. The narrative establishes why both services matter. The quest makes the alternatives actionable. The rules enforce the resource limit, and the world communicates what changed.

```mermaid
flowchart TD
    A[Establish situation] --> B[Present choice]
    B --> C[Validate commitment]
    C --> D[Change game state]
    D --> E[Deliver consequence]
    E --> F[Verify interpretation]
```

Use [[Game Design/Narrative and Quest Design/Character Goals and Motivations|character motivations]] to establish why someone requests the action. Use [[Game Design/Narrative and Quest Design/Narrative Agency and Meaningful Choices|agency]] to establish what the choice promises, then [[Game Design/Narrative and Quest Design/Quest States and Dependencies|quest states]] to define the legal transition.

The [[Game Design/Narrative and Quest Design/Dialogue Design|dialogue chapter]] covers how the interaction presents and acknowledges the decision. [[Game Design/Narrative and Quest Design/Objective Design and Communication|Objective Design and Communication]] addresses information that must remain available outside the conversation. [[Game Design/Narrative and Quest Design/Narrative Playtesting|Narrative Playtesting]] helps separate comprehension, interpretation and functional behavior.

Do not assume every story requires a consequential resource decision. This is a study fixture that connects the disciplines around a single shared problem. For a primarily authored story, the same questions can establish which events are fixed, what the player participates in and how their actions are recognized.

The useful result is an agreed experience that survives implementation, not a particular branching structure or volume of dialogue.

## Study a single story problem across the disciplines

Start with a situation that offers the player a decision. Use a short playable exercise to see how writing, rules, world state and presentation support it.

| Study step | Practice |
|---|---|
| [[Game Design/Narrative and Quest Design/Narrative Design Fundamentals\|Define the situation]] | Identify who wants what and why the player's actions matter. |
| [[Game Design/Narrative and Quest Design/Narrative Agency and Meaningful Choices\|Design the decision]] | Decide which alternatives are real and what the player can know. |
| [[Game Design/Narrative and Quest Design/Quest and Mission Design\|Make it playable]] | Build a sequence of actions and meaningful completion conditions. |
| [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|Specify the rules]] | Test early, late, repeated and unexpected actions. |
| [[Game Design/Narrative and Quest Design/Narrative Playtesting\|Test the experience]] | Check how players interpret the situation and its consequences. |

> [!TIP] Learning exercise
> Use [[Game Design/Narrative and Quest Design/Quest Design Practice Exercise#Last Transmission\|Last Transmission]] as a common reference while studying these chapters. Change one rule in the exercise and follow its effects through the story, objectives, dialogue and tests.

This isn't a requirement to design every story around choices and multiple endings. A fixed narrative can still benefit from separating required information from optional context and accounting for player behavior.

Learn the production side as well. A change to the story can introduce new animation, voice, localization or level dependencies. [[Game Design/Narrative and Quest Design/Narrative Implementation and Production\|Narrative implementation]] helps identify those costs before the team commits to content.

## Keep the meaning of a choice when story paths meet

For a related analytical lens, see [[Game Design/Frameworks & Models/Emotioneering Model/Emotioneering Model\|Emotioneering Model]]. Connect emotional objectives and character relationships to the actions and consequences available in a playable quest. The framework is a way to frame the question, not a substitute for testing the feature.

Use [[Game Design/Narrative and Quest Design/Consequences Without Branching\|Consequences Without Branching]] when a quest has one required endpoint but decisions change the journey or world state. The Harbor Relay example separates durable facts, the shared scene and acknowledgment. It pairs with [[Game Design/Playtesting Iteration and Evidence/Testing Player Agency\|Testing Player Agency]] for evaluating whether the player understood their contribution.

## Further reading

- Steve Ince, [*Writing for Video Games*](https://www.bloomsbury.com/us/writing-for-video-games-9780713677614/) (2006).
- Janet H. Murray, *Hamlet on the Holodeck* (1997; [MIT Press paperback edition, 1998](https://mitpress.mit.edu/9780262631877/hamlet-on-the-holodeck/)).
- Henry Jenkins, *Game Design as Narrative Architecture* (2004; [MIT OpenCourseWare reading citation](https://ocw.mit.edu/courses/cms-300-introduction-to-videogame-studies-fall-2011/pages/readings/)).
- Paweł Sasko, [*10 Key Quest Design Lessons from 'The Witcher 3' and 'Cyberpunk 2077'*](https://gdcvault.com/play/1028897/10-Key-Quest-Design-Lessons), GDC presentation.

Quest dependencies and content commitments are part of [[Game Design/Game Design Production and Collaboration/Development Dependencies and Risk\|development dependencies and risk]].

[[Game Design/World Design and Environmental Systems/Environmental Storytelling at World Scale\|World-scale storytelling]] and [[Game Design/AI and NPC Behavior Design/Social NPCs and Relationships\|social NPCs]] connect authored narrative to places and inhabitants.

## Establish which part of the story the player can influence

A coastal station is evacuated when a storm arrives. The departure is a required event in the story. Before leaving, the player can spend one transport slot on either the station's records or its spare equipment, or leave the slot empty. Both cargo types are available, and no additional transport is coming.

| Commitment | Departure occurs | Records preserved | Equipment preserved |
|---|---|---|---|
| Load records | Yes | Yes | No |
| Load equipment | Yes | No | Yes |
| Leave empty | Yes | No | No |

The departure can be one shared scene. The cargo choice creates three distinct carried states, not three different endings. If the next settlement can use the cargo, its available activities can reflect the decision without requiring an entirely separate story.

Start with the fixed event, the decision the player owns and the facts that must survive the transition. Then identify how those facts become observable. A line acknowledging the records is appropriate if the choice concerns their preservation. It is insufficient if the game also promised that the player could use those records to investigate a later incident but no such investigation exists.

This is a small illustrative scope decision, not a rule that every story needs persistent alternatives. A game could instead make the cargo selection expressive or omit it altogether. The important part is that the implementation matches the promised experience.

Use [[Game Design/Narrative and Quest Design/Consequences Without Branching|consequences without branching]] to specify shared scenes and [[Game Design/Narrative and Quest Design/Narrative Implementation and Production|narrative production]] to identify the assets and systems needed to deliver each supported consequence.
