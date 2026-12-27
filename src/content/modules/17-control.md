## Measure progress without self-deception

Use **finished work**. For each work package choose a rule:

- **0/100:** counts only when done. Best for short tasks.
- **50/50:** half at the start, half at the end.
- **Weighted milestones:** for example drawing made 40%, checked 70%, released 100%.
- **Units finished:** 6 of 20 boards = 30%.

"Percent complete" as a feeling stays at 90% for a very long time.

## Earned value management (EVM)

Three numbers on one date:

- **PV**, planned value: how much work should be done by today, in money.
- **EV**, earned value: how much work **is** done, valued at the planned cost.
- **AC**, actual cost: what it really cost.

| Formula | Meaning |
| --- | --- |
| CV = EV − AC | Negative: too expensive |
| SV = EV − PV | Negative: behind plan |
| CPI = EV / AC | Below 1: each rupee gives less than one rupee of work |
| SPI = EV / PV | Below 1: slower than plan |
| EAC = BAC / CPI | Forecast of the total cost, if it continues like this |
| TCPI = (BAC − EV) / (BAC − AC) | How efficient you must be from now to finish in budget |

[[evm]]

> Example: Budget (BAC) ₹200 lakh. After six months: PV 100, EV 80, AC 95. CPI = 0.84, SPI = 0.80. EAC = 200 / 0.84 = ₹237.5 lakh. TCPI = 120 / 105 = 1.14. To finish in budget, the team must suddenly work 14% better than plan after working 16% worse. Not realistic. So tell management **now**, not in month 11. Use the [EVM tool](#/tools/evm).

SPI has a weakness: at the end it always returns to 1, even if you are late. So watch the critical path together with EVM.

## The weekly control loop

1. Collect facts by Monday noon: finished tasks, hours, deliveries.
2. Update the schedule. Never move the baseline.
3. Look at the critical path and tasks with less than 10 days of slack.
4. Find the two or three biggest differences and their reasons.
5. Decide the action and the owner.
6. Report in one page.

## Recover a late project

First find out if the plan is wrong or the performance is low. Then:

| Method | Works when | Danger |
| --- | --- | --- |
| **Fast tracking:** do tasks in parallel | Interfaces are stable | Rework |
| **Crashing:** add people or shifts | Work can be divided | Cost, new people slow the team first |
| **Split delivery** | Customer can use a part | More documents and inspection |
| **Reduce waiting:** faster approvals, courier, laboratory swap | Always | Little |
| **Change scope** | Customer agrees | Needs a contract change |

Look for **waiting time** first. In most projects a part waits longer than it is worked on.

> Watch out: Do not take the time out of the test phase. Everybody does it, and it creates the biggest delay of all: a failure at the customer.

## Money that program engineers forget

- **Cash flow** is not profit. You pay for components in month 2, and the customer pays in month 9.
- **Commitments:** orders placed but not yet invoiced are already spent.
- **Milestones:** plan them so that income follows cost. Ask for a milestone at material receipt.
- **Cost to complete:** ask every month: "What do we still need to spend?" Do not calculate budget minus actual.

## A report that is read

One page: overall status with colour and reason, three achievements, three next steps, top three risks, decisions needed from the reader, milestone table with baseline, last forecast and new forecast.

Green: on plan. Yellow: problem, we have a plan inside our control. Red: we need help or a decision. **Red is not shame. Hidden red is.**

> Do it: Take your project and calculate EV with 0/100 for all tasks in the last three months. Compare with what the last report said.

## Quiz
? BAC 100, PV 50, EV 40, AC 50 (₹ lakh). What is the EAC?
- ₹100 lakh
+ ₹125 lakh
- ₹110 lakh
= CPI = 40 / 50 = 0.8. EAC = 100 / 0.8 = 125.
? CPI is 1.1 and SPI is 0.85. What does it mean?
+ The work is cheaper than planned, but slower
- The work is expensive and fast
- All is good
= Each rupee gives ₹1.10 of planned work, but less work is finished than planned. Perhaps too few people are on the project.
? A project is four weeks late. What should you check first?
- Overtime for everybody
- Shorter qualification test
+ Waiting times and the critical path
= Waiting is usually the cheapest time to save, and only the critical path moves the end date.
? What does "commitment" mean in cost control?
- A promise to the team
+ An order that is placed but not yet paid
- The budget
= If you only look at invoices, you see the overspend two or three months too late.
