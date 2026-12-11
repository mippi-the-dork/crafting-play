---
{"dg-publish":true,"permalink":"/game-design/core-mechanics-and-systems-design/player-learning-and-mental-models/","dg-note-properties":{}}
---

> **Status: Polished.** Chapter on learning rules, applying them in new situations and designing the feedback that supports that process.

A player opens a door by shooting a nearby switch. In the next room they shoot the light beside the door and nothing happens. What did the first room actually teach them?

A mental model is the player's working explanation of how something behaves. Treat it as an inferred explanation rather than a directly observable game state. It doesn't need to be as precise as the game code. It needs to let them make useful predictions and decisions. If they believe every object near a door opens it when shot, the first room taught a rule that doesn't match the system.

## What the player brings to the game

Peter Howell, Brett Stevens and Mark Eyles describe three sources of game-related knowledge in their 2014 paper on disruptive game design. They call them intraludic (from this game), transludic (from other games) and extraludic (from outside games). These terms help us investigate where an expectation came from.

| Source | Example in a maintenance room |
| --- | --- |
| This game | Every door opened by interacting with a nearby console. |
| Other games | A glowing object usually indicates something useful or interactive. |
| Outside games | An electrical switch might control something elsewhere in a building. |

A veteran player may bring a useful explanation from another game. A new player might have no reason to recognize the same convention. Test with both rather than treating the designer's own background as a starting condition.

The paper also discusses adding information to existing knowledge, changing relationships within it and forming a different explanatory structure. It proposes a framework for investigating how disruptive design affects learning. It doesn't establish that every player learns in the same stages or that disrupting familiar rules always improves a game.

## Separate knowing from doing

| What you're investigating | Example |
| --- | --- |
| Recognition | Recognizes the console as an available interaction. |
| Rule knowledge | Predicts which door the console will open. |
| Execution | Operates the console while avoiding a threat. |
| Application | Uses the same rule to plan a route in another room. |
| Adaptation | Revises the plan when power is limited or the layout changes. |

A player can explain how a parry works but fail to time it. Another can reliably parry a particular enemy without knowing which other attacks are parryable. Don't prescribe more information when the problem is execution, or more practice at the same sequence when the problem is a mistaken explanation.

## Worked example: Relay Workshop

In this fictional paper prototype, one generator powers three machines. Its capacity is four units. The machines use one, two and three units respectively. Each machine has an independent on/off control. Switching one off releases its load. Switching one on is rejected if the resulting total would exceed four. A rejection leaves the previous powered machines unchanged.

The player can see which machines are on, the load of each and the generator's capacity. Every attempt gives a clear response. There are no timers, rewards or other causes of a state change.

| Initial demonstration | Result |
| --- | --- |
| Start with every machine off. Turn on the two-unit machine. | On. Total load is two. |
| Turn on the one-unit machine. | On. Total load is three. |

Those outcomes alone fit at least two explanations: the generator can power up to two machines, or the sum of their loads cannot exceed four. Seeing the numbers gives the player a clue, but we still need to find out which explanation they're using.

```mermaid
flowchart TD
A["Loads 2 and 1 on"] --> B["Two machines?"]
    A --> C["Load limit 4?"]
    B --> D["New prediction"]
    C --> D
```

The observation fits both explanations. The next attempt must distinguish them, so ask for a prediction and the reason for it before revealing the result. Record the prediction, explanation, actual outcome and subsequent prediction separately. A single correct answer could be a guess; compare contrasting cases before inferring that the player's explanation has changed.

Ask the player to predict what happens if they turn off the one-unit machine and then try the three-unit machine.

> [!EXAMPLE]- Expected result
> The two-unit machine remains on. The three-unit machine stays off because two plus three exceeds four. The two-machine explanation would have predicted success. The load explanation predicts rejection. The player could now turn off the two-unit machine and power the one-unit and three-unit machines together.

### Test the exact boundary and rejection

Use the original workshop with the one-unit and three-unit machines on. The generator is at its capacity. Request the two-unit machine. It must remain off, with the other two still on. Switch the three-unit machine off, then request the two-unit machine. The load is now three.

A player might correctly predict rejection while expecting the generator to shut down everything. Ask what they expect to remain active, not just whether the request will succeed. That's a different part of the rule.

## Test a rule somewhere else

Introduce a second workshop whose machine loads are two, two and four. The generator capacity is still four. Change the layout and labels, not the control behavior.

The two smaller machines can run together. The larger machine can run alone. The larger machine cannot run with either smaller one. Ask for a prediction and let the player try it. If they only know which buttons worked in the first room, they'll need a different explanation to deal with the new setup.

This is a small example of transfer, applying knowledge in a changed situation. It doesn't establish long-term retention or whether the same player could reason about an unrelated electrical system.

Use [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding\|Testing Player Understanding]] for a test plan that distinguishes a correct guess from learned knowledge. [[Game Design/Core Mechanics and Systems Design/Productive Failure and Experimentation\|Productive Failure and Experimentation]] looks at how to make a failed attempt useful without making it expensive.


## Teach which information is relevant before asking for a prediction

For a related analytical lens, see [[Game Design/Frameworks & Models/SSM Framework/SSM Framework\|SSM Framework]]. Compare the actual game state, its presentation and the rule the player believes applies. The framework is a way to frame the question, not a substitute for testing the feature.

A game introduces three types of switches. Their shape indicates which circuit they control, while their color indicates whether power is currently available. A player may initially assume that matching colors identify connected objects.

The problem is not simply a lack of information. The player has constructed a plausible rule from the available presentation.

Create a sequence where shape and color first agree, then deliberately differ.

| Situation | Shape relationship | Color relationship | Correct connection |
|---|---|---|---|
| First example | Matches | Matches | Connected |
| Contrast A | Matches | Different | Connected |
| Contrast B | Different | Matches | Not connected |

The first example cannot distinguish the intended shape-based rule from the alternative color-based rule. The contrasting examples can reveal the difference. Communicate power state through more than color alone where it is required information.

Ask the player to predict which circuit a new switch controls before using it. Record the explanation without correcting it immediately. Then let the player inspect the actual connection and evaluate whether their next prediction changes.

Avoid treating every incorrect prediction as a failure of attention. If the game previously supported the alternative interpretation, it may need a more informative example.

See [[Game Design/Playtesting Iteration and Evidence/Testing Player Understanding|understanding tests]] and [[Game Design/Core Mechanics and Systems Design/Productive Failure and Experimentation|productive failure]].

## Further reading

- Howell, Peter, Brett Stevens and Mark Eyles. [*Disrupting the Player's Schematised Knowledge of Game Components*](https://doi.org/10.26503/dl.v2014i1.636). DiGRA, 2014. See the [conference publication record](https://dl.digra.org/index.php/dl/article/view/636).
- [[Game Design/Frameworks & Models/SSM Framework/SSM Framework\|SSM Framework]] examines the distinction between system state, story and the player's mental model.