---
{"dg-publish":true,"permalink":"/game-design/ai-and-npc-behavior-design/goal-oriented-planning/","dg-note-properties":{}}
---

> **Status: Under Review.** Working chapter on designing goals, actions, requirements and effects.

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

## Handle the real world changing

A valid plan at selection time may become invalid during execution. If another agent takes the key first, recheck the action requirements and decide whether to replan, wait or choose another goal. Don't assume an intended effect happens merely because the action was selected.

Jeff Orkin's *Three States and a Plan: The AI of F.E.A.R.* (GDC, 2006) discusses real-time action planning in a shipped game. That doesn't mean planning is required for every NPC. Use [[Game Design/AI and NPC Behavior Design/AI Decision Making and Behavior Architecture\|decision architecture]] to compare the alternatives and [[Game Design/AI and NPC Behavior Design/AI Affordances and Smart Objects\|world affordances]] to define usable actions.

For the study path, see [[Game Design/AI and NPC Behavior Design/AI and NPC Behavior Design\|AI and NPC Behavior Design]].
