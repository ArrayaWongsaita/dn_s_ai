// Part 71's drawings: the seven-card corpus and its two search lists, the one card that carries
// two names (rowid in vec_chunks, id in demoChunks), the two ways that pairing goes wrong, and
// the fused board that is still a ranking, not an answer.
// Every number is one the lesson and the probes really printed (2026-12-04, mistral-embed 1024).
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

/** The same road twice: Part 61 fused five cards by their text and went on to an answer; this Part fuses seven cards by id and stops at the ranked list. */
export function Bridge({ step }: { step: 'now' }) {
  const accent = roleColour('accent');
  const row = (y: number, part: string, cards: string, fuse: string, end: string, live: boolean) => (
    <g>
      <T x={10} y={y + 18} anchor="start" fill={live ? accent : MUTED} weight={live ? 600 : undefined}>
        {part}
      </T>
      <SketchRect seedKey={`br/c/${part}`} x={82} y={y} w={94} h={36} rounded stroke={live ? accent : MUTED} strokeWidth={live ? 2.2 : 1.4} />
      <T x={129} y={y + 18} fill={live ? INK : MUTED}>{cards}</T>
      <SketchArrow seedKey={`br/a1/${part}`} x1={178} y1={y + 18} x2={196} y2={y + 18} stroke={live ? accent : MUTED} strokeWidth={1.8} />
      <SketchRect seedKey={`br/f/${part}`} x={198} y={y} w={112} h={36} rounded stroke={live ? accent : MUTED} strokeWidth={live ? 2.2 : 1.4} />
      <T x={254} y={y + 18} fill={live ? INK : MUTED} mono>{fuse}</T>
      <SketchArrow seedKey={`br/a2/${part}`} x1={312} y1={y + 18} x2={330} y2={y + 18} stroke={live ? accent : MUTED} strokeWidth={1.8} />
      <SketchRect seedKey={`br/e/${part}`} x={332} y={y} w={118} h={36} rounded stroke={live ? accent : MUTED} strokeWidth={live ? 2.2 : 1.4} fill={live ? accent : undefined} />
      <T x={391} y={y + 18} fill={INK} weight={live ? 600 : undefined}>{end}</T>
    </g>
  );
  return (
    <svg className="rs-figure" viewBox="0 0 460 160" role="img" aria-label="Part 61 รวมห้าใบด้วยข้อความแล้วตอบ; Part 71 รวมเจ็ดใบด้วย id แล้วหยุดที่อันดับ" fontFamily="var(--rs-font)">
      {row(18, 'Part 61', '5 ใบ', 'rrf · text', 'คำตอบ', false)}
      {row(90, 'Part 71', '7 ใบ', 'rrf · id', 'อันดับ 3 ใบ', step === 'now')}
    </svg>
  );
}

/** Card 7 in full: one card, two subjects, so both searches can see it. */
export function Card7() {
  const accent = roleColour('accent');
  const secondary = roleColour('secondary');
  return (
    <svg className="rs-figure" viewBox="0 0 460 200" role="img" aria-label="การ์ด 7 มีสองเรื่อง: ลาพักร้อน 15 วัน และ WFH 1 วัน" fontFamily="var(--rs-font)">
      <SketchRect seedKey="c7/card" x={26} y={16} w={408} h={164} rounded stroke={INK} strokeWidth={1.8} />
      <T x={230} y={42} size={18} weight={600}>การ์ด 7</T>
      <SketchRect seedKey="c7/a" x={48} y={66} w={172} h={66} rounded stroke={secondary} strokeWidth={2} fill={secondary} />
      <T x={134} y={90} fill={secondary} weight={600}>ลาพักร้อน 15 วัน</T>
      <T x={134} y={114} fill={MUTED}>เรื่องที่ 1</T>
      <SketchRect seedKey="c7/b" x={240} y={66} w={172} h={66} rounded stroke={accent} strokeWidth={2} fill={accent} />
      <T x={326} y={90} fill={accent} weight={600}>WFH 1 วัน</T>
      <T x={326} y={114} fill={MUTED}>เรื่องที่ 2</T>
    </svg>
  );
}

export type SevenStep = 'box' | 'vector' | 'keyword' | 'missing';

