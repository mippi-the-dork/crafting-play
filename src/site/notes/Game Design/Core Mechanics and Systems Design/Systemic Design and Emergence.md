---
{"dg-publish":true,"permalink":"/game-design/core-mechanics-and-systems-design/systemic-design-and-emergence/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter about shared rules and the behavior that develops between them.

Systemic design is about building rules that can work together across different situations. Rather than scripting every possible solution to a problem, you define interactions that the player can recognize, combine and test. [[Game Design/Level and Encounter Design/Encounter Design and Composition\|Encounter composition]] applies those shared rules to specific spatial situations. [[Game Design/Narrative and Quest Design/Systemic and Emergent Storytelling\|Systemic storytelling]] looks at how these interactions can produce stories that no one authored as a fixed sequence. [[Game Design/Advanced Systems and Economy Design/Crafting and Conversion Systems\|Crafting and conversion]] explores how simple recipes can produce wider patterns when they share ingredients and production capacity. [[Game Design/Combat Design/Enemy Group Composition\|Enemy group composition]] examines interactions that do not appear when enemies are tested individually. Use [[Game Design/Puzzle Design/Systemic and Physics-Based Puzzles\|systemic puzzles]] to explore how shared rules can create unexpected but valid solutions. [[Game Design/Procedural Content Design/Procedural Content Design Fundamentals\|Procedural content generation]] is a related but distinct approach, in which rules produce the content players interact with.

Take an electrical hazard. You could script a special event where a single generator redirects power to a door. Or you could define a power source, conductors, receivers and a rule for how a connected circuit behaves. The second approach gives you a set of building blocks. It doesn't automatically make a better game. It gives you different possibilities and a different set of production problems.

[[Game Design/World Design and Environmental Systems/Systemic Environmental Interactions\|Environmental interactions]] extends these rules to hazards and world changes. [[Game Design/AI and NPC Behavior Design/AI and World System Integration\|AI and world integration]] explains how agents can respond without automatically knowing every global fact.

## Properties and shared rules

| Element | Properties | Behavior |
|---|---|---|
| Generator | Available charge, active state | Supplies power to a connected circuit |
| Cable | Connected endpoints, intact state | Transmits power when intact |
| Door motor | Demand, powered state | Permits opening while receiving adequate power |
| Alarm | Demand, powered state | Signals danger when its trigger is active and power is available |
| Breaker | Closed or open, capacity | Interrupts a circuit when open or overloaded |

The rules need answers to questions like which consumers receive power if their combined demand exceeds supply. Without that rule, the interaction is underspecified. A designer can start with a simple priority order or an all-or-nothing circuit, then change it if the resulting decisions aren't interesting.

A useful rule is easy to apply to new content. A new motor with a different power demand should use the same power rules unless there's a good reason to give it an exception. This follows the [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model's approach to shared primitives]] and [[Game Design/Frameworks & Models/DORK Model/Consistent World Logic - Nurturing Player Engagement\|consistent world logic]].

## Emergence

Emergence is behavior arising from interacting parts that isn't individually prescribed by those parts. A player might disable two machines by removing a shared cable, then restore one using a backup generator. The mission didn't need to specify that exact sequence. The rules allowed it.

Jesper Juul distinguishes games organized around emergence from games structured around authored progression. Many games combine the two. A mission can have a scripted objective with several solutions made possible by shared gameplay rules. And authored sequences can still produce interesting play.

Emergent behavior isn't just random behavior. A deterministic set of rules can produce complicated outcomes. Nor is every unintended outcome an asset. A player discovering a clever shortcut might be doing something worth protecting. A player permanently losing access to a required objective because they disconnected an irreversible component is a different problem.

## Draw the dependencies

Before building the full system, map the parts.

```text
Generator -> Circuit -> Door motor -> Traversal
                    -> Alarm -> Enemy response
Breaker   -> Circuit
Player    -> Breaker
```

Follow every connection in both directions as a design question. What can affect this component? What does this component affect? If the player disables the generator, can they silently cross the room? Does the door still open? Can enemies respond to the outage?

