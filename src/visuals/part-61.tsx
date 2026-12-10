// Part 61's drawings: the two searches of the same five cards, the points RRF gives a rank,
// the fused table, and the road from two lists to the answer. All numbers are the ones the
// lesson and the probes really printed (2026-12-04, mistral-embed 1024, sqlite-vec v0.1.9).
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

/** Asking only "WFH": keyword finds nothing to score, vector still finds the WFH card. */
export function BlindSpot() {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 210"
      role="img"
      aria-label="ถามแค่ WFH: keyword ได้ 0 ใบ เพราะไม่มี bigram ที่ตรง ส่วน vector ยังได้การ์ด WFH เป็นอันดับ 1"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="bs/q" x={150} y={10} w={160} h={38} rounded stroke={INK} strokeWidth={1.8} />
      <T x={230} y={29} size={20}>WFH</T>

      <SketchArrow seedKey="bs/a1" x1={200} y1={48} x2={120} y2={80} stroke={MUTED} strokeWidth={1.8} />
      <SketchArrow seedKey="bs/a2" x1={260} y1={48} x2={340} y2={80} stroke={MUTED} strokeWidth={1.8} />

      <SketchRect seedKey="bs/kw" x={20} y={82} w={200} h={94} rounded stroke={danger} strokeWidth={2} />
      <T x={120} y={108} size={18} weight={600}>keyword</T>
      <T x={120} y={146} size={24} weight={700} fill={danger}>0 ใบ</T>

      <SketchRect seedKey="bs/vec" x={240} y={82} w={200} h={94} rounded stroke={accent} strokeWidth={2} />
      <T x={340} y={108} size={18} weight={600}>vector</T>
      <T x={340} y={146} size={19} weight={700} fill={accent}>WFH อันดับ 1</T>
    </svg>
  );
}

type RankMode = 'cards' | 'scores' | 'swap';

// The five cards with the numbers the probes printed for "WFH ได้กี่วัน".
const CARDS = [
  { card: 'WFH', keyword: '0.4545', keywordRank: 1, distance: '0.5339', distanceRank: 1 },
  { card: 'ลาป่วย', keyword: '0.2727', keywordRank: 2, distance: '0.6275', distanceRank: 2 },
  { card: 'ลาพักร้อน', keyword: '0.1818', keywordRank: 4, distance: '0.6330', distanceRank: 3 },
  { card: 'ค่าเดินทาง', keyword: '0.2727', keywordRank: 3, distance: '0.6583', distanceRank: 4 },
  { card: 'ประกัน', keyword: '0.1818', keywordRank: 5, distance: '0.6854', distanceRank: 5 },
];
const KEYWORD_ORDER = ['WFH', 'ลาป่วย', 'ค่าเดินทาง', 'ลาพักร้อน', 'ประกัน'];
const VECTOR_ORDER = ['WFH', 'ลาป่วย', 'ลาพักร้อน', 'ค่าเดินทาง', 'ประกัน'];

