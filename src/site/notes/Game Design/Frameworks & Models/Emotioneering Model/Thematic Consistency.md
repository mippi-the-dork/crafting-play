---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/emotioneering-model/thematic-consistency/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This is an applied design guide for expressing theme through the game as a whole.

A game about loyalty can ask the player to help a friend at a cost to themselves. A game about exploitation can give the player a reason to question a system they've benefited from. The theme comes through in what the game asks players to consider, not just in what its characters say. [[Game Design/Level and Encounter Design/Environmental Storytelling\|Environmental storytelling]] explores how spatial evidence can support or contradict those themes. [[Game Design/Narrative and Quest Design/Narrative Design Fundamentals\|Narrative design fundamentals]] connects a theme to the actual activity, rules and consequences the player experiences.

Thematic consistency is the relationship between the ideas a game explores and the way its mechanics, story, setting, characters and presentation express those ideas. It doesn't require the game to have a clear moral, and it doesn't mean every action needs to carry a symbolic meaning.

## Theme, genre, tone and emotion

These terms describe different design concerns.

| Term | Question | Example |
| --- | --- | --- |
| Theme | What recurring idea or question does the game explore? | What do people owe each other when resources are scarce? |
| Setting | Where and under what circumstances does it take place? | A remote station suffering a prolonged power failure. |
| Genre | What patterns of play and expectations inform the experience? | Survival horror. |
| Tone | What attitude or quality does the presentation convey? | Bleak, intimate, occasionally hopeful. |
| Emotional objective | What feeling might a particular situation support? | Concern for a companion, tension when deciding whether to share supplies. |

Theme isn't another word for plot. A story about restoring power may explore trust or responsibility, depending on the circumstances, the characters and the decisions the player makes.

See [[Game Design/Frameworks & Models/Emotioneering Model/Genre-specific Emotions\|Genre-specific Emotions]] for the difference between genre conventions and emotional goals, and [[Game Design/Frameworks & Models/Emotioneering Model/Defining Emotional Objectives in Game Design\|Defining Emotional Objectives in Game Design]] for making an intended feeling specific enough to test.

## Articulating the theme

Write a question or a short statement that describes what the game explores. "Survival" is a broad topic. "How far will you go to protect someone when resources are running out?" gives the team a more useful direction.

| Design element | Ways to express that question |
| --- | --- |
| Character | A companion who has saved the player, but needs help later. |
| Resources | A limited supply that creates a real trade-off rather than a cosmetic choice. |
| Quest or encounter | A situation where the player can help, seek another solution or prioritize their own safety. |
| Consequences | Changes in the world and relationship that reflect what happened. |
| Presentation | Environmental evidence and performances that help communicate why the situation matters. |

This can give the team a shared direction without requiring every feature to explore the same question. A traversal mechanic might simply need to work reliably. If it does interact with the theme, make sure the relationship is intentional.

The [[Game Design/Frameworks & Models/Elemental Tetrad Model/Elemental Tetrad Model\|Elemental Tetrad Model]] can help look across mechanics, story, aesthetics and technology. [[Game Design/Frameworks & Models/Emotioneering Model/Consistency Across Design Elements - Crafting a Cohesive Emotional Experience\|Consistency Across Design Elements - Crafting a Cohesive Emotional Experience]] is useful when evaluating whether their implementation works together.

Consider a game about a community surviving a harsh winter. The theme isn't simply winter or survival. You might explore the tension between individual security and collective responsibility. The player's actions can express that through decisions about supplies, obligations and risk. The art direction can establish the scarcity of the setting, but the rules determine whether helping someone actually costs anything.

A different game in the same setting could explore independence instead. That game might reward preparation and personal resourcefulness. Neither is inherently a better theme. The choice helps the team determine which decisions should recur and what kinds of consequences should matter.

## Theme and tone can change

A game about loss doesn't need to be sad all the time. Humor, affection and ordinary routines can help establish what a player or character stands to lose. A game about heroism can include fear, doubt or failure without abandoning its theme.

Some games explore conflicting ideas rather than one clear message. If you want the player to question an action, the mechanics might make an action useful while the narrative exposes its cost. The contrast has to be meaningful in play, not just explained after the fact.

| Game | Possible thematic reading |
| --- | --- |
| The Last of Us (Naughty Dog) | Loss, survival, attachment and responsibility. Study the tension between protecting oneself and protecting someone else. |
| Red Dead Redemption 2 (Rockstar Games) | Loyalty, moral responsibility and a changing way of life. Study how relationships and the player's actions complicate those ideas. |
| Silent Hill | The horror setting and interpretation of events can support uncertainty, guilt or dread in particular entries. |
| Resident Evil | Threats, vulnerability and survival can provide a framework for tension, though the series' tone and mechanics vary across entries. |
| The Legend of Zelda | Exploration, responsibility and heroism recur across many entries, often through different activities and worlds. |

