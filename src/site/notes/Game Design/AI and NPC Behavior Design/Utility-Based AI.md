---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/utility-based-ai/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on selecting between competing actions using scores.

A wounded guard wants to heal, defend its post and fight the player. A fixed priority can make one behavior dominate every situation. Utility selection can express how attractive the eligible choices are under current conditions.

A utility score is a designer-defined value used for comparison. It isn't a measured probability or a player's satisfaction.

## Compare a simple example

Let health deficit H and threat T range from 0 to 1. These are authored inputs, not physical measurements.

| Action | Eligibility | Example score |
|---|---|---|
| Heal | Healing item available | 0.8 × H |
| Retreat | Reachable safe destination | 0.6 × T + 0.3 × H |
| Defend | Post reachable | 0.5 × (1 - H) + 0.2 × T |

If H = 0.75 and T = 0.5, scores are Heal 0.60, Retreat 0.525, Defend 0.225. Heal wins if eligible. If no item is available, exclude Heal rather than accidentally choosing an impossible action because its score is high.

Scores from the example above, assuming all actions are eligible. These are authored scores. They are not probabilities.

```mermaid
xychart-beta
    title "Utility score"
    x-axis ["Heal", "Retreat", "Defend"]
    y-axis "Score" 0 --> 1
    bar [0.6, 0.525, 0.225]
```

## Avoid unstable choices

Scores that cross back and forth can cause an agent to constantly switch actions. Consider a minimum commitment period, a switching cost or a threshold difference before interrupting. Define an override for urgent changes.

Normalize inputs deliberately, document weights and identify which score terms matter. A response curve can make healing much more attractive at low health without making minor damage dominate every decision. Specify tie rules and whether the system ever chooses randomly among options.

Bill Merrill's *Building Utility Decisions into Your Existing Behavior Tree* and Kevin Dill's *Dual-Utility Reasoning* in the *Game AI Pro* series are further reading. See [[Game Design/AI and NPC Behavior Design/AI Decision Making and Behavior Architecture\|decision architecture]] for combining approaches.

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].

[[Game Design/Mathematics for Game Designers/Functions Curves and Graphs\|Functions and graphs]] help compare utility score shapes. [[Game Design/Design Tooling and Data-Driven Design/Authoring Defaults and Validation Rules\|Validation]] can reject invalid score inputs and unsupported eligibility configurations.
