---
{"dg-publish":true,"permalink":"/game-design/narrative-and-quest-design/narrative-implementation-and-production/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working guide to the production handoff from narrative intent to playable content.

The narrative designer shouldn't have to rebuild the interaction framework every time a new character needs to speak. And the programmer shouldn't need to infer the quest's intended emotional payoff from a list of variables.

Agree on a shared content model and establish who owns each decision. The exact division varies by studio.

## Production responsibilities

| Discipline | Typical responsibility |
|---|---|
| Narrative design and writing | Narrative intent, character and story content, conditions and responses. |
| Quest and level design | Playable sequence, objectives, space, interaction placement and execution. |
| Engineering and technical design | Runtime systems, authoring tools, persistence and shared behavior. |
| UI and UX | Objective, choice and feedback presentation. |
| Animation, cinematics and audio | Performance, staging, timing, sound and interruptible presentation. |
| Localization | Translation in context, terminology and language-specific requirements. |
| QA | Reproduction, coverage and verification of behavior. |

Designers may implement quests or own tools on a particular project. The point is to avoid unclear ownership, not to forbid people from working across disciplines.

## Agree on the runtime contract

The quest needs a single authoritative state. The journal, radio prompt and acknowledgments should refer to that state rather than keeping unrelated copies of completion flags.

For [[Game Design/Narrative and Quest Design/Quest Design Practice Exercise\|Last Transmission]], sending a message must validate the Active state, recipient and remaining cell, consume the cell and store the result as one logical transition. A rejected action doesn't make partial changes. Saving during or after the action must not cause the game to consume a second cell on load.

The implementation details depend on the engine and save system. Work with engineering to define a safe commit point and recovery behavior. [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|Quest state]] describes the design side of that contract.

## Authoring tools and content cost

An authoring tool may let a writer set dialogue conditions without touching low-level code. Tools such as ink separate authorable branching story content from an integrating game's runtime responsibilities. A tool can help represent branches and variables, but it doesn't automatically solve duplicated rewards, contradictory quest state or missing translations.

Start by implementing one small quest through the complete workflow. Can someone add an objective, edit a line, test a branch, identify missing content and see the resulting state? If routine edits require a programmer every time, investigate which reusable operations should live in the tools.

### Protect the meaning of a line when its trigger changes

A recorded line says, "The lift is working again." Its original condition is LiftRestored. Later, a designer introduces a second way to reach the upper station by opening a staircase. If the line is moved to a generic AccessRestored condition, the character may claim the lift works when it is still broken.

Use a small dependency review when replacing a condition:

| Fact combination | Eligible acknowledgment |
|---|---|
| Lift repaired, stairs closed | Lift restored |
| Lift broken, stairs open | Stair access restored |
| Both available | Shared access acknowledgment or specific response |
| Neither available | No success acknowledgment |

The table concerns supported meaning, not the exact wording of the final script. A broader line such as "We can reach the station now" may serve both successful states if that is all the scene needs to communicate.

Review the actual recorded and localized line, its speaker context, and the conditions under which it can play. A valid condition reference does not establish that the wording remains accurate. Conversely, a useful shared line may prevent unnecessary recording work when the new condition truly has the same narrative meaning.

Give authors a way to preview eligible content from a selected world-state fixture. QA can test the condition combinations without replaying the entire mission. Narrative and writing still need to review the assembled performance for contradictions and character consistency.

## Plan for editorial changes

Stable line IDs, speaker metadata, conditions and context notes are useful before voice recording and translation. Changing a recorded line may require several departments to do work again. Allow revisions when they're needed, but understand their cost.

Test placeholders for behavior before treating the final assets as proof that the experience works. Validate the implemented interactions with [[Game Design/Narrative and Quest Design/Narrative Playtesting\|narrative playtesting]].

## Design the authoring workflow with the people who use it

One of the best ways to test a narrative tool is to ask a designer to build an actual quest with it. Give them a small set of supported operations and watch where they need to stop and ask someone else for help.

| Authoring task | Useful tool behavior |
|---|---|
| Set a condition | Show available facts and valid operators. |
| Change a line | Preserve its ID and show localization or recording status. |
| Connect two states | Detect a missing destination or invalid transition. |
| Test a branch | Start from a chosen fixture without replaying the entire quest. |
| Inspect a broken quest | Show current state, recent events and rejected transition reasons. |

