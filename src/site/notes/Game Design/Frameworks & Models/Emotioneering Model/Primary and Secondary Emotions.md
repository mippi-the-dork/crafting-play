---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/emotioneering-model/primary-and-secondary-emotions/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This is a working Crafting Play emotional design guide connected to Emotioneering. It isn't a claim that these are Freeman's original techniques.

When you write an emotional objective for a game, it helps to be more specific than "make the player feel something." Fear of an approaching enemy is different from guilt about leaving a friend behind. Both might happen during the same encounter, and they require different design work.

Primary and secondary emotions are useful terms for discussing these differences, but psychologists don't all use them in the same way. Basic emotion theories, such as Paul Ekman's work, propose a set of basic emotions. Other approaches, including Lisa Feldman Barrett's theory of constructed emotion, offer different accounts of how emotional experiences arise. Don't treat the categories on this page as a universally agreed map of human emotion.

For our purposes, primary emotions are broad emotional categories, while secondary or more complex emotions often depend heavily on the person's interpretation, relationships, goals or social context. In some psychological approaches, a secondary emotion specifically means an emotional reaction to another emotion, such as shame about having been afraid. That's a narrower use of the term than the design shorthand used here.

## Primary emotions

A familiar basic emotion classification includes happiness, sadness, fear, anger, surprise and disgust. These aren't the only emotions players experience, and different theories use different lists. Excitement, for example, is useful when describing a game experience but isn't interchangeable with surprise or one of the six categories in that classification.

| Emotion | Possible gameplay situation | What to pay attention to |
| --- | --- | --- |
| Happiness or joy | Finding a beautiful vista, succeeding with a friend or completing a difficult task. | Did the player value the moment, or were they simply glad it ended? |
| Fear | Hearing an unknown creature approach while supplies are low. | Does uncertainty create tension, or does unclear feedback create confusion? |
| Sadness | Returning to an empty home after losing a companion. | Did the player have a reason to care about what was lost? |
| Anger | Being betrayed by a trusted character. | Is the anger directed toward the intended situation or toward unfair rules? |
| Surprise | Discovering an unexpected change in a familiar room. | Does the change make sense in retrospect? |
| Disgust | Encountering an unsettling creature or disturbing environment. | Do presentation and content options suit the intended audience? |

These examples are possible responses, not guaranteed triggers. Players bring different experiences, cultural backgrounds and preferences to a game. A threat that frightens one player can make another laugh. Give people room to react differently.

Games such as Resident Evil and Amnesia: The Dark Descent use threats, vulnerability and uncertainty to create conditions for fear. Exploration and discovery in The Legend of Zelda: Breath of the Wild can bring joy and excitement. Life is Strange presents loss and interpersonal conflict that can evoke sadness. These are interpretations of the designs, not reports of universal reactions.

## Secondary and more complex emotions

A team's emotional objectives often become more actionable when they describe the meaning of a situation to the player, rather than just its broad emotional tone.

| Experience | Situation that can support it | Design opportunity |
| --- | --- | --- |
| Relief | Narrowly avoiding a threat. | Establish a credible threat, then give the player a readable point of safety. |
| Pride or triumph | Completing a challenge through one's own effort. | Preserve a link between the player's decisions and the outcome. |
| Regret | Realizing a choice had an unwanted consequence. | Make consequences meaningful and give the player a reason to have chosen differently. |
| Guilt | Believing one's own decision harmed someone. | Establish attachment and responsibility rather than relying on a guilt-inducing cutscene alone. |
| Amusement | A situation plays out in an unexpectedly funny way. | Use timing, contrast, character behavior and systemic interactions. |
| Awe | Discovering something that exceeds expectations or one's sense of scale. | Control what the player knows before the reveal and how they encounter it. |

These aren't recipes for mixing basic emotions. Relief doesn't always follow fear, and regret isn't simply sadness with another emotion added. Context is doing much of the work.

A close match in competitive multiplayer can create excitement, pride and relief through play alone. Branching choices in The Witcher series can create opportunities for regret. Undertale uses character interactions, subverted expectations and humor to create amusement. None of these experiences requires a cutscene.

## Why the distinction helps designers

A broad objective sets the tone. A more specific objective helps us construct a moment.

Imagine an encounter where a player loses a companion. If the objective is sadness, the team might focus on music, acting and a quiet departure. If the objective is regret about the player's choice, the encounter also needs a decision, an understandable reason for choosing it and a consequence that connects the two. That's a gameplay requirement, not just a writing note.

