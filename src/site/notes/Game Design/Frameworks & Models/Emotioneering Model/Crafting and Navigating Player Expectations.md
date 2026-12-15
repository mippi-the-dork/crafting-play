---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/emotioneering-model/crafting-and-navigating-player-expectations/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This is Crafting Play's guide to understanding, establishing and deliberately changing player expectations.

A player approaches a waist-high obstacle in an action game and presses jump. The character doesn't jump. The player tries again, then looks for another route. [[Game Design/Playtesting Iteration and Evidence/Player Interviews and Feedback\|Player interviews]] can help you understand what someone expected before their action.

Perhaps jumping isn't part of the game. If so, the problem doesn't necessarily lie in the controls. The player formed an expectation about what they could do, and the game didn't give them a good reason to understand otherwise.

That expectation might have come from the genre, another game, the way the obstacle was presented, or something the game taught them earlier.

## Acknowledging player expectations

An expectation is a prediction the player makes about what the game offers, how it works or what will happen next. Genre conventions contribute to those predictions, but aren't requirements every game has to follow.

| Source | Example | Design responsibility |
| --- | --- | --- |
| Previous games | An RPG player expects items to change character abilities. | Account for what the player may assume without introducing unnecessary systems. |
| Product promise | Trailers emphasize open-ended exploration. | Make sure the actual game supports the advertised experience. |
| Interface and world | A handle suggests a door may be usable. | Establish readable distinctions between usable and decorative objects. |
| Earlier play | A particular surface has always been climbable. | Preserve the learned rule or communicate a meaningful exception. |
| Story and culture | The player interprets a gesture, symbol or character role in a particular way. | Investigate different interpretations rather than relying on one assumed audience. |

The [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] explains how the game communicates possibilities and rules. The [[Game Design/Frameworks & Models/SSM Framework/SSM Framework\|SSM Framework]] is useful for considering the relationship between simulation, presentation and the mental model players build from them.

A player familiar with The Witcher 3 may expect character progression, exploration and consequential decisions in another RPG. A player of Call of Duty may expect familiar movement and shooting controls, depending on the modes and entries they played. Neither tells us what every RPG or FPS player wants.

## Meeting expectations

Decide which expectations are part of the experience your game promises, which are useful conventions, and which don't serve the game.

| Expectation | Design example |
| --- | --- |
| Familiar controls | Keep frequently used movement and interaction inputs readable, unless a different control scheme serves the design. |
| Opportunities to explore | In The Legend of Zelda: Breath of the Wild, exploration involves choosing destinations and using a broad range of traversal and interaction tools. |
| Vulnerability in horror | Resident Evil 7 combines confined spaces, threats and limited resources in a survival horror experience. |
| Fair and reliable rules | Make sure established action requirements and consequences hold across comparable situations. |

Fulfillment depends on implementation. A game may advertise exploration, but a level full of invisible boundaries and inaccessible destinations can undermine that promise. Use QA to verify behavior and player research to understand whether the experience communicates what it offers.

You don't need to add a feature because people expect it. If a game has no jump, teach the player a useful traversal language early and build spaces that support it. See [[Game Design/Genre Dissection/The Genre Execution and Scoping Blueprint\|The Genre Execution and Scoping Blueprint]] for decisions about convention and scope.

## Subverting expectations

Surprise works when the player had a reason to predict something different. Peter Howell's [*Schematically Disruptive Game Design*](https://dl.digra.org/index.php/dl/article/view/536) (2011) examines the possibility of challenging learned gameplay expectations instead of relying entirely on familiar patterns.

In Spec Ops: The Line, familiar military shooter actions take on a different meaning as the story develops. Its authored events and choices are useful examples of how a game can challenge the expectations surrounding a genre. Portal introduces a distinctive spatial puzzle mechanic and gradually teaches players a new way to reason about rooms.

Neither case means unfamiliarity alone is enough. A rule change needs a purpose and a way for the player to understand what happened, even when that understanding comes later.

See [[Game Design/Genre Dissection/The Convention Subversion Framework\|The Convention Subversion Framework]] and [[Game Design/Frameworks & Models/DORK Model/Balancing Predictability and Surprise - A Delicate Dance\|Balancing Predictability and Surprise - A Delicate Dance]] for designing deliberate deviations.

## Cultural context and inclusive design

Players don't all interpret the same visual, narrative or social signal in the same way. Cultural experience, language, local conventions and familiarity with a genre can change what someone expects.

