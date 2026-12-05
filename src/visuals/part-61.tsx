// Part 61's drawings: the two rankings of the same cards, the desk that scores them by position,
// and the whole road from the two lists to the answer. Every number is one the lesson and the
// probes really printed (2026-12-04, mistral-embed 1024, sqlite-vec v0.1.9).
import type { ReactNode } from 'react';
import { SketchArrow, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function T(props: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  fill?: string;
  anchor?: 'start' | 'middle' | 'end';
  weight?: number;
  mono?: boolean;
}) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      dominantBaseline="central"
      fontSize={size}
      fill={fill}
      fontWeight={weight}
      fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}
    >
      {children}
    </text>
  );
}

/** Steps stacked top to bottom (four boxes across are too small on a phone), each joined to the next. */
export function Stack({ steps, highlight }: { steps: string[]; highlight?: number }) {
  const W = 380;
  const BOX = 40;
  const GAP = 22;
  const H = 12 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((step, index) => {
        const y = 6 + index * (BOX + GAP);
        const lit = highlight === index;
        return (
          <g key={step}>
            <SketchRect seedKey={`p61s/${index}`} x={40} y={y} w={W - 80} h={BOX} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.8 : 1.6} fill={lit ? accent : undefined} />
            <T x={W / 2} y={y + BOX / 2} weight={lit ? 600 : undefined}>
              {step}
            </T>
            {index < steps.length - 1 ? (
              <SketchArrow seedKey={`p61s/a/${index}`} x1={W / 2} y1={y + BOX + 2} x2={W / 2} y2={y + BOX + GAP - 2} stroke={INK} strokeWidth={1.8} />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}

/** k in the formula and k in the search are two different numbers that share a name. */
export function TwoKs() {
  const accent = roleColour('accent');
  const secondary = roleColour('secondary');
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 210"
      role="img"
      aria-label="k สองตัวคนละเรื่อง: k = 60 ในสูตร RRF และ k = 5 คือจำนวนแถวที่ขอจาก KNN"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="tk/a" x={14} y={30} w={200} h={92} rounded stroke={accent} strokeWidth={2} />
      <T x={114} y={62} mono size={22} weight={700} fill={accent}>k = 60</T>
      <T x={114} y={96} fill={INK}>ในสูตร RRF</T>

      <T x={230} y={74} size={22} fill={MUTED}>≠</T>

      <SketchRect seedKey="tk/b" x={246} y={30} w={200} h={92} rounded stroke={secondary} strokeWidth={2} />
      <T x={346} y={62} mono size={22} weight={700} fill={secondary}>k = 5</T>
      <T x={346} y={96} fill={INK}>จำนวนแถวจาก KNN</T>

      <T x={230} y={160} fill={MUTED}>ชื่อซ้ำ แต่คนละตัว</T>
    </svg>
  );
}

export type TwoStep = 'split' | 'keyword' | 'vector' | 'disagree' | 'tie';

// The five policy cards, with the numbers probe G printed for the question "WFH กี่วัน".
const CARDS = [
  { id: 1, label: 'ลาพักร้อน', keyword: '0.2500', distance: '0.6535' },
  { id: 2, label: 'ลาป่วย', keyword: '0.3750', distance: '0.6338' },
  { id: 3, label: 'ประกัน', keyword: '0.2500', distance: '0.6978' },
  { id: 4, label: 'ค่าเดินทาง', keyword: '0.3750', distance: '0.6688' },
  { id: 5, label: 'WFH', keyword: '0.3750', distance: '0.5651' },
];
// The order each search put them in (ties keep the file's order).
const KEYWORD_ORDER = [2, 4, 5, 1, 3];
const VECTOR_ORDER = [5, 2, 1, 4, 3];

const NOTE: Record<TwoStep, string> = {
  split: 'ยังไม่จัดอันดับ',
  keyword: 'คะแนน 0–1 จาก bigram',
  vector: 'distance น้อย = ใกล้',
  disagree: 'การ์ดหัวกองคนละใบ',
  tie: 'สามใบเสมอ 0.3750',
};

/** The same five cards ranked two ways: by the word pieces they share, and by the distance of their meaning. */
export function TwoSearches({ step, note }: { step: TwoStep; note?: string }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const leftFilled = step === 'keyword' || step === 'vector' || step === 'disagree' || step === 'tie';
  const rightFilled = step === 'vector' || step === 'disagree' || step === 'tie';
  const tied = (id: number, kind: 'keyword' | 'vector') => step === 'tie' && kind === 'keyword' && CARDS.find((card) => card.id === id)?.keyword === '0.3750';

  const column = (x: number, order: number[], kind: 'keyword' | 'vector', filled: boolean, head: 'danger' | 'accent' | null) => (
    <g>
      <SketchRect seedKey={`ts/col/${kind}`} x={x} y={76} w={208} h={190} rounded stroke={MUTED} strokeWidth={1.4} dashed={!filled} />
      {!filled
        ? [1, 2, 3, 4, 5].map((id, index) => (
            <T key={`${kind}-quiet-${id}`} x={x + 16} y={82 + index * 36 + 15} anchor="start" fill={MUTED}>
              {CARDS.find((item) => item.id === id)!.label}
            </T>
          ))
        : order.map((id, index) => {
            const card = CARDS.find((item) => item.id === id)!;
            const y = 82 + index * 36;
            const isHead = index === 0 && head !== null;
            const isTied = tied(id, kind);
            const colour = isHead ? (head === 'danger' ? danger : accent) : isTied ? accent : INK;
            return (
              <g key={`${kind}-${id}`}>
                <T x={x + 16} y={y + 15} mono fill={MUTED}>
                  {index + 1}
                </T>
                <T x={x + 34} y={y + 15} anchor="start" fill={colour} weight={isHead || isTied ? 700 : undefined}>
                  {card.label}
                </T>
                <T x={x + 196} y={y + 15} anchor="end" mono fill={colour} weight={isHead || isTied ? 700 : undefined}>
                  {kind === 'keyword' ? card.keyword : card.distance}
                </T>
              </g>
            );
          })}
    </g>
  );

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="การ์ดนโยบาย 5 ใบถูกจัดอันดับสองทาง: keyword เรียงตามชิ้นคำที่ตรง และ vector เรียงตาม distance ของความหมาย"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="ts/q" x={14} y={8} w={196} h={36} rounded stroke={INK} strokeWidth={1.8} />
      <T x={112} y={26}>WFH กี่วัน</T>
      <T x={228} y={26} anchor="start" fill={MUTED}>การ์ด 5 ใบ</T>

      <T x={118} y={62} fill={MUTED} mono>keyword · bigram</T>
      <T x={342} y={62} fill={MUTED} mono>vector · distance</T>

      {column(14, KEYWORD_ORDER, 'keyword', leftFilled, step === 'disagree' ? 'danger' : null)}
      {column(238, VECTOR_ORDER, 'vector', rightFilled, step === 'disagree' ? 'accent' : null)}

      <T x={230} y={300} fill={!note && (step === 'disagree' || step === 'tie') ? accent : MUTED} weight={!note && (step === 'disagree' || step === 'tie') ? 600 : undefined}>
        {note ?? NOTE[step]}
      </T>
    </svg>
  );
}

export type FuseStep = 'ranks' | 'formula' | 'merged' | 'cut' | 'wrong-sum';

type FuseRow = { label: string; vector: string; keyword: string; result: string; formula?: string };

// The lesson's fused scores for "WFH ได้กี่วัน", with each card's place in the two lists.
const FUSED: FuseRow[] = [
  { label: 'WFH', vector: '1', keyword: '1', result: '0.0328', formula: '1/61 + 1/61' },
  { label: 'ลาป่วย', vector: '2', keyword: '2', result: '0.0323', formula: '1/62 + 1/62' },
  { label: 'ลาพักร้อน', vector: '3', keyword: '4', result: '0.0315', formula: '1/63 + 1/64' },
  { label: 'ค่าเดินทาง', vector: '4', keyword: '3', result: '0.0315', formula: '1/64 + 1/63' },
  { label: 'ประกัน', vector: '5', keyword: '5', result: '0.0308', formula: '1/65 + 1/65' },
];

// probe C: the same two lists added as raw numbers, sorted the wrong way.
const SUMMED: FuseRow[] = [
  { label: 'ลาพักร้อน', vector: '0.6330', keyword: '0.1818', result: '0.8148' },
  { label: 'ประกัน', vector: '0.6854', keyword: '0.1818', result: '0.8672' },
  { label: 'ลาป่วย', vector: '0.6275', keyword: '0.2727', result: '0.9002' },
  { label: 'ค่าเดินทาง', vector: '0.6583', keyword: '0.2727', result: '0.9310' },
  { label: 'WFH', vector: '0.5339', keyword: '0.4545', result: '0.9885' },
];

const FUSE_NOTE: Record<FuseStep, string> = {
  ranks: 'อันดับจากสองกอง',
  formula: 'แต้ม = 1/(60 + อันดับ)',
  merged: 'อยู่ทั้งสองกอง = ได้สองแต้ม',
  cut: '2 ใบแรกเท่านั้นที่ไปต่อ',
  'wrong-sum': 'การ์ดที่ถูกอยู่ท้ายกอง',
};

/** The fusion desk: one row per card, its place in each list, and the one score the two places make. */
export function FuseDesk({ step }: { step: FuseStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const summed = step === 'wrong-sum';
  const rows = summed ? SUMMED : FUSED;
  const header = summed ? ['การ์ด', 'distance', 'keyword', 'ผลบวก'] : ['การ์ด', 'vector', 'keyword', 'รวม'];
  const showResult = step === 'merged' || step === 'cut' || summed;
  const cut = step === 'cut';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="ตารางรวมอันดับ: การ์ดแต่ละใบมีอันดับจากสองกอง แล้วได้แต้ม 1 ส่วน (60 บวกอันดับ) จากแต่ละกองรวมกัน"
      fontFamily="var(--rs-font)"
    >
      <T x={16} y={28} anchor="start" fill={MUTED} weight={600}>{header[0]}</T>
      <T x={190} y={28} fill={MUTED} weight={600}>{header[1]}</T>
      <T x={290} y={28} fill={MUTED} weight={600}>{header[2]}</T>
      {step === 'ranks' ? null : <T x={444} y={28} anchor="end" fill={MUTED} weight={600}>{header[3]}</T>}
      {step === 'ranks' ? <T x={444} y={28} anchor="end" fill={MUTED}>ยังไม่รวม</T> : null}
      <SketchRect seedKey="fd/line" x={8} y={40} w={444} h={1} stroke={MUTED} strokeWidth={1} />

      {rows.filter((_, index) => !cut || index < 2).map((row, index) => {
        const y = 50 + index * 44;
        const dim = false;
        const wrong = summed && index === rows.length - 1;
        const colour = wrong ? danger : dim ? MUTED : INK;
        const result = summed ? row.result : showResult ? row.result : step === 'formula' ? (row.formula ?? '') : '';
        return (
          <g key={row.label}>
            <SketchRect
              seedKey={`fd/row/${index}`}
              x={8}
              y={y}
              w={444}
              h={36}
              rounded
              stroke={wrong ? danger : index === 0 && !summed && !dim ? accent : MUTED}
              strokeWidth={wrong || (index === 0 && !summed && !dim) ? 2 : 1.2}
            />
            <T x={18} y={y + 18} anchor="start" fill={colour} weight={wrong || (index === 0 && !summed) ? 700 : undefined}>
              {row.label}
            </T>
            <T x={190} y={y + 18} mono fill={colour}>{row.vector}</T>
            <T x={290} y={y + 18} mono fill={colour}>{row.keyword}</T>
            <T
              x={444}
              y={y + 18}
              anchor="end"
              mono
              fill={dim ? MUTED : wrong ? danger : step === 'merged' && index === 0 ? accent : INK}
              weight={wrong || (step === 'merged' && index === 0) ? 700 : undefined}
            >
              {result}
            </T>
          </g>
        );
      })}

      {cut ? <SketchRect seedKey="fd/cut" x={4} y={134} w={452} h={1} stroke={accent} strokeWidth={2.4} dashed /> : null}

      {cut ? <T x={230} y={172} fill={MUTED}>…</T> : null}

      <T x={230} y={cut ? 202 : 302} fill={summed ? danger : cut ? accent : MUTED} weight={summed || cut ? 600 : undefined}>
        {FUSE_NOTE[step]}
      </T>
    </svg>
  );
}

export type HybridStep =
  | 'pipeline'
  | 'trace'
  | 'lists-ready'
  | 'cut'
  | 'context'
  | 'answer'
  | 'duplicate'
  | 'rank-noise';

/** The whole road: two lists, the fusion, two cards, the context slip, the kitchen, the answer. */
export function HybridDesk({ step }: { step: HybridStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const lit = (name: HybridStep | HybridStep[]) => (Array.isArray(name) ? name.includes(step) : name === step);

  const fusedRows =
    step === 'duplicate'
      ? [
          { score: '0.0164', label: 'WFH', bad: true },
          { score: '0.0164', label: 'WFH', bad: true },
          { score: '', label: '…', bad: false },
        ]
      : step === 'rank-noise'
        ? [
            { score: '0.0323', label: 'ลาป่วย', bad: false },
            { score: '0.0320', label: 'ลาพักร้อน', bad: false },
            { score: '0.0318', label: 'WFH', bad: true },
          ]
        : [
            { score: '0.0328', label: 'WFH', bad: false },
            { score: '0.0323', label: 'ลาป่วย', bad: false },
            { score: '0.0315', label: 'ลาพักร้อน', bad: false },
          ];

  const slip =
    step === 'duplicate'
      ? ['[1] WFH 2 วันต่อสัปดาห์', '[2] WFH 2 วันต่อสัปดาห์']
      : step === 'rank-noise'
        ? ['[1] ลาป่วย …', '[2] ลาพักร้อน …']
        : ['[1] WFH 2 วันต่อสัปดาห์', '[2] ลาป่วย …'];

  const boxStroke = (name: HybridStep | HybridStep[]) => (lit(name) ? accent : INK);
  const boxWidth = (name: HybridStep | HybridStep[]) => (lit(name) ? 2.4 : 1.6);

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="เส้นทาง RAG แบบผสม: สองลิสต์ถูก รวมด้วย rrf แล้วหยิบสองใบแรก เป็น context ให้ครัวตอบ"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="hd/kw" x={14} y={6} w={210} h={52} rounded stroke={boxStroke('lists-ready')} strokeWidth={boxWidth('lists-ready')} />
      <T x={119} y={24} weight={600} fill={step === 'rank-noise' ? danger : INK}>keyword</T>
      <T x={119} y={44} fill={lit('lists-ready') ? accent : step === 'rank-noise' ? danger : MUTED} mono>
        {step === 'rank-noise' ? 'คะแนน 0 ก็ได้อันดับ' : lit('lists-ready') ? 'text' : '5 การ์ด'}
      </T>

      <SketchRect seedKey="hd/vec" x={236} y={6} w={210} h={52} rounded stroke={boxStroke('lists-ready')} strokeWidth={boxWidth('lists-ready')} />
      <T x={341} y={24} weight={600}>vector</T>
      <T x={341} y={44} fill={lit('lists-ready') ? accent : MUTED} mono>
        {lit('lists-ready') ? 'text' : '5 การ์ด'}
      </T>

      <SketchArrow seedKey="hd/a1" x1={119} y1={58} x2={180} y2={74} stroke={lit('trace') ? accent : INK} strokeWidth={lit('trace') ? 2.4 : 1.6} />
      <SketchArrow seedKey="hd/a2" x1={341} y1={58} x2={280} y2={74} stroke={lit('trace') ? accent : INK} strokeWidth={lit('trace') ? 2.4 : 1.6} />

      <SketchRect seedKey="hd/rrf" x={96} y={76} w={268} h={40} rounded stroke={lit('trace') ? accent : INK} strokeWidth={lit('trace') ? 2.4 : 1.6} />
      <T x={230} y={96} mono>rrf() · 1/(60 + rank)</T>

      <SketchArrow seedKey="hd/a3" x1={230} y1={116} x2={230} y2={132} stroke={lit('trace') ? accent : INK} strokeWidth={lit('trace') ? 2.4 : 1.6} />

      <SketchRect seedKey="hd/fused" x={14} y={136} w={300} h={104} rounded stroke={MUTED} strokeWidth={1.4} />
      {(step === 'cut' ? fusedRows.slice(0, 2) : fusedRows).map((row, index) => {
        const y = 158 + index * 32;
        const traced = lit('trace') && index === 0;
        return (
          <g key={`${row.label}-${index}`}>
            <T x={24} y={y} anchor="start" mono fill={row.bad ? danger : traced ? accent : INK} weight={row.bad || traced ? 700 : undefined}>
              {row.score}
            </T>
            <T x={104} y={y} anchor="start" fill={row.bad ? danger : traced ? accent : INK} weight={row.bad || traced ? 700 : undefined}>
              {row.label}
            </T>
          </g>
        );
      })}
      <SketchRect seedKey="hd/cut" x={14} y={206} w={300} h={1} stroke={lit('cut') ? accent : MUTED} strokeWidth={lit('cut') ? 2.4 : 1.2} dashed />
      {lit('cut') ? <T x={30} y={228} anchor="start" fill={MUTED}>…</T> : null}
      <T x={330} y={206} anchor="start" fill={lit('cut') ? accent : MUTED} mono weight={lit('cut') ? 700 : undefined}>
        slice(0, 2)
      </T>

      <SketchArrow seedKey="hd/a4" x1={164} y1={240} x2={164} y2={248} stroke={lit('trace') ? accent : INK} strokeWidth={lit('trace') ? 2.4 : 1.6} />

      <SketchRect seedKey="hd/slip" x={14} y={250} w={300} h={52} rounded stroke={lit('context') ? accent : INK} strokeWidth={boxWidth('context')} />
      {slip.map((line, index) => (
        <T
          key={line + index}
          x={24}
          y={266 + index * 20}
          anchor="start"
          fill={step === 'duplicate' ? danger : lit('trace') && index === 0 ? accent : INK}
          weight={step === 'duplicate' || (lit('trace') && index === 0) ? 700 : undefined}
        >
          {line}
        </T>
      ))}

      <SketchArrow seedKey="hd/a5" x1={314} y1={276} x2={330} y2={276} stroke={lit('answer') ? accent : INK} strokeWidth={lit('answer') ? 2.4 : 1.6} />

      <SketchRect seedKey="hd/kitchen" x={330} y={250} w={116} h={52} rounded stroke={boxStroke('answer')} strokeWidth={boxWidth('answer')} />
      <T x={388} y={268} weight={600}>ครัว</T>
      <T x={388} y={288} mono fill={MUTED}>llm</T>

      <T x={230} y={324} fill={lit('answer') ? accent : MUTED} weight={lit('answer') ? 600 : undefined}>
        {lit('answer') ? 'WFH ได้ 2 วันต่อสัปดาห์' : 'คำตอบ'}
      </T>
    </svg>
  );
}
