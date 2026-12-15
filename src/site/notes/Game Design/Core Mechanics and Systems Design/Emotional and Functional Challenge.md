---
{"dg-publish":true,"permalink":"/game-design/core-mechanics-and-systems-design/emotional-and-functional-challenge/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on separating the work of performing an action from the work of interpreting a difficult situation.

A puzzle asks the player to find a way to open a gate. A story asks whether the player should open that gate at all. You can make either problem harder without changing the other.

Tom Cole, Paul Cairns and Marco Gillies examined the language of critics' reviews of core and avant-garde games in their 2015 paper [*Emotional and Functional Challenge in Core and Avant-garde Games*](https://gala.gre.ac.uk/id/eprint/36658/). They proposed a distinction between functional challenge, such as overcoming an obstacle through dexterity or strategy, and emotional challenge, such as engaging with difficult subject matter or ambiguous events. Their study examined reviews, not controlled tests of how individuals respond to difficulty. Treat the distinction as a design question, not a rule that these two experiences always compete.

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

The mechanic can board with either the partner or the operator, with assistance from the rescue worker. The partner won't board unless the mechanic is also boarding. The player can offer to escort anyone remaining to the shelter, which has room for all three, or wait for another report. For the A/B comparison, start both at the final boarding decision and hold the wait option fixed before the trial. Make the consequences of waiting clear to the player. Don't imply that a choice is reversible if the ferry immediately leaves.

Build three versions of the same encounter.

| Version | Functional demand | Emotional demand |
| --- | --- | --- |
| A | Select two people with a simple interaction. | Interpret the needs and uncertain rescue situation. |
| B | Escort people to the ferry while managing a closing boarding window. | Same character circumstances as A, with the possibility of an execution failure. |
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

## Separate the intended choice from the result delivered

In Last Ferry, the available pairs are the mechanic and partner, or the mechanic and operator. The operator and partner alone are not a valid pair because the partner refuses to board without the mechanic. Tell the player about that refusal before they commit. Both valid pairs leave one person on the dock.

Record the player's intended pair before testing version B. If they chose the mechanic and partner but missed the boarding window, record the execution failure separately from the choice. A shorter interaction with an accessible input method may preserve the intended judgment without producing the same execution demand.

For version C, choose a specific information change for the test, such as confirmation that the next ferry has two spare seats and a known arrival time. Keep the shelter, boarding rules and character needs the same. Don't promise the remaining person's safety unless the scenario actually guarantees it.

Ask which responsibility the player prioritized and what they believed would happen to those remaining. A designer can't infer an emotional response just from who boarded. See [[Game Design/Playtesting Iteration and Evidence/Player Interviews and Feedback|player interviews]] for ways to ask without suggesting a preferred answer.


## Preserve the emotional question while changing the execution demand

For a related analytical lens, see [[Game Design/Frameworks & Models/6-11 Framework/6-11 Framework\|6-11 Framework]]. Distinguish the emotion a challenge is intended to evoke from the functional demands used to create it. The framework is a way to frame the question, not a substitute for testing the feature.

A game asks the player to decide which of two damaged machines to repair before a facility loses power. One machine supports a familiar character; the other protects a larger group of strangers. The designer intends the choice to create uncertainty about responsibility.

Suppose the repair also requires a demanding timed input sequence. A player may fail to execute the chosen repair despite making a deliberate decision.

| Source of difficulty | Evidence to investigate |
|---|---|
| Choosing whom to help | The player's reasoning and interpretation of consequences |
| Performing the repair | Execution errors and timing demands |
| Understanding the result | Whether the game communicates which repair succeeded |

An accommodation that simplifies the input sequence can preserve the emotional decision if it leaves the choice and its consequences intact. That doesn't mean all functional challenges are incidental. The intended experience might deliberately involve acting under pressure, in which case the team should investigate how to support that experience across access needs.

Build a test condition where the repair execution is reliable and compare it with the timed version. Ask players what they believed they were deciding, rather than grading their choice as morally correct or incorrect.

A player who expresses little emotion may still have engaged with the decision. Don't infer the intensity or nature of an emotional response solely from the selected outcome.

See [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations|accessibility design]] and [[Game Design/Playtesting Iteration and Evidence/Player Interviews and Feedback|player interviews]].

For changing the functional demands while retaining intended decisions, see [[Game Design/Core Mechanics and Systems Design/Difficulty Settings and Adaptive Challenge|Difficulty Settings and Adaptive Challenge]].

## Further reading

- Cole, Tom, Paul Cairns and Marco Gillies. [*Emotional and Functional Challenge in Core and Avant-garde Games*](https://gala.gre.ac.uk/id/eprint/36658/). CHI PLAY, 2015, Discussion and Future Work.
- Mekler, Elisa, Stefan Rank, Sharon Steinemann, Max Birk and Ioanna Iacovides. [*Designing for Emotional Complexity in Games: The Interplay of Positive and Negative Affect*](https://eprints.whiterose.ac.uk/id/eprint/130555/). CHI PLAY workshop paper, 2016.

## Test the information boundary of a difficult decision

Return to Last Ferry. The operator's ability to guide a later rescue crew may affect the player's judgment, but it only becomes a usable consideration if the player knows about it before committing.

Compare three fictional presentations of the same boarding decision.

| Condition | Information available |
|---|---|
| Before choice | Operator explains their role before boarding |
| After choice | Role is revealed after departure is committed |
| Unclear | Role is mentioned but its relevance is ambiguous |

Hold the two valid boarding pairs, shelter, boarding capacity and execution requirements constant. The difference is the timing and clarity of one piece of information.

In the first condition the player can deliberately consider the operator's role. In the second, the revelation may change how they interpret the consequence, but it cannot inform the earlier decision. In the third, investigate what the player actually understood instead of assuming the information was communicated successfully.

This is not a recommendation to remove uncertainty. A design may deliberately ask the player to decide without knowing everything. Distinguish uncertainty that belongs to the situation from missing communication that prevents the player from understanding the available choice.

Record the intended boarding pair, the facts the player recalls before committing, and their interpretation after the outcome. Don't use the selected pair as a proxy for compassion, moral reasoning or emotional intensity.

For a separate test, hold information constant and vary the boarding interaction's execution demand. Mixing both changes in one comparison makes it harder to explain why players respond differently.

Use [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding|understanding tests]] and [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration|controlled iteration]] to distinguish these questions.
