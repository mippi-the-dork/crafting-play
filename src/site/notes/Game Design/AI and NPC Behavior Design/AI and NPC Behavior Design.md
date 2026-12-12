---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/ai-and-npc-behavior-design/","dg-note-properties":{}}
---

> **Status: In Development.** This study path establishes the foundations. Specialized techniques, production case studies and deeper implementation topics will continue to be developed.

The player sees a guard investigate a noise, an ally choose a route or a merchant respond to changing conditions. The internal system could be simple or complicated. What matters is that its behavior supports the experience and can be understood, authored and tested.

Start with [[Game Design/AI and NPC Behavior Design/Game AI Fundamentals\|game AI fundamentals]] and [[Game Design/AI and NPC Behavior Design/Behavior Intent and Agent Roles\|behavior intent]]. Then distinguish [[Game Design/AI and NPC Behavior Design/AI Perception and Awareness\|perception]], [[Game Design/AI and NPC Behavior Design/AI Knowledge Memory and Beliefs\|knowledge]], [[Game Design/AI and NPC Behavior Design/AI Decision Making and Behavior Architecture\|decisions]] and [[Game Design/AI and NPC Behavior Design/AI Navigation and Movement\|movement]]. These layers have different failure modes.

## Find the problem you're working on

| Chapter | What you'll practice |
|---|---|
| [[Game Design/AI and NPC Behavior Design/Game AI Fundamentals\|Game AI Fundamentals]] | Designing npc behavior for the player experience. |
| [[Game Design/AI and NPC Behavior Design/Behavior Intent and Agent Roles\|Behavior Intent and Agent Roles]] | Specifying what an agent contributes to play. |
| [[Game Design/AI and NPC Behavior Design/AI Perception and Awareness\|AI Perception and Awareness]] | Deciding what agents can detect and how awareness changes. |
| [[Game Design/AI and NPC Behavior Design/AI Knowledge Memory and Beliefs\|AI Knowledge Memory and Beliefs]] | Separating world facts from what an agent knows. |
| [[Game Design/AI and NPC Behavior Design/AI Decision Making and Behavior Architecture\|AI Decision Making and Behavior Architecture]] | Choosing decision models that support the intended behavior. |
| [[Game Design/AI and NPC Behavior Design/Finite State Machines for Game AI\|Finite State Machines for Game AI]] | Designing states, transition conditions and priorities. |
| [[Game Design/AI and NPC Behavior Design/Behavior Trees for Game Designers\|Behavior Trees for Game Designers]] | Reading behavior trees as structured decisions and actions. |
| [[Game Design/AI and NPC Behavior Design/Utility-Based AI\|Utility-Based AI]] | Selecting between competing actions using scores. |
| [[Game Design/AI and NPC Behavior Design/Goal-Oriented Planning\|Goal-Oriented Planning]] | Designing goals, actions, requirements and effects. |
| [[Game Design/AI and NPC Behavior Design/AI Navigation and Movement\|AI Navigation and Movement]] | Separating route selection from locomotion and local avoidance. |
| [[Game Design/AI and NPC Behavior Design/AI Affordances and Smart Objects\|AI Affordances and Smart Objects]] | Making world interactions usable by non-player agents. |
| [[Game Design/AI and NPC Behavior Design/Stealth Detection and Search\|Stealth Detection and Search]] | Designing readable detection, investigation and recovery. |
| [[Game Design/AI and NPC Behavior Design/Combat AI and Tactical Positioning\|Combat AI and Tactical Positioning]] | Decisions that create readable threats, counterplay and spatial pressure. |
| [[Game Design/AI and NPC Behavior Design/Group AI and Coordination\|Group AI and Coordination]] | Designing multiple agents that act together without overwhelming each other or the player. |
| [[Game Design/AI and NPC Behavior Design/Companion and Ally Behavior\|Companion and Ally Behavior]] | Supporting player intentions through allied npcs. |
| [[Game Design/AI and NPC Behavior Design/NPC Routines and Schedules\|NPC Routines and Schedules]] | Creating repeatable daily activity that supports gameplay and believable places. |
| [[Game Design/AI and NPC Behavior Design/Social NPCs and Relationships\|Social NPCs and Relationships]] | Creating understandable social behavior and interactions. |
| [[Game Design/AI and NPC Behavior Design/Wildlife Crowds and Ambient Agents\|Wildlife Crowds and Ambient Agents]] | Populating a world with useful behavior at appropriate simulation detail. |
| [[Game Design/AI and NPC Behavior Design/AI Directors and Encounter Pacing\|AI Directors and Encounter Pacing]] | Coordinating encounters and pressure above the individual agent level. |
| [[Game Design/AI and NPC Behavior Design/AI and World System Integration\|AI and World System Integration]] | Coordinating agent decisions with shared environmental state, quests and access. |
| [[Game Design/AI and NPC Behavior Design/AI Simulation and Performance Budgets\|AI Simulation and Performance Budgets]] | Defining acceptable agent detail and behavior at scale. |
| [[Game Design/AI and NPC Behavior Design/AI Authoring and Debugging\|AI Authoring and Debugging]] | Helping designers inspect, tune and maintain agent behavior. |
| [[Game Design/AI and NPC Behavior Design/AI Playtesting and Verification\|AI Playtesting and Verification]] | Testing agent decisions, execution and player interpretation. |
| [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Practice Exercise\|AI and NPC Behavior Practice Exercise]] | Perception, limited knowledge, priority and decision timing. |

