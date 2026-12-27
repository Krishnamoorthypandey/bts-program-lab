## Reliability in simple words

Reliability is the probability that the unit works for a given time under given conditions. In aerospace, you must show it **before** thousands of units have flown. So we use design rules, analysis and tests.

| Term | Meaning |
| --- | --- |
| Failure rate λ | Failures per hour. Often in FIT = failures in 10⁹ hours |
| MTBF | Mean time between failures = 1 / λ, for constant failure rate |
| Reliability R(t) | e^(−λt) |
| Availability | Part of time when the unit is ready |

> Example: Sum of all part failure rates = 40,000 FIT. MTBF = 10⁹ / 40,000 = 25,000 hours. For a 10 hour mission, R = e^(−10/25,000) = 0.9996. For 25,000 hours, R is only 37%. MTBF is **not** a guaranteed life. Use the [reliability tool](#/tools/reliability).

Predictions with MIL-HDBK-217F are old but still requested. Agree on the method, temperature, environment and quality factors with the customer before you start.

## FMECA

Failure mode, effects and criticality analysis asks for every part or function: how can it fail, what happens, how do we notice, how bad is it?

| Item | Failure mode | Effect on unit | Effect on system | Detection | Severity | Action |
| --- | --- | --- | --- | --- | --- | --- |
| Input capacitor C1 | Short | Input fuse opens, no output | Loss of one power channel | Voltage telemetry | 2 | Two in series, derating 50% |
| Connector J2 pin 7 | Open | No enable signal | Unit stays off | Built-in test | 2 | Two pins for this signal |

Important output: the list of **single point failures**. The customer will ask for it. Do FMECA before CDR, when a change is still cheap. A FMECA written after CDR only documents the problem.

## Other design analyses

- **Derating:** use parts below their rating, for example a capacitor at 50 to 60% of its voltage. Follow the customer's derating rules.
- **Worst-case circuit analysis:** does the circuit work with all tolerances, temperature, ageing and radiation together?
- **Thermal analysis:** hottest junction with margin.
- **Structural analysis:** strength and first natural frequency. **Margin of safety** = allowable stress / (factor of safety × actual stress) − 1. It must be zero or positive.
- **Radiation** for space: total dose and single event effects.
- **Fault tree analysis:** starts from one dangerous top event and goes down to causes.

> Example: Allowable stress 280 MPa, actual 150 MPa, factor of safety 1.5. Margin = 280 / 225 − 1 = +0.24. Good.

## Safety

System safety with MIL-STD-882E puts each hazard into a severity and a probability.

| Severity | Meaning |
| --- | --- |
| 1 Catastrophic | Death or loss of system |
| 2 Critical | Severe injury or major damage |
| 3 Marginal | Minor injury or damage |
| 4 Negligible | Less than that |

Probability goes from A (frequent) to E (improbable); F means the hazard was eliminated. High risks need a design change or an acceptance at a high level. Order of solutions: remove the hazard, change the design, add a protection device, add a warning, and only at the end add a procedure or training.

## Software and complex hardware

If your unit has software, ask for the **software level** in the first meeting. It drives cost more than the number of code lines.

| DO-178C level | Failure condition | Objectives |
| --- | --- | --- |
| A | Catastrophic | 71 |
| B | Hazardous | 69 |
| C | Major | 62 |
| D | Minor | 26 |
| E | No safety effect | 0 |

DO-254 is the partner for complex electronic hardware such as FPGA. In defence projects the customer can also require his own software standard and an independent verification and validation team (IV&V). Plan their time as a separate activity.

Typical evidence: plans, requirements, design, code review, unit tests, structural coverage, configuration index, problem reports.

## Parts, materials and processes

- Make a **preferred parts list** early, and get approval for each part outside of it.
- Order of electronic quality: space or MIL-qualified, then automotive or industrial with screening, then commercial. Lower quality needs more screening and more discussion.
- Check obsolescence: is the part still made in five years?
- For space, check outgassing. A usual limit is total mass loss ≤ 1.0% and collected volatile material ≤ 0.1%. Avoid pure tin finishes because of whiskers.

> Do it: Take one board of your product. Write ten failure modes in a table and mark the ones which stop the full function. Discuss them with the designer for 30 minutes.

## Quiz
? Total failure rate is 20,000 FIT. What is the MTBF?
- 20,000 h
+ 50,000 h
- 5,000 h
= 10⁹ / 20,000 = 50,000 hours.
? When is the right time for the first FMECA?
- After qualification
- Only if the customer asks at delivery
+ During preliminary design, updated before CDR
= It must influence the design. Later it is only paperwork.
? Allowable 300 MPa, actual 200 MPa, factor of safety 1.5. What is the margin of safety?
+ 0
- +0.5
- −0.33
= 300 / (1.5 × 200) − 1 = 0. This just meets the requirement, with nothing extra.
? What is the best way to handle a hazard?
- Write a warning label
- Train the operator
+ Remove it by design
= Labels and training are the weakest measures and come last.
