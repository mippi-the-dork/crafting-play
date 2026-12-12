---
{"dg-publish":true,"permalink":"/game-design/combat-design/combat-design-practice-exercise/","dg-note-properties":{},"title":"Combat Design Practice Exercise"}
---

> **Status: Needs Polish.** Original combat design exercise. This abstract model can be played on paper. It isn't a simulation of real combat or an existing video game's combat system.

## Clearance Drill

You're controlling a training drone in a test arena. A target drone broadcasts which distance band its next pulse will affect. You have six beats to disable it. Your movement, attacks and defense all use the same action opportunity.

Both drones use abstract integrity points. You can see the full threat schedule. There are no random outcomes, hidden hitboxes or real-time inputs. The exercise isolates decisions about positioning, commitment, defense and resource use.

## Starting state

| Field | Initial value |
|---|---|
| Completed beats | 0 |
| Player integrity | 5 |
| Target integrity | 7 |
| Stamina | 3 (maximum 3) |
| Bolt charges | 2 |
| Distance band | Far |
| Outcome | Active |

The two bands are Near and Far. There's no intermediate position or geometry in this model. Move switches between them. A matching threat affects your current band at the time it resolves.

## Threat schedule

| Beat | Target telegraph | Danger band | Damage if unprotected in band |
|---:|---|---|---:|
| 1 | Near pulse | Near | 2 |
| 2 | Far pulse | Far | 2 |
| 3 | Idle | None | 0 |
| 4 | Near pulse | Near | 2 |
| 5 | Far pulse | Far | 2 |
| 6 | Idle | None | 0 |

The player sees the current telegraph and the schedule. The target doesn't retarget after the player chooses. The schedule is fixed for the base model.

## Actions

| Action | Requirements | Effect |
|---|---|---|
| Move (M) | Active | Switch Near and Far. |
| Recover (R) | Active | Restore 2 stamina, capped at 3. |
| Guard (G) | Active, at least 1 stamina | Spend 1 stamina, prevent the target pulse for this beat. |
| Strike (S) | Active, Near, at least 1 stamina | Spend 1 stamina, apply 2 damage to target. |
| Heavy (H) | Active, Near, at least 2 stamina | Spend 2 stamina, apply 3 damage to target. |
| Bolt (B) | Active, Far, at least 1 charge | Spend 1 charge, apply 1 damage to target. |

All valid actions take the same single beat. Heavy and Strike differ in resource cost and effect, not in real-time attack length. Recover and Guard don't move the player. Move doesn't restore stamina. There is no passive recovery or replenishment.

## Resolve the beat

1. Show the threat for the next beat.
2. Accept exactly one valid player action. Reject an illegal action without changing state, consuming a resource or advancing the beat.
3. Apply its costs and effects. Clamp integrity at zero and stamina at its cap.
4. If target integrity reaches zero, finish the beat and record Win. The target's pulse does not resolve.
5. Otherwise, apply the scheduled pulse if its danger band matches the player's current band and Guard was not chosen. Idle has no effect.
6. Finish the beat. If player integrity is zero, record Defeat. Otherwise, if this was beat six, record Timeout. In all other cases, the drill remains Active.

Win, Defeat and Timeout are terminal. No more actions may be accepted. Guard only protects this beat and isn't persistent. No other passive effects occur.

The beat trace emphasizes the ordering rule. Winning skips retaliation. A rejected request never advances the beat.

```mermaid
flowchart TD
    A["Show next threat"] --> B{"Valid action?"}
    B -->|No| A
    B -->|Yes| C["Apply costs and effects"]
    C --> D{"Target at zero?"}
    D -->|Yes| W["Win"]
    D -->|No| P["Resolve scheduled pulse"]
    P --> F["Finish beat and check outcome"]
```

## Worked route A: conserve stamina and reposition

The table shows the state after each accepted action and its corresponding threat resolution.

| Beat | Action | Band | Player integrity | Target integrity | Stamina | Bolts | Outcome |
|---:|---|---|---:|---:|---:|---:|---|
| 1 | B | Far | 5 | 6 | 3 | 1 | Active |
| 2 | M | Near | 5 | 6 | 3 | 1 | Active |
| 3 | S | Near | 5 | 4 | 2 | 1 | Active |
| 4 | S | Near | 3 | 2 | 1 | 1 | Active |
| 5 | S | Near | 3 | 0 | 0 | 1 | Win |

The first Bolt is useful because the near pulse cannot reach the Far band. The player moves into Near during the far pulse, then commits to three strikes. They trade two integrity points for progress on beat four. The final blow ends the drill before the next pulse.

The route A trace includes the initial state at beat zero. Bars show target integrity and the line shows player integrity. The target reaches zero on beat five before its pulse can resolve.

```mermaid
xychart-beta
    title "Route A integrity"
    x-axis "Completed beats" [0, 1, 2, 3, 4, 5]
    y-axis "Integrity" 0 --> 8
    bar [7, 6, 6, 4, 2, 0]
    line [5, 5, 5, 5, 3, 3]
```

## Worked route B: defend and recover

