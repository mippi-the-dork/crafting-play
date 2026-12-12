---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/vehicle-handling-and-game-feel/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter with practical examples and test cases.

Driving isn't just character movement at a higher speed. The player steers a vehicle that has a heading, a velocity, a turning limit and some relationship to the surface. A heavy truck, an arcade kart and a spacecraft may all move fast, but they offer different kinds of control.

## Choose the experience first

| Intended handling | What the player learns |
|---|---|
| Direct arcade steering | Read the road, choose a line and make quick corrections |
| Momentum-driven driving | Plan braking, manage grip and recover from a slide |
| Simulation-oriented handling | Understand weight transfer, tire behavior and vehicle setup |
| Assisted traversal vehicle | Navigate a route with low control overhead |

These aren't mutually exclusive genres. A game can exaggerate drift while simplifying the rest of the vehicle. The important thing is whether the response supports the decisions you want the player to make.

## Treat the three Cs as a vehicle contract

Character is now the controlled vehicle. Define acceleration, maximum speed, braking, steering response, traction, reversal, slopes, airborne behavior and recovery. Controls interpret throttle, brake and steering (including digital alternatives). Camera frames the relevant road ahead while making speed, heading and sideways motion readable. It may track vehicle heading, travel direction or a blend, but the player should be able to predict when it changes.

A vehicle may point in one direction while moving in another. Slip angle describes the difference between a direction of motion and a relevant heading, such as the direction a tire points. Intentional drift should be readable through vehicle rotation, effect cues and road motion, not just a steering input that seems to stop working.

## A simple turning model

For a low-speed, no-slip planar bicycle model, represent the vehicle with one rear and one front wheel separated by wheelbase L. For a nonzero front steering angle delta with magnitude less than 90 degrees, the rear axle follows a circle with radius magnitude R = L / abs(tan(delta)). The sign of delta selects the turning side under the chosen convention. Zero steering produces straight travel rather than a finite turning radius. This is a kinematic approximation, not a complete tire or suspension simulation.

Suppose wheelbase is 2.5 m and steering angle is 30 degrees. The radius is about 4.33 m. At fixed rear-axle speed v, the radial acceleration required for that point to follow the circle is v squared divided by R. A different reference point on the vehicle may follow a different radius. These values describe the demand imposed by a path, not the available grip.

| Speed (m/s) | Required radial acceleration (m/s²) |
|---:|---:|
| 4 | 3.70 |
| 8 | 14.78 |
| 12 | 33.26 |

```mermaid
xychart-beta
    title "Turning demand"
    x-axis "Speed (m/s)" [4, 8, 12]
    y-axis "Radial acceleration (m/s2)" 0 --> 36
    line [3.70, 14.78, 33.26]
```

The same steering geometry demands much more acceleration at higher speed. If a fictional handling model limits radial acceleration to 8 m/s², this radius can only be held up to about 5.89 m/s in steady motion. A design could reduce allowed steering at higher speeds, reduce speed, or allow the vehicle to slide. Each choice changes the decisions. Don't infer real-world tire safety or actual traction limits from this example.

## Tune steering and braking together

| Symptom | First thing to isolate |
|---|---|
| Overcorrects on straights | Steering curve, dead zone and high-speed steering gain |
| Won't turn into a corner | Steering authority, grip, speed at turn-in and camera preview |
| Spins on exit | Throttle response, lateral grip and recovery assistance |
| Feels slow despite high speed | Road scale, peripheral motion, camera position and audio |
| Recovers unpredictably after contact | Collision response, reset conditions and control handoff |

A speed-sensitive steering curve can make small inputs more usable at high speed. A digital steering input might need a rate-limited response rather than instantly requesting full angle. Decide how braking and steering affect each other before trying to solve handling solely with stronger camera effects.

### Tune recovery as an activity

A player who enters a slide needs to understand which inputs will help them regain the intended path. Decide whether the vehicle automatically reduces slip, responds to countersteering or requires a distinct recovery action. These choices can produce very different levels of commitment even if the cars have the same top speed.

Use a simplified fixture where heading is east while travel is 30 degrees north of east. An assistance system reducing the heading-to-travel error by 15 degrees per second would take two seconds to align if the travel direction remains fixed and no other requests intervene. In an actual controller, steering, traction and travel direction may change throughout that interval.

Test recovery with and without deliberate steering input. If automatic correction continues while the player is trying to turn into a different route, the assistance may solve the wrong problem. Record the intended heading, actual heading, velocity direction and active assistance state. Keep the chase camera policy constant during the first comparison.

