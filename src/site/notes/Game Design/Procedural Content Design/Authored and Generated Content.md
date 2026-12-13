---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/authored-and-generated-content/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on selecting where to author, generate or combine content.

The reveal at the end of a chapter needs a particular sightline, a character performance and time for the player to understand what they're seeing. The route to that reveal might benefit from variation. Generating both for the sake of consistency would put the wrong part of the experience at risk.

## Decide what needs to be stable

| Approach | Example | Cost to consider |
|---|---|---|
| Handcrafted | A specific room and encounter built for one moment. | Requires direct authoring and maintenance. |
| Authored modules | A library of rooms with compatible connection points. | Requires composition rules and tests between pieces. |
| Generated structure | A route graph built according to progression rules. | Needs validation for resulting layouts. |
| Generated parameters | Adjusting available resources or encounter composition. | Can change difficulty in surprising ways. |
| Designer-guided generation | Generate candidates, then edit or approve the useful ones. | Needs good inspection and editing tools. |

A mixed-initiative tool allows the designer and generator to contribute to the same content. The designer might pin a room, regenerate its surroundings and make further adjustments. The output isn't automatically accepted just because the procedure produced it.

### Compare generation at three different scopes

A delivery game needs players to plan routes between settlements. One proposed generator constructs the entire world. Another selects destinations within an authored world. A third keeps the destinations fixed but varies which connections are available.

These approaches solve different problems. If the interesting decision is whether to take a shorter timed crossing or a longer permanent route, changing connection availability may be sufficient. Generating all terrain creates considerably more requirements without necessarily adding another useful decision.

| Variable content | New validation responsibility |
|---|---|
| Destination pair | Both locations and delivery requirements are valid |
| Connection state | Objective and recovery routes remain available |
| Entire spatial layout | Geometry, navigation, access, cues and objective dependencies |

This is not a universal ranking of implementation cost. An existing tool may make one approach particularly inexpensive. The comparison identifies the additional kinds of evidence each scope requires.

Prototype the same delivery activity using authored locations and a small set of connection states. Observe whether the changing route creates enough variety. If it does not, identify the missing decision before expanding the generator. Perhaps the problem is that every delivery has identical requirements, not that the map is too familiar.

Keep the source of variation connected to the intended player activity. A designer can deliberately author a stable place because familiarity itself is useful, while generating the situations that encourage players to reconsider how they use that place.

## Where generation pays off

Consider a city with repeatable deliveries. If the locations are authored, the generator can choose reachable destinations and vary conditions instead of creating an entire district each time. If the important decision is how to travel there, that may be enough.

Start by comparing the cost of handcrafting the content with the cost of building, maintaining and testing a generator. Estimate the work needed for unusual outputs, save compatibility, asset updates and missing pieces. Generating a thousand layouts doesn't save time if every one needs an hour of cleanup.

In a small prototype, build a few examples by hand first. They give the team a benchmark for what the system needs to support.

See [[Game Design/Procedural Content Design/Designer Intent and Creative Control\|Designer Intent and Creative Control]], [[Game Design/Procedural Content Design/Authored Moments in Procedural Experiences\|Authored Moments in Procedural Experiences]] and [[Game Design/Procedural Content Design/Procedural Content Authoring Tools\|Procedural Content Authoring Tools]].

## Decide who owns the result

Suppose a designer approves a station layout, moves two cover objects and changes the exit. A later update to the generator should not automatically replace that approved work.

Distinguish an output that is baked into an authored level from one that is regenerated whenever a session starts. A baked output becomes content with ordinary review, migration and testing responsibilities. A runtime output retains a dependency on the generator and the inputs available during play.

| Use case | Useful approach |
|---|---|
| Tutorial | Author the learning moment, generate cosmetic details if useful. |
| Campaign region | Generate candidate layouts, approve and edit the selected result. |
| Repeatable expedition | Compose compatible authored modules at runtime. |

Highly Designed Proceduralism can use any of these approaches. The deciding factor is which parts of the experience need deliberate control and which benefit from variation, not how much content is generated.

Keep editable ownership clear, including which changes survive regeneration. The Tanagra prototype by Gillian Smith, Jim Whitehead and Michael Mateas is a useful historical example of designer and generator collaborating on a platformer layout. See [[Game Design/Procedural Content Design/Procedural Content Authoring Tools\|Procedural Content Authoring Tools]] and [[Game Design/Game Design Production and Collaboration/Feature Ownership and Decision Making\|Feature Ownership and Decision Making]].

For representative content families and review budgets, see [[Game Design/Game Design Production and Collaboration/Content Variation and Authoring Budgets|Content Variation and Authoring Budgets]].

## Further reading

- Gillian Smith, Jim Whitehead and Michael Mateas, *Tanagra: A Mixed-Initiative Level Design Tool* (2010). [research group publication record](https://expressiveintelligence.github.io/publications/).
- Zach Aikman, *Galak-Z: Forever: Building Space-Dungeons Organically*, GDC (2015). [official session record](https://www.gdcvault.com/play/1022000/Procedural-Generation-in-Game-Design).

## Exercise: compare the cost of accepted outputs

A designer needs twenty usable rooms. Hand authoring takes thirty minutes per room. A generator takes four hours to set up, and each generated candidate requires five minutes of review. If forty candidates are needed to obtain twenty usable rooms, the simplified generated workflow costs 440 minutes versus 600 minutes manually.

If eighty candidates are needed, review and setup cost 640 minutes. The generated workflow is now more expensive before maintenance or cleanup.

This hypothetical calculation uses an observed candidate count, not a guarantee that a generator will attain a particular acceptance rate. See [[Game Design/Procedural Content Design/Generation Validation and Repair|validation]] and [[Game Design/Design Tooling and Data-Driven Design/Design Tooling Fundamentals|tooling investment]].

## Compare the cost of keeping content editable after approval

A team needs twelve station rooms. Each approved room receives a unique lighting pass and a hand-placed interaction. The team can either bake the generated rooms as independent assets or retain a live relationship to the generator. A later change to the shared doorway rule affects every room.

Assume the following illustrative work estimates. Both approaches require 180 minutes of initial generation and approval; the twelve unique finishing passes take ten minutes each. For each subsequent doorway revision, baked rooms require six minutes per room to migrate and verify. Live rooms require a twenty-minute shared update plus two minutes per room to check the preserved edits.

| Doorway revisions | Baked rooms (minutes) | Live rooms (minutes) |
|---:|---:|---:|
| 0 | 300 | 300 |
| 1 | 372 | 344 |
| 2 | 444 | 388 |
| 3 | 516 | 432 |

The live approach is cheaper under these assumptions only because the individual finishing edits survive regeneration. If each revision also destroys those edits, restoring them costs another 120 minutes per revision. After one revision the live total would then be 464 minutes, more than the baked approach.

Before deciding whether a generated asset stays live, identify its stable identifiers, which overrides are retained, how conflicts are reported and who approves the new output. Test an actual revision with one representative finished room. A regeneration button that silently destroys approved work isn't a usable maintenance workflow.

These estimates omit implementation cost, concurrent edits and the cost of unexpected migration failures. Use measured production data when making a real investment decision. See [[Game Design/Procedural Content Design/Procedural Content Authoring Tools|authoring tools]] and [[Game Design/Game Design Production and Collaboration/Content Variation and Authoring Budgets|authoring budgets]].
