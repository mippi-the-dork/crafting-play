---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/dork-model/consistent-world-logic-nurturing-player-engagement/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This page applies the Deliberate Design, Organic Integration and Reliable Consistency principles of Mippi's [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK Model]] to world rules.

A player burns a wooden barricade to reach a room. Later, they find another barricade made from the same material, use the same tool and get no reaction. Is this a different kind of wood? Is the tool out of fuel? Did the level designer forget to mark the object as flammable?

From the player's perspective, those possibilities may look exactly alike.

Consistent world logic means the game establishes relationships between objects, states, actions and consequences that players can learn and use. It doesn't require realistic physics or a complete simulation. A world where plants glow in the presence of magic can be internally consistent if the game follows its own rules. See [[Game Design/Core Mechanics and Systems Design/Systemic Design and Emergence\|systemic design and emergence]] for ways to build and test interactions between shared rules. [[Game Design/Level and Encounter Design/Environmental Storytelling\|Environmental storytelling]] explores how those rules and changes can also communicate what has happened in a place.

## The rule, the state and the player's understanding

The [[Game Design/Frameworks & Models/SSM Framework/SSM Framework\|SSM Framework]] distinguishes the simulation, its presentation and the player's mental model. A mental model is a working explanation of how the player believes the game operates. That explanation may differ from the rules actually implemented.

| Layer | Example |
| --- | --- |
| Rule | Dry wood can ignite when exposed to a suitable source of heat. |
| Current state | The wooden barricade has become wet from rain. |
| Presentation | The wood looks wet, and steam appears when heat is applied. |
| Player understanding | This material generally burns, but its condition matters. |

A different outcome can be consistent if the relevant state is different. The difficulty is making the difference available to the player at the right time.

See [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] for the game's shared language of rules and signals.

## Establish cause and effect

Design the rule before authoring the content that uses it. Define its conditions, outcome and important exceptions. The player doesn't need every internal parameter, but the team needs a shared understanding of what the system is meant to do.

| Situation | Rule to establish | Useful feedback |
| --- | --- | --- |
| RPG character relationship | Repeated helpful actions may change a character's willingness to assist. | New behavior, dialogue or opportunities when the relationship changes. |
| Magical flora | A plant responds to a particular magical influence. | A recognizable change of color, movement, sound or other state indication. |
| Character training | Practice or progression unlocks an ability under defined conditions. | A readable change in ability availability and its effect in play. |
| Resource management | Income and consumption depend on known systems and circumstances. | Explain an unexpected shortage through relevant state or event information. |
| Science fiction equipment | Certain devices require a compatible source of power. | Shared indications of connection, failure and operation. |

These are illustrative rules, not prescriptions. A character may dislike being helped, and a magical plant may have several effects. Decide what makes the rule meaningful and avoid treating every positive interaction as an automatic reward.

## Design shared patterns

When dozens of features rely on the same relationship, don't force every level designer to implement it independently. Work with engineering to define a shared gameplay component or rule interface where appropriate.

A simple pattern record might look like this:

| Field | Example for a powered door |
| --- | --- |
| Purpose | Gate access until a power circuit is restored. |
| Valid states | Unpowered, powered and closed, opening, open, blocked. |
| Player action | Request an interaction with the door. |
| Rule | Opening requires power and a clear path for the door. |
| Signals | Recognizable power indicator, opening behavior and a distinct obstruction response. |
| Exceptions | A manual override may bypass the power condition on designated doors. |
| Ownership | Design owns the behavior requirements, engineering implements and tests shared logic with QA, art and audio define compatible presentation. |

This record is a working example, not an engine-specific architecture. Reuse the rules where they serve the experience and allow authored exceptions that have a recognizable purpose.

Test state combinations early. A door might work in an isolated map but fail when the player restores power while it is obstructed, reloads a checkpoint, or activates a remote switch. Shared logic reduces duplicated implementation work but doesn't remove the need to verify the actual encounter.

## World building and character progression

Narrative can give the rules context. If electricity is scarce, a level might show islands of working technology connected to a particular power source. The player learns about the world by observing which devices operate and understanding why.

Character progression can work in much the same way. A character learns to use a new tool through an encounter, and that capability becomes available in later spaces. Not every ability needs an elaborate story justification, but changes should be compatible with the player's understanding of the character and the game.

