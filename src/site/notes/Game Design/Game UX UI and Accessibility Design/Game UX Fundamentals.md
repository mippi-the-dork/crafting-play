---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/game-ux-fundamentals/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working introduction to user experience, usability and interface design in games.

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

### Trace a player's intention through the actual interaction

Imagine a player who intends to repair a disabled gate. They know which gate needs work and possess the required part. They approach it, press Interact and receive no change.

```mermaid
flowchart TD
    A[Recognize goal] --> B[Identify target]
    B --> C[Choose action]
    C --> D[Issue request]
    D --> E[Resolve rule]
    E --> F[Interpret result]
```

Several different failures produce the same observation. The interaction might have targeted a nearby object. The input could be mapped to a different action in the current context. The gate might reject the request because another requirement is missing. The repair might succeed without a recognizable change.

Record what the player believed they were targeting, the requested action, the resolved target and the resulting state. Compare those records with what the interface communicated. Do not start by increasing interaction range or changing the repair cost unless the evidence identifies one of those rules as the problem.

The diagram is a diagnostic structure, not a required implementation pipeline. Some stages occur together, and players can reconsider their intention while interacting. The useful distinction is between difficulty choosing an action and difficulty expressing or interpreting it.

A deliberate gameplay challenge can survive a clearer interaction. For example, the decision about whether to spend the last repair part remains meaningful even when the target and cost are communicated reliably. The designer should preserve that decision rather than treating every source of friction as equally valuable.

## Design the experience, then test its use

Describe what the player should be able to accomplish, what information is available, and which difficulty is intentional. Build the smallest prototype that exposes those demands. If a player struggles, watch where the interaction breaks before changing the mechanic.

A horror game might deliberately limit information about a threat. If players can't read which object they can interact with, that uncertainty may be working against the intended fear rather than supporting it.

See [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]], [[Game Design/Game UX UI and Accessibility Design/Player Interaction Design\|Player Interaction Design]], [[Game Design/Game UX UI and Accessibility Design/Cognitive Load and Attention\|Cognitive Load and Attention]] and [[Game Design/Game UX UI and Accessibility Design/Game Usability Testing\|Game Usability Testing]].

## Diagnose the moment a player's intention breaks

Imagine a player who knows they need to open a gate, walks up to it and presses Interact. The gate stays closed. Several different problems can produce that same observation.

| Cause | Appropriate investigation |
|---|---|
| Wrong target selected | Highlight and proximity rules |
| Missing prerequisite | State feedback and access requirements |
| Correct input not accepted | Input and gameplay state trace |
| Accepted request still pending | Feedback and network timing |
| Cannot reach usable position | Movement metrics and level geometry |

Ask what the player intended and observe what the game actually did. If you ask only whether they liked the interaction, you may miss the actual failure.

## Identify intentional and accidental friction

Friction is effort or resistance between a person's intention and the outcome. Some friction creates gameplay. Choosing whether to spend a limited repair kit is meaningful. Opening three irrelevant menus just to find out whether you have one generally isn't.

A survival game might intentionally make equipment management slow during danger. That doesn't require confusing labels or unreliable focus. State which costs are part of the design, and which are accidental barriers.

Use [[Game Design/Core Mechanics and Systems Design/Meaningful Decisions and Trade-offs\|Meaningful Decisions and Trade-offs]] to evaluate the choice, and [[Game Design/Game UX UI and Accessibility Design/Game Usability Testing\|Game Usability Testing]] to check whether the player can act on it.

## Don't confuse difficulty with an access problem

If a task concerns a difficult choice, an inaccessible input or unreadable label can prevent the player from reaching that choice in the first place. Separate the demands before proposing a difficulty adjustment. In the Last Ferry example in [[Game Design/Core Mechanics and Systems Design/Emotional and Functional Challenge\|Emotional and Functional Challenge]], the dilemma can remain intact when a player uses a different input method or has more time to read the available options.

Use [[Game Design/Frameworks & Models/GameFlow Model/GameFlow Model\|GameFlow]] to check other conditions that support the activity, then test whether the revised interaction still delivers the desired challenge. The paper's review criteria don't establish accessibility for a particular player.

## Further reading

- Celia Hodent, [*The Gamer's Brain*](https://thegamersbrain.com/) (2017; official book site).
- Don Norman, [*The Design of Everyday Things*](https://www.hachettebookgroup.com/titles/don-norman/the-design-of-everyday-things/9780465050659/), revised and expanded edition (2013).
- Jari Takatalo, Jukka Häkkinen, Jyrki Kaistinen and Göte Nyman, [*User Experience in Digital Games*](https://www.intechopen.com/chapters/5728) (2008; open-access chapter from IntechOpen).

## Separate knowing what to do from being able to do it

A fictional exploration game asks the player to cross a flooded passage using an inflatable platform. The player must identify the hazard, choose an appropriate tool, deploy it and traverse the resulting platform. Each step introduces a different opportunity for failure.

Observe a player who selects the correct tool and tries to deploy it, but the game rejects the action because their character is standing on an unsuitable surface. Adding another explanation of which tool crosses water would not address the observed problem.

| Observation | Investigation |
|---|---|
| Chooses a tool that cannot cross water | Capability recognition and mental model |
| Chooses correctly but cannot find deployment control | Interaction and input discovery |
| Uses correct control on unsuitable ground | Placement rule and feedback |
| Successfully deploys but cannot traverse | Traversal execution or access |
| Crosses and cannot explain why it worked | Learning and transfer |

The same incomplete objective can arise from any of these conditions. Avoid treating all failures as a tutorial problem.

Design a small test with two suitable deployment locations and one unsuitable location. Let participants attempt the task without coaching. Record the selected tool, attempted placement, actual eligibility and observed response. If you provide assistance, record what it changes. Assistance that explains the correct tool is not equivalent to assistance that points out a valid placement surface.

A meaningful challenge might involve choosing where to deploy a limited platform. That challenge can remain intact when the game makes valid surfaces recognizable and explains rejected placements.

Use [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication|Feedback and State Communication]] to specify the response and [[Game Design/Game UX UI and Accessibility Design/Game Usability Testing|Game Usability Testing]] to investigate the failure without assuming its cause.
