---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/systemic-environmental-interactions/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on interacting world rules and the consequences of combining them.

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

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].
