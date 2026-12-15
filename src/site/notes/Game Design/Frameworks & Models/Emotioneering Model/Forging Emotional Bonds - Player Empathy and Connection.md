---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/emotioneering-model/forging-emotional-bonds-player-empathy-and-connection/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This is a working Crafting Play guide to establishing player connection through game design. For David E. Freeman's original techniques, consult his Emotioneering book.

A companion says they trust you. Then, the first time you get into trouble, they run straight past you without helping. Which version of the character is the player going to believe? [[Game Design/Narrative and Quest Design/Character Goals and Motivations\|Character goals and motivations]] gives you a way to turn an emotional relationship into behavior that the player can observe and respond to.

What characters do in play matters at least as much as what they say. If a relationship is important to the experience, the game should create opportunities for the player to understand it, participate in it and notice when it changes.

## Empathy, attachment and identification

Empathy can involve understanding someone else's perspective or sharing something of what they feel. Attachment describes a bond with someone or something. Identification is the experience of relating to a character or taking on a role. These can overlap, but a player doesn't have to identify with a character to care about them, agree with them or enjoy spending time with them.

Don't confuse player empathy with the designer's empathy for the player. The latter involves understanding the needs and circumstances of your audience. See [[Game Design/Frameworks & Models/Emotioneering Model/Creating Detailed Personas\|Creating Detailed Personas]]. This page is about the relationships and situations players experience within the game.

David E. Freeman's [*Creating Emotion in Games: The Craft and Art of Emotioneering*](https://www.peachpit.com/store/creating-emotion-in-games-the-craft-and-art-of-emotioneering-9781592730070) (published 2003, copyright 2004) discusses techniques for giving characters depth, developing relationships and deepening role identification. The following practices apply those broad concerns to gameplay and production.

## Emotional anchors

An emotional anchor is a character, relationship, place, object or situation the player comes to care about. It gives later developments meaning.

A home base might become important because the player has repaired it, returned to it after dangerous expeditions and shared it with someone. If it is threatened later, the player already has a reason to care. You don't need to explain all of that in a cinematic.

In The Witcher 3: Wild Hunt, Geralt's established relationships and decisions provide opportunities to understand his priorities, even when players don't agree with him. The anchor might be a relationship rather than the protagonist.

Look for opportunities to establish these connections through ordinary play. A teammate who consistently helps at the right time can be more meaningful than a character who delivers several monologues about loyalty.

### Backstory

A backstory explains why a character behaves as they do. It doesn't need to be delivered all at once. Give players chances to recognize the connection between the character's history, current goals and actions.

In Mass Effect (BioWare), players select aspects of Commander Shepard's background, including their pre-service history and psychological profile. These choices give context to the role and can affect particular conversations or encounters. A player's ability to define parts of a role can support identification, but customization alone doesn't ensure attachment.

You can let a backstory's meaning develop through discoveries, dialogue and consequences. Distinguish established history from the player's influence over the character's future. Not every character requires a dynamic biography or elaborate branching dialogue system.

## Choices, vulnerability and consequences

An emotional decision works when the player has a reason to care about competing outcomes. A choice between saving two strangers the player has never met may be difficult in theory, but its impact depends on what the game has established about them and what the player understands.

Telltale's The Walking Dead presents interpersonal conflicts and choices under pressure. It's useful to study the context available at the moment of decision, the later acknowledgment of the choice, and the difference between apparent agency and actual consequences.

Meaningful choice doesn't require complete control over the story. A game can present an unavoidable loss and still let players decide how to respond. Be honest about what the game allows the player to affect. See [[Game Design/Frameworks & Models/Emotioneering Model/Prioritizing Player Agency\|Prioritizing Player Agency]] and [[Game Design/Frameworks & Models/DORK Model/Narrative Branching\|Narrative Branching]].

### Example: building a companion relationship

Imagine a companion who accompanies the player through the first few expeditions of a survival game. Before the companion is separated from the player, the team wants to establish mutual trust.

| Interaction | Design purpose | Implementation consideration |
| --- | --- | --- |
| They offer the player a needed resource. | Show that the character recognizes the player's situation. | Trigger assistance when it is useful, not when the inventory is full. |
| They ask for help with a task. | Let the player make a contribution to the relationship. | Provide a specific action with a readable result. |
| They remember a significant choice. | Establish continuity between encounters. | Record a small number of meaningful states and define fallback reactions. |
| The player can disagree with them. | Allow the relationship to contain uncertainty and differences. | Let dialogue and behavior reflect the disagreement without pretending every choice creates a branch. |
| They become unavailable later. | Give the player a chance to notice the absence. | Make the change understandable rather than resembling an AI or spawning bug. |

Don't add a relationship meter just because you need to track a state internally. The player may learn more from behavior, dialogue and recurring interactions than from an approval value. If the game uses a meter, make its purpose and consequences clear.

## Other examples to study

These examples describe design opportunities, not verified player reactions.

