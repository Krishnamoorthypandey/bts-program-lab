## Why the bid decides the project

Most of the pain in execution is signed at the bid stage. A program engineer who joins the bid team protects the later project.

| Step | What happens | Your result |
| --- | --- | --- |
| EOI or RFI | Customer checks the market | Capability letter, honest facts, questions |
| RFP or RFQ | Formal tender, often two bids: technical and commercial | Bid or no-bid decision |
| Pre-bid meeting | Vendors ask questions; the answers become part of the tender | One consolidated question list |
| Technical bid | Compliance matrix, design concept, plan, experience | No surprises later |
| Technical evaluation | Technical committee asks for clarifications or a presentation | Written clarifications |
| Commercial opening | Price ranking of technically accepted bids, often L1 = lowest | Price with visible assumptions |
| Negotiation | Price or contract negotiation committee | Minutes that become contract basis |
| Order | Letter of intent, purchase order or contract | Contract review before you accept |

Two-part bids are common: **never** put a price in the technical bid. It can lead to rejection.

## Bid or no-bid

Score each point from 1 to 5. Below 3 in a line needs a real action, not hope.

- Do we understand the requirement?
- Did we make something similar, with the same complexity?
- Do we have the people, not only the machines?
- Can we meet the delivery with the real lead time of components?
- Do we have the certificates and registrations that are requested?
- Can we carry the cash flow until the first milestone payment?
- Is the price level realistic for a profit?
- Is there a production order behind the development?

## The compliance matrix

This is the most important table of the technical bid. One line for each requirement.

| Clause | Requirement | Compliance | Verification | Remark |
| --- | --- | --- | --- | --- |
| 3.2.1 | Mass ≤ 2.5 kg | Comply | Inspection | Estimate 2.2 kg, with 10% growth allowance |
| 3.2.4 | Efficiency ≥ 88% at full load | Partly | Test | 86% at −40 °C, 88% from 0 °C. Customer decision requested |
| 3.4.2 | EMI as per MIL-STD-461 | Question | Test | Revision and list of tests requested, query no. 7 |

> Watch out: Writing "Complied" in all lines looks strong and is dangerous. The customer will hold you to it, and he can reject the delivery. An honest "partly" with a solution builds more trust.

## Estimating a build-to-spec project

Never estimate the total. Estimate small work packages, then add. Typical packages that people **forget**:

- Documentation: plans, reports, drawings, manuals. Often 10 to 20% of the engineering hours.
- Reviews: preparation, travel, closing the actions.
- Jigs, fixtures and automated test equipment.
- Qualification unit, spare parts for failures and one repeat test.
- External laboratory for EMI, vibration, thermal vacuum, and the waiting time.
- Component minimum order quantity, screening and price validity.
- Bank charges for guarantees, insurance, customs, freight.
- Warranty and support after delivery.

A good method is the **three-point estimate**: optimistic (O), most likely (M), pessimistic (P). Expected value = (O + 4M + P) / 6.

> Example: Layout of a complex board: O = 15 days, M = 20, P = 40. Expected = (15 + 80 + 40) / 6 = 22.5 days. If you put 20 days in the plan, you are already late on average.

Then add a **contingency** which follows the risk register. "We add 10% because we always do" is not a reason that survives a negotiation.

## Negotiation

- Before the meeting, know your **walk-away point**, and who can decide in the room.
- If the price goes down, the **scope, the risk or the terms** must also change. Offer options: fewer documents, customer's test facility, milestone payment earlier.
- Write minutes with every technical and commercial agreement. Both sides sign.

> Say it: "We can reach this price if the vibration test is done at your facility without charge. This removes ₹6 lakh and three weeks from our plan."

## Contract review before acceptance

Compare order against offer, line by line: quantity, price, taxes, delivery start date, documents, inspection agency, specification revision, penalties, payment terms, warranty start. If something differs, write within a few days. Silence can be read as acceptance.

> Do it: Use the [bid or no-bid checklist](#/templates/bid-checklist) and the [clarification list](#/templates/clarification-list).

## Quiz
? You can reach 86% efficiency at cold temperature, the specification asks for 88%. What do you write in the compliance matrix?
- Comply, and solve it later
+ Partly comply, with the real value and a proposed solution
- Leave the line empty
= A visible deviation can be accepted or solved. A hidden one becomes a failure at acceptance.
? O = 10, M = 16, P = 34 days. What is the three-point expected value?
- 16 days
- 20 days
+ 18 days
= (10 + 4 × 16 + 34) / 6 = 108 / 6 = 18.
? The customer asks for a 12% discount. What is the best reaction?
- Accept, and reduce the testing silently
- Refuse and leave
+ Offer options that change scope, risk or payment terms together with the price
= Price without a change of scope comes directly out of your margin and later out of quality.
? The purchase order shows a different specification revision than your offer. What do you do?
+ Write to the customer immediately and ask for a correction or new negotiation
- Start work, the difference will be small
- Wait for the kick-off meeting next month
= The order defines the obligation. Correct it before acceptance.
