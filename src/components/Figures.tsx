const V_LEVELS = [
  ['Customer need, specification', 'Acceptance by the customer'],
  ['Unit requirements, ICD', 'Unit qualification test'],
  ['Module design', 'Module test'],
  ['Detailed drawings, code', 'Inspection, code test'],
];
const VModel = () => (
  <figure>
    <div className="vmodel">
      {V_LEVELS.map(([left, right], i) => (
        <div className="vrow" key={left} style={{ '--level': i } as React.CSSProperties}>
          <span>{left}</span>
          <i>proven by</i>
          <span>{right}</span>
        </div>
      ))}
      <div className="vbuild">Build</div>
    </div>
    <figcaption>Read down on the left, up on the right. Each level is proven by its partner.</figcaption>
  </figure>
);

const Track = ({ items, caption }: { items: [string, string][]; caption: string }) => (
  <figure>
    <ol className="track">
      {items.map(([name, text]) => (
        <li key={name}>
          <b>{name}</b>
          <span>{text}</span>
        </li>
      ))}
    </ol>
    <figcaption>{caption}</figcaption>
  </figure>
);

const curve = (points: [number, number][]): string =>
  points.map(([x, y], i) => `${i ? 'L' : 'M'}${40 + x * 28},${180 - y * 1.5}`).join('');
const Evm = () => (
  <figure>
    <svg
      viewBox="0 0 360 215"
      className="chart"
      role="img"
      aria-label="Planned value, earned value and actual cost over ten months. At month six actual cost is above earned value, and both are below planned value."
    >
      <path d="M40,20V180H340" className="axis" />
      <path d="M208,25V180" className="today" />
      <path
        d={curve([
          [0, 0],
          [2, 12],
          [4, 35],
          [6, 65],
          [8, 88],
          [10, 100],
        ])}
        className="pv"
      />
      <path
        d={curve([
          [0, 0],
          [2, 10],
          [4, 27],
          [6, 45],
        ])}
        className="ev"
      />
      <path
        d={curve([
          [0, 0],
          [2, 13],
          [4, 33],
          [6, 55],
        ])}
        className="ac"
      />
      <text x="202" y="76" textAnchor="end">
        Planned 65
      </text>
      <text x="212" y="101">
        Actual 55
      </text>
      <text x="212" y="119">
        Earned 45
      </text>
      <text x="208" y="198" textAnchor="middle">
        Today, month 6
      </text>
      <text x="36" y="34" textAnchor="end">
        100
      </text>
      <text x="36" y="184" textAnchor="end">
        0
      </text>
    </svg>
    <figcaption>
      Less work is done than planned, and it cost more than its value: late and over cost.
    </figcaption>
  </figure>
);

export function Figure({ name }: { name: string }) {
  if (name === 'v-model') return <VModel />;
  if (name === 'evm') return <Evm />;
  if (name === 'reviews')
    return (
      <Track
        caption="Each gate freezes something. After the gate, a change needs the change process."
        items={[
          ['SRR', 'Requirements'],
          ['PDR', 'Concept'],
          ['CDR', 'Drawings'],
          ['MRR', 'Manufacture may start'],
          ['TRR', 'Formal test may start'],
          ['QTR', 'Design is proven'],
          ['PSR', 'Unit may leave'],
        ]}
      />
    );
  if (name === 'change')
    return (
      <Track
        caption="No step is optional, but for a minor change it can take one hour."
        items={[
          ['Request', 'What and why'],
          ['Effect', 'Technical, cost, time'],
          ['Board', 'Decision'],
          ['Customer', 'If it is major'],
          ['Release', 'New revision, effectivity'],
          ['Update', 'Shop, tests, suppliers'],
        ]}
      />
    );
  return null;
}