An arrow describes a dependency here, not an order of execution. If event ordering matters, define it in the [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|mechanic specification]].

## Test combinations, not just components

| Combination | What to check |
|---|---|
| Door receives power during interaction | Does opening start immediately, wait for another input or cancel? |
| Circuit overloads while an alarm is active | Does the alarm stop, retry or enter another state? |
| Player disconnects a cable during a mission event | Can the mission continue or recover? |
| Power restored to multiple receivers | Is the allocation stable and consistent with the intended rule? |
| Save and load mid-transition | Are states restored without duplicating rewards, losing connections or repeating events? |

The number of possible combinations can grow much faster than the number of components. Pick the interactions that overlap in time, touch shared resources, affect objectives or are easy to trigger repeatedly. That gives QA and design useful priorities before trying every permutation.

Dormans uses diagrams and simulation to examine how game mechanics interact and how complex patterns can develop. Simulations can help narrow the possibilities. They won't tell you on their own which behavior players will understand or enjoy.

## When bespoke rules are worth it

Shared rules are especially helpful when designers need to create many situations with the same vocabulary. A scripted set piece can be a better choice when timing, spectacle, story or tight control over a sequence is the primary goal. The team should understand which parts are reusable and which are specific to the scene.

Separating the two approaches helps avoid building a generic system for an interaction that will happen once. It also helps prevent level designers from maintaining dozens of slightly different versions of a rule. See [[Game Design/Genre Dissection/The Genre Execution and Scoping Blueprint\|the scope and execution blueprint]].

## Exercise: compose before adding

Create three paper objects that share one rule. Make a fourth object that interacts with two of them. Write down five outcomes the rules allow and try to achieve an objective in two different ways without adding another rule. Mark the outcomes that should be supported, those that are harmless and those that can break the game.

## Preserve the independent effects of combined actions

If one system recognizes a repaired pump and another recognizes an open shelter, their responses can coexist without specifying a separate quest for the combination. Write each effect against its authoritative fact. Check whether their interactions create unintended costs or override each other. See [[Game Design/Narrative and Quest Design/Consequences Without Branching\|Consequences Without Branching]] for a five-profile paper model where the effects are independent. Real simulations may need tests for effects that interact rather than simply coexist.

## Change the shared rule rather than scripting an exception

For a related analytical lens, see [[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|MDA Framework]]. Trace a change to a rule through interacting systems and investigate the resulting behavior and experience. The framework is a way to frame the question, not a substitute for testing the feature.

