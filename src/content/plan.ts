export interface Week {
  week: number;
  title: string;
  tasks: { id: string; text: string; to?: string }[];
}
const w = (week: number, title: string, tasks: [text: string, to?: string][]): Week => ({
  week,
  title,
  tasks: tasks.map(([text, to], i) => ({ id: `w${week}-${i + 1}`, text, ...(to ? { to } : {}) })),
});

export const PLAN: Week[] = [
  w(1, 'Know your job and your project', [
    ['Study lessons 1 and 2', '/learn/role'],
    ['Write a one-page summary of your real project'],
    ['Draw the customer map with names and roles'],
    ['Walk through the shop floor with a technician for one hour'],
  ]),
  w(2, 'Specification and contract', [
    ['Study lessons 3, 4 and 5', '/learn/specification'],
    ['Do the requirements drill', '/practice/drill-spec'],
    ['Fill in the contract summary for your project', '/templates/contract-summary'],
    ['Calculate the LD for a delay of 10 and 40 days', '/tools/ld'],
  ]),
  w(3, 'Plan', [
    ['Study lesson 6', '/learn/planning'],
    ['Build a schedule with 15 to 25 tasks and find the critical path', '/tools/schedule'],
    ['Make the long-lead list with latest order dates', '/tools/actions'],
    ['Ask three task owners if they agree with their dates'],
  ]),
  w(4, 'Requirements and interfaces', [
    ['Study lesson 7', '/learn/systems'],
    ['Make a verification matrix with at least 20 real requirements', '/tools/matrix'],
    ['Do the verification method drill', '/practice/drill-verify'],
    ['Read the ICD and list everything that is open'],
  ]),
  w(5, 'Reviews', [
    ['Study lesson 8', '/learn/reviews'],
    ['Visit a review as a listener and write your own minutes'],
    ['Check your project against the CDR checklist', '/templates/cdr-checklist'],
  ]),
  w(6, 'Reliability, safety, change', [
    ['Study lessons 9 and 10', '/learn/assurance'],
    ['Do the change drill', '/practice/drill-change'],
    ['Follow one real change from request to release'],
    ['Calculate the MTBF of one board', '/tools/reliability'],
  ]),
  w(7, 'Suppliers and quality', [
    ['Study lessons 11 and 12', '/learn/supply'],
    ['Visit one critical supplier'],
    ['Read three real NCRs and check: is the cause in the process?'],
    ['Draft a quality plan with hold points', '/templates/qap'],
  ]),
  w(8, 'Test', [
    ['Study lesson 13', '/learn/test'],
    ['Watch a test for half a day'],
    ['Check calibration dates for the next campaign'],
    ['Play the project simulator for the first time', '/practice/simulator'],
  ]),
  w(9, 'Airworthiness and delivery', [
    ['Study lessons 14 and 15', '/learn/airworthiness'],
    ['Write the certification checklist of your item'],
    ['Compare one real data pack with the index', '/templates/data-pack'],
  ]),
  w(10, 'Risk and control', [
    ['Study lessons 16 and 17', '/learn/risk'],
    ['Hold a pre-mortem with your team and fill the risk register', '/tools/risk'],
    ['Calculate CPI, SPI and EAC of your project', '/tools/evm'],
    ['Write a one-page weekly report', '/templates/weekly-report'],
  ]),
  w(11, 'People and security', [
    ['Study lessons 18 and 19', '/learn/communication'],
    ['Practise five difficult conversations aloud', '/practice/talk'],
    ['Lead one meeting: agenda before, minutes on the same day'],
    ['Check who has access to customer documents'],
  ]),
  w(12, 'Bring it together', [
    ['Study lesson 20', '/learn/closure'],
    ['Play the simulator again and reach "Excellent"', '/practice/simulator'],
    ['Present your project to your manager in ten minutes: status, risks, decisions needed'],
    ['Write your goals for the next six months'],
  ]),
];
