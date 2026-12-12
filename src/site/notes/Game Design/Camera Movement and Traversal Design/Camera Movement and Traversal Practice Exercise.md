---
{"dg-publish":true,"permalink":"/game-design/camera-movement-and-traversal-design/camera-movement-and-traversal-practice-exercise/","dg-note-properties":{},"title":"Camera Movement and Traversal Practice Exercise"}
---

> **Status: Polished.** Original paper exercise on how character motion, camera framing and controls affect the same traversal task.

## Switchback Yard

The player needs to jump from one raised walkway to another. The character, camera and controls are all involved. You'll isolate one C at a time, calculate the consequences and decide what to check in a playable prototype.

This is a simplified mathematical exercise, not a model of a specific game or controller. Use paper, a calculator or a spreadsheet. It doesn't model full collision, camera smoothing, animations, bodily comfort or actual player performance.

## 1. Establish the baseline character

Imagine a side view of a course measured in meters.

| Feature | Value |
|---|---|
| Starting walkway | x = 0 to 4.0 |
| Gap | x = 4.0 to 6.4, excluding the platform edges |
| Landing walkway | x = 6.4 to 9.0 |
| Desired landing zone | x = 6.6 to 8.0, inclusive |
| Landing marker | x = 6.8 |
| Launch marker | x = 3.6 |
| Walkway surface height | y = 0 on both |
| Maximum run speed | 4 m/s |
| Acceleration and braking magnitude | 10 m/s² |
| Jump height and time to apex | 0.8 m and 0.4 s |

Treat the character as a point, with no body width. The paper model uses ideal continuous motion. On the ground, speed starts at zero, rises at the given acceleration and caps at the chosen maximum. In the air the horizontal speed at takeoff remains constant. Jumping from the marked position launches upward at 4 m/s, with constant downward acceleration of 10 m/s². For this exercise, test the landing surface at the descending crossing of y = 0. There is no collision response before that crossing.

The formulas are:

```text
x(t) = launch_x + horizontal_speed*t
y(t) = 4*t - 5*t*t
```

Here t is elapsed time in seconds since takeoff. The character reaches the apex at 0.4 s, then comes back to y = 0 at 0.8 s.

The course runs in increasing x order. This schematic shows the sequence, not the physical scale.

```mermaid
flowchart TD
    A["Start: x = 0"] --> B["Launch: x = 3.6"]
    B --> C["Walkway edge: x = 4.0"]
    C --> D["Gap: 2.4 m"]
    D --> E["Landing edge: x = 6.4"]
    E --> F["Desired zone: x = 6.6 to 8.0<br/>Marker: x = 6.8"]
    F --> G["Walkway end: x = 9.0"]
```

The desired landing zone runs from 6.6 to 8.0 on the second walkway.

### Trace a full-speed jump

| Elapsed time (s) | Horizontal position (m) | Height (m) |
|---:|---:|---:|
| 0.0 | 3.6 | 0.0 |
| 0.1 | 4.0 | 0.35 |
| 0.2 | 4.4 | 0.60 |
| 0.3 | 4.8 | 0.75 |
| 0.4 | 5.2 | 0.80 |
| 0.5 | 5.6 | 0.75 |
| 0.6 | 6.0 | 0.60 |
| 0.7 | 6.4 | 0.35 |
| 0.8 | 6.8 | 0.0 |

This lands within the desired zone. Now try taking off at the same x position, but at 2 or 3 m/s. At the descending crossing of y = 0, the character reaches x = 5.2 and x = 6.0 respectively, both within the gap; neither is a landing. In this model they fall. A jump at 3.5 m/s lands at x = 6.4, on the platform edge but outside the desired landing zone.

The minimum speed to reach the desired zone from the launch marker is (6.6 - 3.6) / 0.8 = 3.75 m/s. At the baseline maximum of 4 m/s this gives a small speed margin, not a proven comfortable challenge. Actual collision shape and takeoff timing are not part of the model.

### Character change

