---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/emotioneering-model/defining-emotional-objectives-in-game-design/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This is a working Crafting Play emotional design guide connected to Emotioneering. It isn't a claim that these are Freeman's original techniques.

An emotional objective describes what you want the player to feel, when you want that experience to occur, and the circumstances that might support it. Write it so the people building the game can use it to make decisions. The [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework\|Player Fantasy Motivation Framework]] helps distinguish an imagined role or experience from an individual feeling you might target during that experience.

"Make the player sad" isn't enough. A more useful objective might be "When the player returns to the safehouse, they should recognize the companion's absence and feel the loss of their relationship." Now level design, narrative, art and audio can work out what needs to change between visits.

## Identifying core emotions and crafting emotional journeys

Start with [[Game Design/Frameworks & Models/Emotioneering Model/Identifying Core Emotions\|Identifying Core Emotions]], then use [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Journey Mapping\|Emotional Journey Mapping]] to see how those objectives develop as the game progresses. Ask what the player brings to each moment, what they do, what the game communicates and how the consequences change the next moment.

In The Last of Us, threat and attachment coexist. Life is Strange illustrates how relationships and choices can give later events emotional weight. Bioshock Infinite offers material for examining how setting, story and repeated imagery shape the meaning of gameplay. These are interpretations for study, not claims about internal design documents.

Use [[Game Design/Frameworks & Models/Emotioneering Model/Forging Emotional Bonds - Player Empathy and Connection\|Forging Emotional Bonds - Player Empathy and Connection]], [[Game Design/Frameworks & Models/Emotioneering Model/Thematic Consistency\|Thematic Consistency]] and [[Game Design/Frameworks & Models/Emotioneering Model/Genre-specific Emotions\|Genre-specific Emotions]] to develop the supporting design.

## A working emotional objective

| Field | Example |
| --- | --- |
| Moment | The first return to a previously safe home. |
| Target | Unease followed by concern for the missing companion. |
| Required context | The player remembers the companion using the space. |
| Player action | Investigate signs of a sudden departure. |
| Signals | An unfamiliar sound, an empty chair and an interrupted routine. |
| Unintended response | Frustration because the player can't locate the objective. |
| Test | Observe exploration, then ask what the player expected and what the changes meant to them. |
| Owner | Level design owns navigation, narrative owns story context, audio and art own their respective signals. |

## Metrics and post-launch assessment

A metric isn't the emotional objective. Completion time, retry count and paths taken tell us something about behavior. Player reports help us understand how those experiences felt.

Celeste is a useful example for considering repeated attempts, mastery and the meaning of failure. A completion time alone doesn't tell you whether someone felt pride or frustration. Hellblade: Senua's Sacrifice offers a way to study audiovisual cues and subjective experience. Oxenfree provides a context for testing dialogue timing, while Stardew Valley illustrates how player goals can develop as new activities become available.

For games with ongoing updates, such as Fortnite, No Man's Sky, Overwatch and League of Legends, behaviors, feedback and player circumstances can change between versions. Treat them as examples of contexts where evaluating reactions over time matters, not evidence that any particular studio used a specific emotion metric or survey method.

Set a benchmark relative to the initial objectives, track unintended responses and revisit changes after release. See [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|Defining Success Metrics]] and [[Game Design/Frameworks & Models/Emotioneering Model/Post-Launch Assessment\|Post-Launch Assessment]].

## Consistency, pacing and team ownership

Give emotionally demanding moments space. Final Fantasy X offers examples of emotional shifts across a longer narrative, while Journey to the Savage Planet uses humor and discovery to shape its tone. Players may interpret emotional archetypes or humor differently depending on cultural context.

Use mechanics as well as presentation. Hollow Knight is useful for studying how exploration, tension, isolation and relief can change across interconnected areas. Minecraft is useful for looking at how consistent visual language and rules give players room to find their own meaning through play. Neither example establishes how the original studio documented or revised emotional objectives.

Write the objective into the feature or encounter brief. Assign ownership for the relevant work, build a prototype and use feedback to revise it. See [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Pacing - Crafting Dynamic Player Experiences\|Emotional Pacing - Crafting Dynamic Player Experiences]] for placing changes in emotional intensity across the game.

## Turn an emotional objective into a production brief

An objective should give the team enough information to act without prescribing every asset. Suppose your target for a rescue encounter is concern for a survivor, followed by relief when they reach safety.

Write the brief around the experience rather than a shopping list of effects.

| Requirement | What the team needs to know |
|---|---|
| Trigger | The player finds the injured survivor before the route decision. |
| Stakes | The survivor may not reach refuge in time without help. |
| Agency | The player chooses how to evacuate them. |
| Resolution | Safety is confirmed only after the survivor arrives. |
| Non-goal | Don't use an unavoidable loss to force the intended response. |
| Evidence | Players can explain the stakes, and describe the outcome in their own words. |

