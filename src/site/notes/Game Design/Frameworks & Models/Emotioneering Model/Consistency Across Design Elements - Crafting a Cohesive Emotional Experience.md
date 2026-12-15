---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/emotioneering-model/consistency-across-design-elements-crafting-a-cohesive-emotional-experience/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This is Crafting Play's working guide to alignment across game design disciplines.

A game tells the player that ammunition is precious. Then every enemy drops more ammunition than it takes to defeat them. The level looks desperate, the characters talk about scarcity and the player spends most of the encounter shooting without concern for resources.

Which part of the game is telling the truth?

Consistency across design elements is about making the different parts of an experience compatible with the intended design. It doesn't mean everything has to evoke the same emotion at the same time. It means the player can understand the relationship between what the game says, what it allows them to do and what happens as a result.

The [[Game Design/Frameworks & Models/Elemental Tetrad Model/Elemental Tetrad Model\|Elemental Tetrad Model]] is useful here because it treats mechanics, story, aesthetics and technology as interconnected elements. The [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK Model]] asks related questions through Organic Integration and Reliable Consistency.

## What needs to fit together

| Element | Question | Example of a mismatch |
| --- | --- | --- |
| Mechanics and systems | What behavior do the rules make useful or necessary? | A story about conserving resources rewards constant consumption. |
| Narrative | What does the situation mean to the characters and the player? | A major consequence is described but has no observable effect. |
| Character development | Does character behavior reflect established goals and relationships? | A companion trusts the player in dialogue but ignores relevant actions in play. |
| Art and audio | Do signals and atmosphere support the situation? | A supposedly dangerous space looks and sounds identical to a safe one. |
| Technology | Can the implementation sustain the intended behavior? | Animation and gameplay states frequently disagree, making character reactions unreadable. |
| Feedback | Can players understand the outcome of their actions? | A relationship changes but there is no meaningful way to recognize that change. |

Use [[Game Design/Frameworks & Models/Emotioneering Model/Thematic Consistency\|Thematic Consistency]] to examine the ideas the game expresses. Use [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] to examine how states and rules are communicated. Neither replaces the question of whether the actual experience works.

## Consistency and deliberate contrast

Sometimes the tension between different elements is the point. A cheerful song might play during an unsettling scene, or a protagonist might describe themselves as heroic while their actions tell a different story.

The difference between deliberate contrast and an accidental mismatch is what the design does with it. Does the contradiction give the player something to understand, question or act on? Or does it just undermine the expectations the game needs for its other systems to work?

Don't assume that every contradiction is interesting. Test whether people notice it and what they take from it.

## A cross-disciplinary review

Consider the expedition from [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Journey Mapping\|Emotional Journey Mapping]]. The player and companion restore power in a station. The companion later disappears.

| Intended condition | Design requirements | Relevant ownership |
| --- | --- | --- |
| Companion matters to the player. | Useful earlier interactions and recognizable character behavior. | Narrative, character and gameplay design. |
| Absence is meaningful. | A change in companion availability that players can understand. | Gameplay, AI and level design. |
| Player knows what can be done. | Clear navigation, clues and available choices. | Level design, UX, narrative and gameplay design. |
| Tone supports uncertainty. | Presentation reflects the changed situation without hiding essential information. | Art and audio. |
| State remains reliable. | Save, reload, alternate routes and interruptions preserve the correct state. | Engineering and QA, with design supplying expected behavior. |

The goal of a workshop is to agree on the experience and the dependencies between these pieces, not to have every discipline author the same documentation. Keep requirements in a place the team uses and update them when the design changes.

## Examples from games

| Game | What to examine |
| --- | --- |
| The Last of Us | How survival activities and relationships support or complicate the story's treatment of loss and responsibility. |
| Red Dead Redemption 2 | How Arthur Morgan's relationships, actions and circumstances develop ideas about loyalty and a changing way of life. |
| Journey | How movement, the environment, music and optional encounters with another traveler support shared travel. |
| Life is Strange | How choices, later events and character reactions give the player information about consequences. |

These are interpretations of the games, not claims that every mechanic aligns perfectly with a theme or that every player experiences the same emotional response.

## Testing the relationships between elements

Prototype the interaction in context. A working companion mechanic in a test room might fail when it competes with a character conversation, navigation and combat in a real level.

Observe where the intended relationship between action and experience breaks down. Running a playtest after each discipline has finished its isolated work is often too late to resolve a disagreement about the feature's purpose.

Check whether players recognize consequences through actual state changes and character behavior. A notification about a relationship doesn't necessarily communicate what the relationship means. For more on feedback, see [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|Mastering Clear Action Feedback]] and [[Game Design/Frameworks & Models/DORK Model/Feedback Loop for Creative Choices\|Feedback Loop for Creative Choices]].

Use [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check Workbook]] to record the specific mismatch, responsible owner and follow-up test. Fix the underlying disagreement instead of adding another layer of explanation to a contradictory system.

## Review a contradiction without flattening the experience

Imagine a game where a companion sacrifices their escape opportunity so the player can leave. The scene communicates loss and the player expects the companion to remain behind. Then the next combat encounter loads with the companion's usual support ability enabled.

The problem is not that the next encounter lacks sad music. The game has contradicted an important consequence.

| Discipline | Decision to review |
|---|---|
| Narrative | What was the actual consequence of the sacrifice? |
| Systems | Is the support ability available without the companion? |
| Level design | Can the next encounter be completed without their assistance? |
| UX and presentation | How will the player recognize which abilities are still available? |
| Engineering and QA | Does the correct state persist through checkpoints, reloads and alternate routes? |

A reasonable solution might be to remove the companion's ability for the next section and provide enough room for the player to learn how to operate alone. But if the ability is essential to core combat, you may need a different story consequence or a different source for that ability. Don't assign the issue to the narrative designer alone.

Choose an owner for the cross-disciplinary design decision and record the expected player-facing effect. Test the transition from the earlier scene into the encounter, including what happens when a player resumes from a checkpoint.

Use [[Game Design/Frameworks & Models/Elemental Tetrad Model/Elemental Tetrad Model\|the Elemental Tetrad]] to review the four elements and [[Game Design/Game Design Production and Collaboration/Managing Design Changes\|managing design changes]] to track the affected systems. This is a good problem to work through in the [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise\|cross-discipline practice exercise]].


## Agree on the state that every discipline communicates

A fictional underground station loses power while the player is evacuating passengers. The intended experience changes from uncertainty to relief when the emergency generator starts. The generator can be running while its output circuit is still disconnected.

| Actual state | Information that must remain consistent |
|---|---|
| Generator stopped | Powered exits are unavailable |
| Generator running, circuit disconnected | Power is being generated but has not reached the exits |
| Generator running, circuit connected | Powered exits can operate |

A successful generator animation is not necessarily evidence that an exit is usable. If the music resolves when the generator starts, the interface announces that evacuation is complete and the doors remain locked, the disciplines are communicating three different outcomes.

Agree on the state transition that each cue represents. Audio can acknowledge the successful start without implying that the evacuation is over. Art can show a powered generator and an unpowered circuit. Design specifies which actions are now possible, and engineering and QA verify the shared state and its presentation through interruptions and reloads.

Use [[Game Design/Frameworks & Models/Emotioneering Model/Visual and Audio Representation in Emotional Design|visual and audio representation]] for the information contract and [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback|action feedback]] to distinguish a successful intermediate action from a completed objective.
