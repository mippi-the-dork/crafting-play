---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/game-mathematics-practice-exercise/","dg-note-properties":{},"title":"Game Mathematics Practice Exercise"}
---

> **Status: Polished.** Original worked exercise connecting math, tuning and verification.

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
| (1, 1) | $\sqrt{2}$ | Yes, angular boundary |
| (-2, 0) | 2 | No, behind |
| (6, 0) | 6 | No, outside range |
| (0, 0) | 0 | No, special case |

## 2. Check damage and timing

Each accepted shot rolls one independent, uniform integer ticket from 0 through 9. Tickets 0-7 deal 8 damage and tickets 8-9 deal 18 damage. Expected damage is 0.8 × 8 + 0.2 × 18 = 10.

Assume an eligible target stays still, has 24 health, and no mitigation. The turret starts its firing timer at elapsed time zero and fires every 0.5 simulation seconds. No shot at time zero. The third accepted shot always defeats a surviving target under these damage rules. Stop immediately on defeat; do not schedule further damage or consume further tickets for this target.

| Event | Result |
|---|---|
| Defeat on first shot | 0% |
| Defeat by second shot | 36% |
| Defeat by third shot | 100% |
| Expected shots to defeat | 2.64 |
| Expected defeat time | 1.32 seconds |

The second shot defeats the target if at least one of the two shots deals 18. Of the 100 equally likely ordered pairs of tickets, 64 contain two low-damage tickets and 36 contain at least one high-damage ticket. The remaining 64% require a third shot. This is a stopping-time model, not merely health divided by expected damage.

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

## Extend Relay Turret with an obstruction

Keep the original damage rules and add a wall. Treat the turret and target as points in the 2D world. The wall is a closed vertical segment from (2, -1) to (2, 1). A shot requires the original angular and distance tests and an unobstructed segment from turret to target. Touching the wall counts as blocked.

| Target | Original eligibility | Result with wall |
|---|---|---|
| (3, 0) | Yes | Blocked |
| (4, 3) | Yes | Clear |
| (1, 1) | Yes | Clear |
| (4, 2) | Yes | Blocked at wall endpoint |
| (3, 4) | No | Outside angle |

For (4, 3), the sight line crosses x = 2 at y = 1.5, outside the wall. For (4, 2), the crossing is at y = 1, exactly on its endpoint. Try the cases on graph paper using [[Game Design/Mathematics for Game Designers/Geometry Bounds and Intersection Tests\|Geometry Bounds and Intersection Tests]].

Now change the timing. Start with the original 0.5-second shot interval and make a target lose eligibility from time 0.4 through 0.8 seconds inclusive. Under a fixed schedule that skips ineligible shots without resetting the timer, the scheduled events at 0.5, 1.0 and 1.5 seconds are skipped, accepted and accepted, respectively, assuming the target remains alive and otherwise eligible. The first accepted shot occurs at 1.0 seconds.

If the firing timer resets whenever a target is lost, specify when it restarts. For example, if eligibility is regained at a recorded event at 0.9 seconds and the timer restarts then, the first shot occurs at 1.4 seconds. The fixed schedule would still produce its first accepted shot at 1.0 seconds. Don't reuse the original expected defeat time in either case. Both policies change when accepted shots can occur.

| What to inspect | Expected evidence |
|---|---|
| Geometry | Range, angle and obstruction each have a separate result. |
| Timing | Scheduled shot events and skipped shots are distinguishable. |
| Damage | A random ticket is drawn only for an accepted shot. |
| Feedback | The warning effect and actual attack use the same eligibility contract. |

Apply this exercise to [[Game Design/AI and NPC Behavior Design/AI Perception and Awareness\|AI Perception and Awareness]], [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries\|Gameplay Timing and Simulation Boundaries]] and [[Game Design/Core Mechanics and Systems Design/Game Feel Practice Exercise\|Game Feel Practice Exercise]].

For the study path, see [[Game Design/Mathematics for Game Designers/Mathematics for Game Designers\|Mathematics for Game Designers]].

## Variant: increase the target's integrity

Return to the original unobstructed Relay Turret exercise. Keep the 0.5-second shot interval, independent ticket draws and all geometry unchanged. The target's starting health is now 32 rather than 24. A low shot still deals 8 and a high shot deals 18.