const CARDS = [
  { id: 1, label: '1 พักร้อน', x: 8, y: 30 },
  { id: 2, label: '2 ลาป่วย', x: 122, y: 30 },
  { id: 3, label: '3 ประกัน', x: 236, y: 30 },
  { id: 4, label: '4 เดินทาง', x: 350, y: 30 },
  { id: 5, label: '5 WFH 2 วัน', x: 8, y: 82 },
  { id: 6, label: '6 รหัสผ่าน', x: 122, y: 82 },
  { id: 7, label: '7 ผสม', x: 236, y: 82 },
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

type PanelState = 'empty' | 'filled' | 'dim' | 'lit';

function ListPanel({
  x,
  kind,
  rows,
  state,
  mark,
}: {
  x: number;
  kind: 'vector' | 'keyword';
  rows: { id: number; value: string }[];
  state: PanelState;
  mark?: number;
}) {
  const accent = roleColour('accent');
  const warning = roleColour('warning');
  const lit = state === 'lit';
  const dim = state === 'dim';
  const edge = lit ? accent : MUTED;
  return (
    <g>
      <SketchRect seedKey={`sc/panel/${kind}`} x={x} y={150} w={208} h={160} rounded stroke={edge} strokeWidth={lit ? 2.2 : 1.2} dashed={state === 'empty'} />
      <T x={x + 14} y={169} anchor="start" fill={lit ? accent : MUTED} mono>
        {kind === 'vector' ? 'vector · distance' : 'keyword · score'}
      </T>
      {state === 'empty' ? null : (
        rows.map((row, index) => {
          const bad = row.id === mark;
          const fill = bad ? warning : dim ? MUTED : INK;
          return (
            <g key={`${kind}-${row.id}`}>
              <T x={x + 16} y={200 + index * 22} anchor="start" mono fill={MUTED}>{index + 1}</T>
              <T x={x + 46} y={200 + index * 22} anchor="start" mono fill={fill} weight={bad ? 700 : undefined}>
                {row.id}
              </T>
              <T x={x + 194} y={200 + index * 22} anchor="end" mono fill={fill} weight={bad ? 700 : undefined}>
                {row.value}
              </T>
            </g>
          );
        })
      )}
    </g>
  );
}

/** The seven-card box and the two lists drawn from it. */
export function SevenCards({ step }: { step: SevenStep }) {
  const accent = roleColour('accent');
  const warning = roleColour('warning');
  const vectorState: PanelState = step === 'vector' ? 'lit' : step === 'keyword' ? 'dim' : step === 'missing' ? 'filled' : 'empty';
  const keywordState: PanelState = step === 'keyword' ? 'lit' : step === 'missing' ? 'filled' : 'empty';
  const note: Record<SevenStep, string> = {
    box: 'ยังไม่ค้น',
    vector: 'distance น้อย = ใกล้',
    keyword: 'score มาก = ตรง',
    missing: '1 กับ 6 อยู่กองเดียว · 3 ไม่อยู่เลย',
  };
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="คลังการ์ด 7 ใบ และสองกองที่จัดอันดับด้วย vector กับ keyword" fontFamily="var(--rs-font)">
      <T x={8} y={12} anchor="start" fill={MUTED}>คลัง 7 ใบ</T>
      <T x={452} y={12} anchor="end" fill={MUTED}>ถาม: WFH ได้กี่วัน</T>
      {CARDS.map((card) => {
        const gap = step === 'missing' && card.id === 3;
        const colour = gap ? warning : INK;
        return (
          <g key={card.id}>
            <SketchRect
              seedKey={`sc/card/${card.id}`}
              x={card.x}
              y={card.y}
              w={104}
              h={40}
              rounded
              stroke={colour}
              strokeWidth={gap ? 2.4 : 1.5}
              fill={gap ? warning : undefined}
            />
            <T x={card.x + 52} y={card.y + 20} fill={colour} weight={gap ? 600 : undefined}>
              {card.label}
            </T>
          </g>
        );
      })}

      <ListPanel x={8} kind="vector" rows={VECTOR} state={vectorState} mark={step === 'missing' ? 1 : undefined} />
      <ListPanel x={244} kind="keyword" rows={KEYWORD} state={keywordState} mark={step === 'missing' ? 6 : undefined} />

      <T x={230} y={324} fill={step === 'missing' ? warning : MUTED} weight={step === 'missing' ? 600 : undefined}>
        {note[step]}
      </T>
    </svg>
  );
}

