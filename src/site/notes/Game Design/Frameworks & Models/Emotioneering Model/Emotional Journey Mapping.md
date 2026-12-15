---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/emotioneering-model/emotional-journey-mapping/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This is Crafting Play's working method for planning and evaluating emotional experiences in games, informed by emotional design research. It isn't a formal set of Freeman's original Emotioneering techniques.

A journey map gives the team a way to see how a player's experience might change through a sequence of play. It describes the moments we want to create, what the player is doing and why a particular feeling might arise.

This is different from writing a story outline. A story outline might say that the player's companion disappears halfway through a chapter. A journey map asks what the player knew about the companion before that happened, what the player was doing when they disappeared, what they can do next, and whether the situation has the intended effect.

It works for narrative, combat, puzzles and systems. Start with a small part of the game, like a single encounter or the first ten minutes of play, before trying to map the whole experience. A journey map can also help when two systems compete for the player's attention. The [[Game Design/Genre Dissection/The Hybridization Collision Matrix\|Hybridization Collision Matrix]] examines those interaction conflicts at the system level.

## Planning the journey

Begin with the [[Game Design/Frameworks & Models/Emotioneering Model/Defining Emotional Objectives in Game Design\|emotional objectives]]. Decide what matters about the experience, rather than picking an emotion because it sounds interesting. A horror game might aim for dread, fear and relief, while an adventure game might emphasize curiosity, discovery and pride.

Think about these separately:

- **Emotional quality:** What feeling are we targeting? For example, fear, relief or curiosity.
- **Intensity:** How strong do we want that feeling to be? An informal low-to-high scale can help the design discussion, but doesn't quantify actual emotion.
- **Duration:** How long does the situation need to last for the intended experience to arise?
- **Context:** What does the player know, want and care about before the moment happens?
- **Agency:** What can the player do about it?

A high-intensity experience isn't necessarily unpleasant, and a quiet one isn't necessarily positive. An intense victory and an intense defeat have very different meanings. Don't use one vertical line on a chart to represent every property of an emotional experience. If you draw a curve, label what it represents and whether it's a design target or collected evidence.

See [[Game Design/Frameworks & Models/Emotioneering Model/Primary and Secondary Emotions\|Primary and Secondary Emotions]] for the limitations of treating emotion labels as fixed categories.

## A worked example: returning from an expedition

Suppose you're building a survival adventure. The player and a companion explore a maintenance station, restore power and try to escape. Here's a possible journey map for the first prototype.

| Moment | Player action and context | Intended experience |
| --- | --- | --- |
| Arrival | Enters with a companion and sees a powerless station. | Curiosity, mild unease. |
| Investigation | Follows a damaged power cable into an unfamiliar room. | Dread building. |
| First threat | Hears the creature, decides whether to hide or run. | Fear and urgency. |
| Temporary safety | Restores power and reaches a secure room. | Relief, increased confidence. |
| Separation | Realizes the companion isn't with them. | Concern and uncertainty. |
| Reunion or escape | Chooses whether to search, then acts on the decision. | Attachment, regret or satisfaction depending on the outcome. |

| Moment | Design requirement | Risk to investigate |
| --- | --- | --- |
| Arrival | Establish the destination and give the player a reason to explore. | Aimless wandering because the goal isn't clear. |
| Investigation | Indicate evidence of danger without revealing everything. | Player mistakes the warning for an irrelevant ambient sound. |
| First threat | Communicate useful choices and make responses reliable. | Frustration from an unreadable or unavoidable threat. |
| Temporary safety | Give the player a readable change of state and time to regroup. | Player still believes the creature can reach them. |
| Separation | Establish the relationship before separation and provide clues. | The player doesn't notice the absence or sees it as a bug. |
| Reunion or escape | Make the consequences understandable and account for alternatives. | The choice feels forced or its result feels arbitrary. |

This is a target map. It says what we want to happen, not what will happen. It gives level design, narrative, gameplay, audio and art requirements they can actually work with.

The expedition target map has a possible sequence of authored opportunities. These labels are intended experiences, not measurements of emotion.

