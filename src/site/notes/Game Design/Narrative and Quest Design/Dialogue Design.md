---
{"dg-publish":true,"permalink":"/game-design/narrative-and-quest-design/dialogue-design/","dg-note-properties":{}}
---

> **Status: Under Review.** Working notes on designing dialogue as an interaction.

A conversation in a game isn't simply a scene that a player gets to read. The player might interrupt it, choose a response, return later or know something the other character doesn't. Even a conversation with no selectable choices needs to account for what the game is doing around it. [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations\|Accessibility design]] considers dialogue presentation, speaker identification and alternate ways to access information.

## Give each line a job

Dialogue can communicate character, clarify the current task, reveal information or change a relationship. A line can do several of those things. Don't make every character repeat the objective in the same voice.

| Line type | Example |
|---|---|
| Initial request | "The radio has power for one last transmission." |
| Question | "What happens if we contact the crew?" |
| Response | "They'll have our fault report. They can plan their next repair." |
| Reminder | "One transmission. The choice is yours." |
| Acknowledgment | "The settlement received the warning." |

The lines are original examples for [[Game Design/Narrative and Quest Design/Quest Design Practicum\|Last Transmission]]. They communicate immediate consequences without claiming that a distant settlement was saved.

## Design conversation state

Define when a conversation is available, what options appear, what choices change and how the interaction ends. A response that records a fact needs an observable effect or a reason to persist.

If the player leaves mid-conversation, decide whether the line resumes, restarts or is skipped. If it conveys required information, provide a reliable way to retrieve it. In a multiplayer game, determine who controls the conversation and what other players see.

Barks are short situational lines, such as a guard reacting to a noise. Define their eligibility, repetition and interruption rules. If a bark conflicts with a required objective line, establish a priority.

## Write for the actual interface

Short option labels can help players scan choices, but the label should communicate what the character will say or do. A neutral-looking option shouldn't unexpectedly insult someone unless that surprise is intentional and appropriate to the premise.

Coordinate with writing, localization, audio, cinematics and UI. Longer translations may affect line breaks and timing. Subtitles, speaker identification and persistent objectives should provide access to information that matters. See [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing\|accessibility]].

## Exercise

Write a four-option conversation with one information choice, one expressive choice, one action that changes state and one exit. Specify the conditions, exact effects and repeated-use behavior. Run it in both normal and unexpected order. Remove a line that repeats information without serving the character or task.

## Further reading

- Steve Ince, *Writing for Video Games* (2006).
- inkle, *Writing with Ink* and *Running Your Ink*.

[[Game Design/AI and NPC Behavior Design/Social NPCs and Relationships\|Social NPCs and relationships]] explores the facts, relationships and availability that can inform dialogue selection.
