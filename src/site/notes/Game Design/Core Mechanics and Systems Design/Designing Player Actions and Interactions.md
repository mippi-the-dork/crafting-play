---
{"dg-publish":true,"permalink":"/game-design/core-mechanics-and-systems-design/designing-player-actions-and-interactions/","dg-note-properties":{}}
---

> **Status: Polished.** A chapter on designing player verbs, interactions and their constraints.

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

Think of the contract as what the player should reasonably expect of an affordance. An affordance describes what an agent can do with something, relative to their capabilities. A signifier is a perceivable cue that helps them recognize a possible action. Don Norman discusses that distinction in [*Affordances and Design*](https://jnd.org/affordances-and-design/) and his revised edition of *The Design of Everyday Things*.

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

## Tune interaction reach as a relationship

A prompt should not flash on and off because the player stands on the edge of a distance threshold. Separate entry from retention if that helps the intended interaction. In an illustrative design, a target becomes focused when distance is at most 1.5 m and retains focus until distance exceeds 1.7 m. This difference is called hysteresis. It prevents frequent switching around a boundary.

Focus is not permission. If the action must be within 1.5 m when committed, a retained target at 1.6 m can still be visible but the action must be shown as out of reach. Recheck obstruction and state as well.

| Distance | New focus? | Existing focus kept? | Action within range? |
|---:|---|---|---|
| 1.4 m | Yes | Yes | Yes |
| 1.5 m | Yes | Yes | Yes |
| 1.6 m | No | Yes | No |
| 1.7 m | No | Yes | No |
| 1.8 m | No | No | No |

This table ignores obstacles and other permissions. Add target identity, focus ownership and cancellation to the test. If a moving object leaves reach after the press but before contact, specify whether the game cancels, follows or commits to the original position. Use [[Game Design/Game UX UI and Accessibility Design/Player Interaction Design\|Player Interaction Design]] and [[Game Design/Camera Movement and Traversal Design/Traversal Affordances and Environmental Communication\|Traversal Affordances and Environmental Communication]] for readable targeting.

## Test which target an input actually commits to

Suppose the player focuses a crate at 1.4 m, presses interact, and the crate moves to 1.6 m before an authored contact event. The door next to it remains eligible at 1.2 m.

For this design, the accepted request remembers the crate's identity, then checks its range again at contact. If the crate is out of reach, the action cancels without spending the item. This example reserves no resource at acceptance; if another action spends that resource first, recheck affordability at contact and reject without applying the effect. It doesn't silently operate the door instead.

| Case at contact | Result |
|---|---|
| Original crate still within reach | Resolve on crate |
| Original crate outside reach | Cancel, no spend |
| Original crate destroyed | Cancel, no spend |
| Door is closer than crate, crate still eligible | Resolve on crate; no retargeting |

A different game might deliberately select a target at contact time. That choice needs a preview or cue that makes the outcome predictable. Document whether target selection happens when the request is received, accepted or resolved.

## Worked specification: a powered gate

A gate opens a shortcut after the player restores power. The design problem isn't just making the door move. The player needs to tell whether power is available, which side can operate it and whether opening the gate changes the route permanently.

| Field | Example requirement |
|---|---|
| Intent | Let the player reclaim a route without retracing the whole level |
| Eligible | Power restored, gate closed, target in reach, line of interaction unobstructed |
| Accepted request | Enter Opening, reject duplicate open requests |
| Completion | Transition to Open when passage is confirmed clear |
| Interruption | If blocked, stop at a safe pose and communicate the blockage |
| Persistence | Saved route availability matches the gate state after load |
| Feedback | Distinct unpowered, available, opening, blocked and open cues |

Specify responsibility for the gameplay state separately from the moving collision and animation. If the animation ends while the passage is blocked, the journal and map must not claim it's open. Test repeated inputs, interrupted motion, load during Opening and a player standing in the passage. See [[Game Design/Camera Movement and Traversal Design/Animation and Gameplay Integration\|Animation and Gameplay Integration]], [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|Feedback and State Communication]] and [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|Feature Contracts and Gameplay Interfaces]].

## Give the player the action that matters

Marsh Warden includes a lure that diverts a reed grazer. The fantasy isn't fulfilled merely because the player has an impressive tool. The player needs a way to decide where and when to use it.

| Contract item | Prototype rule |
|---|---|
| Target | A valid spot on traversable ground |
| Eligibility | Player has a lure and the placement is within reach |
| Action | Confirm placement after seeing a preview |
| Outcome | The lure emits a feeding sound and a nearby grazer may approach it |
| Failure | Invalid ground rejects placement without consuming the lure |
| Feedback | Show the deployed lure and communicate the creature's reaction separately |

Don't animate the grazer toward the desired position directly from the button press. The lure produces a stimulus, and the creature's behavior determines its response. That separation makes the same interaction useful in another encounter.

The first version can be a simple placement marker and a moving capsule. The question is whether a player notices a useful relationship between a tool, a position and the creature. A more elaborate throwing animation won't answer that question.

If a player understands the correct placement but can't execute it with the controls, check the input and targeting contract first. If placement works but the player has no reason to consider different locations, return to the encounter.

See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Worked example: Marsh Warden\|Marsh Warden example]] and [[Game Design/AI and NPC Behavior Design/AI Perception and Awareness\|AI perception]]. Use [[Game Design/Core Mechanics and Systems Design/Systems Design Practice Exercise\|the systems design practice exercise]] for shared state rules and [[Game Design/Core Mechanics and Systems Design/Game Feel Practice Exercise\|the game feel practice exercise]] for action feedback.

