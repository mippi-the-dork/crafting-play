---
{"dg-publish":true,"permalink":"/game-design/combat-design/defense-and-counterplay/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working guide to active defense, counterplay and the choices that threats create.

If an enemy attack can be blocked, dodged or interrupted, the player has several possible responses. But if dodging is always safe, costs nothing and creates the same opening as blocking, the other options may have little practical value. For human opponents, see [[Game Design/Multiplayer Design/Competitive Game Mechanics\|competitive mechanics]] and [[Game Design/Multiplayer Design/Asymmetric Gameplay\|asymmetric gameplay]].

Counterplay is the set of meaningful ways a player or opponent can respond to a threat or strategy. It can occur before an attack begins, while it is developing or after it resolves.

## Give responses different jobs

| Response | How it can work | What might limit it |
|---|---|---|
| Move away | Leave the threatened region. | Space, speed or other threats. |
| Block | Reduce or prevent an incoming effect. | Direction, guard resource or attack type. |
| Dodge | Avoid a threat through movement or temporary protection. | Timing, commitment and recovery. |
| Parry | Meet an attack during a defined window to change its result. | Timing and eligibility. |
| Interrupt | Stop a threat before it resolves. | Action availability, range and interruption resistance. |
| Prevent | Control a position, remove a threat or deny an opportunity before it starts. | Preparation, resources and competing priorities. |

Not every game needs every response. An attack isn't automatically unfair because one defense doesn't work against it. What matters is whether the available responses support the intended challenge and whether the relevant rule is communicated.

## Specify protection accurately

Invulnerability means some incoming effects don't affect the player during a defined condition. Evasion may rely on geometry instead. An attack can miss because the player moved, because a hurt region was disabled or because a protection rule rejected the contact. Those are different behaviors that can look similar.

Define which effects protection applies to. A dodge might prevent ordinary damage but not a persistent environmental condition. A block might reduce damage without preventing displacement. If the distinction matters, communicate it.

## Create useful risk and reward

In [[Game Design/Combat Design/Combat Design Practice Exercise\|Clearance Drill]], Guard spends one stamina and prevents the matching attack that beat. Move changes which threats can reach the player. Guard costs stamina, Move costs the one available action opportunity, and neither damages the opponent.

A player who guards every beat may survive but fail to defeat the target before the limit. That's a deliberate pressure in the exercise, not a universal design prescription. Both survival and objective completion may matter.

### Compare responses by their resulting state

Imagine a fictional threat that resolves once at the end of a beat. The player begins with two stamina and occupies an unsafe band. Guard costs one stamina and leaves the player in that band. Relocate costs the action opportunity and moves to a safe band without spending stamina. Both prevent damage in this fixture.

The following beat provides an opening at the original band. A follow-up attack costs one stamina and requires that position. Guard preserves the position and leaves exactly one stamina for the attack. Relocate preserves both stamina points but requires another move to return. If the opening lasts only one beat, relocation gives up the attack opportunity.

| Defense | Position after defense | Remaining stamina |
|---|---|---:|
| Guard | Original band | 1 |
| Relocate | Safe band | 2 |

This does not make Guard universally better. If the next threat instead requires leaving the original band, or if the player starts with no stamina, relocation becomes valuable. Compare defense options in a sequence rather than grading them only by whether they prevented the current hit.

Specify whether Guard prevents all consequences or only integrity loss. A guarded pulse could still push the drone into another band if displacement is an intended rule. That would invalidate the follow-up described here and should be treated as a different fixture.

## Design losses that teach

When a player fails to counter a threat, they need enough information to identify whether their response was unavailable, too early, too late, improperly directed or ineffective against that type of attack.

Use [[Game Design/Combat Design/Telegraphing and Combat Readability\|telegraphing]] and [[Game Design/Combat Design/Combat Playtesting\|combat playtesting]] to diagnose these cases. An intended timing challenge is different from a barrier caused by unrecognized input or missing cues.

## Exercise

Choose one attack and two valid responses. Write down the costs, timing, resulting position and next decision opportunity. Test both at low resources, near a boundary and while another threat is present. If one response always wins under every intended condition, decide whether the alternatives still have a purpose.

## Check that the response fits the threat

A defensive option might be easy to execute but leave the player in a poor position. Another may take precise timing and create a better attack opportunity. If the difficult response is never more useful, it's mostly an extra way to lose.

Consider three fictional pulses, designed for a simple training drone game.

| Threat | Guard | Relocate | Interrupt |
|---|---|---|---|
| Short pulse | Costs stamina | Avoids marked band | Possible during startup |
| Wide pulse | Costs more stamina | Needs a clear route | Not interruptible |
| Sustained pulse | Drains protection over time | Leaves area | Stops emitter if eligible |

The different answers come from the rules, not from arbitrary icons. Teach the behavior and maintain cues that help a player tell which threat they're seeing. If the game uses protection types, distinguish damage immunity from resistance to stagger. They needn't occur together.

## Separate protection from escape

Imagine a dash with 100 ms of startup, 200 ms of protection, and a further 150 ms of recovery. A pulse resolves 90 ms after the dash starts. Under half-open protection from 100 to before 300 ms, the dash provides no immunity at 90 ms. It might still avoid the attack spatially if its movement already cleared the danger.

Test the same pulse at 99, 100, 299 and 300 ms under the defined clock. Log position and protection separately. A player who survives by moving clear doesn't prove the protection interval was correct.

Use [[Game Design/Combat Design/Attack Timing and Commitment\|attack timing]] and [[Game Design/Combat Design/Telegraphing and Combat Readability\|readability]] to make the response learnable. Consider adjustable timing, alternative inputs or simpler defensive options with [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations\|accessibility design]] where appropriate.

