---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/dork-model/building-and-maintaining-player-trust/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This is supporting guidance for Mippi's original [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK Model]], particularly Deliberate Design, Reliable Consistency and the timing of Kairos Moments.

A player learns that dodging through an enemy's attack avoids damage. An hour later, an apparently identical attack hits them in the middle of a dodge. They don't know whether the timing was different, the enemy had a different ability or the game simply ignored its own rules. [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes\|Diagnosis]] helps determine whether the problem comes from the rule, its implementation or the way the game communicates it. A contested online result needs clear rules and consistent treatment too. See [[Game Design/Multiplayer Design/Competitive Integrity\|competitive integrity]]. In puzzles, [[Game Design/Puzzle Design/Teaching Puzzle Mechanics\|teaching mechanics]] examines how to challenge an assumption without contradicting established rules. [[Game Design/Game UX UI and Accessibility Design/Error Prevention and Recovery\|Error prevention and recovery]] addresses consequences a player did not intend to trigger.

The problem isn't that they took damage. It's that they no longer know whether the knowledge they gained earlier is useful.

Player trust is a player's willingness to rely on the game's rules, signals, commitments and operation. It develops through experience. A difficult game can earn trust when its challenges are understandable, while a forgiving game can lose it if its responses seem arbitrary. In multiplayer, that confidence also depends on whether everyone plays under the agreed rules. [[Game Design/Analysis/Cheating & How Game Design Can Help Prevent It\|Cheating and Fair Play]] looks at the limits of design's role in protecting those rules. [[Game Design/Advanced Systems and Economy Design/Responsible Monetization Design\|Responsible monetization]] considers trust when real money is involved, including readable terms and explicit purchase decisions. [[Game Design/Combat Design/Defense and Counterplay\|Counterplay]] explores how players learn which responses work under different conditions.

## The social contract

Use this chapter to investigate expectations that have been established over time. A single unreadable interaction may instead need the [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|action feedback review]].

In Crafting Play, the social contract is a useful way to discuss the explicit and implicit expectations between a game, its creators and its players. It's not a literal agreement that players sign by starting the game, or a separate pillar of DORK.

Some expectations come from the game's promises and design. Others come from prior knowledge, genre conventions, other players or the player's own assumptions.

| Kind of expectation | Example | How the game can earn trust |
| --- | --- | --- |
| Mechanical | A shield blocks attacks of an indicated type. | Apply the rule consistently and communicate exceptions. |
| Communicative | A locked door behaves differently from a usable door. | Give players recognizable cues and reasons for rejection. |
| Narrative | Characters remember significant events. | Acknowledge relevant history when the relationship matters. |
| Competitive | Participants compete under understandable rules. | Provide fair systems, appropriate moderation and clear rules about permitted behavior. |
| Product | A purchase or advertised feature has a particular value. | State terms accurately, avoid misleading promises and respect the player's investment. |

An open-world RPG may teach players that certain materials can be affected by magic. That gives them a reason to experiment with those materials elsewhere. They don't need to know every possible outcome, but they need a reliable basis for deciding what to try.

See [[Game Design/Frameworks & Models/DORK Model/Consistent World Logic - Nurturing Player Engagement\|Consistent World Logic - Nurturing Player Engagement]] for the rules and [[Game Design/Frameworks & Models/DORK Model/Crafting Clarity - The Art of Clear Feedback Mechanisms\|Crafting Clarity - The Art of Clear Feedback Mechanisms]] for communication.

## Creative subversion

Trust doesn't require certainty. A horror game may teach the player that locked storage rooms usually contain supplies, then place an enemy inside one of them. The player may be surprised because they relied on a pattern that wasn't a guaranteed rule.

Distinguish the things the player learned to rely on from the things they only learned to expect. A repeated pattern can have exceptions, but a core defensive action that silently stops working is a different problem.

| Design decision | Example |
| --- | --- |
| Foreshadow or contextualize a change. | Evidence of damage suggests something happened inside the storage room. |
| Protect the player's ability to act. | The player can retreat, respond or learn something useful from the encounter. |
| Make the event meaningful. | The surprise changes how the player approaches the next room rather than simply taking away a reward. |
| Preserve the mechanics the game still relies on. | The player's movement behaves as expected, even when the threat is unfamiliar. |

Some games deliberately deny agency or use unreliable narrators. That can serve the design. It doesn't mean every inconsistent rule or misleading purchase should be defended as a creative choice.

See [[Game Design/Genre Dissection/The Convention Subversion Framework\|The Convention Subversion Framework]] and [[Game Design/Frameworks & Models/DORK Model/Balancing Predictability and Surprise - A Delicate Dance\|Balancing Predictability and Surprise - A Delicate Dance]].

## Maintaining trust as the game changes

A game can introduce a new rule, alter balance or change the way an established feature works. The goal isn't to freeze the game forever. It's to manage the consequences of change responsibly.

Consider a sandbox where players can build structures. A new NPC might inhabit a previously empty area and change its story context without removing the player's ability to build. If the new feature instead destroys structures players spent hours making, the team needs to account for that investment.

| Situation | What to investigate |
| --- | --- |
| An intentional exception | Is the exception distinguishable, learnable and justified by the experience? |
| A balance patch | Does it alter important commitments, progression or player investments? Is the change explained accurately? |
| A bug | Can the team reproduce it, fix it and prevent similar failures? |
| A network problem | Is the response clearly pending, corrected or rejected rather than falsely confirmed? |
| A competitive dispute | Are rules, reporting and enforcement understandable and appropriately maintained? |