Ghost of Tsushima (Sucker Punch Productions) is a useful production example. Lead concept artist Ian Jun Wei Chiew describes research into the Kamakura period, museum references and assistance from cultural experts and Japan Studio. Environment art lead Joanna Wang describes visits to Tsushima and explains that the game combines selected characteristics of the real island with other influences. The work is historical fiction, not a documentary recreation.

The game offers Japanese voice acting and subtitle options. These give players ways to experience the presentation in different languages, but they don't independently establish historical accuracy, cultural authenticity or universal accessibility.

For a project involving a real culture, establish a research process, consult relevant expertise and listen to people with different perspectives. Give localization and accessibility work proper ownership and test how the material reads in context. Avoid reducing a culture to a set of visual motifs or treating one person's approval as representative of everyone.

## A practical expectation review

Consider a survival adventure where a player can restore power to a station but isn't intended to fight every enemy.

| Step | Question | Example |
| --- | --- | --- |
| Discover | What might players assume before playing? | Familiar shooters may have taught them that every threat can be defeated. |
| Establish | What does the game actually offer? | Evasion, distraction, limited defense and route planning. |
| Teach | How will players learn that? | Give them a manageable encounter with a reason to try an alternative. |
| Fulfill | Does the game reliably support those actions? | Check detection, pathing, supplies and safety states. |
| Challenge | Which expectation is worth changing? | Later, a familiar distraction attracts a different response. |
| Verify | Can players understand and adapt? | Observe what they try, then ask why they expected it to work. |

Treat those predictions as hypotheses until you've tested them with players. Recruit people with varied genre experience and relevant access needs, not just the team or the most vocal community members.

When an expectation is wrong, decide whether the game should support the expected action, communicate the existing limitation better, or intentionally challenge the assumption. See [[Game Design/Frameworks & Models/DORK Model/Building and Maintaining Player Trust\|Building and Maintaining Player Trust]] and [[Game Design/Frameworks & Models/DORK Model/Aligning Player Expectations Through Iterative Prototyping\|Aligning Player Expectations Through Iterative Prototyping]].

## Check the updated mental model

After a deliberate surprise, ask what the player expects to happen in the next comparable situation. If they understand the new rule, their explanation and action should reflect it. If they simply avoid all similar objects, you might have taught a broader rule than intended.

Howell, Stevens and Eyles' [2014 framework](https://dl.digra.org/index.php/dl/article/view/636) examines disruption of knowledge learned from this game, from other games and from outside games. It suggests ways to investigate relearning rather than presuming that surprise equals engagement. Try the valve exercise in [[Game Design/Genre Dissection/The Convention Subversion Framework\|the Convention Subversion Framework]] to identify which expectation your players brought into a room.


## Check whether an expectation transfers to a new situation

Imagine a fictional investigation game that teaches players that a blue access panel opens a nearby door. Later, an identical panel opens a remote door. The team wants the changed relationship to create surprise rather than confusion.

Review three separate moments: the first prediction, the observed result and the next prediction. A player who identifies the remote door may still assume every subsequent panel works remotely. Another may learn to inspect the cable connecting the panel to its door.

| Follow-up situation | Intended prediction |
|---|---|
| Panel connected to nearby door | Nearby door opens |
| Panel connected to remote door | Remote door opens |
| Panel with interrupted cable | Door remains unavailable until connection is restored |

The cable relationship is the stable rule in this proposed version. The changed door location is the surprise. If the player cannot observe the connection, guessing between door locations may become the activity instead of investigating the environment.

Test the follow-up situations without repeating the explanation. Ask what evidence supports the prediction. A correct guess is not enough to establish transfer of understanding.

Use [[Game Design/Frameworks & Models/DORK Model/Consistent World Logic - Nurturing Player Engagement|consistent world logic]] to establish the reusable rule and [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Journey Mapping|journey mapping]] to record how expectations develop across encounters.

## Further reading

- Norman, Don. [*The Design of Everyday Things*](https://www.hachettebookgroup.com/titles/don-norman/the-design-of-everyday-things/9780465050659/). Revised and expanded edition, 2013.
- Howell, Peter. [*Schematically Disruptive Game Design*](https://dl.digra.org/index.php/dl/article/view/536). DiGRA, 2011.
- Chiew, Ian Jun Wei. *From Brush to Blade: The Concept Art Process Behind Ghost of Tsushima*. PlayStation Blog, 2020.
- Wang, Joanna. *Crafting the World of Tsushima*. PlayStation Blog, 2020.
