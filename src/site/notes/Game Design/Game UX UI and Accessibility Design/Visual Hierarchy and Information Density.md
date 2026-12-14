---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/visual-hierarchy-and-information-density/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on organizing visual attention and presenting dense information during play.

A crafting screen has a price, a description, five stats, a preview, a list of required materials and a button. All of them use the same size, color and weight. The player has to read nearly everything to find the one missing ingredient.

Visual hierarchy describes how the presentation directs attention toward more important information and groups related content. Size, contrast, placement, spacing, labels and motion can all contribute.

## Decide what the player needs first

| Context | Primary decision | Information that supports it |
|---|---|---|
| Combat | Respond to an immediate threat. | Threat cue, available response and relevant resources. |
| Loadout comparison | Choose between equipment. | Meaningful differences, compatibility and costs. |
| Quest journal | Decide where to go next. | Current objective, progress and location where appropriate. |
| Settings | Understand and change a preference. | Current value, available choices and expected effect. |

A detailed description doesn't need the same prominence as a missing requirement. But hiding important trade-offs in a collapsed panel can make a decision misleading. Show the information needed to make an informed choice and let players inspect more detail.

Information density refers to how much content occupies a space or competes for attention. Dense interfaces can be useful when comparing many options. A strategy game may need several values visible at once, while a fast action sequence might need only a few immediately readable cues.

## Preserve readable interaction targets

A compact layout shouldn't make the controls harder to select or text harder to read. Test with larger text, different display sizes, localization and navigation by controller or keyboard. Use consistent spacing and meaningful boundaries so several related controls are recognizable as a group.

Color can reinforce meaning, but don't make it the only distinction between selected, available and blocked actions. A text label, border, symbol or other appropriate cue can communicate the same distinction.

Use [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]], [[Game Design/Game UX UI and Accessibility Design/HUD Design\|HUD Design]], [[Game Design/Game UX UI and Accessibility Design/Information Architecture for Games\|Information Architecture for Games]] and [[Game Design/Game UX UI and Accessibility Design/Cognitive Load and Attention\|Cognitive Load and Attention]].

## Density should follow the decision

A strategy game may need several resource totals visible at once so a player can compare production and demand. An action game in the middle of a firefight may only need immediate threat, weapon availability and current protection. The useful amount of information depends on the task.

Imagine an equipment view with eight stats for each of twenty items. Cards may help players recognize different item types, while a table aligns comparable attributes. A compact mode can show more rows, but only if the text and controls remain usable.

| Presentation | Useful when | Risk |
|---|---|---|
| Detailed cards | Recognizing distinct items | Harder to compare many attributes |
| Aligned table | Comparing common fields | Small targets or excessive horizontal scrolling |
| Compact rows | Scanning many familiar items | Reduced readability |
| Expanded rows | More room for labels and access needs | More scrolling |

Clarity Design System's *Density* documentation uses shared spacing and size values to support different layout modes. In a game, apply the same discipline to related screens rather than inventing a unique compact layout for every menu.

Test larger text and longer localized labels. If a compact layout can't fit them, allow it to reflow or switch presentation rather than clipping the information. Preserve navigation and focus visibility when the layout changes. Microsoft's [XAG 101](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-101-text-display) and [102](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-102-contrast) provide guidance on text display and contrast.

Read [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] for the wider design-system philosophy and [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations\|Accessibility Design and Accommodations]] for access requirements.

### Compare simultaneous information with information available on demand

Imagine an equipment selection screen where the player must compare reach, energy cost and compatibility with the upcoming mission. Each item also has a biography, cosmetic description and historical acquisition record.

The three comparison properties need to be visible together when the player evaluates alternatives. The background information can remain available through details if it does not affect the current decision. Hiding one of the comparison properties behind a separate screen may make a visually simpler layout less useful.

| Information | Relevant to immediate comparison? |
|---|---|
| Reach | Yes |
| Energy cost | Yes |
| Mission compatibility | Yes |
| Biography | Not in this fixture |
| Acquisition history | Not in this fixture |

This classification depends on the activity. A game where the provenance of an item establishes its value may require acquisition history in the primary comparison.

Test a player choosing between two tools that differ in all three relevant properties. Observe whether they can identify the trade-off without relying on memory from several screens. Then test the same arrangement with larger text, longer localized labels and supported digital navigation.

A compact presentation is not automatically a low-demand presentation. Moving information elsewhere can increase navigation and memory work. Aim to make the relevant relationship clear at the point of use, while leaving optional detail retrievable.

## Test priority when multiple notices arrive

Consider a game that can display a threat warning, a missed interaction, a resource change and a cosmetic unlock in the same second. Giving all four the largest text and strongest animation leaves no clear hierarchy. Classify each notice by the action it requires and the cost of delaying it.

| Notice | Immediate action? |
|---|---|
| Incoming hazard | Yes |
| Rejected interaction | If attempting it |
| Resource change | Depends on current decision |
| Cosmetic unlock | Usually no |

For this example, keep the incoming hazard in the gameplay view, show rejection near the interaction target only while relevant, leave the resource display in its usual position and queue the unlock. If a resource change makes the current action unavailable, promote that information through the same real state rather than generating an unrelated notification.

Test longer labels, larger text, narrow aspect ratios and multiple instances of the same warning. Avoid stacking critical information in a fixed-size area that clips when text wraps. The notice should have a known lifetime and dismissal rule. Queued information needs a place where the player can retrieve it afterward.

A display can be visually consistent without treating everything equally. Choose a stable location for an information class, then let its emphasis reflect the current decision.

Use [[Game Design/Game UX UI and Accessibility Design/HUD Design\|HUD Design]] for the two encounter wireframes and [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|Feedback and State Communication]] for the relationship between the notice and the actual gameplay state.

## Further reading

- Microsoft, [*Xbox Accessibility Guidelines*](https://docs.xbox.com/build/game-principles/accessibility/xbox-accessibility-guidelines), [101](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-101-text-display) (Text display), [102](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-102-contrast) (Contrast) and [103](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-103-additional-cues) (Additional channels for visual and audio cues).

[[Game Design/Camera Movement and Traversal Design/Camera Framing and Composition\|Camera framing]] helps make relevant gameplay information available without assuming every important subject should be centered.

## Keep a comparison understandable when its layout reflows

A fictional upgrade interface compares two tools using reach, energy cost and repair speed. On a wide display, the interface places both tools side by side, with their corresponding values aligned. Larger text or a narrow display requires a different arrangement.

| Tool | Reach | Energy | Repair speed |
|---|---:|---:|---:|
| A | 4 m | 2 units | 3 units/s |
| B | 6 m | 4 units | 2 units/s |

The decision is a trade-off: B reaches farther, while A consumes less energy and repairs faster. A layout that preserves every number but separates each value from its label or tool identity can make the comparison unusable.

At a narrower width, one option is to group by property, repeating the tool names beside each value. Another is to stack complete tool cards while providing a persistent comparison summary. Neither arrangement should depend solely on horizontal position or color to identify the preferred value.

Build both prototypes using short and long localized labels. Check that units remain attached to their quantities and that the visual order agrees with the intended reading and focus order. Test whether a player can explain the same trade-off at each supported scale without remembering values from an off-screen panel.

Do not mark every larger number as better. A greater energy cost is not an advantage, and the desirability of reach depends on the activity. Communicate the actual difference rather than assigning an unexplained positive or negative color.

See [[Game Design/Game UX UI and Accessibility Design/Localization-Aware Game Design|Localization-Aware Game Design]] for variable text and [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations|Accessibility Design and Accommodations]] for equivalent access to comparison information.
