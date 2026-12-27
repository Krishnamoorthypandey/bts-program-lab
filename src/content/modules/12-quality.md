## The quality system

**AS9100** is ISO 9001 plus aerospace requirements: risk, configuration, product safety, counterfeit parts, first article inspection, special processes, on-time delivery. The successor **IA9100:2026** was published on 18 December 2026. Certificates to AS9100 Rev D stay valid for now, and the transition plan is expected in 2027. If a tender asks for AS9100, check how it treats the new standard.

You are not the quality manager, but you must know what stops a delivery.

## Quality assurance plan (QAP)

The QAP is a table of all inspections, agreed with the customer **before** manufacture.

| No. | Stage | Characteristic | Method | Extent | Reference | Record | Supplier | You | Customer |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Raw material | Chemical, mechanical | Certificate and test | Each lot | Material spec | Report | P | V | V |
| 2 | Bare board | Continuity, cross-section | Test | 100% / per lot | IPC-6012 | Report | P | W | V |
| 3 | Before coating | Workmanship | Visual 10× | 100% | IPC-A-610 class 3 | Log | – | P | **H** |
| 4 | Final | Acceptance test | ATP | 100% | ATP-01 | Report | – | P | W |

P = perform, V = verify documents, W = witness, **H = hold**. At a hold point the work **stops** until the customer signs. Working past a hold point can make the hardware worthless, even if it is perfect.

> Watch out: Put notice time for inspection calls in the schedule. If the contract says 10 days of notice, then call when you are 10 days before, not when you are ready.

## Manufacturing readiness

Before you start, check six words: **man, machine, material, method, measurement, environment**.

- Drawings released, right revision at the machine.
- Process sheets and work instructions approved. Operators trained and certified, for example for soldering.
- Material received and accepted.
- Special processes qualified, with approved source.
- Gauges calibrated, test equipment validated.
- Clean area, ESD protection, humidity, FOD control.

## Special processes

The result cannot be fully checked after the process: welding, brazing, heat treatment, plating, bonding, soldering, coating, composites, NDT. So you control the **process**: qualified procedure, qualified people, approved source, recorded parameters, test coupons.

## First article inspection (FAI)

FAI proves that the **process** can make the part according to the drawing. AS9102 uses three forms:

1. **Form 1:** part number, sub-parts, revision.
2. **Form 2:** materials, special processes, functional tests.
3. **Form 3:** every characteristic, with a number (balloon) on the drawing, required value and measured value.

Repeat fully or partly after a change of design, process, machine, place, source, or after two years without production.

## Non-conformance

What to do when something is not according to the drawing:

1. **Stop and mark** the part. Put it in a separate place.
2. Write a **non-conformance report (NCR)**: what is required, what is found, how many, which serial numbers.
3. **Material review board (MRB)** decides: rework to drawing, repair, use as is, return, scrap.
4. "Use as is" and "repair" normally need the approval of the design owner, and often of the customer.
5. Find the **root cause** and check other parts: same batch, same machine, already delivered?
6. Corrective action, then check that it works.

| Rework | Repair |
| --- | --- |
| After it, the part fully meets the drawing | After it, the part is usable but does not fully meet the drawing |
| Example: re-solder a joint in the permitted limits | Example: insert in a damaged thread |

> Example of 5 why: Joint cracked. Why? Too little solder. Why? Stencil opening too small. Why? Old stencil used. Why? New revision was not sent to the line. Why? The ECN has no field for tooling. Corrective action: change the ECN form, not "operator was warned".

## FOD, ESD and cleanliness

- **FOD:** foreign object debris. One wire end can cause a short circuit in zero gravity or block a control. Count tools, clean after each operation, X-ray or shake test if required.
- **ESD:** wrist strap, mats, ionisers, daily check. Damage is often hidden and appears later.
- **Shelf life:** adhesives, coatings and prepreg have expiry dates and out-of-freezer times. Check before use.

## Traceability

You must answer in ten minutes: "Which delivered units contain capacitor lot 2317?" If you need three days, the traceability is not good enough.

> Do it: Write a QAP of ten lines for your product using the [QAP template](#/templates/qap). Mark the hold points and add them to your schedule.

## Quiz
? The customer's inspector is late for a hold point. Production wants to continue with coating. What do you do?
- Continue and send photos
+ Stop at the hold point, ask for a remote inspection or a written release, and move other work forward
- Remove the hold point from the plan
= A hold point can only be released by the person who owns it, in writing.
? What is the difference between rework and repair?
+ After rework the part meets the drawing; after repair it is usable but does not fully meet it
- No difference
- Repair is cheaper
= Repair needs an approval because the result is different from the design.
? When must you repeat an FAI at least partly?
- Every month
- Never
+ After a change of design, process, tooling, location or source, or a long production break
= FAI proves the process. If the process changes, the proof is gone.
? "Operator was careless, he was warned." Why is this a weak corrective action?
- It is too expensive
+ It does not change the system, so the error will return with the next person
- It is too long
= Look for the cause in the process: tool, instruction, check, information flow.
