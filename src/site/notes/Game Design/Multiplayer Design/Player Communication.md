---
{"dg-publish":true,"permalink":"/game-design/multiplayer-design/player-communication/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on information, communication tools and coordination.

A teammate shouts "over there" just as three enemies appear. You know there's danger, but you don't know which target to watch. The problem isn't that people failed to communicate. The game didn't give them a useful shared reference. [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations\|Accessibility design]] examines ways to convey useful information through alternative channels.

Communication is a mechanic when it changes what players can decide and do.

## Give players the right level of detail

| Tool | Useful for | Limitation |
|---|---|---|
| Contextual ping | Target, location or immediate intent | Meaning can be ambiguous without context |
| Quick message | A small set of common plans | Can't express every situation |
| Text chat | Slower coordination and detail | Typing competes with other inputs |
| Voice chat | Fast discussion and flexible planning | Not available or comfortable for everyone |
| World and HUD feedback | Shared state, readiness and alerts | Too much competing feedback hides important changes |

A ping on a closed gate might mean "open this," "wait here" or "enemy behind this." Let its meaning follow the context when that is reliable, and make it possible to choose an explicit message when it isn't. Show which player made the request and when it expires.

Don't make communication unnecessarily demanding. If a player must repeatedly announce that their resource is empty, consider whether a readable team indicator would solve that problem. On the other hand, a hidden-information game may depend on players describing what they see. Decide which information to share based on the intended decision, not convenience alone.

## Test without voice

Run the same mission with voice disabled. Can players discover the objective, request help, identify a threat and confirm that everyone's ready? Test the specific actions, not whether the team wins. A group of experienced friends may win despite a weak communication system.

Provide control over incoming messages, including mute and block where appropriate. Important cues should not rely only on color or sound. Work with UX, audio, accessibility and player safety specialists to establish readable defaults, input options and controls over unwanted contact.

See [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|the Clarity model]], [[Game Design/Playtesting Iteration and Evidence/Accessibility Testing\|accessibility testing]] and [[Game Design/Multiplayer Design/Griefing Prevention and Player Safety\|player safety]].

Communication also depends on who can contact whom and whether newcomers understand local expectations. See [[Game Design/Social and Community Systems Design/Social Affordances and Consent\|Social Affordances and Consent]] and [[Game Design/Social and Community Systems Design/Community Onboarding and Belonging\|Community Onboarding and Belonging]].

## Design communication as a small grammar

A player pings a doorway. The group needs to know whether they want to move through it, defend it or warn others about something beyond it. Context can suggest a default message, but the system shouldn't make the player guess what everyone else heard.

| Message | Required information | Lifetime |
|---|---|---|
| Move here | Target position and sender | Until timeout or cancellation |
| Defend | Target area and intended role | While relevant to the objective |
| Danger | Source or location of the threat | Short, unless renewed |
| Need help | Requested task and requester | Until resolved or cancelled |

Give the messages recognizable shapes, text or appropriately distinct sounds. Don't rely only on differences in color. Provide controls for repeated pings and optional contact. If a player mutes a teammate's nonessential messages, make sure important game-authored objective information remains available independently.

### Give a shared signal an explicit lifetime

A player marks a crossing as unavailable after observing its closed gate. The marker is intended to communicate a current access condition, not permanently label the crossing as dangerous. Suppose the marker expires after six seconds unless refreshed, while the actual gate may change independently.

At time zero the marker appears. At time four the gate opens. If the marker has not been refreshed or removed, it can be stale for the next two seconds. Its expiration does not establish that the route is now open. It only removes the previous message.

| Event | Meaning |
|---|---|
| Marker placed | A participant reported a condition |
| Gate opens | Actual access changes |
| Marker expires | The report is no longer displayed |
| New observation | A participant may report current access |

If the interface can access the authoritative gate state, a different signal could explicitly represent that state. Do not present a participant's observation as live authoritative information unless the system supports that relationship.

Test several reports concerning the same location. Decide whether newer observations replace older ones, whether conflicting intentions can coexist and how the recipient identifies the sender. A marker that requests movement serves a different purpose from one that reports a hazard.

Keep required coordination accessible without demanding spoken conversation. Test whether participants can distinguish a report, a request and an acknowledgment using the supported input and presentation methods. The usefulness of a signal depends on what the other player can reasonably do with it.

## Decide which information actually needs conversation

A cooperative repair mechanic requires two players to act within one second. If both can see that their counterpart is ready, the mechanic can rely on the shared timing decision instead of forcing someone to count aloud. If the game is about describing different information, automatic sharing could remove the challenge.

Prototype the communication rule alongside the mechanic. A marker that becomes obsolete after a moving target changes position should expire or update under a clear rule. Don't leave a warning pointing to a location that's no longer useful.

Playtest with voice disabled, then with voice enabled. Look for what each participant understands, who initiates decisions and how quickly a misunderstood message can be corrected. Use [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity]] and [[Game Design/Social and Community Systems Design/Social Affordances and Consent\|Social Affordances and Consent]] to check the communication contract.

## Decide what a message can prove

A player in a hidden-information game marks a room as dangerous. The recipients need to understand whether that marker means the player witnessed an enemy, suspects one is present or simply wants to avoid the area.

| Message | Meaning |
|---|---|
| Enemy seen | The sender reports a recent observation |
| Suspected danger | The sender has an inference or concern |
| Avoid this route | The sender requests a different action |

Don't make all three messages identical if the distinction affects the choice. On the other hand, don't force players to select from a long vocabulary when a single marker is enough to coordinate a low-risk action.

Test with one inaccurate report, one stale report and one correct report. Ask recipients what they believe and how they would respond. A message transmitted successfully isn't necessarily a message understood correctly. See [[Game Design/Theory/Case Studies/Among Us - Game Theory|the Among Us case study]] for information and suspicion.

## Further reading

- Ben Kane, [*Designing Asymmetric Gameplay For 'Keep Talking and Nobody Explodes'*](https://www.gdcvault.com/play/1023113/Designing-Asymmetric-Gameplay-For-Keep), GDC (2016).

Communication outside gameplay matters when a live feature changes or fails. See [[Game Design/Live Game Design and Operations/Community Feedback and Patch Communication\|Community Feedback and Patch Communication]] and [[Game Design/Live Game Design and Operations/Live Incident Triage\|Live Incident Triage]].

## Distinguish readiness from agreement to a specific plan

Two players are choosing between a north crossing and a south crossing. Each can indicate readiness after selecting a route. The group may depart only when both players have confirmed the same current plan. A general Ready indicator is not sufficient if the players have confirmed different destinations.

| A confirmed route | B confirmed route | Departure allowed |
|---|---|---|
| North | North | Yes |
| North | South | No |
| South | North | No |
| South | South | Yes |
| North | None | No |

Now suppose both confirmed North, but A proposes South before departure. Under the example policy, changing the plan clears both confirmations. A late confirmation for the previous North plan does not count toward the new South plan.

Give the current proposal a distinguishable identity, even when a group changes from North to South and back to North. Otherwise an old confirmation may accidentally apply to a newer proposal with the same destination.

The interface should communicate what each participant is confirming and whether that confirmation is still valid. A player who has not agreed to the current route should not appear ready simply because they pressed Ready earlier.

This does not mean every cooperative action requires unanimous consent. If the intended mechanic lets a leader choose the route, the other players may only need to acknowledge the destination. Establish which decision is being made before designing the signal.

See [[Game Design/Multiplayer Design/Network-Aware Game Design|network-aware design]] for delayed events and [[Game Design/Multiplayer Design/Multiplayer Session Design|session design]] for readiness and commitment.
