---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/cross-disciplinary-collaboration/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on solving shared gameplay problems without prescribing another discipline's work.

A heavy door is supposed to communicate that it takes effort to open. Design has set the duration, animation has made a convincing movement, audio has added a heavy scrape, and engineering has wired the state. But the player can sprint away halfway through and the door stays locked forever.

Every part can look correct on its own while the feature fails as a whole.

## Start with the shared problem

Bring the team a playable case with a clear intent. Describe what happens, what should happen, and what it costs the player if it doesn't. Ask the people who own the relevant parts to investigate together.

For the door, agree on what interruption means. Maybe the action cancels, the door returns to its starting state and the player can retry. Maybe the door finishes opening after activation. Either can work if the animation, collision, input and audio agree.

| Partner | Useful information from design | Useful question to ask |
|---|---|---|
| Engineering | Rules, states, interactions and expected failures. | What constraints change these options? |
| Level design | Metrics, placement rules and intended pacing. | Which spaces violate the assumptions? |
| Art and animation | Gameplay timing, silhouettes and action intent. | What can the player reliably read at this distance? |
| Audio | Event meaning, priority and required feedback. | Can these cues be distinguished during play? |
| UX and accessibility | Player tasks, information requirements and alternatives. | What hidden barriers are we introducing? |
| QA and research | Setup, expected behavior and experience questions. | Which failures are reproducible, and what remains unknown? |
| Production | Dependencies, priorities, scope and decisions needed. | What other work would this change displace? |

## Work in a shared build

Use a short walkthrough, a recording or a repeatable test map when text is ambiguous. Label the build version. A bug that looked fixed yesterday may have returned after another integration.

Agree on interfaces between parts of the feature, such as which event signifies activation versus completion. The [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity model]] explains why shared rules and components help prevent inconsistent behavior.

Don't ask teams to attend meetings where they have no question to answer. If a decision only affects two people, resolve it with them and record it where others can discover it. Bring everyone together when the interaction between their work is the actual problem.

For the study path, see [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|Game Design Production and Collaboration]].

[[Game Design/World Design and Environmental Systems/World Design Documentation and Production\|World production]] helps define the handoff between level, quest, AI, art and technical owners.

Use [[Game Design/Technical Game Design/Technical Game Design Fundamentals\|technical game design fundamentals]] and [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|feature contracts]] to establish who owns behavior and who supplies its data.
