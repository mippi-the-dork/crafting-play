---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/procedural-encounter-design/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on generating encounter compositions that fit the space and the player's available options.

A generator places three ranged enemies in a narrow corridor because their total threat rating fits the budget. The player has nowhere to take cover and can't approach without being attacked from all three directions. The same enemies might have worked in a larger room with multiple entrances.

The encounter's cost isn't just the sum of its enemy values.

## Start with an encounter contract

| Requirement | Example |
|---|---|
| Space compatibility | The encounter provides a route to close distance or break line of sight. |
| Player capability | Required counters are available to the player. |
| Enemy combination | Threats can overlap without obscuring every response. |
| Objective | Combat supports the task, not just defeating every enemy. |
| Pacing | The player has a readable entry and a viable recovery opportunity. |
| Exit and failure | The encounter can end, reset or transition consistently. |

Assign roles to encounter components rather than relying only on names or damage numbers. A threat that forces movement can combine well with one that controls space, but placing too many of both may eliminate every useful route.

Use a budget to limit the generator's choices. Treat it as an estimate that needs tuning. Two enemies with a cost of three each don't necessarily create the same challenge as one enemy with a cost of six.

### Check available responses for each entry condition

Consider a fictional encounter module with two entrances, a recovery platform and an exit. One version places a stationary emitter near the platform. The emitter periodically makes the platform unavailable, but leaves another route usable. The generator is allowed to connect the encounter from either entrance.

From entrance A the player can see the changing platform condition before choosing a path. From entrance B a wall conceals the condition until the player has committed to a narrow approach. The room's threat budget and connections are identical in both cases, but the information available for the decision differs.

| Entry fixture | Required check |
|---|---|
| Entrance A | Player can recognize the condition before committing |
| Entrance B | Provide a readable cue or a reversible approach |
| Return from exit | Existing world state and active threats are supported |
| Arrival with reduced movement capability | At least one intended response remains feasible |

These are requirements for a particular encounter contract. A surprise can be appropriate if the design provides a useful opportunity to respond afterward. Don't classify every unseen condition as a failure.

Give each compatible entrance an approach profile rather than relying only on socket dimensions. Include the player's expected knowledge, available space and the first meaningful decision. Test the generated encounter with each supported profile before adding the room to the approved library.

A generator that changes where players arrive can also change how they learn and interpret the encounter. Account for those differences during content authoring instead of treating them as unrelated problems for the camera or UI teams.

## Check the context

A patrol placed near an alarm panel can turn a simple stealth route into a high-pressure situation. If a guard can see the objective from the start and the player has no opportunity to inspect the area, the encounter may be valid on paper but hard to understand.

Sample the encounter in different layouts. Observe how players approach, which threats they notice and which counterplay is available. Use authored encounter templates for combinations that need precise timing. Let generation select when and where those templates fit.

When testing multiplayer, consider team roles, spawn points and simultaneous objectives. A valid solo route may not provide enough positions for four players to contribute.

See [[Game Design/Level and Encounter Design/Encounter Design and Composition\|Encounter Design and Composition]], [[Game Design/Combat Design/Enemy Group Composition\|Enemy Group Composition]], [[Game Design/Combat Design/Defense and Counterplay\|Defense and Counterplay]], [[Game Design/Combat Design/Combat Encounter Pacing\|Combat Encounter Pacing]] and [[Game Design/Multiplayer Design/Team Composition and Player Roles\|Team Composition and Player Roles]].

## Budget threats and usable responses together

Suppose a small arena offers one protected route. A ranged enemy costs 2 pressure, a pursuer costs 2 and an area-denial enemy costs 3. A budget of 5 allows either ranged and pursuer or ranged and area denial.

The second combination might cover the only protected route. That problem isn't visible in the total.

Author compatibility tags based on what the space provides: alternate cover, retreat routes, sightline breaks and room to evade. Make the encounter requirements explicit. An area-denial threat needn't be prohibited in every small arena, but its valid placement and timing must leave the intended responses available.

