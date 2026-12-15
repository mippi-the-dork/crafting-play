---
{"dg-publish":true,"permalink":"/game-design/genre-dissection/game-genres/passive/","dg-note-properties":{}}
---

# Passive

> **Status: Needs Polish.** This is a working genre reference. The categories overlap, and these examples offer starting points for further study.

Passive experiences are a broad descriptive grouping for games or interactive works that demand relatively little continuous input. Idle and incremental games may involve strategic choices separated by automated progress. Relaxation games, ambient art and non-interactive media can instead focus on observation, atmosphere or expression. They don't all share a progression loop.

Design the role of attention. A player who steps away should know what happens in their absence, what persists and what needs active input. Low interaction does not mean low agency. A small number of choices can be meaningful when they affect an unfolding system. When the game advances without input, [[Game Design/Frameworks & Models/DORK Model/Progression Transparency\|progression transparency]] helps you decide which changes the returning player needs to understand and which can happen in the background.

### Prototype the attention loop

| Design choice | What to check |
|---|---|
| Active input | Does the player understand the consequences of intervening? |
| Automation | Can they predict what happens while absent? |
| Progress | Is a meaningful change visible when returning? |
| Exit | Can players stop without losing unreasonable progress? |
| Presentation | Does the experience work without demanding constant attention? |

Build a small system with one intervention and one automated process. Compare active use, a period away and a return. Make notification and time controls respectful. See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|The Player Fantasy Motivation Framework]] and [[Game Design/Genre Dissection/Genre Glossary\|Genre Glossary]].

**Games and related examples to study**

**Cookie Clicker (2013)**: Manual actions, automated production and upgrades create a changing relationship between input and accumulated resources.

**AdVenture Capitalist (2014 original launch)**: Automated businesses and reinvestment illustrate an incremental economy with periods of low input.

**Rusty's Retirement (2024)**: A small desktop farming experience combines automation and optional intervention rather than demanding continuous attention. The [developer-published description](https://store.steampowered.com/app/2666510/Rustys_Retirement/) explicitly describes its desktop idle-farming format. This documents intended use, not evidence of reduced stress or improved productivity.

## Design a return that does not demand constant attention

Imagine a calm garden simulation. At the start of a session, the player chooses one of two seed types and decides where to plant it. Growth continues without input. After a chosen interval, the plant becomes a new shape that the player can inspect or rearrange.

The small activity is select, place and observe. A visit lets the player compare growth and make a new arrangement. Repeated visits develop a garden shaped by previous choices. There is no daily streak, timed loss or reward for staying online.

| Return state | What the player should see |
|---|---|
| Plant still growing | What changed and whether any input is useful |
| Plant mature | The outcome of the earlier choice |
| Long absence | A stable garden that can be understood without reviewing every event |

Prototype three plants with different appearances and growth patterns. Support a time skip for testing so you can evaluate returning without waiting for real time. Compare an uninterrupted visit with a return after a simulated day.

If a player asks what they missed, investigate whether the game communicates the changes clearly. If they feel they have to keep checking the screen, ask which rule or signal created that expectation. The solution may be to remove a deadline rather than add notifications. If observation is the intended experience, let inaction remain a valid choice.

See [[Game Design/Frameworks & Models/DORK Model/Progression Transparency\|progression transparency]] and [[Game Design/Game UX UI and Accessibility Design/Game UX Design Practice Exercise\|the game UX practice exercise]]. Compare [[Game Design/Genre Dissection/Game Genres/Simulation\|Simulation]] when intervention becomes the main source of decisions.

## Make offline progress explainable

An idle workshop produces 6 fictional components per hour and has room to store 18. It begins empty. Assuming a constant production rate, the time to fill is three hours.

$$
Q(t)=\min(18,6t)
$$

Here $t$ is elapsed time in hours. The cap limits storage, not the player's ability to return.

```mermaid
xychart-beta
    x-axis "Hours away" [0, 1, 2, 3, 4, 5]
    y-axis "Stored components" 0 --> 18
    line [0, 6, 12, 18, 18, 18]
```

If the player returns after five hours, explain that 18 components are ready and production paused when storage filled. Don't suggest that the player lost something by being away.

Test the same return summary when the storage is empty, partly full and full. Also test whether spending components resumes production correctly. If time advances across a closed session, the implementation needs explicit rules for elapsed time and duplicate claims.

