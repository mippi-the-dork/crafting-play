---
{"dg-publish":true,"permalink":"/game-design/learning-game-design/reading-game-design-research/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Use this page when a framework, study or example informs a design decision.

A source is useful when you know what it can tell you. A paper about player motivation can help you ask why someone plays. It can't tell you that a particular reward will make your game fun.

## Know what kind of evidence you have

- **Published research:** Read the question, method, participants and result. Check what the authors measured and where they say the findings may not apply.
- **Design framework:** Use its terms to organize a question. A framework may be a proposed way to analyze games rather than an experimentally tested prediction.
- **Developer account:** A talk, postmortem or interview explains an approach in a particular production context. It may not establish how well that approach works in other games.
- **Official documentation:** A manual or guideline describes a rule, feature or recommended practice. Check the game version or platform when the details matter.
- **Crafting Play example:** The fictional games, worksheets, payoff tables and interactive models on this site are teaching tools. Their values are design assumptions unless the text identifies actual data.

These sources answer different questions. A book on usability helps you design a readable interface. A recording of somebody using your interface helps you decide whether they understood it. Neither replaces the other.

## Separate the source from the design proposal

The [original MDA paper](https://aaai.org/papers/ws04-04-001-mda-a-formal-approach-to-game-design-and-game-research/) introduces Mechanics, Dynamics and Aesthetics as a way to examine games. [[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|The handbook's MDA guide]] applies those terms to design reviews and fictional examples. Those exercises are ours, not experiments reported in the paper.

The [2006 study by Ryan, Rigby and Przybylski](https://link.springer.com/article/10.1007/s11031-006-9051-8) investigated motivation and psychological need satisfaction in games. The [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS guide]] uses that research to raise questions about player experience. An informal checklist is not the same as a validated questionnaire, and a change in retention does not establish why people played again.

[[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK]] is an original Crafting Play model. [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] adapts ideas from the [Clarity Design System](https://clarity.design/documentation/) to games. The [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|Player Fantasy Motivation Framework]], [[Game Design/Genre Dissection/The Hybridization Collision Matrix\|Collision Matrix]], [[Game Design/Genre Dissection/The Convention Subversion Framework\|Convention Subversion Framework]] and [[Game Design/Genre Dissection/The Genre Execution and Scoping Blueprint\|Scoping Blueprint]] are Crafting Play tools. Research can inform these models without validating their ratings or worksheets.

## Follow a useful reference

When a chapter names a source, start with the original publication or official documentation. Some links lead to the publisher's abstract or catalog entry rather than the complete work. If the full text requires access, don't assume the abstract establishes every detail.

Try these starting points:

- [Games User Research](https://academic.oup.com/book/26677), edited by Anders Drachen, Pejman Mirza-Babaei and Lennart E. Nacke. Start with the chapter that matches your research method.
- [What Do Prototypes Prototype?](https://doi.org/10.1016/B978-044481862-1/50082-0), Stephanie Houde and Charles Hill. Choose what the prototype must answer.
- [Xbox Accessibility Guidelines](https://learn.microsoft.com/en-us/gaming/accessibility/guidelines), Microsoft. Look up the specific barrier you are addressing.
- [Game Mechanics: Advanced Game Design](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780132946698), Ernest Adams and Joris Dormans. Examine the rules that connect system behavior.

You don't need to follow every reference before trying an exercise. Pick a source because it helps you resolve a question.

### Choose a reference that the reader can actually use

A good citation identifies the original work. A good link also takes the reader somewhere legitimate and useful. These aren't always the same thing.

| Source | What to provide |
|---|---|
| Open research paper | The publisher, conference proceedings or authorized institutional repository, plus the relevant section, figure or table. |
| Paywalled paper | The complete citation. Link to the official public record only if it identifies the work reliably, and clarify that the full text requires access. |
| Book | Author, title, edition and relevant chapter or page when known. A publisher, library catalog or verified bookseller can help someone find or purchase it. |
| Studio talk or documentation | The original studio, conference or official documentation, with the relevant topic or section. |
| Private notes or unavailable work | A bibliographic citation if it can be verified. Don't publish a private link or an unofficial upload. |

Check that a link opens without special account privileges, belongs to a reliable source and identifies the work you meant to cite. A freely downloadable file isn't necessarily an authorized copy. If its provenance or availability is uncertain, omit the link instead of asking your reader to take that risk.

An official product page isn't the same as access to the full book. If you're citing a particular claim from a book, give enough information to locate the passage in a legitimate copy. Don't imply that a store description verifies the substance of a chapter.

> [!tip] Cite the claim, not just the topic
> A source about player motivation doesn't necessarily support every statement about rewards. Identify which claim the author actually makes, then distinguish your own design recommendation from that claim.

## Turn a source into a design test

Imagine players leave a puzzle after a failed attempt. A motivation study might suggest examining whether they feel capable of making progress. A usability guide might suggest examining whether the failure is explained. Neither establishes the cause in this game.

Write down the following before changing it:

- Source and the specific idea you want to apply.
- What that source studied or described.
- What differs in your game.
- Your prediction about what a player will do.
- The observation that would make you change your mind.

Show the same puzzle to players with and without a clearer failure cue. Watch whether they understand why the attempt failed and what they try next. Follow [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses\|Research Questions and Design Hypotheses]] to turn that prediction into a test, or use the [[Game Design/Playtesting Iteration and Evidence/Playtesting Practice Exercise\|Playtesting Practice Exercise]] to try the process with an existing example. Use [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|Measurement Limits]] when deciding how far to generalize what you observed.

The goal is not to prove that a framework is right. It's to make a better decision about the game you're building.

## Read the method before using a finding

Three publications can use the word challenge while providing different kinds of evidence. The GameFlow comparison is an expert evaluation, not a controlled player study; the workshop publication proposes discussion rather than reporting a comparative intervention.

| Paper | What the researchers did | What you can take into a review |
| --- | --- | --- |
| Sweetser and Wyeth, [*GameFlow*](https://doi.org/10.1145/1077246.1077253) (2005; publisher access not confirmed) | Proposed criteria and compared two strategy games through expert review. | Identify areas to examine in a playable build. |
| Cole, Cairns and Gillies, [*Emotional and Functional Challenge in Core and Avant-garde Games*](https://gala.gre.ac.uk/id/eprint/36658/) (2015) | Examined the language of critics' reviews. | Separate kinds of challenge in an encounter hypothesis. |
| Mekler and colleagues, [*Designing for Emotional Complexity in Games*](https://eprints.whiterose.ac.uk/id/eprint/130555/) (2016) | Proposed a workshop on mixed emotional experiences. | Ask about competing and simultaneous reactions. |

None of these methods measures how a change to your own prototype affects your players. Follow the [[Game Design/Frameworks & Models/GameFlow Model/GameFlow Model\|GameFlow review]] or [[Game Design/Core Mechanics and Systems Design/Emotional and Functional Challenge\|Last Ferry exercise]] to see how the ideas become original Crafting Play tests rather than claims that a study proved the example.

## Check which kind of learning a study assessed

A theoretical framework can help us identify an expectation. A study comparing two designed activities can help us investigate how particular design changes affect observed learning-related behavior. Neither guarantees that a player learned the rule in your game.

Howell, Stevens and Eyles ([2014](https://dl.digra.org/index.php/dl/article/view/636)) propose a model of disruption and knowledge construction. Gauthier and Jenkinson ([2018](https://discovery.ucl.ac.uk/id/eprint/10076986/)) analyze recordings from a randomized comparison of a serious game and simulation. Khaled ([2018](https://link.springer.com/chapter/10.1007/978-981-10-1891-6_1); publisher abstract, full chapter requires access) proposes a design approach for reflective experiences. These are three different kinds of research contributions. For examples of using them in design practice, see [[Game Design/Core Mechanics and Systems Design/Player Learning and Mental Models\|Player Learning and Mental Models]] and [[Game Design/Core Mechanics and Systems Design/Productive Failure and Experimentation\|Productive Failure and Experimentation]].

## Distinguish a design proposal from evidence of player agency

Jerrett, Howell and Dansey ([2020](https://dl.digra.org/index.php/dl/article/view/1158)) consolidate design principles for values-driven games. Frome ([2007](https://dl.digra.org/index.php/dl/article/view/325)) proposes a descriptive model of emotional responses. These are useful ways to frame questions about what a choice expresses and how players interpret its result. Neither establishes that your own alternative produces a particular value judgment. See [[Game Design/Core Mechanics and Systems Design/Player Expression and Constraints\|Player Expression and Constraints]] and [[Game Design/Playtesting Iteration and Evidence/Testing Player Agency\|Testing Player Agency]] for original exercises that turn those questions into tests.

## Keep a trace from the source to the proposed feature

When you read a framework or paper, write down the original claim, the conditions under which it was made, your interpretation and the proposed design change. These are four different things.

For example, a conceptual model may suggest separating input, rules and experience. That can motivate a test of input feedback in your prototype; it does not establish that a specific feedback delay will improve your game.

Record a source locator such as a section, figure or chapter, and distinguish a primary source from a later interpretation. If you cannot inspect the original claim, mark the limitation rather than presenting a secondhand account as verified.

See [[Game Design/Frameworks & Models/Frameworks and Models|frameworks and models]] and [[Game Design/Playtesting Iteration and Evidence/Research Questions and Design Hypotheses|research questions]].

## Check whether the evidence supports the decision you are about to make

A designer finds a hypothetical study comparing two tutorial presentations. One group completes an immediate rule-recognition test more often than the other. The designer wants to conclude that the presentation improves long-term mastery in a different genre.

Before using the finding, separate the observed result from the proposed generalization.

| Question | What to inspect |
|---|---|
| What was compared? | Exact tutorial conditions and other differences |
| What was measured? | Immediate recognition, later recall, transfer or actual gameplay |
| Who participated? | Relevant experience and recruitment conditions |
| How large was the difference? | Reported outcome and uncertainty, not just the favored condition |
| What changes in your game? | Genre, task, audience, feedback and implementation |

A recognition result can motivate a test of tutorial comprehension. It does not by itself establish long-term mastery, transfer to a different task or improved enjoyment. Those require appropriate evidence.

Write a short evidence record before proposing a feature: source and locator; reported result; important limitations; proposed design implication; and a test that could contradict that implication. If the source does not report a measure you need, mark it as unmeasured instead of assuming a favorable outcome.

The same process applies to a framework or a developer talk, but the evidence record should identify the source type. A useful production account may suggest an approach without providing a controlled comparison.

See [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits|measurement limits]] and [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration|controlled iteration]] for ways to establish evidence that is specific to your own design.

## Copy-ready evidence record

```
Source and exact locator:
Source type and method:
Reported result:
What was measured:
Relevant population, conditions and limitations:
My interpretation:
Proposed design change:
A test that could contradict my interpretation:
Unmeasured outcomes:
```

Use a real publication when practicing source inspection. If you cannot inspect its method, identify the information you lack rather than filling it in from a secondary summary. Keep hypothetical examples labeled as such. Use [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration|controlled iteration]] when constructing the follow-up test.
