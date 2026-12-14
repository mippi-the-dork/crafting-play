---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/hud-design/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on the heads-up display and how it supports decisions during gameplay.

The player is aiming at an enemy while checking health, ammunition, a minimap and a growing list of status effects. Each display was useful when tested by itself. Together, they compete with the fight.

A heads-up display (HUD) presents information during play without requiring the player to leave the gameplay view. It might show a resource, objective, reticle or alert. Not every piece of feedback needs to occupy that display.

## Design for the moment of use

| Information | When it matters |
|---|---|
| Health or protection | When choosing whether to retreat, recover or commit. |
| Ammunition | Before attacking or reloading. |
| Threat direction | When deciding which danger to respond to. |
| Objective progress | When determining the next action or route. |
| Team state | When coordinating tasks and assistance. |

Identify which information must always be available, which appears in context and which can be found on demand. A low-ammunition cue might need to be visible while aiming, but the detailed properties of every owned weapon can wait.

## Test the HUD against the world

A bright threat warning can disappear against a bright environment. A floating marker can cover an enemy's animation. Screen-edge indicators can overlap when several events happen together.

Test with actual camera motion, combat effects, different aspect ratios, supported text sizes and realistic viewing distances. Important information should not rely on color alone, and a useful sound cue can supplement a display without requiring sound to be the only way to learn about the threat.

Consider optional HUD layouts, scale and visibility settings. If the player hides an element, check whether required information has another accessible presentation. Don't force a minimalist HUD as the only way to experience the game.

Use [[Game Design/Combat Design/Telegraphing and Combat Readability\|Telegraphing and Combat Readability]], [[Game Design/Multiplayer Design/Player Communication\|Player Communication]], [[Game Design/Game UX UI and Accessibility Design/Diegetic and Non-Diegetic Interfaces\|Diegetic and Non-Diegetic Interfaces]] and [[Game Design/Game UX UI and Accessibility Design/Visual Hierarchy and Information Density\|Visual Hierarchy and Information Density]].

## Budget attention by gameplay context

A HUD can change what it emphasizes without hiding required information. During traversal, a direction marker and movement state might matter most. During combat, aiming, threats and available abilities take priority. In a safe area, detailed exploration information can be useful again.

| Context | Always useful | Usually deferrable |
|---|---|---|
| Combat | Threat and response information | Full inventory details |
| Exploration | Navigation and route conditions | Detailed combat history |
| Interaction | Target and expected action | Unrelated objective notifications |
| Recovery | Current failure and next safe action | Optional achievements |

These aren't universal defaults. Define the game's actual information requirements and make sure changes in context don't create unpredictable layout movement.

### Preserve information through a change in display priority

Imagine a HUD that shows current protection, a charge warning and an optional objective notification. The charge warning receives immediate priority because it supports a time-sensitive response. The optional objective is stored in the journal and may be displayed after the immediate threat passes.

| Event | Immediate presentation | Persistent information |
|---|---|---|
| Optional objective arrives | Brief acknowledgment if space permits | Objective recorded |
| Charge begins | Prioritize threat cue | Objective retained |
| Charge ends | Restore ordinary HUD emphasis | Objective retrievable |

Deferring a notification is not the same as discarding it. The player should still be able to discover the objective without waiting for the original notification to recur.

Define what happens if a second threat begins before the deferred message is shown. A queue of large notifications can become an interruption of its own. The design might summarize several updates, show a quiet indicator or rely on a retrievable record rather than replaying every message.

Test the sequence with several objective updates and repeated encounters. Include the player opening the journal during the deferred period. If they have already inspected the objective, decide whether its original notification still needs to appear.

This is a priority contract for presentation, not a change to the underlying gameplay events. Coordinate it with UI, audio and gameplay teams so that reducing visual competition does not accidentally suppress required information in every channel.

## Resolve overlap without losing meaning

Imagine three off-screen threats from roughly the same direction. Three arrows stacked at one edge may conceal each other. You could group them, display a count or prioritize the most urgent, provided the player can still understand the relevant danger.

Test whether important HUD elements remain readable over bright effects, dark spaces and rapid camera movement. Test the maximum expected simultaneous cues, not just a quiet test room. Include larger text and optional HUD settings.