/** The same five cards, seen two ways: still unsorted, with both scores, or with the one place the orders differ. */
export function RankTable({ mode, highlight }: { mode: RankMode; highlight?: number }) {
  const accent = roleColour('accent');
  const secondary = roleColour('secondary');

  const question = (
    <>
      <SketchRect seedKey="rt/q" x={14} y={8} w={200} h={36} rounded stroke={INK} strokeWidth={1.8} />
      <T x={114} y={26} size={17}>WFH ได้กี่วัน</T>
    </>
  );

  if (mode === 'cards') {
    return (
      <svg
        className="rs-figure"
        viewBox="0 0 460 330"
        role="img"
        aria-label="การ์ดนโยบาย 5 ใบเดียวกัน ถูกค้นสองทางด้วย keyword และ vector ยังไม่จัดอันดับ"
        fontFamily="var(--rs-font)"
      >
        {question}
        <T x={230} y={26} anchor="start" size={16} fill={MUTED}>การ์ด 5 ใบ</T>
        <T x={114} y={64} size={16} fill={MUTED} mono>keyword</T>
        <T x={346} y={64} size={16} fill={MUTED} mono>vector</T>

        <SketchRect seedKey="rt/cards/k" x={14} y={78} w={200} h={212} rounded stroke={MUTED} strokeWidth={1.4} dashed />
        <SketchRect seedKey="rt/cards/v" x={246} y={78} w={200} h={212} rounded stroke={MUTED} strokeWidth={1.4} dashed />
        {CARDS.map((row, index) => (
          <g key={row.card}>
            <T x={30} y={98 + index * 36} anchor="start" size={17}>{row.card}</T>
            <T x={262} y={98 + index * 36} anchor="start" size={17}>{row.card}</T>
          </g>
        ))}
        <T x={230} y={312} size={16} fill={MUTED}>ยังไม่จัดอันดับ</T>
      </svg>
    );
  }

  if (mode === 'swap') {
    return (
      <svg
        className="rs-figure"
        viewBox="0 0 460 330"
        role="img"
        aria-label="อันดับ keyword กับ vector ต่างกันที่ลำดับ 3 กับ 4: ค่าเดินทางกับลาพักร้อนสลับที่กัน"
        fontFamily="var(--rs-font)"
      >
        {question}
        <SketchRect seedKey="rt/swap/k" x={14} y={70} w={190} h={230} rounded stroke={MUTED} strokeWidth={1.4} />
        <SketchRect seedKey="rt/swap/v" x={256} y={70} w={190} h={230} rounded stroke={MUTED} strokeWidth={1.4} />
        <T x={109} y={92} size={17} weight={600}>keyword</T>
        <T x={351} y={92} size={17} weight={600}>vector</T>

        {KEYWORD_ORDER.map((card, index) => {
          const colour = card === 'ค่าเดินทาง' ? accent : card === 'ลาพักร้อน' ? secondary : INK;
          return (
            <g key={`k-${card}`}>
              <T x={28} y={126 + index * 36} mono size={16} fill={MUTED}>{index + 1}</T>
              <T x={48} y={126 + index * 36} anchor="start" size={17} fill={colour} weight={colour !== INK ? 700 : undefined}>{card}</T>
            </g>
          );
        })}
        {VECTOR_ORDER.map((card, index) => {
          const colour = card === 'ค่าเดินทาง' ? accent : card === 'ลาพักร้อน' ? secondary : INK;
          return (
            <g key={`v-${card}`}>
              <T x={270} y={126 + index * 36} mono size={16} fill={MUTED}>{index + 1}</T>
              <T x={290} y={126 + index * 36} anchor="start" size={17} fill={colour} weight={colour !== INK ? 700 : undefined}>{card}</T>
            </g>
          );
        })}

        <SketchArrow seedKey="rt/swap/a1" x1={204} y1={126 + 2 * 36} x2={256} y2={126 + 3 * 36} stroke={accent} strokeWidth={2.2} />
        <SketchArrow seedKey="rt/swap/a2" x1={204} y1={126 + 3 * 36} x2={256} y2={126 + 2 * 36} stroke={secondary} strokeWidth={2.2} />
      </svg>
    );
  }

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="ตารางการ์ด 5 ใบ: คะแนน keyword กับอันดับ, distance กับอันดับ — WFH นำทั้งสองทาง"
      fontFamily="var(--rs-font)"
    >
      {question}
      <T x={18} y={64} anchor="start" size={16} fill={MUTED} weight={600}>การ์ด</T>
      <T x={210} y={64} size={16} fill={MUTED} weight={600}>keyword</T>
      <T x={350} y={64} size={16} fill={MUTED} weight={600}>distance</T>
      <SketchLine seedKey="rt/line" x1={8} y1={78} x2={452} y2={78} stroke={MUTED} strokeWidth={1} />

      {CARDS.map((row, index) => {
        const y = 88 + index * 44;
        const lit = highlight === index;
        const colour = lit ? accent : INK;
        return (
          <g key={row.card}>
            {lit ? <SketchRect seedKey={`rt/hl/${index}`} x={8} y={y} w={444} h={36} rounded stroke={accent} strokeWidth={2} fill={accent} /> : null}
            <T x={18} y={y + 18} anchor="start" size={17} fill={colour} weight={lit ? 700 : undefined}>{row.card}</T>
            <T x={210} y={y + 18} mono size={17} fill={colour} weight={lit ? 700 : undefined}>#{row.keywordRank} {row.keyword}</T>
            <T x={350} y={y + 18} mono size={17} fill={colour} weight={lit ? 700 : undefined}>#{row.distanceRank} {row.distance}</T>
          </g>
        );
      })}

      <T x={210} y={318} size={16} fill={MUTED}>มาก = ตรง</T>
      <T x={350} y={318} size={16} fill={MUTED}>น้อย = ใกล้</T>
    </svg>
  );
}

