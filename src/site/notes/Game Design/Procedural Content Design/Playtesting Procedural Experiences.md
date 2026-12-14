---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/playtesting-procedural-experiences/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on testing generated outputs, distributions and player experiences.

Ten testers complete ten generated missions. No one gets stuck. But all ten missions happen to use the same introductory room because the repair policy keeps replacing invalid results with one familiar layout.

The sample hasn't tested many of the generator's possibilities.

## Test the generator separately from the game

| Test | What it tells you |
|---|---|
| Exhaustive finite enumeration | Whether every candidate in a small defined space satisfies the checks. |
| Fixed regression seeds | Whether known failures or accepted examples change. |
| Random seed sampling | Which failures and output frequencies appear in a defined sample. |
| Boundary and stress tests | What happens with extreme inputs, missing modules or tight budgets. |
| Human playtests | Whether players understand and enjoy the resulting activity. |

Exhaustive testing is possible for some small systems. For large generators, sample deliberately across settings, content families and unusual cases. A million random attempts aren't a proof that every possible result works.

Log candidate inputs, output measurements, reasons for rejection and selected fallbacks. Count failures before repair as well as after repair. A generator that produces valid content only because a fallback catches most candidates needs a different investigation from one whose first attempt usually works.

### Sample the rare content family deliberately

Imagine that an accepted generator produces a particular mission family on 5% of independent runs. If a designer samples twenty runs, the probability of never seeing that family is approximately 35.8%, assuming the distribution stays fixed.

Let $P_0$ represent the probability of no appearance in twenty runs.

$
P_0=0.95^{20}\approx0.3585
$

To have at least a 95% probability of seeing that family once, under the same assumptions, requires at least 59 independent runs. This does not guarantee that the family will be tested, nor does seeing it once establish that all its variants work.

| Independent runs | Probability of at least one appearance |
|---:|---:|
| 20 | About 64.2% |
| 40 | About 87.1% |
| 59 | About 95.2% |

For functional verification, directly select known representatives of the family whenever the tool supports it. Use random sampling for questions about the actual distribution and unexpected interactions, not as a replacement for targeted fixtures.

For human playtesting, compare deliberately selected outputs representing distinct activities. Record the selection method so the team does not mistake a balanced test sample for the frequency players will encounter in production.

If history rules, adaptation or weighted eligibility make successive runs dependent, the independent-draw calculation no longer describes the actual process. Inspect the real selection policy and use suitable sequence tests.

## Choose useful samples

Keep a small set of representative and difficult outputs that can be replayed when the generator changes. Add examples that reveal rare but important failures. When testing variation, include several outputs that represent different content families rather than selecting only the most attractive results.

For human tests, decide whether you're studying first-run comprehension, replayability or response to a particular arrangement. If one tester sees three generated missions, those are related observations, not three independent players.

A long play session might show someone becoming familiar with the generator's patterns. A short session might instead reveal whether they understand the first encounter. Both can help, but they answer different questions.

Use [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|Metrics and Measurement Limits]], [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|Experimental Design and Controlled Iteration]], [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior\|Observing Player Behavior]], [[Game Design/Procedural Content Design/Meaningful Variation and Repetition\|Meaningful Variation and Repetition]] and [[Game Design/Procedural Content Design/Procedural Content Design Practice Exercise\|Procedural Content Design Practice Exercise]].

## Test content families rather than a convenient collection of seeds

A designer wants to see whether a new approach module adds useful planning. In [[Game Design/Procedural Content Design/Procedural Content Design Practice Exercise\|Field Station]], build one representative mission for the original approach and one for the new approach. Keep the challenge and extraction matched where the rules allow it.

Run a separate generator test that checks how often the new approach appears, and whether it ever appears with unintended combinations. This answers a different question from whether the new approach is enjoyable.

For human testing, record what the player considers before committing to a route. If one player sees both missions, vary the order where possible so practice on the first doesn't always favor the second. Record prior exposure.

Keep exceptional outputs as regression fixtures even if they are rare. A failure involving a mandatory objective matters more than its frequency alone suggests.

See [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|Experimental Design and Controlled Iteration]], [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|Metrics and Measurement Limits]] and [[Game Design/Procedural Content Design/Meaningful Variation and Repetition\|Meaningful Variation and Repetition]].