A HUD shouldn't be the sole source of required information if players can disable it. An alternative presentation might be a world cue, a supported audio signal or an accessible reference. See [[Game Design/Game UX UI and Accessibility Design/Diegetic and Non-Diegetic Interfaces\|Diegetic and Non-Diegetic Interfaces]] and [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|Feedback and State Communication]].

## Compare two layouts during the same decision

Greybox a combat encounter with a shielded enemy preparing a charge. The player is aiming at the enemy with two rounds remaining, has low protection and receives a side objective update. A supply pickup is nearby. All five pieces of information may matter, but they don't all demand attention at the same moment.

### Layout A: competing priorities

![Wireframe A. Reticle and enemy windup are crowded by the objective update, pickup notice and low-ammo warning. Health and ammunition remain in the corners.](/img/crafting-play/hud-competing-priorities.svg)

In this layout, three notices can enter the area around the reticle. The player needs to look through them to read the windup. Making every notice more prominent would worsen that problem. The issue isn't necessarily the amount of information, but the timing and placement of each notice.

### Layout B: priorities based on the current action

![Wireframe B. Enemy windup and reticle have a clear central area. Health and low ammunition are in fixed corners, pickup is near the lower edge and the objective update is queued.](/img/crafting-play/hud-context-priorities.svg)

The revised example retains health and ammunition in stable positions. It queues the optional update until the immediate threat has passed. The pickup prompt is outside the target area and is only relevant while the player can interact with it. The enemy animation remains visible through the reticle.

| Information | Rule during the charge |
|---|---|
| Charge windup | Keep world animation unobstructed |
| Low ammunition | Emphasize fixed ammo display |
| Low protection | Retain readable state |
| Optional objective | Queue until safe |
| Supply pickup | Show only when eligible |

These are illustrative wireframes, not finished art or a recommended universal HUD layout. An objective that expires during combat might need immediate presentation instead of queuing. Test the actual deadline and the action it requires.

Run the same encounter with both layouts. Rotate the order between groups. Record whether players identify the charge before impact, choose a valid response and know how many rounds remain. Ask what happened to the objective update afterward, including whether they can retrieve its details. Keep the gameplay timing and camera motion identical.

> [!tip] Don't test only the ideal frame
> Check the same collision at larger text scales, supported aspect ratios and against bright effects. Protect the underlying gameplay cue even when a notice wraps or several eligible prompts compete.

Use [[Game Design/Game UX UI and Accessibility Design/Cognitive Load and Attention\|Cognitive Load and Attention]] to distinguish a meaningful prioritization decision from an avoidable presentation conflict. The [Xbox Accessibility Guidelines for additional cues](https://docs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-103-additional-cues) provide guidance on conveying information through more than one channel.

## Evaluate whether an action-critical notice arrives in time

A fictional encounter requires a player to interrupt a guardian before its charge completes. The charge lasts two seconds. The HUD can display a notice immediately, or queue it behind a noncritical objective update that occupies the notice area for another 1.2 seconds.

In a simplified timing fixture, detecting and interpreting the interrupt cue takes 0.5 seconds and executing the response takes 0.4 seconds. Assume these costs occur sequentially. These are invented test values, not universal human reaction times.

| Notice policy | Time remaining after cue appears | Remaining after interpretation and response |
|---|---:|---:|
| Immediate | 2.0 s | 1.1 s |
| Queued | 0.8 s | -0.1 s |

Under these assumptions the queued notice arrives too late to support the required response. It can still appear visually prominent and remain on screen long enough to read, yet fail its gameplay purpose.

The appropriate solution may be to interrupt the optional notice, preserve the guardian's world-space cue, or dedicate a separate area to the urgent state. The choice depends on what information is competing and whether the player can act on it. Do not make every notification urgent.

Test the fixture with larger text, multiple simultaneous warnings and an interrupted objective notice. A queued optional notice should remain retrievable after the immediate threat passes. If a warning is conveyed through audio or color, verify that appropriate alternative cues convey the same required fact.

Evaluate response success and recognition in the actual encounter rather than treating the timing model as a measured player limit. See [[Game Design/Game UX UI and Accessibility Design/Cognitive Load and Attention|Cognitive Load and Attention]] and [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations|Accessibility Design and Accommodations]].
