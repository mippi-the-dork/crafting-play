---
{"dg-publish":true,"permalink":"/game-design/advanced-systems-and-economy-design/responsible-monetization-design/","dg-note-properties":{}}
---

> **Status: Needs Polish.** Working introduction to monetization choices that respect the player. This is design guidance, not legal or platform compliance advice.

A game can have a currency system without selling anything. Monetization is how the product earns real-world revenue. The two systems can interact, but the player should never have to decode the game economy to understand a real-money purchase.

## Separate business model from gameplay

| Model | Typical offer | Design consideration |
|---|---|---|
| Premium | Pay for access to a game | Communicate what is included. |
| Expansion | Buy a separate body of content | Make access and ownership clear. |
| Cosmetic purchase | Buy an appearance or expression option | Preview the actual item and its limitations. |
| Subscription | Pay recurring charges for access or benefits | Make recurring terms and cancellation clear. |
| Free to play with optional purchases | Play without an initial price | Preserve a worthwhile experience without requiring spending through frustration. |

These are business models, not measures of quality. A premium game can have unfair purchases and a free game can respect its players.

## Let players make informed decisions

A purchase should identify what will be received, the amount paid, the currency involved, any recurring terms and relevant limitations before confirmation. A purchase using virtual currency should still make its real-money implications understandable, including when the player needs to buy more currency to complete it.

Do not use confusing conversion layers, hidden charges, deceptive countdowns or input patterns that make unintended purchasing likely. Let players decline without interference. Give them clear transaction history and a usable way to seek help, cancel recurring services or request applicable refunds.

The US Federal Trade Commission's [*Bringing Dark Patterns to Light*](https://www.ftc.gov/reports/bringing-dark-patterns-light) (2022) discusses deceptive interface practices that impair consumer choice. Its guidance is useful for spotting design problems, but it isn't a universal legal compliance checklist.

## Design for children and vulnerable players

Avoid pressure based on fear of loss, misleading scarcity or social shame. Favor predictable direct purchases over paid randomized rewards, especially in games accessible to children. If a product includes paid chance-based rewards, treat age suitability, risk, truthful disclosures and consumer protections as specialist work rather than a simple drop-table problem.

Use appropriate spending safeguards, parental controls and consent systems with platform, legal and trust-and-safety owners. Requirements vary by region, age group and product. They need current review before release.

### Test whether a player can leave without making a purchase

A fictional game offers a direct-purchase cosmetic after a completed activity. The intended interaction is optional: the player can inspect the item, decline the offer or purchase it after reviewing the price and terms. Declining must preserve ordinary access to the next activity.

| Test condition | Expected behavior |
|---|---|
| Open offer | Item, price and terms understandable |
| Decline | Return to ordinary play |
| Cancel confirmation | No payment or entitlement change |
| Payment rejected | Explain result without granting or charging twice |
| Purchase succeeds | Confirm the purchased entitlement |

A player should not need to complete a purchase flow merely to discover how to leave it. Check that the exit action is recognizable, works with supported input methods and does not repeatedly reopen the same offer during normal navigation.

Measure purchase comprehension and successful dismissal as separate usability questions. A higher conversion rate is not evidence that the interface became clearer if players misunderstand the transaction or struggle to decline.

Where the offer uses a premium currency, communicate the amount and relevant real-money implications before commitment. Do not assume the player remembers the acquisition price of that currency.

This fixture is a design and usability review, not a determination of legal compliance. Product, legal, platform and payment owners must verify the actual requirements applicable to the released game.

## Evaluate more than revenue

| Question | Evidence to examine |
|---|---|
| Do players understand what they're buying? | Comprehension tests before confirmation. |
| Can they decline or cancel? | Usability tests of the complete flow. |
| Do unexpected charges occur? | Support reports, refunds and transaction logs. |
| Is unpaid play worthwhile? | Playtests and feedback from non-purchasing players. |
| Are limitations disclosed accurately? | Content review and transaction verification. |

