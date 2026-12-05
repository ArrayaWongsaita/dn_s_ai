// Part 71's drawings: the 7-card box with its two search lists, the key that names a card
// (rowid in vec0, id in demoChunks), and the fused board that shows what RRF does and does not know.
// Every number is one the lesson and the probes really printed (2026-12-04, mistral-embed 1024).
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

/** The same road twice: Part 61 fused with text and went on to an answer; this Part fuses with ids and stops at the ranked list. */
export function Bridge({ step }: { step: 'now' }) {
  const accent = roleColour('accent');
  const row = (y: number, part: string, cards: string, fuse: string, end: string, live: boolean) => (
    <g>
      <T x={14} y={y + 18} anchor="start" fill={live ? accent : MUTED} weight={live ? 600 : undefined}>
        {part}
      </T>
      <SketchRect seedKey={`br/c/${part}`} x={86} y={y} w={92} h={36} rounded stroke={live ? accent : MUTED} strokeWidth={live ? 2.2 : 1.4} />
      <T x={132} y={y + 18} fill={live ? INK : MUTED}>{cards}</T>
      <SketchArrow seedKey={`br/a1/${part}`} x1={180} y1={y + 18} x2={198} y2={y + 18} stroke={live ? accent : MUTED} strokeWidth={1.8} />
      <SketchRect seedKey={`br/f/${part}`} x={200} y={y} w={104} h={36} rounded stroke={live ? accent : MUTED} strokeWidth={live ? 2.2 : 1.4} />
      <T x={252} y={y + 18} fill={live ? INK : MUTED} mono>{fuse}</T>
      <SketchArrow seedKey={`br/a2/${part}`} x1={306} y1={y + 18} x2={326} y2={y + 18} stroke={live ? accent : MUTED} strokeWidth={1.8} />
      <SketchRect seedKey={`br/e/${part}`} x={328} y={y} w={118} h={36} rounded stroke={live ? accent : MUTED} strokeWidth={live ? 2.2 : 1.4} fill={live ? accent : undefined} />
      <T x={387} y={y + 18} fill={INK} weight={live ? 600 : undefined}>{end}</T>
    </g>
  );
  return (
    <svg className="rs-figure" viewBox="0 0 460 210" role="img" aria-label="Part 61 รวมห้าการ์ดด้วยข้อความแล้วตอบ; Part 71 รวมเจ็ดการ์ดด้วย id แล้วหยุดที่อันดับ" fontFamily="var(--rs-font)">
      {row(18, 'Part 61', '5 การ์ด', 'rrf · text', 'คำตอบ', false)}
      {row(92, 'Part 71', '7 การ์ด', 'rrf · id', 'อันดับ 3 ใบ', step === 'now')}
      <T x={230} y={178} fill={MUTED}>บทนี้หยุดก่อนถึงครัว</T>
    </svg>
  );
}

export type SevenStep = 'box' | 'cards' | 'parts' | 'vector' | 'keyword' | 'missing';

const CARDS = [
  { id: 1, label: '1 พักร้อน', x: 14, y: 30 },
  { id: 2, label: '2 ลาป่วย', x: 126, y: 30 },
  { id: 3, label: '3 ประกัน', x: 238, y: 30 },
  { id: 4, label: '4 เดินทาง', x: 350, y: 30 },
  { id: 5, label: '5 WFH 2 วัน', x: 14, y: 82 },
  { id: 6, label: '6 รหัสผ่าน', x: 126, y: 82 },
  { id: 7, label: '7 ผสม', x: 238, y: 82 },
];

const VECTOR = [
  { id: 5, value: '0.5335' },
  { id: 7, value: '0.5686' },
  { id: 2, value: '0.6274' },
  { id: 1, value: '0.6330' },
  { id: 4, value: '0.6583' },
];
const KEYWORD = [
  { id: 5, value: '0.45' },
  { id: 7, value: '0.45' },
  { id: 2, value: '0.27' },
  { id: 4, value: '0.27' },
  { id: 6, value: '0.27' },
];