export type KeyStep = 'pair' | 'labels' | 'lookup';

const KEY_VECTOR = [
  { id: 5, rank: 1 },
  { id: 7, rank: 2 },
  { id: 2, rank: 3 },
];
const KEY_KEYWORD = [
  { id: 5, rank: 1 },
  { id: 7, rank: 2 },
  { id: 2, rank: 3 },
];

/** One card carries two names (rowid, id); the desk that joins the two lists by that name. */
export function KeyDesk({ step }: { step: KeyStep }) {
  const accent = roleColour('accent');
  const lit = step === 'labels' || step === 'pair';
  const lookup = step === 'lookup';
  const note = step === 'labels' ? 'rowid 5 = id 5' : step === 'lookup' ? 'id → ข้อความบนการ์ด' : 'หนึ่งการ์ด สองเลข';
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="การ์ดหนึ่งใบมีเลข rowid กับ id และ rrf รวมสองกองด้วยเลขนั้น" fontFamily="var(--rs-font)">
      <SketchRect seedKey="kd/card" x={160} y={8} w={140} h={54} rounded stroke={INK} strokeWidth={1.8} />
      <T x={230} y={28} weight={600}>การ์ด 5</T>
      <T x={230} y={48}>WFH 2 วัน</T>

      <SketchRect seedKey="kd/row" x={8} y={32} w={128} h={36} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.4 : 1.5} fill={lit ? accent : undefined} />
      <T x={72} y={50} mono>rowid 5</T>
      <SketchArrow seedKey="kd/ar" x1={138} y1={50} x2={158} y2={40} stroke={lit ? accent : INK} strokeWidth={1.8} />
      <SketchRect seedKey="kd/id" x={324} y={32} w={128} h={36} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.4 : 1.5} fill={lit ? accent : undefined} />
      <T x={388} y={50} mono>id 5</T>
      <SketchArrow seedKey="kd/ai" x1={322} y1={50} x2={302} y2={40} stroke={lit ? accent : INK} strokeWidth={1.8} />

      <T x={72} y={82} fill={MUTED}>vec_chunks</T>
      <T x={388} y={82} fill={MUTED}>demoChunks</T>

      <SketchRect seedKey="kd/lv" x={8} y={100} w={208} h={100} rounded stroke={MUTED} strokeWidth={1.2} />
      <T x={22} y={118} anchor="start" fill={MUTED} mono>กอง vector</T>
      <T x={200} y={118} anchor="end" fill={MUTED} mono>อันดับ</T>
      {KEY_VECTOR.map((row, index) => (
        <g key={`kv-${row.id}`}>
          <T x={24} y={142 + index * 22} anchor="start" mono>{row.id}</T>
          <T x={196} y={142 + index * 22} anchor="end" mono fill={MUTED}>{row.rank}</T>
        </g>
      ))}

      <SketchRect seedKey="kd/lk" x={244} y={100} w={208} h={100} rounded stroke={MUTED} strokeWidth={1.2} />
      <T x={258} y={118} anchor="start" fill={MUTED} mono>กอง keyword</T>
      <T x={436} y={118} anchor="end" fill={MUTED} mono>อันดับ</T>
      {KEY_KEYWORD.map((row, index) => (
        <g key={`kk-${row.id}`}>
          <T x={260} y={142 + index * 22} anchor="start" mono>{row.id}</T>
          <T x={428} y={142 + index * 22} anchor="end" mono fill={MUTED}>{row.rank}</T>
        </g>
      ))}

      <SketchArrow seedKey="kd/a1" x1={112} y1={202} x2={158} y2={218} stroke={INK} strokeWidth={1.6} />
      <SketchArrow seedKey="kd/a2" x1={348} y1={202} x2={302} y2={218} stroke={INK} strokeWidth={1.6} />
      <SketchRect seedKey="kd/rrf" x={120} y={218} w={220} h={34} rounded stroke={INK} strokeWidth={1.8} />
      <T x={230} y={235} mono>rrf() · key</T>

      <SketchRect seedKey="kd/find" x={120} y={264} w={220} h={32} rounded stroke={lookup ? accent : MUTED} strokeWidth={lookup ? 2.4 : 1.2} dashed={!lookup} />
      <T x={230} y={280} mono fill={lookup ? accent : MUTED}>find(id) → .text</T>

      <T x={230} y={320} fill={lookup ? accent : MUTED} weight={lookup ? 600 : undefined}>
        {note}
      </T>
    </svg>
  );
}