Acknowledge known issues through the appropriate channels. Don't make promises about timing or fixes the team can't support. Give players opportunities to recover from failures when recovery serves the game.

## The player's role

Trust also develops through interaction with other players. People learn from community guides, mentor new players, share feedback and establish expectations about sportsmanship. In a simulation, unexpected resource changes may lead players to test new strategies together. Mods and player-generated content can introduce alternate rules and interpretations.

Support these activities where they fit the game. Distinguish official behavior from a modded rule set or community convention. Provide ways to discover relevant information, understand lore, cooperate and report harmful behavior.

Respect the player's right to dislike a surprise. Players aren't responsible for maintaining trust by accepting every change, nor should they be expected to excuse a broken or unfair system. Design and the studio retain responsibility for commitments they make and the systems they operate.

## Diagnosing a trust problem

1. Identify what the player expected and where the expectation came from.
2. Check the actual rule, state, feedback and implementation.
3. Determine whether the expectation was promised, taught, inferred or intentionally challenged.
4. Fix the appropriate cause. That might involve a rule, presentation, a bug or an inaccurate product promise.
5. Test whether players can now explain the event and make an informed decision in a comparable situation.

Use [[Game Design/Frameworks & Models/DORK Model/Mastering Clear Action Feedback\|Mastering Clear Action Feedback]] for action-level problems, [[Game Design/Frameworks & Models/Emotioneering Model/Post-Launch Assessment\|Post-Launch Assessment]] for released games and [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check Workbook]] for recording design investigations.

[[Game Design/Camera Movement and Traversal Design/Traversal Affordances and Environmental Communication\|Traversal affordances]] explores how consistent cues and surface rules help players trust the world.

[[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|Environmental persistence]] helps preserve the consequences of player actions, and [[Game Design/AI and NPC Behavior Design/AI Playtesting and Verification\|AI testing]] separates expected behavior from misleading cues.

In a live game, the promises established by previous versions matter when rules change. See [[Game Design/Live Game Design and Operations/Live Balance Changes and Player Trust\|Live Balance Changes and Player Trust]] and [[Game Design/Live Game Design and Operations/Community Feedback and Patch Communication\|Community Feedback and Patch Communication]].


Trust between people also depends on reliable permission, protection and review rules. See [[Game Design/Social and Community Systems Design/Social Affordances and Consent\|Social Affordances and Consent]] and [[Game Design/Social and Community Systems Design/Reporting Moderation and Appeals\|Reporting Moderation and Appeals]].

## Review a change to an established rule

A cooperative salvage game lets players recall their drone from anywhere. The team wants to introduce a maximum recall distance because unlimited recall removes the risk of sending the drone ahead. The old rule was explicitly taught during onboarding, and players routinely leave the drone on elevated platforms.

| Approach | Consequence to review |
|---|---|
| Apply the new range without warning | Existing players may leave equipment beyond the recall radius. |
| Explain the range only in patch notes | Returning players who don't read the notes can encounter the same problem. |
| Warn before sending a drone beyond range | Players can choose whether to accept the risk. |
| Provide an exception for pre-update saves | Existing stranded drones can be recovered without permanently retaining the old rule. |

The designer decides what commitment the new rule should create. Engineering and QA need to establish what happens to already saved drone state, while UX determines whether the warning is readable in the relevant view. The community team can explain the change and the recovery steps.

- [ ] Test a save with the drone already outside the new range.
- [ ] Test a new player who has never learned the unlimited rule.
- [ ] Test the case where a moving platform carries the drone beyond range.
- [ ] Confirm that the player understands whether recovery is possible before committing.

A deliberate new limitation can serve the design. A player losing access to their equipment because a previous assumption silently changed is a separate problem. See [[Game Design/Live Game Design and Operations/Live Balance Changes and Player Trust\|live balance changes]] for version transitions.


## Separate a broken commitment from an unfavorable outcome

Return to the drone recall example. Suppose the new recall radius is 30 units and the drone can travel beyond it. A failed recall from 35 units may be the intended consequence of the new rule. A failed recall from 25 units under otherwise identical eligible conditions is a different problem.

| Case | Expected result under the proposed rule | Trust question |
|---|---|---|
| Drone at 25 units | Recall succeeds | Does the game honor the communicated range? |
| Drone at 35 units | Recall is rejected | Was the risk understandable before commitment? |
| Existing save at 35 units | Apply the separately specified migration policy | Does the update honor its recovery commitment? |

Assume distance is the only restriction in the first two cases. Specify whether the boundary at exactly 30 units is inclusive. For this example, use an inclusive boundary. The old-save recovery policy is a separate rule and must be agreed before release.

A player may dislike a legitimate balance change even when it is communicated correctly. Conversely, a generous compensation reward may not restore confidence if the underlying rule still behaves unpredictably. Record the expectation that failed, the actual outcome and the team's corrective commitment separately.

Use [[Game Design/Frameworks & Models/DORK Model/Progression Transparency|progression transparency]] if the concern is how requirements or credit are communicated, and [[Game Design/Live Game Design and Operations/Live Balance Changes and Player Trust|live balance changes]] for the version transition itself.
