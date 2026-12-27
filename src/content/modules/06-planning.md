## The first 30 days

| Days | Do |
| --- | --- |
| 1–5 | Internal handover from the bid team: offer, assumptions, estimate, promises, risks. Contract review |
| 3–7 | Name the team and the RACI. Open the project folder and the document register |
| 5–10 | Work breakdown, first schedule, list of long-lead items |
| 10–15 | Kick-off with the customer. Agree on contacts, meetings, document approval times |
| 10–20 | Requirements baseline and list of open points. First risk workshop |
| 20–30 | Project management plan, quality plan draft, baseline schedule and budget. Order critical long-lead items |

## Work breakdown structure (WBS)

The WBS is the full scope in a tree. If the work is not in the tree, nobody plans it, nobody pays for it, and somebody will ask for it later.

1. **Management:** planning, reporting, reviews, configuration.
2. **Systems engineering:** requirements, ICD, budgets, verification.
3. **Design:** electrical, mechanical, thermal, software, analysis.
4. **Material:** components, long-lead, screening, free issue handling.
5. **Manufacturing:** tooling, boards, housing, assembly, coating.
6. **Test equipment and fixtures.**
7. **Verification:** engineering model, qualification, acceptance.
8. **Quality and certification.**
9. **Delivery:** packing, documents, installation support, training, warranty.

A **work package** has one owner, a clear output, a duration of one to six weeks, a budget and a "done" definition.

## Integrated master schedule

Build it in this order:

1. Fix the contract milestones.
2. Add work packages and real durations from the people who do the work.
3. Link them. Each task has a predecessor and a successor, except the first and the last.
4. Add **customer tasks**: drawing approval, free issue delivery, inspection visit. They need dates as well.
5. Find the **critical path**: the longest chain. One day of delay there is one day of delay for the project.
6. Add a **buffer** before the contract date. Do not hide small buffers in every task.
7. Baseline it. From now on compare against this version.

> Example: Design 30 days → board manufacture 25 → assembly 10 → test 15. Housing: 40 days, starts after design. Board path = 30 + 25 + 10 + 15 = 80. Housing path = 30 + 40 + 10 + 15 = 95 days. So the housing is critical, not the famous board. Calculate your own plan in the [critical path tool](#/tools/schedule).

Typical long items in Indian aerospace projects, so ask for real numbers early:

- High-reliability electronic components, circular connectors, relays: often 20 to 50 weeks.
- Forgings, castings and special alloys: 16 to 40 weeks.
- Approval of documents by the customer: plan 2 to 4 weeks for each round, and two rounds.
- Test laboratory slots: 3 to 8 weeks of waiting.
- Qualification test campaign: 2 to 4 months, with one failure included.

These are planning ranges from general experience, not contract values. Replace them with quotes.

## Kick-off meeting

The goal is not to celebrate. The goal is to agree on the rules:

- One technical and one commercial contact on each side.
- Document approval: how many days, what happens if there is no answer?
- Meetings: weekly call, monthly review, minutes within 24 hours.
- Change process: no verbal changes.
- List of customer inputs with dates.
- Delivery address, inspection agency, document list.

## Project management plan (PMP)

Ten to twenty pages are enough. Contents: scope, organisation, WBS, schedule, budget method, risk process, configuration and change process, quality approach, supplier control, communication, document list. The [PMP template](#/templates/pmp) is ready to fill in.

## Rolling wave

You cannot plan month 14 in detail in month 1. Plan the next three months in weeks, the rest in larger blocks, and refine every month. But keep the baseline dates of the milestones.

> Watch out: A schedule that shows all tasks green and the end date unchanged for four months is normally not a good project. It is a project that is not measured.

> Do it: Make a schedule with 15 to 25 tasks in the [critical path tool](#/tools/schedule). Then make the longest task 10 days longer and look at the end date.

## Quiz
? Task A (10 days) is followed by B (20) and C (12) in parallel. Both are needed for D (5). What is the project duration?
+ 35 days
- 47 days
- 27 days
= The longest path is A + B + D = 10 + 20 + 5 = 35 days. C has 8 days of slack.
? Where should the schedule buffer be?
- Hidden inside each task
+ Visible, before the contract delivery date
- There should be no buffer
= Hidden buffers are used up without anybody noticing. A visible buffer can be managed.
? The customer must approve your drawings. How do you treat this in the schedule?
- Do not show it, it is not your task
+ Show it as a task with duration, date and owner on the customer side
- Assume one day
= If it is visible in the agreed schedule, a delay can be discussed with facts.
? What is the main purpose of the internal handover from the bid team?
- To celebrate the order
- To calculate the bonus
+ To learn the promises, assumptions and risks that were made in the offer
= Promises that are not handed over become surprises in the first review.
