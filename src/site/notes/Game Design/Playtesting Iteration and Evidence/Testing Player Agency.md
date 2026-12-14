---
{"dg-publish":true,"permalink":"/game-design/playtesting-iteration-and-evidence/testing-player-agency/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on testing whether a game supports the player's intentions and makes the effects of their decisions understandable.

A playtester says the game didn't let them make the decision they wanted. A designer points at the four available choices. Both can be right. None of those choices may have pursued the player's actual goal.

Agency is not something we can calculate by counting buttons. First determine what the player was trying to do, then examine whether an available action could accomplish it and whether the response matched the game's promise.

## Separate the three questions

For a related analytical lens, see [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS Model]]. Distinguish the availability of a meaningful choice from a player's experience of autonomy. The framework is a way to frame the question, not a substitute for testing the feature.

| Question | Possible evidence |
| --- | --- |
| Could the player act on their intent? | They recognized an available option that served the goal they describe. |
| Did the system resolve the action correctly? | The actual state changed according to the specified rules. |
| Did the player recognize their influence? | They could identify the result and relate it to their decision. |

These questions distinguish technical correctness from the experience. A broken state transition can invalidate a meaningful choice. A technically correct response can remain invisible to a player.

Jonathan Frome's 2007 paper [*Eight Ways Videogames Generate Emotion*](https://dl.digra.org/index.php/dl/article/view/325) distinguishes responses to what a player observes from responses arising through their own activity. It gives us a way to ask whether the player is reacting to a story event, their own performance or another aspect of play. It is a descriptive model, not a tool that measures agency from a player's emotional report.

## Exercise: Harbor Relay

Use the rules from [[Game Design/Core Mechanics and Systems Design/Player Expression and Constraints\|Harbor Relay]]. The player must restore the radio, then has two work tokens left. They can repair the pump, open the shelter, light the beacon or depart. The ferry departs in all legal ending profiles.

Compare two versions after the optional work is committed.

| Version | Consequence | Presentation |
| --- | --- | --- |
| A | The same legal ending profiles apply. | A generic departure scene, with no readable optional effects before the test ends. |
| B | The same legal ending profiles apply. | The departure scene lets the player see or learn the effects of their choices. |

The comparison holds the underlying rules fixed and changes the available evidence. It doesn't compare a game with meaningful consequences against a game with no consequences. That's a different question.

Ask players what they hoped to accomplish before they commit, when doing so won't spoil the experience you're studying. After departure, ask what changed and why. Don't explain the optional effects until you've recorded their account.

| Example observation | Candidate investigation |
| --- | --- |
| Wanted to protect residents but chose the pump. | Check whether the options communicated their effects. |
| Chose the shelter and saw it open, but couldn't tell who it was for. | Check the context for the effect. |
| Wanted to do all three optional tasks. | Check whether the resource limit was understood and whether it serves the intended experience. |
| Chose the beacon and recognized its effect. | The scene communicated that result. Investigate whether it mattered to the player separately. |

These are hypothetical observations, not target answers. A person who doesn't care about the shelter isn't necessarily confused. They may be expressing a different priority.

### Verify every ending profile before testing presentation

With two tokens remaining, the legal optional outcomes are:

| Optional work | Tokens left |
|---|---:|
| None | 2 |
| Pump | 0 |
| Shelter | 1 |
| Beacon | 1 |
| Shelter and beacon | 0 |

Completing the pump plus either one-token task isn't legal. The shelter and beacon can be activated in either order, producing the same final state. Each task can only be completed once.

Check both versions against this list. If version B allows an extra task or changes its cost, it isn't just a presentation variant anymore. If version A hides an effect before departure but earlier feedback reveals it, record what players already know. A player may recognize their influence without seeing the final scene.

Use [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation|mechanic validation]] to verify the result and the [[Game Design/Playtesting Iteration and Evidence/Playtesting Practice Exercise|playtesting exercise]] for recording a comparable session.

## Ask without supplying the answer

- What were you trying to accomplish?
- Were there things you wanted to try that the game didn't allow?
- What did you expect would happen?
- What changed when you acted?
- Which part, if any, felt like your decision?

Avoid questions that suggest the desired response, such as asking whether the player felt guilty for not repairing the pump. Use an observation record alongside their answers. A player might describe a consequence that the simulation never produced, or overlook one that did occur.

See [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior\|Observing Player Behavior]] and [[Game Design/Playtesting Iteration and Evidence/Player Interviews and Feedback\|Player Interviews and Feedback]] for choosing a method appropriate to the game.

## Copy-ready agency review

```text
Situation and intended experience:
Player's stated goal:
Supported action:
Available information:
Commitment and trade-off:
Expected consequence:
Actual system change:
What the player noticed:
What they attributed to their decision:
Alternative explanation:
Next design change and test:
```

If the game already supports the desired action but the player couldn't discover it, investigate readability. If it doesn't support the action, decide whether adding it serves the design. Not every requested action needs to exist. A limited role can be intentional and meaningful when its limits are understood.


## Test whether a consequence changes the next available decision

A narrative encounter allows a player to help a merchant or ignore their request. Helping changes a relationship value, and the game announces that the merchant appreciates the action. The team wants to know whether the decision contributes to agency in the intended experience.

Check what the changed value actually influences. It might unlock a discount, change dialogue or alter a later opportunity. A relationship number that changes but is never consulted by another system may not produce the consequence the designer expects.

| Evidence | Question |
|---|---|
| Both choices are legal | Can the player make the intended choice? |
| Relationship changes | Does the system record a consequence? |
| Later offer changes | Does that consequence affect a subsequent opportunity? |
| Player associates offer with earlier choice | Is the relationship communicated? |

A consequence does not need to create an entirely separate storyline. It can change the available information, the price of a resource or the way another character responds.

Test the two choices from equivalent starting states, then compare the later situation. Keep unrelated progression constant where possible. In a player test, ask what they believe their earlier action influenced without revealing the intended answer.

A player may value a role-playing choice even when it has no mechanical advantage. Establish whether expression, systemic consequence or both are part of the design intent before judging the result.

See [[Game Design/Narrative and Quest Design/Consequences Without Branching|consequences without branching]] and [[Game Design/Playtesting Iteration and Evidence/Player Interviews and Feedback|player interviews]].

## Further reading

- Frome, Jonathan. [*Eight Ways Videogames Generate Emotion*](https://doi.org/10.26503/dl.v2007i1.325). DiGRA, 2007.
- [[Game Design/Frameworks & Models/Emotioneering Model/Prioritizing Player Agency\|Prioritizing Player Agency]]
- [[Game Design/Narrative and Quest Design/Consequences Without Branching\|Consequences Without Branching]]

## Test whether information changes the choice before the consequence occurs

Two routes are available in a fictional expedition. The short route spends two supplies and risks losing a cargo item. The long route spends four supplies and preserves cargo. Both are legal and the implemented outcomes match their rules.

If the player cannot distinguish the risk before selecting a route, the existence of two legal choices does not establish an informed trade-off.

Compare three observations: the player's prediction before commitment, their selected route and their interpretation after the outcome. A player who knowingly accepts the risk has made a different decision from one who expected the short route to preserve cargo, even if their actions are identical.

Use a contrasting starting state with only three supplies. The long route is now unaffordable. Test whether the player can identify that restriction and whether another supported recovery decision exists.

Do not classify every constrained choice as a loss of agency. The design may deliberately make resource availability affect the options. Evaluate the intended scope of player influence, the information available and the consequences that remain relevant.

See [[Game Design/Advanced Systems and Economy Design/Scarcity and Resource Management|resource constraints]] and [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding|prediction and explanation]].
