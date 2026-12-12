---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/systemic-environmental-interactions/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on interacting world rules and the consequences of combining them.

A player rolls a metal crate into a flooded room and activates a generator. Does the crate conduct power? Does the water become dangerous? Can the player use the same rules somewhere else?

This is the difference between a scripted result and a shared environmental interaction. Neither approach is automatically better. The benefit of shared rules is that players can learn them and apply them to new situations.

## Specify properties and effects

| Property or rule | Example |
|---|---|
| Conductive | Can transmit a defined electrical effect. |
| Flammable | Can enter a burning state under valid ignition conditions. |
| Movable | Can change position through approved forces or actions. |
| Fragile | Fails under a defined damage or stress condition. |
| Power receiver | Changes behavior when its supply condition is met. |

These are design properties, not a requirement to simulate real physics. A game might use a small set of binary states or a numerical model. Choose enough detail to support meaningful decisions.

### Resolve a shared environmental resource as a single budget

Imagine a fictional utility room with a generator supplying four power units. A pump requests three, a warning lamp requests one and a lift requests two. The lamp is mandatory while the pump and lift are optional. In this model, each active device requires its full allocation to operate.

| Active devices | Demand | Valid? |
|---|---:|---|
| Lamp and pump | 4 | Yes |
| Lamp and lift | 3 | Yes |
| All three | 6 | No |

Suppose the pump is running when the player requests the lift. A reject policy keeps the pump and lamp running and rejects the lift. A priority policy could instead stop the pump and start the lift, preserving the lamp. Neither policy may silently allocate six units from a four-unit supply.

```mermaid
flowchart TD
    A[New power request] --> B{Fits budget?}
    B -->|Yes| C[Commit allocation]
    B -->|No| D[Apply conflict policy]
    D --> E[Reject or replace load]
```

The policy needs to account for downstream effects. If stopping the pump closes a passage, check who is already using it and what the player can observe before confirming the change.

Test two requests arriving together, cancellation before commitment and a generator losing capacity. Record the actual allocation after each accepted transition. The world may contain several device controllers, but they cannot each independently assume that the same remaining power is available.

## Control chains of effects

Suppose a broken pipe floods a room, disabling a machine and changing a patrol route. Define the event order. If the machine stops providing power, which other devices change? Can the same event repeatedly trigger itself? What happens if two sources affect one object on the same update?

Test combinations and boundary conditions. A system that spreads effects endlessly may create performance problems or permanently remove important routes. Establish rate or range limits when needed. Prefer clearly communicated recovery rules over hidden exceptions.

Use [[Game Design/Core Mechanics and Systems Design/Systemic Design and Emergence\|systemic design]] for the general principle and [[Game Design/AI and NPC Behavior Design/AI and World System Integration\|AI and world integration]] for agents reacting to shared environmental facts. A designed world can have authored scenes alongside general rules.

## Trace a chain of effects without creating a loop

Consider a small room containing a power switch, a pump and a gate. The pump can drain the room only while powered. The gate opens when the water falls below a defined threshold.

```mermaid
flowchart TD
    A["Power supplied"] --> B["Pump runs"]
    B --> C["Water falls"]
    C --> D["Gate becomes usable"]
    D --> E["Update navigation"]
```

This is a one-way dependency chain. It doesn't yet specify what happens when power is lost. Say the pump stops and the water rises again. If the gate can close, test whether someone already in its doorway is safely handled and whether the return route is available.

Use one authoritative water-level rule. A gate shouldn't maintain its own unrelated timer for draining. Audio and visual effects can be delayed for presentation, but the response to movement or interaction must match the agreed access condition.

If the gate sends a state-change message every frame while open, downstream systems may react repeatedly. Send or consume a state-transition notification under a documented rule, and make redundant updates safe.

Test two sources changing together, a repeated notification and a save during the transition. See [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering\|Events Messages and Gameplay Ordering]] and [[Game Design/Technical Game Design/Reusable Gameplay Components and Patterns\|Reusable Gameplay Components and Patterns]].

## Resolve competing sources and cyclic effects

Three rooms contain connected electrical conductors. The game uses a binary energized state. Two generators may supply the network, and a switch can disconnect one of the conductors. Energized objects are hazardous under this game's authored rules.

```mermaid
flowchart TD
    G1[Source A] --> C1[Conductor 1]
    G2[Source B] --> C2[Conductor 2]
    C1 --- C2
    C2 --- C3[Conductor 3]
    C3 --- C1
```

The triangle represents a cycle. If every conductor tells its neighbors to turn on whenever it receives an on message, the event may continue indefinitely. More importantly, turning off Source A doesn't necessarily make the network safe while Source B is still supplying it.

One simple design contract is to calculate the energized set from active sources and connected conductors after changes to the network. Visit each reachable conductor once per calculation. Compare the result with the previous energized set and only emit a state-change notification for conductors whose state actually changes. The algorithm is an implementation choice to discuss with engineering, not a demand for a particular system.

| Source A | Source B | Connected network |
|---|---|---|
| Off | Off | De-energized |
| On | Off | Energized |
| Off | On | Energized |
| On | On | Energized |

Now disconnect conductor 3 from both of its neighbors. With no direct source, it becomes de-energized even while conductors 1 and 2 remain energized. Restore either connection and its state changes again. When the last source stops, the entire connected network should become de-energized.

### Author a regression fixture

- [ ] Two generators activated during the same update.
- [ ] One source removed while another remains.
- [ ] Last source removed while the network contains a cycle.
- [ ] Conductor separated and reconnected.
- [ ] A hazard effect already running when its source disappears.
- [ ] Save and load with one source supplying an isolated portion.

Define whether navigation and collision respond immediately or at an agreed commit boundary. A visual spark might continue briefly after power is disconnected, but it must not imply that an electrically safe path is still hazardous if the player must make a timing decision.

Do not interpret this fictional network as a real electrical simulation. It specifies only the relationships needed for this game's interaction rules.

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].


## Compare simultaneous effects with an intermediate transition

A fictional chamber holds three water units, with capacity five. A powered pump removes two units per beat and an inlet adds two. A gate is usable when the final water level is at or below two. Both devices are active during the next beat.

Under a combined-delta policy, calculate the sum of the two changes, clamp the result to the supported range, then evaluate gate access once. Under a sequential policy, clamp and evaluate after each effect.

| Starting water | Combined result | Drain then fill | Fill then drain |
|---:|---:|---:|---:|
| 3 | 3 | 3 | 3 |
| 1 | 1 | 2 | 1 |
| 4 | 4 | 4 | 3 |

At starting water three, all three policies finish at three. But draining first produces a temporary value of one, opening the gate before filling closes it again. If gate transitions grant access, trigger a quest event or change navigation, the intermediate transition can have consequences even though final water is unchanged.

At starting water one and four, clamping changes the numerical result as well. Neither policy is automatically correct: sequential effects may intentionally represent distinct moments of play, while a combined update represents simultaneous contributions at a shared boundary.

Write down which changes are considered simultaneous, when limits apply and when dependent systems may observe the result. Do not allow an incidental order of component updates to determine whether a player can cross a gate. Compare the committed state and the emitted transitions, not just the final value. See [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering|gameplay ordering]] and [[Game Design/World Design and Environmental Systems/Environmental State and Persistence|persistent effects]].
