---
{"dg-publish":true,"permalink":"/game-design/core-mechanics-and-systems-design/core-gameplay-loops-and-progression/","dg-note-properties":{}}
---

> **Status: Polished.** A foundation for identifying gameplay loops, their scale and their relationship to progression.

If you describe an RPG as "fight, loot, level up, repeat," you've described a broad structure. You haven't yet explained what makes fighting interesting or what players think about while they do it. [[Game Design/Level and Encounter Design/Spatial Pacing and Intensity\|Spatial pacing]] examines how spaces and transitions influence the timing of those activities.

A gameplay loop is a recurring pattern of activity and consequences. It might describe a few seconds of interaction, an encounter, a mission or a repeated session. Some games contain loops that aren't primarily about progress, rewards or winning. A player can repeat an activity because it's expressive or enjoyable in itself. [[Game Design/Combat Design/Combat Loops and Decision Making\|Combat loops]] looks at the smaller decision cycle inside an encounter.

Emmanuel Guardiola's *The Gameplay Loop: A Player Activity Model for Game Design and Analysis* (2016) proposes a way of modeling how players move between activities, including thought and observation that may not directly appear in the game state. He distinguishes this from broad objective, challenge and reward cycles and the input/feedback interaction loop. Choose the scale of the model based on what you need to find out.

## Look at three scales

Imagine a game about repairing remote relay stations.

| Scale | Typical activities | Question to ask |
|---|---|---|
| Moment to moment | Look at cable, choose tool, connect, observe response | Is there an interesting or expressive action here? |
| Encounter or task | Find a broken relay, diagnose failure, restore power, check equipment | Does the sequence give the player useful decisions and variation? |
| Session or longer | Prepare, travel, recover resources, improve the station, choose next job | Does the player have a reason to pursue another task, or a satisfying reason to stop? |

These scales aren't universal time ranges. A move in a slow strategy game can take minutes. A small puzzle might be the entire experience.

## Map what the player actually does

Write verbs, including actions that don't require input. For example:

```text
Observe fault
  -> Choose a likely cause
  -> Select and use a tool
  -> Observe result
  -> Fault fixed? Yes: test the relay
                  No: reconsider the cause
  -> Choose the next task or finish
```

This is a model of activity, not a required sequence of UI screens. It tells you where the player might stop thinking, where an effect needs to be communicated and where the loop can branch or end. A failure may send the player to an earlier activity or a different one. Don't rely on a successful run when mapping the loop.

A simple task-level loop for a repair game. The reward is one consequence, not the whole loop.

```mermaid
flowchart TD
    A["Choose a broken relay"] --> B["Inspect and diagnose"]
    B --> C["Choose a repair action"]
    C --> D["Observe the result"]
    D -->|"Not fixed"| B
    D -->|"Appears fixed"| G["Test relay"]
    G -->|"Test fails"| B
    G -->|"Test passes"| E["Decide what to do next"]
    E -->|"Another job"| A
    E -->|"Finish"| F["End session"]
```

## Separate loop from reward

A reward is a result that a player values. An incentive is a reason to choose a particular action. Neither term means a loop.

If the repair action is tedious but gives a valuable currency, players might perform it repeatedly. That behavior is consistent with pursuing the currency, but repetition alone doesn't establish the player's motive or whether the action itself is enjoyable. Watch what happens if you give the same reward through a different activity. Are players interested in the activity or only in getting past it?

A reward might be new information, access to a place, a changed relationship or the satisfaction of a good performance. There's no need to attach a currency to every loop.

## Connect progression to decisions

Progression is a change in capability, knowledge, opportunities or state over time. It can alter the loop instead of just increasing the numbers. [[Game Design/Advanced Systems and Economy Design/Progression Curves and Gates\|Progression curves and gates]] provides a way to calculate accumulated costs and access thresholds across a longer loop.

| Kind of progression | Relay example | Possible problem |
|---|---|---|
| Capability | A tool reaches higher equipment | Early tools become irrelevant |
| Knowledge | Learn how to diagnose more fault types | Later tasks require information the player never learned |
| World state | Restored stations reveal more routes | Returning players can't tell what changed |
| Expression | Customize a repair kit | Choices are cosmetic when players expect mechanical differences |
| Narrative | Earn the trust of a remote settlement | A relationship advances independently of the player's actions |

A progression system has its own maintenance cost. Don't introduce ten new upgrades if three distinct choices create the intended experience. Use [[Game Design/Frameworks & Models/DORK Model/Progression Transparency\|Progression Transparency]] to decide what the player needs to know, and [[Game Design/Core Mechanics and Systems Design/Resource Flows and Feedback Loops\|Resource Flows and Feedback Loops]] to study what accumulated resources do over time.

## Diagnose a weak loop

| Observation | Possible explanation | First test |
|---|---|---|
| Players repeat one repair method | Alternatives are worse or not understood | Show and test a situation that favors each method |
| Players ignore diagnosis | Trying every tool is cheaper than reasoning | Compare the cost and information from blind attempts |
| Players stop after the first job | Later jobs aren't distinct or the first is a satisfactory ending | Observe their next decision without assuming stopping is failure |
| Players avoid a supposedly core feature | It fights for the same attention as another task | Test timing and separation of the activities |
| The loop works in a prototype but not in a mission | Layout, pacing or other rules change the context | Play the interaction in a representative space |

