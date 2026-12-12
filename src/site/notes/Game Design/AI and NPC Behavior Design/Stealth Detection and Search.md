---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/stealth-detection-and-search/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on designing readable detection, investigation and recovery.

A player hides behind a wall after a guard spots them. If the guard immediately moves to their new location, hiding has little value. If the guard forgets instantly, getting spotted may have no consequence.

## Differentiate stages of awareness

| Stage | Example behavior | Player opportunity |
|---|---|---|
| Unaware | Follow routine. | Observe and plan. |
| Suspicious | Look or investigate. | Hide or redirect attention. |
| Confirmed | Chase, warn or engage. | Escape, defend or interrupt. |
| Searching | Check last-known or plausible locations. | Relocate or remain hidden. |
| Returning | Resume a suitable routine. | Reenter the space. |

These are example states, not required parameters. Decide which cues let the player understand a change. A detection meter may be useful, but guards can also communicate through direction, posture and sound.

## Design the search

A last-known position is a piece of memory, not the player's current hidden position. A search might check the last-known area, then nearby valid hiding places or exit routes. Limit it by time, evidence or defined behavior. Avoid using hidden player coordinates to silently guide the search unless omniscience is an intentional rule.

When a sound occurs during a search, decide whether it overrides the current location or creates another candidate. Test two simultaneous stimuli, loss of line of sight, reacquisition and a blocked search route. The [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Practice Exercise\|Gatehouse Watch]] gives a small exact version of these rules.

See [[Game Design/AI and NPC Behavior Design/AI Perception and Awareness\|perception]] and [[Game Design/AI and NPC Behavior Design/AI Knowledge Memory and Beliefs\|memory and beliefs]] for the underlying information.

### Budget search activity without revealing hidden information

A fictional guard has six abstract search-time units after losing confirmed sight. It can check the last-known position for two units, a nearby alcove for three units or a second doorway for two units. Each check is performed at most once in this fixture. No new evidence arrives.

If the guard checks the last-known position and the alcove, one unit remains and the doorway check no longer fits. If it checks the last-known position and the doorway, two units remain and the alcove no longer fits. Both sequences are legal but inspect different locations.

The choice can depend on authored priorities, estimated reachability or previous observations. It must not depend on which location secretly contains the player unless the guard has obtained information that justifies that knowledge.

Suppose the alcove becomes inaccessible. Exclude it or report its failed execution according to the agreed rule. Whether a failed check consumes search time is a design choice. If it consumes all remaining time without useful behavior, the player may see the guard repeatedly attempting an impossible action instead of conducting a readable search.

Test the search with the hidden player in different locations while providing identical evidence inputs. The selected sequence should remain identical in a deterministic decision fixture. In a playable level, new observations may legitimately change that sequence. This distinction helps separate knowledge defects from sensing and movement problems.

## Trace a search through a small encounter

A guard hears a sound at a storage room. It walks there, waits 2 seconds while checking the area, then checks one nearby hiding spot if that spot is reachable. It returns to its routine if no new evidence appears.

```mermaid
%%{init: {"flowchart":{"nodeSpacing":12,"rankSpacing":24,"padding":7}}}%%
flowchart TD
    A["Hear sound"] --> B["Investigate<br/>position"]
    B --> C["Check area"]
    C --> D{"New evidence?"}
    D -->|Yes| E["Evaluate evidence"]
    D -->|No| F["Check nearby<br/>hiding spot"]
    F --> G["Return to<br/>routine if clear"]
```

This is a basic search sequence, not the complete guard state machine. A confirmed sighting can interrupt it at any point. A blocked route needs its own fallback and feedback.

Watch the player during the search. They should be able to work out which space is dangerous without knowing the exact algorithm. Test from behind a wall and from a place where the player can see the guard but the guard can't see them. Record which cues tell the player the search is still active.

A guard looking everywhere except an obvious hiding place can feel foolish. One that always checks the occupied hiding place can feel like it cheats. Choose candidates from actual evidence and level affordances, not hidden coordinates. See [[Game Design/AI and NPC Behavior Design/AI Perception and Awareness\|AI Perception and Awareness]] and [[Game Design/Level and Encounter Design/Level Design Practice Exercise\|Level Design Practice Exercise]].

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].

## Design a search area, not a hidden homing target

A guard last saw the player leave a corridor at junction A. From A, the player could reach a locker, a doorway or a stair within the next few seconds. The guard can investigate those locations using its knowledge of the space, not the player's hidden position.

