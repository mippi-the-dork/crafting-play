---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/information-architecture-for-games/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on organizing information around the player's goals and decisions.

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

## Group information around the decisions people make

A player choosing a weapon for an expedition needs to know its range, ammunition type and compatibility with their current equipment. They may also want its history, appearance or detailed statistics. Those pieces of information don't have equal priority for the immediate task.

| Primary view | Supporting detail |
|---|---|
| Item identity and equipped state | Description and history |
| Relevant stat differences | Complete stat breakdown |
| Cost or missing requirements | Where requirements can be obtained |
| Action and predicted consequence | Additional customization |

Use progressive disclosure, meaning information is available in layers as a person needs more detail. This doesn't mean hiding costs, incompatibility or other facts that could change a decision.

### Compare the cost of retrieving information repeatedly

A fictional preparation menu contains three tools. A player wants to inspect each tool's requirements before choosing one. In the first design, returning from details restores the inspected item as the list focus. In the second, returning always resets focus to the first item.

Assume a non-wrapping list, one Next input between adjacent items, and one Activate and one Back input per inspection. Start on the first item and inspect all three in order, returning after each.

| Navigation policy | Next inputs | Activate and Back inputs | Total |
|---|---:|---:|---:|
| Restore inspected item | 2 | 6 | 8 |
| Reset to first item | 3 | 6 | 9 |

The extra input in this small example is not necessarily consequential. In a larger list, repeated resets can make inspection considerably more expensive. If the player inspects every item in a list of n items in order, restoring focus requires n minus one Next inputs. Resetting requires the sum from zero through n minus one, assuming every inspection begins from the first item.

For ten items, that is nine versus 45 navigation inputs, in addition to the twenty inputs for opening and closing details.

The calculation isolates navigation cost and does not predict task duration. Pointer selection, filtering and shortcuts can change the comparison. The design question is whether the player must reconstruct their previous context when they return to a familiar task.

## Follow the returning path

Suppose a player filters inventory by tools, opens item details and checks a training requirement. They press Back. Retaining the filter, scroll position and meaningful focus avoids making them repeat the search.

```mermaid
flowchart TD
    A["Filtered inventory"] --> B["Inspect selected item"]
    B --> C["Inspect missing requirement"]
    C --> B
    B --> A
```

If the item disappears while the detail view is open, choose a valid fallback and explain why. Don't restore focus to an object that no longer exists.

Clarity Design System's *Datagrid* guidance discusses using aligned attributes for comparisons and preserving identifying columns when scrolling. The same idea can support an equipment table or strategy game's resource view. See [[Game Design/Game UX UI and Accessibility Design/Visual Hierarchy and Information Density\|Visual Hierarchy and Information Density]] and [[Game Design/Game UX UI and Accessibility Design/Menu Design and Navigation\|Menu Design and Navigation]].

## Map the route to a common returning-player task

A returning player wants to change an equipped ability before joining a friend. Compare two fictional menu structures that expose the same ability settings.

### Layout A

```mermaid
flowchart TD
    A[Main menu] --> B[Character]
    B --> C[Inventory]
    C --> D[Abilities]
    D --> E[Equip]
```

### Layout B

```mermaid
flowchart TD
    A[Main menu] --> B[Loadout]
    B --> C[Abilities]
    C --> D[Equip]
    B --> E[Equipment]
```

The second path has one fewer menu transition. That alone doesn't establish that it's better. A player familiar with Character may find it faster if Loadout is an unfamiliar term. An ability that is equipped from inventory may also make sense in games where abilities are represented by owned items.

Test the task from the main menu and from a multiplayer lobby. Give the player the name of the ability and the goal, without naming the menu they need.

| Observation | Reason to investigate |
|---|---|
| Opens inventory first | Category expectation |
| Uses back repeatedly | Location or label unclear |
| Finds ability but can't equip | Action state or eligibility |
| Leaves lobby to equip | Context and route availability |

When the player selects a wrong branch, verify that returning leads to the previous meaningful selection rather than resetting the entire menu. Show a clear page title, current tab and expected effect of Back. Use breadcrumbs only where they improve orientation.

If the player equips successfully, check whether the resulting loadout is visible from the lobby. The task doesn't end at the click. It ends when the player can verify the desired ability is active and return to the intended activity.

See [[Game Design/Game UX UI and Accessibility Design/Menu Design and Navigation\|Menu Design and Navigation]] and [[Game Design/Live Game Design and Operations/Returning Players and Catch-Up\|Returning Players and Catch-Up]].

## Provide multiple routes to the same underlying decision

A fictional expedition game lets players equip a tool from their loadout screen. Players can also inspect a blocked mission and discover which tool is required. A shortcut from the mission requirement opens the corresponding loadout entry.

The shortcut does not create a second equipment system. Both paths use the same ownership, eligibility and equip rules.

| Entry path | Information to preserve |
|---|---|
| Loadout screen | Selected tool and previous loadout context |
| Mission requirement | Required capability and originating mission |
| Comparison from inventory | Compared items and previous selection |

After equipping from the mission shortcut, returning should restore the mission context and refresh its eligibility. If the player instead cancels, their original loadout and mission selection remain intact.

Suppose the ordinary path requires four forward navigation transitions from the mission to the tool and four transitions back. The contextual shortcut requires one transition each way. That is eight versus two navigation transitions under the stated routes. It does not establish that the shortcut is faster to discover or easier to understand.

Test an owned and eligible tool, an owned but unavailable tool, and a tool the player has not acquired. The shortcut should not bypass requirements or imply that an unowned item can be equipped. If acquisition is possible, provide a meaningful next action with an appropriate return path.

Use a small screen-flow prototype to verify the routes. Ensure the same tool has a consistent identity, explanation and effect regardless of entry point. Multiple paths are useful when they reflect different player intentions, not when they produce conflicting versions of the same decision.

See [[Game Design/Game UX UI and Accessibility Design/Menu Design and Navigation|Menu Design and Navigation]] for return behavior and [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication|Feedback and State Communication]] for the updated mission state.
