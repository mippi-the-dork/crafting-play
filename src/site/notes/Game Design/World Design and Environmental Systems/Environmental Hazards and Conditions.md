---
{"dg-publish":true,"permalink":"/game-design/world-design-and-environmental-systems/environmental-hazards-and-conditions/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on designing environmental pressure as readable gameplay.

A rising river can change the route, threaten resources and create a reason to seek higher ground. If the player only discovers the current is too strong after being swept away, the problem might be the cue rather than the hazard.

## Define the hazard contract

| Property | Example question |
|---|---|
| Source | Where does the hazard originate? |
| Extent | Which positions or objects are affected? |
| Timing | When does it activate, change or end? |
| Effect | What happens to movement, health or access? |
| Counterplay | How can players avoid, mitigate or exploit it? |
| Recovery | What happens after failure? |

A weather effect can be presentation only, or it can alter visibility, friction, NPC behavior and traversal. Don't let the same term refer to different authoritative conditions without documenting them.

### Check the intersection of environmental conditions

A fictional crossing is eight meters long. The character travels at a constant four meters per second under ordinary conditions, and at two meters per second while carrying a heavy object. The crossing is available for three seconds. Ignore acceleration and assume a crossing must finish before the interval ends.

| Character condition | Crossing time | Fits interval? |
|---|---:|---|
| Ordinary | 2 s | Yes |
| Carrying | 4 s | No |

The hazard is unchanged, but the set of useful player actions has changed. If the player must transport an object across this route, the ordinary traversal test is insufficient. The required journey needs a longer window, an alternative route or a different transport mechanic.

Suppose a second environmental condition reduces movement speed by 25%. Under a multiplicative stacking rule, the carrying speed becomes 1.5 m/s and the ideal crossing takes about 5.33 seconds. Test the combination if both conditions can occur together. The individual restrictions may each be reasonable without their intersection being playable.

Record which conditions modify speed, which affect route eligibility and which influence recovery. A designer should not have to infer those relationships from a collection of particle effects or isolated level volumes. The player needs to recognize the relevant condition before committing, especially if leaving the crossing is difficult.

## Make conditions legible

Give the player enough information to make decisions. A flooded tunnel might have visible water marks and a gate indicator. If weather changes in the background, players need a way to understand whether the condition will clear and what else they can do.

Decide which agents are affected by the same rules. If NPCs can walk through a hazard the player cannot, there should be an intentional reason and a cue when it matters. Use [[Game Design/AI and NPC Behavior Design/AI Navigation and Movement\|AI navigation]] and [[Game Design/World Design and Environmental Systems/Environmental State and Persistence\|environmental state]] to agree on these interactions.

Test overlapping hazards. A slippery surface and strong wind may be manageable separately but create impossible control demands together. Recovery and alternatives need to remain valid under the conditions the game can actually generate.

## Specify a hazard players can plan around

In [[Game Design/World Design and Environmental Systems/World Design Practice Exercise\|Tidebreak Basin]], imagine that a low industrial walkway becomes impassable when the water rises. The high path remains usable. Treat this as a route state rather than an arbitrary volume that immediately kills the player.

| Phase | Readable cue | Gameplay rule |
|---|---|---|
| Dry | Exposed walkway and dry gauge | Enter and cross normally. |
| Rising | Audible warning and water approaching the walkway | Crossing still allowed under the stated timing rule. |
| Flooded | Visible water over the walkway, closed entry | No new crossing. |
| Draining | Water receding, entry still closed | Wait until the route is confirmed usable. |

For this example, an in-progress crossing is allowed to finish even if the entry closes. That is an explicit gameplay rule, not a simulation of water. If the game instead pushes the player off the walkway, specify safe recovery positions, the cost of failure and how the player anticipates it.

Test each phase from both ends. Can the player see the gauge from the actual decision point, and can they find the high route after turning away? A warning at the destination is too late if the intended decision is made at the entrance.

Use [[Game Design/World Design and Environmental Systems/Time Weather and Environmental Cycles\|Time Weather and Environmental Cycles]] for timing rules and [[Game Design/Game UX UI and Accessibility Design/Feedback and State Communication\|Feedback and State Communication]] to match effects, audio and access.

For the study path, see [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|World Design and Environmental Systems]].

## Compare crossing time with the safe interval

Greybox a heated floor between two safe platforms. The floor stays cool for four seconds, then becomes hazardous for six. The exposed crossing is eight meters long. A character moving at four meters per second takes two seconds to cross at full speed, ignoring acceleration and braking.

Start the player at the edge with no initial movement. If acceleration and movement startup add 0.5 seconds to the crossing, the required interval becomes 2.5 seconds. The latest safe departure is 1.5 seconds after the start of the cool interval, assuming the floor becomes hazardous at exactly four seconds.

$$
\begin{aligned}
t_{\mathrm{latest}} &= t_{\mathrm{cool}}-t_{\mathrm{cross}}\\
&= 4-2.5=1.5\,\mathrm{s}
\end{aligned}
$$

| Departure after cool starts | Result |
|---|---|
| 0.5 s | Arrives before heat |
| 1.5 s | Arrives at boundary |
| 2.0 s | Still exposed when heat starts |

For the exact boundary, define the collision and state update ordering. If arrival at four seconds places the character outside the hazard before its effect is evaluated, the crossing succeeds. Otherwise it fails. Give the player a comfortably readable margin rather than making ordinary traversal depend on that exact frame.

Test the same crossing with a slower character, a movement interruption and a player who reaches the platform just as heat starts. Decide whether players can wait safely and whether the floor communicates its next state through animation, sound and a readable alternative cue. See [[Game Design/World Design and Environmental Systems/Traversal Networks and Shortcuts\|Traversal Networks and Shortcuts]] for alternate paths and [[Game Design/Combat Design/Combat Encounter Pacing\|Combat Encounter Pacing]] for timing around other threats.
