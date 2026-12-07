---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/meaningful-variation-and-repetition/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on content diversity, repeated patterns and changes to player decisions.

A generator creates 10,000 dungeons by combining room layouts with different wall materials. A player can see that the dungeons look different. After a few runs, they realize the safest route and preferred weapon are always the same.

The number of possible outputs doesn't tell us how much meaningful variety the game offers.

## Decide what should vary

| Variation | Example |
|---|---|
| Visual | Different materials, props or weather. |
| Spatial | Different routes, distances and cover positions. |
| Mechanical | Different combinations of rules or available tools. |
| Strategic | Different useful approaches to an objective. |
| Narrative | Different consequences or contextual relationships. |

Visual variety can be valuable for atmosphere and identity even when mechanics stay the same. Don't require every generated detail to create a new strategy. But if replayability is a design goal, identify what a returning player will actually reconsider.

Gillian Smith and Jim Whitehead (2010) describe examining the generator's expressive range rather than focusing only on the number of possible outputs. That is the kinds of output it can produce, examined through relevant properties. A map generator might be sampled for route length and branch count. These properties help reveal which combinations the generator favors or never produces. They aren't a substitute for playtesting.

## Prevent repetition at the right scope

Weights control how often choices are selected before validation. History rules can prevent immediate repetition. Categories can ensure that different families of content appear over several runs. Each changes the distribution in a different way.

A rule requiring every encounter type to appear within a short interval may force unsuitable encounters into a particular level. If some types are incompatible with the current space or player abilities, preserve those hard constraints and decide which preferences can be relaxed.

Use [[Game Design/Procedural Content Design/Procedural Content Design Practice Exercise\|Field Station]] to see how a generator with 27 candidate combinations produces only seven valid ones, and why a repair policy can make one of those seven disproportionately common.

See [[Game Design/Core Mechanics and Systems Design/Randomness Uncertainty and Fairness\|Randomness Uncertainty and Fairness]], [[Game Design/Procedural Content Design/Seeds Randomness and Reproducibility\|Seeds Randomness and Reproducibility]] and [[Game Design/Procedural Content Design/Playtesting Procedural Experiences\|Playtesting Procedural Experiences]].

## Count the decisions a generator actually changes

The baseline [[Game Design/Procedural Content Design/Procedural Content Design Practice Exercise\|Field Station]] model has seven accepted combinations. Three contain Survey and four contain Cache. None contains Ravine.

That means changing the visual details of a Ravine module is irrelevant to the baseline mission distribution. It cannot appear under the current contract. Adding a key to Ravine's granted item makes one new combination valid, but whether that feels distinct depends on the activity used to acquire the key.

Measure output families and the decisions each creates. An approach that grants the same item can still ask the player to scout, navigate or fight in different ways. Conversely, two visibly different approaches might demand exactly the same decision.

For a sample of generated missions, record approach, available equipment, challenge, extraction and the actual strategies observed. A useful output distribution isn't necessarily uniform. A rare pattern might be a special event. But a declared design goal of varied approaches needs evidence that each intended family can appear. See [[Game Design/Procedural Content Design/Procedural Content Design Practice Exercise\|Procedural Content Design Practice Exercise]] and [[Game Design/Mathematics for Game Designers/Weighted Random Selection\|Weighted Random Selection]].

## Count decision signatures instead of appearances

Create an encounter generator with three route arrangements, two enemy response patterns and four decorative palettes. That gives 24 combinations if every option can combine with every other. The palettes change recognition and presentation, but assume they don't alter visibility or mechanics in this example.

Define a decision signature as a deliberately chosen set of properties that describe the decisions a player faces. Here it contains route arrangement and enemy response. Under those assumptions the generator has at most six signatures.

| Exposure | Route | Response |
|---|---|---|
| 1 | Exposed | Patrol |
| 2 | Covered | Patrol |
| 3 | Exposed | Patrol |
| 4 | Split | Alarm |
| 5 | Exposed | Patrol |
| 6 | Covered | Alarm |

There are four distinct signatures in these six runs. Exposed route plus Patrol appears three times. Even if all six runs have different decorative arrangements, the player has encountered that same decision pattern repeatedly.

The unique signature fraction in a sample is:

$$
f_{\text{unique}} = \frac{4}{6} \approx 0.667
$$

This describes a sample, not how varied a player feels the game is. If the intended experience rewards mastery through repetition, a high repeat count may be appropriate. If each run is meant to ask the player to adapt, repeated signatures may be worth investigating.

Compare repetition across consecutive runs and across the full session. Record which route the player actually chose, which resources they spent and what they considered before committing. Two distinct signatures might encourage the same dominant tactic. Conversely, the same signature can lead to different choices when the player arrives with a different loadout.

Use [[Game Design/Procedural Content Design/Playtesting Procedural Experiences\|Playtesting Procedural Experiences]] to sample generated families deliberately, and [[Game Design/Advanced Systems and Economy Design/Economy Exploits and Resilience\|Economy Exploits and Resilience]] to investigate repeated optimal behavior.

## Further reading

- Gillian Smith and Jim Whitehead, *Analyzing the Expressive Range of a Level Generator* (2010).