These are possible interpretations, not statements about every entry in a franchise or proof of a developer's intention.

## Working with genre expectations

A survival horror game gives players certain expectations about threats, resources and the ability to overcome danger. A fantasy adventure might emphasize exploration and growth. Those expectations don't dictate its theme.

You can use a familiar convention to develop an unfamiliar idea. A tactical game might ask players to consider the consequences of their orders rather than treating victory as the only measure of success. An adventure game might explore responsibility through a character who depends on the player's discoveries.

If the design deliberately breaks a convention, consider what expectation the player needs to bring to the moment and what new understanding replaces it. See [[Game Design/Genre Dissection/The Convention Subversion Framework\|The Convention Subversion Framework]] and [[Game Design/Frameworks & Models/DORK Model/Navigating Genre Conventions\|Navigating Genre Conventions]].

## Reviewing theme in production

Agree on the main ideas in an early design workshop, then examine a representative playable sequence together. Narrative, level design, gameplay, art and audio each contribute different parts of the experience. Don't make any one discipline responsible for resolving an inconsistency created elsewhere.

Ask what the player is repeatedly encouraged to do. Compare that with the ideas the game explores. Check which consequences are visible and which require an explanation. When players interpret the situation differently from the team, establish whether the interpretation is supported by the game or caused by missing information.

See [[Game Design/Frameworks & Models/DORK Model/Feedback Loop for Creative Choices\|Feedback Loop for Creative Choices]] for making consequences readable and [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|Defining Success Metrics]] for recording the team's findings. The objective is to understand whether the playable experience supports the intended theme, not to test whether every player gives the team an approved interpretation.

## Review the same decision across disciplines

Suppose the player runs a shelter and the theme is mutual care during hardship. A resident asks for medicine, but the progression system awards a bonus for finishing the day with unused supplies. The player can still help, but the reward may make withholding medicine the dominant route to progression.

| Approach | Tradeoff |
|---|---|
| Keep the reward | The tension between self-interest and care may be intentional. The context needs to support that interpretation. |
| Change the reward | Recognizing useful contributions may support the theme, but can turn assistance into a repetitive farming activity. |
| Change the rule | Shared supply needs can make care part of the player's planning. Recheck recovery and failure conditions. |
| Change presentation only | A meaningful acknowledgement can clarify the consequence, but won't undo an incentive that contradicts the intended design. |

Work with narrative to establish why the resident needs help, with systems design to evaluate the economy, and with UX to communicate the effect of the decision. Art and audio can help establish the conditions and acknowledge the outcome. Don't ask those disciplines to compensate for a rule that consistently produces the opposite behavior.

### Cross-discipline review checklist

- [ ] State the theme as an idea or tension, not a genre label.
- [ ] Identify a recurring player decision that expresses it.
- [ ] Compare the rule, reward and consequence.
- [ ] Check whether presentation communicates what the mechanic actually does.
- [ ] Identify intentional exceptions or contrasts.
- [ ] Observe how different players interpret the decision.
- [ ] Record which discipline owns the next change and what evidence would justify it.

The [[Game Design/Frameworks & Models/Elemental Tetrad Model/Elemental Tetrad Model\|Elemental Tetrad]] offers a wider review of how mechanics, story, aesthetics and technology support one another. [[Game Design/Frameworks & Models/Emotioneering Model/Defining Emotional Objectives in Game Design\|Emotional Objectives]] helps convert this thematic question into a specific playable situation.


## Trace the theme through repeated consequences

A fictional settlement game explores the tension between individual security and shared responsibility. Every evening the player can retain food for personal reserves or contribute it to a communal store. The theme needs to survive more than a single dramatic choice.

Assume three days, four units of food acquired each day, and a personal consumption requirement of two units per day. The remaining two units can be retained or contributed. For this isolated comparison, there is no spoilage, initial reserve or other expenditure.

| Three-day strategy | Personal reserve | Communal contribution |
|---|---:|---:|
| Retain both surplus units daily | 6 | 0 |
| Retain one, contribute one daily | 3 | 3 |
| Contribute both surplus units daily | 0 | 6 |

These allocations conserve the six surplus units. They do not establish whether either strategy is better, or what the player will feel. That depends on how personal reserves and communal supplies matter in later situations.

Review the next shortage, the residents' behavior and the information available before each contribution. If the communal stock never affects the settlement, the apparent sacrifice may have little meaningful consequence. If contribution always yields a greater personal reward, the intended tension may disappear.

Use [[Game Design/Frameworks & Models/Emotioneering Model/Consistency Across Design Elements - Crafting a Cohesive Emotional Experience|cross-disciplinary consistency]] to align the consequences with the fiction and [[Game Design/Frameworks & Models/Emotioneering Model/Integration with Gameplay - Enhancing Emotional Engagement|gameplay integration]] to investigate the role of the repeated decision.