Validation can find a missing line or an unreachable node. It can't establish whether a character's response is believable. Use the tool to catch mistakes that can be checked without a person, then have narrative and design review the actual experience.

Inkle's [*Writing with Ink*](https://github.com/inkle/ink/blob/master/Documentation/WritingWithInk.md) and [*Running Your Ink*](https://github.com/inkle/ink/blob/master/Documentation/RunningYourInk.md) demonstrate the distinction between authoring interactive text and integrating it into a game. Don't expect a conversation graph alone to own an inventory item, objective state or networked reward.

When localization is involved, give translators the speaker, listener, action context and intended meaning of ambiguous lines. Avoid assembling sentences from tiny fragments when language structure might require a different order. Work with localization and audio before committing a large recording batch. Use [[Game Design/Design Tooling and Data-Driven Design/Tool Workflow Testing and Adoption\|tool workflow testing]] and [[Game Design/Game Design Production and Collaboration/Development Dependencies and Risk\|production dependencies]] to manage the handoff.

## Give narrative authors a stable condition

Suppose a character in the camp says, "The crossing is open," as soon as a player begins restoration. The line was authored correctly for the success moment, but the triggering condition was wrong.

In [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise#Production variant: take Signal Crossing into a playable build\|the Signal Crossing production variant]], allow narrative to read whether the relay is restored. The owner of the quest or dialogue system can use the approved condition and choose whether to deliver a one-time reaction, a persistent conversation option or special wording after reload. Those are narrative decisions within the agreed gameplay rule.

| Authoring case | Required behavior |
|---|---|
| Attempt cancelled | No success line |
| Restore committed | Success reaction becomes eligible |
| Return after restoration | Dialogue recognizes the current world state |
| Reload restored save | Current dialogue conditions work without replaying rewards |

Narrative authors should not need to know which internal animation notification started the interaction. A stable condition also makes localization and alternate delivery easier to test. Design specifies what happened and the meaning of the event. Narrative and audio own the authored response, and engineering owns the contract that exposes the relevant state.

See [[Game Design/Narrative and Quest Design/Quest States and Dependencies#Keep objective progress tied to the world result\|objective progression]] and [[Game Design/Game Design Production and Collaboration/Feature Handoff and Release Readiness#Hand off the second placement\|the authoring handoff]].

## Further reading

- Steve Ince, [*Writing for Video Games*](https://www.bloomsbury.com/us/writing-for-video-games-9780713677614/) (2006).
- inkle, [*Writing with Ink*](https://github.com/inkle/ink/blob/master/Documentation/WritingWithInk.md) and [*Running Your Ink*](https://github.com/inkle/ink/blob/master/Documentation/RunningYourInk.md).

Use [[Game Design/Game Design Production and Collaboration/Cross-Disciplinary Collaboration\|cross-disciplinary collaboration]] to agree which deliverables narrative, design, art, engineering and QA need from each other.

[[Game Design/AI and NPC Behavior Design/AI and World System Integration\|AI integration]] helps establish when authored scenes can interrupt agent autonomy and when a fallback is needed.

## Separate a committed gameplay result from a retried presentation

A quest completes when a player delivers a parcel. Delivery consumes the parcel and grants a one-time reward of ten credits. A spoken acknowledgment is scheduled afterward. Assume the game supports replaying an interrupted acknowledgment on return.

| Event | Parcel held | Credits granted by quest | Acknowledgment |
|---|---|---:|---|
| Before delivery | Yes | 0 | Not eligible |
| Delivery committed | No | 10 | Eligible |
| Playback interrupted | No | 10 | May retry |
| Return and replay | No | 10 | Delivered |

The ability to retry presentation does not authorize another delivery or reward. A conversation system can receive a request to acknowledge an existing outcome without initiating the original gameplay transaction.

Agree on what the player sees if the acknowledgment cannot play because the speaker is unavailable. A journal summary may communicate the result without delaying completion indefinitely. If the actual quest requires a conversation to receive a reward, that is a different contract and should be documented as such.

During implementation review, ask which system owns the durable completion and which owns presentation progress. Verify that reloading a completed quest or retrying an interrupted line cannot consume the item or grant the reward again.

Test a deliberately interrupted placeholder performance before recording final audio. The designer specifies the expected player-facing result, engineering establishes safe transaction and restoration behavior, and narrative and audio establish the delivery policy.

See [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles|state ownership]] and [[Game Design/Narrative and Quest Design/Dialogue Design|dialogue interruption]].
