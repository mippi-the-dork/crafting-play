---
{"dg-publish":true,"permalink":"/game-design/frameworks-and-models/dork-model/narrative-branching/","dg-note-properties":{}}
---

> **Status: Needs Polish.** This is a foundation for designing and implementing branching stories. More shipped-game case studies and production examples are planned.

Narrative branching is the use of player actions and game state to determine which narrative content plays out. It can be as small as a changed line of dialogue or as large as an entirely different quest, location or ending. When choices change access to a place, use [[Game Design/Level and Encounter Design/Critical Paths and Optional Exploration\|critical paths and optional exploration]] to check spatial dependencies. For a practical implementation, [[Game Design/Narrative and Quest Design/Branching and Reactive Narratives\|branching and reactive narratives]] shows how to separate authored paths from persistent state and account for content costs.

Within the [[Game Design/Frameworks & Models/DORK Model/DORK Model\|DORK Model]], branching is a tool for Deliberate Design and Organic Integration. Decide what the player should be able to influence, what should be authored, and how the game remembers the difference. If you're promising choices, players need to encounter the consequences of those choices.

## Decide what the player can influence

Not every decision needs to change the ending. Some choices are about expressing who the character is. Others affect relationships, resources, objectives or which events happen. A linear story can still support agency in how the player approaches its challenges. See [[Game Design/Frameworks & Models/Emotioneering Model/Prioritizing Player Agency\|Prioritizing Player Agency]]. Use [[Game Design/Frameworks & Models/Emotioneering Model/Thematic Consistency\|thematic consistency]] to ask whether a choice expresses the ideas the story explores, and not just whether another branch can be afforded.

| Choice type | Example |
|---|---|
| Expressive | Respond sympathetically or sarcastically to a companion |
| Tactical | Enter a facility through a service tunnel or negotiate access |
| Relational | Betray or protect a faction contact |
| Structural | Choose which faction's questline to pursue |
| Systemic | Let a town's resource shortage influence future encounters |

Each type has its own scope. A dialogue choice that sets the tone of a conversation doesn't need to produce a new chapter. But don't present a choice as determining the fate of a town if it only changes a line of dialogue and the town remains identical.

## Make the decision understandable

Imagine a dystopian adventure where the player meets an NPC who needs assistance. Helping them costs supplies and might attract attention from the local authorities. Ignoring their request conserves resources and keeps the player out of trouble for now.

Both options should be understandable from the player's perspective. The player doesn't need to know that the NPC will return two chapters later. They do need enough context to understand that helping someone takes time, risks supplies and could change the relationship.

Foreshadowing is how you set up information that becomes relevant later. A warning from another character, an earlier demonstration of a faction's behavior or a detail about the NPC's history can all prepare players for consequences without spelling them out.

Surprising the player works best when they can make sense of it afterward. A person they trusted might turn against them, but their motives should be believable in retrospect. [[Game Design/Frameworks & Models/DORK Model/Balancing Predictability and Surprise - A Delicate Dance\|Balancing Predictability and Surprise - A Delicate Dance]] covers how to use surprise without breaking established expectations.

### Give choices weight

The weight of a choice comes from what matters to the player. A small decision about a favorite companion can have more emotional impact than a menu offering three world-ending catastrophes. Consider the cost, risk, opportunity, degree of permanence and relationship to the player's goals.

Don't force all choices into a good versus evil structure. Conflicting obligations, incomplete information and competing priorities often provide better material. A player can understand both options and still struggle to decide.

## Branch and reconnect

A branch is a point where the narrative can go in different directions. Reconvergence is when those paths return to shared content. It's one of the most useful ways to control production cost.

Imagine the NPC from our earlier example.

| Stage | Helped NPC | Ignored NPC |
|---|---|---|
| First encounter | Spend supplies, NPC remembers the help | Keep supplies, NPC seeks help elsewhere |
| Later checkpoint | NPC offers a safe passage | Player negotiates or searches for another route |
| Shared climax | NPC can appear if available | Another character fills the required story role |
| Continuing state | Alliance, cost and survival remain relevant | No alliance, different resources and relationship history |