- Life is Strange (Dontnod Entertainment) uses Max Caulfield's relationships, time manipulation and choices to change the context in which players understand events.
- Red Dead Redemption 2 (Rockstar Games) gives players opportunities to spend time with Arthur Morgan's companions through camp activities, conversations and missions.
- Journey (thatgamecompany) allows two travelers to share movement and communicate through simple non-verbal signals. Cooperation and shared travel can create a connection without conventional dialogue.

Relatedness in the [[Game Design/Frameworks & Models/PENS Model/PENS Model\|PENS Model]] is another useful lens for felt connection. It isn't the same as attachment to a fictional character, and a particular companion system doesn't guarantee that a player will experience relatedness.

## Production considerations

| Work | What the team needs to establish |
| --- | --- |
| Character workshops | The character's goals, relationships, behavior and emotional purpose. Writers, gameplay designers and art can agree on the parts they each own. |
| Dynamic dialogue and dialogue trees | Which states matter, how history is acknowledged, and what happens when content runs out or repeats. |
| Player-driven relationships | Which actions can affect the relationship, whether outcomes are meaningful, and which boundaries protect the authored character. |
| Expressive animation and audio | How posture, motion, timing, sound and performance communicate changes without relying on a single channel. |
| Perspective-taking workshops | Explore why the character acts as they do, but treat assumptions about real experiences as hypotheses. Consult appropriate expertise and perspectives. |
| Post-launch work | Address actual issues or expand a story when it serves the game, rather than assuming a completed relationship needs ongoing content. |

Avoid stereotypes, including ones based on culture, disability or background. Include a range of perspectives when developing and evaluating characters. A person doesn't need to share a character's identity to care about them, and a shared identity doesn't guarantee connection.

Respect player boundaries. A character can be vulnerable, difficult or morally ambiguous without a game pushing players toward unwanted intimacy, shame or obligation. Give players appropriate ways to handle difficult content.

## Testing attachment and empathy

Don't measure attachment by how many times someone chooses to rescue a companion. They may have rescued them for an achievement, a tactical benefit, curiosity or fear of making a mistake.

Ask what the player understood about the character, what mattered about the decision and whether they noticed how the character responded. If they felt a different kind of connection than the team expected, investigate why.

See [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|Defining Success Metrics]] for evidence collection and [[Game Design/Frameworks & Models/Emotioneering Model/Emotional Journey Mapping\|Emotional Journey Mapping]] for identifying which earlier interactions make later moments meaningful.

## Compare mandatory help with voluntary help

Imagine a companion who drops a supply bag when moving across a dangerous area. In version A, the door remains locked until the player returns the bag. In version B, returning it is optional. Opening the door requires the same actions in both versions after the player makes that decision.

When helping is mandatory, completion alone tells you the player satisfied a progression condition. In the optional version, returning the bag may provide evidence of a preference, but the reason is still uncertain. The player could be attached to the companion, expect a reward or simply prefer completing every available task.

Keep the reward and relationship context stable. In a follow-up test, change only the earlier interactions with the companion. Ask what the bag meant to the player, what they expected would happen and why they decided to help or leave. Evaluate whether players recognize the companion's needs, share concern for them or simply follow the rule.

> [!note] Attachment and compliance are different
> A player can follow instructions without feeling attached to a character. A player can feel attached and still decide not to help if the apparent cost is too high.

[[Game Design/Frameworks & Models/Emotioneering Model/Prioritizing Player Agency\|Prioritizing Player Agency]] helps determine which choices the player owns. The [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics\|success metrics chapter]] helps separate observations from interpretations.


## Establish a relationship through reciprocal behavior

A fictional mechanic companion repairs a damaged tool during an expedition. Later, the player discovers a spare part the companion could use. The team wants the relationship to matter beyond the benefits of having a useful NPC.

Compare two sequences with the same mechanical reward. In the first, the repair occurs automatically at a checkpoint. In the second, the companion recognizes the player's damaged tool, offers help and later acknowledges the spare part if the player provides it.

| Evidence to record | Competing explanation |
|---|---|
| Player remembers the earlier repair | The reward may have been mechanically valuable |
| Player voluntarily returns the spare part | They may expect another reward |
| Player describes the companion's purpose or needs | They may understand the character without feeling attached |

Specify the companion's behavior and the persistent relationship facts before writing additional dialogue. If the companion forgets the player's help, more expressive animation will not repair that contradiction. Conversely, acknowledging a prior event does not require a new reward or an entire narrative branch.

Use a neutral debrief question such as asking what the companion's actions meant to the player. Avoid leading the participant to describe affection. See [[Game Design/Narrative and Quest Design/Character Goals and Motivations|character goals and motivations]] for believable behavior and [[Game Design/Frameworks & Models/Emotioneering Model/Defining Success Metrics|success metrics]] for recording reports without treating them as proof of attachment.

## Further reading

- Freeman, David E. [*Creating Emotion in Games: The Craft and Art of Emotioneering*](https://www.peachpit.com/store/creating-emotion-in-games-the-craft-and-art-of-emotioneering-9781592730070). New Riders, published 2003, copyright 2004.
- Frome, Jonathan. [*Eight Ways Videogames Generate Emotion*](https://dl.digra.org/index.php/dl/article/view/325). DiGRA, 2007.
