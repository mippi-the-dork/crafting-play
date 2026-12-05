---
{"dg-publish":true,"permalink":"/game-design/design-tooling-and-data-driven-design/parameters-units-and-tuning-ranges/","dg-note-properties":{}}
---

> **Status: Under Review.** Choose parameters that describe the intended behavior.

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

Save named baseline presets for controlled comparisons. Store the changed fields and build alongside the test results. A prototype's useful range is not necessarily the safe range for a shipped game. See [[Game Design/Camera Movement and Traversal Design/Movement Tuning and Playtesting\|Movement Tuning and Playtesting]] and [[Game Design/Core Mechanics and Systems Design/Game Feel Practicum\|Game Feel Practicum]].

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

For the study path, see [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|Design Tooling and Data-Driven Design]].
