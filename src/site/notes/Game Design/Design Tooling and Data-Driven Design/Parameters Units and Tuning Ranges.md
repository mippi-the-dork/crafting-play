---
{"dg-publish":true,"permalink":"/game-design/design-tooling-and-data-driven-design/parameters-units-and-tuning-ranges/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Choose parameters that describe the intended behavior.

A movement system exposes a jump impulse, gravity scale and maximum vertical speed. A designer wants a jump that's one meter high and takes 0.4 seconds to reach its apex. The existing parameters are valid from an implementation perspective but make that design question harder to answer.

## Design the controls around the goal

| Parameter kind | Example |
|---|---|
| Direct design target | Jump apex height in meters. |
| Derived value | Initial vertical velocity calculated from height and time. |
| Constraint | Maximum number of active projectiles. |
| Presentation control | How quickly a highlight fades. |

Don't expose two independent values that secretly control the same result. If a jump is defined by height and time to apex, calculate gravity and launch speed from those values under a stated model. If an advanced override is needed, show which values now take precedence.

A hard range defines allowed values. A soft range is a convenient editing range and may permit values beyond it. A default is a starting point, not a promise that every valid value is enjoyable.

Test zero, negative, minimum, maximum, just outside the allowed bounds and non-finite values where numeric types permit them. A zero cooldown might mean an intentional instant action or an invalid division. Specify the meaning before authoring.

See [[Game Design/Camera Movement and Traversal Design/Jump Design and Trajectories\|jump design]] for an example of deriving useful parameters, [[Game Design/Mathematics for Game Designers/Numbers Units and Ratios\|units and ratios]] for conversion, and [[Game Design/Procedural Content Design/Parameterization and Designer-Facing Controls\|procedural authoring controls]] for parameter dependencies.

## Test the limits of derived parameters

A jump is specified by height h and time to apex t. Under constant acceleration, gravity magnitude is 2h / t² and initial upward speed is 2h / t. With h = 1 meter and t = 0.5 seconds, gravity magnitude is 8 m/s² and launch speed is 4 m/s.

If t approaches zero at the same height, both values grow. A tool might accept a tiny positive number but produce motion that can't be handled well by the simulation. Separate mathematical validity from a useful authoring range.

| Input | Example policy |
|---|---|
| Negative height | Reject for an upward jump target. |
| Zero apex time | Reject under this model. |
| Very small positive time | Warn or reject based on measured implementation limits. |
| Valid height and time | Calculate and display derived values. |

Check the preview against the actual movement system before relying on it. The equations assume constant vertical acceleration, no collision and compatible units. See [[Game Design/Camera Movement and Traversal Design/Jump Design and Trajectories\|jump design]], [[Game Design/Mathematics for Game Designers/Kinematics Speed and Acceleration\|kinematics]] and [[Game Design/Technical Game Design/Gameplay Timing and Simulation Boundaries\|simulation boundaries]].


## Make feel parameters usable by the people tuning them

A designer should be able to tell whether a value is seconds, milliseconds, meters per second or a normalized gain. Expose an understandable control and document dependent values instead of asking a designer to reverse-engineer an opaque multiplier.

| Parameter | Test case |
|---|---|
| Input buffer lifetime | Zero and maximum, inclusive expiry |
| Camera response half-life | Small and large values, moving target |
| Attack contact time | Retimed animation and interruptions |
| Brake acceleration | Faster travel and short stopping lane |
| Secondary feedback intensity | Zero and maximum, information still readable |

Save named baseline presets for controlled comparisons. Store the changed fields and build alongside the test results. A prototype's useful range is not necessarily the safe range for a shipped game. See [[Game Design/Camera Movement and Traversal Design/Movement Tuning and Playtesting\|Movement Tuning and Playtesting]] and [[Game Design/Core Mechanics and Systems Design/Game Feel Practice Exercise\|Game Feel Practice Exercise]].

## A tuning sheet needs constraints, not just sliders

Consider a repair tool that has a minimum effective range of 0.5 m, maximum of 2 m and cooldown of 0.8 s. These fictional values have different units and a relationship between the two ranges.

| Field | Unit | Validation |
|---|---|---|
| Minimum range | m | At least zero |
| Maximum range | m | At least minimum range |
| Cooldown | s | At least zero, zero behavior specified |

Reject or clearly resolve inverted ranges. A slider can constrain an individual value without ensuring the combination is valid. Provide a known baseline, explain exceptions and record a version when tuning data changes. See [[Game Design/Core Mechanics and Systems Design/Designing Player Actions and Interactions\|Designing Player Actions and Interactions]] and [[Game Design/Camera Movement and Traversal Design/Movement Tuning and Playtesting\|Movement Tuning and Playtesting]].

## Separate a player's design target from an implementation limit

An ability throws a projectile at a target 12 meters away. At a constant speed of 24 m/s, the ideal travel time is 0.5 seconds. A designer may want to tune travel time rather than speed.

For a fixed authored distance and positive desired duration, speed is distance divided by duration. At 0.25 seconds the required speed is 48 m/s. If the engine has a measured reliable speed limit of 40 m/s for this setup, that duration is outside the supported authoring range.

Show the derived speed and explain the constraint. A mathematically valid value isn't necessarily an acceptable runtime configuration. Don't secretly clamp the speed and leave the duration presented as though it still matches the requested target.

This simplified model ignores acceleration, obstruction and moving targets. Test the implementation at its real supported boundaries with engineering. See [[Game Design/Mathematics for Game Designers/Numbers Units and Ratios\|Numbers Units and Ratios]] and [[Game Design/Mathematics for Game Designers/Geometry Bounds and Intersection Tests\|Geometry Bounds and Intersection Tests]].

## Know whether a multiplier is additive or multiplicative

Two upgrades each increase movement speed by 20%. If the base speed is 5 m/s, adding both bonuses before applying them gives

$$
v=5(1+0.2+0.2)=7
$$

Applying them independently in sequence gives

$$
v=5(1.2)(1.2)=7.2
$$

Neither rule is automatically correct. The difference grows with more stacking bonuses. Write the stacking policy near the values, not just in an unrelated implementation comment.

| Rule | Two bonuses | Three bonuses |
|---|---:|---:|
| Additive to base | 7 m/s | 8 m/s |
| Multiplicative | 7.2 m/s | 8.64 m/s |

Display the base speed, active modifiers, final speed and any cap in the debug view. If a cap is reached, players and designers need to understand why another upgrade doesn't increase movement. Make sure the tooltip describes the same operation as the game.

> [!EXAMPLE]- Practice
> At base speed 5, one +20% modifier and one -20% modifier cancel under additive stacking. With multiplicative stacking the result is 4.8 m/s, because 1.2 × 0.8 = 0.96.

See [[Game Design/Mathematics for Game Designers/Numbers Units and Ratios\|percentages]] and [[Game Design/Mathematics for Game Designers/Growth Curves and Diminishing Returns\|growth curves]].

For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].