Suppose design raises the maximum speed to 6 m/s, with the same 10 m/s² braking magnitude. The stopping distance grows from 0.8 m to 1.8 m. At a full-speed launch from x = 3.6 the landing point would be x = 8.4, outside the desired zone but still on the walkway.

Faster isn't just farther. The geometry and the intended landing space need another review.

A side-view plot of the ideal jump, using alternating rows of the table above. Horizontal samples are 0.8 m apart. The gap and landing-zone dimensions remain defined by the layout table. The curve alone does not tell us whether the player can see or reach the landing in the actual controller.

```mermaid
xychart-beta
    title "Switchback jump"
    x-axis "Horizontal position (m)" [3.6, 4.4, 5.2, 6.0, 6.8]
    y-axis "Height (m)" 0 --> 1
    line [0, 0.6, 0.8, 0.6, 0]
```

## 2. Establish the camera

Use an ideal side-view orthographic camera showing a six-meter-wide horizontal interval with no obstruction, no smoothing and sufficient vertical coverage for the entire jump. Ignore screen resolution and object size. A marker is geometrically visible if its x coordinate lies within the interval, including its edges.

Compare two camera modes during rightward travel:

- Centered: camera center = character x.
- Look-ahead: camera center = character x + 1.5 m.

| Camera mode | Visible interval at launch x = 3.6 |
|---|---|
| Centered | x = 0.6 to 6.6 |
| Look-ahead | x = 2.1 to 8.1 |

The landing marker at x = 6.8 is outside the centered interval but inside the look-ahead interval. This is a geometric visibility comparison, not evidence that a player recognizes a marker.

With the look-ahead view, the marker first becomes visible at character x = 2.3. In the centered view it first becomes visible at x = 3.8, after the marked takeoff point. The baseline character reaches 4 m/s by x = 0.8, so the look-ahead view first reveals the marker 1.3 / 4 = 0.325 seconds before launch if the character maintains full speed. The centered view reveals it 0.05 seconds after launch, assuming airborne horizontal speed is still 4 m/s.

Repeat at 6 m/s. The character reaches that speed at x = 1.8, still before x = 2.3. The view provides the marker about 0.217 seconds before launch. Neither duration is a required or sufficient human reaction time.

Changing the camera doesn't change the jump's trajectory or landing point. It changes when the marker can be seen. A narrow look-ahead view can also hide something approaching from behind. That's a separate trade-off.

## 3. Establish controls

The side-view course uses world-relative movement (right means positive x). To explore camera-relative controls, switch to a separate top-down paper fixture with world coordinates X and Y.

Let yaw be an angle measured counterclockwise from positive X toward positive Y. Camera forward is (cos yaw, sin yaw). Define right as (sin yaw, -cos yaw), which is a clockwise quarter-turn from forward in this diagram. With stick components H (right) and V (forward), the requested direction is H times right plus V times forward. Use yaw only and ignore pitch.

| Held input | Yaw | World-relative forward | Camera-relative forward |
|---|---:|---|---|
| Forward | 0 degrees | +X | +X |
| Forward | 90 degrees | +X | +Y |
| Forward | 180 degrees | +X | -X |

This fixture isn't the side-view jump simulation. It's a separate test of the movement basis. Rotate the camera instantly by 180 degrees while forward is held. Under an immediate camera-relative rule, the requested world direction reverses. Actual velocity still depends on the character controller.

Try a second policy: during a camera cut, retain the old basis for an input that was already non-neutral until the input returns to neutral. The next fresh non-neutral input uses the new yaw. That keeps the held direction through the cut but means the screen-relative direction no longer matches for a short interval. Decide which trade-off belongs in the game. Test neutral release and a new press explicitly.

## 4. Test input forgiveness

Use a separate discrete timing fixture with 0.05-second simulation ticks. It is independent of the continuous jump calculation.

The rule set:

