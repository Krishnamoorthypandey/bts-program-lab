## Reviews are gates, not presentations

A review answers one question: **is it safe to spend the next amount of money?** If you treat it as a slide show, problems will survive until they are expensive.

[[reviews]]

| Review | Question | Typical timing |
| --- | --- | --- |
| SRR, system requirements review | Do both sides understand the same requirements? | 4–8 weeks after start |
| PDR, preliminary design review | Is the chosen concept able to meet the requirements? Specifications of the main elements are frozen | About 10–30% of the design effort |
| CDR, critical design review | Is the detailed design complete and ready for manufacture? It gives the build baseline | About 90% of drawings ready |
| MRR, manufacturing readiness | Are drawings, processes, tools, people and material ready? | Before cutting the first part |
| TRR, test readiness | Are unit, procedure, equipment and people ready for a formal test? | Before each qualification campaign |
| QTR or test results review | Did it pass, and are all failures closed? | After qualification |
| PSR or pre-dispatch review | Is the delivered unit complete, tested and documented? | Before shipment |

Names differ. ISRO, DRDO and HAL can use other names or combine two reviews. Look at the content, not at the abbreviation.

## Entry and exit criteria

Agree on these **before** the review. If the entry criteria are not met, move the review. A bad review costs more than one week of delay.

**PDR entry:** requirements baseline approved, concept chosen with trade study, block diagram, draft ICD, first budgets, first reliability and FMECA, preliminary thermal and structural analysis, draft verification plan, risk register, long-lead list.

**PDR exit:** concept accepted, all major actions have owner and date, no open TBD which can change the concept, permission to continue with detailed design.

**CDR entry:** detailed drawings, schematics, parts list, worst-case analysis, thermal and structural analysis with margins, FMECA, software design, results of the engineering model, ICD signed, qualification and acceptance test plans, quality plan, manufacturing plan, updated risks.

**CDR exit:** drawings can be released, build baseline is frozen, open actions do not affect the hardware you start.

## The data package

1. Send it 10 to 15 working days before the review. The committee needs time to read.
2. Give a document list with number, revision and date.
3. Add the compliance matrix. It is the first thing an experienced reviewer opens.
4. Say openly what is **not** ready.

## Running the review

- Start with the actions of the last review.
- Show requirements → design → evidence → margin. Not company history.
- Name one person who writes the actions. Read them aloud at the end.
- Each action has: number, clear text, owner, date, closure evidence, category (major or minor).

> Example: Bad action: "Check thermal". Good action: "A-07, major: Show junction temperature of Q3 at +71 °C mounting plate, 18 V input, full load. Limit 110 °C. Owner: thermal engineer. Date: 14 March. Evidence: report TH-003 rev B."

## How to answer hard questions

- If you know: answer in one sentence, then show the evidence.
- If you do not know: "We do not have this result. We will send it by Thursday." Then send it on Wednesday.
- If the reviewer is wrong: "Our calculation shows another value. May we go through it together after this session?"
- If it is a new requirement: "Good point. It is not in the present specification. We will study the effect and send a change proposal."

> Watch out: Never let your team argue with each other in front of the committee. Do a dry run two days before, with one colleague who plays the unfriendly reviewer.

## After the review

The review is closed when the **actions are closed**, not when the people have left. Send minutes within 24 hours. Track closure weekly. For major actions hold a short **delta review**.

> Do it: Take the [CDR checklist](#/templates/cdr-checklist) and mark green, yellow or red for your current project. Be honest, nobody else will see it.

## Quiz
? Two weeks before CDR only 55% of the drawings are ready. What is the best decision?
- Hold the review anyway to keep the date green
+ Inform the customer and move it, or split it with a clear scope
- Show old drawings
= A CDR without the design cannot give a build baseline. You would do it twice.
? Which review allows you to start detailed design?
- CDR
- TRR
+ PDR
= PDR accepts the concept. CDR accepts the detailed design and allows manufacture.
? What is a good closure of a review action?
- "Discussed and OK"
+ A referenced document with revision that shows the requested evidence
- A phone call
= Closure needs evidence that another person can check later.
? A reviewer asks for a function that is not in the specification. What do you say?
- "Yes, no problem"
- "No, never"
+ "It is not in the present specification. We will send the effect on cost and time as a change proposal"
= You stay helpful, and the baseline stays under control.
