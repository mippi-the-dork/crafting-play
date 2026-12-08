---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/cognitive-load-and-attention/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working introduction to attention, memory demands and mental effort during play.

The player enters a room, reads a new objective, hears two voice lines, notices an enemy, remembers a crafting recipe and tries to work out which of four tools they should equip. Each task is reasonable. Together they can make it difficult to decide what to do next.

Cognitive load refers to the mental demands placed on a person while performing a task. Attention and working memory have limits, but their practical effects depend on the task, the person, their familiarity and the context. Don't try to estimate difficulty by counting a universal maximum number of icons or rules.

## Investigate what competes for attention

| Demand | Example | Design question |
|---|---|---|
| Perception | Notice a small warning during a fight. | Is the cue distinguishable when it matters? |
| Working memory | Remember a code while navigating. | Is memory itself the intended challenge? |
| Decision | Choose among several possible actions. | Are the relevant consequences understandable? |
| Task switching | Open a menu while tracking a moving threat. | What information is lost while switching? |
| Learning | Understand a new rule while using old ones. | Can the player try the new rule safely? |

Removing every demand would remove much of the game. A strategy game asks players to reason across several systems. A puzzle may intentionally require planning. Look for demands that don't contribute to the intended activity.

For example, if players need to compare ammunition, range and target protection, let them find those facts without remembering which submenu contains each one. The comparison remains a decision.

## Test during realistic play

Information that is readable in a static mockup may be missed during camera motion, dialogue or combat. Test the experience with the competing tasks present. Observe which signals players attend to, which ones they miss and whether they can recover after an interruption.

A veteran player may combine several familiar actions into one routine. A newcomer must learn those steps individually. Consider different stages of player expertise when deciding when to introduce guidance or simplify presentation.

See [[Game Design/Game UX UI and Accessibility Design/Visual Hierarchy and Information Density\|Visual Hierarchy and Information Density]], [[Game Design/Game UX UI and Accessibility Design/Onboarding and First-Time Player Experience\|Onboarding and First-Time Player Experience]], [[Game Design/Procedural Content Design/Procedural Pacing and Difficulty\|Procedural Pacing and Difficulty]] and [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|Metrics and Measurement Limits]].

## Move avoidable memory demands out of the task

Imagine a crafting puzzle with a recipe containing three symbols. Remembering their order may be the intended challenge. In a different game, crafting is a routine way to prepare for exploration. Requiring the player to memorize the order before every craft may add work without adding a useful decision.

Decide whether information should remain available, be shown when relevant or deliberately be withheld as part of the activity. Repeat visits to a reference screen aren't always a sign of poor design, but observe why the player needs them.

| Design demand | Keep when | Reduce when |
|---|---|---|
| Remembering a sequence | Memory is part of the challenge | It's just a prerequisite for routine work |
| Tracking multiple threats | Prioritization is the intended skill | Threat cues overlap unreadably |
| Comparing several values | Trade-offs are meaningful | Units or categories are inconsistent |
| Switching tasks | Planning when to switch is meaningful | The UI loses the previous context |

## Test the moment of interruption

A player opens their journal, remembers a route and returns to the world. A notification interrupts them halfway through. Can they resume where they left off without reconstructing the entire plan?

Support context restoration and make task status visible. For an onboarding sequence, let players repeat guidance rather than expecting them to remember every prompt from the first session.

Use [[Game Design/Game UX UI and Accessibility Design/Information Architecture for Games\|Information Architecture for Games]] and [[Game Design/Game UX UI and Accessibility Design/Onboarding and First-Time Player Experience\|Onboarding and First-Time Player Experience]]. A useful cognitive-load investigation identifies the specific demands competing for attention, not just whether the screen feels busy.

## Isolate information competition from difficulty

Use the shield charge encounter from [[Game Design/Game UX UI and Accessibility Design/HUD Design\|HUD Design]]. Keep the attack timing, combat difficulty and ammunition identical. In one version an optional objective update appears during the attack windup. In the other, it appears after the immediate threat passes and can be retrieved in the journal.

Ask players to respond to the attack and then identify the optional objective. Record which cue they noticed first, what action they chose and whether they could still find the objective afterward.

| Observation | Possible cause |
|---|---|
| Sees windup but responds late | Decision or execution demand |
| Misses windup while reading notice | Competing cue |
| Avoids charge but forgets objective | Interruption or memory |
| Misses both | Investigate perception and task demands |

A slower response isn't proof of higher cognitive load. There may be a mechanical delay, an unfamiliar control or an unreadable animation. Use the event log and the player's explanation to investigate competing interpretations before changing attack timing.

Try a separate variation where the objective has a real deadline that overlaps the charge. Now resolving the conflict may be part of the intended game. Players need enough information to decide which demand to prioritize. Delaying the notice until after its deadline would remove that choice.

Record the intended demand and the nuisance demand before changing the interface. If you remove the nuisance while keeping the meaningful decision, the resulting encounter is easier to read without necessarily becoming an easier combat problem.

## Further reading

- Celia Hodent, *The Gamer's Brain* (2017).
