---
{"dg-publish":true,"permalink":"/game-design/core-mechanics-and-systems-design/game-feel-practice-exercise/","dg-note-properties":{},"title":"Game Feel Practice Exercise"}
---

> **Status: Polished.** Chapter with practical examples and test cases.

## Signal Bench

This exercise separates action eligibility from response timing and presentation. Imagine a repair tool with a moving indicator and one activation button. The tool only accepts an activation during a short window. You can run the experiment on paper first, then build a prototype with temporary shapes.

## 1. Establish the rules

Time is measured in fixed 20 ms simulation ticks. Tick 0 is the beginning of one trial. One press can be made at any integer tick from 0 through 8. The action is legal on ticks 4, 5 and 6 inclusive. Starting a new trial resets everything. A valid activation resolves once, consumes the request and marks the trial successful. There is no other way to succeed.

The press is processed at its named tick, before the eligibility check. A buffered request is valid through the inclusive expiry tick. At each tick, discard the request if the current tick exceeds expiry, then consume it if eligible. A request that expires or cannot reach a legal tick never resolves. There is no automatic repeat.

Compare four variants.

| Variant | Buffer lifetime | Presentation delay after acceptance |
|---|---:|---:|
| A | 0 ticks | 0 ticks |
| B | 3 ticks | 0 ticks |
| C | 0 ticks | 2 ticks |
| D | 3 ticks | 2 ticks |

A buffer lifetime of zero means the request is only valid on its press tick. A lifetime of three means it is valid on press tick through press tick + 3, inclusive. The presentation delay affects the visible confirmation only. It does not change eligibility or actual success. The simulation can continue beyond the legal window to display a confirmation.

```mermaid
%%{init: {"flowchart":{"nodeSpacing":12,"rankSpacing":24,"padding":7}}}%%
flowchart TD
    P["Press"] --> E{"Request<br/>still valid?"}
    E -->|No| X["Discard"]
    E -->|Yes| L{"Action<br/>legal now?"}
    L -->|No| W["Wait one tick"]
    W --> E
    L -->|Yes| A["Resolve once<br/>and consume"]
    A --> F["Confirm<br/>after delay"]
```

## 2. Compare the accepted presses

| Press tick | A or C accepted tick | B or D accepted tick |
|---:|---:|---:|
| 0 | None | None |
| 1 | None | 4 |
| 2 | None | 4 |
| 3 | None | 4 |
| 4 | 4 | 4 |
| 5 | 5 | 5 |
| 6 | 6 | 6 |
| 7 | None | None |
| 8 | None | None |

A and C accept three of the nine distinct press times. B and D accept six. That's the number of eligible press times, not a prediction of player success rates. No probability distribution over inputs was specified.

```mermaid
xychart-beta
    title "Accepted press times"
    x-axis ["A", "B", "C", "D"]
    y-axis "Count out of 9" 0 --> 9
    bar [3, 6, 3, 6]
```

For D, pressing at tick 2 gives an accepted activation at tick 4 and confirmation at tick 6. In the simulated clock, that's 40 ms until the state changes and 80 ms until confirmation from the press. Hardware and display latency aren't represented here. For B, the same request changes state at tick 4 and confirms at tick 4.

## 3. Make it playable

Create a simple moving indicator that shows when the action is legal, a button and one success indicator. Add an immediate neutral cue when the request is received, if you want to study acknowledgment separately. That cue must not claim the repair succeeded. Record it as a separate timestamp.

Keep geometry, window width, input mapping, frame rate conditions and cue content the same across variants. Give the player practice and vary the order of variants to reduce learning and order effects. Ask what they were trying to do before asking which version they prefer.

| Observation | Possible interpretation |
|---|---|
| More early presses work in B and D | Buffer admits the early requests |
| C seems delayed despite identical eligibility to A | Confirmation timing may affect perceived response |
| D seems less trustworthy than B | The state change and cue may feel disconnected |
| Player cannot tell when a request expires | A missing pending or rejected cue may be responsible |

Those are hypotheses, not results. Record actual accepted press times, missed attempts, repeated attempts, response ratings and comments. A player's preference may differ by intended challenge.

## 4. Test the boundaries

| Case | Expected |
|---|---|
| B press at 1 | Accepted at 4, exact expiry boundary |
| B press at 0 | Expires before 4 |
| A press at 3 | No acceptance |
| A press at 6 | Accepted on final legal tick |
| B press at 7 | No future legal tick |
| C press at 6 | Accepted at 6, confirmation at 8 |
| D press at 2 | Accepted at 4, confirmation at 6, no repeat |

Extend the exercise by specifying a cancellation rule, an input device change or a second competing action. Define the rule before adding tests. This base model doesn't describe continuous input, multiple simultaneous presses, animation canceling or concurrency.

