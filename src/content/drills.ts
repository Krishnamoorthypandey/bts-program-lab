export interface Drill {
  id: string;
  title: string;
  intro: string;
  options: string[];
  items: { text: string; answer: string; why: string }[];
}

export const DRILLS: Drill[] = [
  {
    id: 'drill-spec',
    title: 'Find the problem in the requirement',
    intro: 'Twelve sentences as they appear in real specifications. What is the main problem of each one?',
    options: [
      'Not verifiable',
      'Several requirements in one',
      'Incomplete reference',
      'Open value',
      'Design forced without need',
      'Good requirement',
    ],
    items: [
      {
        text: 'The unit shall be light and compact.',
        answer: 'Not verifiable',
        why: 'No number for mass or volume. Ask for a limit, for example ≤ 2.5 kg and an envelope drawing.',
      },
      {
        text: 'The mass of the unit, including connectors and without harness, shall be ≤ 2.5 kg.',
        answer: 'Good requirement',
        why: 'One requirement, a limit, and a clear definition of what is included.',
      },
      {
        text: 'The unit shall comply with MIL-STD-810.',
        answer: 'Incomplete reference',
        why: 'Revision, method, procedure, level and duration are missing.',
      },
      {
        text: 'The mounting plate temperature shall be TBD °C maximum.',
        answer: 'Open value',
        why: 'A TBD needs an owner, a closing date and a temporary design value.',
      },
      {
        text: 'The output shall be 5.0 V ± 2%, the ripple shall be low and the unit shall start in 50 ms.',
        answer: 'Several requirements in one',
        why: 'Three requirements. One of them ("low") also has no value. Split it into three lines.',
      },
      {
        text: 'The housing shall be made of aluminium 6061-T6 with 2.0 mm wall thickness and M3 screws every 20 mm.',
        answer: 'Design forced without need',
        why: 'In build to spec the customer should state strength, mass, shielding and environment. The solution is your work. Ask for the real need.',
      },
      {
        text: 'The unit shall survive a 50 ms interruption of the 28 V input without reset at full load.',
        answer: 'Good requirement',
        why: 'Condition, duration and pass criterion are clear.',
      },
      {
        text: 'The unit shall be user-friendly and easy to maintain.',
        answer: 'Not verifiable',
        why: 'Ask for a value, for example replacement in ≤ 20 minutes with standard tools.',
      },
      {
        text: 'EMI requirements shall be as per the applicable military standard.',
        answer: 'Incomplete reference',
        why: 'Which standard, revision, tests and limits? Revision H of MIL-STD-461 was released in April 2026.',
      },
      {
        text: 'The unit shall operate from −40 °C to +71 °C, resist salt fog for 48 h and have an MTBF of 20,000 h.',
        answer: 'Several requirements in one',
        why: 'Three requirements with three verification methods. One failure would make the whole line "not met".',
      },
      {
        text: 'Storage life shall be to be confirmed by the user.',
        answer: 'Open value',
        why: 'It influences sealing, capacitors and adhesives. Get a value, or write an assumption.',
      },
      {
        text: 'The inrush current shall not exceed 15 A for any input voltage from 22 V to 32 V, measured at the input connector.',
        answer: 'Good requirement',
        why: 'Limit, condition and measuring point are given.',
      },
    ],
  },
  {
    id: 'drill-change',
    title: 'Which process do you need?',
    intro: 'Ten situations from real work. Choose the right configuration process.',
    options: [
      'Major change',
      'Minor change',
      'Deviation (before manufacture)',
      'Waiver or concession (after manufacture)',
      'Non-conformance, rework only',
    ],
    items: [
      {
        text: 'You want to change the connector type on the interface to the aircraft, for all future units.',
        answer: 'Major change',
        why: 'It changes an interface. The customer must approve it before you implement it.',
      },
      {
        text: 'A note on a drawing has a spelling mistake.',
        answer: 'Minor change',
        why: 'No effect on form, fit or function. Still a controlled revision.',
      },
      {
        text: 'The approved connector is late. You want to use another approved type for serial numbers 1 and 2, before they are built.',
        answer: 'Deviation (before manufacture)',
        why: 'Temporary, limited in number, and asked for before manufacture.',
      },
      {
        text: 'A finished housing has a hole that is 0.05 mm too large. You want to use it.',
        answer: 'Waiver or concession (after manufacture)',
        why: 'The part exists and does not meet the drawing.',
      },
      {
        text: 'A solder joint has too little solder. The work instruction permits one re-solder.',
        answer: 'Non-conformance, rework only',
        why: 'After permitted rework it fully meets the requirement. Record it.',
      },
      {
        text: 'The software gets a new function that the customer asked for on the phone.',
        answer: 'Major change',
        why: 'Function, tests, cost and time are affected.',
      },
      {
        text: 'You add a second approved source for a standard screw with the same specification.',
        answer: 'Minor change',
        why: 'Interchangeable, if your parts list rules allow it. Check for a certification limit.',
      },
      {
        text: 'Two boards got a wrong but functional coating thickness: 20 µm above the limit.',
        answer: 'Waiver or concession (after manufacture)',
        why: 'Already made, not to the requirement. The authority decides.',
      },
      {
        text: 'For the first prototype you want to leave out the final paint. The unit is not built yet.',
        answer: 'Deviation (before manufacture)',
        why: 'A permission before manufacture for one defined unit.',
      },
      {
        text: 'A capacitor value is changed to correct an instability found in qualification.',
        answer: 'Major change',
        why: 'It affects the performance and the qualification status. You also need a regression test.',
      },
    ],
  },
  {
    id: 'drill-verify',
    title: 'Choose the verification method',
    intro: 'Which method is the normal first choice for each requirement?',
    options: ['Test', 'Analysis', 'Inspection', 'Demonstration'],
    items: [
      {
        text: 'Mass ≤ 2.5 kg',
        answer: 'Inspection',
        why: 'Weighing is usually counted as inspection. Some customers call it test, so follow their definition.',
      },
      {
        text: 'Output ripple ≤ 100 mV at full load',
        answer: 'Test',
        why: 'A measurement under controlled conditions with calibrated equipment.',
      },
      {
        text: 'MTBF ≥ 20,000 h',
        answer: 'Analysis',
        why: 'A test with statistical proof would need many units and years. Use a prediction with an agreed method.',
      },
      {
        text: 'The unit can be replaced in 20 minutes with standard tools',
        answer: 'Demonstration',
        why: 'You show the action and take the time.',
      },
      {
        text: 'No single failure shall cause an output above 33 V',
        answer: 'Analysis',
        why: 'FMECA and circuit analysis, supported by selected fault tests.',
      },
      {
        text: 'The name plate shows part number, serial number and revision',
        answer: 'Inspection',
        why: 'Look and compare.',
      },
      {
        text: 'Function during random vibration of 8.9 g rms',
        answer: 'Test',
        why: 'Measured function under real load.',
      },
      {
        text: 'Margin of safety ≥ 0 at ultimate load for the brackets',
        answer: 'Analysis',
        why: 'Stress analysis is normal, often confirmed by a static or vibration test.',
      },
      {
        text: 'The software can be loaded through the front connector without opening the unit',
        answer: 'Demonstration',
        why: 'Show that the function exists.',
      },
      {
        text: 'Bare boards meet IPC-6012 class 3',
        answer: 'Inspection',
        why: 'Certificates, visual inspection and cross-section reports.',
      },
    ],
  },
];
