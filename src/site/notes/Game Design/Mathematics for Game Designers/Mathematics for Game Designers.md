---
{"dg-publish":true,"permalink":"/game-design/mathematics-for-game-designers/mathematics-for-game-designers/","dg-note-properties":{}}
---

> **Status: In Development.** This study path establishes the foundations. More specialized techniques and production case studies will be added over time.

You want the player to clear a gap, aim an attack, earn enough resources to upgrade a weapon or read a moving camera. All of these problems have mathematics behind them. You don't need to remember every formula to start designing games. Learn how to describe the problem, choose the right calculation and test whether its answer makes sense.

This study path uses engine-independent conventions and deliberately small examples. The chapters form a reference collection rather than a mandatory linear course; choose the dependencies of the problem you are solving. Start with [[Game Design/Mathematics for Game Designers/Numbers Units and Ratios\|units and ratios]] and [[Game Design/Mathematics for Game Designers/Functions Curves and Graphs\|functions and curves]]. For spatial design, work through [[Game Design/Mathematics for Game Designers/Coordinate Systems and Reference Frames\|coordinate systems]], [[Game Design/Mathematics for Game Designers/Vectors Direction and Distance\|vectors]], [[Game Design/Mathematics for Game Designers/Dot Product and Directional Tests\|dot products]] and [[Game Design/Mathematics for Game Designers/Trigonometry Angles and Circles\|trigonometry]]. For systems and economy design, start with [[Game Design/Mathematics for Game Designers/Probability and Random Events\|probability]], [[Game Design/Mathematics for Game Designers/Weighted Random Selection\|weighted selection]] and [[Game Design/Mathematics for Game Designers/Growth Curves and Diminishing Returns\|growth curves]].

Use a piece of paper, a spreadsheet, a graphing calculator or your game engine to reproduce the examples. The [[Game Design/Mathematics for Game Designers/Game Mathematics Practice Exercise\|Relay Turret exercise]] combines geometry, probability and timing in a small design problem.

## Find the problem you are working on

| Chapter | What you will practice |
|---|---|
| [[Game Design/Mathematics for Game Designers/Numbers Units and Ratios\|Numbers Units and Ratios]] | Get comfortable with the numbers used to describe gameplay. |
| [[Game Design/Mathematics for Game Designers/Functions Curves and Graphs\|Functions Curves and Graphs]] | Turn relationships between gameplay values into something you can inspect. |
| [[Game Design/Mathematics for Game Designers/Coordinate Systems and Reference Frames\|Coordinate Systems and Reference Frames]] | Understand where a position or direction is measured. |
| [[Game Design/Mathematics for Game Designers/Vectors Direction and Distance\|Vectors Direction and Distance]] | Use points and vectors to describe spatial gameplay. |
| [[Game Design/Mathematics for Game Designers/Dot Product and Directional Tests\|Dot Product and Directional Tests]] | Use vector alignment to test attacks, sight and movement. |
| [[Game Design/Mathematics for Game Designers/Cross Product and Surface Orientation\|Cross Product and Surface Orientation]] | Work with perpendicular vectors and sidedness. |
| [[Game Design/Mathematics for Game Designers/Trigonometry Angles and Circles\|Trigonometry Angles and Circles]] | Apply angles, sine, cosine and tangent to gameplay geometry. |
| [[Game Design/Mathematics for Game Designers/Transforms Matrices and Rotations\|Transforms Matrices and Rotations]] | Move between spaces and combine spatial changes. |
| [[Game Design/Mathematics for Game Designers/Interpolation Easing and Smoothing\|Interpolation Easing and Smoothing]] | Control how values change between known states. |
| [[Game Design/Mathematics for Game Designers/Rates Time and Frame Independence\|Rates Time and Frame Independence]] | Express continuous rates and discrete updates without mixing units. |
| [[Game Design/Mathematics for Game Designers/Kinematics Speed and Acceleration\|Kinematics Speed and Acceleration]] | Predict idealized motion before testing it in a game. |
| [[Game Design/Mathematics for Game Designers/Geometry Bounds and Intersection Tests\|Geometry Bounds and Intersection Tests]] | Turn spatial conditions into explicit geometric rules. |
| [[Game Design/Mathematics for Game Designers/Probability and Random Events\|Probability and Random Events]] | Reason about what can happen and how often. |
| [[Game Design/Mathematics for Game Designers/Weighted Random Selection\|Weighted Random Selection]] | Build and inspect weighted loot and encounter tables. |
| [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions\|Expected Value and Outcome Distributions]] | Look beyond the average when evaluating rewards and damage. |
| [[Game Design/Mathematics for Game Designers/Growth Curves and Diminishing Returns\|Growth Curves and Diminishing Returns]] | Tune how costs and benefits change across progression. |
| [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability\|Graphs Paths and Reachability]] | Use nodes and connections to reason about routes and dependencies. |
| [[Game Design/Mathematics for Game Designers/Game Mathematics Practice Exercise\|Game Mathematics Practice Exercise]] | Original worked exercise connecting math, tuning and verification. |