## Build a reproducible seed and candidate register

Use the 27-candidate version of [[Game Design/Procedural Content Design/Procedural Content Design Practice Exercise\|Field Station]] before testing an infinite or very large space. The rules are small enough to enumerate every candidate. Seven satisfy the baseline contract. Twenty fail at least one requirement.

Keep the candidate ID distinct from a seed. A candidate ID specifies the module combination in this exercise. A seed is an input to a particular random generator and may select a different candidate after the implementation changes.

| Fixture | Candidate | Expected |
|---|---|---|
| F-01 | 0: S L B | Accept, pressure 5 |
| F-02 | 10: R L T | Reject, two requirements |
| F-03 | 12: R P B | Reject, pressure 7 |
| F-04 | 23: C P H | Accept, pressure 4 |
| F-05 | 26: C F H | Accept, pressure 3 |

These are regression fixtures, not a representative random sample. Keep the rule version, module manifest and actual candidate alongside any seed used to produce it. For example, if a new extraction module changes the enumeration, candidate 23 alone is no longer enough information.

### Copy-ready regression record

```text
Generator version:
Content manifest/version:
Parameter values:
Seed and stream identity:
Candidate ID or saved output:
Output module sequence:
Invariant results:
Failure class:
Repair attempts and final result:
Measured output properties:
Human test observations (if any):
Expected result and reason:
```

### Separate validity from distribution

Under Field Station's uniform accepted-list policy, each of seven valid candidates should have equal selection probability. Under the advance-to-next-valid policy, candidate 21 receives 17 of the 27 starting IDs. Both policies eventually return valid content under baseline rules, but their output frequencies differ.

```mermaid
xychart-beta
    title "Starting IDs mapped to output"
    x-axis [0, 1, 4, 21, 23, 24, 26]
    y-axis "Count" 0 --> 18
    bar [1, 1, 3, 17, 2, 1, 2]
```

If your test suite checks only completion, both policies pass. Add a distribution check appropriate to the intended variety. Record the number of generated outputs, their decision signatures and how often repair was invoked. In the small exercise, enumerate the starting IDs rather than treating a small random sample as proof of the expected probabilities.

For a larger generator, retain fixed regressions, sample fresh seeds over each important parameter range and intentionally select rare combinations for human testing. Keep the units separate: candidate checks, completed generated runs and individual playtest participants answer different questions.

See Chapter 12, *Evaluating content generators*, in the authors' [open chapter collection](https://www.pcgbook.com/) for further study on evaluating generator behavior. The exact Field Station numbers come from its original exercise, not the cited research.

## Further reading

- Gillian Smith and Jim Whitehead, *Analyzing the Expressive Range of a Level Generator* (2010), [research group publication record](https://expressiveintelligence.github.io/publications/).

## Separate representative frequency from deliberate failure coverage

Imagine a generator produces three accepted mission families with probabilities of 80%, 15% and 5%. A targeted QA sample deliberately tests twenty missions from each family. Suppose the observed failures are respectively zero, two and six.

| Family | Expected production share | Targeted tests | Observed failures |
|---|---:|---:|---:|
| A | 80% | 20 | 0 |
| B | 15% | 20 | 2 |
| C | 5% | 20 | 6 |

The targeted sample has eight failures across sixty tests, or about 13.3%. That number describes the sample. It is not an estimate of production failure frequency under the stated distribution without accounting for the selection method.

If the within-family tests are representative of their respective production families, an illustrative weighted estimate is 0.80 times 0 plus 0.15 times 0.10 plus 0.05 times 0.30, or 3%. These small samples contain uncertainty; zero observed failures in A does not establish a zero failure probability. If QA deliberately selected exceptional cases within each family, the weighted estimate may also be misleading.

The targeted sample remains valuable because it gives more attention to the rare family C than ordinary random sampling would. For an independently sampled sequence of sixty production missions, the expected number of C missions is three, not twenty.

Record the sampling policy, family definition, within-family selection method and failure severity. Do not treat the estimated rate as permission to ship a known progression failure. Use targeted tests to investigate defects and representative samples to study exposure; human playtesting answers a separate question about the experience. See [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|measurement limits]] and [[Game Design/Procedural Content Design/Meaningful Variation and Repetition|output families]].
