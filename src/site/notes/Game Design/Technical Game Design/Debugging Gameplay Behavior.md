---
{"dg-publish":true,"permalink":"/game-design/technical-game-design/debugging-gameplay-behavior/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Trace the first divergence instead of patching the symptom.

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


## Read a trace in the order the game processed it

A powered gate appears to open but the player can't walk through it. Capture the interaction request and the results from the systems involved.

| Step | Expected | Observed |
|---|---|---|
| Request | Gate eligible | Gate eligible |
| Start | Opening state | Opening state |
| Resolution | Passage clear | Passage blocked |
| Feedback | Open cue after clearance | Open cue despite blockage |

The first mismatch is the passage clearance check. The presentation also announced the wrong result. Both matter, but they are different defects.

Reproduce the case with an unobstructed gate first, then place an obstacle at the threshold. Record the gate state, collision shape and time of the actual query. If animation plays before resolution, establish whether that's intended anticipation or an incorrect success signal.

Don't change collision settings across the entire game to fix one door. Identify which component owns the passage rule and report the smallest reproducible case to the appropriate developer.

See [[Game Design/Design Tooling and Data-Driven Design/Gameplay Debug Visualization\|Gameplay Debug Visualization]] and [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|Feature Contracts and Gameplay Interfaces]].

## Compare a successful trace against a failing one

A grapple sometimes detaches immediately after starting. The successful and failing cases use the same input, target type and tuning. Give each grapple attempt its own operation ID so events from previous attempts don't get mixed into the trace.

| Event | Working attempt | Failing attempt |
|---|---|---|
| Start request | Accepted, ID 41 | Accepted, ID 42 |
| Target validated | Valid | Valid |
| Movement begins | ID 41 | ID 42 |
| Target lost callback | None | ID 40 |
| Movement ends | Target reached | Unexpected cancel |

The callback for ID 40 is from an earlier operation. The current action should ignore it if the contract says a callback can only change its own operation. The issue isn't grapple distance or target selection.

Try producing the same case on demand by cancelling and immediately restarting a grapple while an old result is pending. Test the fix with both a genuinely lost current target and a delayed old result.

> [!TIP] Keep the original failure
> Once a bug is understood, turn the shortest reproducible sequence into a fixture. A future change may reintroduce it.

See [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|operation identity]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|regression coverage]].

For the study path, see [[Game Design/Technical Game Design/Technical Game Design\|Technical Game Design]].

## Use a controlled substitution to isolate a dependency

An enemy appears to ignore a stun. The stun icon appears, but the enemy continues attacking. Several systems could be involved: hit resolution, status effects, action cancellation, AI decisions and animation.

Start by establishing the intended rule. For this example, stun cancels the active attack and prevents a new attack until expiry. Record the confirmed status result and attack state before deciding where to investigate.

| Observation | Next investigation |
|---|---|
| Stun was rejected | Eligibility and immunity |
| Stun committed; attack remains active | Cancellation contract |
| Attack cancelled; new attack starts immediately | Action eligibility |
| No active attack; animation keeps playing | Presentation and animation transition |

Use a controlled test that applies a known valid stun directly through the supported gameplay interface, without needing the original projectile. If the problem persists, the projectile may not be necessary to reproduce it. If it disappears, compare the original request and the substituted request, including timing and target identity.

A successful substitution narrows the investigation; it doesn't prove that an entire subsystem is correct. The direct request might bypass a meaningful interaction or use different timing. Keep the original encounter as a regression case.

Record the first incorrect gameplay fact and the conditions that produce it. Avoid adding a second cancellation rule in the animation graph simply because that is where the symptom is visible.

See [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles|state ownership]] and [[Game Design/Design Tooling and Data-Driven Design/Gameplay Debug Visualization|debug visualization]].

## Preserve the conditions that make a defect reproducible

A moving hazard occasionally damages a player twice. Repeatedly starting the level from scratch may hide the fact that it occurs only when the hazard is reactivated during its previous damage window.

Record the smallest sequence that produces the fault, including the starting state, action order, relevant configuration and observed result. For a fictional one-hit-per-activation rule, a useful trace is:

| Step | Expected cumulative hits |
|---|---:|
| Activate hazard A | 0 |
| Overlap player | 1 |
| Repeated overlap during A | 1 |
| End A; activate B | 1 |
| Overlap during B | 2 |

The final total alone is insufficient: two hits during A and none during B could produce the same number. Capture the activation identity with each hit.

Keep the original level reproduction and a reduced fixture. The reduced fixture makes the rule easier to inspect; the original guards against losing a necessary interaction during simplification. See [[Game Design/Technical Game Design/Events Messages and Gameplay Ordering|event ordering]].

Epic's [Blueprint Debugging Example](https://dev.epicgames.com/documentation/unreal-engine/blueprint-debugging-example-in-unreal-engine) demonstrates inspecting execution during editor play sessions. This is an engine-specific tool example; a breakpoint alone does not establish the first incorrect gameplay fact or reproduce a timing-sensitive fault.
