---
{"dg-publish":true,"permalink":"/game-design/procedural-content-design/playtesting-procedural-experiences/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on testing generated outputs, distributions and player experiences.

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

## Further reading

- Gillian Smith and Jim Whitehead, *Analyzing the Expressive Range of a Level Generator* (2010).
