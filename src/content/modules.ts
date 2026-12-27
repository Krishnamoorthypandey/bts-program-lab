import type { Block, Question } from '../lib/markdown';
import { parseLesson } from '../lib/markdown';

export interface Module {
  id: string;
  no: number;
  stage: string;
  title: string;
  summary: string;
  minutes: number;
  blocks: Block[];
  quiz: Question[];
}

const files = import.meta.glob<string>('./modules/*.md', { query: '?raw', import: 'default', eager: true });

export const STAGES = [
  {
    id: 'start',
    title: 'Understand and start',
    text: 'Your role, your customer, the specification, the bid, the contract and the plan.',
  },
  {
    id: 'design',
    title: 'Design with proof',
    text: 'Requirements, reviews, reliability, safety and configuration.',
  },
  { id: 'build', title: 'Buy and build', text: 'Suppliers, manufacture and quality.' },
  {
    id: 'prove',
    title: 'Test, certify, deliver',
    text: 'Qualification, airworthiness, acceptance and shipment.',
  },
  { id: 'lead', title: 'Control and lead', text: 'Risk, cost, schedule, people, security and closure.' },
];

const META: [file: string, stage: string, title: string, summary: string][] = [
  [
    '01-role',
    'start',
    'Your role in a build-to-spec project',
    'What build to spec means, what you are responsible for, and what a normal week looks like.',
  ],
  [
    '02-customers',
    'start',
    'ISRO, DRDO and HAL',
    'How each customer thinks, which agencies stand behind them, and how to work with them.',
  ],
  [
    '03-specification',
    'start',
    'Read the specification',
    'Find unclear, missing and dangerous requirements before they cost money.',
  ],
  [
    '04-bid',
    'start',
    'Bid, estimate, negotiate',
    'From tender to order: compliance matrix, estimating and negotiation.',
  ],
  [
    '05-contract',
    'start',
    'Contract and commercial clauses',
    'Guarantees, milestones, liquidated damages, IP and export control in simple words.',
  ],
  [
    '06-planning',
    'start',
    'Kick-off and planning',
    'The first 30 days, WBS, critical path and project plan.',
  ],
  [
    '07-systems',
    'design',
    'Systems engineering',
    'V-model, flow-down, verification matrix, interfaces and budgets.',
  ],
  [
    '08-reviews',
    'design',
    'Design reviews: SRR, PDR, CDR',
    'What must be ready, how to run the review, and how to answer hard questions.',
  ],
  [
    '09-assurance',
    'design',
    'Reliability, safety and software',
    'MTBF, FMECA, margins, hazards, DO-178C and parts.',
  ],
  [
    '10-configuration',
    'design',
    'Configuration and change',
    'Baselines, change control, deviations, waivers and scope creep.',
  ],
  ['11-supply', 'build', 'Suppliers and long-lead items', 'Select, order, flow down, follow up and recover.'],
  [
    '12-quality',
    'build',
    'Manufacture and quality',
    'Quality plan, hold points, first article, special processes and non-conformance.',
  ],
  [
    '13-test',
    'prove',
    'Test and qualification',
    'Models, sequence, EMI, vibration, and what to do when a test fails.',
  ],
  [
    '14-airworthiness',
    'prove',
    'Airworthiness and certification',
    'CEMILAC, DGAQA, IMAP and IMTAR: the path to flight.',
  ],
  ['15-delivery', 'prove', 'Acceptance and delivery', 'Data pack, factory acceptance, shipment and payment.'],
  ['16-risk', 'lead', 'Risk management', 'Write, score and really reduce risks.'],
  ['17-control', 'lead', 'Cost and schedule control', 'Earned value, weekly loop, recovery and reporting.'],
  [
    '18-communication',
    'lead',
    'Communication and leadership',
    'Bad news, minutes, escalation, and leading without being the boss.',
  ],
  ['19-security', 'lead', 'Security, ethics and safety', 'Classified data, export, integrity and safe work.'],
  [
    '20-closure',
    'lead',
    'Closure, production and your growth',
    'Finish properly, learn, and move from development to production.',
  ],
];

const words = (b: Block): number => JSON.stringify(b).split(/\s+/).length;

export const MODULES: Module[] = META.map(([file, stage, title, summary], i) => {
  const { blocks, quiz } = parseLesson(files[`./modules/${file}.md`] ?? '');
  const reading = blocks.reduce((n, b) => n + words(b), 0) / 130;
  return {
    id: file.slice(3),
    no: i + 1,
    stage,
    title,
    summary,
    minutes: Math.round(reading + quiz.length),
    blocks,
    quiz,
  };
});
