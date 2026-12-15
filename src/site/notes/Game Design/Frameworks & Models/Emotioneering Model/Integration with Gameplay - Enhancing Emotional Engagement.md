---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/emotioneering-model/integration-with-gameplay-enhancing-emotional-engagement/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This is Crafting Play's applied emotional design guidance. It draws on game design frameworks and research but isn't a list of Freeman's original Emotioneering techniques.

You can make a room look frightening, fill it with disturbing sounds and put a monster at the end of it. But if the player can defeat that monster by holding down a button, the room may turn into an ordinary combat encounter.

That isn't automatically a bad experience. It just may not be the one you wanted.

Start with what the player is doing and why it matters. Emotional design works through the conditions created by gameplay as much as through the way those conditions are presented. Use [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|the Player Fantasy Motivation Framework]] to connect the role or experience players seek to the situations in which those feelings might occur.

## Connecting the objective to the activity

The [[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|MDA Framework]] describes how rules and mechanics give rise to patterns of play and contribute to the player's experience. The [[Game Design/Frameworks & Models/AGE Framework/AGE framework\|AGE framework]] helps trace actions, rules, gameplay, goals and experience. Use them to turn an emotional objective into something you can prototype.

**Dread**

- **Gameplay condition:** A threat may be nearby, but its exact location is uncertain.
- **Player activity:** Listen, investigate or avoid a route.
- **Possible failure:** The player can't distinguish the threat from unrelated ambient sounds.

**Relief**

- **Gameplay condition:** A credible threat has ended or become manageable.
- **Player activity:** Reach shelter, reassess resources and regroup.
- **Possible failure:** The supposed safe space doesn't communicate that the situation changed.

**Pride**

- **Gameplay condition:** The player has a chance to overcome a demanding challenge.
- **Player activity:** Practice, adapt and make effective decisions.
- **Possible failure:** Success depends on an unexplained random outcome.

**Attachment**

- **Gameplay condition:** A relationship has meaning through play.
- **Player activity:** Help, cooperate, disagree or share an experience.
- **Possible failure:** The character's actions don't reflect the relationship described by the story.

**Regret**

- **Gameplay condition:** A decision had a consequence the player didn't want.
- **Player activity:** Consider alternatives and respond to the outcome.
- **Possible failure:** The game forced the decision while pretending there was a choice.

Treat each connection as a hypothesis, not a guaranteed emotional trigger. Some players find stealth relaxing because they enjoy planning. Others find it stressful because they don't know how the detection rules work.

See [[Game Design/Frameworks & Models/Emotioneering Model/Identifying Core Emotions\|Identifying Core Emotions]] and [[Game Design/Frameworks & Models/Emotioneering Model/Defining Emotional Objectives in Game Design\|Defining Emotional Objectives in Game Design]] for deciding what you want to investigate.

## A worked example: getting past a threat

Imagine a survival horror expedition in a station with a creature moving between rooms. The player has a flashlight, a noisy tool and limited supplies.

The goal is to reach the power switch. The intended experience is growing tension as the player approaches the switch, then relief after returning to safety.

Start with a small number of rules.

- The creature responds to particular sounds and movement.
- The player can create a distraction, retreat to a different route or hide.
- The power switch makes a noticeable sound and changes which doors can open.
- The player's shelter has a recognizable safety state.

Now the player has reasons to care about the sound of their own actions, the position of the creature and the consequences of operating the switch. The flashlight, level geometry, AI behavior and power system all contribute to that situation.

If players ignore the creature and sprint past it every time, investigate movement, detection and encounter layout before increasing the volume of the soundtrack. If they never arrive at the switch because they can't recognize usable routes, investigate clarity before making the creature easier. See [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]].

## Let the player's actions matter

Player decisions can change the conditions of an emotional experience. In the station example, a player who uses a distraction may feel relief after a successful plan, while someone who runs past the threat might feel exhilaration or anxiety. The game doesn't need two different cutscenes to support those experiences.

