---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/emotioneering-model/creating-detailed-personas/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This is a working guide to player research and persona development. The example profiles are fictional, not results from a real study.

A persona is a fictional but evidence-informed representation of a group of people whose needs, goals or circumstances matter to your game. It's not a character from the game, and it isn't just a demographic description or a player archetype with a name attached. [[Game Design/Playtesting Iteration and Evidence/Recruiting and Selecting Playtesters\|Recruiting players]] explains how to select participants based on relevant experience and needs.

Personas help the team remember who it is designing for when making decisions. For example, "make the tutorial accessible" is a broad instruction. A profile of a player returning to the game after a two-week break with limited time to play gives the team a specific situation to consider. Use [[Game Design/Frameworks & Models/DORK Model/Player-Centric Decision Making\|Player-Centric Decision Making]] when research challenges a feature the team already likes. A persona should inform the conversation, not settle it.

John Pruitt and Jonathan Grudin discuss personas as a way to bring qualitative and quantitative research into design decisions in [*Personas: Practice and Theory*](https://www.microsoft.com/en-us/research/wp-content/uploads/2017/03/pruitt-grudinold.pdf) (2003). A persona is useful because it brings evidence together, not because it sounds like a convincing fictional person.

## Building a persona

Use a persona to describe whose circumstances matter to a design decision. Use [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|success metrics]] to decide what evidence would support the intended experience. Neither replaces recruiting actual participants.

### Research and data collection

Start by identifying the decisions you need to make. Are you trying to understand why players skip optional combat, whether they follow a story or how they learn the controls?

Gather evidence from interviews, observations, surveys and appropriate gameplay data. Record the context of the study and how people were recruited. Include people who struggled, stopped playing or had different accessibility requirements when relevant.

Demographics such as age, occupation or gender can matter in particular research questions, but don't assume they predict play preferences. Avoid attaching irrelevant personal attributes to a persona just to make it feel real. Use only data the team needs and can handle responsibly.

### Identifying patterns and archetypes

Look for recurring goals, behavior and constraints. [[Game Design/Frameworks & Models/Emotioneering Model/Understanding Player Archetypes for Tailored Gaming Experiences\|Understanding Player Archetypes for Tailored Gaming Experiences]] offers a vocabulary for discussing these patterns, but don't force interview findings into predetermined categories.

For example, a fantasy RPG might attract someone who wants to understand its characters and another person who wants to explore at their own pace. Both could enjoy combat. A player with limited time may want a complex narrative, so a label like "core gamer" or "casual explorer" isn't enough.

### Creating the profile

Use a name or descriptive label that the team can remember. Keep the emphasis on the person's relationship with the game instead of increasing the length of their biography.

| Field | What it should capture |
| --- | --- |
| Primary goal | What the player wants to accomplish or experience. |
| Motivation | Why that goal matters to them. |
| Context | Session length, platform, interruptions and social circumstances where relevant. |
| Prior knowledge | Familiarity with the genre, controls or similar systems. |
| Preferences and constraints | Activities they seek, accessibility needs and practical barriers. |
| Pain points | Problems observed or reported in play. |
| Evidence | Research notes, sample limitations and supporting observations. |
| Design implications | A feature requirement or design question the team can test. |
| Confidence and review | What's established, what's speculative and when the profile was last reviewed. |

## Example persona: Sarah, the Story Seeker

Sarah is an illustrative profile for a narrative-heavy fantasy RPG. The details below are assumptions for a prototype, not research findings.

| Category | Example |
| --- | --- |
| Goal | Understand the characters and find out how their choices affect the story. |
| Motivation | Attachment, curiosity and exploring character relationships. |
| Playing context | Often plays in short sessions and sometimes returns after several days. |
| Prior knowledge | Familiar with dialogue-driven games, less practiced at real-time combat. |
| Pain point | Returns to a quest and can't remember why she's helping a character. |
| Desired experience | Can make a considered choice without needing an external guide. |
| Design implications | Provide a useful quest recap, clear dialogue context and recoverable save points. |
| Evidence status | Hypothesis. Recruit people with comparable goals and test the return-to-play experience. |

A second profile might be an Explorer who wants to find unexpected locations and has little interest in the quest tracker. Put both profiles through the same forest encounter and see whether the level gives them useful opportunities without requiring two incompatible designs.

## Empathy mapping

An empathy map organizes what you know about the player's experience. A useful way to structure one is around what a person says, does, thinks and feels. Be careful with the last two. You can observe an action or record a statement, but thoughts and feelings need to be reported or explicitly marked as inferences.