## Evaluate what a successful defense buys

Two defensive actions can prevent the same damage while supporting very different combat decisions. In this hypothetical fixture, an enemy becomes vulnerable for 0.7 seconds after its attack. All response times below are measured from the start of that vulnerability, and the player's follow-up requires 0.35 seconds to land.

| Successful defense | Time before follow-up can start | Time left for follow-up | Can land before window closes? |
|---|---:|---:|---|
| Guard | 0.15 s | 0.55 s | Yes |
| Retreating dodge | 0.45 s | 0.25 s | No |
| Parry | 0.05 s | 0.65 s | Yes |

The dodge's delay includes returning to attack range. It might still be the best answer if repositioning avoids a second threat. The parry might require a narrower timing window or greater commitment before contact. Don't balance these responses using damage prevented alone.

When playtesting, record protection, final position, resource expenditure and the next available action separately. If every successful defense leads to the same safe punish, the choices may be mechanically distinct but strategically interchangeable.

See [[Game Design/Combat Design/Attack Timing and Commitment|attack commitment]] and [[Game Design/Combat Design/Combat Loops and Decision Making|combat decisions]].


## Distinguish a defensive response from a recovery plan

A successful defense need not produce an immediate attack opportunity. Consider a fictional two-beat encounter where a drone starts in the exposed band with one stamina. It can Guard for one stamina without moving, or Relocate to an adjacent sheltered band at no stamina cost. Each beat permits one action. The first pulse affects only the exposed band; both actions avoid integrity loss. The second pulse affects the entire arena and can only be prevented by Guard in this fixture. Remaining in shelter does not protect against it. No stamina recovers between beats.

| First response | Stamina after beat one | Position | Can prevent second pulse? |
|---|---:|---|---|
| Guard | 0 | Exposed | No |
| Relocate | 1 | Sheltered | Yes |

Guard is a valid response to the first pulse but leaves no valid response to the second. If the second threat is known before the first decision, conserving stamina can be an intentional planning challenge. If it arrives without useful warning and cannot be anticipated from established rules, the loss may not support that intended decision.

Now suppose an earlier resource pickup can raise starting stamina to two. Both first responses can preserve a winning defensive sequence, but their final stamina and position differ. The encounter is no longer testing exactly the same resource constraint.

Test not only whether each attack has a counter, but whether successive counters remain executable from reachable states. When the intended challenge is preparation, establish what the player can know before committing resources. When the intended challenge is improvisation, provide an appropriately readable recovery option rather than assuming the player always enters with a full budget.

See [[Game Design/Combat Design/Combat Loops and Decision Making|combat decisions]] and [[Game Design/Level and Encounter Design/Encounter Design and Composition|overlapping encounter demands]].
