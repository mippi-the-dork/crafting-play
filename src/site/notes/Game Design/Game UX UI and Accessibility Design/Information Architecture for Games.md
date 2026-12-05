---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/information-architecture-for-games/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on organizing information around the player's goals and decisions.

A player wants to know why they can't craft a tool. The recipe is on one screen, their resources are on another, and the missing unlock is buried in a progression menu. All the information exists, but completing the task requires a tour of the interface.

Information architecture is the organization and labeling of information so that people can find and use it.

## Start with the task

| Player needs to... | Useful information grouping |
|---|---|
| Equip an item | Owned items, equipped item, compatibility, changes to relevant stats. |
| Craft a recipe | Ingredients, quantities, prerequisites, output and cost. |
| Choose a quest | Objective, location, prerequisites and meaningful consequences. |
| Join a match | Mode, party status, requirements and readiness. |
| Adjust accessibility | Related controls, current values and examples where useful. |

Don't automatically mirror the way engineering stores data. The player may need information from several systems at once. A recipe screen can show the available ingredient quantity without becoming the full inventory interface.

A category structure is useful when players know which group contains the information. Filters are useful when the same object has multiple relevant properties. Search can help in large collections, but it doesn't replace meaningful labels and navigation.

## Make the path predictable

Draw the path from the player's current context to the desired result. If the action requires leaving a screen to look up something and returning, consider whether the information can be exposed directly at the decision point.

Separate information needed for immediate decisions from reference details. A weapon comparison can show the relevant differences first and keep full statistics available. That doesn't mean hiding costs or limitations that change the decision.

Use labels a player can interpret without knowing the team's internal terminology. Check whether labels still make sense when translated and when a screen reader announces them without visual context.

See [[Game Design/Advanced Systems and Economy Design/Inventory and Itemization\|Inventory and Itemization]], [[Game Design/Frameworks & Models/DORK Model/Progression Transparency\|Progression Transparency]], [[Game Design/Game UX UI and Accessibility Design/Menu Design and Navigation\|Menu Design and Navigation]] and [[Game Design/Game UX UI and Accessibility Design/Visual Hierarchy and Information Density\|Visual Hierarchy and Information Density]].
