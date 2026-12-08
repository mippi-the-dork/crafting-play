---
{"dg-publish":true,"permalink":"/game-design/theory/case-studies/upcoming-case-studies/the-sims-game-theory/","dg-note-properties":{}}
---

> **Status: Established.** This case study focuses on The Sims 4 (Maxis, 2014), with examples modeled around its life simulation structure. Expansions and updates can change particular actions and goals.

# The Sims

The Sims gives players influence over a household whose members have needs, relationships, activities and individual goals. A player can manage time and resources, guide behavior or watch an autonomous character make choices. The joy of the experience need not come from maximizing a score. Like the single-player decisions in the [[Game Design/Theory/Case Studies/Upcoming Case Studies/The Legend of Zelda - Breath of the Wild - Game Theory\|Breath of the Wild case study]], many household decisions are better described as planning than as formal strategic games.

Maxis and EA's *The Sims 4 Player's Guide* (2014) describes its sandbox structure and the goals provided by Aspirations. The publisher's *Whims, Aspirations, and Goals: A Quick Guide* (2014) discusses the original release's goal systems. Later updates changed some of those features, so the description needs a version context.

## Scheduling is not automatically game theory

A single Sim choosing among sleeping, eating, working or socializing is mainly a resource and scheduling problem. Time spent on one activity can't be spent on another. The importance of each activity depends on needs, opportunities and the player's goals.

Game theory becomes useful when several agents' choices interact. But a simulated character's actions may follow authored autonomy rules instead of independently optimizing a payoff. Do not claim that Maxis uses Nash equilibrium to choose actions.

## Worked example: Shared resources and competing needs

Consider two fictional household members who both want to use the same computer. Either can use it now or choose another activity. They choose at the same time, and overlap is costly. The numbers represent invented utility.

| A / B | Use computer | Other activity |
|---|---:|---:|
| Use computer | (0, 0) | (4, 2) |
| Other activity | (2, 4) | (1, 1) |

If B uses the computer, A prefers the other activity. If B does something else, A prefers the computer. B's incentives mirror A's. There are two pure Nash equilibria: one uses the computer and the other chooses another activity.

This exposes a coordination problem. A reservation, queue, priority rule or additional computer might resolve it differently. In a real life simulation, the actual autonomy and object-use rules determine what happens.

## Shared goals and self-directed play

A household can work toward income, relationships or a construction goal while individual characters have different priorities. Introducing another Sim can provide more possibilities and more coordination problems. Not every player wants household efficiency, though. Some want dramatic stories, creative building or deliberately difficult situations.

If the designer models all decisions as resource maximization, they may misread why players enjoy the simulation. See [[Game Design/Genre Dissection/Game Genres/Simulation#Life Simulation\|life simulation]] and [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|The Player Fantasy Motivation Framework]].

## Design exercise

Build a small household with two agents, one shared object and three activities. Give each agent different priorities. Compare manual control, a simple queue and autonomous scheduling.

| Question | Evidence |
|---|---|
| Are agent intentions readable? | Ability to predict or explain the next action |
| Do conflicts create choices? | Frequency of blocked actions and viable alternatives |
| Can players intervene? | How often queued or autonomous actions can be changed |
| Is behavior expressive? | Variety of outcomes and player-directed stories |

Use [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] to evaluate the communication of autonomous actions, and [[Game Design/Frameworks & Models/DDE Model/DDE Model\|DDE Model]] to trace rule changes into player-facing behavior.

## Resolve contention before characters start moving

Suppose two autonomous characters both rate the computer as their preferred object. They select it at the same time and walk across the house. One gets there first, while the other waits or abandons the action.

You could give the object a reservation system in your own simulation. A reservation is a temporary claim on an interaction slot, distinct from actually occupying it.

```mermaid
%%{init: {"flowchart":{"nodeSpacing":14,"rankSpacing":25,"padding":7}}}%%
flowchart TD
    A["Choose object"] --> B{"Slot free?"}
    B -->|Yes| C["Reserve"]
    B -->|No| D["Try another"]
    C --> E["Approach"]
    E --> F["Use or release"]
```

Set a timeout and release the reservation if the character can't reach the object, cancels the action or becomes unavailable. If you don't handle these cases, a character can effectively block an object without ever using it.

There's also a fairness problem. If the same character always wins simultaneous reservation requests, other characters may rarely satisfy their needs. You could use waiting time as a tiebreaker, provided the priority rules still allow urgent needs to take precedence.

Track abandoned actions, time spent waiting, and how long reservations go unused. This is an example of a design and engineering technique for resolving competition over resources, not an account of how Maxis implements object selection.

See [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Practice Exercise\|AI and NPC behavior practice exercise]].

## Schedule against a deadline, not just preference

Consider a fictional household with one workstation and two characters. Character A needs it for three minutes and has a deadline of four minutes from now. Character B needs it for two minutes and has a deadline of seven minutes. Assume uninterrupted use, instant handoff and both characters available.

| Order | A finishes | B finishes |
|---|---:|---:|
| A then B | 3 min | 5 min |
| B then A | 5 min | 2 min |

The first order meets both deadlines; the second misses A's. If both characters choose solely based on the duration of their own activity, they may prefer different orders. A scheduler can resolve the conflict without either character behaving as a formal strategic player.

The simplest priority rule is to compare how much time remains after a task is completed. A has one minute of spare time, B has five. But an urgent new task or a reservation that expires changes what the scheduler should do. Don't assume one ordering rule always works for every set of tasks.

### Test the right to change your mind

Run the schedule again with A canceling before reaching the workstation, B changing activity after reservation and a third character arriving while the workstation is occupied. Record accepted claims, releases, actual occupancy and waiting time.

If the player can manually redirect a character, define whether the redirection cancels a reservation immediately or waits for completion. A useful simulation should be able to recover from changes in player intent. The prioritization model is a design exercise, not a statement about Maxis's internal scheduler.

See [[Game Design/Multiplayer Design/Shared Objectives and Resources|shared resource reservations]] and [[Game Design/AI and NPC Behavior Design/AI Decision Making and Behavior Architecture|AI decision making]].

### References

Maxis and Electronic Arts, [*The Sims 4 Player's Guide*](https://cdn-assets-ts4.pulse.ea.com/Guide/TheSims4_Players_Guide.pdf) (2014) and [*Whims, Aspirations, and Goals: A Quick Guide*](https://www.ea.com/games/the-sims/the-sims-4/news/whims-aspirations-goals) (2014). These describe the original release. The household payoff matrix is a hypothetical example, not the game's AI implementation.