/** The mistake of taking a row's position in the list for the card's id: two different number sets. */
export function RankTrap() {
  const danger = roleColour('danger');
  return (
    <svg className="rs-figure" viewBox="0 0 460 220" role="img" aria-label="อันดับในลิสต์ 1, 2, 3 ไม่ใช่ id ของการ์ด 5, 7, 2" fontFamily="var(--rs-font)">
      <T x={230} y={22} size={18} weight={600} fill={danger}>อันดับ ≠ id</T>

      <SketchRect seedKey="rt/l" x={24} y={42} w={170} h={128} rounded stroke={danger} strokeWidth={2} />
      <T x={109} y={60} fill={danger} weight={600}>อันดับ</T>
      {[1, 2, 3].map((n, index) => (
        <T key={n} x={109} y={92 + index * 30} size={20} mono fill={danger} weight={600}>{n}</T>
      ))}

      <T x={230} y={104} size={28} fill={danger} weight={700}>≠</T>

      <SketchRect seedKey="rt/r" x={266} y={42} w={170} h={128} rounded stroke={INK} strokeWidth={1.6} />
      <T x={351} y={60} fill={MUTED} weight={600}>id</T>
      {[5, 7, 2].map((n, index) => (
        <T key={n} x={351} y={92 + index * 30} size={20} mono>{n}</T>
      ))}

      <T x={230} y={198} fill={MUTED}>คนละชุด</T>
    </svg>
  );
}

/** The mistake of assuming rowid always equals id: the two tables hold different numbers for different cards. */
export function DriftTrap() {
  const danger = roleColour('danger');
  return (
    <svg className="rs-figure" viewBox="0 0 460 220" role="img" aria-label="rowid 105, 107, 102 ใน vec_chunks ไม่ใช่ id 5, 7, 2 ของการ์ด" fontFamily="var(--rs-font)">
      <T x={230} y={22} size={18} weight={600} fill={danger}>rowid ≠ id</T>

      <SketchRect seedKey="dt/l" x={12} y={42} w={196} h={128} rounded stroke={danger} strokeWidth={2} />
      <T x={110} y={60} fill={danger} weight={600}>vec_chunks · rowid</T>
      {[105, 107, 102].map((n, index) => (
        <T key={n} x={110} y={92 + index * 30} size={20} mono fill={danger} weight={600}>{n}</T>
      ))}

      <T x={230} y={104} size={28} fill={danger} weight={700}>≠</T>

      <SketchRect seedKey="dt/r" x={252} y={42} w={196} h={128} rounded stroke={INK} strokeWidth={1.6} />
      <T x={350} y={60} fill={MUTED} weight={600}>demoChunks · id</T>
      {[5, 7, 2].map((n, index) => (
        <T key={n} x={350} y={92 + index * 30} size={20} mono>{n}</T>
      ))}

      <T x={230} y={198} fill={danger} weight={600}>คนละใบ</T>
    </svg>
  );
}

export type FuseStep = 'table' | 'scores' | 'conflict';

const FUSED = [
  { id: 5, label: '5 WFH 2 วัน', v: '1', k: '1', score: '0.0328' },
  { id: 7, label: '7 ผสม 15+1', v: '2', k: '2', score: '0.0323' },
  { id: 2, label: '2 ลาป่วย', v: '3', k: '3', score: '0.0317' },
  { id: 4, label: '4 เดินทาง', v: '5', k: '4', score: '0.0310' },
  { id: 1, label: '1 พักร้อน', v: '4', k: '–', score: '0.0156' },
  { id: 6, label: '6 รหัสผ่าน', v: '–', k: '5', score: '0.0154' },
  { id: 3, label: '3 ประกัน', v: '–', k: '–', score: '0.0000' },
];