Prototype each role on its own before comparing combinations in the same arena. James Lantz's 2015 GDC session on procedural stealth in *Invisible, Inc.* is relevant further reading for the design challenges of generated stealth encounters.

See [[Game Design/Combat Design/Enemy Group Composition\|Enemy Group Composition]] and [[Game Design/AI and NPC Behavior Design/AI Perception and Awareness\|AI Perception and Awareness]].

## Compare equal budgets with different approach choices

Greybox two encounters that each use six authored threat units. Each contains one guard worth four units and one skirmisher worth two. The player starts with the same equipment and health in both versions. The exits and enemy behaviors remain the same.

In Layout A, the route divides before the combat space. One branch offers cover but a longer walk, and the other is exposed but short. Both rejoin at the exit.

```mermaid
flowchart TD
    A[Entry] --> B[Covered]
    A --> C[Exposed]
    B --> D[Combat space]
    C --> D
    D --> E[Exit]
```

In Layout B, the player enters directly into the fight. A protected alcove becomes available after defeating the skirmisher. Both layouts have the same threat cost, but the player makes different decisions about when to commit and when to recover.

| Variable | Layout A | Layout B |
|---|---|---|
| Threat units | 6 | 6 |
| Initial choice | Approach | Commit or reposition |
| Recovery | After moving to cover | After first enemy |
| Pressure onset | Route-dependent | Immediate |

Run the layouts with identical enemy stats and player loadout. Then repeat with a player who starts with less ammunition or reduced mobility. Watch which routes remain viable and whether the protected alcove can be reached without taking an unreasonable amount of damage.

Budget is a constraint on authoring, not a measurement of the player's experience. If the generator can place additional hazards or lock a route, those need explicit rules and tests too. Use [[Game Design/Combat Design/Combat Encounter Pacing\|Combat Encounter Pacing]] for the scheduling of encounter waves and [[Game Design/Procedural Content Design/Procedural Pacing and Difficulty\|Procedural Pacing and Difficulty]] for the sequence of decisions across encounters.

## Further reading

- James Lantz, *Designing Procedural Stealth for Invisible, Inc.*, GDC (2015). [official session record](https://www.gdcvault.com/play/1021920/Designing-Procedural-Stealth-for-Invisible).

## Check whether individually valid threats remove every shared response

An encounter generator has three authored threat modules. Each consumes two pressure units. The arena has three intended defensive responses: a left covered route, a right covered route and a central retreat route. The generator must select two distinct threats within a budget of four.

For this simplified fixture, the following table specifies which responses become unavailable during the same two-second threat interval. Availability is binary and the interval is identical for both selected threats.

| Threat module | Responses denied |
|---|---|
| A | Left cover |
| B | Right cover |
| C | Left cover, central retreat |

| Selected pair | Pressure | Responses still available |
|---|---:|---|
| A + B | 4 | Central retreat |
| A + C | 4 | Right cover |
| B + C | 4 | None |

Every individual threat leaves at least one response. Every pair fits the pressure budget. Only two pairs preserve an intended response when their effects overlap.

A designer could reject B + C in this arena, move one threat to a different location, or schedule the two effects so that their denial intervals do not overlap. The last option can preserve a response if the player can transition between routes in time. For example, a one-second gap may not help a character who needs two seconds to reach the newly available route.

Define the required response window, transition time and whether a player needs information before committing. Don't equate an available route in a static table with successful counterplay in the actual encounter.

This fixture is deliberately binary. In a real game, a threatened route may remain usable at a cost, such as damage or expenditure of a resource. Model that cost where it matters to the intended response. See [[Game Design/Combat Design/Defense and Counterplay|counterplay]] and [[Game Design/Combat Design/Enemy Group Composition|enemy composition]] for the combat design responsibilities underlying the compatibility rule.
