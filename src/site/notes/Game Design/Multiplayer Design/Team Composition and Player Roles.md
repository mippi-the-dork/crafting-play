---
{"dg-publish":true,"permalink":"/game-design/multiplayer-design/team-composition-and-player-roles/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on responsibilities, composition and contribution in team games.

A support character can heal everyone on the team. That doesn't mean the person playing support has interesting decisions. If the only sensible thing to do is follow the strongest teammate and press heal whenever it's available, the role is doing a job without giving its player much of a game.

Start with the player's decisions, not the class name.

## Responsibilities and coverage

A role is a responsibility within an activity. A class is a package of mechanics a player can select. A player might switch roles during a match without changing class.

| Responsibility | Example decisions | Failure to watch for |
|---|---|---|
| Control space | Hold a doorway, retreat, deny an approach | Standing still is always optimal |
| Provide information | Scout safely, mark priority targets | Information has no effect on teammates' choices |
| Deliver damage | Choose targets, manage exposure | Everyone else becomes a damage multiplier |
| Sustain the team | Spend limited recovery tools, protect a teammate | The player spends the whole encounter reacting |
| Complete objectives | Choose timing, carry supplies, secure a route | Objective work goes unrecognized |

A composition is the combination of roles, abilities and players in a team. Avoid assuming there must be one of each role. In a game with flexible classes, two players might share the responsibilities above. In a game built around a fixed team structure, losing a required role can make the activity impossible.

## Give each role something to read

A shield specialist needs to know which teammate is exposed, how long the shield will hold and what the next threat looks like. A scout needs to know which information teammates already have. If these decisions rely on voice chat alone, the roles may be harder to play with strangers or without speech.

Design feedback for contribution. Preventing an attack, revealing an enemy and setting up another player's move are all useful, even if none adds damage to the scoreboard. See [[Game Design/Multiplayer Design/Player Communication\|Player Communication]] and [[Game Design/Advanced Systems and Economy Design/Reward Design and Incentives\|reward design]].

Test at least two compositions that can actually complete the same objective. Then test what happens when the expected specialist leaves. A replacement tool or slower alternate strategy might preserve the session without making the specialist irrelevant.

Use [[Game Design/Advanced Systems and Economy Design/Character Builds and Specialization\|character builds]] for the relationship between abilities and roles, and [[Game Design/Multiplayer Design/Asymmetric Gameplay\|Asymmetric Gameplay]] when roles have different information or controls.

Responsibilities should create meaningful choices for each person, including the person being helped. Read [[Game Design/Social and Community Systems Design/Interdependence and Shared Agency\|Interdependence and Shared Agency]] and [[Game Design/Social and Community Systems Design/Mentorship and Helping Systems\|Mentorship and Helping Systems]].

## Design coverage instead of counting classes

A three-player team must interrupt a machine, remove a hazard and transport cargo. One class can interrupt and clear hazards. Another can transport cargo and clear hazards. A third specializes in transporting quickly.

| Class | Interrupt | Clear hazard | Transport |
|---|---|---|---|
| Mechanic | Yes | Yes | No |
| Ranger | No | Yes | Yes |
| Courier | No | No | Yes |

Mechanic, Ranger and Courier cover all three responsibilities. Mechanic, Ranger and another Ranger can also cover them if duplicate classes are permitted. Ranger, Courier and another Courier cannot interrupt the machine under these rules. This is an access problem, not a question of damage output.

A required capability can create a meaningful team-building decision, but it can also create a queue bottleneck. If no one wants to play the Mechanic, the team can't enter the encounter. You could introduce a slower universal interruption tool, an alternate objective route or a different class with that capability. Each affects the Mechanic's value.

### Check simultaneous responsibilities, not only capability coverage

A fictional salvage encounter requires one participant to maintain a powered gate while another transports cargo through it. A third optional responsibility is monitoring an environmental indicator. The gate and cargo actions cannot be performed by the same character at the same time.

Two available characters each possess both required capabilities. A simple capability checklist reports that the team can operate the gate and carry cargo. The useful question is whether those actions can be assigned simultaneously to distinct participants.

| Team condition | Required work feasible? |
|---|---|
| Two available generalists | Yes, one assigned to each action |
| One generalist available | No, under simultaneous-action rule |
| Gate specialist and cargo specialist | Yes |
| Two cargo specialists without gate capability | No |

If the game supports a smaller party, introduce a supported alternate contract, such as a gate that remains open for a declared interval after activation. That changes the execution problem and needs its own timing and recovery tests.

Do not add an entire new class merely to fill every possible composition gap. A shared tool, a temporary role change or an alternate interaction may be more appropriate if the activity does not depend on exclusive specialization.

Test the encounter after a player becomes unavailable. Record which responsibilities remain assigned and whether the remaining players can make progress or recover. A team may have all the necessary abilities on paper but lack sufficient simultaneous participation to use them.

## Check composition at encounter scale

A class may be useful in one room and have nothing to do in another. Map phases of the encounter against the responsibilities that matter. In a boss fight, a scout might identify a weak point during setup, then have a different responsibility during the damage phase.

Design role swaps around a specific constraint. Can players change responsibilities at any time, only at checkpoints or only between matches? What happens to a limited resource or active effect when someone changes role?

Test compositions that have overlapping strengths and those without the obvious specialist. Have someone leave during a phase that depends on them. See [[Game Design/Multiplayer Design/Matchmaking and Skill Differences\|Matchmaking and Skill Differences]] for team formation and [[Game Design/Multiplayer Design/Shared Objectives and Resources\|Shared Objectives and Resources]] for shared budgets.

## Let each specialist make a meaningful contribution

A cooperative version of Marsh Warden might have a naturalist and an engineer. The naturalist notices creature behavior, while the engineer can alter a crossing with temporary screens. These responsibilities should create useful decisions for both players, not turn one person into an assistant who waits for instructions.

Give the naturalist a reason to decide which information matters. Give the engineer more than one valid placement choice. Keep the game readable to both players so one doesn't have to act entirely on faith.

| Situation | Naturalist opportunity | Engineer opportunity |
|---|---|---|
| Creature changes direction | Identify a likely cause | Decide whether to move a screen |
| New terrain limits visibility | Choose another observation position | Create a safer approach |
| Tool placement fails | Reassess creature behavior | Recover or change the placement |

Test a job with players who communicate often and a job with minimal communication using accessible pings. Observe whether both players can describe their part in the decision.

If the naturalist knows the answer immediately and the engineer just presses a button, the roles may be uneven in their opportunities to contribute. That is different from a numerical balance problem. The engineer may need a decision about when or where to construct the screen, not a larger reward.

If the game supports solo play, verify that the encounter can still be understood and resolved without requiring another player to provide essential information.

See [[Game Design/Advanced Systems and Economy Design/Character Builds and Specialization#Specialize around different contributions\|the specialization example]] and [[Game Design/Multiplayer Design/Multiplayer Design Practice Exercise\|the multiplayer practice exercise]].

## Review a cooperative role in a single encounter

```
Role:
Information available to this player:
Decision only this role can make (if any):
Other valid options:
Consequence of each option:
How the partner learns the decision:
Contribution when the first plan fails:
What happens if the partner is absent:
```

Fill out one card for each role in the same encounter. Compare the decisions, not just the number of actions. A role can perform many button presses without contributing a meaningful judgment.

## Further reading

- Tom Cadwell, [*Counterplay and Teamplay in Multiplayer Game Design*](https://gdcvault.com/play/1018158/Counterplay-and-Teamplay-in-Multiplayer), GDC (2013).

## Check what the team loses when a role is unavailable

A three-player encounter assigns a scout to reveal hazards, a defender to control threats and a technician to open the exit. If the technician disconnects, the remaining players might still survive indefinitely without being able to finish.

Distinguish a weaker composition from an invalid composition. A replacement role, shared emergency interaction or slower fallback route can preserve completion while retaining the specialist's value.

Write an absence fixture for each role. Record which capabilities disappear, which objectives remain achievable and what additional effort the team must spend. Test departure before and during the specialist's action.

The fallback should not automatically outperform the specialist. Its purpose is to preserve the intended session contract, not erase specialization. See [[Game Design/Multiplayer Design/Multiplayer Session Design|session design]].

## Check whether overlapping capabilities actually provide backup

A three-person expedition requires a pilot, a scanner and a repair operator at the same time. Each participant can perform one responsibility per interval. The pilot can also scan, the scanner can also repair, and the repair operator can also pilot. All three participants are initially available.

| Participant | Available responsibilities |
|---|---|
| A | Pilot, scan |
| B | Scan, repair |
| C | Repair, pilot |

There are two valid full assignments: A pilots, B scans and C repairs; or A scans, B repairs and C pilots. Flexibility allows the group to exchange responsibilities without changing its composition. It does not provide enough capacity to fill three simultaneous positions after losing a participant.

If C leaves, all three capabilities remain represented across A and B, but only two can be exercised at once. If the game provides an automated scanner as an emergency fallback, the remaining players can pilot and repair. That restores feasibility while changing the decisions the group needs to make.

Test capability coverage, actual assignments and recovery independently. A composition screen that marks all three capabilities as covered can still be misleading when the same participant is counted twice. Likewise, a fallback tool that occupies one of the remaining players may not increase simultaneous capacity at all.

Decide whether flexibility is meant to support role preference, tactical adaptation or resilience to absence. Those objectives can require different rules. Use [[Game Design/Multiplayer Design/Multiplayer Design Fundamentals|participation requirements]] and [[Game Design/Multiplayer Design/Multiplayer Session Design|session recovery]] to specify the limits of the fallback.