| Beat | Action | Band | Player integrity | Target integrity | Stamina | Bolts | Outcome |
|---:|---|---|---:|---:|---:|---:|---|
| 1 | M | Near | 3 | 7 | 3 | 2 | Active |
| 2 | S | Near | 3 | 5 | 2 | 2 | Active |
| 3 | S | Near | 3 | 3 | 1 | 2 | Active |
| 4 | G | Near | 3 | 3 | 0 | 2 | Active |
| 5 | R | Near | 3 | 3 | 2 | 2 | Active |
| 6 | H | Near | 3 | 0 | 0 | 2 | Win |

Now Guard prevents the second near pulse, Recover prepares the last attack and Heavy uses the available opening. Compare the two routes. Both succeed with three integrity points, but arrive at different end states. One ends sooner and spends a bolt, while the other preserves both charges.

## Count the possible histories

These counts were generated by enumerating every valid action from each reachable state. Histories stop as soon as an outcome becomes terminal. The active columns count only histories still in progress at the end of that beat. New terminal outcomes are counted at their actual stopping beat.

| Beat completed | Distinct active states | Active histories | New Win histories | New Defeat histories | New Timeout histories |
|---:|---:|---:|---:|---:|---:|
| 0 | 1 | 1 | 0 | 0 | 0 |
| 1 | 4 | 4 | 0 | 0 | 0 |
| 2 | 15 | 17 | 0 | 0 | 0 |
| 3 | 46 | 73 | 0 | 0 | 0 |
| 4 | 110 | 291 | 0 | 6 | 0 |
| 5 | 196 | 1,049 | 14 | 91 | 0 |
| 6 | 0 | 0 | 99 | 0 | 4,055 |

Across the complete drill there are 113 winning action histories, 97 defeat histories and 4,055 timeout histories. Those histories end in 346 distinct terminal states when completed beat and outcome are included, including 20 distinct winning terminal states.

Those numbers don't tell you how likely a person is to win. We haven't assigned a probability to any player choice. They describe the space of valid strategies under the rules.

To reproduce the table, begin with one history at the starting state. For each active state, apply every valid action once. Add the incoming history count to the resulting state. Separate terminal results from active states, then repeat using only active states.

## Acceptance tests

| Test | Situation | Expected |
|---|---|---|
| T01 | Request Strike while Far on beat 1 | Rejected, all initial values unchanged. |
| T02 | Move on beat 1 | Near, player integrity 3, completed beat 1. |
| T03 | Bolt on beat 1 | Far, player integrity 5, target integrity 6, bolts 1. |
| T04 | Recover at maximum stamina | Accepted, stamina stays 3, beat advances. |
| T05 | From Near, 1 stamina, request Heavy | Rejected, no effects or beat advance. |
| T06 | Guard against a matching pulse with 1 stamina | Stamina becomes 0, no pulse damage, beat advances. |
| T07 | Move from Far into Near on beat 2 | Far pulse misses after the movement. |
| T08 | Move from Near into Far on beat 2 | Far pulse hits for 2 unless the state is terminal. |
| T09 | Strike a Near target with 2 integrity on beat 4 | Target reaches 0, Win, near pulse is skipped. |
| T10 | Take a matching pulse with 2 integrity while unguarded | Player reaches 0, Defeat, no future actions. |
| T11 | Recover on beat 6 with target still active | Timeout if player survives, no further attacks allowed. |
| T12 | Request Bolt with zero charges | Rejected, no damage or advance. |
| T13 | Any request after Win, Defeat or Timeout | Rejected, terminal state unchanged. |

T05 through T12 describe test fixtures rather than complete paths from the initial state. Build the exact preconditions when testing the transition function. If you use a save system, record the completed beat and outcome so a reload doesn't repeat the last accepted cost.

## Tune one variable

Increase the near pulse damage from two to three on beats one and four. Leave everything else unchanged, including far pulse damage.

| Terminal result | Base | Higher near damage |
|---|---:|---:|
| Win histories | 113 | 36 |
| Defeat histories | 97 | 187 |
| Timeout histories | 4,055 | 2,604 |
| Distinct winning terminal states | 20 | 8 |

Both worked routes still win, now ending with two player integrity. The stronger pulse removes other valid success paths and causes some histories to terminate earlier, which also changes the total number of histories. That isn't a controlled measurement of a human player's success rate.

An alternative change is making Guard cost zero stamina. It produces 160 winning histories under the original damage schedule. That may open more defensive options, but Guard still spends an action and can delay the objective.

### Predict the effect of changing resolution order

Return to the original Clearance Drill, not the later movement-reward variant. Keep the initial state, threat schedule, actions and resource costs unchanged. Change one rule: after applying the player's action, always resolve the scheduled pulse if it matches the player's current band and they did not Guard, even when the target reaches zero. If both drones reach zero on the same beat, record Defeat in this variant. Otherwise record Win if the target reaches zero. Keep Timeout at beat six for surviving active drills.

Before enumerating routes, inspect this independent fixture immediately before beat four: player integrity 2, target integrity 2, stamina 1, no bolts, Near. Strike is legal and reduces the target to zero. Beat four schedules a two-damage Near pulse.

