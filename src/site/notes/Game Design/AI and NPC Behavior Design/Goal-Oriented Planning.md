---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/goal-oriented-planning/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working chapter on designing goals, actions, requirements and effects.

An agent needs to reach a protected room. The door is locked, but a key is nearby. Instead of writing every possible sequence as a special rule, a planner can search for a sequence of actions whose effects satisfy a goal.

Goal-oriented action planning (GOAP) is one approach to this problem. Planning isn't the same as navigation. A navigation search finds a route through space. An action planner finds a sequence that changes the represented state.

## Describe a small action set

| Action | Preconditions | Effects |
|---|---|---|
| Take key | At key, key available | HasKey true, key no longer available |
| Unlock door | At door, HasKey true | DoorUnlocked true |
| Pass door | At door, DoorUnlocked true | Inside true |

The goal is Inside true. Movement to the key and door also needs an action or execution rule. Without that, the table cannot actually plan the complete route.

Assign action costs that reflect the intended selection, such as effort or time. A planner may choose a more expensive route if the cheaper one is unavailable. Heuristics and search limits affect which plans it can find.

A dependency trace for the key example, not a complete navigation or plan search. Movement is represented explicitly so the action requirements can be met.

```mermaid
flowchart TD
    A["Move to key"] --> B["Take key"]
    B --> C["Move to door"]
    C --> D["Unlock door"]
    D --> E["Pass door"]
    E --> F["Inside: goal reached"]
```

### Compare the cost of completing the goal

In an independent abstract workshop fixture, an agent begins without a parcel and wants Delivered to become true. Collect from shelf costs two units and establishes HasParcel. Deliver to station costs three units, requires HasParcel and establishes Delivered. An alternate source, Request parcel, costs four units and also establishes HasParcel. Costs represent authored preferences in this model, not elapsed seconds.

| Plan | Total cost |
|---|---:|
| Collect, Deliver | 5 |
| Request, Deliver | 7 |

When the shelf is available, the first plan has lower cost. If the shelf is empty, exclude Collect and choose the second plan if its requirements pass. If neither source is available, the goal is currently unsatisfied and no valid plan exists.

Now suppose the shelf becomes empty after the first plan is selected. The collection action fails before committing HasParcel. The agent must not proceed to Deliver using the predicted fact. Replan from the actual state and include any resources already spent.

If collection has succeeded before the shelf becomes empty, the agent still has its parcel. Replanning should not require collecting another one simply because the old source is no longer available. Specify which facts persist through replanning.

This is a small deterministic planning problem. More complex planners may use different search strategies, heuristics and state representations. Design should establish action requirements, effects, costs and failure behavior with engineering before treating the predicted plan as a reliable description of the world.

## Handle the real world changing

A valid plan at selection time may become invalid during execution. If another agent takes the key first, recheck the action requirements and decide whether to replan, wait or choose another goal. Don't assume an intended effect happens merely because the action was selected.

Jeff Orkin's [*Three States and a Plan: The AI of F.E.A.R.*](https://gdcvault.com/play/1013459/Three-States-and-a-Plan) (GDC, 2006) discusses real-time action planning in a shipped game. That doesn't mean planning is required for every NPC. Use [[Game Design/AI and NPC Behavior Design/AI Decision Making and Behavior Architecture\|decision architecture]] to compare the alternatives and [[Game Design/AI and NPC Behavior Design/AI Affordances and Smart Objects\|world affordances]] to define usable actions.

## Replan when an expected effect doesn't happen

The guard plans to collect a key and enter a room. Now give it another way in, through a vent it can crawl through. Use simple authored cost units.

| Route | Steps and costs | Total |
|---|---|---:|
| Door | Move to key (2), take key (1), move to door (2), unlock (1), pass (1) | 7 |
| Vent | Move to vent (3), crawl through (6) | 9 |

The vent route is only available to agents with the necessary ability. The door route is initially cheaper. During execution, someone else takes the key. The guard can't apply the Take key effect because the precondition is no longer true.