A high conversion rate doesn't demonstrate informed consent. Measure whether people can accurately describe the transaction and choose not to make it.

## Production review

Work with product, engineering, UI, legal, customer support, accessibility and trust-and-safety teams. Design should specify what the offer means and the intended player experience. Other owners verify payment handling, platform rules, security, privacy and legal obligations. Don't ship a purchase flow on the strength of a design review alone.

## Review an offer from selection to exit

Review the player's entire decision, not just the offer screen. A fictional outfit costs $4.99 as a direct purchase. The selection, confirmation and receipt should agree on that cost, the purchased item and whether any recurring payment exists. This example is a one-time purchase.

| Step | What to verify |
| --- | --- |
| Browse | Price and item are understandable before selection |
| Confirm | Full applicable charge and purchase terms are disclosed |
| Decline | The player can leave without purchasing |
| Interrupted payment | Outcome can be checked without paying again |
| Success | The player receives the agreed entitlement and receipt |
| Support | A clear route exists to resolve payment or entitlement problems |

If an offer uses virtual currency, show what the player must actually purchase when their current balance is insufficient. Distinguish unused currency from the cost of the item. Don't describe something as free if a payment is required to obtain it.

Paid chance-based rewards deserve a separate review. If such a design is considered, document what can be received, the actual probability rules including any changing probabilities, and how disclosures remain accurate as the system changes. A direct purchase may communicate value more clearly. The FTC's 2020 report [*FTC Video Game Loot Box Workshop: Staff Perspective*](https://www.ftc.gov/reports/staff-perspective-paper-loot-box-workshop) discusses consumer concerns around disclosures, spending and chance-based purchases. It isn't a universal legal standard.

> [!WARNING] A reassuring presentation isn't a safeguard
> A purchase confirmation, parental control or spending limit needs to work through the actual payment path, including errors and repeated requests.

### Responsible offer review

- [ ] The actual cost and entitlement are clear.
- [ ] Declining is straightforward and doesn't require navigating repeated prompts.
- [ ] Recurring terms, if any, and cancellation are understandable.
- [ ] Appropriate age, spending and account safeguards are reviewed with responsible specialists.
- [ ] Purchase failures, duplicate requests and support paths are tested.
- [ ] Applicable regional, platform and consumer protection requirements are verified by the appropriate owners.

The FTC's 2022 report [*Bringing Dark Patterns to Light*](https://www.ftc.gov/reports/bringing-dark-patterns-light) documents examples of obscured costs and difficult cancellation. Use it as a review reference, not as a substitute for legal and platform review. Keep the fictional offer tests separate from decisions about commercial effectiveness.

## Further reading

- Federal Trade Commission, [*Bringing Dark Patterns to Light*](https://www.ftc.gov/reports/bringing-dark-patterns-light), staff report (2022).
- Vili Lehdonvirta and Edward Castronova, [*Virtual Economies: Design and Analysis*](https://mitpress.mit.edu/9780262027250/virtual-economies/) (2014).

## Verify that an offer can be compared without buying it

A fictional game offers a cosmetic item directly for 600 tokens. A player owns 200 tokens, and the smallest available token pack contains 500. Under these conditions the player would need to buy a pack and would retain 100 tokens after obtaining the item.

An offer review should distinguish the advertised item price from the actual additional purchase required, and clearly communicate any remaining balance. The player should be able to inspect these facts, compare available options and decline without making a transaction.

Test the offer with zero balance, partial balance and sufficient balance. Include cancellation, payment failure and repeated input. Check that the displayed entitlement and final account state agree with the confirmed purchase.

Do not use leftover currency, confusion about conversion or friction in declining as a measure of a successful design. Evaluate informed choice, accurate fulfillment and the player's ability to leave as independent outcomes. Applicable consumer, platform and age-related requirements need review by the responsible specialists.

See [[Game Design/Advanced Systems and Economy Design/Currencies Prices and Exchange|effective transaction costs]] and [[Game Design/Technical Game Design/Feature Contracts and Gameplay Interfaces|commitment and rejection]].
