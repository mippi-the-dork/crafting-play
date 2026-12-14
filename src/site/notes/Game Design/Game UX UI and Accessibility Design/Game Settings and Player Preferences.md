---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/game-settings-and-player-preferences/","dg-note-properties":{}}
---

> **Status: In Progress.** Original working chapter with practical examples; further review and presentation verification pending.

A settings menu is a collection of promises about how the game will behave. A toggle that looks correct but stops working after a respawn is not a finished setting. The player needs to understand what can change, when it changes and whether the choice survives the next session.

Some options change presentation, others change input interpretation, and others affect gameplay rules. Their storage, validation and application boundaries may differ.

## Define each setting's scope

| Setting | Possible scope | Application boundary |
|---|---|---|
| Camera sensitivity | Player profile and input device | Next eligible input sample |
| Text size | Player preference | Interface layout refresh |
| Difficulty | Campaign or activity | Agreed encounter boundary |
| Display mode | Local device | Confirmed display change |
| Match rules | Shared session | Before match initialization |

These are example policies. Decide which scope matches your game rather than assuming every setting belongs to a save file or a global profile.

A player using two devices may prefer different sensitivity values. Two local players may need different input and accessibility preferences while sharing a display. Identify the actual owner of each setting with engineering and UX.

## Distinguish the edited value from the applied value

A settings screen may allow several edits before the player applies them. Another screen may apply changes immediately. Both are valid, but mixing them without clear feedback can make it difficult to know whether leaving the menu discards anything.

```mermaid
flowchart TD
    A["Open with applied values"] --> B["Edit proposed values"]
    B --> C{"Apply?"}
    C -->|"No"| D["Discard proposed edits"]
    C -->|"Yes"| E["Validate and apply"]
    E --> F{"Applied successfully?"}
    F -->|"Yes"| G["Persist accepted values"]
    F -->|"No"| H["Restore valid state and explain"]
```

For display changes that could prevent the player from seeing or operating the interface, establish a recovery policy. A confirmation timeout can restore the previous valid configuration. Test the actual recovery path rather than assuming the confirmation dialog remains visible.

## Specify dependencies instead of silently changing unrelated preferences

A motion-reduction option may disable camera shake while leaving the player's preferred shake strength stored. When motion reduction is disabled, should the previous strength return? Decide whether the first setting temporarily overrides the second or replaces it permanently.

| State | Stored shake preference | Effective shake |
|---|---:|---:|
| Motion reduction off | 70% | 70% |
| Motion reduction on | 70% | 0% |
| Motion reduction off again | 70% | 70% |

This example preserves the original preference. The interface should communicate why the control is inactive and how the player can change it. Do not imply that the saved preference was erased.

Use [[Game Design/Camera Movement and Traversal Design/Motion Comfort and Accessibility|motion comfort]] for the experience requirement and [[Game Design/Technical Game Design/Game State Across Saves and Sessions|saved state]] for persistence boundaries.

## Make defaults and reset behavior deliberate

A default may be a safe initial choice, a device-specific recommendation or a project-wide value. Resetting one group should not erase unrelated accessibility preferences unless that is the explicit, communicated operation.

When a new version adds a setting, decide how existing profiles obtain its initial value. When it removes an option, define the fallback for previously stored values. A preference migration must not quietly change a player's intended controls.

## Exercise: test the full setting lifecycle

Design a small settings group containing sensitivity, a reduced-motion option and an effect-intensity preference. Define which values apply immediately and which require confirmation.

Test opening and closing without changes, editing then canceling, applying a valid value, applying an invalid combination, restarting the game and restoring defaults for just one group. Include a case where a setting becomes unavailable because of a dependent option.

Observe the effective behavior in actual play, not merely the position of a slider. See [[Game Design/Game UX UI and Accessibility Design/Error Prevention and Recovery|error prevention and recovery]] and [[Game Design/Game UX UI and Accessibility Design/Input Design and Control Schemes|input design]] for the interaction requirements.

## Review checklist

- [ ] The setting has a defined owner, scope and default.
- [ ] Its application boundary is documented.
- [ ] Stored and effective values are distinguishable where necessary.
- [ ] Dependencies and unsupported values have readable explanations.
- [ ] Cancel, reset and failed application have defined outcomes.
- [ ] Persistence is checked after restart and relevant gameplay transitions.
- [ ] Required access options are available before the first activity that needs them.

Keep this contract alongside [[Game Design/Game UX UI and Accessibility Design/UX Documentation and Production|UX documentation]].

For the study path, see [[Game Design/Game UX UI and Accessibility Design/Game UX UI and Accessibility Design|Game UX UI and Accessibility Design]].

## Distinguish a temporary preview from a confirmed preference

A fictional game supports two display modes. The current confirmed mode is A. A player requests mode B, which is applied temporarily for a fifteen-second preview. Confirming the preview stores B; cancellation or expiry restores A.

The preview begins when B is successfully applied, not when the player initially requests it. In this fixture, the confirmation window includes its start and excludes its endpoint.

| Event | Effective mode | Confirmed mode |
|---|---|---|
| Before preview | A | A |
| Preview successfully starts | B | A |
| Confirm at 14 seconds | B | B |
| Alternative: no confirmation by 15 seconds | A | A |

The final two rows are alternative outcomes, not successive events. Confirmation at exactly fifteen seconds is too late under the stated policy. A delayed confirmation from an expired preview must not commit that preview after restoration.

Suppose the application of B takes three seconds. The preview ends eighteen seconds after the request if application succeeds at the three-second mark and the player never confirms. Starting the timer at the request would leave only twelve seconds to inspect the new mode.

Test failure to apply B, loss of input during the preview and restarting the game before confirmation. For this example, a restart loads the last confirmed mode, not the temporary preview. If restoring A can also fail, engineering must establish a supported recovery path rather than relying on the same inaccessible interface.

Keep unrelated preferences intact. Confirming a display change should not reset text size, input mappings or motion accommodations. A preview time limit is itself an interaction requirement and must be evaluated with accessibility specialists.

See [[Game Design/Game UX UI and Accessibility Design/Error Prevention and Recovery|Error Prevention and Recovery]] for recovery from failed changes and [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations|Accessibility Design and Accommodations]] for accessible confirmation and recovery.

## Interactive exercise: Settings preview lifecycle

```play-lab
settings-preview
```

Request mode B, then explicitly resolve application. The fifteen-second window starts only after successful application. Advance time one second at a time; compare confirmation at fourteen seconds with expiry at fifteen. Cancel, fail application and restart before or after confirmation. This uses simulated time, not actual display settings or operating-system persistence. Reset restores the original fixture.
