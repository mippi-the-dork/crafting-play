---
{"dg-publish":true,"permalink":"/game-design/social-and-community-systems-design/interdependence-and-shared-agency/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and study activities.

Interdependence means the success of one person's action depends on something another person can contribute. It can create coordination without requiring identical roles or constant conversation.

Imagine two players opening a floodgate. One controls the pressure, another observes the water level. If both can see the state and affect the timing, they have meaningful decisions. If one stands still holding a button while the other plays, you've created a task allocation, but not necessarily interesting cooperation.

| Dependency | Example | Failure to test |
|---|---|---|
| Information | Scout identifies route hazards | Others cannot understand the warning |
| Timing | Two actions must occur in one window | Latency or accessibility makes success unreliable |
| Resources | One role creates supplies another uses | A player can monopolize necessities |
| Space | Players protect separate approaches | One person blocks retreat |
| Complementary tools | One reveals, another repairs | One role has no useful fallback |

## Give people recovery options

```mermaid
flowchart TD
    A["Shared objective"] --> B["Player A provides information"]
    B --> C["Player B chooses action"]
    C --> D["Both see outcome"]
    D --> E["Adapt next action"]
    E --> B
```

This example describes an information dependency, not a rule that all cooperation must be sequential. Other tasks may be simultaneous or interchangeable.

Use [[Game Design/Multiplayer Design/Team Composition and Player Roles\|Team Composition and Player Roles]], [[Game Design/Multiplayer Design/Cooperative Game Mechanics\|Cooperative Game Mechanics]] and [[Game Design/Multiplayer Design/Player Communication\|Player Communication]] to define responsibilities. Try removing one player from a prototype midway through an activity. Decide whether the challenge should allow a substitute, graceful failure or an alternate route. Communicate that rule in advance.

See [[Game Design/Social and Community Systems Design/Social and Community Systems Design\|Social and Community Systems Design]] for related chapters.

## Design both jobs before connecting them

Two players are repairing a broken bridge. A controls a winch while B adjusts a brace. In the first version, B waits until A finishes a ten-second button hold. Then A waits while B performs a similar hold. The dependency works, but neither player has much influence over the other's decisions.

In a second version, B identifies which brace is under strain and A adjusts tension. B then chooses a safe repair timing based on the new tension. Make that state visible to both players. They can coordinate through pings or shared visual information rather than requiring voice chat.

| Design lever | Effect to investigate |
|---|---|
| Shared state visibility | Can both understand why a repair failed? |
| Adjustable timing | Can players adapt their actions? |
| Alternate tool | Can someone recover from a mistake? |
| Safe reset | Can a group try a different approach? |

Interdependence can be optional, too. A solo repair might take a different route through the puzzle, while a team can coordinate to open a shortcut. Choose whether the intended challenge is access, efficiency or a different set of decisions. See [[Game Design/Multiplayer Design/Cooperative Game Mechanics\|Cooperative Game Mechanics]] and [[Game Design/Multiplayer Design/Shared Objectives and Resources\|Shared Objectives and Resources]].

Watch each participant separately. If only one can explain what happened, the other may have been following orders rather than making useful decisions.

### Identify the smallest useful dependency

Imagine two players crossing a flooded workshop. One can temporarily redirect power to a lift. The other can move a cargo crate through the crossing. In the first design, the power operator must remain at the control for the entire thirty-second crossing. Their only available action is maintaining the switch.

In a second design, operating the switch creates a ten-second crossing window. The operator can then inspect another route or prepare the next power transfer. The cargo carrier still depends on the operator's timing, but the operator has an additional useful decision.

| Design | Dependency | Operator's remaining opportunity |
|---|---|---|
| Continuous hold | Carrier requires sustained operation | None during hold |
| Timed window | Carrier requires a coordinated opening | Prepare another supported activity |

This comparison does not prove the timed version is better. Sustained operation could itself involve managing pressure or responding to changing conditions. A timed window might introduce unwanted execution demands if the cargo carrier cannot anticipate its duration.

Identify which part of the dependency creates the intended relationship. Preserve that part while examining waiting, recovery and redundant obligations. Test both roles, including a partner who needs additional time or chooses to stop helping.

Interdependence is useful when the other person's activity matters to a decision. It becomes less useful when one person merely waits for permission to resume playing. Give the dependency a purpose that both participants can understand.

## Recognize distinct contributions to a shared result

Two players may both help the ferry depart while pursuing different useful tasks. If the shared result is recorded but neither person's contribution is visible, they may not understand how they helped. A team result doesn't require individual ranking. Show the actions and effects that matter to the role. Use [[Game Design/Playtesting Iteration and Evidence/Testing Player Agency\|Testing Player Agency]] to investigate whether players understand their own and others' influence. The Harbor Relay example is single-player, so a shared version would need explicit rules for simultaneous spending and ownership.

## Check what happens when a partner is unavailable

Extend the bridge repair example. A can lower winch tension from 80 to 40 units. B can replace the brace only when tension is between 30 and 50 units, inclusive. The winch automatically holds its setting until someone adjusts it again. Repair takes four uninterrupted seconds. Both can see the current tension and progress.

At tension 40, B begins repairing. A notices an approaching hazard and leaves the winch. Since the setting is stable, B can continue. If a hazard raises the tension to 60 after two seconds, the repair pauses and preserves its progress under the intended rule. Either player with access to the winch can return tension to the safe interval.

```mermaid
flowchart TD
    A[Read tension] --> B[Adjust winch]
    B --> C{Safe?}
    C -->|Yes| D[Replace brace]
    C -->|No| B
    D --> E[Bridge repaired]
```

Test the vertical slice with a deliberate interruption, a player who doesn't speak and one who leaves the session. Decide whether role reassignment, a safe reset or a longer solo route best supports the game's cooperative premise. If the bridge cannot be repaired without two players at all, make that requirement clear before someone commits to the route.

| Failure | Design response to evaluate |
|---|---|
| Wrong tension | Readable unsafe state |
| Partner leaves | Reassign or provide a reset |
| Repair stops | Show retained progress |
| Both reach for winch | Clear current control and result |

Compare an alternate design where every repair is reset to zero on interruption. Does the additional coordination produce interesting timing decisions, or just repeat work? Measure retries and whether each player adjusts their next action based on their partner's work.

## Make commitments readable without forcing agreement

A bridge repair needs a winch operator and a brace installer. Both intend to repair the bridge, but the operator may also want to leave early to inspect a hazard. A generic ready indicator doesn't tell the installer whether the operator has committed to holding the winch setting.

Distinguish three states:

| State | Meaning |
|---|---|
| Available | A player is present and can take the job. |
| Intent announced | They signal that they intend to help. |
| Job committed | The game has accepted a specific action with declared cancellation rules. |

A voluntary intent signal should be revocable. A committed action may be cancellable too, but cancellation should have a comprehensible effect on the shared job. In the bridge example, the installer should know whether the tension remains stable when the operator leaves.

Test the states with no voice chat. Can someone enter a standby role without implying an agreement? Can both players change plans without leaving the other person waiting indefinitely? A good response may be a clear signal, a reassignment option or a preserved partial result. It doesn't have to be a penalty.

> [!NOTE] Intent isn't enforcement
> A player saying they're ready doesn't establish a binding agreement. Only the documented rules determine which actions become unavailable or what happens when someone changes their mind.

See [[Game Design/Theory/Cooperative vs. Non-Cooperative Games#An agreement is only useful if the players can carry it out|enforceable agreements]] for the modeling distinction.

## Preserve the value of earlier assistance when plans change

A two-player exploration activity lets a surveyor place a temporary route marker and a climber choose whether to follow it. The surveyor can inspect either of two paths. Inspection reveals a hazard that remains fixed for the current expedition. The climber may use the marked path or take the other one. Both choices are legal.

Suppose a marker expires after three rounds, but a confirmed inspection result remains available in a shared notebook. The marker communicates a current recommendation; the notebook records an observed fact.

| Event | Recommendation visible? | Inspection fact retained? |
|---|---|---|
| Surveyor marks inspected route | Yes | Yes |
| Climber chooses another route | Yes, until expiry | Yes |
| Marker expires | No | Yes |
| Surveyor leaves expedition | No | Yes |

Assume departure removes the surveyor's current recommendations but preserves the expedition's confirmed inspection records. The climber retains useful information without being bound to the surveyor's suggested route.

This separates assistance from control. A helpful action can remain valuable even when the recipient makes a different decision. If the actual hazard can change, the notebook must instead describe a historical observation and communicate its age.

Test whether the surveyor understands the result of their work when the climber does not follow the marker. Also test whether the climber can disagree without losing unrelated access. Do not require the recipient to follow a recommendation simply to make the assisting role appear effective.

See [[Game Design/Multiplayer Design/Player Communication|reports and requests]] and [[Game Design/Social and Community Systems Design/Asynchronous Social Play|asynchronous assistance]] for the distinction between transient intent and persistent contribution.