The [[Game Design/Genre Dissection/The Hybridization Collision Matrix\|hybridization matrix]] can help investigate conflicts between demanding activities. The [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|health check]] helps a team decide which hypothesis to investigate first.

## Exercise: remove the middle

Map one recurring activity in a prototype. Temporarily remove one step. If removing resource sorting makes the experience better and nothing meaningful is lost, maybe it isn't a core part of the experience. If removing travel also removes anticipation, route planning and discovery, then travel may be doing work you didn't recognize. Restore the step, change its rules and test again.

Keep the part that serves the player's experience, not the part that makes the loop diagram look tidy.

## Check what the player repeats

The Marsh Warden job might begin with observing a creature, choosing a tool and opening a safe route. A later campaign could introduce equipment upgrades, settlement work and travel. These additional activities are only useful if their relationship to the core experience is worth the time they require.

| Loop | Experience it supports | What to watch for |
|---|---|---|
| Observe, interpret, act | Learn a creature's behavior | Clues always reveal a single obvious answer |
| Complete a crossing job | Resolve danger through preparation | Success depends mostly on resource grinding |
| Return and prepare for a new job | Build on learned knowledge | Repeated menu work replaces the field activity |

```mermaid
flowchart TD
    A["Observe and prepare"] --> B["Resolve job"]
    B --> C["See changes"]
    C --> D["Choose next job"]
    D --> A
```

After a job, settlement changes, new tools or lessons can all affect the player's next preparation. The loop shows the repeating activity rather than every possible reward.

Record a complete session rather than a single successful encounter. In a fictional ten-minute trace, a player may spend six minutes comparing items and two minutes in the field. That isn't automatically wrong. It is a reason to ask whether managing equipment is an intended activity or a cost created by the interface.

Test a version with fewer preparation steps but the same encounter choices. If players lose a useful sense of planning, restore the decision that mattered. If they can spend more time doing what they wanted without losing any meaningful choice, keep the simpler loop.

See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Worked example: Marsh Warden\|Marsh Warden example]] and [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives#Reward the job rather than the incidental action\|the reward design example]].

## Use a loop trace to find where the activity breaks down

For a related analytical lens, see [[Game Design/Frameworks & Models/AGE Framework/AGE framework\|AGE framework]]. Trace a player action into a repeated activity before evaluating the experience it produces. The framework is a way to frame the question, not a substitute for testing the feature.

Suppose two fictional repair sessions each last ten minutes. In both, the player has two minutes of field activity. The remaining time is distributed differently.

| Activity | Trace A | Trace B |
|---|---:|---:|
| Choose job and prepare | 6 min | 2 min |
| Field activity | 2 min | 2 min |
| Travel and loading | 1 min | 5 min |
| Review results | 1 min | 1 min |
| Total | 10 min | 10 min |

The field activity occupies 20% of both sessions, but the apparent bottleneck is different. In A, investigate preparation decisions and menu friction. In B, investigate travel, loading and whether the journey has its own useful decisions. A single time-per-loop metric would hide that distinction.

Use a trace of actual player actions and record where they intended to stop. Treat time spent thinking or exploring as an activity, not automatically as waste. Don't remove a decision just to increase completions per hour.


## Check whether progression changes the activity or only its output

A gathering loop asks players to identify a resource, reach it, extract it and return it to a workshop. An upgrade doubles the amount collected per visit. Another upgrade reveals previously hidden deposits on the map.

Both could improve progression, but they affect different parts of the repeated experience.

| Upgrade | Immediate effect | Question to investigate |
|---|---|---|
| Double extraction yield | More resources per successful visit | Does the player need fewer repetitions? |
| Reveal hidden deposits | More information before choosing a destination | Does planning become more interesting or unnecessary? |
| Allow extraction while moving | Change execution and exposure to danger | Does a new traversal strategy become possible? |

Suppose each ordinary trip yields four resources and the next goal costs 24. With no other sources or costs, six successful trips are required. Doubling the yield reduces this to three trips. This arithmetic describes the number of required repetitions, not the enjoyment of the loop.

If the activity remains identical, faster progression may be a welcome reward but may not provide enough variety across the intended playtime. If the new information eliminates every meaningful route decision, the upgrade might weaken a central part of the experience.

Trace the loop before and after the upgrade. Identify which player decisions disappear, which become easier and which new ones become available.

Use [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs|trade-offs]] and [[Game Design/Advanced Systems and Economy Design/Game Economy Fundamentals|economy fundamentals]] to separate the experience from the reward schedule.

For defining when an individual activity ends without ending the entire game, see [[Game Design/Core Mechanics and Systems Design/Game Rules Goals and End Conditions|Game Rules Goals and End Conditions]].

## Further reading

- Emmanuel Guardiola, [*The Gameplay Loop: A Player Activity Model for Game Design and Analysis*](https://doi.org/10.1145/3001773.3001791) (2016), ACE conference proceedings.
- Carlo Fabricatore, [*Underneath and Beyond Mechanics: An Activity-Theoretical Perspective on Meaning-Making in Gameplay*](https://pure.hud.ac.uk/en/publications/underneath-and-beyond-mechanics-an-activity-theoretical-perspecti/) (2018).
- Ernest Adams and Joris Dormans, [*Game Mechanics: Advanced Game Design*](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273) (2012).