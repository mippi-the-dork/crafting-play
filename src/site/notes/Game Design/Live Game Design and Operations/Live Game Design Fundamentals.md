---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/live-game-design-fundamentals/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

Launching a game doesn't settle every design decision. Players discover strategies, reach progression limits and expose problems that weren't obvious in development. But shipping a new feature every week isn't a design goal.

## Separate the reasons to update

| Reason | Example | Evidence |
|---|---|---|
| Repair | Quest reward can be lost | Reproduction, affected accounts |
| Improve | New players don't understand a rule | Observation, completion data |
| Extend | Experienced players need new challenges | Progression distribution, playtests |
| Refresh | A familiar activity has grown repetitive | Feedback, activity patterns |
| Maintain | A dependency is being retired | Engineering assessment |

A live game often has audiences playing different parts of the same system. A new player may need a simpler first hour. Someone who has played for years may want more depth. A returning player might have forgotten the controls. Changing the experience for just one group can affect everyone.

Define what should stay stable. If an update changes a combat loop, check downstream effects on encounters and existing builds. Don't treat a new item as isolated from the economy. [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK]] and [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] help check expectations and state communication.

## A live design brief

Write the intended outcome, affected players, changed rules, persistent state that must be preserved, release conditions and evidence that would justify stopping. Work with engineering on feasibility and QA on verification. Community and support teams need to know what players will experience.

Try writing a brief for a week-long challenge in an existing level. Include a way to play the base game without the event. Use [[Game Design/Live Game Design and Operations/Live Event Design\|Live Event Design]] and [[Game Design/Live Game Design and Operations/Feature Rollouts and Compatibility\|Feature Rollouts and Compatibility]] to turn that brief into a release plan.

### Connect a proposed update to a decision that needs improvement

Imagine a settlement game where players rarely use the workshop after completing its introductory activity. The team proposes adding a weekly reward for visiting it.

Before choosing that solution, identify what is missing. The workshop might have no useful remaining recipes, its location may be inconvenient, or players might already have more equipment than they need. A visit reward can increase attendance without improving any of those relationships.

| Hypothesis | Small investigation |
|---|---|
| Recipes no longer useful | Compare available recipes with current objectives |
| Workshop difficult to reach | Observe the preparation journey |
| Equipment surplus | Inspect inventories and actual spending |
| Players unaware of new recipe | Test recognition and retrieval of information |

Each explanation suggests a different change. A new recipe may restore a useful choice. A clearer prompt may help people discover an existing choice. Moving a service could remove an unnecessary interruption.

Write the proposed outcome in terms of the player's activity, such as choosing a useful preparation before an expedition. Visits can be supporting evidence, but they should not automatically become the objective.

Test a small representative version before scheduling a recurring feature. Review the additional authoring, QA and support requirements. A live update that creates another permanent maintenance obligation needs a reason beyond improving a convenient activity count.

## Diagnose the problem before scheduling the update

Imagine a cooperative dungeon that loses half its regular players after the third week. The team proposes a new dungeon. That may help if people have exhausted the existing encounters, but it won't fix a queue that takes longer than the amount of time players have available.

| Observation | Possible explanation | Next investigation |
|---|---|---|
| Fewer dungeon starts | Players are waiting too long | Queue time and cancelled searches |
| Many starts, fewer finishes | The final encounter is frustrating | Failure stage and match replays |
| High completion, fewer repeat visits | The activity has become routine | Interviews about mastery and variety |
| Rewards remain unclaimed | Players don't understand the claim flow | Watch first-time completion |

The same headline metric leads to four different design briefs. Work through [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses\|research questions]] before committing the art team to new content.

Some updates change the reasons to play. Others remove friction between the player and a reason that already exists. A new boss is an extension of the experience. A shorter path back to the boss after a failed attempt is a repair to the experience. Budget and evaluate those differently.

Write two proposals for the dungeon. One should change the encounter with no new assets. The other should repair access without changing its difficulty. State what evidence would make you choose neither.

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.

## Exercise: write a reversible update brief

Choose the workshop example above. Propose one change to its recipes and one change to its accessibility. For each, record the affected player group, the behavior you want to improve, the persistent facts that must survive, and the evidence that would justify reverting it.

If a recipe changes cost, test an existing partially completed order as well as a new order. If the workshop moves, check a player whose objective already points toward its old location.

The brief is incomplete until the team can explain what happens to players already using the feature. See [[Game Design/Live Game Design and Operations/Feature Rollouts and Compatibility|rollout compatibility]] and [[Game Design/Live Game Design and Operations/Rollback Recovery and Compensation|recovery]].