// The five bigrams of "WFH ได้กี่วัน" that really appear on the WFH card (probe A).
const MATCHING = ['ได', 'ด้', '่ว', 'วั', 'ัน'];

/** keyword's 0.4545 is five of the question's eleven bigrams; the other six appear on no card. */
export function BigramMatch() {
  const accent = roleColour('accent');
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 280"
      role="img"
      aria-label="bigram ของคำถาม 11 คู่: 5 คู่ตรงกับการ์ด WFH = 0.4545, อีก 6 คู่ไม่ตรง"
      fontFamily="var(--rs-font)"
    >
      <T x={230} y={22} size={17} fill={MUTED}>bigram ของคำถาม 11 คู่</T>
      {MATCHING.map((gram, index) => (
        <g key={gram}>
          <SketchRect seedKey={`bm/${index}`} x={30 + index * 82} y={48} w={72} h={56} rounded stroke={accent} strokeWidth={2} fill={accent} />
          <T x={66 + index * 82} y={76} size={22} weight={700} fill={accent}>{gram}</T>
        </g>
      ))}

      <SketchRect seedKey="bm/rest" x={30} y={126} w={400} h={44} rounded stroke={MUTED} strokeWidth={1.4} dashed />
      <T x={230} y={148} size={17} fill={MUTED}>อีก 6 คู่ไม่ตรง</T>

      <T x={230} y={214} size={26} weight={700} fill={accent}>5 / 11 = 0.4545</T>
    </svg>
  );
}

/** Distance runs the other way: the small number is the close card. */
export function DistanceRuler() {
  const accent = roleColour('accent');
  const xOf = (value: number) => 40 + ((value - 0.5) / 0.2) * 380;
  const ticks = [
    { value: 0.5339, colour: accent, width: 2.4 },
    { value: 0.6275, colour: MUTED, width: 1.4 },
    { value: 0.6330, colour: MUTED, width: 1.4 },
    { value: 0.6583, colour: MUTED, width: 1.4 },
    { value: 0.6854, colour: INK, width: 2.4 },
  ];
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 220"
      role="img"
      aria-label="ไม้บรรทัด distance: WFH 0.5339 อยู่ทางใกล้, ประกัน 0.6854 อยู่ทางไกล"
      fontFamily="var(--rs-font)"
    >
      <T x={20} y={20} anchor="start" size={17} fill={MUTED} mono>distance</T>

      <SketchArrow seedKey="dr/left" x1={230} y1={110} x2={40} y2={110} stroke={MUTED} strokeWidth={1.6} />
      <SketchArrow seedKey="dr/right" x1={230} y1={110} x2={420} y2={110} stroke={MUTED} strokeWidth={1.6} />

      {[0.5, 0.6, 0.7].map((value) => (
        <g key={value}>
          <SketchLine seedKey={`dr/tick/${value}`} x1={xOf(value)} y1={102} x2={xOf(value)} y2={118} stroke={MUTED} strokeWidth={1.2} />
          <T x={xOf(value)} y={140} size={16} fill={MUTED}>{value.toFixed(1)}</T>
        </g>
      ))}

      {ticks.map((tick) => (
        <SketchLine key={tick.value} seedKey={`dr/card/${tick.value}`} x1={xOf(tick.value)} y1={96} x2={xOf(tick.value)} y2={124} stroke={tick.colour} strokeWidth={tick.width} />
      ))}

      <T x={xOf(0.5339)} y={76} size={17} weight={700} fill={accent}>WFH 0.5339</T>
      <T x={xOf(0.6854)} y={76} size={17} weight={700} fill={INK}>ประกัน 0.6854</T>

      <T x={30} y={184} size={17} fill={MUTED}>ใกล้</T>
      <T x={430} y={184} size={17} fill={MUTED}>ไกล</T>
    </svg>
  );
}