Narrative choices can work similarly. Someone might return to help a companion, choose a safer route or leave the situation unresolved. What matters is whether those actions have recognizable meaning in context.

Adaptation can be systemic or authored. An AI search state, a change in a relationship or a different route through a level can all respond to player actions. Avoid promising that every decision produces a new story branch. See [[Game Design/Frameworks & Models/Emotioneering Model/Prioritizing Player Agency\|Prioritizing Player Agency]] and [[Game Design/Frameworks & Models/DORK Model/Narrative Branching\|Narrative Branching]] for the scope of those decisions.

## Examples from games

### Alien: Isolation (Creative Assembly)

The player has limited ways to deal with the alien and must often evade or distract it. Its behavior, environmental layout, sound and limited defensive capabilities work together to give the player a reason to be uncertain about taking a route.

Alistair Hope's GDC talk [*Building Fear in Alien: Isolation*](https://www.gdcvault.com/play/1021852/Building-Fear-in-Aliens) describes the team's goal of making a single alien a meaningful threat to a less powerful player. Simon Ridge and Tobias Kleanthous also describe the creature's systemic AI and animation in their 2014 development article.

Study how the creature's presence changes the value of ordinary actions such as moving through a corridor. This doesn't mean the AI learns every individual player's strategies or that fear stays constant. Familiarity, available resources and the player's understanding of the rules all change the experience.

### Journey (thatgamecompany)

Movement, the scale of the environment, visual and musical cues, and encounters with another traveler create opportunities for wonder and companionship. The player can participate in a shared journey without relying on a conventional conversation system.

Study how the other traveler can become meaningful through shared movement and communication. A relationship doesn't need an elaborate relationship meter to matter.

### Spec Ops: The Line (Yager Development)

The game puts familiar third-person shooter actions into a story that questions the meaning and consequences of those actions. Some decisions are offered to the player, while other events are required to progress.

That distinction matters. The emotional conflict may come from being asked to participate in a disturbing event, not necessarily from having a genuine opportunity to avoid it. Don't describe every authored action as a branching moral choice or assume every player feels guilt. See [[Game Design/Genre Dissection/The Convention Subversion Framework\|The Convention Subversion Framework]].

## Reviewing the integration

| Design question | Work to investigate |
| --- | --- |
| Do the mechanics support the experience? | Test the actual activity without relying on final presentation. |
| Can the player understand what changed? | Review action feedback, environmental signals and the available responses. |
| Can alternate approaches break the intended sequence? | Test retries, missed cues, different routes and unexpected strategies. |
| Do presentation and story support or deliberately contrast the activity? | Review the moment with the relevant disciplines. |
| Does the transition serve the experience? | Provide an understandable change of state, including abrupt changes when appropriate. |

See [[Game Design/Frameworks & Models/Emotioneering Model/Consistency Across Design Elements - Crafting a Cohesive Emotional Experience\|Consistency Across Design Elements - Crafting a Cohesive Emotional Experience]] and [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Journey Mapping\|Emotional Journey Mapping]] for examining the same encounter across disciplines and over time. Use [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|Defining Success Metrics]] to compare observed actions and reported experience with the original objective.

## Find where the feeling comes from

Jonathan Frome's [2007 model](https://dl.digra.org/index.php/dl/article/view/325) distinguishes observable aspects of the game from aspects experienced through acting in it. He considers four kinds of emotional inputs: the sensory or simulated environment, the events and people in the story, success or failure in the game, and the game as a designed work. His model is descriptive and focuses on individual single-player experiences.

Consider a character crossing a collapsing bridge in a fictional rescue game.

| What the player observes | What the player can act on |
| --- | --- |
| The bridge buckles and sounds unstable. | Keep their footing while moving across it. |
| The injured survivor asks them not to leave. | Turn back and help the survivor. |
| Another rescue attempt fails. | Choose a safer route and succeed on a second attempt. |
| The scene uses a striking composition. | Explore the way the system lets them stage or resolve the situation. |