Sometimes the design deliberately contradicts a familiar rule. A magical storm could change the behavior of equipment, or an unreliable narrator might misrepresent an event. Establish the new conditions when the experience requires it and let the player learn from the change. See [[Game Design/Frameworks & Models/Emotioneering Model/Thematic Consistency\|Thematic Consistency]] and [[Game Design/Frameworks & Models/DORK Model/Balancing Predictability and Surprise - A Delicate Dance\|Balancing Predictability and Surprise - A Delicate Dance]].

## Testing world logic

Ask a playtester to predict what will happen before they act. Then watch what happens and ask them to explain the result.

If they predict the wrong outcome, investigate the source of their expectation. Did the game teach an inaccurate rule? Did a similar object behave differently? Is the current state unreadable? Did the mechanic simply fail?

| Finding | First step |
| --- | --- |
| Comparable objects behave differently without a meaningful distinction. | Inspect their rule definitions and implementation. |
| Players can't identify which condition changed. | Improve the relevant state signals. |
| A readable exception invalidates a useful strategy everywhere else. | Revisit the scope and purpose of the exception. |
| The story implies a consequence the mechanics never support. | Agree on whether to change the story, the rule or the expectation. |

Use [[Game Design/Frameworks & Models/DORK Model/Building and Maintaining Player Trust\|Building and Maintaining Player Trust]] to examine the expectations involved and [[Game Design/Workbooks & Tools/Production & Maintenance/Design Health Check Workbook\|Design Health Check Workbook]] to record the correction and follow-up test.

A reliable [[Game Design/Camera Movement and Traversal Design/Climbing Mantling and Vaulting\|mantling or vaulting contract]] lets players use familiar surface cues without testing every object from scratch.

The [[Game Design/World Design and Environmental Systems/Systemic Environmental Interactions\|systemic environmental interactions]] and [[Game Design/AI and NPC Behavior Design/AI and World System Integration\|AI and world integration]] chapters explore shared rules and intentional exceptions.

## Document exceptions to a reusable rule

A fictional adventure game allows a player to burn dry vines. A wet vine doesn't burn, and a decorative vine never reacts. The player has no way to distinguish the latter two.

The first exception could be a meaningful state. The second could be a production limitation. They look like the same failure to someone playing.

| Object | Rule | Necessary cue |
|---|---|---|
| Dry vine | Can ignite | Dry surface and established interaction shape |
| Wet vine | Cannot ignite until dry | Water or dampness |
| Decorative vegetation | No supported interaction | Distinct visual language or inaccessible placement |

When the interaction appears in several levels, keep the rule and meaningful exceptions in a shared specification. If an asset can't support the rule, decide whether to change its presentation, add the behavior, or remove it from the player's reach.

> [!warning] Don't rely on undocumented exceptions
> A puzzle that works only because a prop ignores the game's usual rules may teach the player to distrust similar props elsewhere.

Use [[Game Design/Core Mechanics and Systems Design/Mechanic Specifications and System Validation#Copy-ready mechanic contract\|the mechanic contract]] for the rule, and [[Game Design/Frameworks & Models/SSM Framework/SSM Framework#Keep the actual world state and the player's belief separate\|the state and belief comparison]] to test whether the exception makes sense to the player.


## Test an exception against the rule, not the asset name

A fictional adventure game permits dry vines to ignite. Wet vines do not ignite, but become eligible when they dry. A decorative imitation does not belong to the interactive vine family.

A useful regression fixture describes the actual object properties rather than its name or appearance.

| Object family | State | Expected ignition |
|---|---|---|
| Interactive vine | Dry | Allowed |
| Interactive vine | Wet | Rejected |
| Decorative imitation | Dry | Rejected |
| Decorative imitation | Wet | Rejected |

For this isolated example, assume a valid ignition tool and no other restrictions. A drying event changes the eligibility of a wet interactive vine, not its family. It does not make a decorative imitation interactive.

Test the state transition and the same rule in a second level. If an interactive vine is rejected despite being dry, inspect its authored data and runtime state before adding a local exception. If the decorative imitation looks identical to the interactive vine, the mechanic may be functioning correctly while the presentation teaches an incorrect expectation.

Use [[Game Design/Frameworks & Models/DORK Model/Creating and Maintaining Consistent Visual Language|visual language]] for the distinction players perceive and [[Game Design/Design Tooling and Data-Driven Design/Design Test Fixtures and Regression Checks|regression fixtures]] for reusable rule verification. Consistency is about the relationship between conditions and consequences, not forcing every object to support every action.