A character may feel sadness while the player feels anger, curiosity or relief. Write down whose emotion you're discussing. Jonathan Frome's [*Eight Ways Videogames Generate Emotion*](https://dl.digra.org/index.php/dl/article/view/325) (2007) offers a useful distinction between emotional responses arising from the game as a game, narrative, simulation and crafted artwork. It also considers different roles the player occupies. You can care about a character's loss while enjoying solving the encounter around it.

Different emotions can coexist. Mekler and colleagues' 2016 workshop paper explores the design of emotional complexity through positive and negative affect. An experience doesn't have to feel pleasant at every moment to be worthwhile.

Consider the player's interpretation, their relationship to the characters, the meaning of choices, and the emotional pacing across encounters. See [[Game Design/Frameworks & Models/Emotioneering Model/Identifying Core Emotions\|Identifying Core Emotions]] for defining objectives, [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Journey Mapping\|Emotional Journey Mapping]] for planning their progression, and [[Game Design/Frameworks & Models/Emotioneering Model/Forging Emotional Bonds - Player Empathy and Connection\|Forging Emotional Bonds - Player Empathy and Connection]] for building investment.

## Testing the emotional objective

- [ ] Establish what the player needs to know or care about before the moment occurs.
- [ ] Make a prototype that includes the decision, interaction or context responsible for the intended feeling.
- [ ] Observe what players do. Ask afterward what they felt and which moment contributed to it before naming the intended emotion.
- [ ] Look for unintended reactions. Frustration with the controls, for instance, can spoil a scene intended to evoke grief.
- [ ] Adjust the context, mechanics, presentation or pacing rather than assuming stronger music or brighter effects will solve the problem.

No single measurement gives us direct access to what someone feels. Use a combination of observation and voluntary player feedback, and compare the result with the objective in [[Game Design/Frameworks & Models/Emotioneering Model/Defining Emotional Objectives in Game Design\|Defining Emotional Objectives in Game Design]].

## Record mixed reactions separately

The 2016 workshop paper by Mekler, Rank, Steinemann, Birk and Iacovides discusses positive and negative affect together as a design topic. It's a workshop proposal, not a controlled study establishing how to produce a particular emotional response.

A player might report relief at getting through an encounter, disappointment at losing a companion and pride in a difficult decision. Don't average these into a single satisfaction number. Ask which part of the encounter each reaction refers to. If relief came from the fight ending because the controls felt awkward, that isn't necessarily the relief the story was aiming for.

Use [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|the measurement plan]] to record reports alongside the actions and game states that preceded them.

## Give the same action a different meaning

Imagine a player closes a gate as someone is approaching. In one version, the person behind them deliberately asked the player to secure the gate. In another, the player mistakenly believes that person is already inside. The input, animation and gate state are identical.

| Situation | Possible reported feeling |
|---|---|
| The player fulfills a request and stops a threat. | Relief, pride |
| The player realizes they left someone behind. | Regret, concern |
| The player never noticed the approaching character. | Indifference or confusion |

These are possible interpretations, not predictions. Ask what the player believed was happening at the moment they closed the gate, then what they felt when they saw the result. The first question establishes the context for the second.

An emotional objective can name one intended feeling and still make room for other responses. If the intended feeling depends on a mistaken belief, investigate whether the mistake is earned by the fiction or caused by unclear interaction information.


## Keep the emotional label separate from the evidence

A fictional expedition ends with the player abandoning a valuable cargo crate to save a companion. Three participants give different accounts.

| Report | What the report establishes | What remains unknown |
|---|---|---|
| I was afraid we would not make it. | Reported fear about escape | Whether the companion contributed to that feeling |
| I felt proud that I chose to help. | Reported pride associated with the choice | Whether the same result without a choice would feel similar |
| I was relieved but annoyed about the cargo. | Two reported reactions | Which consequence mattered more, if either |

Do not assign every response to a fixed primary or secondary category before examining the context. The distinction is a design vocabulary, not a diagnostic instrument. Record the participant's wording first, then document any interpretation separately.

Compare an optional rescue with an otherwise equivalent required rescue if you want to investigate the role of choice. Keep the cost and outcome comparable and ask what the decision meant to the participant. Use [[Game Design/Frameworks & Models/Emotioneering Model/Prioritizing Player Agency|player agency]] to specify the difference between versions and [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics|success metrics]] to keep reported emotion separate from completion behavior.

## Further reading

- Ekman, Paul. [*An Argument for Basic Emotions*](https://doi.org/10.1080/02699939208411068). Cognition and Emotion, 1992.
- Barrett, Lisa Feldman. [*The Theory of Constructed Emotion: An Active Inference Account of Interoception and Categorization*](https://pubmed.ncbi.nlm.nih.gov/27798257/). Social Cognitive and Affective Neuroscience, 2017.
- Frome, Jonathan. [*Eight Ways Videogames Generate Emotion*](https://dl.digra.org/index.php/dl/article/view/325). DiGRA, 2007.
- Mekler, Elisa D., Stefan Rank, Sharon T. Steinemann, Max Valentin Birk and Ioanna Iacovides. [*Designing for Emotional Complexity in Games: The Interplay of Positive and Negative Affect*](https://doi.org/10.1145/2968120.2968126). CHI PLAY workshop paper, 2016.