const POINTS = [
  { rank: 1, formula: '1/61', value: '0.0164' },
  { rank: 2, formula: '1/62', value: '0.0161' },
  { rank: 3, formula: '1/63', value: '0.0159' },
  { rank: 4, formula: '1/64', value: '0.0156' },
  { rank: 5, formula: '1/65', value: '0.0154' },
];

/** The points of one place in a list; k = 60 keeps the top places close together. */
export function PointTable() {
  const accent = roleColour('accent');
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 270"
      role="img"
      aria-label="แต้มของแต่ละอันดับ: 1/61 = 0.0164, 1/62 = 0.0161, 1/63 = 0.0159, 1/64 = 0.0156, 1/65 = 0.0154"
      fontFamily="var(--rs-font)"
    >
      <T x={60} y={28} size={16} fill={MUTED} weight={600}>อันดับ</T>
      <T x={220} y={28} size={16} fill={MUTED} weight={600}>สูตร</T>
      <T x={380} y={28} size={16} fill={MUTED} weight={600}>แต้ม</T>
      <SketchLine seedKey="pt/line" x1={8} y1={42} x2={452} y2={42} stroke={MUTED} strokeWidth={1} />

      {POINTS.map((row) => {
        const lit = row.rank === 1;
        const colour = lit ? accent : INK;
        return (
          <g key={row.rank}>
            <T x={60} y={70 + (row.rank - 1) * 40} mono size={18} fill={colour} weight={lit ? 700 : undefined}>{row.rank}</T>
            <T x={220} y={70 + (row.rank - 1) * 40} mono size={18} fill={colour} weight={lit ? 700 : undefined}>{row.formula}</T>
            <T x={380} y={70 + (row.rank - 1) * 40} mono size={18} fill={colour} weight={lit ? 700 : undefined}>{row.value}</T>
          </g>
        );
      })}
    </svg>
  );
}

/** k in the RRF formula (60) and k in the KNN request (5) share a name and nothing else. */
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
      <T x={114} y={96} size={16}>ในสูตร RRF</T>

      <T x={230} y={74} size={22} fill={MUTED}>≠</T>

      <SketchRect seedKey="tk/b" x={246} y={30} w={200} h={92} rounded stroke={secondary} strokeWidth={2} />
      <T x={346} y={62} mono size={22} weight={700} fill={secondary}>k = 5</T>
      <T x={346} y={96} size={16}>จำนวนแถวจาก KNN</T>

      <T x={230} y={160} size={16} fill={MUTED}>ชื่อซ้ำ แต่คนละตัว</T>
    </svg>
  );
}

const FUSED = [
  { card: 'WFH', vector: 1, keyword: 1, points: '0.0328' },
  { card: 'ลาป่วย', vector: 2, keyword: 2, points: '0.0323' },
  { card: 'ลาพักร้อน', vector: 3, keyword: 4, points: '0.0315' },
  { card: 'ค่าเดินทาง', vector: 4, keyword: 3, points: '0.0315' },
  { card: 'ประกัน', vector: 5, keyword: 5, points: '0.0308' },
];

