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

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].
