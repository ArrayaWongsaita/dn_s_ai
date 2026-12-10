// Part 72's drawings: the two rounds of ranking (one window, the reranker, the two cards that go on),
// the one slip that goes to the reranker with the order that comes back, and the score that belongs to
// one question. Every id, score and order is one the lesson or the probes really printed (2026-12-04).
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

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
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight, mono } = props;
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

export type PassStep = 'round1' | 'rerank' | 'narrow' | 'cut' | 'undo';
/** What the slide is about: the card the keyword search buried at 3, the window, or the reranker itself. */
export type PassMark = 'third' | 'window' | 'referee';

/** The first-stage order the keyword search printed for "หยุดพักผ่อนได้กี่วัน", and the order the reranker gave back. */
const KEYWORD_ROWS = ['1. [7] 0.526', '2. [5] 0.421', '3. [1] 0.316'];
const RERANK_ROWS = ['1. [1]', '2. [7]', '3. …'];
const NARROW_ROWS = ['1. [7]', '2. [5]'];

/** One round: a box for the thing that does the work, the spread it reads, and the order it hands back. */
function Band({
  top,
  header,
  label,
  note,
  rows,
  tone,
  lit,
  litShelf = false,
  faint = false,
  narrow = false,
  buried = false,
  shelf = 294,
}: {
  top: number;
  header: string;
  label: string;
  note: string;
  rows: string[];
  tone: string;
  lit?: boolean;
  litShelf?: boolean;
  faint?: boolean;
  narrow?: boolean;
  buried?: boolean;
  shelf?: number;
}) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const warning = roleColour('warning');
  const edge = lit ? accent : tone;
  return (
    <g>
      <T x={12} y={top - 15} anchor="start" size={18} weight={600} fill={faint ? MUTED : lit ? accent : tone}>
        {header}
      </T>
      <SketchRect
        seedKey={`tp/box/${label}`}
        x={12}
        y={top}
        w={112}
        h={62}
        rounded
        stroke={faint ? MUTED : edge}
        strokeWidth={lit ? 2.8 : 1.6}
        fill={lit ? accent : undefined}
        dashed={faint}
      />
      <T x={68} y={top + 18} size={18} weight={600} fill={faint ? MUTED : INK}>
        {label}
      </T>
      <T x={68} y={top + 48} size={16} fill={MUTED}>
        {note}
      </T>
      <SketchArrow seedKey={`tp/a/${label}`} x1={128} y1={top + 31} x2={150} y2={top + 31} stroke={faint ? MUTED : INK} strokeWidth={1.8} />
      <SketchRect
        seedKey={`tp/shelf/${label}`}
        x={154}
        y={top}
        w={shelf}
        h={96}
        rounded
        stroke={faint ? MUTED : litShelf ? accent : tone === danger ? danger : INK}
        strokeWidth={litShelf ? 2.6 : 1.4}
        dashed={faint}
      />
      {rows.map((row, index) => {
        const third = buried && index === 2;
        const y = top + 20 + index * 28;
        return (
          <g key={row}>
            {third ? (
              <SketchRect seedKey="tp/buried" x={160} y={y - 13} w={142} h={26} rounded stroke={warning} strokeWidth={2.2} fill={warning} />
            ) : null}
            <T
              x={170}
              y={y}
              anchor="start"
              mono
              fill={faint ? MUTED : third ? INK : tone === danger ? danger : INK}
              weight={third ? 600 : undefined}
            >
              {row}
            </T>
          </g>
        );
      })}
      {narrow ? <SketchRect seedKey="tp/window" x={160} y={top + 6} w={282} h={54} rounded stroke={accent} strokeWidth={2.6} dashed /> : null}
      {narrow ? (
        <T x={326} y={top + 76} anchor="start" size={16} fill={danger} weight={600}>
          ไม่ถูกส่ง
        </T>
      ) : null}
    </g>
  );
}

/**
 * The topic's picture, one band per round: the question, the first stage's order with its scores, the
 * reranker's order and — with `cut` — the two cards that go to the kitchen.
 */