Use the [[Game Design/Core Mechanics and Systems Design/Player Learning and Mental Models#Worked example: Relay Workshop|Relay Workshop]] capacity of four. Treat the one-unit machine as an alarm, the two-unit machine as a pump and the three-unit machine as a motor. Start with the pump active and turn on the motor.

Compare two explicit allocation contracts:

| Requested change | Reject excess load | Motor has priority |
|---|---|---|
| Motor requested with pump on | Pump stays on, motor off | Pump turns off, motor on |
| Alarm requested afterward | Pump and alarm on | Motor and alarm on |
| Motor switched off | Already off, pump and alarm stay on | Alarm stays on, pump stays off |

In the priority variant, a motor request sheds the pump only if needed to fit the load. A shed machine stays off until explicitly requested again. Other requests exceeding capacity are rejected. The alarm is never shed. An explicit off request for an already inactive machine changes nothing. These are new rules for the variant, not the original workshop rules.

With the same inputs, the shared rule changes which parts of the environment remain useful. You don't need a separate mission script for each combination. But if a mission requires the pump to stay active, the priority variant needs a test for that dependency. Use [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles|gameplay state ownership]] to keep the mission and the power system in agreement.


## Test whether two effects commute

A character has 50 health and a maximum of 100. Two effects occur in the same resolution window: heal 40 health, and take 70 damage. The game clamps healing to maximum health and treats reaching zero as immediate defeat.

If healing resolves first, health rises to 90, then falls to 20. If damage resolves first, health reaches zero and the character is defeated. Under this contract the subsequent heal does not revive them.

| Order | Intermediate health | Final result |
|---|---:|---|
| Heal then damage | 90 | Alive at 20 |
| Damage then heal | 0 | Defeated |

Operations commute when changing their order leaves the result unchanged. These effects do not commute under the stated rules.

A different contract might aggregate both effects before evaluating defeat, producing 20 health from the net change. That is a legitimate alternative but not equivalent to either general sequential policy when caps and other effects are involved.

```mermaid
flowchart TD
    A["Effects enter resolution window"] --> B["Apply defined ordering or aggregation"]
    B --> C["Evaluate limits and defeat at the defined boundary"]
    C --> D["Publish committed outcomes"]
```

Specify the behavior when shared rules interact, not merely the behavior of each effect alone. Test near maximum health, near zero health and with a healing effect that is explicitly permitted to revive a defeated character if that feature exists.

Don't rely on incidental callback order to resolve an important gameplay consequence. See [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering|event ordering]] and [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation|mechanic validation]].

## Playable exercise: Circuit Works

Charge a device three times within six turns. Each action changes one switch or waits, then the circuit evaluates. Feed supplies power, Pump consumes it, and Cooling prevents overload. A powered pump without cooling trips the feed off without producing charge. With all three switches on, one charge is stored per turn. Mastery requires finishing within five turns without any trips.

```play-lab
circuit-works
```

Try enabling the pump and feed before cooling, then compare the result with cooling first. A switch can be individually valid but create an invalid combination. The finite model has 34 winning action sequences and 4 mastery sequences. It abstracts electrical behavior into authored gameplay rules; it is not an electrical simulation.

### Design analysis

The three-charge target requires sustained operation rather than a momentary valid state. The turn limit makes wasted actions consequential, and the trip rule makes incorrect ordering observable. Without the trip rule, players could enable the pump before cooling with little immediate consequence. Without a deadline, recovering from a trip would lose much of its cost. Compare a five-turn mastery run with a six-turn recovery run and identify the action that changed the outcome. The fixture uses abstract switches, not physical electrical behavior.

### Power allocation scenario

Select Power allocation to choose one of five supported allocations each turn: Pump + Cooling, Signal + Cooling, Pump + Signal, Signal only or Idle. Two power units are available. Pump and Cooling cannot be selected individually in this authored scenario. Pump adds two heat; Cooling removes two heat, otherwise passive cooling removes one. Heat cannot fall below zero. A powered Pump produces one charge if resulting heat is below three; Signal produces one signal. Unassigned units are counted as unused. Finish five turns with two charge, two signals and peak heat no higher than two. Mastery requires three charge, zero unused power and peak heat no higher than one. There are 1774 winning and 86 mastery sequences. Compare the immediate value of powering both productive devices with the long-term value of cooling. The model abstracts electrical and thermal behavior.

### Experiment with the design

The optional rules panel changes the turn limit, charge target, power capacity and overload response. Pump and Cooling together require two power units. With capacity one, the objective is impossible. A stalled load consumes time without charging; unlike a trip, it leaves Feed enabled. Compare the solution space with tripping enabled and disabled. The original six-turn, three-charge challenge remains the default. Mastery requires no trips and at least one unused turn. This is a simplified capacity gate, not a general electrical distribution model.

## Further reading

- Jesper Juul, [*The Open and the Closed: Games of Emergence and Games of Progression*](https://jesperjuul.net/text/openandtheclosed.html) (2002), Computer Games and Digital Cultures conference proceedings.
- Joris Dormans, [*Simulating Mechanics to Study Emergence in Games*](https://research.hva.nl/en/publications/simulating-mechanics-to-study-emergence-in-games/) (2011).
- Joris Dormans, [*Integrating Emergence and Progression*](https://dl.digra.org/index.php/dl/article/view/593) (2011), DiGRA conference proceedings.
- Ernest Adams and Joris Dormans, [*Game Mechanics: Advanced Game Design*](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273) (2012).

[[Game Design/Technical Game Design/Reusable Gameplay Components and Patterns\|Reusable components]] and [[Game Design/Design Tooling and Data-Driven Design/Data-Driven Gameplay Definitions\|data-driven definitions]] provide implementation and authoring patterns for shared rules.