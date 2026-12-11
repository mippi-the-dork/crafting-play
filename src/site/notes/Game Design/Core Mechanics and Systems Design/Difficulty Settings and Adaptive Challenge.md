---
{"dg-publish":true,"permalink":"/game-design/core-mechanics-and-systems-design/difficulty-settings-and-adaptive-challenge/","dg-note-properties":{}}
---

> **Status: In Progress.** Original working chapter with practical examples; further review and presentation verification pending.

Difficulty is the relationship between what a game asks a player to do and the player's ability, knowledge and available resources. A difficulty setting changes the demands of an activity. An adaptive system changes those demands in response to observed conditions. Neither is a substitute for deciding what the challenge is supposed to accomplish.

Start with [[Game Design/Core Mechanics and Systems Design/Emotional and Functional Challenge|emotional and functional challenge]]. A player may want to engage with a difficult decision without performing a demanding input sequence. Another may enjoy a demanding sequence without wanting a severe penalty for failure.

## Choose which demand to change

| Demand | Possible adjustment | Check the consequence |
|---|---|---|
| Execution precision | Wider timing window | Does the intended action still require a decision? |
| Planning | More advance information | Does the player still have useful choices? |
| Resource pressure | More recovery supplies | Does a competing use remain meaningful? |
| Punishment | Shorter restart path | Does failure still provide useful information? |
| Sustained attention | Fewer concurrent threats | Does the encounter retain its intended roles? |

Avoid treating every demand as one difficulty value. Increasing enemy health may change the number of repeated actions without changing the decision the encounter asks the player to make.

Accessibility options and difficulty options may overlap, but they serve different purposes. See [[Game Design/Game UX UI and Accessibility Design/Accessibility Design and Accommodations|accessibility design]] before making an access requirement conditional on selecting a particular difficulty.

## Check the relationships between adjusted values

In a fictional encounter, an enemy has 100 health and the player deals 25 damage per successful hit. Four hits are required. An exposed opening permits two hits, so two openings are sufficient if there is no regeneration or missed attack.

Increasing health by 30% produces 130 health and requires six hits. Three openings are now necessary. Increasing health and reducing opening duration at the same time could require substantially more cycles.

| Enemy health | Hits required | Hits per opening | Minimum openings |
|---:|---:|---:|---:|
| 100 | 4 | 2 | 2 |
| 130 | 6 | 2 | 3 |
| 130 | 6 | 1 | 6 |

The final row changes the demand much more than the health percentage suggests. Check action breakpoints, not just multipliers. Use [[Game Design/Combat Design/Combat Balancing and Tuning|combat tuning]] and [[Game Design/Core Mechanics and Systems Design/Balancing and Tuning Mechanics|balancing and tuning]] for more detailed comparisons.

## Specify when a setting takes effect

A difficulty change may apply immediately, at the next encounter or on restarting a particular activity. Decide what happens to existing enemies, partial objectives, current health and earned rewards.

For an enemy already at 30 of 100 health, changing maximum health to 130 might preserve the current 30 health, preserve the 30% fraction and produce 39 health, or defer the change. Each is a different rule. Test switching in both directions rather than assuming the same policy is harmless in every situation.

Communicate restrictions before the player commits. A setting intended to support access shouldn't unnecessarily require repeating unrelated progress.

## Adaptive challenge needs a bounded policy

An adaptive system observes selected behavior, interprets it and chooses whether to change something. Failure alone does not establish why a player struggled. The player may be experimenting, distracted, learning an optional skill or deliberately pursuing a difficult approach.

```mermaid
flowchart TD
    A["Observe eligible attempts"] --> B["Evaluate evidence"]
    B --> C{"Enough evidence?"}
    C -->|"No"| A
    C -->|"Yes"| D["Choose bounded adjustment or keep current rules"]
    D --> E["Apply at agreed boundary"]
    E --> F["Observe subsequent attempts"]
    F --> B
```

Define minimum evidence, permitted changes, limits, timing and whether the player can decline or override assistance. Use different entry and exit thresholds or a minimum interval between changes if repeated switching would undermine predictability.

As a paper example, consider adjustments only after three completed attempts at the same encounter. If at least two fail, offer a wider response window. Count the most recent three eligible attempts only, and evaluate after each eligible completion. A declined offer leaves the current rules unchanged. Do not include abandoned attempts as failures unless the intended rule explicitly treats them that way. Define a separate cooldown or suppression policy before shipping repeated offers. This example illustrates a policy, not a validated method of estimating ability.

## Exercise: compare assistance against the intended challenge

Build one encounter with an observable warning, a defensive action and a recovery opportunity. Make three versions: wider response window, reduced punishment and fewer concurrent threats. Keep other rules fixed within each comparison.

Record recognition, attempted response, successful response and what the player chooses afterward. Ask which demand changed rather than whether a version is simply easier. See [[Game Design/Playtesting Iteration and Evidence/Diagnosing Symptoms and Root Causes|diagnosing causes]] and [[Game Design/Playtesting Iteration and Evidence/Experimental Design and Controlled Iteration|controlled iteration]].

Finish with a table of supported options, their effect boundaries and the decisions they should preserve. Test combinations as well as individual settings.

For the study path, see [[Game Design/Core Mechanics and Systems Design/Core Mechanics and Systems Design|Core Mechanics and Systems Design]].