The story reaches a shared location without pretending the two paths were identical. Reconvergence doesn't have to erase consequences. You can reuse the environment, cinematic setup or objective while varying who is present, what's said and what the player can do.

A branch that never reconnects costs more than its initial writing. It may require unique levels, animation, voice, localization, cinematics, quest logic, combat balancing and QA. Estimate all of that before deciding how many paths to support.

If four binary choices are all independent and all their differences need unique future content, there can be up to sixteen combinations at the end. That doesn't mean you must write sixteen endings. Track the states that matter and reuse content where the differences don't change it.

## Mapping narrative state

A flowchart can show which scenes lead into other scenes. It won't necessarily tell you what happens when the player has already met an NPC, lost an inventory item or started a different quest. Design the state as well as the path.

For an open-world game about conflict between two factions, the player might pursue diplomacy, fight for one side or walk away from the dispute. The world should be able to respond appropriately when those routes are taken in unexpected orders.

| State | Example values | Used for |
|---|---|---|
| Faction conflict | Unresolved, treaty, war | Encounters, territory, NPC dialogue |
| Contact status | Unknown, friendly, hostile, unavailable | Conversation access and quest roles |
| Evidence | Not found, found, shared | Negotiation options |
| Quest stage | Not started, active, finished, failed | Availability and objective updates |
| Promised reward | None, owed, delivered | Preventing duplicate rewards |

Keep one authoritative source for each meaningful fact. Define who writes the state, when it changes and which content reads it. A flag is a simple stored value, often true or false. Flags work well for independent facts, but use a state with distinct values when those values cannot coexist. Having both `war_started` and `peace_established` set to true with no defined meaning is an invitation to a bug.

### Plan for player behavior

Diplomatic content might involve evidence, meetings, difficult compromises and opportunities to repair relations. Combat-focused content might involve defending settlements, capturing objectives or confronting faction leaders. The differences should matter to how the player plays, not just which text they read.

Think about how the world changes as each path progresses. A treaty might make trade or travel possible. A war could change patrols, prices and the availability of NPCs. You don't need every effect to be unique. Use a shared system where it makes sense.

Then ask what happens if the player:

- Discovers evidence before receiving the quest.
- Switches factions halfway through.
- Kills, loses access to or never meets an essential character.
- Leaves the region before a dialogue finishes.
- Repeats an interaction or reloads a save in the middle of it.
- Completes an objective in a way the quest didn't explicitly suggest.

Decide which actions the design supports, which require a fallback and which should be unavailable. Keep story-critical content from getting stuck in an impossible state.

## Avoiding railroading

Railroading is when the game appears to offer meaningful direction, then forces the player's path in a way that contradicts that promise. It doesn't simply mean having a linear sequence or authored event.

If an authored story requires a bridge to collapse, that's fine. The player might still decide how to prepare, whom to rescue or which route to take afterward. But a choice labeled 'Save the bridge' that always causes the bridge to collapse for no understandable reason risks undermining the player's trust.

Be honest about the scope of interaction. The game can offer expression, exploration and tactical freedom inside authored boundaries. Noah Wardrip-Fruin, Michael Mateas, Steven Dow and Serdar Sali's [*Agency Reconsidered*](https://dl.digra.org/index.php/dl/article/view/369) (2009) provides a useful research starting point for the relationship between player intentions and supported actions.

## Software recommendations

These tools serve different purposes. Try a small working sample before committing to one. The following descriptions are based on the developers' own documentation, not a comparison of every current feature or licensing plan.