| Part of map | Example |
| --- | --- |
| Says | "I forgot why I agreed to this quest." |
| Does | Opens the journal, reads it, then returns to the wrong character. |
| Thinks (hypothesis) | May expect a recap that explains the character's motivation. |
| Feels (reported) | Says they feel confused, rather than curious about the quest. |
| Need | Recall enough context to make the next decision. |

This is separate from [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Journey Mapping\|Emotional Journey Mapping]], which looks at how the experience changes over time and across situations.

## Using personas in production

Designers can use personas to identify competing requirements. Narrative can use them to assess how much context a player needs. UX can use them when designing a return to play. Research can test the assumptions and help the team understand contradictory findings. Nobody should be expected to speak on behalf of a demographic they haven't studied.

- Keep the source and confidence of each claim attached to the profile.
- Include a range of relevant player circumstances, not just a fictional average person.
- Test the same scenario with multiple profiles rather than turning every profile into a separate feature set.
- Review the profiles when research, audience or scope changes.
- Retire or revise a hypothesis if new findings don't support it.

Use [[Game Design/Frameworks & Models/DORK Model/Aligning Player Expectations Through Iterative Prototyping\|Aligning Player Expectations Through Iterative Prototyping]] and [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|Defining Success Metrics]] to turn the decisions a persona informs into testable questions.

## Keep evidence attached to a persona

Pruitt and Grudin describe maintaining supporting documentation that links persona characteristics to research.[^persona] A short summary on a whiteboard can still be useful, provided the designers can look up what it's based on.

Imagine that you're investigating how players resume a quest after an absence. The following records are fictional.

| Persona statement | Supporting observation | Open question |
|---|---|---|
| Often returns in short sessions | Four participants described playing in 15-minute breaks | Is that typical of the intended audience? |
| Struggles to resume a multi-part quest | Three resumed at the wrong location | Was the log unclear or had the world changed? |
| Wants automatic reminders | No direct evidence | Would reminders help or become irritating? |

The third statement is a hypothesis, not a characteristic. Keep it separate until it can be tested.

### Copy-ready persona evidence record

```
Persona or working audience:
Design decision:
Relevant observed behavior:
Participant context and evidence:
What the player reported:
Assumption that remains untested:
Evidence that would change the profile:
```

If a profile no longer helps you make a decision, revise or retire it. See [[Game Design/Playtesting Iteration and Evidence/Recruiting and Selecting Playtesters\|recruiting playtesters]] and [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses#Write a testable prediction\|the prediction worksheet]].


## Use a persona to compare a decision, not prescribe a feature

Consider two fictional profiles used to review a return-to-play screen. One describes a player with short, interrupted sessions. The other describes someone who regularly returns after long absences. Both need to identify the next useful action, but the evidence for their preferred presentation is incomplete.

| Candidate | Potential benefit | Unresolved question |
|---|---|---|
| Resume button with current objective | Fast entry into play | Is enough context available? |
| Optional recap before resuming | Reconstructs prior events | Does it interrupt players who remember? |
| Mandatory recap | Consistent exposure | Does it create unnecessary friction? |

The profiles do not establish that any option is correct. They establish circumstances to include in a comparison. Recruit participants with those circumstances, test equivalent saved states and record whether they can explain their next action without coaching.

If both groups succeed with the optional recap, the design may not need separate feature sets. If one group fails, update the evidence record before adding new persona attributes.

Use [[Game Design/Frameworks & Models/Emotioneering Model/Exploring and Identifying Player Motivations and Goals|motivation and goals]] to distinguish the player's purpose from their circumstances and [[Game Design/Frameworks & Models/DORK Model/Player-Centric Decision Making|player-centric decision making]] to prioritize the observed problem.

## Further reading

- Pruitt, John and Jonathan Grudin. [*Personas: Practice and Theory*](https://www.microsoft.com/en-us/research/wp-content/uploads/2017/03/pruitt-grudinold.pdf). Designing for User Experiences, 2003.
- Cooper, Alan. *The Inmates Are Running the Asylum*. 1999.

[^persona]: John Pruitt and Jonathan Grudin (2003), [*Personas: Practice and Theory*](https://www.microsoft.com/en-us/research/wp-content/uploads/2017/03/pruitt-grudinold.pdf), Figure 1 and the accompanying discussion of supporting documentation, evidence links and follow-up visits.
