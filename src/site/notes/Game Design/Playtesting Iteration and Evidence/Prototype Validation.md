---
{"dg-publish":true,"permalink":"/game-design/playtesting-iteration-and-evidence/prototype-validation/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on matching prototypes to the evidence a design decision requires.

A prototype is a way to answer a question. If you're testing whether a resource system creates interesting choices, a paper game might be enough. If you want to know whether aiming a weapon feels responsive, you need a playable implementation of the input, camera and motion. A beautiful mockup of the weapon won't answer that.

Stephanie Houde and Charles Hill distinguish questions about a product's purpose, appearance and interaction, and implementation in [*What Do Prototypes Prototype?*](https://doi.org/10.1016/B978-044481862-1/50082-0) (1997). That distinction is useful because prototypes don't all need the same qualities.

## Match the prototype to the risk

| Risk | Prototype | What remains unknown |
|---|---|---|
| The rules don't produce a meaningful decision | Paper game or spreadsheet | Timing, controls, presentation |
| A movement mechanic isn't enjoyable | Small playable controller gym | Level pacing and progression |
| A level's routes aren't readable | Representative blockout | Final art, lighting and detailed sound |
| Enemy behavior can't support the encounter | Small representative AI test | Large-scale performance and other contexts |
| The story goal isn't understood | Dialogue and objective mockup | Full performance, pacing and final visuals |

You can combine prototypes once their relationships matter. The [[Game Design/Core Mechanics and Systems Design/Systems Design Practice Exercise\|Signal Station]] paper exercise isolates resource rules, while [[Game Design/Level and Encounter Design/Level Design Practice Exercise\|Relay Annex]] adds location and route decisions. Neither proves the feel of a real-time controller.

## Give the test enough fidelity

Fidelity means how closely a prototype represents a relevant part of the intended game. A rough model can be high fidelity in movement rules and low fidelity in appearance. If a scanner's warning is central to the question, give it clear, representative timing and visual or audio feedback even in an unfinished room.

Don't let a missing feature accidentally dominate the test. If the prototype can't save progress, avoid drawing conclusions about long-session retention from it. Document limitations before showing it to people.

## Acceptance before experience

Verify the prototype behaves as specified. A route that charges twice on entry changes the experiment because the player isn't experiencing the intended cost. Functional verification should catch that before testing a resource choice. See [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation\|mechanic validation]].

Then test the intended experience. Does the player know why they have to spend energy? Are there meaningful alternatives? Do they reconsider when their reserves fall? Those are design questions, not assertions a unit test can resolve.

### Check whether the fixture still answers the question

Two builds use the same scanner rule, but one plays a warning sound that is missing in the other. If your question is whether players can time a crossing from the warning, that difference is part of the test. If your question is whether the energy penalty produces a meaningful trade-off, the missing sound may interfere with the comparison.

Before collecting player observations, run the same known input and state sequence in both builds. Verify the scanner activates, announces its state, detects a player only under the declared conditions and applies the penalty once. Use the [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation#Copy-ready mechanic contract|mechanic contract]] for the expected behavior. If the fixture fails, record the defect and repair it before drawing conclusions about the intended trade-off.

## Decide what to keep

A prototype can support a concept while revealing that the current implementation is wrong. It can show that a particular approach has a high cost and uncertain value without proving the entire concept is bad.

Record which assumption the test supported, contradicted or left unresolved. The [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook\|Concept Stress-Test]] offers a place to track those assumptions and dependencies. If new questions arise, select the next test rather than expanding the prototype until it becomes a production feature by accident.

## Exercise: build the smallest test

Choose one idea from a design brief. List its highest-risk assumptions. Pick the one that would change your decision to build the feature. Sketch two prototypes that could address it, then choose the cheaper one that preserves the relevant behavior. State what you cannot learn from that version before testing it.

## Validate the feel problem separately from the mechanic

If a prototype tests whether an action is useful, keep the controls and feedback readable enough that failure can be attributed to the design question. If the prototype tests responsiveness, freeze the surrounding rules and vary one response stage at a time. A robust mechanic with temporary presentation may still need targeted feel experiments.

[[Game Design/Core Mechanics and Systems Design/Game Feel Practice Exercise\|Signal Bench]] shows how to separate action eligibility and confirmation delay. Record actual events before asking participants about preference. Do not infer that a timing change caused a subjective rating difference when variants also changed geometry, sound or input mapping.

## Decide what a prototype is allowed to prove

A one-room stealth prototype may test whether moving between cover creates an interesting decision. It doesn't prove the campaign can support that activity for ten hours. A polished camera demo may prove a transition is feasible without proving players enjoy the encounter that contains it.

Write one question, an observable success condition, a representative fixture and a failure that would change the design. Save the prototype version and the evidence. If the result contradicts the idea, decide whether the rule is weak or the test was missing a required condition. Do not promote a temporary shortcut into a permanent production contract without review. See [[Game Design/Game Design Production and Collaboration/Acceptance Criteria and Working with QA\|Acceptance Criteria and Working with QA]] and [[Game Design/Core Mechanics and Systems Design/Game Feel Practice Exercise\|Game Feel Practice Exercise]].

## Copy-ready prototype test card

Use a card per decision, even if several cards share the same test map. A prototype can pass its functional checks and still leave the design question unanswered.

```markdown
### Prototype test
- Decision this test informs:
- Prototype version and fixture:
- Intended player experience:
- Rules that must work before testing:
- Variables held constant:
- Variable or situation under test:
- Task and instructions:
- Evidence and decision criteria:
- Limits:
- Result: Supported / Challenged / Unresolved
- Next action:
```

| Example | What to verify |
|---|---|
| Paper resource choices | Costs and rewards match the specified rules |
| Movement gym | Input, camera and collision represent the intended action |
| Creature crossing | Same movement and lure rules across variants |
| Quest mockup | Players receive the information needed to make the choice |

If the test breaks because the prototype's rules are wrong, repair the fixture and rerun rather than scoring that session as a failed concept. Record discarded sessions and why. For a full concept decision, use [[Game Design/Workbooks & Tools/Pre-Production/Concept Stress-Test Workbook#Quick worksheet: make a concept testable\|the concept worksheet]]. For a working example of collecting evidence, see [[Game Design/Playtesting Iteration and Evidence/Playtesting Practice Exercise#Define the record\|the playtesting exercise record]].


## Identify the part of the experience the prototype substitutes

A paper prototype of a stealth encounter represents guards as tokens and movement as discrete turns. It can help a designer examine route choices and the consequences of spending limited resources. It does not reproduce real-time attention, camera control or the feel of avoiding a moving guard.

Write down which behaviors the prototype represents directly and which are substituted.

| Experience element | Paper representation | Remaining question |
|---|---|---|
| Route availability | Connected locations | Can players discover those routes in a 3D space? |
| Threat timing | Guard advances each turn | Can players read and react to continuous motion? |
| Resource cost | Integer tokens | Is the cost communicated during real-time play? |
| Concealment | Authored safe locations | Do actual visibility and collision support the intended behavior? |

A player choosing a risky route in the paper model demonstrates something about that model. It does not automatically demonstrate that the same choice will be appealing in a playable level.

Preserve the useful findings when increasing fidelity. If the real-time prototype changes the route geometry and the resource rules at the same time, it becomes harder to know why the decision changed.

Choose the next prototype based on the most important unresolved relationship. If route decisions are promising but visibility is uncertain, a simple greybox with representative camera and guard behavior may be more useful than adding final art.

See [[Game Design/Game Design Production and Collaboration/Prototypes and Vertical Slices|prototypes and vertical slices]] and [[Game Design/Playtesting Iteration and Evidence/Playtesting Practice Exercise|the paper study]].

## Further reading

- Stephanie Houde and Charles Hill, [*What Do Prototypes Prototype?*](https://doi.org/10.1016/B978-044481862-1/50082-0) (1997).
- Steve Bromley, [*How To Be A Games User Researcher*](https://www.stevebromley.com/blog/2021/02/09/how-to-be-a-games-user-researcher-book-out-now/) (2021).

Match the prototype to the decision being made. [[Game Design/Game Design Production and Collaboration/Prototypes and Vertical Slices\|Prototypes and vertical slices]] distinguishes experience questions from production readiness questions.

The [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Practice Exercise\|Switchback Yard exercise]] illustrates separating known mathematical motion from what a player can actually see and do.

## Compare a prototype result against its supported conditions

A paper combat prototype tests whether a player prefers spending a limited charge on offense or defense. The paper version allows unlimited thinking time between actions. A later real-time prototype preserves the same costs and outcomes but requires decisions under pressure.

The paper result can support a claim about the trade-off under deliberate decision conditions. It cannot establish that players can recognize and execute the same alternatives during combat.

Create a small fidelity record before carrying evidence forward.

| Relationship | Paper fixture | Real-time question |
|---|---|---|
| Resource cost | Exact and visible | Is the cost readable at the decision moment? |
| Threat information | Presented before choice | Can the player recognize it in time? |
| Execution | Declared action | Can the player perform the intended response? |
| Outcome | Deterministic resolution | Does integration preserve the same rule? |

If the real-time version also changes charge regeneration, the comparison no longer isolates timing pressure. Preserve a baseline with the original economy where possible.

A failed transfer does not necessarily invalidate the paper prototype. It may expose a new risk introduced by the next fidelity level. Record which earlier claims remain supported and which need new evidence.

See [[Game Design/Playtesting Iteration and Evidence/Testing Player Agency|available decisions]] and [[Game Design/Game Design Production and Collaboration/Prototypes and Vertical Slices|prototype scope]].