type FusionStep = 'preview' | 'merged' | 'cut';

/** The fused table: each card's place in the two lists, and the points those two places make. */
export function FusionTable({ step }: { step: FusionStep }) {
  const accent = roleColour('accent');
  const rows = step === 'cut' ? FUSED.slice(0, 2) : FUSED;

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="ตารางรวมอันดับ: การ์ดแต่ละใบมีอันดับจาก vector และ keyword แล้วได้แต้ม 1 ส่วน (60 บวกอันดับ) จากแต่ละลิสต์รวมกัน"
      fontFamily="var(--rs-font)"
    >
      <T x={18} y={28} anchor="start" size={16} fill={MUTED} weight={600}>การ์ด</T>
      <T x={230} y={28} size={16} fill={MUTED} weight={600}>vector</T>
      <T x={310} y={28} size={16} fill={MUTED} weight={600}>keyword</T>
      <T x={442} y={28} anchor="end" size={16} fill={MUTED} weight={600}>แต้ม</T>
      <SketchLine seedKey="ft/line" x1={8} y1={42} x2={452} y2={42} stroke={MUTED} strokeWidth={1} />

      {rows.map((row, index) => {
        const y = 52 + index * 44;
        const lit = step === 'merged' && index === 0;
        const colour = lit ? accent : INK;
        return (
          <g key={row.card}>
            <SketchRect seedKey={`ft/row/${index}`} x={8} y={y} w={444} h={36} rounded stroke={lit ? accent : MUTED} strokeWidth={lit ? 2 : 1.2} fill={lit ? accent : undefined} />
            <T x={18} y={y + 18} anchor="start" size={17} fill={colour} weight={lit ? 700 : undefined}>{row.card}</T>
            <T x={230} y={y + 18} mono size={17} fill={colour} weight={lit ? 700 : undefined}>{row.vector}</T>
            <T x={310} y={y + 18} mono size={17} fill={colour} weight={lit ? 700 : undefined}>{row.keyword}</T>
            <T x={442} y={y + 18} anchor="end" mono size={17} fill={colour} weight={lit ? 700 : undefined}>{step === 'preview' ? '—' : row.points}</T>
          </g>
        );
      })}

      {step === 'cut' ? (
        <>
          <SketchLine seedKey="ft/cut" x1={8} y1={140} x2={452} y2={140} stroke={accent} strokeWidth={2.4} dashed />
          <T x={230} y={162} size={18} fill={MUTED}>…</T>
          <T x={230} y={204} size={17} fill={accent} weight={600}>slice(0, 2)</T>
        </>
      ) : null}

      {step === 'preview' ? <T x={230} y={300} size={16} fill={MUTED}>ยังไม่รวม</T> : null}
    </svg>
  );
}

type RouteStep = 'all' | 'trace' | 'cut' | 'context';

