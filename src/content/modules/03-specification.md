## Read the documents in the right order

A build-to-spec order is not one document. Collect all of them, then check which one wins if they disagree. This is the **order of precedence**, normally written in the contract.

1. **Contract or purchase order:** quantity, price, dates, payment, penalties.
2. **Statement of work (SOW):** the tasks you must do: design, reviews, documents, tests, support.
3. **Technical specification:** what the product must be and do.
4. **Interface control document (ICD):** how it connects mechanically, electrically, thermally and by data.
5. **Quality requirements:** quality plan, inspection, records.
6. **Applicable documents:** standards which are part of the contract. **Reference documents** are only for information.

> Watch out: One line such as "shall comply with MIL-STD-810" makes a document with hundreds of pages part of your contract. Always ask: which **revision**, which **method**, which **procedure**, which **level**, which **duration**?

## The language of requirements

| Word | Meaning |
| --- | --- |
| shall | Mandatory. It must be verified |
| should | Recommended. Explain if you do not follow |
| may | Permitted |
| will | A statement of fact or something the customer does |
| TBD, TBC, TBR | To be defined, confirmed, resolved. Each one is a **risk** and needs an owner and a date |

Types of requirement: functional, performance, interface, environmental, reliability, safety, maintainability, physical (mass, size, power), design constraints, quality and documentation.

## A good requirement

A good requirement is **necessary, clear, single, feasible and verifiable**.

| Bad | Why | Better |
| --- | --- | --- |
| The unit shall be lightweight | Nobody can test "lightweight" | The mass shall be less than or equal to 2.5 kg, including connectors, without harness |
| The unit shall work at high temperature | No value, no duration | The unit shall meet all performance requirements from −40 °C to +71 °C at the mounting plate |
| The unit shall have low ripple and start fast | Two requirements, no values | Split it: ripple ≤ 100 mV peak to peak from 20 Hz to 20 MHz at full load. Output within limits ≤ 50 ms after input is applied |
| Suitable finish shall be provided | Whose opinion? | Exposed aluminium surfaces shall be coated according to an agreed specification |

## How to dissect a specification

Take one full day with design, test, quality and production in one room.

1. Give every "shall" its own number. Long sentences become two or three requirements.
2. Mark each one: **C** comply, **P** partly comply, **N** cannot comply, **Q** question.
3. For each, write the **verification method**: Test, Analysis, Inspection, Demonstration. Similarity to a proven design can support it, if the customer agrees.
4. Mark the **drivers**: the 10% of requirements which decide design, cost and time.
5. List all TBDs, missing values and contradictions.
6. Send one clear clarification list. Do not send twenty separate emails.

> Example: The specification says "input voltage 28 V DC as per MIL-STD-704". You ask: which revision? Does the unit need to operate during the emergency condition of 18 V, or is a reset permitted? What about the 50 ms power interruption? These three answers decide the size of your energy storage, so also volume and mass.

## What is often missing

- Definition of failure in a test. Is one short reset a failure?
- Tolerances and measurement uncertainty.
- Combined conditions: maximum temperature **and** minimum voltage **and** full load.
- Storage and transport environment.
- Life: hours, cycles, shelf life, calendar years.
- Who supplies the mating connectors, test cables and the test equipment.
- What the "delivered" state is: with software, with documents, with spares?

## Assumptions

If the customer cannot answer in time, write an **assumption**: "We assumed 1,000 thermal cycles. If the number is higher, cost and time will be reviewed." Put it in the proposal, not only in your notebook. An unwritten assumption is worth nothing.

> Do it: Open the [requirements drill](#/practice/drill-spec) and find the problem in 12 sentences from realistic specifications. Then use the [compliance matrix tool](#/tools/matrix) for your own project.

## Quiz
? "The housing shall be suitably protected against corrosion." What is the main problem?
- It uses the word shall
+ It cannot be verified, because "suitably" has no measure
- It is not needed for aerospace
= Without a coating specification or a salt fog requirement, the two sides can disagree forever.
? What is the difference between an applicable and a reference document?
+ An applicable document is binding, a reference document is information
- There is no difference
- Reference documents are newer
= Check the list in the specification. This decides which standards you must price and follow.
? The specification and the ICD give different connector types. What is the right first step?
- Use the cheaper connector
- Use the one from the ICD because it is newer
+ Check the order of precedence and ask the customer in writing
= Precedence gives the contractual answer, and the question makes sure that the technical answer is right.
? What does a TBD in a signed specification mean for you?
- You are free to choose any value
+ An open risk that needs an owner, a closing date and an agreed effect on cost and time
- Nothing, the customer will solve it
= Open TBDs are a leading cause of late redesign.
