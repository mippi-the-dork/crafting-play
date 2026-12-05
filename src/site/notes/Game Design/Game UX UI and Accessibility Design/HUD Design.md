---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/hud-design/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on the heads-up display and how it supports decisions during gameplay.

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

## Resolve overlap without losing meaning

Imagine three off-screen threats from roughly the same direction. Three arrows stacked at one edge may conceal each other. You could group them, display a count or prioritize the most urgent, provided the player can still understand the relevant danger.

Test whether important HUD elements remain readable over bright effects, dark spaces and rapid camera movement. Test the maximum expected simultaneous cues, not just a quiet test room. Include larger text and optional HUD settings.

A HUD shouldn't be the sole source of required information if players can disable it. An alternative presentation might be a world cue, a supported audio signal or an accessible reference. See [[Game Design/Game UX UI and Accessibility Design/Diegetic and Non-Diegetic Interfaces\|Diegetic and Non-Diegetic Interfaces]] and [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|Feedback and State Communication]].
