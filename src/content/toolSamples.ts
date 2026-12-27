export type Row = Record<string, string>;
export interface Column {
  key: string;
  label: string;
  type?: 'number' | 'date' | 'select';
  options?: string[];
  wide?: boolean;
}

export const MATRIX_COLUMNS: Column[] = [
  { key: 'id', label: 'ID' },
  { key: 'clause', label: 'Clause' },
  { key: 'text', label: 'Requirement', wide: true },
  { key: 'comply', label: 'Compliance', type: 'select', options: ['Comply', 'Partly', 'No', 'Question'] },
  {
    key: 'method',
    label: 'Method',
    type: 'select',
    options: ['', 'Test', 'Analysis', 'Inspection', 'Demonstration'],
  },
  { key: 'doc', label: 'Proof document' },
  { key: 'status', label: 'Status', type: 'select', options: ['Open', 'Closed'] },
  { key: 'note', label: 'Remark', wide: true },
];
export const MATRIX_SAMPLE: Row[] = [
  {
    id: 'R-001',
    clause: '3.2.1',
    text: 'Mass ≤ 2.5 kg including connectors',
    comply: 'Comply',
    method: 'Inspection',
    doc: 'ATP 5.2',
    status: 'Open',
    note: 'Estimate 2.2 kg',
  },
  {
    id: 'R-002',
    clause: '3.2.4',
    text: 'Efficiency ≥ 88% at full load',
    comply: 'Partly',
    method: 'Test',
    doc: 'QTP 6.3',
    status: 'Open',
    note: '86% at −40 °C, decision requested',
  },
  {
    id: 'R-003',
    clause: '3.4.1',
    text: 'Operate from −40 °C to +71 °C',
    comply: 'Comply',
    method: 'Test',
    doc: 'QTP 7.3',
    status: 'Open',
    note: '',
  },
  {
    id: 'R-004',
    clause: '3.4.2',
    text: 'EMI according to MIL-STD-461',
    comply: 'Question',
    method: '',
    doc: '',
    status: 'Open',
    note: 'Revision and list of tests missing',
  },
  {
    id: 'R-005',
    clause: '3.6',
    text: 'MTBF ≥ 20,000 h',
    comply: 'Comply',
    method: 'Analysis',
    doc: 'REL-002',
    status: 'Closed',
    note: '26,400 h',
  },
];
export const RISK_COLUMNS: Column[] = [
  { key: 'id', label: 'ID' },
  { key: 'text', label: 'Because of … there is a risk that … which leads to …', wide: true },
  { key: 'l', label: 'L 1–5', type: 'number' },
  { key: 'i', label: 'I 1–5', type: 'number' },
  { key: 'action', label: 'Mitigation task', wide: true },
  { key: 'owner', label: 'Owner' },
  { key: 'due', label: 'Date', type: 'date' },
];
export const RISK_SAMPLE: Row[] = [
  {
    id: 'K-1',
    text: 'Because the converter has 34 weeks lead time, there is a risk that assembly waits, which leads to 8 weeks of delay',
    l: '4',
    i: '4',
    action: 'Order at risk for QM and FM1, approval by management',
    owner: 'Purchase',
    due: '',
  },
  {
    id: 'K-2',
    text: 'Because no EMI pre-test is planned, there is a risk that RE102 fails, which leads to a board redesign',
    l: '3',
    i: '4',
    action: 'Pre-test on the engineering model',
    owner: 'Test',
    due: '',
  },
  {
    id: 'K-3',
    text: 'Because the plate temperature is TBD, there is a risk that the thermal design changes after CDR',
    l: '3',
    i: '3',
    action: 'Design for +71 °C, close the TBD at PDR',
    owner: 'Systems',
    due: '',
  },
  {
    id: 'K-4',
    text: 'Because the coating inspector is available only twice a week, there is a risk of waiting at the hold point',
    l: '3',
    i: '2',
    action: 'Fix inspection dates four weeks ahead',
    owner: 'Quality',
    due: '',
  },
];
export const TASK_COLUMNS: Column[] = [
  { key: 'id', label: 'ID' },
  { key: 'name', label: 'Task', wide: true },
  { key: 'days', label: 'Days', type: 'number' },
  { key: 'preds', label: 'After (IDs)' },
];
export const TASK_SAMPLE: Row[] = [
  { id: 'A', name: 'Requirements and SRR', days: '30', preds: '' },
  { id: 'B', name: 'Preliminary design and PDR', days: '45', preds: 'A' },
  { id: 'C', name: 'Long-lead components', days: '230', preds: 'A' },
  { id: 'D', name: 'Detailed design and CDR', days: '75', preds: 'B' },
  { id: 'E', name: 'Bare boards', days: '30', preds: 'D' },
  { id: 'F', name: 'Housing with first article', days: '45', preds: 'D' },
  { id: 'G', name: 'Test equipment', days: '70', preds: 'B' },
  { id: 'H', name: 'Assembly of qualification unit', days: '20', preds: 'C, E, F' },
  { id: 'I', name: 'Qualification test', days: '60', preds: 'H, G' },
  { id: 'J', name: 'Flight units: assembly and acceptance', days: '45', preds: 'I' },
  { id: 'K', name: 'Data pack and dispatch', days: '10', preds: 'J' },
];
export const BUDGET_COLUMNS: Column[] = [
  { key: 'item', label: 'Item', wide: true },
  { key: 'value', label: 'Estimate', type: 'number' },
  { key: 'contingency', label: 'Allowance %', type: 'number' },
];
export const BUDGET_SAMPLE: Row[] = [
  { item: 'Housing and cover', value: '0.92', contingency: '10' },
  { item: 'Power board', value: '0.55', contingency: '15' },
  { item: 'Control board', value: '0.28', contingency: '15' },
  { item: 'Connectors and harness', value: '0.31', contingency: '10' },
  { item: 'Screws, gaskets, coating', value: '0.09', contingency: '20' },
];
export const PART_COLUMNS: Column[] = [
  { key: 'item', label: 'Part group', wide: true },
  { key: 'qty', label: 'Quantity', type: 'number' },
  { key: 'fit', label: 'Failure rate each (FIT)', type: 'number' },
];
export const PART_SAMPLE: Row[] = [
  { item: 'DC-DC converter', qty: '3', fit: '3500' },
  { item: 'Microcontroller', qty: '1', fit: '900' },
  { item: 'MOSFET', qty: '8', fit: '450' },
  { item: 'Capacitors', qty: '120', fit: '40' },
  { item: 'Resistors', qty: '180', fit: '12' },
  { item: 'Connectors', qty: '4', fit: '1200' },
];
export const ACTION_COLUMNS: Column[] = [
  { key: 'id', label: 'No.' },
  { key: 'text', label: 'Action or item', wide: true },
  { key: 'owner', label: 'Owner' },
  { key: 'due', label: 'Date', type: 'date' },
  { key: 'evidence', label: 'Evidence for closure', wide: true },
  { key: 'status', label: 'Status', type: 'select', options: ['Open', 'Done'] },
];
export const ACTION_SAMPLE: Row[] = [
  {
    id: 'A-01',
    text: 'Send clarification list for EMI and plate temperature',
    owner: 'Program',
    due: '2027-01-08',
    evidence: 'Email to customer',
    status: 'Open',
  },
  {
    id: 'A-02',
    text: 'Order connector J1, lead time 32 weeks',
    owner: 'Purchase',
    due: '2027-01-15',
    evidence: 'Order number',
    status: 'Open',
  },
  {
    id: 'A-03',
    text: 'Junction temperature of Q3 at +71 °C, full load',
    owner: 'Thermal',
    due: '2027-01-22',
    evidence: 'Report TH-003 rev B',
    status: 'Open',
  },
];
