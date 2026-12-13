---
{"dg-publish":true,"permalink":"/game-design/multiplayer-design/griefing-prevention-and-player-safety/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on reducing harmful interaction and protecting participation. Specific moderation and safeguarding policies require specialist review.

A player joins a cooperative mission and blocks the only exit. The rest of the team can either wait indefinitely or abandon the mission. The game's shared collision rules give one person control over everyone else's session.

Griefing generally describes deliberately disrupting another person's play. But a blocked exit alone doesn't prove intent. Someone could be away from their controls, confused or experiencing a connection failure. Improve the rule that permits the disruption before trying to classify the person.

## Identify who can affect whom

| Interaction | Failure case | Design options to test |
|---|---|---|
| Friendly collision | Blocking required routes | Alternate routes, limited collision, recovery |
| Shared inventory | Taking all necessary supplies | Personal access limits, recovery supplies |
| Team damage | Repeated attacks on teammates | Friendly-fire rules, protection windows |
| Group voting | Removing someone unfairly | Eligibility, clear reasons, protected rejoin rules |
| Messages | Repeated unwanted contact | Mute, block, rate limits, reporting |

These changes have costs. Removing friendly collision might also remove intentional formation play. Disabling friendly fire changes the risk of attacking into a crowded space. Test the change against the experience you want rather than applying one rule to every mode.

The design can prevent opportunities for harm and give players a recovery path. Review and enforcement are separate from immediate protection.

```mermaid
%%{init: {"flowchart":{"nodeSpacing":14,"rankSpacing":25,"padding":7}}}%%
flowchart TD
    A["Interaction"] --> B{"Allowed?"}
    B -->|No| X["Prevent"]
    B -->|Yes| C["Resolve"]
    C --> D["Offer protection"]
    D --> E["Review reports"]
```

### Separate communication controls from gameplay recovery

Imagine a cooperative building activity in which players can attach removable panels to a shared structure. A participant receives unwanted messages from another player and also discovers that a panel blocks access to their work area.

Muting communication solves one part of the problem. It does not restore access to the work area. Removing a panel may solve the access problem but does not stop unwanted messages.

| Player need | Relevant supported response |
|---|---|
| Stop receiving unwanted communication | Mute or block as appropriate |
| Regain access to an intended activity | Shared construction recovery rule |
| Leave an unwanted interaction | Safe exit or session departure |
| Request review of harmful conduct | Reporting and review process |

These tools have different responsibilities. Don't imply that a communication block changes shared object ownership unless the game explicitly supports that behavior.

Test the affected player's complete path back to ordinary play. Can they discover the available controls, understand their scope and use them without the other person's permission? What progress is preserved when leaving? Does returning to the session restore an unwanted interaction that was previously blocked?

Consider legitimate construction conflicts as well. A teammate may accidentally obstruct a route while building something useful. A recovery rule can resolve the obstruction without requiring an immediate judgment about intent.

The design goal is to limit unnecessary power over another participant's ability to play. Moderation and trust-and-safety owners determine appropriate enforcement and review. Design should establish the interaction boundaries, protective controls and recovery experience that the game itself can support.

## Don't make the affected player do all the work

A mute button helps with unwanted communication. It doesn't fix a player destroying a teammate's mission progress. Give the person a practical way to continue playing or leave safely. Explain what the available tools do, including whether a block affects future communication, invitations or matchmaking.

Reporting is a separate function from muting or blocking. A report supplies information for review. It shouldn't be treated as an automatic verdict. Avoid exposing reporters or personal information to the person being reported. Work with the player safety and online operations teams on handling, escalation, age-appropriate protections and appeals.

Test protections without asking participants to endure real harmful behavior. Use scripted, consented scenarios and accounts with dummy data. Test accidental misuse as well as deliberate abuse. If one protection makes newcomers more vulnerable, revisit the design.

See [[Game Design/Multiplayer Design/Social Systems and Player Behavior\|Social Systems and Player Behavior]], [[Game Design/Multiplayer Design/Competitive Integrity\|Competitive Integrity]] and [[Game Design/Multiplayer Design/Multiplayer Session Design\|Multiplayer Session Design]].

Design protective defaults before implementing reporting. See [[Game Design/Social and Community Systems Design/Social Safety Defaults and Privacy\|Social Safety Defaults and Privacy]] and [[Game Design/Social and Community Systems Design/Reporting Moderation and Appeals\|Reporting Moderation and Appeals]] for the interaction boundaries and review flow.

## Reduce the power to trap someone

A cooperative game lets players place barricades. Blocking a corridor can be useful during an enemy attack. If the same barricade prevents teammates from reaching the extraction point and only its owner can remove it, the game gives that owner control over everyone else's ability to finish.

Start by deciding which strategic uses of the barricade need to survive. You might allow teammates to open a passage, prohibit placement on required exit paths, or provide a safe alternate route. Each option changes how players defend the space.

| Protection | What to test |
|---|---|
| Prevent placement on required paths | Can players still create useful defenses? |
| Allow teammate removal | Can someone destroy a legitimate defense too easily? |
| Provide alternate exit | Is the route discoverable and accessible? |
| Recover at checkpoint | Are prior earned outcomes protected? |

The key is to reduce the effect of the disruptive action without requiring the affected player to prove why it happened. A blocked passage can have the same mechanical consequence whether it was an accident or intentional.

A game with destructive friendly abilities needs clear allowances and recovery, not a generic promise that every teammate will behave. Define safe test scenarios with synthetic accounts and review the rules with the people responsible for player safety. See [[Game Design/Social and Community Systems Design/Social Playtesting and Abuse Case Testing\|Social Playtesting and Abuse Case Testing]] and [[Game Design/Social and Community Systems Design/Reporting Moderation and Appeals\|Reporting Moderation and Appeals]].

## Test a legitimate use and a harmful use together

In a co-op construction prototype, a teammate can close a gate to keep enemies away from a shared base. Closing the gate is useful until another teammate needs to get through it. Removing the action entirely would eliminate the useful defense as well as the misuse.

| Situation | Desired outcome |
|---|---|
| Enemy approaching | Defender can close the gate |
| Ally left outside | Ally has a reliable way to re-enter |
| Ally needs to leave | Defender can't indefinitely prevent departure |
| Gate owner disconnects | Access doesn't depend on the absent player |

Ask QA to test each transition, including the defender leaving while the gate is closed. If the only way to recover is to abandon the match, estimate what the affected participant loses. A player shouldn't have to sacrifice earned progress to escape an avoidable interaction.

> [!TIP] Keep the protective mechanic useful
> Evaluate every protective rule against the legitimate action it limits. An automatic gate that opens for every approaching actor may remove the reason the gate was built in the first place.

See [[Game Design/Multiplayer Design/Shared Objectives and Resources|shared objectives and resources]] for ownership rules.

## Further reading

- Fair Play Alliance and the ADL Center for Technology and Society, [*Disruption and Harms in Online Gaming Framework*](https://www.adl.org/resources/report/disruption-and-harms-online-gaming-framework) (2020).

## Preserve earned progress when a player uses a protective exit

A cooperative expedition contains three checkpoints. At each completed checkpoint, participants receive two personal credits. Unfinished checkpoint work grants no credits under the stated rule. A participant can leave voluntarily or use a protective exit that immediately ends their participation.

| Exit point | Completed checkpoints | Earned credits retained |
|---|---:|---:|
| Before first checkpoint | 0 | 0 |
| During second checkpoint | 1 | 2 |
| During third checkpoint | 2 | 4 |
| After expedition completion | 3 | 6 |

The protective exit should preserve the same already-earned credits as ordinary departure. It does not need to grant the final completion reward or claim that unfinished work succeeded. A player does not have to demonstrate another person's intent to retain an outcome that has already been earned.

Distinguish the immediate protective action from any later investigation. Leaving the session should work even if no report is submitted. If a report is submitted, its review should not be a prerequisite for recovering ordinary access to play.

Check that the protective exit does not expose the reporting player's private information or create an additional interaction with the person they are trying to avoid. Work with player safety and operations specialists on appropriate protections, evidence handling and any account-level consequences.

Use scripted scenarios with dummy accounts to test exit before and after each settlement boundary, interruption during the exit process and return to the game's normal activity selection. See [[Game Design/Multiplayer Design/Multiplayer Progression|progression credit]] and [[Game Design/Social and Community Systems Design/Social Playtesting and Abuse Case Testing|safe abuse-case testing]].