Predict the possible stopping times before running a simulation. The first shot can't defeat this target. Two shots suffice only when both are high. By three shots, at least one high shot suffices. Runs with two high shots in the first pair have already ended and must not be counted again as third-shot defeats. Four low shots already deal 32 damage.

The chance of two high shots is $0.2^2=0.04$. The chance of three low shots is $0.8^3=0.512$. We need to account for the runs that already ended on the second shot.

| First defeat on shot | Probability | Elapsed time |
|---:|---:|---:|
| 2 | 4% | 1.0 s |
| 3 | 44.8% | 1.5 s |
| 4 | 51.2% | 2.0 s |

The expected defeat time is the sum of each time multiplied by its probability.

$$
\begin{aligned}
E[t]&=0.04(1)+0.448(1.5)\\
&\quad+0.512(2)\\
&=1.736
\end{aligned}
$$

The result is 1.736 simulation seconds. This is the expected elapsed time across repeated runs, not a possible individual defeat time. The original model averaged 1.32 seconds, so an average-damage shortcut would miss the exact effect of the discrete hit thresholds.

## Variant: change the damage weight

Return to 24 health. Change tickets 7 through 9 to high damage, leaving tickets 0 through 6 at low damage. The high-shot probability is now 0.3. The probability of defeat on the second shot is 1 - 0.7² = 0.51. The other 49% of runs end on the third shot.

The expected number of accepted shots is 2(0.51) + 3(0.49) = 2.49. With continuous eligibility and the same interval of 0.5 seconds, the expected defeat time is 1.245 seconds. Compare this change with reducing the shot interval instead. The two changes may affect the same average time but produce different damage feedback and movement opportunities.

### Verify your model

- [ ] Every accepted shot draws exactly one ticket.
- [ ] The run ends immediately when cumulative damage meets the health threshold.
- [ ] No further shots or ticket draws occur after defeat.
- [ ] The probabilities of first defeat sum to one for each health and ticket-weight variant.
- [ ] Replaying the original 24-health case gives the original distribution.

If a target becomes ineligible and shots are skipped, the distribution of accepted shots isn't necessarily the distribution of elapsed time. Return to the obstruction and timing exercise to define that schedule separately.

See [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions\|expected outcomes]] and [[Game Design/Combat Design/Combat Balancing and Tuning\|combat breakpoints]] for how the model informs designer decisions.

## Variant: evaluate a fixed firing schedule with intermittent eligibility

Return to the original Relay Turret damage rules and 24-health target. Keep the independent ticket draws and 0.5-second schedule, with no shot at time zero. In this variant, the target is eligible only on scheduled shots 2, 4 and 5. Assume no healing, damage from other sources or movement between accepted shots. Stop the run immediately at defeat.

| Scheduled shot | Elapsed time | Eligible? |
|---:|---:|---|
| 1 | 0.5 s | No |
| 2 | 1.0 s | Yes |
| 3 | 1.5 s | No |
| 4 | 2.0 s | Yes |
| 5 | 2.5 s | Yes |

No random ticket is drawn for a skipped shot. The first accepted shot cannot defeat the target, and the second accepted shot defeats it with probability 0.36. The remaining runs end on the third accepted shot.

> [!EXAMPLE]- Reveal the expected elapsed time
> Defeat occurs at 2.0 seconds with probability 0.36, or at 2.5 seconds with probability 0.64.
>
> $E[t]=0.36(2.0)+0.64(2.5)=2.32$ seconds.
>
> Expected accepted shots remain 2.64, but expected elapsed time increases from 1.32 to 2.32 seconds.

Now change eligibility so the first three scheduled shots are accepted. The original distribution and 1.32-second expected time return.

### Verify the schedule and distribution

- [ ] Enumerate the ten possible first tickets and ten possible second tickets.
- [ ] For each surviving two-shot sequence, enumerate the ten third tickets.
- [ ] Weight each terminal sequence by its actual probability, rather than giving two-shot and three-shot sequences equal weight.
- [ ] Check that terminal probabilities sum to one.
- [ ] Verify that skipped events never consume a ticket.
- [ ] Compare expected accepted shots and elapsed time separately.

This model assumes a fixed eligibility schedule independent of the damage outcomes until defeat. If a high-damage shot causes a target to move behind cover, the schedule can depend on previous random outcomes and needs a different state model. See [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions|outcome distributions]] and [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries|simulation timing]].
