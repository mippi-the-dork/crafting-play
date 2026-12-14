---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/game-ux-ui-and-accessibility-design/","dg-note-properties":{}}
---

> **Status: In Development.** This study path introduces game user experience, interface design and accessible interaction. Platform-specific implementation, specialized accessibility topics and advanced interface production will continue to be developed.

A player knows exactly where they want to go in your game but can't figure out how to equip the tool they need to get there. You could spend another month polishing the traversal system and never fix that problem.

Game UX is about how people experience the entire game, not just the screens they see. Controls, feedback, rules, spaces, onboarding and menus all shape what a player can understand and do.

## Find the problem you're working on

| Chapter | What you'll practice |
|---|---|
| [[Game Design/Game UX UI and Accessibility Design/Game UX Fundamentals\|Game UX Fundamentals]] | Distinguish intended challenge from avoidable interaction problems. |
| [[Game Design/Game UX UI and Accessibility Design/Player Interaction Design\|Player Interaction Design]] | Communicate what players can do and what happens next. |
| [[Game Design/Game UX UI and Accessibility Design/Information Architecture for Games\|Information Architecture for Games]] | Organize information around player tasks. |
| [[Game Design/Game UX UI and Accessibility Design/HUD Design\|HUD Design]] | Make action-critical information available during play. |
| [[Game Design/Game UX UI and Accessibility Design/Diegetic and Non-Diegetic Interfaces\|Diegetic and Non-Diegetic Interfaces]] | Choose how information relates to the fictional world. |
| [[Game Design/Game UX UI and Accessibility Design/Menu Design and Navigation\|Menu Design and Navigation]] | Design focus, navigation, screen flows and transitions. |
| [[Game Design/Game UX UI and Accessibility Design/Input Design and Control Schemes\|Input Design and Control Schemes]] | Define inputs, mappings, contexts and alternatives. |
| [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|Feedback and State Communication]] | Communicate pending, completed, blocked and failed actions. |
| [[Game Design/Game UX UI and Accessibility Design/Visual Hierarchy and Information Density\|Visual Hierarchy and Information Density]] | Establish which information deserves attention. |
| [[Game Design/Game UX UI and Accessibility Design/Onboarding and First-Time Player Experience\|Onboarding and First-Time Player Experience]] | Help players learn and apply unfamiliar rules. |
| [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations\|Accessibility Design and Accommodations]] | Identify barriers and offer accessible ways to participate. |
| [[Game Design/Game UX UI and Accessibility Design/Cognitive Load and Attention\|Cognitive Load and Attention]] | Consider what players need to perceive, remember and decide. |
| [[Game Design/Game UX UI and Accessibility Design/Error Prevention and Recovery\|Error Prevention and Recovery]] | Protect players from unintended losses and blocked progress. |
| [[Game Design/Game UX UI and Accessibility Design/UX Documentation and Production\|UX Documentation and Production]] | Specify states, flows and responsibilities for the team. |
| [[Game Design/Game UX UI and Accessibility Design/Game Usability Testing\|Game Usability Testing]] | Observe whether players can use the game as intended. |
| [[Game Design/Game UX UI and Accessibility Design/Game UX Design Practice Exercise\|Game UX Design Practice Exercise]] | Prototype and test an original equipment interaction flow. |
| [[Game Design/Game UX UI and Accessibility Design/Localization-Aware Game Design\|Localization-Aware Game Design]] | Preserve gameplay meaning, timing and access across supported languages. |
| [[Game Design/Game UX UI and Accessibility Design/Game Settings and Player Preferences\|Game Settings and Player Preferences]] | Define configuration scope, dependencies, application and recovery. |

### Follow a task across presentation, rules and recovery

Start with a player who wants to equip a tool that will let them cross a flooded passage. They must identify the relevant capability, find the tool, understand whether it is available, equip it and recognize the resulting change.

```mermaid
flowchart TD
    A[Establish player goal] --> B[Expose relevant information]
    B --> C[Support intended action]
    C --> D[Resolve gameplay rules]
    D --> E[Communicate outcome]
    E --> F[Support recovery]
```

Use [[Game Design/Game UX UI and Accessibility Design/Information Architecture for Games|information architecture]] to determine where the tool and its requirements are found. [[Game Design/Game UX UI and Accessibility Design/Menu Design and Navigation|menu navigation]] and [[Game Design/Game UX UI and Accessibility Design/Input Design and Control Schemes|input design]] establish how the player expresses the choice.

[[Game Design/Game UX UI and Accessibility Design/Player Interaction Design|interaction design]] and [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication|feedback]] help connect the action to its actual result. [[Game Design/Game UX UI and Accessibility Design/Error Prevention and Recovery|error recovery]] identifies what happens when the player changes their mind or the action is rejected.

Review the complete task using [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations|accessibility]] and [[Game Design/Game UX UI and Accessibility Design/Game Usability Testing|usability testing]]. A readable menu alone does not establish that a player can complete the expedition.

The [[Game Design/Game UX UI and Accessibility Design/Game UX Design Practice Exercise|Equipment Bench exercise]] isolates a small part of this relationship. Use it to test focus, inspection and commitment before adding production presentation. Then examine how the interaction fits the surrounding game.

## Work across disciplines

