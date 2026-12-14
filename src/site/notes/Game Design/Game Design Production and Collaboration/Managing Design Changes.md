---
{"dg-publish":true,"permalink":"/game-design/game-design-production-and-collaboration/managing-design-changes/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on controlling the impact of changes without preventing experimentation.

We want to make the scanner work through walls. That's a small sentence with a potentially large production footprint.

The change might invalidate level gating, reveal quest secrets early, increase the number of highlighted objects and introduce a new performance problem. It isn't just a change to the scanner.

## Trace the impact

Start with the reason for the request, not the requested implementation. If players can't find nearby scan targets, a stronger directional cue might solve the problem without letting them scan through walls.

For a proposed change, record:

- Current behavior and proposed behavior.
- Player problem, evidence and intended result.
- Affected rules, content, interfaces and saved state.
- Alternatives, including keeping the current behavior.
- Owners who need to assess the impact.
- Decision, acceptance criteria and rollback or recovery plan.

Make this proportional to the change. Moving a decoration may need no formal review. Altering a shared damage formula used by every enemy needs a much broader one.

## Distinguish a defect from a new requirement

If the approved rule says the scanner stops at solid walls but the build reveals things through them, that's a defect against the current rule. If design requests that it should now penetrate walls, that's a change in the rule. Labeling the latter a bug doesn't make it cheaper or give it priority over other work.

A defect can still expose a bad requirement. Change the spec openly if the team agrees the original behavior was wrong.

## Update the whole contract

Once an approved change is ready to enter the build, update the spec and tuning reference. Track content changes, UX cues, test cases and any applicable data migrations. Coordinate timing if the feature isn't safe to change until other work is ready.

Use versioned builds and communicate where the change can be tested. Work with engineering on isolating experiments, feature flags or safe migration if needed. A flag isn't free: it may create multiple configurations that need support.

If the change is rejected, capture why and what evidence might justify reopening it. See [[Game Design/Game Design Production and Collaboration/Development Dependencies and Risk\|dependencies and risk]] and [[Game Design/Game Design Production and Collaboration/Iterative Design in Production\|iterative production]].

For the study path, see [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|Game Design Production and Collaboration]].

The example in [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|3Cs specifications]] illustrates how a change to sprint speed can affect several departments.

A change to shared data may need [[Game Design/Design Tooling and Data-Driven Design/Versioned Data and Import Workflows\|versioned import rules]], [[Game Design/Design Tooling and Data-Driven Design/Data Identity References and Migration\|reference migration]] and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks\|regression checks]].

## Classify a change by what already depends on it

A movement designer proposes increasing maximum jump height from 2 to 2.5 meters. That might be a useful improvement in a test map. In the actual game, a 2.3-meter ledge previously used as a boundary becomes reachable.

| Dependency | What to inspect |
|---|---|
| Level geometry | Previously inaccessible routes |
| Quest gating | Objectives the player may bypass |
| Enemy attacks | Threats designed for the old reach |
| Animation and camera | Readability and transitions |
| Saved content definitions | Older authored values and assumptions |
| Acceptance fixtures | Expected reach and traversal limits |

The change isn't necessarily bad. Its impact is larger than the value being edited. Use a test branch or isolated configuration where appropriate to investigate before disrupting content authoring.

## Make the acceptance decision explicit

Record the previous behavior, proposed behavior and evidence supporting the change. For the jump example, list the approved movement range, levels tested and any content changes needed. If accepting the change requires a new route through a level, assign that work rather than silently assuming the level designer will notice.

A rollback may restore the old parameter, but it doesn't automatically undo all level changes made while testing the new one. Coordinate dependent content and revision boundaries before relying on rollback.

See [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|Movement Metrics and Level Integration]] and [[Game Design/Design Tooling and Data-Driven Design/Versioned Data and Import Workflows\|Versioned Data and Import Workflows]].

## Work through a shared rule change

The relay initially requires uninterrupted input for restoration. After the integrated review, someone proposes that a valid tap should begin the same 1.2-second process. That might reduce physical effort without reducing gameplay commitment, but only if the cancellation and other rules are explicit.

Keep the hold version available for comparison. For the proposed tap version, define a second tap as cancellation before completion, and leaving range as cancellation in both versions. No cost is spent until successful completion. The example assumes one semantic interaction request, not a particular hardware device.

| Partner | What needs review |
|---|---|
| Design | Is the commitment and cancellation behavior still intended? |
| Engineering | How do start, cancel and repeated requests differ? |
| UX and accessibility | Can players use either mode without confusing the prompt? |
| Animation and audio | Do cues distinguish accepted, cancelled and committed? |
| QA | Which cases need revision and regression checks? |
| Production | What work is displaced by adding another mode? |

This is new behavior, not an implementation bug in the original hold version. If the original build incorrectly spends charge when interrupted, fix that as a defect against the existing contract. Don't bundle both outcomes into one untracked rule change.

Review the supported input configurations before approving a production change. Keep the proposed variant separate from the original acceptance matrix until agreement. See [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise#Production variant: take Signal Crossing into a playable build\|the original playable variant]] and [[Game Design/Game Design Production and Collaboration/Feature Ownership and Decision Making#Decide who approves what\|the ownership example]].

## Separate the value of a change from the cost of introducing it now

A designer wants to increase the minimum width of all traversal gaps to improve readability. The rule is reasonable, but several completed levels already depend on the old dimensions. The decision must account for both the intended improvement and the transition.

| Existing content | Count | Illustrative repair effort |
|---|---:|---:|
| Compatible gaps | 18 | No geometry repair |
| Gaps needing local adjustment | 9 | 0.5 hours each |
| Gaps requiring route redesign | 3 | 3 hours each |

The estimated repair effort is 13.5 hours before re-verification. A full audit of all 30 gaps at ten minutes each adds five hours, for 18.5 hours total under these assumptions.

The audit may uncover additional dependencies such as enemy placement, camera transitions or navigation. Do not treat this preliminary estimate as a complete production commitment.

Consider applying the revised rule only to future content, migrating all existing content or retaining a documented exception where the original gap is intentional. Each option needs an explicit consistency policy. A player should not encounter apparently equivalent gaps with different rules unless the game communicates the distinction.

Once the change is approved, update the canonical traversal specification and the relevant validation tools. Record which content has been migrated and what still requires verification.

See [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production|3Cs specifications]] and [[Game Design/Design Tooling and Data-Driven Design/Authoring Defaults and Validation Rules|authoring validation]].

## Define when a compatibility exception can be retired

A shared traversal rule changes after several levels have been built. The team temporarily preserves the original behavior in four existing rooms while those rooms are migrated. Without a retirement plan, a temporary exception can quietly become permanent supported behavior.

Give each exception a stable identity and record the affected content, reason, owner, replacement condition and verification case. Avoid relying on a room's display name as its only identifier.

Suppose two rooms are migrated and verified, one is migrated but untested, and one still uses the original rule. Only two exceptions are ready for retirement. A report that counts three migrated rooms does not establish that three exceptions can be removed.

Define whether the old rule is still needed for previously saved games. Removing the compatibility path from the current content does not automatically establish that older saves are safe.

Review the exception list when making further shared changes. If the exception becomes an intentional feature, document that decision explicitly rather than retaining it as an indefinite workaround.

See [[Game Design/Technical Game Design/Game State Across Saves and Sessions|save migration]] and [[Game Design/Game Design Production and Collaboration/Feature Handoff and Release Readiness|handoff]].