Use [[Game Design/Advanced Systems and Economy Design/Economy Modeling and Simulation#Reproduce the balance model in a spreadsheet\|the resource balance spreadsheet]] to compare this capped system with an uncapped balance model, and [[Game Design/Live Game Design and Operations/Retention and Healthy Engagement\|healthy engagement]] to consider whether the return loop respects player time.

# Idle Games

Idle games allow progress without constant input. They may continue while the game is open, use elapsed time to calculate offline progress or require periodic decisions. The player usually influences what the automated system does.

Define what time represents and how progress is computed when players return. Show the amount produced and any cap or limit. Keep options voluntary and avoid pressuring players to check in constantly. Test the system with different session lengths, clock changes and offline periods.

**Games and related examples to study**

**Cookie Clicker (2013)**: Cookie Clicker provides a contrast between manual production and automated generators.

**AdVenture Capitalist (2014)**: AdVenture Capitalist uses businesses and managers to automate production, with reinvestment decisions between periods of observation.

**AFK Arena (2019)**: Automated combat and idle resource collection coexist with character and team choices. Study the separation of active strategy and automatic progress.

# Incremental Games

Incremental games center on growth through repeated actions, investments or automated production. Growth can be exponential, linear or irregular. Large numbers alone do not make the decisions interesting.

Define what changes when a resource threshold is reached. A new upgrade should ideally change options, priorities or the structure of the system, not merely prolong the same action. Show costs and actual output changes. Test early, intermediate and late states without assuming players need to remain engaged indefinitely.

**Games and related examples to study**

**A Dark Room (2013)**: The interface and available systems change as the player discovers more about the world.

**Universal Paperclips (2017)**: Production, investment and newly introduced systems change the scale and context of decisions.

**Antimatter Dimensions (2016)**: Interacting generators and resets illustrate layered progression and changing number scales.

# Clicker Games

Clicker games use repeated input as a primary means of operating a system, often alongside automation or upgrades. They overlap with idle games but may emphasize active interaction more heavily.

A repetitive action needs a clear purpose and accessible alternatives. Do not require excessive rapid clicking to participate. Decide where automation becomes available and whether the player can choose a different role for active input. Test long sessions for comfort, not just resource gain.

**Games and related examples to study**

**Cookie Clicker (2013)**: Cookie Clicker combines a manual production action with automated upgrades.

**Clicker Heroes (2014)**: Clicking and character purchases interact with automatic damage and enemy progression.

**AdVenture Capitalist (2014)**: AdVenture Capitalist uses initial manual business actions and later automation as contrasting interaction states.

# Relaxation Games

Relaxation games aim to offer a low-pressure or restorative experience. That goal is subjective. A relaxed player may still enjoy structured challenges, and a slow or quiet game may feel frustrating to someone else.

Identify what removes pressure: no timer, forgiving failure, self-directed goals, predictable feedback or room to experiment. Avoid turning collection or completion into an obligation when that conflicts with the goal. Test different reactions without assuming a universal emotional effect. See [[Game Design/Frameworks & Models/Emotioneering Model/Defining Emotional Objectives in Game Design\|Defining Emotional Objectives in Game Design]].

**Games and related examples to study**

**Unpacking (2021)**: Placing objects in spaces combines arrangement, environmental storytelling and low-pressure puzzle constraints.

**A Short Hike (2019)**: Self-directed exploration, traversal and optional activities support a gentle pace.

**Dorfromantik (2021 early access, 2022 full release)**: Tile placement and building scenery combine scoring with comparatively low-pressure presentation.

# Ambient Games

Ambient games and interactive art use sound, visuals, evolving environments or small actions to create atmosphere. They can be intended for brief attention or continuous presence rather than a conventional win condition.

Decide whether the player controls the experience, observes changes or alternates between the two. Keep audio and motion options available, especially for long sessions. A small interaction should still produce a recognizable change. Test whether background presentation becomes distracting in the context where the work is intended to run.

**Games and related examples to study**

**Electroplankton (2005)**: Touch interactions with animated creatures produce musical or visual changes.

**Mountain (2014)**: An evolving digital mountain offers limited interaction and emphasizes observation.

**Rusty's Retirement (2024)**: Rusty's Retirement combines an ambient desktop presence with practical farming and automation decisions.

# Screensaver Games

Screensaver games is a descriptive label for works intended to be watched with little or no ongoing input. A screensaver, generative artwork or simulation is not necessarily a game.

Decide whether the work actually has player actions, goals or meaningful choices. If the purpose is visual observation, prioritize performance, transitions, accessibility and the ability to stop. Do not hide system activity or interfere with other applications. If users can change rules, make the effects visible.

**Games and related examples to study**

**Electric Sheep (1999 onward)**: A distributed generative visual project, included as an adjacent example of evolving imagery rather than a conventional game.

**Mountain (2014)**: A limited-interaction digital artwork and simulation.

**Conway's Game of Life (1970, digital implementations)**: A cellular automaton generates complex patterns from simple local rules. Despite the name, it does not require participants or conventional game goals.

# Non-interactive Experiences

Non-interactive experiences are media or sequences that do not require input to continue. They may coexist within interactive games, but they are not mechanically equivalent to games. The distinction is useful when studying cinematics, autoplay and observation.

Define when control transfers between authored media and player action. Players should know when they can interact and when they cannot. Provide playback, skipping, pausing or captions where appropriate. Do not report completion of a cinematic as evidence that a player mastered a skill.

**Games and related examples to study**

**Mountain (2014)**: Mostly observational play with limited input, not entirely non-interactive.

**The Matrix Awakens: An Unreal Engine 5 Experience (2021, cinematic sequences)**: Cinematic portions illustrate presentation without player control, while other sections contain interactive exploration and action.

**Everything (2017, autoplay mode)**: Autoplay offers a contrast to the player's active navigation and transformation.

# Watching Simulators

Watching simulators is a local label for experiences centered on observing an evolving system or interpreting its visible state. An observation-based task can be highly active if the player must identify patterns, inspect evidence or make decisions.

Make the difference between observation and intervention clear. Provide tools to inspect the system, pause or replay if those actions support the goal. When a decision has consequences, preserve the relevant evidence long enough to reason about it. See [[Game Design/Genre Dissection/Game Genres/Simulation\|Simulation]] and [[Game Design/Genre Dissection/Game Genres/Adventure#Interactive Fiction\|Interactive Fiction]].

**Games and related examples to study**

**Conway's Game of Life (1970, digital implementations)**: A compact model for watching complex behavior arise from local rules.

**Papers, Please / The Return of the Obra Dinn (inspection and deduction comparisons)**: Both require active interpretation and decisions, so they are useful adjacent examples, not idle watching simulators.

**Mountain (2014)**: Observation of an evolving world rather than a demanding inspection task.

# Interactive Experiences

Interactive experiences include works with player input but few conventional goals or scoring rules. The label is deliberately broad. An interactive installation, exploration work and narrative game may demand very different types of attention.

Define the player's available agency and what the experience communicates through it. An action can be meaningful because it changes perception, pacing or interpretation, even when there is no win condition. Keep basic controls legible and let players discover what their actions affect. See [[Game Design/Frameworks & Models/Emotioneering Model/Prioritizing Player Agency\|Prioritizing Player Agency]].

**Games and related examples to study**

**Proteus (2013)**: Movement and exploration change an audiovisual environment without a conventional quest structure.

**The Stanley Parable (2013)**: Player choices and narrator responses invite reflection on authorship and agency.

**Everything (2017)**: Changing perspective and controlling different entities supports exploratory interactions with a modeled world.


## Define what can happen during an absence

A fictional ambient workshop produces two material units per completed hour of absence, up to a storage capacity of twelve. The player leaves with four stored units. No materials are consumed while they are away.

| Completed hours away | Potential production | Stored on return |
|---|---:|---:|
| 1 | 2 | 6 |
| 3 | 6 | 10 |
| 4 | 8 | 12 |
| 8 | 16 | 12 |

The storage rule prevents the balance from exceeding twelve. It does not mean the player lost materials they previously owned. If production stops when full, communicate that distinction rather than describing unproduced materials as a loss.

Test returning before capacity is reached, exactly at capacity and after a long absence. Define how interrupted sessions, changes to the system clock and saving during a transition affect the calculation. Engineering should select the appropriate time source; design specifies the intended limits and player-facing consequences.

Avoid presenting the capacity as a threat that requires constant checking. If a relaxed experience is the goal, reaching capacity should remain understandable and the player should be able to resume without punishment for being away. Consider whether the cap serves a meaningful planning decision at all.

Use [[Game Design/Advanced Systems and Economy Design/Economy Modeling and Simulation|economy modeling]] to review conservation and [[Game Design/Frameworks & Models/Emotioneering Model/Exploring and Identifying Player Motivations and Goals|player motivations]] to examine whether returning serves the intended experience.