- A press in a valid input context creates one jump request, valid through the tick two ticks after the press, inclusive. For this fixture there is one pending slot; a new valid press replaces its previous contents.
- A normal landing makes a ground jump eligible. A walk-off allows one coyote jump through two ticks after loss of support, inclusive.
- Leaving the ground by jumping does not create coyote permission.
- Context cancellation clears pending requests. Holding the input does not generate a new press.
- On each tick, apply the scripted support or context change first, then the press if any, then expire old requests, then execute at most one eligible jump. Cancellation disables jumping until a new valid context is entered.
- An accepted jump consumes its request and any ground or coyote permission immediately, changes support state to airborne, and does not generate a walk-off event.

Use these isolated cases. All unmentioned earlier ticks contain no events and no pending requests.

| ID | Script | Expected result |
|---|---|---|
| B1 | In air, press at 18, land at 20 | Jump at 20. |
| B2 | In air, press at 17, land at 20 | No jump, request expired. |
| B3 | In air, land and press at 20 | Jump at 20. |
| B4 | Start grounded, walk off at 10, press at 12 | Coyote jump at 12. |
| B5 | Start grounded, walk off at 10, press at 13 | No jump, coyote period expired. |
| B6 | Start grounded, press at 10, press again at 11, no landing | No second jump. |
| B7 | In air, press at 18, cancel context at 19, land at 20 | No jump. |
| B8 | Start grounded, press at 10, hold input, land at 20 | No automatic jump on landing. |

Treat each case as fresh. If airborne requests can be buffered in other states, add the relevant clearing rules before shipping them. These windows are example values, not recommended settings for every game.

### Additional independent fixture: stop before a boundary

Keep this separate from the original jump calculation. Place a character on a flat unobstructed lane moving at 4 m/s. The player issues a stop request with 1.2 m of usable floor remaining. The controller delays braking for 0.1 s, then applies constant braking of 10 m/s². Ignore collision dimensions because the floor budget already accounts for them.

Calculate the distance traveled before braking, the braking distance and the total distance after the request. Does the character meet the boundary if equality is allowed? Repeat with 6 m/s while keeping everything else constant. Decide whether you would first change the controller, the camera preview or the geometry, and explain which problem that change addresses.

> [!example]- Worked answer
> At 4 m/s, the delay consumes 0.4 m and braking consumes 0.8 m. Total distance is 1.2 m, exactly at the permitted boundary. At 6 m/s, the delay consumes 0.6 m and braking consumes 1.8 m. Total distance is 2.4 m, exceeding the budget by 1.2 m.
>
> If the request occurs at the same position, earlier camera visibility alone does not change these distances. It may help the player request braking sooner. Stronger braking or shorter controller delay changes the post-request distance. More floor changes the available budget. Choose the intervention that matches the diagnosed failure.

Repeat the fixture in your playable prototype using recorded input request time, velocity samples and actual stop position. Compare the ideal answer with the measured behavior before using it as a level-production metric.

## 5. Compare results and prepare the prototype

Record which C changed, which rules remained constant and what your test measured.

| Observed problem | First hypothesis to test |
|---|---|
| Landing point falls short at low approach speed | Character reach and takeoff conditions. |
| Landing marker isn't visible before takeoff | Camera framing. |
| Held forward changes world direction on camera cut | Controls and camera basis transition. |
| Jump pressed just before landing doesn't execute | Input request lifetime and state transition. |

None of these is a diagnosis from player observation alone. The paper model makes the cause known by construction. In the actual build, log the relevant values and compare several hypotheses.

Build the course with visible markers, adjust one C at a time and measure the actual trajectory and camera information. Include the character's real collision and dimensions, acceleration, supported devices, camera response and level geometry. Use [[Game Design/Camera Movement and Traversal Design/Movement Tuning and Playtesting\|movement playtesting]] to observe how people approach the gap rather than assuming they will launch from the marked point.

Check the complete baseline after any change. Document the approved metrics and unresolved tests using [[Game Design/Camera Movement and Traversal Design/3Cs Specifications and Production\|the 3Cs contract]]. The model verifies its calculations and timing rules, not the fun, feel, comfort or accessibility of a real game.

