---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/ssm-framework/ssm-framework/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This page explains Thomas Grip's published #SSM framework and applies it to design diagnosis, narrative and adaptive gameplay.

A player walks up to a door, sees a handle, presses interact, and nothing happens. Is the door locked? Is it decorative? Did the input fail? The game knows exactly what happened. The player doesn't. [[Game Design/Core Mechanics and Systems Design/Mechanics Rules and Game State\|Mechanics, rules and game state]] explains how to model the conditions that determine what the door does.

Thomas Grip of Frictional Games introduced the System, Story and Mental Model (SSM) framework in his 2017 article [*The SSM Framework of Game Design*](https://frictionalgames.com/2017-05-the-ssm-framework-of-game-design/). It's a way to separate what a game actually does from what the player thinks it does. Grip builds on the [[Game Design/Frameworks & Models/MDA Framework/MDA Framework\|MDA Framework]], particularly its distinction between mechanics and dynamics, but makes the player's interpretation a separate space.

| Space | What belongs here | Door example |
|---|---|---|
| System | Abstract simulation, mechanics and resulting behavior | The door has a locked state and an interaction rule. |
| Story | The way the game presents and contextualizes the simulation | The door has a handle, keyhole, lock sound and worn paint. |
| Mental Model | The player's understanding and expectations | The player believes the door can be opened with a key. |

Story in SSM means more than plot. It includes what players see and hear, and the context those signals create. And a mental model isn't necessarily correct. Players may supply explanations the designers never intended.

## Use this model for a specific question

**Design question:** Does the player's understanding match the rule that actually governs the situation?

**Practical approach:** Record the authoritative state, available presentation and the player's prediction separately. Change the signal while preserving the rule if you suspect a communication problem.

**Limit:** A correct outcome does not establish that the player understood the rule.

For the next practical step, see [[Game Design/Core Mechanics and Systems Design/Player Learning and Mental Models|Player Learning and Mental Models]]. This short review method is a Crafting Play application, not an additional component of the published model.

### Distinguish what is true, visible and believed

Use the original Floodline Rescue junction, where both routes are passable. In one hypothetical test, the player says the bridge is unusable, yet crosses successfully after following another character. In another, the player correctly predicts that the bridge is available but chooses the lift.

The first outcome does not establish understanding just because traversal succeeds. The second does not establish misunderstanding just because the bridge was not selected.

Record the authoritative route state, the information available before the choice, the player's prediction and the observed result. A prediction collected after the outcome cannot establish what the player understood beforehand. In a later unfamiliar location, test whether the same rule is recognized without coaching.

[[Game Design/Frameworks & Models/Clarity Framework/Clarity Model|Clarity]] helps establish a reusable signal pattern. SSM helps investigate the relationship between the simulation, its presentation and the player's interpretation. This diagnostic record is a Crafting Play application, not a fourth space in Grip's model.

## 1. System

### 1.1 Mechanics

In the System space, mechanics describe functional operations and rules without requiring any particular fiction or presentation. A platformer might have a rule that jumping sets vertical velocity, landing resets jump availability, and touching a pickup increases a counter.

These rules establish what can happen, under what conditions, and what changes as a result. A pickup might be a coin, a gem or medicine in the finished game. From a purely systemic standpoint, those objects could use the same operation.

Don't confuse an input with the mechanic. The player presses a button. The movement system accepts or rejects a jump request based on state. That's where you start when inspecting a control problem.

### 1.2 Dynamics

Dynamics are what happens when the system's rules interact over time. In that platformer, players may discover that they can bounce off enemies to cross wider gaps, or use moving platforms to avoid a dangerous enemy.

The mechanic provides a possibility. The behavior arises when that possibility meets an encounter, a player decision or another rule. Designers can encourage desired dynamics through constraints and level layouts, but they don't control every combination. [[Game Design/Frameworks & Models/RMDA Framework/RMDA Framework\|RMDA Framework]] provides another vocabulary for identifying and working with these interactions.

## 2. Story

### 2.1 Mise-en-scène

Grip borrows a term from filmmaking for the lower layer of Story space. Mise-en-scène, as used in SSM, covers the presentation the player can perceive, including geometry, lighting, character appearance, animations, text and sound.

A fire hazard in a platformer could be represented as glowing coals, a jet of flame, or an abstract red tile. The simulation may use the same collision rule. The presentation changes what the player expects. Glowing coals suggest heat, while a red tile may only make sense after a tutorial establishes the convention.

This isn't just about making the game look good. When a platform looks solid, players expect to stand on it. When an enemy sounds close, they may plan around an approaching threat. [[Game Design/Frameworks & Models/DORK Model/Creating and Maintaining Consistent Visual Language\|Creating and Maintaining Consistent Visual Language]] covers the design of repeatable visual cues.

### 2.2 Drama

Drama is the meaning and relationships that arise from presentation and context. A character walking away is an animation. A friend refusing to help after an argument carries a different meaning. The player may use that relationship to decide what to do next.

Story space can be relatively thin, as in an abstract puzzle game, or extensive, as in a narrative adventure. Neither is inherently better. For an action-oriented game, a clear goal and believable reactions may be enough. For a narrative-driven game, players may need to understand a character's motives and the stakes behind a choice.

## 3. Mental Model

### 3.1 Affordances

Grip uses affordances to refer to possibilities the player attributes to an object. In broader design and perception literature, an affordance is an action possibility relative to the actor, while a perceived affordance is what someone believes they can do. A signifier is a cue that suggests an interaction.

| Situation | Actual possibility | What the player may infer |
|---|---|---|
| Door with a handle | Can open it if unlocked | Pulling the handle should open it |
| Similar-looking decorative door | Cannot interact | The door should behave like the earlier door |
| Crate that breaks when hit | Can destroy it | Perhaps other wooden objects will break too |

The player can't inspect a collision component or event graph. They build expectations from what they can observe. If the decorative door uses exactly the same visual language as a functional one, it may create a plausible but wrong expectation. [[Game Design/Frameworks & Models/DORK Model/Consistent World Logic - Nurturing Player Engagement\|Consistent World Logic - Nurturing Player Engagement]] connects this issue to dependable rules.

### 3.2 Schemas

A schema is an organized pattern of knowledge about a situation. A player who recognizes a boss winding up an attack may expect danger, a dodge window and a recovery opportunity. They don't need to consciously reconstruct the whole rule set every time.

Schemas can come from real-world knowledge, earlier games and earlier encounters in the current game. This is a major reason two players may interpret the same cue differently. An experienced RPG player might recognize a colored ring as a dangerous area while someone new to the genre sees it as decoration.

A player can also invent an explanation that doesn't exist in either the System or Story space. Grip explicitly allows for this. For example, a player might believe a creature is stalking them because items they've left behind keep disappearing, even though the system simply despawns old objects.

## 4. Interaction of Spaces

### 4.1 System Space

The simulation accepts input, evaluates rules and generates state changes. Think of an explosion. The implementation detects a hit on a vulnerable object, reduces its health and changes its state to destroyed once the relevant threshold is reached.

The system produces information the presentation can use. It doesn't have to simulate every real-world detail. A damage event, position and direction may be enough for the relevant effect.

### 4.2 Story Space

Presentation gives that abstract event context. The object looks like a fuel barrel, flames spread, a sound plays, debris scatters and nearby characters react. Those signals communicate what happened.

Some outputs are more informative than others. A loud explosion establishes something happened, but it may not tell the player whether they caused it or how far its damage extends. Use [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] to inspect the timing, priority and readability of those signals.

### 4.3 Mental Model Space

The player perceives some of the signals, connects them to prior knowledge and forms an explanation. They may learn that shooting barrels causes explosions. They may also infer that any metal container is explosive, even when the simulation only supports a particular barrel type.

A designer can't directly set someone's mental model. Inspect what they're looking at, what they do next, what they predict, and how they describe their understanding.

### 4.4 Dynamic Loop of Interaction

The player's interpretation influences the next action. That action changes the simulation and produces further evidence. The three spaces interact throughout play, rather than forming a one-way pipeline that ends once the game displays a result.

The barrel example illustrates the loop among the three spaces. The same system event can lead to different mental models in different players.

```mermaid
flowchart TD
    I["Player input"] --> S["System: damage resolved"]
    S --> T["Story: barrel explodes"]
    T --> M["Mental model: barrels explode"]
    M --> N["Plan the next action"]
    N --> I
```

## 5. Application to Game Loop

Grip illustrates the loop using a player shooting an explosive barrel. The following trace turns that idea into a debugging exercise.

| Step | Space | Event |
|---|---|---|
| 1 | Player and input | Player aims at a barrel and fires. |
| 2 | System | Projectile intersects the barrel and damage changes its state. |
| 3 | Story | Explosion effects and a sound communicate the event. |
| 4 | Mental Model | Player identifies a connection between the shot and explosion. |
| 5 | Mental Model | Player predicts that other similar barrels will explode. |
| 6 | Player and input | Player attempts to use a second barrel against enemies. |

### 5.1 User Input and System Space

Check whether the input request arrived, whether the current state allows the requested action and whether the correct object was hit. An input event by itself doesn't guarantee an attack occurred.

### 5.2 Abstract Data and Story Space

Verify that the presentation represents the actual event. An explosion effect without a corresponding damage event may be intentional scenery or a bug. If it's scenery, consider how the player will distinguish it from an interactive threat.

### 5.3 Player's Mental Model

Ask players to predict the behavior of another barrel before they shoot. Their answer reveals more than a question like "Did you understand the mechanic?" An incorrect prediction can still make sense given what the game has taught them.

### 5.4 Decision-Making and Input

A useful mental model lets a player plan. Someone who expects barrels to explode might lure enemies near one and take a single well-timed shot. Grip develops planning as an important design concept in his follow-up article *Planning: The Core Reason Why Gameplay Feels Good* (2017).

### 5.5 Significance of the Loop

The loop gives us a way to trace agency and engagement. If the player can form a reasonable plan and act on it, the resulting feedback helps them refine their understanding. Different players can reach different plans from the same set of possibilities. New rules and surprises may require them to revise their expectations.

[[Game Design/Frameworks & Models/AGE Framework/AGE framework\|AGE framework]] helps trace the action, gameplay activity and experience. SSM focuses the investigation on the relationship between behavior, context and interpretation.

## 6. Example of Mental Model Shift

Grip's original rabbit companion example is particularly useful for narrative-heavy games.

### 6.1 Initial State in Story Space

The rabbit is presented as a small, appealing companion that follows the player. It has an expressive appearance and sounds that are intended to encourage care. The designer hopes the player will protect it.

### 6.2 Discovery in System Space

The companion's collision volume blocks enemy attacks. A player realizes they can position themselves behind it and loot safely while it absorbs incoming attacks.

### 6.3 Shift in Mental Model

The player may start treating the rabbit as equipment rather than a companion. The presentation hasn't necessarily changed. The player's understanding of the system has.

This doesn't mean a player can't care about the character while also considering its tactical value. The design problem arises when the newly discovered behavior undermines the relationship the game is trying to establish.

### 6.4 #SSM Framework Analysis

| Possible change | Space affected | Trade-off |
|---|---|---|
| Let hostile projectiles pass through the companion | System | Prevents shielding, but may conflict with expectations about physical objects |
| Make blocked attacks put the companion at meaningful risk | System and Story | Aligns shielding with responsibility, but can create escort frustration |
| Have the companion flee dangerous positions | System and Story | Supports self-preservation, but adds AI and testing work |
| Establish a story in which the companion is a willing protector | Story | Makes tactical use fit the fiction, if that serves the intended relationship |

Pick the change that serves the experience. If the game is about manipulating tactical pieces, the discovery could be desirable. If it's about caring for a vulnerable animal, the same behavior could undermine the game's premise.

### 6.5 Significance of the Example

This shows why changing dialogue or adding a cinematic isn't always the answer to a narrative problem. If the reward structure contradicts the story, the player learns from the reward structure. Work with narrative, animation and engineering to test the relationship together.

## 7. Emotional Impact in Story Space

### 7.1 Emotional Design Elements

Visual and audio direction, character design, environments, motives, dialogue and story events help establish the context in which players act. A ruined shelter, a character's reaction and a quiet soundtrack may change the meaning of the same interaction.

Plot twists can deliberately disrupt an existing schema. A companion betraying the player may turn familiar behavior into a warning sign. The reveal should follow from the established fiction or invite a reasonable reinterpretation, rather than simply making the game inconsistent.

### 7.2 Player Immersion

Compelling characters and believable environments can help players imagine a world beyond the simulation. That doesn't mean every object needs a full simulation. A convincing suggestion of life can sometimes be more useful than a costly feature nobody notices.

Emotions can influence the player's choices and mental model. A fearful player might interpret a distant sound as a threat and avoid an objectively safe corridor. Another player might investigate it. [[Game Design/Frameworks & Models/Emotioneering Model/Emotioneering Model\|Emotioneering Model]] and [[Game Design/Frameworks & Models/6-11 Framework/6-11 Framework\|6-11 Framework]] offer other approaches to considering emotional intent without claiming a guaranteed response.

## 8. Adaptive Gameplay in System Space

The following sections are Crafting Play applications of SSM, not additional spaces in Grip's framework.

### 8.1 Dynamic Mechanics

Responsive mechanics acknowledge player actions and produce consistent consequences. A torch can set cloth alight, which causes an enemy to leave cover, which opens a route. The player didn't necessarily anticipate that exact combination, but they should be able to understand enough of it to learn from it.

When adjusting mechanics in response to the player, decide what should remain consistent. A dynamic enemy can change tactics without its weapon suddenly breaking an established range rule. Unpredictable situations can be interesting when the player retains the means to reason about them.

### 8.2 Player-Centric Experience

Adaptive difficulty and personalized challenges may help players with different skill levels. They can also undermine a mental model if the game silently alters a rule the player has spent time learning.

Consider reducing the number of enemies in an optional practice encounter rather than silently widening the enemy's attack range in a competitive match. Give players appropriate visibility and control when changes affect their decisions. Clear feedback lets them distinguish learning from changes made by the system.

## Implementing #SSM

Use SSM when a feature technically works but players aren't experiencing it as intended.

### Understand Core Mechanics

- [ ] Identify the operations and state in the System space.
- [ ] Document the rules that govern player actions and consequences.
- [ ] Describe the relevant dynamics and how they emerge from those operations.

### Design Dynamic Mechanics

- [ ] Verify that actions produce the intended state changes.
- [ ] Test combinations of mechanics that might generate unexpected behavior.
- [ ] Decide which behaviors should remain predictable and where variation serves the design.

### Craft Emotional Story Elements

- [ ] Define the relevant mise-en-scène, including visual and audio information.
- [ ] Identify how characters, spaces and atmosphere support the experience hypothesis.
- [ ] Establish the relationships, motives and events that give those actions meaning.

### Ensure Player Immersion

- [ ] Check whether characters, dialogue and environments support a believable interpretation.
- [ ] Identify presentation inconsistencies likely to undermine that interpretation.
- [ ] Review whether story context and aesthetic choices support the same experience.

### Consider Emotional Impact

- [ ] Ask how the emotional context affects player expectations.
- [ ] Observe whether presentation and narrative influence the decisions players make.
- [ ] Compare reported responses with the intended experience without assuming everyone reacts alike.

### Implement Adaptive Gameplay

- [ ] Decide whether responsive or adaptive behavior serves the design.
- [ ] Where appropriate, offer personalized practice and challenge without undermining learned rules.
- [ ] Verify that changes are communicated sufficiently for players to revise their mental model.

### Test and Iterate

- [ ] Observe play and ask players to predict outcomes before showing the actual rule.
- [ ] Identify whether a mismatch arises from simulation, presentation, prior knowledge or their interaction.
- [ ] Change the smallest relevant variable and retest.

### Document and Communicate

- [ ] Record the core mechanics, dynamics, presentation and design intent.
- [ ] Agree on the three-space vocabulary with the relevant disciplines.
- [ ] Use a table or diagram to show how information and interpretation influence the next action.

### Encourage Player Agency

- [ ] Verify that players can make meaningful plans based on available information.
- [ ] Check that choices produce consequences appropriate to the intended gameplay and narrative.
- [ ] Preserve useful discoveries and different approaches that support the experience.

### Iterative Development

- [ ] Revisit the mental model when new mechanics or presentation changes are introduced.
- [ ] Gather feedback from players and the relevant developers at useful milestones.
- [ ] Refine the team's application of SSM as evidence accumulates, without misattributing those changes to Grip.

Example: if three players think a locked door is decorative, test its visual and audio response to attempted interaction before changing the entire level layout. If the system never receives the request, solve that problem with engineering first.

## Floodline Rescue: test the player's prediction

In the [[Game Design/Frameworks & Models/Frameworks and Models#Floodline Rescue\|shared rescue example]], the bridge takes 18 seconds and the lift takes 12 seconds at the cost of a battery. Both are passable when the player arrives with 24 seconds remaining. A tester takes the lift because they think the flooded-looking bridge is blocked.

| SSM space | What we know |
|---|---|
| System | Both routes are navigable. The bridge preserves the battery. |
| Story | The bridge is portrayed as wet and damaged, and the lift has a visible battery socket. |
| Mental model | The tester believes the bridge cannot be crossed. |

Before changing the rules, show the player the junction in a separate test session and ask them to predict which route is usable and why. Don't tell them whether they're right yet. Then let them try their chosen route and observe when their understanding changes.

```mermaid
flowchart TD
    A["Actual route state"] --> B["Perceivable cues"]
    B --> C["Player expectation"]
    C --> D["Route choice"]
    D --> E["Observed result"]
    E --> C
```

Change the presentation to distinguish a damaged but usable bridge from an impassable one. Keep the timer, travel times and costs unchanged. If players now recognize that both routes are possible, you have reason to investigate the original presentation as a cause.

You can have a correct mental model without knowing every number. Knowing the bridge is slower but saves the battery may be enough to plan. [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] helps turn that finding into a repeatable information pattern, while [[Game Design/Game UX UI and Accessibility Design/Game UX Design Practice Exercise\|the game UX practice exercise]] offers a way to test whether players can reason from cues.

## Test a mental model without changing the system

When a player thinks a door opens on a timer rather than as a response to a switch, the system and their mental model disagree. Don't assume the fix is another explanation. Make the relationship observable, then offer a second situation where a timer and switch would predict different results.

The [[Game Design/Core Mechanics and Systems Design/Player Learning and Mental Models\|Relay Workshop exercise]] demonstrates the method with a shared generator. The underlying rules remain stable while the player gets evidence that distinguishes two competing explanations. Howell, Stevens and Eyles' 2014 work on knowledge of game components is a related research approach, not a source of Thomas Grip's SSM framework.

## Keep the actual world state and the player's belief separate

During Floodline Rescue, a player might think that restoring the lift also powers the second door. The underlying system may treat the two devices as separate.

| Record | Example |
|---|---|
| Actual state | Lift powered, second door unpowered |
| Available cue | Indicator beside the lift turns on |
| Inferred belief | The whole station has power |
| Test | Ask the player to predict the door's state before reaching it |

If the player's prediction contradicts the rule, test a more local power indicator without altering the resource cost. See [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication#Communicate an attempt separately from success\|feedback states]] and [[Game Design/Playtesting Iteration and Evidence/Observing Player Behavior#Record a prediction without leading the player\|record a prediction]].

## Apply this lens to a production problem

Compare the actual game state, its presentation and the rule the player believes applies. Try [[Game Design/Core Mechanics and Systems Design/Player Learning and Mental Models#Teach which information is relevant before asking for a prediction\|Teach which information is relevant before asking for a prediction]] for a practical example. Test the result rather than assuming the model predicts it.

## Further Reading

- Grip, Thomas (2017). [*The SSM Framework of Game Design*](https://frictionalgames.com/2017-05-the-ssm-framework-of-game-design/). Frictional Games developer blog.
- Grip, Thomas (2017). [*Mental Models*](https://frictionalgames.com/2017-04-mental-models/). Frictional Games developer blog.
- Grip, Thomas (2017). [*Planning: The Core Reason Why Gameplay Feels Good*](https://frictionalgames.com/2017-05-planning-the-core-reason-why-gameplay-feels-good/). Frictional Games developer blog.
- Norman, Don (2013). [*The Design of Everyday Things*](https://www.hachettebookgroup.com/titles/donald-a-norman/the-design-of-everyday-things/9780465050659/?lens=basic-books), revised and expanded edition.
- Hunicke, Robin, Marc LeBlanc and Robert Zubek (2004). [*MDA: A Formal Approach to Game Design and Game Research*](https://aaai.org/papers/ws04-04-001-mda-a-formal-approach-to-game-design-and-game-research/).
