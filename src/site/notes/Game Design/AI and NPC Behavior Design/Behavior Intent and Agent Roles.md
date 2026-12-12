---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/behavior-intent-and-agent-roles/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on specifying what an agent contributes to play.

A designer asks for a smarter enemy. That's difficult to act on. A better request is that the enemy should retreat when isolated, seek an ally and then return with support.

Start with the role and the player-facing behavior, not a specific algorithm.

## Define the agent contract

| Question | Example |
|---|---|
| Goal | Protect a passage. |
| Knowledge | Notices visible threats and reported disturbances. |
| Capabilities | Move, warn allies, inspect a location, retreat. |
| Restrictions | Cannot see through walls or use player-only traversal. |
| Counterplay | Hide, distract, wait or use alternate routes. |
| Feedback | Facing, posture, voice or other readable signals. |
| Failure | Return to an allowed post if the search fails. |

These rules describe what a guard does. A technical design can choose whether states, a tree or a planner best supports them.

### Define the absence test for a role

Take a simple fictional encounter containing a scout, a protector and a stationary emitter. The scout causes the player to reconsider concealment, the protector changes which target is useful to approach, and the emitter temporarily denies a marked zone.

Remove each role in turn without replacing it with extra health or damage. If removing the scout changes nothing about how the player uses cover, investigate whether the scout's information actually matters. If removing the protector only makes the encounter shorter, the role might be functioning as additional durability rather than a distinct decision.

| Role removed | Intended change to player behavior |
|---|---|
| Scout | Concealment and detection management become less important |
| Protector | Direct access to the protected target becomes easier |
| Emitter | More positions remain usable |

These are hypotheses to test, not guaranteed results. An encounter might deliberately use two similar agents to sustain pressure or provide redundancy. In that case, describe their shared purpose rather than inventing a different role for each asset.

Use a role's absence test early, before investing in unique animation or complex decision logic. Then reintroduce the role and change one of its capabilities. Determine whether the expected decision returns. This helps a designer explain what the agent contributes and gives the rest of the team a reason for the behaviors being requested.

## Give different roles different questions

A protector and a pursuer can share movement code but select different targets and positions. A companion may avoid blocking the player's view rather than maximize its own damage. A civilian may seek safety instead of fighting.

Use [[Game Design/Combat Design/Enemy Archetypes and Behaviors\|enemy archetypes]] for combat pressure and [[Game Design/AI and NPC Behavior Design/Social NPCs and Relationships\|social behavior]] for non-combat roles. Design a small set of recognizable behaviors before adding dozens of variations.

Test whether players understand why the agent acts the way it does. A clever internal decision that players cannot observe may add complexity without improving play.

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].

## Give each role a reason to exist in the encounter

A melee pursuer and a ranged protector both want to defeat the player, but they should create different decisions. The pursuer closes distance and threatens exposed movement. The protector denies a useful route or covers an ally. If both simply take the shortest path to attack range, their roles exist only in their equipment names.

| Role | Intended pressure | Deliberate limitation |
|---|---|---|
| Pursuer | Forces movement out of safe positions | Commits to a readable path or attack |
| Protector | Makes a particular approach costly | Remains tied to a defended area |
| Scout | Introduces uncertainty and alerts allies | Limited direct combat capability |
| Support | Changes the usefulness of other enemies | Exposes itself during assistance |

These aren't required archetypes. A game's enemy roles should come from its actual player verbs and encounter goals.

Write an intent statement in terms of player behavior. For example, the protector should encourage the player to find an alternate route or disrupt the defense before attacking. Then define mechanical signals that make that behavior possible.

Test the protector alone and alongside a pursuer. A protector may cover the only escape route while the pursuer closes in, creating a trap rather than a useful tactical decision. Adjust positioning rules or encounter layout before simply reducing their damage.

Use [[Game Design/AI and NPC Behavior Design/Combat AI and Tactical Positioning\|Combat AI and Tactical Positioning]] to specify position choice and [[Game Design/AI and NPC Behavior Design/Group AI and Coordination\|Group AI and Coordination]] to define how roles share opportunities.

## Author a readable handoff between two roles

A fictional storage yard contains a patrolling scout and a stationary protector. The player can hide, create a noise or use an alternate route. The scout's job is to investigate and communicate a threat. The protector's job is to temporarily deny a useful approach, not chase the player across the whole level.

| Contract | Scout | Protector |
|---|---|---|
| Entry | Hears disturbance | Receives alert |
| Action | Investigate | Guard approach |
| Limit | Search locally | Stay in assigned zone |
| Exit | Report or time out | Release after alert expires |
| Counterplay | Distract or evade | Bypass or disrupt |

The scout sends a location report, not perfect knowledge of the player's current position. When the player moves elsewhere, the protector still has to decide what to do with the report. Otherwise the handoff defeats the point of hiding.

```mermaid
flowchart TD
    A[Scout hears noise] --> B[Investigates]
    B -->|Report| C[Protector guards]
    C --> D[Alert expires]
    D --> E[Return to post]
```

Record what happens when the scout's investigation finishes without finding anything, when the scout is removed before reporting, and when a new report arrives while the protector is already guarding. Each case should have a specified response. Don't make the scout responsible for restarting the protector after every search unless that behavior is part of the contract.

## Copy-ready role contract

```
Agent role:
Player decision it supports:
Information available:
Allowed actions:
Prohibited actions:
Entry and exit conditions:
Handoff recipient and payload:
Readable acknowledgment:
Timeout and failure response:
Counterplay:
Single-agent test:
Group test:
```

Try the same yard with two scouts instead. If the main difference is that the player receives twice as many similar disturbances, the mixed-role encounter may be more valuable. Test whether players can use the scout's limitations and recognize why the protector changed its position, not merely whether they can defeat both agents.


## Define which role owns a shared request

Two fictional station attendants can both respond to a single service request. Each is capable of acknowledging it and completing service. For this fixture, service takes two beats, beginning on the beat a request is accepted. A request has one identity and may be claimed by only one attendant at a time. Both attendants are available at beat one.

| Beat | Attendant A | Attendant B | Request state |
|---:|---|---|---|
| 1 | Claims and begins service | Continues ordinary work | Claimed by A |
| 2 | Completes service | Continues ordinary work | Completed |

If A becomes unavailable at the beginning of beat two, its claim is released before selection. B may claim the request on beat two and complete it on beat three. For this example, interrupted progress is not transferred.

Without shared ownership, both attendants might interrupt their ordinary work and duplicate the same service. Without a release policy, the request could remain claimed indefinitely after A becomes unavailable. Neither problem requires making the attendants more intelligent individually.

Define which system owns the request, when ownership changes and what the player sees during a handoff. Decide whether service progress belongs to the agent or the request. If the intended experience supports a team completing one activity together, author that as a different cooperation contract rather than treating duplicate claims as cooperation.

See [[Game Design/AI and NPC Behavior Design/Group AI and Coordination|group coordination]] and [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles|state ownership]].
