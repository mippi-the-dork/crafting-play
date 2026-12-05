---
{"dg-publish":true,"permalink":"/game-design/live-game-design-and-operations/live-game-design-fundamentals/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter with practical examples and study activities.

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

See [[Game Design/Live Game Design and Operations/Live Game Design and Operations\|Live Game Design and Operations]] for related chapters.