| Candidate | Reason to inspect |
|---|---|
| Junction A | Last confirmed location |
| Locker | Accessible hiding place nearby |
| Doorway | Plausible exit from junction |
| Stair | Route into another search area |

A search policy might inspect the junction first, then one reachable candidate selected by distance or route plausibility. If two guards are searching, assign different candidates instead of having both inspect the same locker. Give each investigation a limit and a way to respond to fresh evidence.

A player who deliberately chooses an unexpected route should have a chance to escape. If every search just happens to choose the actual hidden location first, the system undermines that choice.

## Give the player a readable recovery window

After losing sight, the guard may continue pursuing toward the last confirmed location, check the area and then return to patrol. Communicate the difference between an active chase and an uncertain search through movement, posture, dialogue or a readable interface.

Test two hidden routes from the same last-seen point. With the same sensory events and controlled randomness, the guard should make the same initial search decisions in both cases unless the game explicitly has other evidence. See [[Game Design/AI and NPC Behavior Design/AI Knowledge Memory and Beliefs\|AI Knowledge Memory and Beliefs]] and [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Practice Exercise\|Gatehouse Watch]].

## Playable exercise: Watchtower

Reach the exit within eight ticks without detection. Advance, retreat or wait; collecting intel at the intel location also consumes one tick. Walkway is watched except when the current tick modulo three is two. Intel is watched except when the current tick modulo three is zero. All other locations are sheltered. The patrol state shown applies to the next action's destination, before the tick advances. Visible actions add two evidence; sheltered actions remove one to a minimum of zero. Four evidence causes immediate detection. Mastery requires collecting intel and never exceeding two evidence.

```play-lab
watchtower
```

Compare a direct route with a route that collects intel. Waiting in cover can reduce evidence and change the next patrol phase. The model enumerates 58 winning action sequences, including 4 mastery sequences. This is a deterministic timing exercise, not a geometric line-of-sight simulation.

### Branching patrol scenario

Select Branching patrol to choose between a short exposed route and a longer route through cover and an alcove. The map shows legal adjacent moves; waiting or collecting intel consumes one tick. Walkway is watched except at phase two; Intel is watched except at phase zero; Alcove is watched only at phase one. Other locations are always sheltered. Watched destinations add two evidence; clear destinations remove one. Four evidence causes detection. Escape within seven ticks; mastery also requires intel and peak evidence no higher than two. The model enumerates 156 winning and 14 mastery sequences. Compare route length with exposure and timing: the shortest route is not necessarily best for the optional objective.

### Experiment with the design

Change the tick limit, detection threshold or starting patrol phase. Four ticks cannot cover the five required moves, regardless of stealth skill. A different patrol phase changes the safe movement windows without changing the map. Raising the detection threshold may permit more mistakes, but does not change the mastery evidence cap. Compare solution counts and replay a previously successful route to distinguish timing difficulty from the tolerance for errors.


## Distinguish an investigation deadline from an evidence deadline

A fictional exploration game uses a caretaker who investigates disturbances in a greenhouse. A report observed at beat zero remains valid until the beginning of beat four. The caretaker receives it at beat one and needs two beats to reach the reported location, then two beats to inspect it. An investigation starts on the beat it is accepted, and each activity completes at the end of its final beat.

| Policy | Travel beats | Inspection beats | Inspection completed? |
|---|---|---|---|
| Evidence required only at acceptance | 1, 2 | 3, 4 | Yes |
| Evidence must remain valid throughout | 1, 2 | 3, canceled at 4 | No |
| Require enough remaining validity before acceptance | None | None | No |

The first policy permits an accepted activity to outlive its initiating evidence. The second cancels an unfinished inspection when the report expires. The third rejects the investigation because four activity beats do not fit inside the three remaining valid beats.

None of these policies grants the caretaker new information about the disturbance. Fresh evidence can establish a new investigation under its own rules. Expiration is not evidence that the greenhouse is clear.

Decide whether the report's lifetime limits acceptance, continued execution or both. A short information lifetime can accidentally prevent all useful investigations in a large level. Test different travel distances with the same observation and arrival times, then observe whether players can recognize the resulting investigation and recovery behavior.

See [[Game Design/AI and NPC Behavior Design/AI Knowledge Memory and Beliefs|observation validity]] and [[Game Design/AI and NPC Behavior Design/AI Decision Making and Behavior Architecture|activity commitment]].