The level designer can arrange the junction, the AI designer can define survivor behavior, and art and audio can support readable threat and relief cues. Engineering needs the expected state transitions and interruption rules. None of them need to be told that the player will feel relief at precisely 18 seconds.

If the prototype shows players worrying only about losing a currency reward, revise the relationship or consequence before commissioning more dramatic presentation. If they don't recognize the rescue as complete, fix the state communication first.

Use [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Journey Mapping\|emotional journey mapping]] for the surrounding experience and [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise\|the cross-discipline practice exercise]] to rehearse a handoff. See [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|defining success metrics]] before assigning a numerical target to an emotional response.

## Choose an emotional moment without prescribing a reaction

A field specialist in Marsh Warden should have an opportunity to feel useful when a settlement opens a route because of their decision. The desired reaction might be pride, relief or quiet satisfaction. The designer cannot require a specific emotion in the way they require a bridge state.

Define the circumstances instead.

| Moment | Design requirement |
|---|---|
| Before the crossing | Show who needs it and why it is unsafe |
| During the job | Let the player's decision change the situation |
| After the job | Communicate the result without interrupting their control unnecessarily |

A short scene of residents crossing might support the emotional objective. A celebratory cutscene that plays before the danger is actually resolved could undermine it by making the reaction feel disconnected from the player's work.

Test a version where the bridge simply unlocks and a version where its use is visible afterward. Keep the mechanical outcome the same. Ask what the player felt had changed and whether that mattered to them. If they don't care about the residents, investigate whether the earlier setup gave them a reason to care.

This approach separates the intended emotion from its possible causes. It also helps narrative, audio and animation work on the same moment without needing each department to manufacture an identical emotional response.

See [[Game Design/Genre Dissection/The Player Fantasy Motivation Framework#Worked example: Marsh Warden\|Marsh Warden example]] and [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Journey Mapping\|emotional journey mapping]].

## Copy-ready emotional objective card

Use one card per important moment. The player outcome is a hypothesis. The requirements describe conditions the team can implement and test.

```text
Emotional objective
- Situation and prior context:
- Intended experience:
- Player's goal and available actions:
- Meaningful consequence:
- Required cues and state changes:
- Intended contrast or recovery:
- Observable behavior:
- Neutral debrief question:
- Evidence that would challenge our interpretation:
- Owner and next prototype:
```

### Worked example: a costly rescue

In Floodline Rescue, the player has 24 seconds to evacuate a survivor. The lift takes 12 seconds and consumes the only battery. The bridge takes 18 seconds and preserves it. These rules give the player a tradeoff, but do they care about the survivor?

| Field | Filled example |
|---|---|
| Prior context | The survivor helped the player restore power earlier. |
| Target | Concern during the route decision and relief after the survivor reaches safety. |
| Action | Choose and traverse a route while keeping the survivor alive. |
| Consequence | The survivor reaches refuge or the deadline expires. The battery is retained or spent. |
| Evidence | Player describes the route decision and what mattered about the outcome. |
| Competing explanation | Player only wants to preserve the battery or believes the bridge is unavailable. |
| Next test | Compare the same rescue with and without the earlier shared problem. |

Ask what mattered when making the route choice before bringing up the intended feeling. A player who says they used the lift because they couldn't see the bridge tells you about a communication problem. A player who clearly understands the situation and feels no concern gives you a reason to investigate the relationship.

See [[Game Design/Frameworks & Models/Frameworks and Models#Floodline Rescue\|the shared rescue prototype]] for the mechanics and [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Journey Mapping#Map different routes through the same encounter\|journey mapping]] to connect this objective to surrounding moments.


## Write acceptance criteria for the authored opportunity

Extend the costly rescue example with a production review. A designer wants the survivor's arrival at refuge to provide an opportunity for relief. The team can verify the authored conditions without requiring QA to experience relief.

| Requirement | Verification responsibility |
|---|---|
| Both routes are available under their documented conditions | Design and QA check the route contract |
| Arrival before the deadline resolves the rescue successfully | Engineering and QA check the state transition |
| The survivor's safe state is communicated | Design, art, audio and QA review the implemented cues |
| Players understand the outcome and describe their experience | User research investigates with representative participants |

The first three requirements can be evaluated against a specification. The last is an open research question, not a deterministic pass condition for each participant. A functioning rescue may still fail to support the intended emotion.

Keep the 24-second deadline, 12-second lift and 18-second bridge from the shared example unchanged during the initial comparison. Both routes are feasible before the deadline in the stated isolated case; their remaining time margins are 12 and 6 seconds respectively. Changing the relationship setup does not require changing those margins.

Use [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics|success metrics]] to define evidence and [[Game Design/Frameworks & Models/Emotioneering Model/Integration with Gameplay - Enhancing Emotional Engagement|gameplay integration]] to review how the authored opportunity depends on player action.