/** The fused board: one row per card with its two ranks and the one score. */
export function FusedBoard({ step }: { step: FuseStep }) {
  const accent = roleColour('accent');
  const secondary = roleColour('secondary');
  const warning = roleColour('warning');
  const danger = roleColour('danger');
  const note = step === 'table' ? 'เรียงตามแต้ม' : step === 'scores' ? 'สองครั้ง · ครั้งเดียว · 0' : '5 กับ 7';
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="ตารางเจ็ดการ์ดพร้อมอันดับจาก vector และ keyword และแต้มรวม" fontFamily="var(--rs-font)">
      <T x={14} y={16} anchor="start" fill={MUTED} weight={600}>การ์ด</T>
      <T x={212} y={16} fill={MUTED} weight={600}>vector</T>
      <T x={284} y={16} fill={MUTED} weight={600}>keyword</T>
      <T x={446} y={16} anchor="end" fill={MUTED} weight={600}>แต้ม</T>
      <SketchLine seedKey="fb/line" x1={8} y1={28} x2={452} y2={28} stroke={MUTED} strokeWidth={1} />
      {FUSED.map((row, index) => {
        const two = row.v !== '–' && row.k !== '–';
        const one = (row.v !== '–') !== (row.k !== '–');
        const hot = step === 'conflict' && (row.id === 5 || row.id === 7);
        const edge =
          step === 'scores' ? (two ? accent : one ? secondary : warning) : hot ? (row.id === 5 ? accent : danger) : MUTED;
        const colour = hot
          ? row.id === 5
            ? accent
            : danger
          : step === 'scores'
            ? two
              ? accent
              : one
                ? secondary
                : warning
            : INK;
        return (
          <g key={row.id}>
            <SketchRect
              seedKey={`fb/row/${row.id}`}
              x={8}
              y={36 + index * 38}
              w={444}
              h={32}
              rounded
              stroke={edge}
              strokeWidth={hot || (step === 'scores' && (two || one)) ? 2.2 : 1.1}
            />
            <T x={22} y={52 + index * 38} anchor="start" fill={colour} weight={hot ? 700 : undefined}>{row.label}</T>
            <T x={212} y={52 + index * 38} mono fill={colour}>{row.v}</T>
            <T x={284} y={52 + index * 38} mono fill={colour}>{row.k}</T>
            <T x={446} y={52 + index * 38} anchor="end" mono fill={colour} weight={hot ? 700 : undefined}>{row.score}</T>
          </g>
        );
      })}
      <T x={230} y={318} fill={step === 'conflict' ? danger : MUTED} weight={step === 'conflict' ? 600 : undefined}>
        {note}
      </T>
    </svg>
  );
}

/** The two cards at the top of the fused list: card 5 answers 2 days; card 7 answers 15 days of leave and 1 day of WFH. */
export function ConflictCards() {
  const accent = roleColour('accent');
  const secondary = roleColour('secondary');
  const danger = roleColour('danger');
  return (
    <svg className="rs-figure" viewBox="0 0 460 210" role="img" aria-label="การ์ด 5 บอก WFH 2 วัน; การ์ด 7 บอกลาพักร้อน 15 วัน และ WFH 1 วัน — สองใบแรกขัดกัน" fontFamily="var(--rs-font)">
      <SketchRect seedKey="cc/a" x={20} y={24} w={190} h={116} rounded stroke={accent} strokeWidth={2} />
      <T x={115} y={48} weight={600}>การ์ด 5</T>
      <T x={115} y={94} size={20} fill={accent} weight={700}>WFH 2 วัน</T>

      <T x={230} y={86} size={28} fill={danger} weight={700}>≠</T>

      <SketchRect seedKey="cc/b" x={250} y={24} w={190} h={116} rounded stroke={secondary} strokeWidth={2} />
      <T x={345} y={48} weight={600}>การ์ด 7</T>
      <T x={345} y={80} fill={secondary} weight={600}>ลาพักร้อน 15 วัน</T>
      <T x={345} y={108} fill={secondary} weight={600}>WFH 1 วัน</T>

      <T x={115} y={164} fill={MUTED}>อันดับ 1</T>
      <T x={345} y={164} fill={MUTED}>อันดับ 2</T>
      <T x={230} y={194} fill={MUTED}>สองใบแรก</T>
    </svg>
  );
}