### Work backward from the behavior the player needs

Suppose a player enters a courtyard and expects to distract a guard long enough to reach a gate. The guard needs to notice a disturbance, interpret the evidence, select an investigation, reach a legal destination and eventually return to its post. The player needs to understand enough of that sequence to make a decision.

```mermaid
flowchart TD
    A[Define intended play] --> B[Define agent role]
    B --> C[Specify evidence]
    C --> D[Choose activity]
    D --> E[Execute and report]
    E --> F[Observe player response]
```

Use [[Game Design/AI and NPC Behavior Design/Behavior Intent and Agent Roles|agent roles]] to define why the guard exists. Then use [[Game Design/AI and NPC Behavior Design/AI Perception and Awareness|perception]] and [[Game Design/AI and NPC Behavior Design/AI Knowledge Memory and Beliefs|knowledge and memory]] to determine which facts it can act on. The [[Game Design/AI and NPC Behavior Design/AI Navigation and Movement|navigation chapter]] covers the difference between choosing a destination and successfully reaching it.

A guard that never investigates might have failed at any of these stages. Start with the first incorrect observable result. Use [[Game Design/AI and NPC Behavior Design/AI Authoring and Debugging|debugging]] to capture the evidence and [[Game Design/AI and NPC Behavior Design/AI Playtesting and Verification|verification]] to distinguish functional defects from problems in the experience.

The goal is not to make every agent sophisticated. It is to provide dependable behavior that supports the intended activity, whether the agent is a major opponent, a companion or a background worker.

## Connect the study paths

Use [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]] for environmental rules and [[Game Design/AI and NPC Behavior Design/AI and World System Integration\|AI and world integration]] for the relationship between those rules and agents. [[Game Design/Combat Design/Combat Design\|Combat Design]] focuses on the player's encounter with threats, and [[Game Design/Narrative and Quest Design/Narrative and Quest Design\|narrative design]] covers character motivation and authored story.

The [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Practice Exercise\|Gatehouse Watch]] exercise tests a finite agent decision model with limited information. Its world counterpart, [[Game Design/World Design and Environmental Systems/World Design Practice Exercise\|Tidebreak Basin]], models changing access and route costs.

## Follow one NPC from design to production

Suppose a level designer needs a guard who makes a courtyard difficult to cross without making stealth impossible. Start with where the guard should direct attention, what a player can observe and how they can regain safety after a mistake. Don't start by choosing a graph editor.

| Stage | Design work |
|---|---|
| Intent | Define the threat, opportunities and limits |
| Information | Specify sight, sounds, reports and memory |
| Decision | Define priorities, goals and interruptions |
| Execution | Establish movement, animation and world interactions |
| Feedback | Telegraph what the guard believes and intends |
| Verification | Test rules, path failures and player interpretation |