## Give the role useful ways to express its priorities

A maintenance role may need a way to release a commitment as well as make one. If every input spends a work token irreversibly, choosing to wait or inspect might be meaningful actions too. Don't add a cancel interaction that promises recovery after commitment if the rule forbids it. See [[Game Design/Core Mechanics and Systems Design/Player Expression and Constraints\|Player Expression and Constraints]] for a small fixed-budget example and [[Game Design/Playtesting Iteration and Evidence/Testing Player Agency\|Testing Player Agency]] for testing whether players understand their available influence.


## Specify what changes between preview and commitment

A player aims a placement tool at the ground. The preview indicates that an object can be placed there. Before the player commits, a moving obstacle enters that space.

The preview represents a candidate action evaluated against the information available at that moment. It does not necessarily reserve the space.

| Moment | Expected behavior |
|---|---|
| Candidate selected | Show the proposed location and eligibility |
| Candidate becomes blocked | Update the preview when the supported evaluation runs |
| Player requests placement | Recheck relevant conditions |
| Placement succeeds | Commit the object and its resource cost |
| Placement is rejected | Preserve resources and explain the failure |

A game could deliberately reserve the space when the preview begins, but that would be a different interaction contract with its own rules for cancellation and expiry.

Decide whether an invalidated placement should remain selected so the player can correct it. Automatically clearing the tool might be appropriate for a completed action but frustrating after a rejected request.

Test a stationary valid target, a target that becomes blocked before commitment and a resource that is spent elsewhere while the preview remains visible. Verify that the action does not charge the player when the contract rejects placement.

The visual preview and runtime check may use different approximations. Document any supported difference instead of presenting a prediction as a guaranteed outcome.

See [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces|feature contracts]] and [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication|state communication]].

## Further reading

- Miguel Sicart, [*Defining Game Mechanics*](https://www.gamestudies.org/0802/articles/sicart/) (2008).
- Roberto Dillon, [*Towards the Definition of a Framework and Grammar for Game Analysis and Design*](https://erepository.uonbi.ac.ke/server/api/core/bitstreams/06db2865-f039-4800-bb0b-046383a663f4/content) (2014).
- Donald A. Norman, [*The Design of Everyday Things*](https://www.hachettebookgroup.com/titles/don-norman/the-design-of-everyday-things/9780465050659/), revised and expanded edition (2013), for affordances, signifiers and feedback in interaction design.

For movement actions, [[Game Design/Camera Movement and Traversal Design/Control Design for Play\|control design]] covers the interpretation of direction and input, while [[Game Design/Camera Movement and Traversal Design/Locomotion States and Transitions\|locomotion states]] defines permissions and interruptions.

[[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|Gameplay interfaces]] separate the request from the resolved action. [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering\|Message ordering]] helps feedback follow the actual result.