---
{"dg-publish":true,"permalink":"/game-design/narrative-and-quest-design/dialogue-design/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working notes on designing dialogue as an interaction.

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

The lines are original examples for [[Game Design/Narrative and Quest Design/Quest Design Practice Exercise\|Last Transmission]]. They communicate immediate consequences without claiming that a distant settlement was saved.

## Design conversation state

Define when a conversation is available, what options appear, what choices change and how the interaction ends. A response that records a fact needs an observable effect or a reason to persist.

If the player leaves mid-conversation, decide whether the line resumes, restarts or is skipped. If it conveys required information, provide a reliable way to retrieve it. In a multiplayer game, determine who controls the conversation and what other players see.

Barks are short situational lines, such as a guard reacting to a noise. Define their eligibility, repetition and interruption rules. If a bark conflicts with a required objective line, establish a priority.

### Define when a choice stops being available

Imagine a conversation offering to reserve a single workshop slot. The player opens the menu while the slot is available. Before selecting the option, another agent obtains the reservation. The menu was correct when opened, but the underlying condition has changed.

There are several reasonable presentation policies. The option can become unavailable while the menu is open, the selection can be rejected with a clear explanation, or the conversation can hold an explicit temporary reservation. The last approach changes the world rules and may prevent other characters from using the workshop while the player considers the choice.

```mermaid
flowchart TD
    A[Display available choice] --> B[Player selects]
    B --> C{Still eligible?}
    C -->|Yes| D[Commit and acknowledge]
    C -->|No| E[Explain changed condition]
    E --> F[Refresh choices]
```

Use the diagram for a revalidation policy, not as a universal dialogue implementation. If accepting the choice spends a resource, no spend should occur when eligibility fails.

Test opening the conversation, losing eligibility, selecting the old option and returning later. Include input shortcuts and supported accessibility modes that might activate a choice without moving a visible selection cursor. The important requirement is that the committed action agrees with the current state.

A writer can provide the appropriate changed-condition response. Engineering and UI determine how to update choices and report rejection. The narrative designer establishes what the interaction means and which outcomes are permitted.

## Write for the actual interface

Short option labels can help players scan choices, but the label should communicate what the character will say or do. A neutral-looking option shouldn't unexpectedly insult someone unless that surprise is intentional and appropriate to the premise.

Coordinate with writing, localization, audio, cinematics and UI. Longer translations may affect line breaks and timing. Subtitles, speaker identification and persistent objectives should provide access to information that matters. See [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing\|accessibility]].

## Exercise

Write a four-option conversation with one information choice, one expressive choice, one action that changes state and one exit. Specify the conditions, exact effects and repeated-use behavior. Run it in both normal and unexpected order. Remove a line that repeats information without serving the character or task.

## Establish who owns the conversation

A player enters a conversation, asks about a fault and walks away while the reply is playing. If that reply carries a required fact, don't assume that starting its audio means the player has received it. Define when the fact becomes available and how they can retrieve it.

| Event | Possible policy |
|---|---|
| Question selected | Record selection, begin response. |
| Required information delivered | Set the relevant knowledge flag. |
| Player leaves before delivery | Stop the response and permit retrieval. |
| Player returns after delivery | Offer a shorter reminder. |
| Quest resolves during dialogue | Re-evaluate available lines at a safe interruption point. |

The point of delivery might be a particular line, a journal entry, an animation or another reliable interaction. Avoid tying the fact to the end of an audio asset if a muted or skipped version of the conversation must also support it.

Inkle's developer article [*Autocut!*](https://www.inklestudios.com/highland/2023/05/11/autocut-for-responsive) (2023) describes interruptible dialogue that responds to the player moving away during a conversation. It's a useful example of treating exit behavior as part of the interaction rather than assuming every line will finish playing.[^autocut]

## Write options according to their effect

A conversational question, an expressive response and a state-changing commitment should not appear interchangeable if the differences matter. "Ask about the cell" shouldn't spend the cell. "Send the message" should communicate the irreversible action.

When the player reopens the conversation, show what's still available based on the current state. Use [[Game Design/Narrative and Quest Design/Narrative Agency and Meaningful Choices\|agency]] and [[Game Design/Narrative and Quest Design/Objective Design and Communication\|objective communication]] to establish which facts must remain available outside the conversation.

[^autocut]: inkle, [*Autocut!*](https://www.inklestudios.com/highland/2023/05/11/autocut-for-responsive) (2023), developer article about responsive dialogue interruption in Highland.

## Exercise: recheck an offer when the world changes

A merchant offers a ferry ticket for five coins. While the conversation remains open, another purchase reduces the player's balance to four. Alternatively, the ferry departs before the player accepts.

An available dialogue option at the time of display is not necessarily a reserved transaction. Define whether the offer guarantees a price, reserves capacity or merely describes current availability.

```mermaid
flowchart TD
    A["Show offer"] --> B["Player accepts"]
    B --> C{"Offer still valid?"}
    C -->|"Yes"| D["Commit ticket and payment"]
    C -->|"No"| E["Explain changed condition"]
    E --> F["Refresh available options"]
```

Test both invalidation cases without charging the player. If the offer is intentionally reserved, test its expiration and release instead. Keep the wording consistent with the actual guarantee.

For translation-sensitive dialogue timing and rule meaning, see [[Game Design/Game UX UI and Accessibility Design/Localization-Aware Game Design|Localization-Aware Game Design]].

## Further reading

- Steve Ince, [*Writing for Video Games*](https://www.bloomsbury.com/us/writing-for-video-games-9780713677614/) (2006).
- inkle, [*Writing with Ink*](https://github.com/inkle/ink/blob/master/Documentation/WritingWithInk.md) and [*Running Your Ink*](https://github.com/inkle/ink/blob/master/Documentation/RunningYourInk.md).

[[Game Design/AI and NPC Behavior Design/Social NPCs and Relationships\|Social NPCs and relationships]] explores the facts, relationships and availability that can inform dialogue selection.

## Separate a line being selected from a fact being delivered

A dispatcher can tell the player the location of a replacement fuse. The conversation has three stages: introduction, location information and closing remarks. The player may leave after any stage. The location fact becomes available when the location information is delivered through the supported presentation, and a persistent journal entry is then created.

| Last stage delivered | Location recorded? | Return interaction |
|---|---|---|
| Introduction | No | Offer the location information again |
| Location information | Yes | Offer a reminder if requested |
| Closing remarks | Yes | Offer a reminder if requested |

Selecting the original question does not establish that the location was communicated. Similarly, requiring the closing remarks to finish before recording information can make the journal disagree with something the player has already learned.

Define how skipping works. In this fixture, skipping directly past the location line creates the same journal entry, making the required information retrievable without forcing the player to listen to the performance. Leaving before the information is delivered does not create that entry.

Test interruption before delivery, after delivery and during closing remarks. Also test skipping and reopening the conversation. The location record should be created at most once. The player must retain access to the information when it is required by progression.

A recorded fact establishes availability, not comprehension. A player may still misunderstand the location. Test that separately instead of assuming the journal flag proves the dialogue was understood.

Use [[Game Design/Narrative and Quest Design/Objective Design and Communication|objective communication]] and [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations|accessible presentation]] to establish equivalent information delivery.