If it can use the vent, it may plan that alternative from its updated state. Recalculate movement costs from where it actually is. If there's no valid plan, don't keep asking for the missing key every update. Choose a documented failure response, such as requesting help, defending the entrance or waiting for the world state to change.

These costs describe a selection policy, not measured travel times. The examples omit inventory capacity and other possible constraints. See [[Game Design/AI and NPC Behavior Design/AI Knowledge Memory and Beliefs\|AI Knowledge Memory and Beliefs]], [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability\|Graphs Paths and Reachability]] and [[Game Design/AI and NPC Behavior Design/AI Affordances and Smart Objects\|AI Affordances and Smart Objects]].

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].

## Compare goal-based planning with task decomposition

In GOAP, the designer authors actions with conditions, effects and costs. The planner searches for a sequence that satisfies a represented goal. In HTN planning, a designer authors compound tasks and methods that decompose them into smaller tasks. Each method can have conditions that determine when it's appropriate. Primitive tasks correspond to actions that can be executed.

Suppose a guard's compound task is Restore Access.

| Method | Conditions | Subtasks |
|---|---|---|
| Use key | Key available and door operable | Move to key, collect, move to door, unlock |
| Use alternate passage | Agent can traverse passage | Move to passage, traverse |
| Request assistance | Ally available and able to help | Request help, wait for result, verify access |

The methods express alternatives the designer wants the agent to consider. They aren't automatically all valid plans. A planner still needs to evaluate task conditions in the represented state, account for effects and search according to its implementation. A method can also contain other compound tasks.

```mermaid
flowchart TD
    A["Restore access"] --> B{"Suitable method?"}
    B --> C["Choose one:<br/>Get key and unlock<br/>Traverse passage<br/>Request and verify help"]
    C --> F["Check outcome"]
```

This is a simplified method overview, not a full HTN search graph. Troy Humphreys' [*Exploring HTN Planners through Example*](https://www.gameaipro.com/) in *Game AI Pro*, chapter 12, works through task decomposition and planning concepts.

## Separate predicted effects from committed effects

During planning, the system may simulate the effect HasKey = true. That doesn't give the character a key in the actual world. At execution, the pickup must still succeed under the real rules.

Record which plan was selected, which primitive is executing, what effect was expected and why execution failed. If a plan is invalidated, consider a bounded replan or fallback rather than repeatedly discarding work every decision update. See [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces\|Feature Contracts and Gameplay Interfaces]] and [[Game Design/AI and NPC Behavior Design/AI Affordances and Smart Objects\|AI Affordances and Smart Objects]].


## Replan from committed progress and the remaining budget

A fictional maintenance drone starts with five work units and needs to restore a terminal. It can collect a replacement module for two units, install it for two units, or perform a direct repair for five units. Installation requires a held module and an accessible terminal. Direct repair requires an accessible terminal but no module. All costs are paid on successful completion; rejected actions spend nothing.

Initially both routes are available. Collect and Install costs four units, so it is preferred to Direct Repair. After collection, access to the terminal is temporarily blocked. The drone has three units and still holds the module.

| State | Remaining budget | Lowest-cost completion |
|---|---:|---|
| Initial, terminal accessible | 5 | Collect, Install (4) |
| Module collected, access blocked | 3 | None until access returns |
| Module collected, access restored | 3 | Install (2) |
| Module lost, access restored | 3 | None within remaining budget |

The original four-unit plan is no longer the relevant comparison after collection. Two units are already spent, and collecting a second module would waste resources if the first remains usable. Conversely, the direct repair is no longer affordable simply because it was an eligible alternative at the beginning.

For this fixture, no activity restores work units. Waiting for access to return doesn't spend units, but a production encounter may impose a deadline or another cost for waiting. Include that condition in the represented state if it matters to success.

Before requesting more sophisticated planning, check whether the action definitions preserve completed effects and actual remaining resources. See [[Game Design/AI and NPC Behavior Design/AI Knowledge Memory and Beliefs|agent knowledge]] and [[Game Design/Mathematics for Game Designers/Graphs Paths and Reachability|state-based reachability]].
