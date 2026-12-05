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

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].
