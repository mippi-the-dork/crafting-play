---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/game-ux-fundamentals/","dg-note-properties":{}}
---

> **Status: Under Review.** Working introduction to user experience, usability and interface design in games.

The player loses a fight. They tell you they couldn't dodge in time. Is the attack too quick, the input mapping confusing, the telegraph unreadable or the dodge mechanic not working as intended? Each explanation leads to a different fix.

User experience (UX) concerns how a person perceives and experiences using a product. In games, that includes the process of playing, learning, configuring and interacting with the game's systems. User interface (UI) describes the means through which players receive information and interact, including menus, displays and controls.

Usability is about whether players can understand and carry out the tasks they intend to perform. A usable game can still be difficult. A fighting game may require precise timing, while the button that opens the training menu shouldn't require a frame-perfect combo.

## Separate the problems

| Problem | Example | Likely investigation |
|---|---|---|
| Gameplay challenge | The player misjudges when to dodge. | Timing, decision depth and practice opportunities. |
| Interaction | They press the wrong mapped action. | Control context, prompts and input design. |
| Presentation | They miss an attack warning. | Visual, audio or haptic cue readability. |
| Accessibility | They can't perform the required input. | Alternative controls or adjusted requirements. |
| Technical behavior | The correct request isn't accepted. | State rules, input processing and implementation. |

Jari Takatalo, Jukka Häkkinen, Jyrki Kaistinen and Göte Nyman (2008) examine game experience through cognition, emotion and motivation. Those are useful reminders that successfully operating the interface is only one part of the experience.

These categories overlap. A good diagnosis often requires design and engineering to look at the same interaction rather than handing the problem off based on the first complaint.

## Design the experience, then test its use

Describe what the player should be able to accomplish, what information is available, and which difficulty is intentional. Build the smallest prototype that exposes those demands. If a player struggles, watch where the interaction breaks before changing the mechanic.

A horror game might deliberately limit information about a threat. If players can't read which object they can interact with, that uncertainty may be working against the intended fear rather than supporting it.

See [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]], [[Game Design/Game UX UI and Accessibility Design/Player Interaction Design\|Player Interaction Design]], [[Game Design/Game UX UI and Accessibility Design/Cognitive Load and Attention\|Cognitive Load and Attention]] and [[Game Design/Game UX UI and Accessibility Design/Game Usability Testing\|Game Usability Testing]].

## Further reading

- Celia Hodent, *The Gamer's Brain* (2017).
- Don Norman, *The Design of Everyday Things*, revised and expanded edition (2013).
- Jari Takatalo, Jukka Häkkinen, Jyrki Kaistinen and Göte Nyman, *User Experience in Digital Games* (2008).
