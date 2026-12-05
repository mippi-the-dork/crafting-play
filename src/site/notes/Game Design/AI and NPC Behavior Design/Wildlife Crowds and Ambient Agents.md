---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/wildlife-crowds-and-ambient-agents/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on populating a world with useful behavior at appropriate simulation detail.

A flock of birds flies away when the player approaches. That small reaction can help a space feel inhabited without requiring each bird to have a long-term goal or personality.

Ambient agents can establish activity, communicate conditions and sometimes create gameplay opportunities.

## Choose the role before the population

| Agent type | Possible purpose |
|---|---|
| Wildlife | Indicate danger, supply resources or create encounters. |
| Crowd | Communicate density, social activity, or a moving obstacle. |
| Background worker | Show what a place does. |
| Vehicle traffic | Establish flow and crossing decisions. |

Don't give every background actor the same level of simulation as a companion. A decorative crowd can use simpler rules, but if the player interacts with a member, its behavior and the resulting state must remain understandable.

## Use population constraints

Define valid spawn places, movement bounds, density, recovery and despawn conditions. Avoid creating an agent visibly inside the player or removing one in a way that breaks a recent interaction. Agents should not block mandatory routes indefinitely.

Group movement may use local spacing, attraction and avoidance rules, but these don't automatically produce safe global routes. Test bottlenecks, transitions and reactions under crowd pressure.

Use [[Game Design/AI and NPC Behavior Design/AI Simulation and Performance Budgets\|simulation budgets]], [[Game Design/World Design and Environmental Systems/Environmental Hazards and Conditions\|environmental conditions]] and [[Game Design/AI and NPC Behavior Design/AI Directors and Encounter Pacing\|directors]] when populations respond to the broader world.

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].