/** The whole road: two lists, rrf(), two cards, the context slip, the model that answers. */
export function Route({ step }: { step: RouteStep }) {
  const accent = roleColour('accent');
  const searchLit = step === 'trace';
  const contextLit = step === 'context';
  const cutLit = step === 'cut';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 370"
      role="img"
      aria-label="เส้นทาง RAG แบบผสม: keyword กับ vector ถูก รวมด้วย rrf แล้วหยิบสองใบแรก เป็น context ให้โมเดลตอบ"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="rt/q" x={14} y={10} w={432} h={34} rounded stroke={INK} strokeWidth={1.8} />
      <T x={230} y={27} size={17}>WFH ได้กี่วัน</T>

      <SketchArrow seedKey="rt/q1" x1={140} y1={44} x2={114} y2={56} stroke={MUTED} strokeWidth={1.6} />
      <SketchArrow seedKey="rt/q2" x1={320} y1={44} x2={346} y2={56} stroke={MUTED} strokeWidth={1.6} />

      <SketchRect seedKey="rt/kw" x={14} y={58} w={200} h={54} rounded stroke={INK} strokeWidth={1.6} />
      <T x={114} y={78} size={18} weight={600}>keyword</T>
      <T x={114} y={100} size={16} fill={MUTED}>5 ใบ</T>

      <SketchRect seedKey="rt/vec" x={246} y={58} w={200} h={54} rounded stroke={INK} strokeWidth={1.6} />
      <T x={346} y={78} size={18} weight={600}>vector</T>
      <T x={346} y={100} size={16} fill={MUTED}>5 ใบ</T>

      <SketchArrow seedKey="rt/a1" x1={114} y1={112} x2={160} y2={124} stroke={searchLit ? accent : INK} strokeWidth={searchLit ? 2.4 : 1.6} />
      <SketchArrow seedKey="rt/a2" x1={346} y1={112} x2={300} y2={124} stroke={searchLit ? accent : INK} strokeWidth={searchLit ? 2.4 : 1.6} />

      <SketchRect seedKey="rt/rrf" x={96} y={126} w={268} h={40} rounded stroke={searchLit ? accent : INK} strokeWidth={searchLit ? 2.6 : 1.6} fill={searchLit ? accent : undefined} />
      <T x={230} y={146} mono size={17} fill={searchLit ? accent : INK} weight={searchLit ? 700 : undefined}>rrf() · 1/(60 + rank)</T>

      <SketchArrow seedKey="rt/a3" x1={230} y1={166} x2={230} y2={182} stroke={INK} strokeWidth={1.6} />

      <SketchRect seedKey="rt/fused" x={14} y={184} w={300} h={102} rounded stroke={MUTED} strokeWidth={1.4} />
      <T x={26} y={208} anchor="start" mono size={17}>0.0328</T>
      <T x={116} y={208} anchor="start" size={17}>WFH</T>
      <T x={26} y={240} anchor="start" mono size={17}>0.0323</T>
      <T x={116} y={240} anchor="start" size={17}>ลาป่วย</T>
      <SketchLine seedKey="rt/cut" x1={20} y1={256} x2={308} y2={256} stroke={cutLit ? accent : MUTED} strokeWidth={cutLit ? 2.4 : 1.2} dashed />
      <T x={230} y={272} size={18} fill={MUTED}>…</T>
      <T x={326} y={230} anchor="start" mono size={16} fill={cutLit ? accent : MUTED} weight={cutLit ? 700 : undefined}>slice(0, 2)</T>

      <SketchArrow seedKey="rt/a4" x1={164} y1={286} x2={164} y2={300} stroke={contextLit ? accent : INK} strokeWidth={contextLit ? 2.4 : 1.6} />

      <SketchRect seedKey="rt/context" x={14} y={302} w={300} h={56} rounded stroke={contextLit ? accent : INK} strokeWidth={contextLit ? 2.6 : 1.6} fill={contextLit ? accent : undefined} />
      <T x={26} y={320} anchor="start" size={16} fill={contextLit ? accent : INK} weight={contextLit ? 700 : undefined}>[1] WFH 2 วัน</T>
      <T x={26} y={346} anchor="start" size={16} fill={contextLit ? accent : INK} weight={contextLit ? 700 : undefined}>[2] ลาป่วย …</T>

      <SketchArrow seedKey="rt/a5" x1={314} y1={330} x2={328} y2={330} stroke={contextLit ? accent : INK} strokeWidth={contextLit ? 2.4 : 1.6} />

      <SketchRect seedKey="rt/llm" x={330} y={302} w={116} h={56} rounded stroke={INK} strokeWidth={1.6} />
      <T x={388} y={320} size={17} weight={600}>ครัว</T>
      <T x={388} y={346} size={16} fill={MUTED} mono>llm</T>
    </svg>
  );
}