function List({
  x,
  kind,
  rows,
  filled,
  danger,
}: {
  x: number;
  kind: 'vector' | 'keyword';
  rows: { id: number; value: string }[];
  filled: boolean;
  danger?: number;
}) {
  const accent = roleColour('accent');
  const bad = roleColour('danger');
  return (
    <g>
      <SketchRect seedKey={`sc/list/${kind}`} x={x} y={148} w={208} h={150} rounded stroke={MUTED} strokeWidth={1.2} dashed={!filled} />
      <T x={x + 14} y={166} anchor="start" fill={MUTED} mono>
        {kind === 'vector' ? 'vector · distance' : 'keyword · score'}
      </T>
      {filled
        ? rows.map((row, index) => {
            const y = 190 + index * 22;
            const isBad = row.id === danger;
            return (
              <g key={`${kind}-${row.id}`}>
                <T x={x + 14} y={y} anchor="start" fill={isBad ? bad : MUTED} mono>{index + 1}</T>
                <T x={x + 38} y={y} anchor="start" fill={isBad ? bad : INK} mono weight={isBad ? 700 : undefined}>
                  #{row.id}
                </T>
                <T x={x + 194} y={y} anchor="end" fill={isBad ? bad : INK} mono weight={isBad ? 700 : undefined}>
                  {row.value}
                </T>
              </g>
            );
          })
        : [1, 2, 3, 4, 5].map((_, index) => (
            <T key={`${kind}-empty-${index}`} x={x + 14} y={190 + index * 22} anchor="start" fill={MUTED} mono>
              {index + 1} ·
            </T>
          ))}
    </g>
  );
}

/** The corpus of seven cards and the two lists drawn from it. */
export function SevenCards({ step }: { step: SevenStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const showVector = step === 'vector' || step === 'keyword' || step === 'missing';
  const showKeyword = step === 'keyword' || step === 'missing';
  const note: Record<SevenStep, string> = {
    box: 'ยังไม่ค้น',
    cards: 'การ์ด 7 มีสองเรื่อง',
    parts: '1 vector · 2 keyword · 3 ใบที่หาย',
    vector: 'distance น้อย = ใกล้',
    keyword: 'คะแนนมาก = ตรง',
    missing: 'การ์ด 3 ไม่อยู่ในทั้งสองกอง',
  };
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="คลังการ์ด 7 ใบ และสองกองที่จัดอันดับด้วย vector กับ keyword" fontFamily="var(--rs-font)">
      <T x={14} y={16} anchor="start" fill={MUTED}>คลัง 7 ใบ</T>
      {CARDS.map((card) => {
        const missing = (step === 'missing' || step === 'parts') && card.id === 3;
        const lit = (step === 'cards' && card.id === 7) || missing;
        const colour = missing ? danger : lit ? accent : INK;
        const tall = card.id === 7;
        return (
          <g key={card.id}>
            <SketchRect
              seedKey={`sc/card/${card.id}`}
              x={card.x}
              y={card.y}
              w={96}
              h={tall ? 50 : 40}
              rounded
              stroke={colour}
              strokeWidth={lit ? 2.6 : 1.5}
              fill={lit ? (missing ? danger : accent) : undefined}
            />
            <T x={card.x + 48} y={card.y + (tall ? 15 : 20)} fill={colour} weight={lit ? 600 : undefined}>
              {card.label}
            </T>
            {tall ? <T x={card.x + 48} y={card.y + 36} fill={colour}>WFH 1 วัน</T> : null}
          </g>
        );
      })}

      <List x={14} kind="vector" rows={VECTOR} filled={showVector} danger={step === 'missing' ? -1 : undefined} />
      <List x={238} kind="keyword" rows={KEYWORD} filled={showKeyword} danger={step === 'missing' ? -1 : undefined} />

      <T x={230} y={320} fill={step === 'missing' ? danger : MUTED} weight={step === 'missing' ? 600 : undefined}>
        {note[step]}
      </T>
    </svg>
  );
}

export type KeyStep = 'pair' | 'labels' | 'parts' | 'lookup' | 'position' | 'drift';

const KEY_VECTOR = [
  { id: 5, value: '5' },
  { id: 7, value: '7' },
  { id: 2, value: '2' },
];
const KEY_KEYWORD = [
  { id: 5, value: '5' },
  { id: 7, value: '7' },
  { id: 2, value: '2' },
];
const KEY_POSITION = [
  { id: 1, value: '1' },
  { id: 2, value: '2' },
  { id: 3, value: '3' },
];
const KEY_DRIFT = [
  { id: 105, value: '105' },
  { id: 107, value: '107' },
  { id: 102, value: '102' },
];

