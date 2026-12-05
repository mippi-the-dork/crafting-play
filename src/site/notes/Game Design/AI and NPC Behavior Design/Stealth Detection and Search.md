---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/stealth-detection-and-search/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on designing readable detection, investigation and recovery.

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

When a sound occurs during a search, decide whether it overrides the current location or creates another candidate. Test two simultaneous stimuli, loss of line of sight, reacquisition and a blocked search route. The [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Practicum\|Gatehouse Watch]] gives a small exact version of these rules.

See [[Game Design/AI and NPC Behavior Design/AI Perception and Awareness\|perception]] and [[Game Design/AI and NPC Behavior Design/AI Knowledge Memory and Beliefs\|memory and beliefs]] for the underlying information.

## Trace a search through a small encounter

A guard hears a sound at a storage room. It walks there, waits 2 seconds while checking the area, then checks one nearby hiding spot if that spot is reachable. It returns to its routine if no new evidence appears.

```mermaid
flowchart TD
    A["Hear sound"] --> B["Investigate position"]
    B --> C["Check area"]
    C --> D{"New evidence?"}
    D -->|Yes| E["Evaluate evidence"]
    D -->|No| F["Check nearby hiding spot"]
    F --> G["Return to routine if clear"]
```

This is a basic search sequence, not the complete guard state machine. A confirmed sighting can interrupt it at any point. A blocked route needs its own fallback and feedback.

Watch the player during the search. They should be able to work out which space is dangerous without knowing the exact algorithm. Test from behind a wall and from a place where the player can see the guard but the guard can't see them. Record which cues tell the player the search is still active.

A guard looking everywhere except an obvious hiding place can feel foolish. One that always checks the occupied hiding place can feel like it cheats. Choose candidates from actual evidence and level affordances, not hidden coordinates. See [[Game Design/AI and NPC Behavior Design/AI Perception and Awareness\|AI Perception and Awareness]] and [[Game Design/Level and Encounter Design/Level Design Practicum\|Level Design Practicum]].

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].