Use [[Game Design/Core Mechanics and Systems Design/Game Feel and Responsiveness\|Game Feel and Responsiveness]], [[Game Design/Camera Movement and Traversal Design/Input Buffering and Forgiving Mechanics\|Input Buffering and Forgiving Mechanics]], [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|Feedback and State Communication]] and [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration\|Experimental Design and Controlled Iteration]] to move from this toy model into a real prototype. For longer movement and combat exercises, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Practice Exercise\|Switchback Yard]] and [[Game Design/Combat Design/Combat Design Practice Exercise\|Clearance Drill]].

## 5. Extend the fixture with cancellation

Keep variant D, including its 3-tick buffer and 2-tick confirmation delay. Now allow a cancellation event to clear an unaccepted request. Cancellation is processed before the eligibility check on its tick. It doesn't undo an activation that already succeeded. Use one press per trial as before.

| Press | Cancel | Expected result |
|---:|---:|---|
| 2 | 3 | No activation |
| 2 | 4 | No activation |
| 2 | 5 | Accepted 4, confirmed 6 |
| 1 | None | Accepted 4, confirmed 6 |

The second case matters because cancellation and eligibility occur on the same tick. If you reverse their ordering, that case changes. The third case prevents an after-the-fact cancellation from reporting a failed activation when the gameplay has already committed.

This extension is for the paper rules and a separate prototype. Neither the interactive fixture below nor the described spreadsheet inputs model cancellation.


## Variant: change the legal window without changing the buffer

Return to the original Signal Bench rules, without the cancellation extension. Keep the 20 ms tick, the nine possible press ticks from zero through eight and all four original variants. Move the legal window from ticks 4 through 6 to ticks 5 through 6 inclusive.

The action now has two legal press ticks rather than three. A buffered early request can still reach the new opening boundary if its expiry is at least tick 5.

> [!EXAMPLE]- Reveal the accepted press times
>
> | Variant | Accepted press ticks | Count |
> |---|---|---:|
> | A | 5, 6 | 2 |
> | B | 2, 3, 4, 5, 6 | 5 |
> | C | 5, 6 | 2 |
> | D | 2, 3, 4, 5, 6 | 5 |
>
> In D, a press on tick 2 accepts on tick 5 and confirms on tick 7. The elapsed simulation times from the press are 60 ms and 100 ms respectively.

Compare this with the original window. Buffering still extends eligibility three ticks earlier than the opening, while presentation delay leaves the accepted set unchanged.

### Verify the model

- [ ] Enumerate all nine press ticks for each variant.
- [ ] Verify that a press on tick 1 expires before the new opening.
- [ ] Verify that a press on tick 2 is accepted on its expiry boundary in B and D.
- [ ] Verify that a press on tick 6 is accepted in every variant.
- [ ] Verify that a press on tick 7 never succeeds.

The existing spreadsheet can model the changed window by adjusting its input parameters. The count of accepted press times is not an observed success probability. Actual players may distribute their presses differently when the cue timing changes. Test that behavior in the playable version.

```play-lab
signal-bench
```

## Premade spreadsheet

[Create your own copy of the Signal Bench spreadsheet](https://docs.google.com/spreadsheets/d/1USTdfPid9qjbhpSXHH-5lp5UG1W_IG7wAb-8aFT5hts/copy).

The sheet uses the four original variants, a 20 ms tick, the legal window from tick 4 through tick 6 and an example press on tick 2. Green input cells let you change the timing parameters. The result table shows eligibility, acceptance and confirmation timing separately, and the second table enumerates all nine press times under each variant.

This is a deterministic rule model, not a measurement of actual device or display latency. Use the paper exercise and the prototype instructions above to understand the assumptions and test the experience in play.

## Compare response confirmation with input acceptance

In the interactive Signal Bench below the window-variant discussion, select press tick 2, buffer lifetime 3 and opening tick 5 (the interactive default opening differs from the original paper exercise). The request is accepted on tick 5. With confirmation delay 2, feedback arrives on tick 7, or 100 ms after the press. With zero confirmation delay, feedback arrives on tick 5, or 60 ms after the press.

| Confirmation delay | Accepted tick | Confirmed tick | Total press-to-confirmation |
|---:|---:|---:|---:|
| 0 ticks | 5 | 5 | 60 ms |
| 1 tick | 5 | 6 | 80 ms |
| 2 ticks | 5 | 7 | 100 ms |

Changing confirmation does not change eligibility in this model. Now reduce buffer lifetime to two ticks: the request expires before the legal window. Feedback timing cannot rescue an expired request.

When reviewing a prototype, record the input, acceptance and first perceptible confirmation separately. The paper model cannot establish real device latency or the perceptual quality of feedback.
