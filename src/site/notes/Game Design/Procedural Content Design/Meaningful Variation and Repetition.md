---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/meaningful-variation-and-repetition/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on content diversity, repeated patterns and changes to player decisions.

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

### Compare individual selection frequency with successive variety

Suppose a generator has three eligible mission families, A, B and C. It selects each independently with equal probability. After any particular first selection, the probability that the next selection repeats that family is one third.

Now prohibit immediate family repetition. Choose uniformly between the other two families. After A, B and C each have probability one half, and A has probability zero. If the first choice is uniform and the eligibility set stays fixed, the marginal distribution at every later position remains uniform across the three families.

| Policy | Immediate repeat probability | Next choice after A |
|---|---:|---|
| Independent uniform | 1/3 | A, B, C equally likely |
| No immediate repeat | 0 | B or C equally likely |

These policies can have the same overall family frequency while producing very different sequences. A frequency chart alone cannot establish how repetitive successive missions feel.

The rule also needs an explicit fallback. If eligibility changes and only the previous family remains valid, decide whether repetition is permitted or generation fails. A history preference should not silently override essential mission requirements.

Test sequence properties as well as output counts. Record runs of similar activity, the gap between appearances of each family and the actual decisions that distinguish them. A family label is only useful if it corresponds to meaningful differences in the resulting play.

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

For relating meaningful variation to production capacity, see [[Game Design/Game Design Production and Collaboration/Content Variation and Authoring Budgets|Content Variation and Authoring Budgets]].

## Further reading

- Gillian Smith and Jim Whitehead, *Analyzing the Expressive Range of a Level Generator* (2010). [workshop paper database](https://expressiveintelligence.github.io/publications/).

## Compare consecutive variety with return frequency

A generator selects one of three mechanically distinct activity families: A, B and C. Two hypothetical six-mission sessions contain each family twice.

| Session | Sequence | Adjacent repeats | Transitions that change family |
|---|---|---:|---:|
| Grouped | A, A, B, B, C, C | 3 | 2 of 5 |
| Interleaved | A, B, C, A, B, C | 0 | 5 of 5 |

A frequency chart of either session would show the same one-third share for each family. Both also contain three unique families. Neither of those measurements captures the clustering.

There is another difference. In the grouped sequence, each family returns after one position. In the interleaved sequence, each returns after three positions. Define this return gap as the difference between occurrence indices, so adjacent occurrences have a gap of one. This is not the number of intervening missions.

The interleaved session has no immediate repeats, but is itself a predictable repeating pattern. If the designer wants surprise, enforcing a fixed rotation may solve clustering while creating a new problem. If the designer wants a predictable training curriculum, that same rotation might be useful.

Record at least the family distribution, adjacent transitions and return gaps for representative sessions. Then observe whether players actually change their decisions. The sequence labels describe authored activity families, not perceived novelty or strategic adaptation. See [[Game Design/Procedural Content Design/Seeds Randomness and Reproducibility|selection policies]] and [[Game Design/Procedural Content Design/Playtesting Procedural Experiences|procedural playtesting]].