> [!example]- Worked answer
> In the original drill, Strike wins immediately and the pulse is skipped. Player integrity remains 2. In the variant, the pulse still resolves, both integrity values reach zero, and the declared tie policy records Defeat. The same action and damage values produce a different terminal outcome.

Now enumerate the variant's histories from the actual original starting state. Do not assume the independent fixture above is reachable from that start. Compare the results with the original counts. Identify which winning routes become defeats and whether any winning routes remain. This teaches why resolution order is a design rule rather than a minor implementation detail.

A useful follow-up is to give players the variant before they attempt it. If they expect the final attack to suppress retaliation because they learned the original rule, investigate how the changed policy is communicated. Do not present an unfamiliar rule as evidence of poor combat skill.

## Run a small playtest

Hand a participant the starting state, schedule, action table and resolution rules. Don't show the worked routes until after their attempt. Ask them to verbalize their plan before a few decisions, or observe without interruption and ask about their reasoning afterward.

Record whether they noticed the current band, predicted which pulse would hit, understood the stamina cost and recognized the six-beat limit. If several players misunderstand what Move does, don't lower damage before checking how the band and telegraph are presented.

You can build a second version with the same rules and a more readable presentation, then compare comprehension. Use [[Game Design/Combat Design/Combat Playtesting\|combat playtesting]] and [[Game Design/Playtesting Iteration and Evidence/Playtesting Practice Exercise\|the playtesting exercise]] to plan the study.

## Extend the drill

Once the baseline works, add a third distance band, a second enemy or a variable attack commitment. Each extension changes the state model. Document its legal actions and resolution order before adding new content.

A real-time prototype could use the same basic trade-offs, but you'd need to define actual action timing, collision, input, feedback and interruption. See [[Game Design/Combat Design/Attack Timing and Commitment\|attack timing]], [[Game Design/Combat Design/Hitboxes Hurtboxes and Spatial Combat\|spatial combat]] and [[Game Design/Combat Design/Combat Documentation and Production\|combat documentation]].

## Variant: reward movement with stamina

Return to the original six-beat model. Change exactly one rule. Move still switches between Near and Far, but now also restores one stamina, capped at three. Recover still restores two. All other actions, costs, threat scheduling and resolution order stay unchanged.

Try this route before looking at the totals.

| Beat | Action | Band | Player integrity | Target integrity | Stamina | Bolts |
|---:|---|---|---:|---:|---:|---:|
| 1 | B | Far | 5 | 6 | 3 | 1 |
| 2 | M | Near | 5 | 6 | 3 | 1 |
| 3 | H | Near | 5 | 3 | 1 | 1 |
| 4 | M | Far | 5 | 3 | 2 | 1 |
| 5 | M | Near | 5 | 3 | 3 | 1 |
| 6 | H | Near | 5 | 0 | 1 | 1 |

This wins with full integrity. The same sequence under the base rule fails to execute its final Heavy because Move never restores stamina. The player reaches beat six with only one stamina, and Heavy requires two.

Enumerate again using the same procedure as the base model.

| Result | Base | Movement recovery |
|---|---:|---:|
| Win histories | 113 | 139 |
| Defeat histories | 97 | 97 |
| Timeout histories | 4,055 | 4,348 |
| Distinct winning terminal states | 20 | 22 |
| Win histories with full player integrity | 1 | 2 |

These are exact counts of valid action histories under the stated rules, not probabilities for human players. The added recovery makes some previously illegal action sequences legal, so the total number of terminal histories changes too.

Does movement become more interesting or simply more rewarding? The alternative may encourage relocation, which is the intended design question. It may also reduce the role of Recover. Ask a participant to explain when they chose each action, and compare a version where the new recovery is clearly communicated.

For a follow-up, change the recovery back to zero and instead experiment with a different starting stamina. Don't combine two changes until you've examined their separate effects. See [[Game Design/Combat Design/Combat Loops and Decision Making\|combat decision loops]] and [[Game Design/Combat Design/Combat Balancing and Tuning\|balance]] for evaluating the result.


## Check the resolution-order variant against the baseline

The earlier simultaneous-retaliation variant changes only the terminal ordering. Enumerating its legal action histories produces the following comparison. Predict the result before revealing it.

> [!example]- Verified enumeration
>
> | Result | Original | Retaliation also resolves on the winning beat |
> |---|---:|---:|
> | Win histories | 113 | 113 |
> | Defeat histories | 97 | 97 |
> | Timeout histories | 4,055 | 4,055 |
> | Distinct winning terminal states | 20 | 20 |
>
> The terminal ordering changes outcomes or remaining integrity without changing the actions available before the last blow. This is an independent paper-model enumeration, not a measured player success rate.

Compare a winning route that ends on an idle beat with one that ends in the threatened band during a pulse. Check whether the player's remaining integrity changes even when the result stays Win. Use the result to specify the intended reward for completing a threat before its response resolves.

If you implement this variant, keep it separate from the original rule fixture. Do not silently change the published base model. See [[Game Design/Combat Design/Combat Documentation and Production|combat contracts]] and [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability|state-based enumeration]].