/** One card carries two names (rowid, id); the desk that joins the two lists by that name. */
export function KeyDesk({ step }: { step: KeyStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const litLabels = step === 'labels' || step === 'parts';
  const leftRows = step === 'position' ? KEY_POSITION : step === 'drift' ? KEY_DRIFT : KEY_VECTOR;
  const rightRows = step === 'position' ? KEY_POSITION : KEY_KEYWORD;
  const status: Record<KeyStep, string> = {
    pair: 'หนึ่งการ์ด สองเลข',
    labels: 'rowid 5 = id 5',
    parts: '1 key · 2 แปลงกลับ',
    lookup: 'id → ข้อความบนการ์ด',
    position: 'อันดับ ≠ id',
    drift: 'คนละชุด → 10 ใบ',
  };
  const bad = step === 'position' || step === 'drift';
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="การ์ดหนึ่งใบมีเลข rowid กับ id และ rrf รวมสองกองด้วยเลขนั้น" fontFamily="var(--rs-font)">
      <SketchRect seedKey="kd/card" x={170} y={8} w={120} h={58} rounded stroke={INK} strokeWidth={1.8} />
      <T x={230} y={28} weight={600}>การ์ด 5</T>
      <T x={230} y={48}>WFH 2 วัน</T>

      <SketchRect seedKey="kd/row" x={18} y={38} w={132} h={36} rounded stroke={litLabels ? accent : INK} strokeWidth={litLabels ? 2.6 : 1.5} fill={litLabels ? accent : undefined} />
      <T x={84} y={56} mono>rowid 5</T>
      <SketchArrow seedKey="kd/ar" x1={150} y1={56} x2={168} y2={56} stroke={litLabels ? accent : INK} strokeWidth={1.8} />
      <SketchRect seedKey="kd/id" x={310} y={38} w={132} h={36} rounded stroke={litLabels ? accent : INK} strokeWidth={litLabels ? 2.6 : 1.5} fill={litLabels ? accent : undefined} />
      <T x={376} y={56} mono>id 5</T>
      <SketchArrow seedKey="kd/ai" x1={308} y1={56} x2={292} y2={56} stroke={litLabels ? accent : INK} strokeWidth={1.8} />

      <SketchRect seedKey="kd/lv" x={14} y={96} w={200} h={112} rounded stroke={MUTED} strokeWidth={1.2} />
      <T x={28} y={114} anchor="start" fill={MUTED} mono>กอง vector</T>
      <T x={200} y={114} anchor="end" fill={MUTED} mono>อันดับ</T>
      {leftRows.map((row, index) => (
        <g key={`kv-${row.value}`}>
          <T x={28} y={140 + index * 24} anchor="start" mono fill={bad ? danger : INK} weight={bad ? 700 : undefined}>{row.value}</T>
          <T x={196} y={140 + index * 24} anchor="end" mono fill={MUTED}>{index + 1}</T>
        </g>
      ))}

      <SketchRect seedKey="kd/lk" x={246} y={96} w={200} h={112} rounded stroke={MUTED} strokeWidth={1.2} />
      <T x={260} y={114} anchor="start" fill={MUTED} mono>กอง keyword</T>
      <T x={432} y={114} anchor="end" fill={MUTED} mono>อันดับ</T>
      {rightRows.map((row, index) => (
        <g key={`kk-${row.value}`}>
          <T x={260} y={140 + index * 24} anchor="start" mono fill={bad ? danger : INK} weight={bad ? 700 : undefined}>{row.value}</T>
          <T x={428} y={140 + index * 24} anchor="end" mono fill={MUTED}>{index + 1}</T>
        </g>
      ))}

      <SketchArrow seedKey="kd/a1" x1={114} y1={208} x2={150} y2={226} stroke={INK} strokeWidth={1.6} />
      <SketchArrow seedKey="kd/a2" x1={346} y1={208} x2={310} y2={226} stroke={INK} strokeWidth={1.6} />
      <SketchRect seedKey="kd/rrf" x={110} y={226} w={240} h={36} rounded stroke={INK} strokeWidth={1.8} />
      <T x={230} y={244} mono>rrf() · key</T>

      <SketchRect seedKey="kd/find" x={110} y={274} w={240} h={30} rounded stroke={step === 'lookup' ? accent : MUTED} strokeWidth={step === 'lookup' ? 2.4 : 1.2} dashed={step !== 'lookup'} />
      <T x={230} y={289} mono fill={step === 'lookup' ? accent : MUTED}>find(id) → .text</T>

      {step === 'parts' ? (
        <>
          <T x={96} y={244} anchor="end" fill={accent} weight={700} mono>1</T>
          <T x={96} y={289} anchor="end" fill={accent} weight={700} mono>2</T>
        </>
      ) : null}

      <T x={230} y={320} fill={bad ? danger : step === 'lookup' ? accent : MUTED} weight={bad || step === 'lookup' ? 600 : undefined}>
        {status[step]}
      </T>
    </svg>
  );
}

