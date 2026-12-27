/**
 * The practice project: one fictional build-to-spec contract, 17 decisions.
 * Every choice moves four values; some choices come back later as a consequence.
 */
import { liquidatedDamages } from '../lib/calc';

export type Flag =
  | 'emiOpen'
  | 'emiAssumed'
  | 'thinMargin'
  | 'noBaseline'
  | 'partsLate'
  | 'hiddenMass'
  | 'openDesign'
  | 'lostTrust'
  | 'latentFault'
  | 'badConfig';

export interface Effect {
  /** Days added to the critical path. */
  days: number;
  /** Unplanned cost in lakh rupees. */
  cost: number;
  quality: number;
  trust: number;
}
export interface Choice {
  text: string;
  result: string;
  effect: Effect;
  sets?: Flag[];
  best?: boolean;
}
export interface Step {
  id: string;
  phase: string;
  title: string;
  story: string;
  choices: Choice[];
  learn: string;
  /** What an earlier choice causes when this step begins. */
  echoes?: { flag: Flag; text: string; effect: Effect }[];
}

const e = (days: number, cost: number, quality: number, trust: number): Effect => ({
  days,
  cost,
  quality,
  trust,
});

export const CONTRACT = {
  product: 'Power Conditioning Unit, PCU-28',
  customer: 'National Flight Systems Laboratory (fictional)',
  value: 480,
  margin: 58,
  contingency: 32,
  buffer: 40,
  ldRate: 0.5,
  ldCap: 10,
};

