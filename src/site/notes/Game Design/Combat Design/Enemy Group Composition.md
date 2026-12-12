---
{"dg-publish":true,"permalink":"/game-design/combat-design/enemy-group-composition/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working notes on designing combat situations from several interacting enemy roles.

Two enemies that are perfectly readable on their own can become difficult to read when both attack at once. A third enemy might create a great priority decision, or it might make every intended response impossible. For a cooperative encounter, test these relationships alongside [[Game Design/Multiplayer Design/Team Composition and Player Roles\|team composition]]. [[Game Design/Procedural Content Design/Procedural Encounter Design\|Procedural encounters]] covers rules for selecting groups that work with the surrounding space.

Enemy composition is the selection, placement and coordination of threats in an encounter. It's about the relationship between enemies and the player, not simply a budget of enemy difficulty values.

## Combine roles deliberately

| Pairing | Possible decision | What to test |
|---|---|---|
| Pursuer and ranged threat | Move while maintaining protection from distant attacks. | Whether a safe relocation route exists. |
| Protector and support | Choose which target to address first. | Whether protection creates a stalemate. |
| Area controller and pursuer | Leave restricted areas while managing pursuit. | Whether all escape routes are simultaneously denied. |
| Two identical attackers | Manage overlapping commitments. | Whether their timing creates unavoidable hits. |

The same pairing can work differently in a wide room, a narrow corridor or a space with raised platforms. [[Game Design/Combat Design/Hitboxes Hurtboxes and Spatial Combat\|Spatial combat]] and [[Game Design/Level and Encounter Design/Encounter Design and Composition\|encounter composition]] help define the configuration.

## Budget concurrent pressure

Suppose a three-enemy group has two enemies capable of close attacks and one ranged threat. Each close attack has a long wind-up and recovery. Test whether allowing both to begin at any moment produces useful decisions. If their active intervals overlap with the ranged threat, a player may need a response that covers both.

One design tool is an attack permission budget. An enemy must acquire permission to begin certain attacks and release it at a defined point. The rules may limit concurrent high-pressure actions while allowing positioning or lighter behavior. This isn't the same as making enemies take turns indefinitely.

Define the scope of the permission, timeout and release conditions. A defeated or interrupted enemy must not keep blocking other enemies' actions. Test what enemies do when permission is unavailable so they don't look broken.

### Count available responses after pressure is combined

Use an abstract arena with three connected zones, Left, Center and Right. Movement changes to an adjacent zone and takes one beat. A player may also remain in place. Each threat announces the zone it will affect at the end of the current beat.

A threat in Center can be escaped by moving Left or Right from Center. A threat in Right can be avoided by remaining in Center or moving Left. Together, they leave only Left as a safe choice from Center. From Right, neither staying nor moving to Center is safe under the same two-threat pattern.

| Start zone | Safe end zones under Center and Right pressure |
|---|---|
| Left | Left |
| Center | Left |
| Right | None |

This assumes no alternative defensive action and no movement across two zones in one beat. If the group is intended to leave a safe immediate response from every legal starting position, the composition fails. If the group deliberately tests advance positioning, the player needs information before entering Right.

A pressure budget should account for the responses threats remove, not merely how many enemies can attack. Two attacks can be individually fair and still eliminate every permitted response together. Try staggering their active intervals while keeping both enemy roles. Test the same positions again to find which decision opportunities return.

## Design the group, not three isolated agents

Individual enemy behavior may be valid while the combined result isn't. Consider pursuit, line-of-fire obstruction, audio overlap, path access and how enemies react to the player defeating another threat.

Rodrigo Barros Lima and Olivier Tremblay-Ross's GDC session on *Marvel's Guardians of the Galaxy* covers production concerns related to multiple allies, enemy archetypes and threat management. Use it as a case study of coordination, not as a rule that every game needs the same systems.

## Exercise

Design a room with two distinct enemy roles. Test each alone, then together. Record which action opportunities match the solo tests and which disappear. Change one of the enemy positions or permissions and repeat. If every failure comes from an offscreen hit, address readability before changing damage.

## A group can create pressure that no enemy creates alone

Suppose two fictional enemies each threaten a different half of a small arena. A player can safely respond to either by moving to the other half. If both attacks become active at the same time, there may be no safe half. The actual game also has defensive actions, movement time and recovery to account for.

A pressure budget should describe what the group is allowed to ask of the player at once. Counting attackers alone misses area denial, projectile travel and long recovery windows.

| Budget dimension | What to inspect |
|---|---|
| Simultaneous commitments | Which large threats may start together? |
| Spatial coverage | Is a reachable safe position left? |
| Response compatibility | Can one action answer both threats? |
| Cue competition | Can each relevant warning be recognized? |
| Recovery | Is there space to act after a successful response? |

If an attack permission is held until recovery ends, a slow attack consumes the budget longer than a fast one. If released when the projectile launches, it may allow another enemy to attack while the first projectile is still dangerous. Choose the release moment according to the intended pressure, not just ease of implementation.

Test the group after removing each enemy in turn. If removing the support enemy changes nothing, investigate whether its role actually affects the decisions. If a group loses all pressure when one actor cannot find a path, the encounter may rely too heavily on a single behavior.

See [[Game Design/AI and NPC Behavior Design/Group AI and Coordination\|group coordination]] and [[Game Design/AI and NPC Behavior Design/AI Directors and Encounter Pacing\|AI directors]] for larger encounter scheduling.

## Interactive exercise: combine response restrictions

In this deliberately abstract encounter, melee rush prevents blocking, ranged fire prevents retreating and interrupting, and area denial prevents dodging and interrupting. These are authored restrictions for this fixture, not universal combat rules. Toggle each threat independently, then combine them.

```play-lab
encounter-responses
```

Each threat alone leaves at least two responses. All three together leave none. This doesn't prove a real encounter is unfair: players may act before threats overlap, use another ability or exploit positioning. It does establish a specific condition worth testing. Change which threats can overlap before adjusting damage.

## Playable exercise: Encounter Workshop

Compose a five-beat encounter using Rush, Ranged and Heavy at least once. Rush contributes two pressure for two beats; Ranged contributes one for three beats; Heavy contributes three for two beats. Rest introduces nothing. Each beat expires existing threats before adding the chosen role. Pressure is the sum of active threats after that choice.

Finish with peak pressure no greater than four and at least one beat with zero active pressure. Mastery requires peak pressure no greater than three.

```play-lab
encounter-workshop
```

Try overlapping Rush and Heavy, then compare separating them with rest. A rest request is not necessarily a recovery opportunity when threats remain active. The model enumerates 24 winning sequences and 6 mastery sequences across 1,024 possible compositions.

**Design analysis:** The pressure values are authored abstractions, not measured difficulty. Role coverage prevents solving the exercise exclusively with low-pressure threats; the empty-beat requirement distinguishes actual recovery from merely stopping spawns. Removing either requirement changes the decision problem. In production, validate pressure assumptions with observed player behavior, positioning and available responses.

### Change the design rules

The default scenario is the authored challenge. Adjust the pressure limit, Heavy pressure or required empty beats to start a fresh experimental run. Mastery remains one pressure unit below the selected limit. Set the limit to two with Heavy pressure three: the mandatory Heavy role makes the objective impossible, regardless of sequencing. Lower Heavy pressure or relax the limit and compare solution counts. Changing a parameter restarts the run; Reset restores the original challenge. Counts describe action sequences, not difficulty or distinct encounter experiences.

### Edit the encounter timeline

Switch to Edit timeline to select roles directly in each beat. Editing an earlier beat replays the entire committed prefix from the original settings, updating later pressure, active threats and recovery. Selecting the empty option truncates the plan at that beat; a gap cannot precede a later committed beat. Each beat shows the threats still active after its resolution. Use this to compare the effect of moving a Heavy or Rest earlier without having to reconstruct the entire encounter. Solution analysis counts continuations of the committed prefix, not arbitrary edits to earlier beats.

### Experiment with threat lifetimes

The rules panel now also changes each enemy lifetime independently. A one-beat threat expires before the next role enters, so it cannot overlap a subsequent role. With all lifetimes set to one, Rest always creates an empty beat. Compare the solution counts with the original durations. This isolates temporal overlap from individual enemy pressure. Changing a setting restarts the run; Reset restores all authored values.

## Track dangerous effects separately from attack permissions

A group has a single permission for a large attack. Enemy A requests it at tick zero, launches a fictional persistent field at tick two and finishes its own recovery at tick four. The field is dangerous from tick two to before tick six. Enemy B can launch a second field immediately when it receives permission, and its field lasts two ticks.

| Permission release policy | Earliest B launch | Simultaneously dangerous ticks |
|---|---:|---|
| Release on A launch | 2 | 2, 3 |
| Release on A recovery completion | 4 | 4, 5 |
| Release when A field expires | 6 | None |

This fixture assumes immediate reassignment and half-open danger intervals. All three policies enforce a single held permission, but the first two permit two simultaneous dangerous effects. The permission is therefore not automatically a limit on active pressure.

If the intended budget controls enemy animation commitments, releasing at recovery may be appropriate. If it controls persistent threats, retain a separate record of active effects or reserve pressure until the effect expires. Decide how cancellation, defeat, early field removal and encounter reset affect both records. Do not leave a reservation attached to an actor that no longer owns the relevant effect.

Test the simultaneous effects against actual available responses. Two fields may be acceptable if their danger regions leave a useful route; even one field may be excessive in a constrained room.

Use [[Game Design/Combat Design/Hitboxes Hurtboxes and Spatial Combat|contact and effect lifetimes]] and [[Game Design/Level and Encounter Design/Encounter Design and Composition|encounter composition]] to connect scheduling to the resulting gameplay situation.

## Further reading

- Rodrigo Barros Lima and Olivier Tremblay-Ross, [*Controlled Chaos: The Combat of 'Marvel's Guardians of the Galaxy'*](https://www.gdcvault.com/play/1027917/AI-Summit-Controlled-Chaos-The), GDC (2022).
- Michael Barclay, Sam Howels and Pete Ellis, [*Creating Conflict: Combat Design for AAA Action Games*](https://www.gdcvault.com/play/1023791/Creating-Conflict-Combat-Design-for), GDC Europe (2016).

[[Game Design/AI and NPC Behavior Design/Group AI and Coordination\|Group AI]] explores reservations, messages and shared limits used to support a group's intended behavior.

## Exercise: inspect simultaneous response restrictions

In the compact Encounter Responses tool, enable Melee rush and Ranged fire. Dodge is the sole available response. Enable Area denial as well: no response remains available under these particular authored restrictions.

The revised display separates available responses from blocked ones and retains every blocking reason. Disable Ranged fire while leaving the other threats active. Retreat becomes available, but Interrupt remains blocked by Area denial.

These are fictional binary restrictions, not universal combat rules. A production encounter may allow responses at different positions or times, and overlapping threats may not actually occur simultaneously. Verify those conditions before treating a zero-response state as unavoidable damage.
