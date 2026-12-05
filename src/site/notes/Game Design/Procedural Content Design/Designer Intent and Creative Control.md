---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/designer-intent-and-creative-control/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on translating experience goals into rules that designers can inspect and change.

"We want every run to feel different, with a growing sense of tension before the extraction." That's a reasonable design goal, but it isn't a specification for a generator. What should change? What does tension mean here? How do we know when a run has failed to deliver?

## Start with intended player behavior

For a rescue mission, the designer might want players to scout, commit to a route, perform a rescue under pressure and recover before extraction.

| Intended moment | Generator requirement | What needs a playtest? |
|---|---|---|
| Scout | At least one observation position before the threat. | Do players recognize and use it? |
| Commit | Two routes with distinct costs or risks. | Do players consider the alternatives? |
| Rescue | A reachable captive and a clear interaction area. | Does the rescue create pressure? |
| Recover | A low-pressure section after the rescue. | Do players actually get time to recover? |

Emmanuel Guardiola’s activity-based gameplay loop model (2016) is useful here because it describes play in terms of the player’s activity states. As a design exercise, describe what the player does during each generated segment, not merely which pieces of content appear.

The generator can validate that an observation position exists. It can't guarantee someone feels like a clever scout. That requires evidence from play.

A hard constraint rules out candidates that violate it. A soft constraint expresses a preference, allowing a candidate to be considered even if it doesn't fully meet that preference. Use hard rules for things that would break progression or invalidate an authored moment. Use preferences when several playable outcomes are worth considering.

## Protect designer decisions

One useful way to approach this is to treat generated variation as something the designer deliberately shapes. If a setpiece needs a clear approach and a particular world state, reserve those requirements. Let the generator fill the remaining space within the contract. This is a practical expression of Highly Designed Proceduralism rather than a claim that one particular algorithm creates better games.

Give designers control over important boundaries, not just a hundred unexplained settings. A slider for "variety" is difficult to use if nobody can describe what changes. Let the designer see the rules that produced a result and choose which parts to keep.

See [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK]], [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]], [[Game Design/Procedural Content Design/Parameterization and Designer-Facing Controls\|Parameterization and Designer-Facing Controls]] and [[Game Design/Procedural Content Design/Authored Moments in Procedural Experiences\|Authored Moments in Procedural Experiences]].

## Further reading

- Emmanuel Guardiola, *The Gameplay Loop: a Player Activity Model for Game Design and Analysis* (2016).
