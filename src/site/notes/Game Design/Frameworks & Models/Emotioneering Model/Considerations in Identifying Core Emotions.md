---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/emotioneering-model/considerations-in-identifying-core-emotions/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This is a working Crafting Play emotional design guide connected to Emotioneering. It isn't a claim that these are Freeman's original techniques.

Choosing an emotional target is part of designing a player experience. Before committing to it, ask whether the game can actually provide the conditions for that experience, and whether the target makes sense for the people playing it.

## Core considerations

| Consideration | What to investigate |
| --- | --- |
| Player perspective | What does the player know, want and care about at this moment? |
| Narrative context | What relationships or events give meaning to the situation? |
| Culture and individual experience | Could a symbol, character, gesture or story be interpreted differently? |
| Gameplay and genre | Does the activity support the intended feeling, or work against it? |
| External context | How might fatigue, interruptions, prior experience, platform, accessibility or social circumstances affect play? |

In The Last of Us, survival, loss and character relationships provide contexts where grief and fear can arise. Look at the relationship between the activities players perform and the situations the story presents. In Okami, Japanese folklore provides part of the basis for the world and its presentation. Recognizing those references may change the experience, but don't assume every player from a particular culture interprets them the same way.

In Life is Strange, character relationships and difficult choices provide opportunities for empathy. Test whether players understand what matters to the characters before asking them to make a consequential choice.

## Examples of emotional objectives

These examples are interpretations of the games, not developer statements or measured emotional results.

| Game | Possible emotional objective | Design elements to study |
| --- | --- | --- |
| Journey (Thatgamecompany) | Wonder, vulnerability and companionship. | Scale, music, movement, anonymous encounters with another traveler and periods of separation. |
| Uncharted 4: A Thief's End (Naughty Dog) | Excitement, attachment and uncertainty about relationships. | Traversal, spectacle, shared action and conversations between characters. |
| Firewatch (Campo Santo) | Isolation, curiosity and concern. | Remote surroundings, radio communication and information revealed through exploration. |
| To the Moon (Freebird Games) | Sadness, tenderness and reflection. | Revisiting memories and changing the meaning of events through narrative context. |
| Life is Strange: Before the Storm (Deck Nine) | Attachment, uncertainty and conflict. | Character interaction, dialogue choices and developing relationships. |

Notice how many of these experiences depend on something that happened earlier. A companion's absence only matters if the player had reason to notice and value their presence. An emotional objective for a later scene often creates a requirement for much earlier content.

## Empathy, theme and evidence

Define what gives the player a reason to care. Don't rely on the assumption that an emotional speech automatically establishes attachment. A small sequence in which a companion helps someone, reacts to a player's decision or shares an ordinary moment can give later events meaning.

The fantasy exploration in The Elder Scrolls V: Skyrim provides a context where discovery and curiosity fit the activities players perform. Use [[Game Design/Frameworks & Models/Emotioneering Model/Genre-specific Emotions\|Genre-specific Emotions]] and [[Game Design/Frameworks & Models/Emotioneering Model/Thematic Consistency\|Thematic Consistency]] to think through the ways genre expectations support or conflict with an emotional target.

Metrics can help, but be specific about what they represent. In Undertale, the player's choices can change encounters and story outcomes. Those choices would be useful contextual data in a study of the player's experience, but observing a choice alone doesn't establish how the player felt. A player may spare a character out of empathy, curiosity, a mechanical goal or prior knowledge.

Record behavior, self-reported emotion and the relevant game state separately. Ask about emotional intensity or duration when appropriate, but don't infer either from playtime or a facial expression alone. See [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|Defining Success Metrics]].

## Revisit the objective as the game changes

Narrative context, the player's understanding and the systems available to them change over time. An early enemy that feels threatening may become familiar once players learn how it works. That's often appropriate. But if the design still depends on fear, the encounter may need a different source of uncertainty, or the emotional objective needs to change.

Write down what you learned in playtests and what the next build will change. Check interpretations across different players, including people with different accessibility needs and familiarity with the genre. Use [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Journey Mapping\|Emotional Journey Mapping]] to track changes across the experience instead of trying to maximize emotional intensity in every scene.

A playtest might reveal that an intended feeling is no longer the most useful goal. Suppose the first encounter teaches how a creature reacts to light, while subsequent encounters give the player more ways to use that knowledge. The first may support unease and the later encounters may support confidence. If both are required to produce fear, the designer may end up invalidating what players learned.

Record the revised objective alongside the original and identify what changed in the player's knowledge or abilities. The [[Game Design/Frameworks & Models/Emotioneering Model/Identifying Core Emotions\|core emotions chapter]] describes the working vocabulary. This chapter is concerned with the conditions that make the objective appropriate to a particular game and stage of play.

## Check whether the situation supports the intended feeling

Imagine you want players to feel relief after crossing a dangerous flooded station. The timer, audio and rising water suggest urgency. But an experienced player knows the layout so well that the crossing becomes routine. A new player may spend most of the encounter trying to understand the controls.

| Player report | Plausible explanation | Next investigation |
|---|---|---|
| "I was worried about the survivor." | The stakes mattered to them. | Ask what they were trying to protect. |
| "I was stressed about the controls." | Input uncertainty competed with the intended threat. | Observe interaction attempts and rejected actions. |
| "I knew I had plenty of time." | Prior knowledge reduced uncertainty. | Compare the first visit with a repeat visit. |
| "I didn't really care." | The consequence or relationship lacked meaning. | Examine prior context before increasing the timer pressure. |

These explanations are hypotheses, not classifications of players. A single person can experience several of them at once.

Don't try to make every return visit feel exactly like the first. The same hazard can provide fear during a first encounter, confidence on a second and satisfaction after mastering a more demanding variant. Decide whether that change supports the game's intended experience.

Use [[Game Design/Frameworks & Models/6-11 Framework/6-11 Framework\|the 6-11 Framework]] to explore different motivations, and [[Game Design/Playtesting Iteration and Evidence/Player Interviews and Feedback\|player interviews]] to test whether the player's own account supports your interpretation. The [[Game Design/Frameworks & Models/Frameworks and Models#Floodline Rescue\|Floodline Rescue example]] gives you a small scenario for comparing those lenses.


## Check the preconditions before changing the intensity

A fictional evacuation encounter is intended to create concern for an injured guide. The team proposes reducing the available time from 24 seconds to 18. Before approving that change, establish which conditions the intended concern depends on.

| Condition | Question to investigate |
|---|---|
| Recognition | Does the player know who needs help? |
| Consequence | Do they understand what happens if they leave? |
| Agency | Do they believe they can influence the outcome? |
| Personal significance | Does the relationship or situation matter to them? |

If the player never notices the guide, a shorter deadline may increase pressure without addressing the missing relationship. If they already care but believe rescue is impossible, the useful change might be a readable route rather than a more generous timer.

Compare two builds that change only the visibility of the rescue opportunity. Record whether players notice it, how they interpret the situation and what they report afterward. Treat the conditions above as design hypotheses, not necessary conditions for every emotional response.

Use [[Game Design/Frameworks & Models/Emotioneering Model/Defining Emotional Objectives in Game Design|the emotional objective]] to decide what the encounter is meant to achieve and [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics|success metrics]] to distinguish the evidence for each explanation.
