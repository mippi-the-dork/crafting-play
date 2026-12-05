---
{"dg-publish":true,"permalink":"/game-design/narrative-and-quest-design/systemic-and-emergent-storytelling/","dg-note-properties":{}}
---

> **Status: Under Review.** Working introduction to story produced through interaction.

A guard follows a disturbance into a courtyard. The player slips through an unguarded doorway, but a second guard discovers the open door and changes patrol behavior. The resulting escape may be the story the player tells afterward, even though no writer authored that exact sequence. [[Game Design/Procedural Content Design/Procedural Content Design Fundamentals\|Procedural generation]] is related but distinct from the emergent stories that arise when people interact with a simulation.

Systemic storytelling uses world rules and state to create or respond to events. Emergent storytelling describes the stories that arise as those events interact with player actions. The game provides conditions for a story rather than specifying every event in advance.

## Build from readable rules

Consider a settlement that runs on a generator. The generator supplies power to lights and machinery. Characters change their schedules when power fails. A player who repairs a damaged connection sees lights return and residents resume their work.

The design ingredients are familiar from [[Game Design/Core Mechanics and Systems Design/Systemic Design and Emergence\|systemic design]]:

| Ingredient | Design question |
|---|---|
| Actors | Who or what can act? |
| State | What's true about each actor or location? |
| Rules | What causes the state to change? |
| Interactions | Which actors or systems can affect each other? |
| Feedback | How does the player learn what happened and why? |

A game doesn't need a simulation of an entire electrical grid to support that example. It may need a few power-dependent devices and a shared state that the player can influence.

## Preserve a sense of consequence

The player must be able to connect events. If characters vanish when the power goes out but nothing communicates why, the system may look broken. If an NPC reacts to a theft they couldn't possibly know about, the response undermines the fiction.

Use [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] when defining how the world communicates changes. Define who knows about an event and how they learned it, rather than assuming every character has access to every recorded fact.

## Mix authored and systemic content

An authored character scene can establish why a place matters. Systemic behavior makes the place react. A subsequent authored acknowledgment can recognize a specific event, provided it checks the relevant condition.

In [[Game Design/Narrative and Quest Design/Quest Design Practicum\|Last Transmission]], the quest's outcome is authored but depends on a small state model. The optional facts are tracked independently from the final recipient. That isn't a full emergent narrative simulation. It is a manageable way to practice the underlying relationship between state and story.

## Production considerations

Shared rules save some content work but create combinations that need testing. Establish limits on persistent state, event frequency, interaction eligibility and conflicting requests. Protect critical story progress when a simulated actor is unavailable. Avoid procedural repetition that says nothing new.

Build a tiny example first. Let a player interact with three objects governed by two shared rules. Record the sequence they describe afterward. Did their account match the events that actually occurred?

## Further reading

- Henry Jenkins, *Game Design as Narrative Architecture* (2004).
- Katie Salen and Eric Zimmerman, *Rules of Play: Game Design Fundamentals* (2003).

[[Game Design/AI and NPC Behavior Design/NPC Routines and Schedules\|NPC routines]] and [[Game Design/World Design and Environmental Systems/Systemic Environmental Interactions\|environmental interactions]] provide examples of shared systems that can produce meaningful events.