```mermaid
flowchart TD
    A["Arrival: curiosity"] --> B["Investigation: unease"]
    B --> C["Threat: urgency"]
    C --> D["Safety: relief"]
    D --> E["Separation: concern"]
    E --> F["Choose to search or escape"]
```

## Player-driven journeys

A single line through a story won't cover every possible playthrough. Players can take a different route, skip a conversation, retry an encounter or spend twenty minutes exploring something you thought would take two.

Start with the likely route, then map alternatives that could change the experience in meaningful ways. In the expedition example, consider these scenarios:

| Alternate experience | What needs attention |
| --- | --- |
| The player finds the threat early. | Can the game support fear before the intended setup is complete? |
| The player avoids the creature entirely. | Does restoring power still feel meaningful? |
| The player repeatedly fails the encounter. | Are they gaining skill, becoming frustrated or simply losing interest? |
| The player leaves the station and returns later. | Can they recall why the companion matters and what the current situation is? |

Map repeatable emotional patterns as well as major narrative beats. A good combat encounter may repeatedly offer anticipation, pressure, an opportunity to act and a moment of resolution. The exact timing and result are determined partly by the player.

See [[Game Design/Frameworks & Models/DORK Model/Narrative Branching\|Narrative Branching]] for authored alternatives, and [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Pacing - Crafting Dynamic Player Experiences\|Emotional Pacing - Crafting Dynamic Player Experiences]] for controlling the conditions and rhythm around those alternatives.

## Examples from games

These are useful interpretations of observable design, not claims about the studios' internal journey maps or universal player reactions.

| Game | What to study |
| --- | --- |
| The Last of Us | How dangerous encounters and quieter character moments change what the player has to attend to. |
| Red Dead Redemption 2 | How the excitement of action can contrast with quieter activities, changing relationships and loss. |
| Life is Strange | How the player's choices, knowledge and relationships can affect the meaning of later events. |
| Journey | How isolation, travel, changes in environment and encounters with other players create different opportunities for connection. |

Transitions don't always need to be gradual. A sudden surprise or uncomfortable contrast can serve the experience. The question is whether the change makes sense in the context of play.

## Testing and maintaining the map

Create a separate observed map after playtesting. Don't edit the target map to make it look as though the intended experience happened.

Record the situations the player encountered, skipped or repeated. Ask them to describe how particular moments felt and why. They might describe the temporary safe room as frustrating because they didn't know how to progress. If the team only records the fact that the player reached it, it could miss the problem.

Compare the reported experience with the planned experience. A different emotion can still be desirable if it serves the game. Investigate the cause of unwanted differences before changing the content.

Keep the map manageable. Update it when the encounter changes, assign responsibilities to the relevant disciplines and verify major transitions as part of the next playtest. See [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|Defining Success Metrics]] for how to track the evidence.

## Include the time between playable moments

Gordon Calleja's [*Emotional involvement in digital games*](https://www.inderscience.com/info/e_inarticle.php?artid=37767) (2011, section 2) describes immediate involvement and longer-term involvement as two phases of his Player Involvement Model. A player can think about a game while not playing. A journey map that only tracks tension from the first minute of a mission to its final minute may miss why the player wants to return.

In the expedition example, record what the player expects to find when they leave camp, what remains unresolved when they return and what they might want to do next. In a session study, ask what they remember without showing the previous map first. In a follow-up, ask what they were considering before coming back. Don't treat returning as proof that the planned experience occurred. A friend might have invited them, or they might simply want to finish an objective.

See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|player fantasy and motivation]] for relating the activities to the broader experience.

## Map different routes through the same encounter

In the station expedition, the companion's absence doesn't mean the player will choose to search. A player may leave because they believe the creature is still nearby, or because they believe the companion will follow automatically. Model the alternatives before deciding which experience needs a change.

```mermaid
flowchart TD
    A["Companion<br/>absent"] --> B{"Response?"}
    B -->|Search| C["Face threat<br/>again"]
    B -->|Leave| D["Reach refuge<br/>alone"]
    C --> E["Discover<br/>outcome"]
    D --> E
```

