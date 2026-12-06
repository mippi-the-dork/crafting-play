---
{"dg-publish":true,"permalink":"/game-design/playtesting-iteration-and-evidence/prototype-validation/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on matching prototypes to the evidence a design decision requires.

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

## Further reading

- Stephanie Houde and Charles Hill, [*What Do Prototypes Prototype?*](https://doi.org/10.1016/B978-044481862-1/50082-0) (1997).
- Steve Bromley, [*How To Be A Games User Researcher*](https://www.stevebromley.com/blog/2021/02/09/how-to-be-a-games-user-researcher-book-out-now/) (2021).

Match the prototype to the decision being made. [[Game Design/Game Design Production and Collaboration/Prototypes and Vertical Slices\|Prototypes and vertical slices]] distinguishes experience questions from production readiness questions.

The [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Practice Exercise\|Switchback Yard exercise]] illustrates separating known mathematical motion from what a player can actually see and do.
