---
{"dg-publish":true,"permalink":"/game-design/core-mechanics-and-systems-design/designing-player-actions-and-interactions/","dg-note-properties":{}}
---

> **Status: Under Review.** A working guide to designing player verbs, interactions and their constraints.

The fact that a game lets you jump doesn't tell you what jumping is for. You might jump to navigate gaps, avoid an attack, reach a resource, express yourself or gain a positional advantage. The mechanic needs to be designed around the activity it enables. [[Game Design/Narrative and Quest Design/Quest and Mission Design\|Quest design]] uses the same interaction contracts to turn narrative situations into things the player can actually do. [[Game Design/Combat Design/Attack Timing and Commitment\|Attack timing and commitment]] applies this distinction to combat actions with explicit startup, active and recovery phases. [[Game Design/Procedural Content Design/Designer Intent and Creative Control\|Designer intent in procedural content]] uses intended actions and decisions to guide what a generator should produce. See [[Game Design/Game UX UI and Accessibility Design/Player Interaction Design\|player interaction design]] and [[Game Design/Game UX UI and Accessibility Design/Input Design and Control Schemes\|input design]] for the connection between an action and how players request it.

Start with verbs players can understand, then figure out what those verbs do in the game. [[Game Design/Core Mechanics and Systems Design/Mechanics Rules and Game State\|Mechanics, Rules and Game State]] explains the difference between a verb, a request and the rules that determine the outcome.

## Design the verb around its job

A verb is a way to describe an action the player can take. Verbs aren't necessarily buttons. In a tactics game, "flank" might be an activity composed of moving units, reading enemy positions and attacking from another direction. A player can also compare choices or search for clues without making an immediate input.

| Verb | Intended role | Example design question |
|---|---|---|
| Move | Change location and create spatial opportunities | Can the player stop or change direction when a new threat appears? |
| Inspect | Acquire information | Is examining an object useful, timely and distinguishable from using it? |
| Attack | Affect an opponent or obstacle | What can the player accomplish by choosing the right time and target? |
| Defend | Reduce, avoid or redirect a threat | What is the cost of defending, and when is it a better choice than moving? |
| Combine | Change items or tools into another state | Can the player infer which combinations work? |
| Communicate | Exchange information or make a commitment | Does the recipient understand what was communicated and by whom? |

Use the [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|player fantasy]] to decide which verbs deserve depth. A racing game may devote substantial effort to how turning, braking and acceleration interact. The same vehicle controls in an adventure game might only need to support traversal.

## Build an interaction contract

Think of the contract as what the player should reasonably expect of an affordance. An affordance is a possibility for action. A signifier is the cue that helps someone recognize that possibility.

If a handle can be pulled, make it possible for players to discover that without needing a different hint on every object. That doesn't mean every handle must work identically. Exceptions should have a reason and a signal.

For each action, agree on:

- What the player intends to accomplish, including alternative input methods.
- When the action is available, and what blocks it.
- How the target is selected if several targets are nearby.
- What the action commits the player to, including costs, movement and timing.
- Whether the player can cancel, interrupt, repeat or queue it.
- What the system communicates when the request succeeds, fails or waits.

The [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] gives you a way to create these patterns across the entire game. The [[Game Design/Frameworks & Models/DORK Model/Creating Intuitive Controls - A Deliberate Approach\|intuitive controls guide]] explains how to connect them to inputs.

## Priority and ambiguity

Consider a character standing near a door and a crate. Both use the same interaction input. The camera points at the crate, but the character is closer to the door. Which gets selected?

| Selection rule | Benefit | Trade-off |
|---|---|---|
| Closest target | Easy to predict by position | Can choose an unwanted target if the character is between objects |
| Camera aim | Good for direct targeting | Camera accessibility and small targets may make it difficult |
| Last focused target | Reduces rapid target switching | Can keep selecting something the player no longer wants |
| Explicit selection | Gives control over ambiguous choices | Adds input steps and interface cost |

You may combine rules, but document the order of priority. If target selection changes every frame as objects move, a small camera movement can change the effect of pressing a button. Stabilizing the selection for a short time might help, provided the player can deliberately override it. Test the actual spatial scenarios.

## Reuse without flattening the design

A standard interactable can define shared states such as available, unavailable and in progress. A key-operated door and a powered elevator may both follow a familiar pattern while having different requirements and results. Reuse the shared semantics, not every detail of every mechanic.

The more often a player can apply what they learned, the more the game can ask them to reason about combinations instead of relearn controls. See [[Game Design/Core Mechanics and Systems Design/Systemic Design and Emergence\|Systemic Design and Emergence]] for how shared rules produce new interactions.

## Test the action in context

A feature that feels good in a test map may not have a useful role in an encounter. Try a jump in an empty room, then near a ledge, a hazard, an enemy and a narrow landing. Try the same action when attention is occupied elsewhere.

Test response under both intended and accidental use. Ask QA to help identify cases that don't follow the expected sequence. If the mechanic depends on animation timing, work with animation and engineering to agree what changes state and what merely presents that change.

## Exercise: one verb, three situations

Choose a single verb, such as push. Build or sketch three situations that give it distinct purposes: moving an obstacle, moving an object into a machine and using an object as cover. Define what each situation shares. Then introduce one object that cannot be pushed. Test whether players infer why. Avoid adding three separate push buttons or unrelated special rules just to make the situations different.

When a verb needs more value, try changing what it interacts with before adding another verb.

## Further reading

- Miguel Sicart, *Defining Game Mechanics* (2008).
- Roberto Dillon, *Towards the Definition of a Framework and Grammar for Game Analysis and Design* (2014).
- Donald A. Norman, *The Design of Everyday Things*, revised and expanded edition (2013), for affordances, signifiers and feedback in interaction design.

For movement actions, [[Game Design/Camera Movement and Traversal Design/Control Design for Play\|control design]] covers the interpretation of direction and input, while [[Game Design/Camera Movement and Traversal Design/Locomotion States and Transitions\|locomotion states]] defines permissions and interruptions.

[[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|Gameplay interfaces]] separate the request from the resolved action. [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering\|Message ordering]] helps feedback follow the actual result.
