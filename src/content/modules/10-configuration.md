## Why this topic decides audits

Configuration management answers: **what exactly did we design, what exactly did we build, and are they the same?** In aerospace, an unclear configuration means that the unit cannot be accepted, even if it works.

Four activities:

1. **Identification:** give numbers and revisions to parts, drawings, software and documents.
2. **Control:** change only through an approved process.
3. **Status accounting:** know at any time the status of every change and every unit.
4. **Audit:** compare the product with its documents.

## Baselines

| Baseline | Frozen at | Contains |
| --- | --- | --- |
| Functional | SRR | Approved requirements |
| Allocated | PDR | Requirements for lower-level items and interfaces |
| Product or build | CDR | Released drawings, parts list, software version, processes |
| As-built | Each serial number | What is really in this unit: part and batch numbers, deviations, repairs |

> Watch out: "As designed" and "as built" are different lists. Compare them **before** the customer does.

## The change process

[[change]]

1. Somebody raises an **engineering change request (ECR)**. It says what, why, and which items.
2. You collect the **effect**: technical, cost, time, stock, suppliers, tests, documents, units already delivered.
3. The **change control board (CCB)** decides. Members: program, design, quality, production, purchase.
4. If it touches the customer's specification, the customer or the certification agency must approve it.
5. The **engineering change notice (ECN)** releases the new revision and says from which serial number it is valid. This is called **effectivity**.
6. Update drawings, parts list, work instructions, test procedures, supplier orders. Remove old prints from the shop.

## Major or minor?

| Class | Affects | Approval |
| --- | --- | --- |
| Class I, major | Form, fit, function, safety, reliability, interface, qualification status, contract cost or date | Customer or authority **before** you implement |
| Class II, minor | Correction of a document, clearer note, equal alternative with no effect | Internal, customer informed if the contract says so |

If you are not sure, treat it as major.

## Deviation, waiver, concession

People mix these words. The difference is the **time**.

| | When | Example |
| --- | --- | --- |
| Deviation | **Before** manufacture: permission to build differently for a limited number | "For serial numbers 1–3, use connector B because connector A is late" |
| Waiver or concession | **After** manufacture: permission to use an item which does not meet the requirement | "Hole is 0.05 mm too large. Analysis shows no effect" |
| Change (ECN) | Permanent | "From serial number 4, the hole tolerance is ±0.1" |

HAL, DRDO and ISRO often use the words "deviation permit", "concession" or "waiver" with their own forms. Use the form of the customer.

## Scope creep: the polite killer

Small wishes come by phone: "Can you just add one telemetry signal?" Each one is harmless. Ten of them are three months.

> Say it: "Happy to look at it. I will send you a change request with the effect on cost and time by Wednesday. We continue with the present baseline until it is approved."

Then **really send it on Wednesday**. This keeps the relation good and the scope clear.

## Practical rules

- One official place for documents. Email attachments are not a document system.
- A drawing on the shop floor has a stamp or a system check with the valid revision.
- Software has a version, a checksum and a build record.
- Never reuse a part number for something that is not interchangeable.
- Red-line marks on drawings are allowed only with signature and must become a new revision within days.

> Do it: Open the [change drill](#/practice/drill-change) and classify ten real situations. Then read the [change request template](#/templates/change-request).

## Quiz
? A finished part has a hole 0.05 mm outside the tolerance. Analysis shows no effect. What do you need?
- Nothing
+ A waiver or concession, approved by the right authority
- A deviation permit
= The part is already made, so it is a waiver or concession. A deviation is granted before manufacture.
? You replace a resistor by the same value from another approved maker with the same rating. How is this normally classified?
+ Minor, if form, fit, function and reliability are not affected and the approved parts list allows it
- Always a new qualification
- No record is needed
= Still record it. The as-built list must show the real part.
? What does "effectivity" mean?
- How effective the change is
- The date of the meeting
+ From which serial number or date the change is valid
= Without effectivity nobody knows which units contain the change.
? The customer's engineer calls and asks for an extra signal. What is right?
- Add it, he is the customer
+ Confirm by email, prepare the effect, wait for approval, continue with the baseline
- Say that the specification is closed and end the call
= Polite, quick, and under control.