## Make a handling gym

Build a straight braking lane, a constant-radius turn, a slalom, a tight hairpin, an off-camber section and a surface change. Add one route where a collision or missed turn is recoverable. Track speed at turn-in, path deviation, recovery time and missed gates. Ask players how they intended to approach each turn, because a faster lap isn't automatically a better handling experience.

For an arcade game, test a beginner assist and an expert setting with the same course. Make the assist's effect understandable. Avoid inventing a hidden performance penalty if the setting was intended to remove an accessibility barrier.

Read Matthew Harris's GDC session *Vehicle Feel Masterclass: Balancing Arcade Accessibility with Simulation Depth* for further study. It covers handling experience beyond physics, including camera and assistance.

Use [[Game Design/Camera Movement and Traversal Design/Acceleration Deceleration and Momentum\|Acceleration Deceleration and Momentum]] for speed transitions, [[Game Design/Camera Movement and Traversal Design/Camera Assistance and Player Control\|Camera Assistance and Player Control]] for camera authority, [[Game Design/Camera Movement and Traversal Design/Control Design for Play\|Control Design for Play]] for steering response, [[Game Design/Camera Movement and Traversal Design/Movement Tuning and Playtesting\|Movement Tuning and Playtesting]] for test design and [[Game Design/Camera Movement and Traversal Design/Motion Comfort and Accessibility\|Motion Comfort and Accessibility]] for comfort settings.

## Look ahead in the direction of the decision

A chase camera that tracks vehicle heading may look toward a wall while the car slides sideways down the road. A camera that tracks velocity alone may rotate wildly near zero speed. Blend or switch between meaningful directions deliberately, keeping a stable fallback at low speed.

Test a constant braking estimate before setting your view. At 12 m/s with an ideal constant braking magnitude of 6 m/s², stopping takes 2 s and covers 12 m. If the driver continues at 12 m/s for another 0.3 s before braking begins, total distance is 15.6 m. These are fictional game-controller values, not real driving advice.

The camera needs to present the turn or obstacle in time for the intended decision, whether braking, drifting or taking another line. A camera showing only the next 10 m of road won't support the stop described in this paper model if the obstacle first becomes detectable at that distance.

Compare the same route with a heading-follow view and a velocity-follow view. Log heading, velocity direction, steering request and camera orientation. In a pursuit sequence using [[Game Design/Camera Movement and Traversal Design/Second-Person Camera Design\|another vehicle's viewpoint]], keep throttle and steering attached to the intended vehicle, and test what happens when the observer falls behind or passes it.

See [[Game Design/Camera Movement and Traversal Design/Camera Framing and Composition\|framing]] and [[Game Design/Camera Movement and Traversal Design/Acceleration Deceleration and Momentum\|momentum]] for the other parts of the vehicle contract.

## Allocate grip between turning and braking

A fictional arcade controller has a shared planar acceleration budget of 8 m/s². For this example, lateral acceleration and longitudinal braking are perpendicular components of a single vector, whose magnitude must not exceed that budget.

Suppose the car is traveling at 6 m/s along a 6 m radius turn. Following that path requires 6 m/s² of lateral acceleration. The maximum remaining braking magnitude is the square root of (8² - 6²), or about 5.29 m/s². If lateral demand alone exceeds the budget, there is no feasible braking magnitude that also preserves the requested radius at that speed.

| Requested braking | Combined demand | Within budget? |
|---|---:|---|
| 0 m/s² | 6 m/s² | Yes |
| 4 m/s² | 7.21 m/s² | Yes |
| 6 m/s² | 8.49 m/s² | No |

These are instantaneous demands at the initial speed. As the car slows, the turning demand changes. Don't use the initial remaining braking value as a constant throughout the maneuver without explicitly defining that approximation.

When the player requests more than the budget permits, decide what the controller prioritizes. A braking-first policy could reduce lateral acceleration, making the vehicle run wide. A steering-first policy could reduce braking, preserving the turn but extending the stop. A proportional policy could reduce both components. For the 6 m/s² lateral and 6 m/s² braking request, scaling both by 8 / sqrt(72) yields about 5.66 m/s² on each axis. This respects the budget but preserves neither the requested turn nor the requested braking magnitude.

In a handling gym, repeat the same entry speed, curve and brake request with each policy. Record path error, speed and requested versus achieved acceleration. The choice depends on the intended driving experience, not on which policy looks most physically realistic.

This simplified circular budget doesn't model individual tires, suspension, weight transfer or real vehicle safety. Use it to reason about the game's rules and communicate the intended behavior to engineering.
