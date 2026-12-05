---
{"dg-publish":true,"permalink":"/game-design/technical-game-design/debugging-gameplay-behavior/","dg-note-properties":{}}
---

> **Status: Under Review.** Trace the first divergence instead of patching the symptom.

A player presses dodge but the character doesn't move. The problem might be input, a blocked request, stamina, locomotion state, collision or animation. Changing the dodge distance won't fix a request that never reached the movement system.

## Follow the request

| Stage | Evidence to capture |
|---|---|
| Input | Action, device, timestamp and relevant input mode. |
| Eligibility | Current state, resources and rejected conditions. |
| Execution | Requested movement and active action ID. |
| Resolution | Actual movement, collision result and interruption. |
| Feedback | Animation, cue and any displayed failure reason. |

Reduce the case until you can reproduce it reliably. Record the build and data version. If randomness is involved, record the seed and the relevant sequence of calls if available. Capture the expected result before changing anything.

A debugger lets you inspect live state and step through code or scripts. A log records events over time. A visual overlay might show collision shapes, steering directions or target candidates. They answer different questions. For intermittent problems, a short history can be more useful than the state after everything has recovered.

If the fault lies in another discipline's implementation, supply a reproducible case and evidence instead of making a workaround in your own system. Avoid logging private player data unnecessarily and avoid heavy diagnostics in normal gameplay. See [[Game Design/AI and NPC Behavior Design/AI Authoring and Debugging\|AI debugging]], [[Game Design/Design Tooling and Data-Driven Design/Gameplay Debug Visualization\|debug visualization]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|regression checks]].

## Capture the first difference

The expected sequence is input accepted, stamina spent, dodge started, motion resolved. A failing trace shows input accepted, stamina rejected, action never started. At this point there's no value in changing the animation or distance.

```mermaid
flowchart TD
    A["Reproduce with known setup"] --> B["Trace request and state"]
    B --> C["Find first unexpected result"]
    C --> D["Isolate the responsible rule"]
    D --> E["Change or report the issue"]
    E --> F["Rerun original and boundary cases"]
```

If the stamina value is wrong, trace its owner and the transaction that changed it. Don't bypass the eligibility test just to make dodge work. That could create unlimited dodges or allow motion during another action.

Document the exact input sequence, build, starting state and expected result. Include the relevant trace, not hours of unrelated logs. Use [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|test fixtures]] to retain a small version of the failing case after the fix.


For the study path, see [[Game Design/Technical Game Design/Technical Game Design\|Technical Game Design]].