| Tool | Good starting use |
|---|---|
| [Twine](https://twinery.org/) | Prototyping and publishing interactive, nonlinear text stories |
| [inklewriter](https://www.inklestudios.com/inklewriter/) | Roughing out interactive stories and testing branching text |
| [Ren'Py](https://www.renpy.org/) | Building visual novels and interactive stories with text, images and sound |
| [articy:draft](https://www.articy.com/en/) | Managing narrative flow, characters, variables and other game content in a visual database |

articy:draft was the author's original preference for larger narrative planning work. It's particularly useful to evaluate when the project needs structured data and a visual flow rather than a standalone story prototype. Confirm the workflow with the actual people who have to author, integrate, localize and test content.

A tool doesn't solve the branching problem by itself. Keep stable identifiers, define what happens at entry and exit points, and decide how narrative content maps to gameplay state. If dialogue lives in one application and quest conditions live in another, the team needs a clear way to keep them in sync.

## Testing and iteration

A plot diagram might have every arrow connected and still fail in a playable build. Test the story as an interaction, not just as a document.

| Review | What to look for |
|---|---|
| Choice wording | Is the action clear without giving away every consequence? |
| State coverage | Can earlier actions produce impossible or contradictory scenes? |
| Path testing | Can each supported outcome be reached? Can players recover from interruptions? |
| Reconvergence | Do differences remain when they should? |
| Pacing | Does each path carry enough context to understand the next event? |
| Production | Does the content fit the available voice, localization, art and QA budget? |

Run a test with players unfamiliar with the story. Let them make a decision and ask what they thought they were choosing. Watch their reaction to the eventual consequence. A player disliking a character's response may be exactly what the narrative intended. A player believing the game ignored their action when it was supposed to matter is a different problem.

A useful review includes players with different cultural backgrounds and experiences, especially when choices involve identity, relationships or sensitive themes. Work with writers, relevant consultants and localization teams when appropriate. Don't assume all players read the same tone into an expression or that your own moral interpretation is universal.

For the next iteration, change the smallest thing that addresses a demonstrated problem. Sometimes it is a missing state condition. Sometimes it's an unclear choice description. Sometimes the entire decision has no real purpose and needs a different design. [[Game Design/Frameworks & Models/DORK Model/Aligning Player Expectations Through Iterative Prototyping\|Aligning Player Expectations Through Iterative Prototyping]] covers how to test that kind of question cheaply.

## Retain consequences when routes reconnect

Suppose a character can either rescue a trapped mechanic or take a shortcut to the station. Both routes reach the same repair bay, but the rescue changes who arrives there and which repairs are available.

```mermaid
flowchart TD
    A["Blocked route"] --> B["Rescue"]
    A --> C["Shortcut"]
    B --> D["Repair bay"]
    C --> D
    D --> E["Check rescue state"]
```

The shared repair bay doesn't need two complete versions. The state that matters is the person's availability, the player's remaining resources and what each character knows. Keep those facts separate from the dialogue branch identifier.

| State at arrival | Available consequence |
|---|---|
| Mechanic rescued and present | Offers a repair |
| Mechanic rescued but delayed | Repair becomes available after arrival |
| Shortcut taken | Player must find another repair method |

Define what happens if a player revisits the rescue site after taking the shortcut. Can they still help? What does that change? Decide whether the story allows that change before the team writes the scenes. Test overlapping quest updates and save/reload so two routes don't leave contradictory character states.

Use [[Game Design/Narrative and Quest Design/Quest States and Dependencies\|quest states and dependencies]] to specify these conditions rather than adding another narrative branch to solve each exception.

## Test the order of events when branches reconnect

Extend the repair bay example with a fictional rule: the repair is available only when the rescued mechanic has arrived and the player has supplied one spare part. These facts can become true in either order.

| Mechanic present | Part supplied | Repair available |
|---|---|---|
| No | No | No |
| Yes | No | No |
| No | Yes | No |
| Yes | Yes | Yes |

Assume both facts persist once established. Supplying the part early must not discard it simply because the mechanic is absent. Arrival must not grant the repair twice if the part was already supplied. Specify a separate consumed or claimed state for the repair result.

Test both event orders, repeated arrival notifications and loading a save after either condition is met. The shared repair bay should react to the relevant facts, not require a separate narrative branch for each order of events.

Use [[Game Design/Narrative and Quest Design/Quest States and Dependencies|quest dependencies]] to specify the state and [[Game Design/Technical Game Design/Gameplay State Ownership and Lifecycles|state ownership]] to define which system commits the reward. The fictional example illustrates a state contract, not a requirement to use a particular narrative tool.

## Further reading

- Noah Wardrip-Fruin, Michael Mateas, Steven Dow and Serdar Sali, [*Agency Reconsidered*](https://dl.digra.org/index.php/dl/article/view/369) (2009), DiGRA.
- Twine, inklewriter, Ren'Py and articy:draft official product documentation for their respective authoring workflows.