If the guard walks into a wall, identify which stage failed. If it reaches the intended destination but players think it has perfect knowledge, inspect the information and feedback stages. A different planning algorithm may solve neither problem.

Try [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Practice Exercise\|Gatehouse Watch]] as a starting exercise, then build a small greybox with actual sight tests and blocked routes. Use [[Game Design/AI and NPC Behavior Design/AI Authoring and Debugging\|AI Authoring and Debugging]] to inspect the decisions. Compare the original goal with player behavior before deciding whether further simulation detail is worthwhile.

For a more production-oriented study of AI, read [[Game Design/AI and NPC Behavior Design/Behavior Intent and Agent Roles\|Behavior Intent and Agent Roles]], [[Game Design/AI and NPC Behavior Design/AI Decision Making and Behavior Architecture\|AI Decision Making and Behavior Architecture]] and [[Game Design/AI and NPC Behavior Design/AI Simulation and Performance Budgets\|AI Simulation and Performance Budgets]] together. An architecture needs to support the way your team will create, tune, verify and maintain NPCs, not just the initial prototype.

## Trace a behavior from world event to player opportunity

A fictional station worker is supposed to pause maintenance when a service request arrives, acknowledge the request, travel to the service counter and resume maintenance afterward. The player needs to know whether service is forthcoming, even if the counter is temporarily inaccessible.

| Layer | Expected observation | Example first failure |
|---|---|---|
| World state | Request exists | Interaction never creates request |
| Agent information | Worker receives request | Request not delivered to worker |
| Decision | Service selected | Higher priority maintenance never yields |
| Eligibility | Counter available | Counter reserved or inaccessible |
| Execution | Worker reaches counter | Route or movement fails |
| Result | Service confirmed | Arrival incorrectly treated as completion |
| Recovery | Maintenance resumes | Old request remains active |

The same visible symptom, a worker who never serves the player, can originate in different layers. Test each layer from a known starting state. Keep the request identity stable throughout the trace so repeated requests cannot be mistaken for a single unfinished activity.

The player-facing requirement is that the worker responds to a valid request within the intended conditions, communicates any meaningful delay and returns to a useful activity. The internal representation of requests, navigation and task execution belongs to the relevant system owners.

See [[Game Design/AI and NPC Behavior Design/AI and World System Integration|world integration]] and [[Game Design/AI and NPC Behavior Design/AI Affordances and Smart Objects|world affordances]] for the shared dependencies.

## Further reading

- Steve Rabin (editor), [*Game AI Pro: Collected Wisdom of Game AI Professionals*](https://www.routledge.com/Game-AI-Pro/Rabin/p/book/9781466565968) and subsequent volumes. The [official chapter index](https://www.gameaipro.com/) provides authorized downloads of the first three volumes and the 2021 online edition.
- Jeff Orkin, [*Three States and a Plan: The AI of F.E.A.R.*](https://gdcvault.com/play/1013459/Three-States-and-a-Plan) (GDC, 2006).
- Martin Walsh, [*Modeling Perception and Awareness in Tom Clancy's Splinter Cell Blacklist*](https://www.gameaipro.com/), *Game AI Pro 2*, chapter 28.
- Alex J. Champandard and Philip Dunstan, [*The Behavior Tree Starter Kit*](https://www.gameaipro.com/), *Game AI Pro*, chapter 6.
- Bill Merrill, [*Building Utility Decisions into Your Existing Behavior Tree*](https://www.gameaipro.com/), *Game AI Pro*, chapter 10.
- Kevin Dill, [*Dual-Utility Reasoning*](https://www.gameaipro.com/), *Game AI Pro 2*, chapter 3.

Use [[Game Design/Technical Game Design/Technical Game Design\|technical design]] for integration contracts and [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|game mathematics]] for [[Game Design/Mathematics for Game Designers/Dot Product and Directional Tests\|directional tests]], route graphs and decision scoring.