export function TwoPass({ step, mark }: { step: PassStep; mark?: PassMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const narrow = step === 'narrow';
  const undo = step === 'undo';
  const cut = step === 'cut';
  const second = step !== 'round1';
  const keywordHeader = narrow ? 'รอบแรก · k = 2' : 'รอบแรก · ไม่เห็นคำถาม';
  const secondHeader = undo
    ? 'รอบสอง · แล้ว sort ด้วย score เดิม'
    : cut
      ? 'รอบสอง · อ่านคู่แล้วเรียงใหม่'
      : narrow
        ? 'รอบสอง · เห็นแค่ 2 ใบ'
        : 'รอบสอง · อ่านคำถามคู่กับการ์ด';
  const secondRows = undo ? KEYWORD_ROWS : narrow ? NARROW_ROWS : RERANK_ROWS;
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 310"
      role="img"
      aria-label="คำถามหนึ่งข้อ: รอบแรกตัวค้น keyword ให้การ์ด 7, 5, 1 พร้อมคะแนน; รอบสอง reranker อ่านคำถามคู่กับการ์ดแล้วให้ลำดับใหม่ 1, 7; ตัด 2 ใบแรกไปให้ครัวตอบ"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="tp/q" x={12} y={12} w={330} h={34} rounded stroke={INK} strokeWidth={1.4} />
      <T x={26} y={29} anchor="start" mono size={16}>
        ถาม: หยุดพักผ่อนได้กี่วัน
      </T>

      <Band
        top={76}
        header={keywordHeader}
        label="ตัวค้น"
        note="keyword"
        rows={KEYWORD_ROWS}
        tone={narrow ? danger : INK}
        litShelf={mark === 'window'}
        narrow={narrow}
        buried={mark === 'third'}
      />

      {second ? (
        <Band
          top={200}
          header={secondHeader}
          label="reranker"
          note="อ่านคู่"
          rows={secondRows}
          tone={undo ? danger : INK}
          lit={mark === 'referee'}
          shelf={cut ? 186 : 294}
        />
      ) : (
        <Band top={200} header="รอบสอง" label="reranker" note="อ่านคู่" rows={[]} tone={INK} faint />
      )}

      {cut ? (
        <g>
          <SketchRect seedKey="tp/cut" x={160} y={206} w={170} h={56} rounded stroke={accent} strokeWidth={2.4} dashed />
          <SketchArrow seedKey="tp/a/cut" x1={344} y1={237} x2={362} y2={237} stroke={accent} strokeWidth={2.4} />
          <SketchRect seedKey="tp/kitchen" x={368} y={206} w={80} h={62} rounded stroke={accent} strokeWidth={2} fill={accent} />
          <T x={408} y={224} size={18} weight={600}>
            ครัว
          </T>
          <T x={408} y={254} size={16} fill={MUTED}>
            ตอบ
          </T>
        </g>
      ) : null}
    </svg>
  );
}

export type SlipStep = 'in' | 'out';

const SLIP_ROWS = [
  { id: '7', text: 'พนักงานที่ทำงานครบ 1 ปี…' },
  { id: '5', text: 'พนักงานสามารถทำงาน…' },
  { id: '1', text: 'พนักงานใหม่มีสิทธิ…' },
  { id: '2', text: 'การลาป่วยต้องแจ้ง…' },
];

