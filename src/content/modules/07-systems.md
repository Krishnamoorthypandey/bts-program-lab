## The V-model

[[v-model]]

On the left side you break the need down into requirements and design. On the right side you put parts together and prove them. Every level on the left has a partner on the right. So when you write a requirement, you immediately decide **how it will be proven**.

## Requirement flow-down

The customer's requirement is for the whole unit. Your designers need numbers for their part.

> Example: Unit efficiency ≥ 88%. Flow-down: input filter loss ≤ 1.5%, converter ≥ 91%, output filter ≤ 1%, housekeeping ≤ 0.8 W. The sum must give at least 88% at the worst temperature. Now every designer has a number, and you see a problem in week 5 instead of week 50.

Each lower requirement has a **parent**. A requirement without a parent is gold plating or a hidden need. A parent without a child is forgotten work.

## Verification matrix

The requirements verification matrix (RVTM, also VCRM) is the backbone of build to spec.

| ID | Requirement | Parent | Method | Level | Document | Result | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R-014 | Mass ≤ 2.5 kg | Spec 3.2.1 | Inspection | Unit | ATP 5.2 | 2.31 kg | Closed |
| R-021 | Operate at +71 °C | Spec 3.4.1 | Test | Unit | QTP 7.3 | – | Open |
| R-033 | MTBF ≥ 20,000 h | Spec 3.6 | Analysis | Unit | REL-002 | 26,400 h | Closed |

The four methods, from strongest to weakest evidence in most discussions:

- **Test:** measure under controlled conditions.
- **Demonstration:** show the function, without detailed measurement.
- **Analysis:** calculation or simulation, best with correlation to a test.
- **Inspection:** look, measure dimensions, check documents.

Start this matrix in the bid as compliance matrix, and grow it. At delivery, it is your proof.

## Interfaces

Most integration problems sit **between** two teams. The ICD fixes both sides.

- **Mechanical:** envelope, mounting holes, flatness, mass, centre of gravity, connector access.
- **Electrical:** pin list, voltage, current, inrush, grounding, isolation, shielding.
- **Data:** protocol, for example MIL-STD-1553B, ARINC 429, RS-422, CAN or Ethernet; message list, timing.
- **Thermal:** mounting plate temperature, heat path, interface material.
- **Software:** commands, states, error handling, loading.

> Watch out: "Ground" is the most dangerous word in an ICD. Ask how signal ground, power return and chassis are connected, and where.

An ICD needs signatures from both sides and a revision number. A drawing sent by chat is not an ICD.

## Technical budgets and margins

A budget divides a limited resource: mass, power, heat, volume, memory, processor load, error, link quality. Early estimates are always too low, so add a **growth allowance** by maturity.

| Maturity | Typical growth allowance for mass |
| --- | --- |
| Concept or new design | 20 to 30% |
| Detailed design, drawings available | 5 to 15% |
| Measured on hardware | 1 to 3% |

> Example: Estimated mass 2.0 kg at PDR with 15% allowance gives 2.3 kg predicted. The limit is 2.5 kg, so the remaining margin is 8.7%. Good. At CDR you have 2.2 kg with 5%, so 2.31 kg. Still good. Track this in the [budget tool](#/tools/budget).

Pick five to eight **technical performance measures**: mass, efficiency, hottest junction temperature, processor load, error budget. Show them in each monthly report with a trend.

## Trade studies

When there are two or three possible designs, do not vote. Make a table: criteria, weight, score, reason. Record the decision and **why the others lost**. In the PDR somebody will ask exactly this question.

## Technology readiness

Ask for each critical technology: was it shown in a laboratory (TRL 4), in a relevant environment (TRL 5–6), or in real operation (TRL 7–9)? Low readiness together with a short schedule is a risk for the first page of your report.

> Do it: Take the [compliance matrix](#/tools/matrix) and add method, level and document to every line. Every empty field is work that nobody has planned.

## Quiz
? A child requirement has no parent requirement. What does it usually mean?
- It is the most important one
+ Either it is unnecessary, or a real need was not written above
- It must be tested twice
= Ask where it comes from. Then delete it or add the missing parent.
? Current estimate 1.8 kg, growth allowance 20%, limit 2.2 kg. What is the predicted mass and is it inside?
+ 2.16 kg, inside with a small margin
- 1.8 kg, inside with a big margin
- 2.4 kg, outside
= 1.8 × 1.2 = 2.16 kg. The margin is only about 1.9%, so mass needs attention now.
? When should the verification method be decided?
- When the unit is ready for test
- After CDR
+ When the requirement is written or accepted
= Deciding early shows missing test equipment, laboratory needs and requirements that cannot be verified.
? What makes an ICD valid?
- It was sent by email
+ It has a revision and is signed by both sides
- It has a 3D picture
= The ICD is an agreement between two parties and must be controlled like one.