## Check tuning constraints in a spreadsheet

[Download the tuning range validation workbook (.xlsx)](/downloads/tuning-range-validation.xlsx). Open in Excel or import into Google Sheets through File > Import > Upload. The green cells are inputs. Invalid and missing values are flagged in the validity column, including three blank practice rows.

### Build the sheet yourself

Create a sheet with columns A through D for minimum range (m), maximum range (m), cooldown (s) and validity. Enter the repair tool baseline in row 2: 0.5, 2, 0.8.

In D2 enter:

```
=IF(AND(COUNT(A2:C2)=3,A2>=0,B2>=A2,C2>=0),"Pass","Check")
```

Copy the formula down. Try the following rows.

| Minimum | Maximum | Cooldown | Expected |
|---:|---:|---:|---|
| 0.5 | 2 | 0.8 | Pass |
| 2 | 0.5 | 0.8 | Check |
| 0.5 | 2 | -1 | Check |
| 0.5 | 2 | 0 | Pass |

Zero cooldown passes the numeric constraint, but the action still needs a defined zero-cooldown behavior. A pass doesn't imply that the tuning feels good or that the data importer will accept it. Treat the sheet as a design review aid, then test the actual data path.


> [!TIP] Test a missing value
> Remove the cooldown from the first row. The result should change to Check. Enter zero instead and it should change to Pass. A missing value and an explicitly authored zero are different data states.

