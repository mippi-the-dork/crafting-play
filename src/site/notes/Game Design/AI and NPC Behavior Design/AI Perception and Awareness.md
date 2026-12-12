---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/ai-perception-and-awareness/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on deciding what agents can detect and how awareness changes.

The player walks behind a guard, makes a noise and hides behind a crate. The guard turns toward the sound. That's a very different outcome from the guard immediately knowing where the player is.

Perception is the process through which an agent gains information. Awareness is a design description of what the agent has inferred or how alert it is. The system doesn't need to model human senses perfectly. It needs to support understandable behavior.

[[Game Design/Mathematics for Game Designers/Vectors Direction and Distance\|Vector distance]] and [[Game Design/Mathematics for Game Designers/Dot Product and Directional Tests\|dot products]] establish range and angular filters. [[Game Design/Design Tooling and Data-Driven Design/Gameplay Debug Visualization\|Debug overlays]] should display the actual sensing conditions.

## Define sensing rules

| Sense | Example inputs | Important limits |
|---|---|---|
| Sight | Range, viewing angle, line of sight, target properties. | Occlusion, lighting rules and update timing. |
| Hearing | Event position, intensity or category. | Range, obstruction rules and event lifetime. |
| Contact | Collision or damage event. | Source may be unknown. |
| Reports | Information communicated by another agent. | Sender knowledge, latency and validity. |

For a simplified vision cone, check whether a target lies within range and whether the angle between the agent's forward vector and the target direction is within the cone's half-angle. A line-of-sight test is a separate check. The cone alone doesn't see through a wall unless the game explicitly allows it.

### Specify what happens between sensing updates

A fictional guard samples sight every 0.2 seconds. In a discrete test model, samples occur at times 0, 0.2, 0.4 and so on. A target crosses the guard's view between 0.05 and 0.15 seconds. If the system only tests the target at the sample instants, neither surrounding sample observes it.

A second crossing lasts from 0.15 to 0.25 seconds. The sample at 0.2 seconds observes the target if all other sensing requirements pass.

This illustrates a sampling limitation, not a complete model of the engine's perception system. Some implementations use events, accumulated evidence or other detection methods. Define whether brief crossings are intentionally difficult to notice and whether the chosen sampling policy supports that experience.

| Crossing interval | Samples inside interval |
|---|---|
| 0.05 to 0.15 s | None |
| 0.15 to 0.25 s | 0.2 s |
| 0.15 to 0.45 s | 0.2 and 0.4 s |

Test the same crossing at different offsets relative to the sensing schedule. If one route appears inconsistent, inspect the sample timing before adjusting the cone angle or detection threshold. A larger vision cone does not necessarily solve an observation missed between updates. Separate this question from the later decision about how much evidence is required to enter an alert state.

## Decide when evidence changes behavior

A brief glimpse might increase suspicion without immediately causing pursuit. Sustained clear visibility might confirm the threat. Use different enter and exit thresholds where useful so a tiny change doesn't cause constant switching.

Martin Walsh's [*Modeling Perception and Awareness in Tom Clancy's Splinter Cell Blacklist*](https://www.gameaipro.com/) in *Game AI Pro 2*, chapter 28 is further reading on awareness and environmental information. Match actual internal state to what the player can reasonably understand.

Test edge of range, exact angle, occlusion, sound behind a wall, simultaneous stimuli and losing a target. See [[Game Design/AI and NPC Behavior Design/AI Knowledge Memory and Beliefs\|AI memory]] and [[Game Design/AI and NPC Behavior Design/Stealth Detection and Search\|stealth detection]].

## Build a detection meter with explicit sampling rules

For an example guard, let sight exposure be a value from 0 to 1. While the target passes range, angle and line-of-sight tests, add 0.5 per elapsed simulation second. When it fails the tests, subtract 0.25 per second. Clamp exposure to the supported range.

Start at 0. Suppose the player is visible for 1 second, hidden for 1 second and then visible for another 1.5 seconds.

| Interval | Visibility | Exposure at end |
|---|---|---:|
| 0 to 1 s | Clear | 0.5 |
| 1 to 2 s | Hidden | 0.25 |
| 2 to 3.5 s | Clear | 1 |

```mermaid
xychart-beta
    title "Detection exposure"
    x-axis "Seconds" [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5]
    y-axis "Exposure" 0 --> 1
    line [0, 0.25, 0.5, 0.375, 0.25, 0.5, 0.75, 1]
```

These are authored numbers for a teaching example, not values from a shipped game. Confirm detection at 1. Decide separately how long a confirmed guard remains alert. Don't immediately revert to unaware when exposure dips below 1.

Sample the target on a known schedule. A raycast every 0.2 seconds won't necessarily catch a player visible for only 0.05 seconds. Decide whether that is acceptable gameplay, then align the visible feedback with the actual sensing behavior. Martin Walsh's chapter 28 in *Game AI Pro 2* discusses sight and awareness as related but distinct parts of the stealth experience.

See [[Game Design/Mathematics for Game Designers/Rates Time and Frame Independence\|Rates Time and Frame Independence]], [[Game Design/Frameworks & Models/Clarity Framework/Clarity Model\|Clarity Model]] and [[Game Design/AI and NPC Behavior Design/AI Playtesting and Verification\|AI Playtesting and Verification]].

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].