## Related study paths

Use [[Game Design/Camera Movement and Traversal Design/Camera Movement and Traversal Design\|Camera, Movement and Traversal Design]] when movement or view is the actual problem. [[Game Design/Combat Design/Combat Design\|combat]], [[Game Design/Advanced Systems and Economy Design/Advanced Systems and Economy Design\|economy design]], [[Game Design/World Design and Environmental Systems/World Design and Environmental Systems\|world design]] and [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI behavior]] put these calculations to work in different situations. [[Game Design/Design Tooling and Data-Driven Design/Design Tooling and Data-Driven Design\|design tooling]] covers how to give authors useful mathematical controls.

## Useful online learning resources

These are resources you can work through alongside Crafting Play. Some teach mathematics through games, others help you see why the mathematics works. Use the one that matches the problem you're working on.

| Resource | Best for |
|---|---|
| [Math for Game Developers](https://www.youtube.com/playlist?list=PLW3Zl3wyJwWOpdhYedlD-yCB7WQoHf-My), Jorge Rodriguez | A wide range of game-development math, from character movement and vectors through geometry, matrices, pathfinding and probability. Jorge is a friend of mine and this series is well worth checking out. If the playlist doesn't load, his [official channel](https://www.youtube.com/channel/UCEhBM2x5MG9-e_JSOzU068w) also organizes the lessons by topic. |
| [Immersive Linear Algebra](https://immersivemath.com/ila/index.html), J. Ström, K. Åström and T. Akenine-Möller | An interactive book. Manipulate vectors and figures to see what dot products, cross products, matrices and linear mappings actually do. |
| [Math for Game Devs](https://www.youtube.com/watch?v=MOYiVLEnhrw), Freya Holmér | A longer video course with assignments. Start with vectors, normalization, distance and directional triggers, then work through the rest of the series. |
| [3Blue1Brown](https://www.3blue1brown.com/), Grant Sanderson | Visual explanations. Look for *Essence of Linear Algebra* and *Essence of Calculus* if the equations make sense on paper but you're struggling to picture what they mean. |
| [Red Blob Games](https://www.redblobgames.com/), Amit Patel | Interactive explanations of pathfinding, grids, noise and map generation. Great for world, level, procedural and AI design. |
| [Khan Academy: Statistics and Probability](https://www.khanacademy.org/math/statistics-probability), Khan Academy | Practice calculating probabilities, expected values and variance with guided exercises. Useful for loot, combat outcomes and balance models. |
| [Desmos Graphing Calculator](https://www.desmos.com/calculator), Desmos | Plot functions, compare easing and progression curves, adjust parameters and inspect intersections without building a prototype first. The [official calculator guide](https://help.desmos.com/hc/en-us/articles/202529279-Desmos-Graphing-Calculator-User-Guide) explains how to use sliders and tables. |

Try one exercise while using each resource. Draw a vector from an enemy to its target, graph two reward curves or make a tiny weighted route graph. Change a value and predict what will happen before you look at the result.

## Pick a small problem and predict an answer

Don't start by trying to memorize all of linear algebra. Pick a feature, define its inputs, work a few examples by hand and compare those results with the prototype.

| If you're working on... | Start with... | Then test... |
|---|---|---|
| A shield or guard vision arc | [[Game Design/Mathematics for Game Designers/Dot Product and Directional Tests\|Dot Product and Directional Tests]] | Targets just inside and outside the angle. |
| A jumping character | [[Game Design/Mathematics for Game Designers/Kinematics Speed and Acceleration\|Kinematics Speed and Acceleration]] | Takeoff, apex and landing in your greybox. |
| A follow camera | [[Game Design/Mathematics for Game Designers/Interpolation Easing and Smoothing\|Interpolation Easing and Smoothing]] | Lag during a reversal and after a sudden stop. |
| A reward table | [[Game Design/Mathematics for Game Designers/Expected Value and Outcome Distributions\|Expected Value and Outcome Distributions]] | The chance of meeting a required cost. |
| A locked route | [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability\|Graphs Paths and Reachability]] | The route before and after the key is collected. |

Write down what each number means, including units, and which parts of the example are assumptions. Change one input and predict the new output before running the test. If the prediction is wrong, find out which part of the calculation or implementation doesn't match the rule.

The exercises in the individual chapters are small enough to reproduce without a game engine. The expanded [[Game Design/Mathematics for Game Designers/Game Mathematics Practice Exercise\|Game Mathematics Practice Exercise]] also combines range, angle, obstruction, timing and random damage.

## Read a formula as a design rule

Don't worry about memorizing the symbols. Most of the mathematics in this section describes a relationship you can test. A useful formula tells you what goes in, how those values are combined and what comes out.

For example, suppose a character travels at constant speed along a straight, unobstructed path.

$$
d = vt
$$

Here $d$ is distance, $v$ is speed and $t$ is elapsed time. If the character travels at 4 m/s for 0.5 seconds, movement covers 2 meters. That answer follows from the conditions in the example. It doesn't account for acceleration, obstacles or limits imposed by an animation.

| Symbol | Read it as |
|---|---|
| $=$ | Equals |
| $\approx$ | Approximately equals |
| $\leq$ | Less than or equal to |
| $\sqrt{x}$ | Square root of x |
| $x^2$ | x multiplied by itself |
| $\Delta t$ | A change or interval in time |
| $\sum$ | Add the indicated terms together |

> [!TIP] Put the units next to the numbers
> Before solving an equation, write down what each input means and which units it uses. A correct calculation with the wrong units is still a wrong answer for your game.

Try using this approach with [[Game Design/Mathematics for Game Designers/Vectors Direction and Distance\|vectors]], [[Game Design/Mathematics for Game Designers/Kinematics Speed and Acceleration\|movement]] and [[Game Design/Mathematics for Game Designers/Game Mathematics Practice Exercise\|Relay Turret]]. Use the result as a prediction for a prototype, not a replacement for testing.

## Try the interactive examples

Use these small tools to inspect a result while changing its inputs. Each example includes the rules, a manual check and the limits of the model.

- [[Game Design/Mathematics for Game Designers/Weighted Random Selection#Interactive exercise: change the reward table\|Weighted rewards]] changes relative weights and compares a sample with exact probabilities.
- [[Game Design/Mathematics for Game Designers/Growth Curves and Diminishing Returns#Interactive exercise: compare investment and effective health\|Diminishing returns]] compares the displayed benefit with effective health.
- [[Game Design/Camera Movement and Traversal Design/Acceleration Deceleration and Momentum#Interactive exercise: tune stopping distance\|Stopping distance]] examines speed and braking together.
- [[Game Design/Mathematics for Game Designers/Dot Product and Directional Tests#Interactive exercise: test angle and range\|Directional test]] separates angle and range.
- [[Game Design/Mathematics for Game Designers/Interpolation Easing and Smoothing#Interactive exercise: compare interpolation curves\|Interpolation]] compares two curves with the same endpoints.
- [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise#Interactive exercise: test the route\|Signal Crossing routes]] tests reachability with a resource cost.

Predict the result before moving a control. If it surprises you, compare the result to the written equations or rules.


## Work backward from an experience, then check the assumptions

A designer wants a patrol encounter to give players enough time to cross an exposed corridor. Mathematics can help establish whether the proposed movement speeds, distances and detection intervals even allow that opportunity. It cannot establish whether the player notices the opportunity or finds the decision interesting.

Start with a small model. A corridor is 12 meters long and the player moves at a constant 4 meters per second. Crossing takes three seconds. A patrol that leaves a safe crossing window of only two seconds cannot provide an uninterrupted safe crossing under these assumptions.

The next design decision might be to shorten the corridor, increase movement speed, create a hiding place or change the patrol timing. Each changes a different aspect of the experience.

```mermaid
flowchart TD
    A["Describe the intended decision"] --> B["Identify relevant quantities"]
    B --> C["State assumptions and units"]
    C --> D["Calculate a prediction"]
    D --> E["Compare with the playable game"]
    E --> F["Revise model or design"]
```

Before adopting a formula, check a typical case, a boundary case and a case where an assumption fails. The corridor model assumes instantaneous acceleration, constant speed and no collision. A real character may take longer to cross.

Use [[Game Design/Mathematics for Game Designers/Kinematics Speed and Acceleration|kinematics]] to refine movement timing, [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability|reachability]] to evaluate alternate routes and [[Game Design/Playtesting Iteration and Evidence/Prototype Validation|prototype validation]] to test whether players actually recognize the opportunity.

A model is useful when it helps you make a decision or discover a constraint. You do not need to mathematically describe every aspect of the game before you can start designing it.

## Further reading

- Fletcher Dunn and Ian Parberry, [*3D Math Primer for Graphics and Game Development*](https://gamemath.com/book/), second edition. The authors make an online edition available through their Game Math Primer website. A reference for vectors, coordinate systems, matrices, rotations, geometric tests and motion.
- Glenn Fiedler, [*Fix Your Timestep!*](https://gafferongames.com/post/fix_your_timestep/). An engineering-oriented explanation of simulation step sizes and why time handling affects behavior.

A resource isn't a prerequisite to reading this handbook. If you're new to the subject, start with the example that solves your immediate design problem and come back to the more theoretical material as needed.

The [[Game Design/Learning Game Design/Beginner Study Path\|beginner study path]] suggests when to use these calculations in a first project. The [[Game Design/Learning Game Design/Cross-Discipline Design Practice Exercise\|Signal Crossing]] exercise uses a small route graph and discrete resource model.