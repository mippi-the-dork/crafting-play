---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/game-mathematics-practicum/","dg-note-properties":{}}
---

> **Status: Under Review.** Original worked exercise connecting math, tuning and verification.

## Relay Turret

You're designing a stationary turret that only shoots at targets in its detection region. It has an optional random damage bonus. Use a spreadsheet, calculator or tiny prototype to check the following rules.

A 2D world uses meters, +x right and +y up. The turret is at (0, 0), faces (1, 0), has radius 5 meters inclusive and a horizontal half-angle of 45 degrees inclusive. A target coincident with the turret is ineligible. There are no obstacles in this model.

## 1. Test geometry

For each target, calculate the displacement and length. Check the distance and then the normalized dot product against cos(45°). Use the exact threshold or an explicitly documented numerical tolerance.

| Target position | Distance | Eligible? |
|---|---:|---|
| (3, 0) | 3 | Yes |
| (3, 4) | 5 | No, outside angle |
| (4, 3) | 5 | Yes |
| (1, 1) | sqrt(2) | Yes, angular boundary |
| (-2, 0) | 2 | No, behind |
| (6, 0) | 6 | No, outside range |
| (0, 0) | 0 | No, special case |

## 2. Check damage and timing

Each accepted shot rolls one independent, uniform integer ticket from 0 through 9. Tickets 0-7 deal 8 damage and tickets 8-9 deal 18 damage. Expected damage is 0.8 × 8 + 0.2 × 18 = 10.

Assume an eligible target stays still, has 24 health, and no mitigation. The turret starts its firing timer at elapsed time zero and fires every 0.5 simulation seconds. No shot at time zero. The third shot always ends the attack if the target is still alive.

| Event | Result |
|---|---|
| Defeat on first shot | 0% |
| Defeat by second shot | 36% |
| Defeat by third shot | 100% |
| Expected shots to defeat | 2.64 |
| Expected defeat time | 1.32 seconds |

The second shot defeats the target if at least one of the two shots deals 18. The remaining 64% require a third shot. This is a stopping-time model, not merely health divided by expected damage.

There are two independent questions here: whether a target is eligible, and what damage an accepted shot produces. The damage table assumes a stationary eligible target.

```mermaid
flowchart TD
    A["Target displacement"] --> B{"Nonzero and within radius?"}
    B -->|"No"| X["Ineligible"]
    B -->|"Yes"| C{"Within half-angle?"}
    C -->|"No"| X
    C -->|"Yes"| D["Eligible target"]
    D --> E["Accepted shot"]
    E -->|"Tickets 0 to 7"| F["8 damage"]
    E -->|"Tickets 8 to 9"| G["18 damage"]
```

## 3. Tune and test

Change the rare bonus weight or the shot interval, one at a time. Recalculate the chances and expected time. If damage changes, the three-shot bound might no longer hold. If the turret rotates or the target moves, the spatial eligibility must be evaluated on the stated schedule. Add those rules before assuming the calculations still apply.

Check the exact integer tickets, geometric boundaries and update schedule independently. Then prototype telegraphing, player feedback and movement through the cone. A verified calculation doesn't prove an encounter is fair or fun.

Read [[Game Design/Mathematics for Game Designers/Dot Product and Directional Tests\|direction testing]], [[Game Design/Mathematics for Game Designers/Weighted Random Selection\|weighted selection]], [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions\|expected values]] and [[Game Design/Mathematics for Game Designers/Rates Time and Frame Independence\|time steps]] for the building blocks.

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].
