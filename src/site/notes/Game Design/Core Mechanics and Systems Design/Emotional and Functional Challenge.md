---
{"dg-publish":true,"permalink":"/game-design/core-mechanics-and-systems-design/emotional-and-functional-challenge/","dg-note-properties":{}}
---

> **Status: Under Review.** A working chapter on separating the work of performing an action from the work of interpreting a difficult situation.

A puzzle asks the player to find a way to open a gate. A story asks whether the player should open that gate at all. You can make either problem harder without changing the other.

Tom Cole, Paul Cairns and Marco Gillies examined the language of critics' reviews of core and avant-garde games in their 2015 paper *Emotional and Functional Challenge in Core and Avant-garde Games*. They proposed a distinction between functional challenge, such as overcoming an obstacle through dexterity or strategy, and emotional challenge, such as engaging with difficult subject matter or ambiguous events. Their study examined reviews, not controlled tests of how individuals respond to difficulty. Treat the distinction as a design question, not a rule that these two experiences always compete.

## Identify what makes the task hard

| Type of challenge | Example | What you could change |
| --- | --- | --- |
| Execution | Crossing a moving platform | Timing window, movement speed, input assistance |
| Reasoning | Finding which circuit powers a door | Available clues, number of dependencies, feedback |
| Strategic | Choosing which supplies to spend | Costs, alternatives, scarcity, future consequences |
| Emotional | Deciding whether to leave a character behind | Relationship, conflicting responsibilities, context |

The first three are examples of functional challenge. Execution, reasoning and strategy are Crafting Play planning categories used here to make the distinction useful in production.

Sometimes it's appropriate to make an action fairly easy. If the hard part is choosing whether to seal an airlock, a timing minigame might compete with the decision rather than supporting it. In another game, physically struggling to keep the airlock open could be the very thing that makes the decision matter.

## Worked example: Last Ferry

This is a fictional exercise. A rescue worker controls a ferry with room for two more people. Three people are waiting on the dock.

- An injured mechanic needs treatment and can't walk unaided.
- The mechanic's partner refuses to leave without them.
- The harbor operator can guide the next rescue crew but needs somewhere safe to wait.

The radio says that a second ferry may arrive, but there's no confirmed time. There is also a marked shelter on the dock, with a clear route from the waiting area.

The player can choose a pair, offer to move the remaining person to the shelter or wait for another report. Make the consequences of waiting clear to the player. Don't imply that a choice is reversible if the ferry immediately leaves.

Build three versions of the same encounter.

| Version | Functional demand | Emotional demand |
| --- | --- | --- |
| A | Select two people with a simple interaction. | Interpret the needs and uncertain rescue situation. |
| B | Escort people to the ferry while managing a closing boarding window. | Same situation as A. |
| C | Use the simple interaction from A. | Receive confirmed information about the next ferry and its capacity before choosing. |

A and B let you investigate whether the extra task changes how the player approaches the decision. A and C examine the role of uncertainty. Keep the character information and interface consistent where possible.

Don't interpret a player choosing the quickest pair as proof that they didn't care. They might have misunderstood the shelter, the time pressure or who could board. Ask what information they used and which alternatives they considered.

## Test the decision without grading the player

Give players room to express why they chose an option. If you want a difficult judgment rather than a puzzle with one correct solution, avoid revealing a hidden morality score as the only result. Show what happens to the people involved instead.

Look for three different failures:

- The player can't operate the interaction or find the available options.
- The player knows the options but can't make sense of the consequences because important facts were never communicated.
- The player understands the situation but has no reason to care about it.

The responses differ. Fix the input or signifiers in the first case. Repair the information in the second. In the third, build the relationship and establish the situation earlier. Don't increase the difficulty of the boarding mechanic to compensate for all three.

See [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs\|meaningful decisions and trade-offs]] for designing choices, [[Game Design/Frameworks & Models/Emotioneering Model/Defining Emotional Objectives in Game Design\|emotional objectives]] for establishing the intended experience and [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|emotional design evaluation]] for planning evidence. [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations\|Accessibility design]] helps distinguish access barriers from the intended task.

## Further reading

- Cole, Tom, Paul Cairns and Marco Gillies. *Emotional and Functional Challenge in Core and Avant-garde Games*. CHI PLAY, 2015, Discussion and Future Work.
- Mekler, Elisa, Stefan Rank, Sharon Steinemann and Ioanna Iacovides. *Designing for Emotional Complexity in Games: The Interplay of Positive and Negative Affect*. CHI PLAY workshop paper, 2016.
