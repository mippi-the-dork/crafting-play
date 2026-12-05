---
{"dg-publish":true,"permalink":"/game-design/game-ux-ui-and-accessibility-design/accessibility-design-and-accommodations/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on accessible game design. Specific needs, standards and platform requirements need review with relevant specialists and players.

A game asks the player to decide which enemy to engage first. The only distinction between attackable and protected enemies is a small color shift. Players who can't perceive that shift cannot make the intended decision using the information provided.

Accessibility is about removing avoidable barriers to participating in the game. It isn't an assumption that every player wants an easier experience.

## Examine the demands

| Demand | Possible accommodation |
|---|---|
| Read text and symbols | Scalable text, readable contrast, labels and narration where supported. |
| Distinguish cues | Meaningful alternatives across visual, audio or haptic channels. |
| Execute input | Remapping, digital alternatives, adjustable timing or hold/toggle options. |
| Follow dialogue | Subtitles, speaker identification and useful captioning of relevant sounds. |
| Navigate interfaces | Predictable focus, accessible labels and alternative input paths. |
| Manage presentation | Options for motion, camera behavior and potentially harmful visual effects. |
| Interact under time pressure | Adjustable or removable time limits where compatible with the activity. |

An accommodation is a way to support an access need, such as remapping a repeated input or changing how information is presented. It should address the relevant barrier. Adding an audio cue doesn't help a player who can't hear it, and a screen reader must receive meaningful labels and state, not just pronounce generic control names.

## Plan access from the beginning

Identify core activities and their required sensory, physical and cognitive demands. Work with specialists to separate what is intrinsic to the intended experience from what can be adapted. A puzzle about recognizing patterns might work with several ways to inspect them. A rhythm game may need a different approach to preserving timing and music relationships.

Offer options early enough to be useful. Let players configure supported settings before the tutorial and test combinations, not only individual toggles. A larger text size might change layout and focus behavior. A remap might change every contextual prompt.

Test with disabled players who have relevant access needs and compensate them appropriately. Don't ask people to disclose medical information to justify feedback. Use applicable platform guidance, but don't treat a completed checklist as proof that everyone can use the game.

For specific work, see [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing\|Accessibility Testing]], [[Game Design/Puzzle Design/Puzzle Accessibility\|Puzzle Accessibility]], [[Game Design/Multiplayer Design/Player Communication\|Player Communication]], [[Game Design/Game UX UI and Accessibility Design/Input Design and Control Schemes\|Input Design and Control Schemes]] and [[Game Design/Game UX UI and Accessibility Design/Game Usability Testing\|Game Usability Testing]].

Communication tools and protective controls need to remain accessible in a social activity. See [[Game Design/Social and Community Systems Design/Social Safety Defaults and Privacy\|Social Safety Defaults and Privacy]] and [[Game Design/Social and Community Systems Design/Community Onboarding and Belonging\|Community Onboarding and Belonging]].

## Further reading

- Microsoft, *Xbox Accessibility Guidelines* and *Gaming and Disability Player Experience Guide*.

[[Game Design/Camera Movement and Traversal Design/Motion Comfort and Accessibility\|Motion comfort and accessibility]] addresses adjustable camera behavior and movement input barriers. Test alternatives with the actual game and the people who need them.
