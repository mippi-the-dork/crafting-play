---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/ai-perception-and-awareness/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on deciding what agents can detect and how awareness changes.

The player walks behind a guard, makes a noise and hides behind a crate. The guard turns toward the sound. That's a very different outcome from the guard immediately knowing where the player is.

Perception is the process through which an agent gains information. Awareness is a design description of what the agent has inferred or how alert it is. The system doesn't need to model human senses perfectly. It needs to support understandable behavior.

[[Game Design/Mathematics for Game Designers/Vectors Direction and Distance\|Vector distance]] and [[Game Design/Mathematics for Game Designers/Dot Product and Directional Tests\|dot products]] establish range and angular filters. [[Game Design/Design Tooling and Data-Driven Design/Gameplay Debug Visualization\|Debug overlays]] should display the actual sensing conditions.

## Define sensing rules

| Sense | Example inputs | Important limits |
|---|---|---|
| Sight | Range, viewing angle, line of sight, target properties. | Occlusion, lighting rules and update timing. |
| Hearing | Event position, intensity or category. | Range, obstruction rules and event lifetime. |
| Contact | Collision or damage event. | Source may be unknown. |
| Reports | Information communicated by another agent. | Sender knowledge, latency and validity. |

For a simplified vision cone, check whether a target lies within range and whether the angle between the agent's forward vector and the target direction is within the cone's half-angle. A line-of-sight test is a separate check. The cone alone doesn't see through a wall unless the game explicitly allows it.

## Decide when evidence changes behavior

A brief glimpse might increase suspicion without immediately causing pursuit. Sustained clear visibility might confirm the threat. Use different enter and exit thresholds where useful so a tiny change doesn't cause constant switching.

Martin Walsh's *Modeling Perception and Awareness in Tom Clancy's Splinter Cell Blacklist* in *Game AI Pro 2* is further reading on awareness and environmental information. Match actual internal state to what the player can reasonably understand.

Test edge of range, exact angle, occlusion, sound behind a wall, simultaneous stimuli and losing a target. See [[Game Design/AI and NPC Behavior Design/AI Knowledge Memory and Beliefs\|AI memory]] and [[Game Design/AI and NPC Behavior Design/Stealth Detection and Search\|stealth detection]].

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].
