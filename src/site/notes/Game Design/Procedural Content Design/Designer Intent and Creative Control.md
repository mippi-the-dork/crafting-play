---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/designer-intent-and-creative-control/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on translating experience goals into rules that designers can inspect and change.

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

### Classify the constraints by their purpose

Consider a fictional generated survey mission. Every mission must allow the technician to reach a beacon and extract. The designer wants a recovery opportunity before the reveal, prefers a scenic approach, and allows decorative variation.

| Rule | Classification | Failure policy |
|---|---|---|
| Objective reachable | Hard requirement | Reject candidate |
| Required recovery opportunity | Hard requirement | Reject or repair within contract |
| Scenic approach | Preference | Rank eligible candidates |
| Decorative palette | Free variation | Select from compatible options |

A preference is not a weaker form of a hard requirement that the generator can reinterpret at will. If a candidate violates a required objective dependency, an attractive scenic score cannot compensate for it.

Conversely, treating every preference as mandatory may leave no eligible content. A designer should be able to identify whether the lack of output came from an essential gameplay constraint or from an optional preference that could be reconsidered.

Use the classification during authoring and in the preview. Display rejected candidates separately from eligible candidates with low scores. When an authored requirement changes, rerun the accepted-set analysis before making the new configuration a production default.

This is central to Highly Designed Proceduralism: the designer deliberately establishes the playable relationships and controls which parts vary. The generator can choose among alternatives without becoming the authority on which parts of the intended experience are expendable.

## Protect designer decisions

One useful way to approach this is to treat generated variation as something the designer deliberately shapes. If a setpiece needs a clear approach and a particular world state, reserve those requirements. Let the generator fill the remaining space within the contract. This is a practical expression of Highly Designed Proceduralism rather than a claim that one particular algorithm creates better games.

Give designers control over important boundaries, not just a hundred unexplained settings. A slider for "variety" is difficult to use if nobody can describe what changes. Let the designer see the rules that produced a result and choose which parts to keep.

See [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK]], [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]], [[Game Design/Procedural Content Design/Parameterization and Designer-Facing Controls\|Parameterization and Designer-Facing Controls]] and [[Game Design/Procedural Content Design/Authored Moments in Procedural Experiences\|Authored Moments in Procedural Experiences]].

## Highly Designed Proceduralism in practice

The designer is still designing the experience when the content is generated. Instead of leaving the important decisions to chance, decide which relationships must survive variation and which decisions the player should reconsider between runs.

Think of a mission with a fixed rescue moment, variable approach routes and a contextual extraction. The designer authors the rescue, sets the arrival conditions and defines how alternate routes change the player's plan. The generator assembles valid combinations rather than inventing the experience from scratch.

```mermaid
flowchart TD
    A["Intended player experience"] --> B["Author rules and moments"]
    B --> C["Generate compatible variation"]
    C --> D["Validate requirements"]
    D --> E["Inspect and playtest"]
    E -->|"Revise intent or rules"| B
```

Start with several handcrafted reference examples. Name the decisions worth retaining. Convert those into inspectable constraints, compatible modules and preferences. Then give the designers ways to steer the output, pin important relationships or reject a candidate.

The approach isn't a requirement to use one generation technique, nor does it promise that a valid candidate is fun. A useful generator can be quite simple. The difficult work is finding the experience worth repeating and the variation worth supporting.

See [[Game Design/Procedural Content Design/Authored Moments in Procedural Experiences\|Authored Moments in Procedural Experiences]], [[Game Design/Procedural Content Design/Parameterization and Designer-Facing Controls\|Parameterization and Designer-Facing Controls]], [[Game Design/Procedural Content Design/Meaningful Variation and Repetition\|Meaningful Variation and Repetition]] and [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK Model]].

## Specify freedom within the authored premise

A designer can require a ferry to depart at the end of a sequence while leaving the work leading to departure open to the player. Write the fixed milestone, the variable decisions and the effects that must remain intact. Procedural placement or variation should not remove access to a promised option. Use [[Game Design/Narrative and Quest Design/Consequences Without Branching\|Consequences Without Branching]] for a small shared-milestone example and check generated versions against the same conditions.

## Further reading

- Emmanuel Guardiola, *The Gameplay Loop: a Player Activity Model for Game Design and Analysis* (2016). [bibliographic record](https://researchr.org/publication/Guardiola16/bibtex).

## Protect an authored decision when ranking valid candidates

A rescue generator offers three valid candidates. Each has a reachable captive and an extraction route. The designer also requires two distinct approach options before commitment. The scenic score is only a selection preference.

| Candidate | Approach options | Scenic score |
|---|---:|---:|
| A | 1 | 10 |
| B | 2 | 6 |
| C | 3 | 4 |

Reject A if the two-option requirement means at least two mechanically distinct and usable approaches. Of the remaining candidates, B has the higher scenic score. If scenic quality alone ranks every candidate, A wins and the intended decision disappears.

Now make the second approach in B inaccessible to a player without a climbing ability. For that player state, B no longer meets the requirement unless an accessible alternative exists. C remains eligible if at least two of its approaches are usable. A count of authored connections isn't a count of available choices.

Record the player-state assumptions alongside the protected relationship. Validate those assumptions before comparing preference scores. A designer-facing override that permits a requirement violation should be explicit and recorded, not disguised as an ordinary preference adjustment.

See [[Game Design/World Design and Environmental Systems/Macro Progression and World Gating|progression requirements]] and [[Game Design/Procedural Content Design/Parameterization and Designer-Facing Controls|designer-facing controls]].
