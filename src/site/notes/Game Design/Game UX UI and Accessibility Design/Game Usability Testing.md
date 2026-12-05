---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/game-usability-testing/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on testing how people interpret and operate the game.

A tester says an equipment menu feels awkward. Another says it works fine. Rather than deciding whose opinion is right, ask each to perform a specific task and observe what happens.

Usability testing examines whether people can accomplish intended tasks with the interface, controls and information available. It overlaps with gameplay playtesting, but the research question determines what you're investigating.

## Give the player a task, not a walkthrough

Ask someone to equip a tool compatible with the next mission. Don't tell them which menu to open or which button to press. Give them the information a normal player would receive and record where they go.

| Observation | What to investigate |
|---|---|
| Wrong screen opened | Labels, categories and expected navigation. |
| Repeated activation | Feedback, request timing and input conflicts. |
| Desired action is unavailable | Whether the restriction and next step are understandable. |
| Focus gets lost | Navigation order and context restoration. |
| Task succeeds after help | Which step required assistance and why. |

Record whether the task was completed, abandoned or completed with assistance. Time and input counts may support the investigation, but faster isn't always better. A player deliberately comparing equipment may take longer because they are making a meaningful decision.

## Test the production conditions

Paper prototypes can expose missing states and confusing labels. Interactive prototypes can expose navigation and feedback issues. Engine tests are needed for actual input behavior, display conditions, accessibility integrations and interaction with game systems.

Test with relevant players, including those using the supported alternative inputs and accessibility options. Establish what the test can and can't tell you. Five people encountering a particular failure is useful evidence that it exists, not an estimate of how often it occurs across everyone's setup.

Use [[Game Design/Playtesting Iteration and Evidence/Recruiting and Selecting Playtesters\|Recruiting and Selecting Playtesters]], [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior\|Observing Player Behavior]], [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing\|Accessibility Testing]], [[Game Design/Playtesting Iteration and Evidence/Metrics and Measurement Limits\|Metrics and Measurement Limits]] and [[Game Design/Game UX UI and Accessibility Design/Game UX Design Practicum\|Game UX Design Practicum]].

## Further reading

- Anders Drachen, Pejman Mirza-Babaei and Lennart E. Nacke (editors), *Games User Research* (2018).

When a feature passes functional tests but players still struggle, take both findings into [[Game Design/Game Design Production and Collaboration/Design Reviews and Feedback\|design reviews]] so the team can distinguish defects from experience problems.

Use [[Game Design/Camera Movement and Traversal Design/Movement Tuning and Playtesting\|movement playtesting]] to separate input or view problems from intentional movement challenges.
