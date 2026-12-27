## Two different questions

- **Qualification test (QT):** is the **design** good? Done once, on one representative unit, at higher levels and longer time than in service. The unit is normally not delivered for use.
- **Acceptance test (AT):** is **this unit** built well? Done on every unit at lower levels, without damaging it.

| | Qualification | Acceptance |
| --- | --- | --- |
| Units | One or a few, defined | Each unit, or by sampling plan |
| Level | Expected maximum plus margin | Expected level |
| Goal | Find design weakness | Find workmanship errors |
| Document | QTP → QTR | ATP → ATR |

## Model philosophy

| Model | Purpose |
| --- | --- |
| Breadboard | Prove a circuit or an idea |
| Engineering model (EM) | Function and interfaces, commercial parts allowed |
| Structural or thermal model | Prove mechanics or heat without electronics |
| Qualification model (QM) | Flight design and process, tested to qualification level, does not fly |
| Protoflight model (PFM) | One unit for both: qualification level, acceptance duration, then it flies. Saves money, has more risk |
| Flight model (FM) | Tested to acceptance level, flies |
| Flight spare (FS) | Ready to replace |

Agree on this list in the contract. "One unit less" is not a small change: it changes the risk of the whole program.

## The usual test sequence

1. Visual inspection, dimensions, mass.
2. Full functional test at ambient: this is the **reference**.
3. Environmental stress screening or burn-in.
4. Thermal: storage, operation, cycling. For space, thermal vacuum.
5. Vibration, shock, acceleration.
6. Humidity, altitude, salt fog, sand and dust, fungus, rain, as required.
7. EMI/EMC.
8. Endurance or life.
9. Final full functional test, compared with the reference.

A short functional test runs before, during and after each environment. The order matters. Discuss it and write down the reason.

## Standards you will meet

| Topic | Reference |
| --- | --- |
| Environment, military | MIL-STD-810H, JSS 55555 in India |
| Environment, civil airborne | DO-160G |
| EMI/EMC, military | MIL-STD-461. **Revision H was released in April 2026** and replaces G for new programs. Old contracts can still say G, F or E |
| Aircraft power | MIL-STD-704F |
| Space test | ECSS-E-ST-10-03, SMC-S-016, and the test specification of the ISRO centre |

MIL-STD-810 is a **method book**. It asks you to tailor. "Tested to MIL-STD-810" without method, procedure and level says nothing.

## EMI in five minutes

- **CE** conducted emission: noise you send into the cables.
- **CS** conducted susceptibility: noise you must survive from the cables.
- **RE** radiated emission: noise you send into the air.
- **RS** radiated susceptibility: fields you must survive.

Most first-time failures are RE102 and CE102. Cheap prevention: filter at the connector, 360° shield termination, short ground, spread layout review, and a **pre-compliance test** on the engineering model.

## Vibration basics

Random vibration is given as a curve of g²/Hz over frequency. The overall level is **g rms** = square root of the area under the curve.

> Example: Flat 0.04 g²/Hz from 20 to 2,000 Hz: area = 0.04 × 1,980 = 79.2, so g rms = 8.9 g. Before and after the random run, make a low-level sine sweep. If a resonance has moved by more than about 5 to 10%, something has become loose or cracked. The limit is written in the test procedure.

## Test readiness review

Do not start before all answers are yes:

- Is the unit in the **right configuration**, with all NCRs closed?
- Is the procedure approved, with pass and fail criteria for each step?
- Are instruments calibrated **until the end** of the test?
- Is the test equipment checked with a known unit?
- Is the fixture surveyed? Is the witness invited?
- What do we do if it fails? Who decides at 2 a.m.?

## When the test fails

This is the moment when professionals and beginners differ.

1. **Stop.** Do not switch off, do not touch, do not open. Save the data and take photos.
2. Write the time, the test step and the condition.
3. Inform quality and the customer on the same day. Facts only, no theories.
4. Failure review board: is it the unit, the test equipment, the procedure or the operator?
5. Find the root cause and **reproduce** it if possible.
6. Correct it by the change process.
7. Agree on the **regression**: which tests must be repeated? Usually the failed test and all tests that the change can influence.
8. Record all in FRACAS, the failure reporting and corrective action system.

> Watch out: "Could not reproduce" is not a closure. An intermittent reset in vibration is very often a real loose contact. In flight it will come back.

> Say it: "At 14:20, in the Y-axis at 60% level, the output dropped for 40 ms. We stopped the test and kept the set-up. The failure board meets tomorrow at 10:00. You will have the first report by 16:00."

## Environmental stress screening

ESS is **not** a small qualification. It uses thermal cycles and random vibration to find weak solder joints and early failures. The level must be high enough to find defects and low enough to keep life.

> Do it: Read the [test failure report](#/templates/failure-report), then play the test phase in the [project simulator](#/practice/simulator).

## Quiz
? What is the purpose of the acceptance test?
- Prove the design with margin
+ Show that this unit is built correctly
- Replace the inspection
= Qualification is for the design, acceptance for each unit.
? During vibration a unit resets once and works again. What do you do?
- Continue, it works
- Repeat the run, and if it passes, close
+ Stop, preserve the set-up, report, and investigate until the cause is known
= One intermittent event is evidence. Repeating without investigation only hides it.
? The contract says "MIL-STD-461" without a revision. What is right?
+ Ask for the revision and the list of tests in writing before design
- Use the newest and hope
- Use the cheapest laboratory's choice
= Revisions H and G differ in limits and tests, and the applicable tests depend on the platform.
? Random vibration, flat 0.01 g²/Hz from 100 to 1,000 Hz. What is g rms?
- 9 g
+ 3 g
- 0.9 g
= Area = 0.01 × 900 = 9. The square root is 3 g rms.