For the study path, see [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]].

## 6. Change the observer, not the controlled subject

Extend the separate top-down control fixture from section 3. This is an idealized model of a [[Game Design/Camera Movement and Traversal Design/Second-Person Camera Design\|second-person view]]. The player controls A, while a separate observer B supplies the view. A faces positive X and its heading stays fixed for this exercise. B can rotate independently. Use the same yaw convention from section 3.

The player holds forward for one tick. Assume the controller accepts a requested direction immediately and travels 0.2 m in that direction per tick, without acceleration or collision.

| Observer yaw | Character-relative request | Observer-relative request |
|---:|---|---|
| 0 degrees | +X | +X |
| 90 degrees | +X | +Y |
| 180 degrees | +X | -X |

Start at (0, 0). Hold forward for three ticks. At the beginning of ticks 1, 2 and 3, the observer yaw is 0, 90 and 180 degrees respectively.

| Mapping | After tick 1 | After tick 2 | After tick 3 |
|---|---|---|---|
| Character-relative | (0.2, 0) | (0.4, 0) | (0.6, 0) |
| Observer-relative | (0.2, 0) | (0.2, 0.2) | (0, 0.2) |

With a policy that retains the initial basis until neutral, the held input also ends at (0.6, 0). Release it, then press forward again while B's yaw is still 180 degrees. The next tick moves A to (0.4, 0).

The view changes identically for all variants, but the path doesn't. The arithmetic doesn't tell us which feels better. Use a greybox and clear markers to test whether people can anticipate the direction of their next movement and tell which subject they're controlling.

## 7. Raise the landing platform in the original course

Return to the side-view jump from section 1. Keep the launch point, speed and vertical trajectory unchanged, but raise the entire landing walkway by 0.6 m. The desired horizontal landing zone stays at x = 6.6 to 8.0.

The original trajectory crosses y = 0.6 at t = 0.2 and t = 0.6. On the descending crossing, x = 3.6 + 4 × 0.6 = 6.0. The character hasn't reached the landing walkway, which begins at x = 6.4. Under this fixture's point and descending-crossing assumptions the jump fails.

To reach the start of the desired zone from the launch marker on the descending crossing, the required horizontal speed is (6.6 - 3.6) / 0.6 = 5 m/s. The baseline maximum is 4 m/s. If you don't want to change the controller, reposition the landing walkway or alter its elevation and recalculate.

## 8. Find the permitted launch speed range

Return to the original equal-height platforms. At the marked launch position x = 3.6, the desired zone starts at 6.6 and ends at 8.0. The flight lasts 0.8 seconds. Solve both boundaries rather than only calculating the minimum speed.

| Boundary | Required speed |
|---|---:|
| Start of desired zone | 3.75 m/s |
| End of desired zone | 5.5 m/s |

The geometric speed interval is 3.75 through 5.5 m/s inclusive. Intersect it with the speeds the controller can actually achieve at the launch marker. The baseline 4 m/s maximum restricts the usable interval to 3.75 through 4 m/s, assuming every speed in that interval is attainable. The 6 m/s maximum allows a player to exceed the upper bound. In the paper model, 5 m/s lands at x = 7.6. If the controller only permits full speed when launching, 6 m/s overshoots the zone at this marker.

Now suppose the desired zone stays fixed, but the launch position can range from 3.2 to 4.0 inclusive. At a fixed speed of 4 m/s, the landing interval is x = 6.4 to 7.2. Not every possible launch is within the desired zone. The earliest launch that reaches it is x = 3.4. Decide whether to move the cue, change the jump or accept a wider landing zone.

This fixture still excludes actual side collision and edge contact. In a real prototype check the complete path and collision shape before treating a landing as legal. Compare with [[Game Design/Camera Movement and Traversal Design/Jump Design and Trajectories\|jump design]] and [[Game Design/Camera Movement and Traversal Design/Movement Metrics and Level Integration\|level metrics]].
