---
{"dg-publish":true,"permalink":"/game-design/combat-design/enemy-archetypes-and-behaviors/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working guide to enemy roles, behavior and the design of readable threats.

An enemy that walks toward the player and attacks can be useful. Give it more health, another attack and a different appearance, and you may still have an enemy asking exactly the same question.

An enemy archetype is a recognizable role in the combat system. It describes the behavior and pressure the enemy creates, not just its appearance or difficulty.

Use [[Game Design/AI and NPC Behavior Design/Behavior Intent and Agent Roles\|agent roles]] to establish the player-facing contract and [[Game Design/AI and NPC Behavior Design/AI Decision Making and Behavior Architecture\|decision architecture]] to compare ways to organize it.

## Design the pressure first

| Archetype | Pressure it creates | Possible responses |
|---|---|---|
| Pursuer | Makes staying in one place costly. | Reposition, interrupt or create distance. |
| Ranged threat | Makes exposed movement risky. | Use cover, change routes or reach the source. |
| Area controller | Restricts useful parts of the space. | Read safe areas or disable the effect. |
| Protector | Interferes with reaching another target. | Change position, separate targets or address the protection. |
| Support | Changes another enemy's capabilities. | Prioritize the support or overcome its effect. |

These aren't required enemy categories. An enemy can combine roles. Start with the behavior you need the player to learn, rather than trying to fill every slot in a roster.

## Describe behavior as state and decisions

A small enemy might idle, acquire a target, approach, wind up, attack, recover and reassess.

```mermaid
flowchart TD
    A[Idle] --> B[Acquire target]
    B --> C[Approach]
    C --> D[Wind-up]
    D --> E[Attack]
    E --> F[Recover]
    F --> G[Reassess]
    G -->|Target remains valid| C
    G -->|No target| A
```

Not every transition goes through every state. If the player is already within range, Approach may be unnecessary. If the target disappears during wind-up, define whether the attack commits, retargets or cancels. If the enemy is defeated, stop its pending actions unless a post-defeat effect is explicitly part of the design.

A behavior tree, state machine or utility selection system may implement the decisions. Design should specify what the enemy is trying to accomplish, what information it has, and how it behaves when conditions change. Programming and technical design can choose the most appropriate implementation.

### Give the role a fallback when its preferred action fails

Imagine a fictional protector drone that normally occupies a position between the player and another enemy. It can request a protective stance only when its protected target is valid and the required position is reachable.

If the target is disabled, the protector should not continue requesting a stance around an actor that no longer exists. If the position is blocked, the drone may seek another legal position. If none is available, choose a fallback activity that still makes sense for its role.

```mermaid
flowchart TD
    A[Reassess role] --> B{Target valid?}
    B -->|No| C[Fallback role]
    B -->|Yes| D{Position reachable?}
    D -->|Yes| E[Protect]
    D -->|No| F[Seek alternate]
    F -->|None available| C
```

This is an illustrative decision structure, not a required AI implementation. Establish the condition for reassessment and the limits on retries. A protector that spends every update attempting an impossible route creates little meaningful pressure, even if its attack data is correct.

Test the role alone, with its intended partner, after the partner is removed, and in a room where the preferred position cannot be reached. Record the active role, its current goal and the reason a candidate action was rejected. The design question is what useful decision this enemy continues to create, not which behavior tree node is running.

## Set the enemy's knowledge

If a guard loses sight of the player, does it know exactly where the player went? The answer depends on the intended challenge. A believable search may use the last known position, while an abstract arena enemy may always know its target.

Don't assume the enemy has every fact the game has. Define perception, memory and response to information from allies. Separate intended knowledge from navigation failure. Travis McIntosh's GDC talk on the human enemies in *The Last of Us* is a useful production study for the interaction between navigation, spatial analysis and behavior.

## Exercise

Write a one-page archetype specification with a role, two attacks, a standard approach behavior and recovery conditions. Test it in open space, near an obstacle and with an unreachable target. Then put it beside a second enemy and investigate what new situation those two roles create.

## Define the threat's job, then the behavior

Instead of starting with a list of animations, write the decision this enemy is supposed to produce. A pursuer may encourage relocation. A protector may change target priority. A stationary emitter may change which routes remain usable.

For each role, give the enemy a simple recipe that describes how it finds opportunities, commits and recovers.

| Field | Example: fictional emitter |
|---|---|
| Knows | Last observed player band, not hidden player input. |
| Wants | Deny one marked band for a short interval. |
| Chooses | Starts warning only when a valid band exists. |
| Commits | Locks the marked band after the warning. |
| Resolves | Applies pulse to eligible subjects in that band. |
| Recovers | Waits or changes position before the next request. |

Now test a player who changes bands before and after the lock. If the emitter always updates its target until contact, the warning isn't offering the same decision as a committed threat. It may still be a valid tracking attack if the game teaches that behavior.

Keep the character's knowledge distinct from what the engine can inspect. If the role relies on detection, use [[Game Design/AI and NPC Behavior Design/AI Perception and Awareness\|perception]] and [[Game Design/AI and NPC Behavior Design/AI Knowledge Memory and Beliefs\|AI knowledge]] to decide what information can influence its next action.

Use [[Game Design/AI and NPC Behavior Design/Combat AI and Tactical Positioning\|combat AI]] for choosing movement goals. The designer can specify what the behavior accomplishes without prescribing the internal decision architecture.

## Exercise: preserve a role when a preferred destination is blocked

A ranged enemy is intended to force the player out of exposed lanes. Its preferred firing position becomes unreachable after a door closes. Remaining idle indefinitely removes the pressure; switching immediately to melee changes the role.

Author a fallback that preserves the purpose where possible: search for another reachable firing lane, then reposition or suspend the attack with readable feedback. If no lane exists, the enemy may legitimately cease applying that pressure.

Test the same enemy in an open room, a room with one blocked lane and a room with no legal firing position. Judge whether its decisions still support the encounter rather than demanding identical animation or movement in every case.

## Define when an enemy is allowed to change its decision

An enemy can appear indecisive even when every individual action is valid. Suppose a fictional protector drone can defend one of two allied units. Its desired target is the ally with the greater vulnerability score. Both allies remain reachable and eligible throughout this fixture. Reassessment occurs once per beat.

| Beat | Ally A vulnerability | Ally B vulnerability | Select highest every beat | Require improvement of at least 3 to switch |
|---:|---:|---:|---|---|
| 1 | 6 | 5 | A | A |
| 2 | 5 | 6 | B | A |
| 3 | 6 | 5 | A | A |
| 4 | 4 | 8 | B | B |

The second policy preserves the current target until the alternative has a sufficiently greater score. It reduces three switches to one without removing the eventual response to the more vulnerable ally. This is a simple example of hysteresis: the condition for changing a decision differs from the condition for initially making it.

These scores are authored test inputs, not estimates of human vulnerability. The threshold should not prevent a required reassessment when the current ally is removed or becomes invalid. A commitment to an already accepted action may also restrict when switching is legal; target selection and action interruption are separate rules.

Test small score changes, a large change, target invalidation and a tie. Record the selected goal and the reason it changed. A designer can specify the desired stability and response to meaningful changes without choosing a particular AI architecture.

See [[Game Design/AI and NPC Behavior Design/AI Decision Making and Behavior Architecture|decision architecture]] and [[Game Design/Combat Design/Attack Timing and Commitment|action commitment]].

## Further reading

- Travis McIntosh, [*The Last of Us: Human Enemy AI*](https://www.gdcvault.com/play/1020338/The-Last-of-Us-Human), GDC (2014).
- Mihir Sheth, [*Evolving Combat in 'God of War' for a New Perspective*](https://www.gdcvault.com/play/1026085/Evolving-Combat-in-God-of), GDC (2019).
