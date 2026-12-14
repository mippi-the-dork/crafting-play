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

### Measure information demand at the actual decision

Consider a fictional encounter where a hazard becomes identifiable 900 milliseconds before contact. The player needs to recognize its direction and choose a response. A separate optional mission notice appears during the same interval.

A designer tests two versions. In the first, the notice appears 300 milliseconds before contact and stays visible until after the hazard resolves. In the second, the notice is deferred until the immediate decision has ended. The hazard rules, cue onset and response options remain identical.

| Version | Hazard information available | Optional notice competes during decision |
|---|---|---|
| Concurrent | 900 ms before contact | Yes |
| Deferred | 900 ms before contact | No |

The timing figures describe the opportunity, not a prediction of human reaction time. A participant could notice both messages, ignore the optional notice or fail to recognize the hazard for an unrelated reason.

Record the first cue noticed, the response attempted and whether the optional information can be retrieved afterward. An improvement in avoidance accompanied by a loss of important mission information may simply have moved the problem elsewhere.

Do not infer that all concurrent information is undesirable. A strategy game may require the player to compare several changing conditions at once. Separate information that contributes to the intended decision from information that merely arrives at the same time. Test the change within the real activity rather than measuring readability on a still image alone.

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

- Celia Hodent, [*The Gamer's Brain*](https://thegamersbrain.com/) (2017; official book site).

## Keep the information available after an interruption

A player opens a map to inspect a destination, then receives an urgent combat cue. Closing the map may be the correct immediate response, but reopening it at the default zoom and location introduces avoidable reconstruction work.

Test a comparison between resetting the map and restoring its previous location, zoom and selected destination. Record how long it takes to resume the original task and whether the player can still identify the destination.

Restoration must account for changed facts. If the destination is removed during the interruption, preserve the nearest useful context and explain the change rather than displaying an invalid selection.

The design goal is not to eliminate every interruption. It is to preserve useful task context when interruption isn't itself the intended challenge. See [[Game Design/Game UX UI and Accessibility Design/Menu Design and Navigation|menu navigation]].

## Distinguish useful planning from reconstructing information the game already knows

A fictional expedition asks players to choose a route using three known facts: their remaining air supply, the air cost of the route and the location of the next refill. Route selection is intended to be a resource-management decision.

A player has 60 air units. Route A costs 35 before the next refill. Route B costs 50. A weather change increases Route B's cost to 65 before departure. Assume these costs are exact within the fixture.

| Route | Original cost | Updated cost | Air remaining on arrival |
|---|---:|---:|---:|
| A | 35 | 35 | 25 |
| B | 50 | 65 | Not reachable with current air |

If the map shows the original estimate for B after the weather changes, remembering the old value is actively misleading. The important demand is deciding whether the route is worth its cost, not remembering a stale estimate.

Compare two prototypes. One requires the player to close the route map, inspect air in the equipment screen and return to the map. The other shows the current air supply beside the selected route's updated cost. Both preserve the need to choose between routes and manage resources.

Record whether participants recognize the updated condition, choose a feasible route and explain the trade-off. Distinguish errors caused by stale information from errors caused by misunderstanding the consumption rule. If a route cost is intentionally uncertain, represent an estimate or range rather than falsely presenting exact knowledge.

Use [[Game Design/Game UX UI and Accessibility Design/Information Architecture for Games|Information Architecture for Games]] to place information where it supports the task and [[Game Design/Game UX UI and Accessibility Design/Visual Hierarchy and Information Density|Visual Hierarchy and Information Density]] to decide how the relationship remains readable.