## Separate cone tests from actual visibility

Suppose a guard faces along the positive X axis and has a 90-degree full horizontal vision cone. Its half-angle is 45 degrees. A target direction passes the angular test if the dot product of the normalized forward and target directions is at least cos(45 degrees), approximately 0.707.

For a guard at (0, 0), consider these positions. Distances are in fictional level units and the sight range is 10.

| Target | Distance | Dot product | Cone and range |
|---|---:|---:|---|
| (6, 0) | 6 | 1 | Pass |
| (3, 4) | 5 | 0.6 | Fail angle |
| (8, 6) | 10 | 0.8 | Pass |
| (12, 0) | 12 | 1 | Fail range |

A point passing these tests isn't necessarily visible. A wall may occlude it. A game may use different sight checks for a crouched player, partially exposed body or target behind glass. Define the actual sample used and how it relates to the visual geometry.

See [[Game Design/Mathematics for Game Designers/Dot Product and Directional Tests\|Dot Product and Directional Tests]] for the underlying math.

## Define how sensing becomes evidence

A guard hears a noise behind a door. The game can report a sound position, but it doesn't need to reveal who made it. A confirmed sighting has a different meaning from a noise in the same place.

Use separate sensory records for different kinds of evidence. Don't set confirmed awareness merely because a hearing event passed a distance test. Martin Walsh discusses perception and player feedback in [*Modeling AI Perception and Awareness in Splinter Cell: Blacklist*](https://gdcvault.com/play/1021236/Modeling-AI-Perception-and-Awareness) (GDC 2014).

Test the guard at the range and angle boundaries, at the edge of cover and during brief exposure between samples. Watch the detection cue while changing the update rate. See [[Game Design/AI and NPC Behavior Design/AI Knowledge Memory and Beliefs\|AI Knowledge Memory and Beliefs]] and [[Game Design/AI and NPC Behavior Design/Stealth Detection and Search\|Stealth Detection and Search]].

## Interactive exercise: Accumulate and lose awareness

Each visible sample adds two evidence, each hidden sample removes one, and evidence is clamped between zero and six. Alert begins at six and persists until evidence reaches zero. Advance individual samples.

```play-lab
awareness-trace
```

Three visible samples trigger alert. Five hidden samples leave one evidence and retain alert; the sixth clears it. The separate entry and exit thresholds prevent immediate oscillation near the entry boundary. Actual time depends on sampling frequency; this fixture counts samples, not seconds.

## Exercise: inspect the distance to each awareness boundary

The awareness tool now reports the visible samples needed to enter alert, or hidden samples needed to clear an active alert. From zero evidence, three visible samples enter alert. After one hidden sample, evidence is five and five more hidden samples are needed to clear it.

Compare five evidence before the first alert against five evidence after alert has begun. The evidence is the same but the alert state differs. This history-dependent behavior is hysteresis. The estimates assume uninterrupted samples of the indicated kind, not continuous elapsed time.


## Preserve the meaning of evidence when changing the sample rate

Return to the awareness exercise. Its visible samples add two evidence and hidden samples remove one. At five samples per second, uninterrupted visibility reaches six evidence after three completed sample intervals, or 0.6 seconds. At ten samples per second, the same per-sample rule takes 0.3 seconds.

If the intended design is a constant accumulation rate of ten evidence per second and a decay rate of five per second, scale each contribution by the elapsed simulation time represented by the sample. Assume visibility is constant throughout each interval and apply the contribution at its end.

| Sample interval | Fixed gain per sample | Rate-based gain per sample | Time to alert, fixed | Time to alert, rate-based |
|---:|---:|---:|---:|---:|
| 0.2 s | 2 | 2 | 0.6 s | 0.6 s |
| 0.1 s | 2 | 1 | 0.3 s | 0.6 s |
| 0.05 s | 2 | 0.5 | 0.15 s | 0.6 s |

This variant is separate from the integer-sample interactive exercise. Rate scaling preserves the intended accumulation under the stated constant-visibility assumption. It does not recover observations missed between samples. If the target is visible for only part of an interval, a single observation may misrepresent the actual exposure.

Specify whether evidence represents a count of observations or elapsed exposure. Test both steady visibility and brief crossings before approving a lower sensing frequency as a performance optimization. See [[Game Design/AI and NPC Behavior Design/AI Simulation and Performance Budgets|simulation budgets]] and [[Game Design/Mathematics for Game Designers/Rates Time and Frame Independence|frame independence]].