The [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity model]] takes design-system ideas beyond the UI into rules, geometry, sensory cues and production practices. This section works alongside it rather than replacing it. The [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK model]] helps assess meaningful interactions and reliability, while [[Game Design/Playtesting Iteration and Evidence/Playtesting Iteration and Evidence\|playtesting and evidence]] covers how to investigate player problems.

Game design, UX, UI, accessibility, art, audio and engineering share this work. Teams vary in how they assign responsibilities. A gameplay designer needs to specify what information and decisions the mechanic requires, but shouldn't have to invent every accessibility feature or build every widget alone.

## Start with a player task, not a screen

A player wants to cross a flooded passage. To do that, they need to recognize the hazard, discover the appropriate tool, equip it, understand the controls and verify that the action worked. The experience spans world design, gameplay rules, menus, camera, audio and feedback.

| Where the task breaks | Read |
|---|---|
| Can't identify a usable object | [[Game Design/Game UX UI and Accessibility Design/Player Interaction Design\|Player Interaction Design]] |
| Can't find the necessary tool | [[Game Design/Game UX UI and Accessibility Design/Information Architecture for Games\|Information Architecture for Games]] |
| Can find the item but can't equip it | [[Game Design/Game UX UI and Accessibility Design/Menu Design and Navigation\|Menu Design and Navigation]] |
| Can't execute the action | [[Game Design/Game UX UI and Accessibility Design/Input Design and Control Schemes\|Input Design and Control Schemes]] |
| Doesn't understand the outcome | [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|Feedback and State Communication]] |
| Can't perceive or operate the interaction | [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations\|Accessibility Design and Accommodations]] |

Use the task to establish which discipline needs to be involved. Redesigning a menu won't fix a mechanic that rejects valid input. Tuning the mechanic won't fix an inaccessible equipment flow.

The [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] extends the philosophy of a software design system into game design. Its principles apply to the consistent meaning of traversal markings, attack signals, interaction rules and production components, not just UI colors and spacing. The [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|3Cs contract]] establishes much of the interaction foundation that players rely on.

Prototype a complete task with [[Game Design/Game UX UI and Accessibility Design/Game UX Design Practice Exercise\|Equipment Bench]] and then test it with players using realistic inputs and display conditions.

## Treat learning as part of using the game

Players learn rules from affordances, prompts and responses, even when you haven't made a tutorial. [[Game Design/Core Mechanics and Systems Design/Player Learning and Mental Models\|Player Learning and Mental Models]] helps identify the explanation a feature may teach by accident. [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding\|Testing Player Understanding]] separates recognizing the interaction from knowing what it does. Both matter when deciding whether to add instructions or change the interaction itself.

## Further reading

- Celia Hodent, [*The Gamer's Brain: How Neuroscience and UX Can Impact Video Game Design*](https://thegamersbrain.com/) (2017; official book site with purchase options).
- Anders Drachen, Pejman Mirza-Babaei and Lennart E. Nacke (editors), [*Games User Research*](https://academic.oup.com/book/26677) (2018).
- Microsoft, [*Xbox Accessibility Guidelines*](https://docs.xbox.com/build/game-principles/accessibility/xbox-accessibility-guidelines).

The [[Game Design/Game Design Production and Collaboration/Game Design Production and Collaboration\|production and collaboration study path]] connects usability and accessibility requirements to feature ownership, scope, acceptance and delivery.

[[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, movement and traversal design]] expands player communication into the full 3Cs, including view authority, motion and input.

The same [[Game Design/Design Tooling and Data-Driven Design/Designer-Facing Tool UX\|UX principles]] apply when designers are the users of an editor. Test the authoring workflow rather than assuming fewer controls means less friction.

## Follow a task through an interruption and a changed prerequisite

A player prepares for a flooded-passage expedition from the equipment menu. They inspect an inflatable platform but receive an urgent invitation from a friend. The game supports temporarily leaving preparation to respond to the invitation.

During the interruption, the expedition changes. The platform remains owned, but the updated mission requires an additional safety tool. Returning to the preparation menu must distinguish the player's previous intention from the current requirements.

| Task boundary | Design question |
|---|---|
| Before interruption | What was the player inspecting or editing? |
| Respond to invitation | Which actions remain pending, and which are cancelled? |
| Return to preparation | Which selection and draft can be restored? |
| Discover changed requirement | How is the new constraint communicated? |
| Commit equipment | Are the current requirements satisfied? |
| Enter expedition | Can the player verify that the intended preparation succeeded? |

Restoring the prior screen alone is not sufficient. If the earlier mission requirement is no longer valid, the interface needs to reconcile that change. It should preserve useful context without showing obsolete eligibility or committing equipment the player merely inspected.

Use this as a cross-discipline exercise after reading the chapters on menus, controls, feedback and recovery. Start with a paper flow and record the intended state at each boundary. Then build a small prototype and test both a normal return and a return after the requirement changes.

Ask participants to explain what changed, what remained available and what they need to do next. Retain their access settings and use supported input methods throughout the test.

Continue with [[Game Design/Game UX UI and Accessibility Design/Cognitive Load and Attention|Cognitive Load and Attention]] for interrupted tasks and [[Game Design/Game UX UI and Accessibility Design/UX Documentation and Production|UX Documentation and Production]] for converting the flow into a shared feature contract. The aim is to evaluate a coherent player task across systems, not to grade each screen in isolation.