/** The one slip that goes to the reranker, and the order of ids that comes back. */
export function Slip({ step, highlight, wrong = false }: { step: SlipStep; highlight?: 'ids'; wrong?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 300"
      role="img"
      aria-label="ใบที่ส่งไป reranker: คำถามหนึ่งบรรทัด กับการ์ดทุกใบที่ขึ้นต้นด้วย id ของมัน; ที่ได้กลับมาคือ ranking ซึ่งเป็นลำดับของ id"
      fontFamily="var(--rs-font)"
    >
      <T x={12} y={16} anchor="start" size={18} weight={600}>
        ใบที่ส่งไป
      </T>
      <SketchRect seedKey="sl/slip" x={12} y={30} w={290} h={252} rounded stroke={INK} strokeWidth={1.8} />
      <T x={26} y={58} anchor="start">
        คำถาม: หยุดพักผ่อนได้กี่วัน
      </T>
      {SLIP_ROWS.map((row, index) => (
        <g key={row.id}>
          <T
            x={26}
            y={98 + index * 32}
            anchor="start"
            mono
            fill={wrong ? danger : highlight === 'ids' ? accent : INK}
            weight={highlight === 'ids' || wrong ? 600 : undefined}
          >
            {wrong ? `${index + 1})` : `[${row.id}]`}
          </T>
          <T x={78} y={98 + index * 32} anchor="start" size={16}>
            {row.text}
          </T>
        </g>
      ))}
      <T x={26} y={230} anchor="start" fill={MUTED}>
        …
      </T>
      {wrong ? (
        <T x={26} y={258} anchor="start" size={16} fill={danger} weight={600}>
          เลขลำดับ ไม่ใช่ id
        </T>
      ) : null}

      {step === 'out' ? (
        <g>
          <SketchArrow seedKey="sl/a" x1={310} y1={150} x2={330} y2={150} stroke={accent} strokeWidth={2.4} />
          <SketchRect seedKey="sl/out" x={334} y={100} w={114} h={120} rounded stroke={accent} strokeWidth={2.4} />
          <T x={391} y={124} mono size={16} weight={600}>
            ranking
          </T>
          {['[1]', '[7]', '…'].map((id, index) => (
            <T key={id} x={391} y={156 + index * 26} mono fill={accent}>
              {id}
            </T>
          ))}
        </g>
      ) : null}
    </svg>
  );
}

/**
 * One card, two questions: what a rerank model returns is a score for this question, so a cut-off fixed
 * once drops a card that is the answer to the other question.
 */
export function ScoreGate() {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const x0 = 112;
  const span = 320;
  const gate = x0 + 0.78 * span;
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 240"
      role="img"
      aria-label="การ์ดใบเดียวกันได้คะแนนสูงกับคำถาม A และต่ำกับคำถาม B; เส้นเกณฑ์คงที่เส้นเดียวจึงตัดการ์ดที่ดีของคำถาม B ทิ้ง"
      fontFamily="var(--rs-font)"
    >
      <T x={12} y={18} anchor="start" size={18} weight={600}>
        การ์ดใบเดียวกัน สองคำถาม
      </T>

      <T x={12} y={76} anchor="start">
        คำถาม A
      </T>
      <SketchLine seedKey="sg/a" x1={x0} y1={76} x2={x0 + span} y2={76} stroke={INK} strokeWidth={1.6} />
      <circle cx={x0 + 0.88 * span} cy={76} r={8} fill={accent} stroke={INK} strokeWidth={1.2} />
      <T x={x0 + 0.88 * span} y={50} size={16} fill={accent} weight={600}>
        การ์ด
      </T>
      <T x={x0} y={100} size={16} fill={MUTED}>
        0
      </T>
      <T x={x0 + span} y={100} size={16} fill={MUTED}>
        1
      </T>

      <T x={12} y={152} anchor="start">
        คำถาม B
      </T>
      <SketchLine seedKey="sg/b" x1={x0} y1={152} x2={x0 + span} y2={152} stroke={INK} strokeWidth={1.6} />
      <circle cx={x0 + 0.26 * span} cy={152} r={8} fill={accent} stroke={INK} strokeWidth={1.2} />
      <T x={x0 + 0.26 * span} y={126} size={16} fill={accent} weight={600}>
        การ์ด
      </T>
      <T x={x0} y={176} size={16} fill={MUTED}>
        0
      </T>
      <T x={x0 + span} y={176} size={16} fill={MUTED}>
        1
      </T>

      <SketchLine seedKey="sg/gate" x1={gate} y1={34} x2={gate} y2={186} stroke={danger} strokeWidth={1.8} dashed />
      <T x={gate} y={26} size={16} fill={danger} weight={600}>
        เกณฑ์
      </T>
      <T x={x0 + 0.26 * span} y={210} size={16} fill={danger} weight={600}>
        ตกเกณฑ์
      </T>
    </svg>
  );
}