export const STEPS: Step[] = [
  {
    id: 'emi-query',
    phase: 'Bid',
    title: 'One line in the specification',
    story:
      'The bid is due in six days. The specification says: "The unit shall meet MIL-STD-461." No revision, no list of tests. Your sales colleague says: "Write Complied, everybody does."',
    choices: [
      {
        text: 'Send a written query: which revision, which tests, which limits?',
        result:
          'The customer answers in four days with revision and a list of eight tests. You price them correctly.',
        effect: e(0, 0, 4, 5),
        best: true,
      },
      {
        text: 'Write your assumption in the compliance matrix: revision G, six named tests',
        result: 'Good protection. The customer accepts it without a comment, so one question stays open.',
        effect: e(0, 0, 1, 2),
        sets: ['emiAssumed'],
      },
      {
        text: 'Write "Complied"',
        result: 'The bid looks clean. Nobody has priced the tests or checked the design against them.',
        effect: e(0, 0, -4, 0),
        sets: ['emiOpen'],
      },
    ],
    learn: 'A standard without revision and tailoring is an unlimited promise. See lesson 3.',
  },
  {
    id: 'discount',
    phase: 'Bid',
    title: 'Negotiation: 12% less',
    story:
      'You are the technically preferred bidder. The negotiation committee wants 12% off. Your managing director looks at you: "Can we do it?"',
    choices: [
      {
        text: 'Accept to win the order',
        result:
          'You have the order and applause. The planned margin is nearly gone, and the scope is the same.',
        effect: e(0, 34, -3, 2),
        sets: ['thinMargin'],
      },
      {
        text: 'Offer 5%, linked to use of the customer’s vibration facility and an earlier material milestone',
        result: 'The committee agrees after an hour. Cost really goes down, and cash comes earlier.',
        effect: e(0, 4, 0, 4),
        best: true,
      },
      {
        text: 'Refuse any discount',
        result: 'After two more rounds you still win, but the start moves and the mood is cold.',
        effect: e(12, 2, 0, -6),
      },
    ],
    learn: 'Price goes down only together with scope, risk or payment terms. See lesson 4.',
  },
  {
    id: 'start',
    phase: 'Start',
    title: 'The first two weeks',
    story:
      'The order is here. The designers want to start immediately. The bid manager moves to another project on Friday.',
    choices: [
      {
        text: 'Let design start. Paper can follow later',
        result:
          'Fast start. In week five you discover two promises in the offer that nobody in the team knew.',
        effect: e(14, 6, -4, -3),
        sets: ['noBaseline'],
      },
      {
        text: 'Handover with the bid manager, contract review, kick-off, and a signed requirements baseline',
        result: 'Ten days of work which look slow. Three contradictions are found and closed by email.',
        effect: e(3, 1, 5, 6),
        best: true,
      },
      {
        text: 'Wait until the customer has answered every open point',
        result: 'Very clean, and very late. The designers are given to another project meanwhile.',
        effect: e(24, 5, 2, -3),
      },
    ],
    learn:
      'Start with a baseline and an open-points list. Not without, and not only after perfection. See lesson 6.',
  },
  {
    id: 'long-lead',
    phase: 'Start',
    title: '34 weeks for a converter',
    story:
      'The approved DC-DC converter needs 34 weeks. CDR is in 22 weeks. If you order after CDR, delivery cannot be reached. If the design changes, the parts may be useless: ₹9 lakh.',
    choices: [
      {
        text: 'Order after CDR, as the procedure says',
        result: 'Correct on paper. The assembly line will wait for this part.',
        effect: e(8, 0, 0, -2),
        sets: ['partsLate'],
      },
      {
        text: 'Order now at risk, for the qualification and first flight units only, with written approval and a cancellation date',
        result: 'The risk is limited, known and signed. The parts arrive two weeks before they are needed.',
        effect: e(0, 2, 2, 4),
        best: true,
      },
      {
        text: 'Use a commercial converter with the same pins',
        result:
          'Available tomorrow. The customer’s parts group rejects it at PDR and you order the original.',
        effect: e(20, 7, -7, -7),
        sets: ['partsLate'],
      },
    ],
    learn: 'Ordering at risk is normal if the risk is limited, visible and approved. See lesson 11.',
  },
  {
    id: 'icd',
    phase: 'Requirements',
    title: 'A missing temperature',
    story:
      'At the requirements review you notice that the mounting plate temperature in the ICD is "TBD". Your thermal engineer needs it this week.',
    choices: [
      {
        text: 'Assume 50 °C and continue. It will be fine',
        result: 'Four months later the ICD says 65 °C. One heat spreader must be designed again.',
        effect: e(15, 8, -5, -2),
      },
      {
        text: 'Design for the worst realistic case, 71 °C, and log the TBD with owner, date and effect',
        result: 'The value comes out as 65 °C. Your design is already safe, with margin.',
        effect: e(1, 2, 6, 4),
        best: true,
      },
      {
        text: 'Stop the thermal design until the value arrives',
        result: 'The customer needs seven weeks. You lose four of them on the critical path.',
        effect: e(26, 4, 0, -2),
      },
    ],
    learn: 'A TBD needs an owner, a date and a safe temporary value. See lessons 3 and 7.',
  },
  {
    id: 'mass',
    phase: 'Preliminary design',
    title: '6% too heavy',
    story:
      'Three days before PDR the mass estimate is 6% over the limit. The designer proposes: "Let us show last month’s number."',
    choices: [
      {
        text: 'Show last month’s number and optimise quietly',
        result: 'PDR goes smoothly. The problem is still there, and now it has a history.',
        effect: e(0, 0, -5, 0),
        sets: ['hiddenMass'],
      },
      {
        text: 'Show the real number with a reduction plan: three measures, grams, dates',
        result: 'Twenty uncomfortable minutes. One reviewer suggests a thinner cover which was used before.',
        effect: e(3, 2, 4, 6),
        best: true,
      },
      {
        text: 'Ask the customer to relax the limit',
        result: 'The answer is a question: "What did you try?" You come back with a plan three weeks later.',
        effect: e(10, 1, 0, -4),
      },
    ],
    learn: 'A visible problem with a plan is a normal PDR topic. See lessons 7 and 8.',
  },
  {
    id: 'signal',
    phase: 'Detailed design',
    title: 'A friendly phone call',
    story:
      'The customer’s engineer calls your designer: "Can you add one more telemetry signal? It is only a wire." The designer likes to help.',
    choices: [
      {
        text: 'Add it. Good relationships are important',
        result:
          'It needs a connector pin, a software change and a new test step. Two more wishes follow next month.',
        effect: e(16, 9, -4, 1),
      },
      {
        text: 'Say thank you, confirm by email, send the effect on time and cost in three days, and wait for approval',
        result: 'The change is approved with ₹4 lakh and one week. It is now in the baseline.',
        effect: e(2, 0, 2, 5),
        best: true,
      },
      {
        text: 'Say no. It is not in the contract',
        result: 'Correct, and cold. The customer needs the signal and writes to your director.',
        effect: e(5, 1, 0, -8),
      },
    ],
    learn: 'Answer fast, and let the change process carry the work. See lesson 10.',
  },
  {
    id: 'cdr',
    phase: 'Detailed design',
    title: 'CDR is over, 14 actions are open',
    story:
      'Three of the 14 CDR actions are major: one concerns the power board, two the thermal path. Production has a free line from Monday.',
    echoes: [
      {
        flag: 'hiddenMass',
        text: 'The mass problem that was not shown at PDR comes up at CDR. The committee asks why nobody told them. A delta review is needed.',
        effect: e(14, 6, -3, -12),
      },
    ],
    choices: [
      {
        text: 'Release everything. The actions can be closed in parallel',
        result:
          'The line is happy for two weeks. Then the power board changes, and 12 bare boards become scrap.',
        effect: e(16, 13, -6, -4),
        sets: ['openDesign'],
      },
      {
        text: 'Release only the parts which the three majors do not touch. Close the majors in a delta review in nine days',
        result:
          'Harness, housing base and test fixture start on Monday. The rest follows with a clean baseline.',
        effect: e(4, 1, 5, 5),
        best: true,
      },
      {
        text: 'Release nothing until all 14 are closed',
        result: 'Safe, but five of the actions were spelling corrections. The line goes to another project.',
        effect: e(18, 3, 2, 0),
      },
    ],
    learn: 'Release by risk: separate what is affected from what is not. See lesson 8.',
  },
  {
    id: 'supplier',
    phase: 'Procurement',
    title: 'The board supplier is quiet',
    story:
      'The bare boards are due in ten days. The supplier says "on track" but sends no photo. Your buyer is relaxed: "They are always like that."',
    echoes: [
      {
        flag: 'partsLate',
        text: 'The converters that were ordered late are now the critical path. Assembly must wait.',
        effect: e(22, 5, 0, -4),
      },
    ],
    choices: [
      {
        text: 'Trust the supplier',
        result:
          'On the delivery day you learn that the boards failed the cross-section test. New boards take five weeks.',
        effect: e(28, 6, -2, -3),
      },
      {
        text: 'Visit tomorrow, see the real operation, agree on daily photos and take a first part delivery',
        result:
          'The lot is stuck before plating. Your visit moves it forward. Four boards come on time, the rest a week later.',
        effect: e(4, 2, 2, 2),
        best: true,
      },
      {
        text: 'Move the order to a cheaper workshop with free capacity',
        result: 'It is not an approved source. Quality stops the lot at receiving inspection.',
        effect: e(30, 8, -8, -6),
      },
    ],
    learn: 'Ask for evidence, and go and look. See lesson 11.',
  },
  {
    id: 'hold-point',
    phase: 'Manufacturing',
    title: 'The inspector cannot come',
    story:
      'Inspection before coating is a customer hold point. The inspector is ill and can come in eight days. Production says: "We send photos and continue."',
    choices: [
      {
        text: 'Continue and send photos',
        result:
          'The hold point was passed without release. The coating must be removed from four boards for inspection.',
        effect: e(18, 9, -10, -14),
      },
      {
        text: 'Ask in writing for a remote inspection or a substitute, and pull other work forward',
        result: 'A colleague joins by video with a microscope camera. Release by email after two days.',
        effect: e(2, 0, 3, 4),
        best: true,
      },
      {
        text: 'Wait eight days',
        result: 'No risk, no progress. Two technicians have nothing to do.',
        effect: e(8, 2, 0, 0),
      },
    ],
    learn:
      'Only the owner of a hold point can release it. But the release can be given in a different way. See lesson 12.',
  },
  {
    id: 'fai',
    phase: 'Manufacturing',
    title: 'Five hundredths of a millimetre',
    story:
      'First article inspection of the housing: one hole is 0.05 mm outside the tolerance. It has no effect on the function. The assembly is waiting.',
    choices: [
      {
        text: 'Write the value inside the tolerance',
        result:
          'Nobody notices today. The customer’s measurement at receiving does. Your approval is under review.',
        effect: e(20, 10, -15, -25),
        sets: ['lostTrust'],
      },
      {
        text: 'Open an NCR, check the fit by analysis, ask for a concession, and correct the tool',
        result: 'The concession comes in four days. The next housings are good.',
        effect: e(4, 1, 3, 5),
        best: true,
      },
      {
        text: 'Scrap the housing',
        result: 'Clean, but expensive. A new one needs two weeks, and the drill is still wrong.',
        effect: e(14, 6, 0, 0),
      },
    ],
    learn:
      'Records show what is, not what we wish. The process has a legal way for small errors. See lesson 12.',
  },
  {
    id: 'calibration',
    phase: 'Qualification',
    title: 'Test starts tomorrow',
    story:
      'At the test readiness review you see that the calibration of the power analyser ends on day four of a nine-day campaign. The laboratory is booked.',
    choices: [
      {
        text: 'Start. The analyser is good, it can be calibrated afterwards',
        result: 'The witness notices it on day five. The results from day four are not accepted.',
        effect: e(12, 6, -5, -8),
      },
      {
        text: 'Borrow a calibrated analyser from another department, check it against the old one, start one day later',
        result: 'Four phone calls. The campaign starts one day late, with valid records.',
        effect: e(1, 1, 3, 3),
        best: true,
      },
      {
        text: 'Give the slot back and wait for the calibration',
        result: 'The next free slot is in three weeks.',
        effect: e(21, 4, 0, -2),
      },
    ],
    learn: 'Check calibration until the end of the test, one week before it starts. See lesson 13.',
  },
  {
    id: 'emi',
    phase: 'Qualification',
    title: 'EMI: 6 dB above the limit',
    story:
      'Radiated emission is 6 dB too high at one frequency. The laboratory costs ₹80,000 a day. The technician has copper tape ready.',
    echoes: [
      {
        flag: 'emiOpen',
        text: 'The customer now sends the full test list. Two tests on it were never planned or priced. You need more laboratory days and a filter change.',
        effect: e(24, 17, -6, -8),
      },
      {
        flag: 'emiAssumed',
        text: 'The customer wants one test more than you assumed. Your written assumption makes it a paid change, but it still needs time.',
        effect: e(6, 2, 0, 0),
      },
    ],
    choices: [
      {
        text: 'Use tape until it passes, then take it off and write "passed"',
        result: 'A pass on paper for a unit which does not exist. The customer’s own test finds it.',
        effect: e(25, 12, -18, -22),
        sets: ['lostTrust'],
      },
      {
        text: 'Record the failure, find the source with a probe, correct it through a change, and agree on which tests to repeat',
        result: 'The source is a cable shield. A new clamp is designed. Two tests are repeated in nine days.',
        effect: e(9, 5, 5, 4),
        best: true,
      },
      {
        text: 'Ask for a waiver at once',
        result: 'The answer: "What is the cause?" You lose ten days and start the investigation anyway.',
        effect: e(19, 6, -3, -6),
      },
    ],
    learn: 'Tape is fine to find a cause. The final test needs the final configuration. See lesson 13.',
  },
  {
    id: 'reset',
    phase: 'Qualification',
    title: 'One reset, 40 milliseconds',
    story:
      'During vibration in the Y axis, the output drops once for 40 ms. The run ends without another event. Everybody is tired, and it is 7 p.m. on Friday.',
    choices: [
      {
        text: 'Write "one event, not reproducible" and continue',
        result: 'The report is accepted with a question mark. The cause is still inside the unit.',
        effect: e(0, 0, -12, -4),
        sets: ['latentFault'],
      },
      {
        text: 'Repeat the run. If it passes, close the point',
        result: 'It passes. Intermittent faults often do. The cause is still inside the unit.',
        effect: e(1, 1, -9, -1),
        sets: ['latentFault'],
      },
      {
        text: 'Stop, keep the set-up, report today, and investigate with a monitored low-level run',
        result:
          'On Monday you find a connector contact which was not fully locked. All units get a pull test.',
        effect: e(7, 3, 8, 8),
        best: true,
      },
    ],
    learn: '"Could not reproduce" is not a cause. See lesson 13.',
  },
  {
    id: 'late-news',
    phase: 'Control',
    title: 'Tomorrow is the monthly review',
    story:
      'Your schedule shows that the first flight unit will be about three weeks behind the last forecast. The customer does not know it yet.',
    choices: [
      {
        text: 'Say "on track, with some challenges"',
        result:
          'The meeting is pleasant. Three weeks later the customer has already invited the integration team.',
        effect: e(4, 3, 0, -20),
      },
      {
        text: 'Show the delay, the cause, the recovery plan, and offer one unit early for integration',
        result:
          'First silence, then: "The early unit helps us. Send the plan." The final date moves by less than feared.',
        effect: e(-6, 3, 0, 9),
        best: true,
      },
      {
        text: 'Explain that the board supplier is responsible',
        result: '"It is your supplier," says the chairman, and that is true.',
        effect: e(0, 0, 0, -10),
      },
    ],
    learn: 'Fact, effect, action, next date. See lesson 18.',
  },
  {
    id: 'as-built',
    phase: 'Delivery',
    title: 'Two boards with the wrong revision',
    story:
      'Pre-dispatch review for flight unit 2. The as-built list shows revision C for two boards. The released baseline is revision D. The truck is ordered for the afternoon.',
    echoes: [
      {
        flag: 'latentFault',
        text: 'During the acceptance test of flight unit 1 the 40 ms drop comes back. All units are opened and inspected. The customer remembers the Friday report.',
        effect: e(26, 14, -6, -18),
      },
      {
        flag: 'noBaseline',
        text: 'One promise from the offer is still missing in the data pack: a connector mating record. It must be reconstructed.',
        effect: e(5, 2, -2, -3),
      },
    ],
    choices: [
      {
        text: 'Ship. Correct the papers next week',
        result: 'The customer’s receiving inspection finds it in one hour. The unit comes back.',
        effect: e(15, 7, -8, -14),
        sets: ['badConfig'],
      },
      {
        text: 'Change C to D in the list',
        result: 'This is falsification. When it is discovered, it is no longer a technical question.',
        effect: e(20, 10, -15, -30),
        sets: ['badConfig', 'lostTrust'],
      },
      {
        text: 'Stop the truck, open the unit, check the difference between C and D, then rework or ask for a waiver',
        result: 'The difference is one label and one resistor. Rework and a short test need two days.',
        effect: e(2, 1, 4, 5),
        best: true,
      },
    ],
    learn:
      'Compare as-built and as-designed two weeks before delivery, not on the last day. See lessons 10 and 15.',
  },
  {
    id: 'closure',
    phase: 'Closure',
    title: 'All units are delivered',
    story:
      'A new project is waiting. The last invoice, the bank guarantee and eleven small actions are still open.',
    choices: [
      {
        text: 'Start the new project. Finance will do the rest',
        result:
          'Nine months later the guarantee is still blocked and the last 10% is not paid, because one document is missing.',
        effect: e(0, 9, 0, -6),
      },
      {
        text: 'Two weeks of closure: actions, acceptance certificate, invoice, guarantee date, three lessons into checklists',
        result: 'The payment arrives in five weeks. The next bid uses your corrected estimate.',
        effect: e(0, 1, 3, 6),
        best: true,
      },
      {
        text: 'Send the invoice, leave the rest',
        result: 'The invoice comes back: acceptance certificate not attached.',
        effect: e(0, 4, 0, -2),
      },
    ],
    learn: 'The last 2% of the work holds 10% of the money. See lesson 20.',
  },
];

