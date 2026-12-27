## Risk, issue, opportunity

- **Risk:** may happen. "The connector could arrive late."
- **Issue:** has happened. "The connector is late." Now you need action, not probability.
- **Opportunity:** a positive risk. "The laboratory has a free slot three weeks earlier."

## Write a risk that people understand

Use this sentence: **Because of** (cause), **there is a risk that** (event), **which leads to** (effect).

| Weak | Strong |
| --- | --- |
| EMI risk | Because the switching frequency has changed and no pre-test was done, there is a risk that RE102 fails, which leads to a board redesign: 8 weeks and ₹15 lakh |

## Score

Likelihood 1 to 5, impact 1 to 5. Score = L × I. In this lab: 15 or more is **high**, 8 to 14 is **medium**, below 8 is **low**. Use your company's or customer's matrix if there is one.

| Impact | Schedule | Cost | Technical |
| --- | --- | --- | --- |
| 1 | No effect | Under 1% | None |
| 2 | Under 1 week, not critical | 1–2% | Small loss of margin |
| 3 | 1–4 weeks | 2–5% | Requirement at the limit |
| 4 | 1–3 months | 5–10% | Requirement missed, waiver needed |
| 5 | More than 3 months | Over 10% | Mission or safety affected |

## Four answers

1. **Avoid:** change the plan so that it cannot happen.
2. **Reduce:** lower likelihood or impact.
3. **Transfer:** insurance, or a contract clause.
4. **Accept:** watch it, with money and time reserved.

A mitigation is a **task with owner, date and budget** in your schedule. "Follow up closely" is not a mitigation.

Also define a **trigger** and a **plan B**: "If the supplier has not finished plating by 10 June, we order from source B."

## Typical risks in build to spec

- Requirement not clear, TBD open.
- Customer input or free issue material late.
- Long-lead components, obsolescence, export licence.
- Mass, thermal or efficiency margin too small.
- First-time EMI or vibration failure.
- Special process source not approved.
- Laboratory slot not available.
- Key person leaves.
- Software verification larger than planned.
- Certification path not agreed.
- Cash flow until the next milestone.

Copy them into the [risk register](#/tools/risk), delete the ones that do not fit, and add your own.

## Contingency

Expected value = probability × impact. Add up the expected values for a first idea of the reserve.

> Example: EMI failure: 40% × ₹15 lakh = ₹6 lakh. Late connectors: 30% × ₹5 lakh = ₹1.5 lakh. Together ₹7.5 lakh. This is an average. If one risk happens, the real cost is ₹15 lakh. So keep the larger risks visible, and do not only look at the sum.

## Keep it alive

- 30 minutes every two weeks. Only the top ten, new ones, and closed ones.
- Ask the quiet people. The technician often knows before the manager.
- Reward early bad news. If you shout at the first person who reports a problem, he will be the last one.

> Watch out: A risk register that has not changed for two months is a decoration.

> Do it: Hold a **pre-mortem**. Tell the team: "It is one year later and the project has failed. Why?" Everybody writes for five minutes. You will have your best risk list.

## Quiz
? Which one is a well-written risk?
- Schedule problem
- Supplier is late
+ Because the plating source is not yet approved, parts could wait after machining, which would delay assembly by four weeks
= It has cause, event and effect. You can act on the cause.
? Likelihood 4, impact 4. Which class in this lab?
+ High
- Medium
- Low
= 4 × 4 = 16, and 15 or more is high.
? The connector has not arrived on the needed date. What is it now?
- A risk with high probability
+ An issue that needs an action plan
- An opportunity
= Move it from the risk register to the issue or action list.
? What is a real mitigation?
- Monitor closely
- Tell everyone to be careful
+ EMI pre-test on the engineering model by 12 May, owner: test engineer, budget ₹1.2 lakh
= Task, date, owner, money.