export type FuseStep = 'table' | 'scores' | 'conflict';

const FUSED = [
  { id: 5, label: '5 WFH 2 วัน', v: '1', k: '1', score: '0.0328' },
  { id: 7, label: '7 ผสม 1 วัน', v: '2', k: '2', score: '0.0323' },
  { id: 2, label: '2 ลาป่วย', v: '3', k: '3', score: '0.0317' },
  { id: 4, label: '4 เดินทาง', v: '5', k: '4', score: '0.0310' },
  { id: 1, label: '1 พักร้อน', v: '4', k: '–', score: '0.0156' },
  { id: 6, label: '6 รหัสผ่าน', v: '–', k: '5', score: '0.0154' },
  { id: 3, label: '3 ประกัน', v: '–', k: '–', score: '0.0000' },
];

/** The fused board: one row per card with its two ranks and the one score; the conflict is two rows that disagree. */
export function FusedBoard({ step }: { step: FuseStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const note =
    step === 'table'
      ? 'ตัวเลข = อันดับในกอง · เรียงตามแต้ม'
      : step === 'scores'
        ? '– = ไม่อยู่ในกอง · สองกอง 2 · กองเดียว 1 · ไม่มี 0'
        : '5 = 2 วัน · 7 = 1 วัน';
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="ตารางเจ็ดการ์ดพร้อมอันดับจาก vector และ keyword และแต้มรวม" fontFamily="var(--rs-font)">
      <T x={14} y={16} anchor="start" fill={MUTED} weight={600}>การ์ด</T>
      <T x={212} y={16} fill={MUTED} weight={600}>vector</T>
      <T x={284} y={16} fill={MUTED} weight={600}>keyword</T>
      <T x={446} y={16} anchor="end" fill={MUTED} weight={600}>แต้ม</T>
      <SketchRect seedKey="fb/line" x={8} y={28} w={444} h={1} stroke={MUTED} strokeWidth={1} />
      {FUSED.map((row, index) => {
        const y = 36 + index * 38;
        const two = row.v !== '–' && row.k !== '–';
        const one = (row.v !== '–') !== (row.k !== '–');
        const none = row.v === '–' && row.k === '–';
        const hot = step === 'conflict' && (row.id === 5 || row.id === 7);
        const colour = step === 'conflict' && row.id === 7 ? danger : hot ? accent : none ? MUTED : INK;
        const stroke = hot ? colour : step === 'scores' && (two || one) ? (two ? accent : MUTED) : MUTED;
        return (
          <g key={row.id}>
            <SketchRect
              seedKey={`fb/row/${row.id}`}
              x={8}
              y={y}
              w={444}
              h={32}
              rounded
              stroke={stroke}
              strokeWidth={hot || (step === 'scores' && two) ? 2.2 : 1.1}
            />
            <T x={22} y={y + 16} anchor="start" fill={colour} weight={hot ? 700 : undefined}>{row.label}</T>
            <T x={212} y={y + 16} mono fill={colour}>{row.v}</T>
            <T x={284} y={y + 16} mono fill={colour}>{row.k}</T>
            <T x={446} y={y + 16} anchor="end" mono fill={colour} weight={hot ? 700 : undefined}>{row.score}</T>
          </g>
        );
      })}
      <T x={230} y={318} fill={step === 'conflict' ? danger : MUTED} weight={step === 'conflict' ? 600 : undefined}>
        {note}
      </T>
    </svg>
  );
}