The end state of the map is a point of understanding, not necessarily the same story outcome. The player who searches might discover the companion has already escaped. The player who leaves might discover the companion never arrived. Both need evidence that explains what actually occurred.

### Compare the target with a playtest

Here are fictional observations from two playthroughs of the encounter. They illustrate how to document an observed map, not results from a real study.

| Beat | Target | Player A | Player B |
|---|---|---|---|
| Safe room | Relief | Stops, checks inventory, reports relief | Keeps moving, thinks the threat still follows |
| Separation | Concern | Notices absence, turns back | Leaves, assumes companion is following |
| Resolution | Understand outcome | Finds companion, reports satisfaction | Is surprised by empty refuge |

Don't average these into an intensity score. Player B didn't understand the situation at either transition. Investigate the safe room and companion state before changing the narrative outcome. Player A's report tells you what mattered in that particular playthrough, not that the design works for everyone.

### Copy-ready journey map

Record the route actually experienced and keep separate notes for the intended map. If a beat is skipped, mark it as skipped instead of filling in a guessed emotional reaction.

```text
Journey map
- Encounter and build:
- Starting knowledge and goal:
- Beat or state:
- Intended experience:
- Available decisions:
- Required information and cues:
- Observed action:
- Player's own account:
- Alternative interpretation:
- Next design question:
```

> [!tip] Map at the scale of a decision
> Avoid assigning emotional targets to every second of an encounter. Mark the points where information, stakes, available actions or consequences change.

Use [[Game Design/Frameworks & Models/Emotioneering Model/Defining Emotional Objectives in Game Design#Copy-ready emotional objective card\|the emotional objective card]] to define an individual moment, then place it into the journey.


## Map the knowledge carried between encounters

Imagine a fictional expedition with two optional routes to a shared refuge. One passes a damaged radio that explains why a rescue team is late. The other bypasses it. Both routes arrive at the same refuge, but the player's understanding of the situation may differ.

| Prior event | Information available at arrival | Opportunity to investigate |
|---|---|---|
| Radio investigated | Rescue team encountered a problem | Concern about the missing team |
| Radio bypassed | Rescue team is absent, reason unknown | Curiosity about the absence |
| Player returns after a break | Previously learned information may be forgotten | Reorientation before the next decision |

The shared scene needs to communicate enough information for its mandatory next action. It does not necessarily need to eliminate every difference in interpretation. Preserve differences that serve the intended experience and resolve differences that prevent meaningful participation.

Record information exposure separately from comprehension. A triggered radio message is evidence that the game played a message, not that the player heard or understood it. During a playtest, ask what the player expects to find before entering the refuge and compare that expectation with their actual route.

Use [[Game Design/Frameworks & Models/Emotioneering Model/Crafting and Navigating Player Expectations|player expectations]] to examine what the player brings into a moment and [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics|success metrics]] to record the resulting evidence.

## Further reading

- Frome, Jonathan. [*Eight Ways Videogames Generate Emotion*](https://dl.digra.org/index.php/dl/article/view/325). DiGRA, 2007.
- Cole, Tom, Paul Cairns and Marco Gillies. [*Emotional and Functional Challenge in Core and Avant-garde Games*](https://research.uca.ac.uk/4117/). CHI PLAY, 2015.

## Map a decision that players can skip

A player can investigate an optional distress signal before entering a shelter. The investigation might create concern for a missing character; skipping it might preserve uncertainty about the shelter's occupants.

Create two intended journey records rather than assuming every player experiences the same emotional beat. The shared shelter scene must still communicate any information necessary for the next mandatory decision.

Record whether players encountered the signal, what they inferred and how they interpreted the shelter. If the optional beat is missed, don't substitute an imagined emotional response. If the later scene only works after the signal, the content may not actually be optional.

See [[Game Design/Narrative and Quest Design/Consequences Without Branching|consequences without branching]] and [[Game Design/Level and Encounter Design/Critical Paths and Optional Exploration|optional exploration]].