These are our examples of possible sources of a response, not a reproduction of Frome's taxonomy or evidence that the player will feel a specific emotion. If the player says they were afraid, ask what they were afraid of losing. Fear of a missed jump and concern about the survivor are different problems for design.

Use [[Game Design/Core Mechanics and Systems Design/Emotional and Functional Challenge\|emotional and functional challenge]] to decide whether the activity itself should be demanding or whether it needs to leave room for interpretation.

## Put the emotional choice in the player's hands

In a fictional rescue encounter, a companion is injured and asks for help. The objective is to make the player feel responsible for their safety. In the first version, a cutscene shows the player character lifting the companion. In the second, the player decides when to leave cover, how to reach the companion and whether to spend a limited resource on protection.

```mermaid
flowchart TD
    A["Companion requests help"] --> B["Player chooses approach"]
    B --> C["Rescue attempt"]
    C --> D["Companion responds"]
```

The second version offers responsibility through action, but it can fail for ordinary mechanical reasons. If the player can't tell how to initiate the rescue, the encounter may produce annoyance at the controls rather than concern for the companion.

Keep the character's request and the result comparable when testing the two versions. Record what the player did, what they believed was at risk and what they felt. If the playable version strengthens engagement but repeatedly creates input confusion, investigate the interaction rather than removing the decision immediately.

See [[Game Design/Game UX UI and Accessibility Design/Player Interaction Design\|player interaction design]] for the rescue interaction and [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Journey Mapping\|emotional journey mapping]] for the moments before and after it.


## Compare consequences without changing the presentation

Imagine a fictional expedition in which the player can divert power to a beacon or retain it for equipment. Both prototype versions use the same character dialogue, lighting, sounds and interaction duration.

| Version | Beacon choice | Equipment choice |
|---|---|---|
| A: presentation only | Beacon animation plays; power remains unchanged | Equipment remains available |
| B: persistent trade-off | Beacon activates and consumes one power cell | Cell remains available and beacon stays inactive |

Assume one cell at the start, and no other power source during the comparison. In version B the two outcomes are mutually exclusive. In version A the apparent expenditure has no mechanical cost. A player may reasonably interpret those versions differently even if the scene looks identical.

The first version might be appropriate if the beacon is meant to be expressive rather than costly. The second might support responsibility or uncertainty about priorities. Neither guarantees that feeling.

During testing, ask what the player believed they were committing to, what actually changed and why it mattered. If the reported concern disappears when the consequence is removed, that supports further investigation of the trade-off. It does not establish that presentation has no contribution.

Use [[Game Design/Frameworks & Models/Emotioneering Model/Defining Emotional Objectives in Game Design|emotional objectives]] to state the intended experience and [[Game Design/Frameworks & Models/Emotioneering Model/Prioritizing Player Agency|player agency]] to examine which consequences the player can influence.

## Further reading

- Hunicke, Robin, Marc LeBlanc and Robert Zubek. [*MDA: A Formal Approach to Game Design and Game Research*](https://aaai.org/papers/ws04-04-001-mda-a-formal-approach-to-game-design-and-game-research/). AAAI Workshop on Challenges in Game AI, 2004.
- Frome, Jonathan. [*Eight Ways Videogames Generate Emotion*](https://dl.digra.org/index.php/dl/article/view/325). DiGRA, 2007.
- Hope, Alistair. [*Building Fear in Alien: Isolation*](https://www.gdcvault.com/play/1021852/Building-Fear-in-Aliens). Game Developers Conference, 2015.
- Ridge, Simon and Tobias Kleanthous. [*How Creative Assembly Brought an Iconic Monster to Life in Alien: Isolation*](https://blog.playstation.com/archive/2014/10/07/creative-assembly-brought-iconic-monster-life-alien-isolation). PlayStation Blog, 2014.