export interface SimState {
  days: number;
  cost: number;
  quality: number;
  trust: number;
  flags: Flag[];
}
export const START: SimState = { days: 0, cost: 0, quality: 70, trust: 60, flags: [] };
const limit = (n: number): number => Math.max(0, Math.min(100, n));

const add = (s: SimState, x: Effect): SimState => ({
  ...s,
  days: Math.max(0, s.days + x.days),
  cost: s.cost + x.cost,
  quality: limit(s.quality + x.quality),
  trust: limit(s.trust + x.trust),
});
/** Consequences of earlier choices that hit when this step begins. */
export const echoesOf = (step: Step, s: SimState): NonNullable<Step['echoes']> =>
  (step.echoes ?? []).filter((x) => s.flags.includes(x.flag));

/** State before the decision of step `index`, after the choices made so far. */
export function replay(picks: number[], steps: Step[] = STEPS): SimState {
  let s = START;
  steps.forEach((step, i) => {
    if (i > picks.length) return;
    for (const x of echoesOf(step, s)) s = add(s, x.effect);
    const choice = step.choices[picks[i] ?? -1];
    if (choice) s = { ...add(s, choice.effect), flags: [...s.flags, ...(choice.sets ?? [])] };
  });
  return s;
}

export interface Report {
  lateDays: number;
  ld: number;
  profit: number;
  grade: 'Excellent' | 'Good' | 'Difficult' | 'Failed';
  text: string;
}
export function finalReport(s: SimState): Report {
  const lateDays = Math.max(0, s.days - CONTRACT.buffer);
  const ld = liquidatedDamages({
    value: CONTRACT.value,
    ratePerWeek: CONTRACT.ldRate,
    capPercent: CONTRACT.ldCap,
    delayDays: lateDays,
  }).amount;
  const profit = CONTRACT.margin + CONTRACT.contingency - s.cost - ld;
  if (s.flags.includes('lostTrust') || s.trust < 25 || profit < -30)
    return {
      lateDays,
      ld,
      profit,
      grade: 'Failed',
      text: 'The hardware may exist, but the customer does not believe your records or your promises any more. You will not get the production order.',
    };
  if (lateDays === 0 && profit >= 45 && s.quality >= 80 && s.trust >= 80)
    return {
      lateDays,
      ld,
      profit,
      grade: 'Excellent',
      text: 'On time, with profit, and the customer asks you to quote for production. This is what good program engineering looks like: few surprises, all of them reported early.',
    };
  if (lateDays <= 21 && profit >= 15 && s.trust >= 55)
    return {
      lateDays,
      ld,
      profit,
      grade: 'Good',
      text: 'The project is delivered and earns money. Some decisions cost you time or trust. Look at the list below and find the two most expensive ones.',
    };
  return {
    lateDays,
    ld,
    profit,
    grade: 'Difficult',
    text: 'You delivered, but late, with little or no profit. Most of the damage came from a few early decisions whose price became visible only later.',
  };
}
