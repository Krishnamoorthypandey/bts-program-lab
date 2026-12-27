export interface Talk {
  group: string;
  q: string;
  think: string;
  say: string;
}

export const TALKS: Talk[] = [
  {
    group: 'With the customer',
    q: 'Why are you late?',
    think: 'He wants to know if you have control. A long story sounds like an excuse.',
    say: 'We are 16 days behind. The cause is a failed cross-section test of the boards. New boards arrive on the 12th. We test in two shifts and recover seven days. The new delivery date is the 30th, and I will confirm it on the 14th after the first functional test.',
  },
  {
    group: 'With the customer',
    q: 'Can you add this small function? It is only software.',
    think: 'He may be right that it is useful. But it touches requirements, tests and documents.',
    say: 'It is a good idea. Today it is not in the baseline. I will send you the effect on time, cost and tests by Wednesday. If you approve it, we include it in the next software version.',
  },
  {
    group: 'With the customer',
    q: 'Your competitor can do it in half the time.',
    think: 'This is negotiation. Do not attack the competitor and do not promise.',
    say: 'I cannot judge their plan. Ours includes the component lead time of 30 weeks and a full qualification. If we order the converters at risk next week, we can gain six weeks. Shall we look at this option?',
  },
  {
    group: 'With the customer',
    q: 'Just sign the compliance. We will solve details later.',
    think: 'Your signature is a contractual promise.',
    say: 'I want to protect both of us. I will sign "comply" for all lines except 3.2.4. For this line I write "partly" with our proposal. Then nobody is surprised at the acceptance.',
  },
  {
    group: 'With the customer',
    q: 'A scientist asks a question and you do not know the answer.',
    think: 'A guess can become an action, or destroy trust when it is wrong.',
    say: 'I do not have this value here. Our thermal engineer will send it with the report reference by tomorrow evening.',
  },
  {
    group: 'With the customer',
    q: 'We need the unit on Friday. Skip the last test.',
    think: 'Pressure is real, but the test belongs to the approved procedure.',
    say: 'I understand the date. The test is in the approved plan, so I cannot skip it. We can do it tonight in a second shift, or you can send us a written waiver from the authority which approved the plan. Which one do you prefer?',
  },
  {
    group: 'With the customer',
    q: 'You must tell the customer that a qualification test failed.',
    think: 'Call on the same day. Facts, not theories.',
    say: 'I am calling to inform you that the unit failed the vibration test today at 14:20 in the Y axis. The output dropped for 40 ms. The set-up is untouched. The failure board meets tomorrow at ten. You will have a first report at 16:00.',
  },
  {
    group: 'With your team',
    q: 'The designer says: "It will be ready when it is ready."',
    think: 'He may feel pressed, or something blocks him.',
    say: 'I do not want to press you for a wrong date. Which parts are finished, and what is missing? What do you need from me? Which day can you promise for the first part?',
  },
  {
    group: 'With your team',
    q: 'Production wants to start with a drawing which is not released.',
    think: 'They have a free machine. They want to help.',
    say: 'I would like to use the free machine too. This drawing can still change in the thermal area. Let us start with the bracket and the fixture today; both are released. I will get the housing released by Thursday.',
  },
  {
    group: 'With your team',
    q: 'Two departments blame each other.',
    think: 'Blame stops information. Go back to facts and dates.',
    say: 'Let us draw the process on the board for five minutes. What came in, on which date, and what went out? Then we look for the place where it waited.',
  },
  {
    group: 'With your team',
    q: 'Someone tells you about a mistake he made.',
    think: 'Your reaction decides if you will hear the next one early.',
    say: 'Thank you for telling me at once. Let us secure the part and look at which other units are affected. We will talk about the cause tomorrow, calmly.',
  },
  {
    group: 'With suppliers',
    q: 'The supplier asks for more money after the order.',
    think: 'Check if something really changed.',
    say: 'Show me what is different from the order: drawing, quantity or material? If we changed something, we will pay for it. If not, the order price is valid. How can we help you to reduce the effort?',
  },
  {
    group: 'With suppliers',
    q: 'The supplier wants to change a process to save time.',
    think: 'A changed process can cancel the first article and the approval.',
    say: 'Thank you for asking first. Please do not change it yet. Send me a description of old and new process and a sample. Our quality team will tell you in three days if we need a new approval.',
  },
  {
    group: 'With management',
    q: 'Your director wants to hear "green".',
    think: 'Hidden red becomes your problem alone.',
    say: 'Today it is red, for one reason: the test equipment is used by two projects. If you decide on the night shift by Friday, it will be yellow next week and green in three weeks.',
  },
  {
    group: 'With management',
    q: 'Finance asks why the cost is over plan.',
    think: 'Separate the reasons: more work, more expensive, or earlier than planned.',
    say: 'We are ₹12 lakh above the plan. Four are earlier material payments and will balance. Five come from the second board run. Three are a customer change which is already approved and will be invoiced.',
  },
  {
    group: 'Job interview and first weeks',
    q: 'What is the difference between build to print and build to spec?',
    think: 'Show that you understand who carries the design risk.',
    say: 'In build to print the customer owns the design and I must make it exactly. In build to spec the customer owns the requirement, and we own the design, the qualification and the result. So requirements, reviews and verification come before manufacture.',
  },
  {
    group: 'Job interview and first weeks',
    q: 'How do you start a new project?',
    think: 'Give a clear order.',
    say: 'First handover from the bid team and contract review. Then requirements with open points, WBS, long-lead list and first risks. Then the kick-off with the customer, where we agree on contacts, approval times and the change process. After about 30 days we have a baseline for scope, time and cost.',
  },
  {
    group: 'Job interview and first weeks',
    q: 'How do you know if a project is healthy?',
    think: 'Use facts, not feelings.',
    say: 'I look at finished work against plan, the critical path, the cost index, the open major actions, and whether the risk register is changing. And I go to the shop floor to see if the hardware agrees with the report.',
  },
  {
    group: 'Job interview and first weeks',
    q: 'What do you do if the specification is not clear?',
    think: 'Question, proposal, assumption, record.',
    say: 'I send one written list of questions with our proposals. Until we have an answer, we design for a safe assumption and log the point with owner and date. If the answer changes cost or time, it becomes a change request.',
  },
  {
    group: 'Job interview and first weeks',
    q: 'Tell us about CEMILAC and DGAQA.',
    think: 'Two authorities, two questions.',
    say: 'For military airborne items CEMILAC approves the design, mostly through the regional centre, the RCMA. DGAQA assures quality: approval of the firm, quality plan, inspection and acceptance. I involve both before the design is fixed, and I get the test schedule approved before the test.',
  },
];