If your project needs stricter constraints, write them next to the parameter definition before changing the formula. For example, if a particular action must have a strictly positive cooldown, replace `C2>=0` with `C2>0` for that action's validation rule.

## Offer controls that match the useful scale of a parameter

A designer tunes the lifetime of short-lived effects from 0.1 seconds through 10 seconds. Equal steps on a linear slider devote most of its travel to the longer durations. The difference between 0.1 and 0.2 seconds may matter considerably more than the difference between 9.1 and 9.2 seconds.

A logarithmic mapping is one possible control for strictly positive values. If normalized slider position is x between zero and one, the mapped duration is:

$$
t = t_{min}(t_{max}/t_{min})^x
$$

For the range above:

| Slider position | Linear duration | Logarithmic duration |
|---:|---:|---:|
| 0% | 0.10 s | 0.10 s |
| 25% | 2.575 s | 0.316 s |
| 50% | 5.05 s | 1.00 s |
| 75% | 7.525 s | 3.162 s |
| 100% | 10.00 s | 10.00 s |

```mermaid
xychart-beta
    title "Duration control mapping"
    x-axis ["0%","25%","50%","75%","100%"]
    y-axis "Seconds" 0 --> 10
    line [0.1,2.575,5.05,7.525,10]
    line [0.1,0.316,1,3.162,10]
```

The first line is linear and the second is logarithmic. The underlying authored value is still a duration in seconds. Give the designer a numeric field for precise entry. If zero has a special meaning such as disabling an effect, provide a separate explicit choice; a logarithmic mapping cannot include zero.

Choose the mapping based on actual tuning tasks. A narrow interval with meaningful equal increments may work better with a linear control. Test the control with the people who tune the feature. See [[Game Design/Design Tooling and Data-Driven Design/Designer-Facing Tool UX|editor UX]].

## Expose dependencies between controls

Two individually reasonable parameters can create an unreasonable combination. Consider an enemy that fires a burst of three shots with a 0.2-second interval between consecutive shots. Its burst starts at time zero, with subsequent shots at 0.2 and 0.4 seconds.

Suppose the designer specifies a cooldown of 0.3 seconds between burst starts. The next burst would begin before the previous one finishes. Whether that is allowed depends on the weapon's behavior contract.

| Burst start interval | Result if overlap is prohibited |
|---:|---|
| 0.3 s | Invalid |
| 0.4 s | Boundary: requires defined same-time ordering |
| 0.6 s | 0.2 s between last shot and next start |

A different contract might measure cooldown from the final shot instead. In that case a 0.3-second cooldown produces a 0.7-second interval between burst starts. Label the control according to its meaning, not merely its unit.

Show the derived burst duration next to the editable fields. If the number of shots is one, the duration between first and last shot is zero. If the count can be zero, define whether this disables firing or is an invalid definition.

Try changing the shot count while keeping the shot interval constant. Identify which configurations become invalid and whether a designer can predict that before testing in a level.

Use [[Game Design/Design Tooling and Data-Driven Design/Authoring Defaults and Validation Rules|validation rules]] to enforce the selected contract rather than silently adjusting another parameter.

## Interactive exercise: Burst Timing Contract

```play-lab
burst-dependency
```

Start with three shots, two tenths of a second between shots and three tenths cooldown. Compare measuring cooldown from the first and final shot. Find the exact boundary where one burst ends as another begins. The model reports that boundary separately because execution ordering is a feature contract, not a mathematical consequence.
