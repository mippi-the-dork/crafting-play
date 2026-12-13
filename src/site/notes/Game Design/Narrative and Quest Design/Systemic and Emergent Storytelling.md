---
{"dg-publish":true,"permalink":"/game-design/narrative-and-quest-design/systemic-and-emergent-storytelling/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working introduction to story produced through interaction.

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

### Preserve the causal facts needed for a later story

Imagine a settlement with a generator that supplies a workshop and a radio. The player redirects power to the radio, which interrupts work at the workshop. An NPC later observes the inactive machinery and comments on the interruption.

The current power allocation establishes which devices operate. It does not necessarily establish who redirected the power or why. If the NPC needs to recognize the player's involvement, the system must retain an appropriate fact or provide a believable way for the NPC to learn it.

| Available evidence | Supported acknowledgment |
|---|---|
| Workshop currently unpowered | Work has stopped |
| Recorded power-transfer event | Power was redirected |
| Witnessed player interaction | Player caused the transfer, if witness identification is reliable |
| No information about motive | Do not claim the player's intention as a known fact |

A later power restoration can make the workshop operational again while the earlier interruption remains a historical event. Whether that event needs to persist depends on its narrative and gameplay relevance.

Avoid storing an unlimited history of every simulation update. Identify the consequential facts that later content actually reads and establish their lifetime. A short-lived observation may be enough for an immediate bark, while a promised lasting consequence requires more durable state.

Test the same present condition reached through different causes. An inactive workshop caused by a power transfer and one caused by an unrelated breakdown can look identical. The appropriate response may differ if the character has evidence of the cause. This keeps authored acknowledgments grounded in the actual systemic story rather than treating every state as proof of one predetermined sequence.

## Mix authored and systemic content

An authored character scene can establish why a place matters. Systemic behavior makes the place react. A subsequent authored acknowledgment can recognize a specific event, provided it checks the relevant condition.

In [[Game Design/Narrative and Quest Design/Quest Design Practice Exercise\|Last Transmission]], the quest's outcome is authored but depends on a small state model. The optional facts are tracked independently from the final recipient. That isn't a full emergent narrative simulation. It is a manageable way to practice the underlying relationship between state and story.

## Production considerations

Shared rules save some content work but create combinations that need testing. Establish limits on persistent state, event frequency, interaction eligibility and conflicting requests. Protect critical story progress when a simulated actor is unavailable. Avoid procedural repetition that says nothing new.

Build a tiny example first. Let a player interact with three objects governed by two shared rules. Record the sequence they describe afterward. Did their account match the events that actually occurred?

## Give world events a readable cause and effect

A player reroutes power from a workshop to a radio. The workshop lights go out and its workers stop using machinery. A nearby character later mentions that the radio is working. These responses can be authored as separate pieces, provided they read the same underlying power state.

The story becomes harder to follow if the radio plays its restored sound but the objective still says it's broken. A shared rule doesn't guarantee a readable result. Each participating system needs to know how to recognize the event.

| Event | Authoritative change | Readable consequence |
|---|---|---|
| Power diverted | Workshop unpowered | Lights and machines stop |
| Radio energized | Radio powered | Ready cue and interaction |
| Worker notices outage | Worker belief changes | Responds to loss of power |
| Power restored | Workshop powered | Work resumes if otherwise possible |

The worker's knowledge should not automatically change just because the world state changed. If their behavior matters to the story, define how they discover the outage.

Keep a small event history for debugging the prototype. Record whether a change was caused by the player, simulation or authored script. This can help you explain an incident when a participant tells a story you didn't expect.

A sequence can be surprising without being random. Use [[Game Design/AI and NPC Behavior Design/AI and World System Integration\|AI and world integration]] and [[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|environmental persistence]] to build rules that can produce recognizable consequences.

## Give local events a lasting fact when needed

A player lights a beacon and the harbor scene immediately shows it glowing. Later, when the ferry departs, the crew should be able to recognize the same fact if the game promised that consequence. A transient animation alone won't support a later acknowledgment. Preserve the fact at the appropriate scope and let presentation derive from it. See [[Game Design/Narrative and Quest Design/Consequences Without Branching\|Consequences Without Branching]] for a small example that combines a shared milestone with state-driven responses.

## Further reading

- Henry Jenkins, *Game Design as Narrative Architecture* (2004; [MIT OpenCourseWare reading citation](https://ocw.mit.edu/courses/cms-300-introduction-to-videogame-studies-fall-2011/pages/readings/)).
- Katie Salen and Eric Zimmerman, [*Rules of Play: Game Design Fundamentals*](https://mitpress.mit.edu/9780262240451/rules-of-play/) (2003).

[[Game Design/AI and NPC Behavior Design/NPC Routines and Schedules\|NPC routines]] and [[Game Design/World Design and Environmental Systems/Systemic Environmental Interactions\|environmental interactions]] provide examples of shared systems that can produce meaningful events.

## Attribute an incident to the action that actually changed the world

A workshop loses power whenever its generator is disabled. Two independent causes are possible: a player operates a cutoff, or a simulated fault disables the generator. Both actions request the same change. Assume the first accepted request changes the generator from running to disabled; later disable requests while it is already disabled have no effect.

| Request order | Accepted cause of outage |
|---|---|
| Player cutoff, simulated fault | Player cutoff |
| Simulated fault, player cutoff | Simulated fault |

The final power state is identical. The event that caused the transition is not. A system that overwrites the recorded cause with every disable request would attribute the first outage to the last request, even when that request changed nothing.

Preserve the cause when an actual transition occurs if later content needs attribution. If the generator is restored and disabled again, record a new incident rather than pretending the earlier outage never happened. A story about the current outage may need only the latest incident; an investigation into repeated failures may need a bounded history.

Keep attribution separate from what a character knows. A worker who only notices the stopped machinery can describe the outage, but cannot reliably blame the player without relevant evidence. A worker can also hold an incorrect belief if the narrative deliberately supports it.

Test the two request orders, a repeated request and a second outage after restoration. Establish the order of simultaneous events with engineering where the result matters. This is a design contract for observable causality, not a prescription for an event system.

See [[Game Design/AI and NPC Behavior Design/AI Knowledge Memory and Beliefs|character knowledge]] and [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles|state ownership]].
