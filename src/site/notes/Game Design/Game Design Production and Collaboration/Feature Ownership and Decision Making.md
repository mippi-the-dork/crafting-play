---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/feature-ownership-and-decision-making/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on assigning decisions while respecting disciplinary expertise.

When a feature breaks, the worst ownership model is "everyone owns it." Everyone can contribute, but someone needs to make sure the next decision actually happens.

Feature ownership means being responsible for the feature's intent, unresolved questions, integration and evaluation. It doesn't grant authority over every discipline involved in the feature.

## Make ownership explicit

Suppose the team is building a scanner that reveals hidden objects.

| Decision | Typical accountable role | Consult |
|---|---|---|
| Reveal rules, range and player trade-offs | Feature designer | Level design, UX, engineering |
| Replication or search implementation | Engineering owner | Feature designer, network specialist |
| Visual language and effect budget | Art or VFX lead | UX, engineering, design |
| Audio cues and mixing approach | Audio owner | Design, accessibility, UX |
| Schedule commitments and staffing | Production and responsible leads | Feature owners |
| Accepting a shift in the game's creative direction | Game or creative director | Discipline leads, production |

Adjust this map to the actual studio. One person may fill multiple roles. Acceptance of a build may require several reviewers, even if a single person approves the design direction.

## Handle disagreement without freezing work

An engineer might explain that revealing objects through every wall would require expensive queries. The designer can propose shorter range, authored reveal volumes or a limited number of targets. The engineer evaluates feasibility. UX evaluates whether a player can understand the resulting behavior.

If the alternatives preserve the approved feature intent, the responsible leads can choose within their agreed boundaries. If the change undermines a design pillar or delays a committed milestone, escalate to whoever owns that trade-off. Record the outcome.

Don't assign QA ownership of whether an experience is fun. QA can verify specified behavior and raise design concerns. User research can investigate player behavior. Designers evaluate the experience with that evidence and the rest of the team.

Use [[Game Design/Game Design Production and Collaboration/Cross-Disciplinary Collaboration\|cross-disciplinary collaboration]] to organize these conversations and [[Game Design/Game Design Production and Collaboration/Design Reviews and Feedback\|design reviews]] to keep decisions visible.

For the study path, see [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|Game Design Production and Collaboration]].

[[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles\|Gameplay state ownership]] applies the same idea at the level of an individual gameplay fact. [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|Feature contracts]] document what callers can rely on.
