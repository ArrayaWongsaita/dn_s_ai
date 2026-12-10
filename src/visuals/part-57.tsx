// Part 57's drawings: the vec0 table as the card box that one document becomes a row in, the question
// card that looks for its k nearest neighbours, and the ruler that reads the distance. One drawing per
// idea, growing by `step`; every number is one the lesson or a probe really printed.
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
  const { x, y, children, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      dominantBaseline="central"
      fontSize={props.size ?? 16}
      fill={fill}
      fontWeight={weight}
      fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}
    >
      {children}
    </text>
  );
}

function Svg({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 1: one vec_chunks row, then four rows written together        */
/* ------------------------------------------------------------------ */

export type VecStep = 'empty' | 'one' | 'embed' | 'rowid' | 'float' | 'filled' | 'wrong-type' | 'wrong-rowid';

// The lesson's four documents, in row order, cut to what one cell of the card box can hold.
const ROWS = [
  { rowid: '1', text: 'ฉันชอบ…' },
  { rowid: '2', text: 'วันนี้ฝน…' },
  { rowid: '3', text: 'แมวกำลัง…' },
  { rowid: '4', text: 'ร้านอาหาร…' },
];

const NOTE: Record<VecStep, { text: string; tone: 'ink' | 'accent' | 'danger' | 'success' }> = {
  empty: { text: 'ยังไม่มีแถว', tone: 'ink' },
  one: { text: '1 แถว = เวกเตอร์ + ป้าย + ข้อความ', tone: 'ink' },
  embed: { text: 'embed(docs) ครั้งเดียว → 4 vector', tone: 'accent' },
  rowid: { text: 'rowid = BigInt(index + 1)', tone: 'accent' },
  float: { text: '1024 ช่อง ต้องห่อเป็น Float32Array', tone: 'accent' },
  filled: { text: 'inserted: 4 ✓', tone: 'success' },
  'wrong-type': { text: 'number[] → RangeError', tone: 'danger' },
  'wrong-rowid': { text: 'Only integers are allows …', tone: 'danger' },
};

/** The vec_chunks table as a box of index cards: a row is a card with a vector, two labels and the text itself. */
export function VecTable({ step }: { step: VecStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const note = NOTE[step];
  const tone = { ink: INK, accent, danger, success }[note.tone];
  const filled = step === 'filled' || step === 'wrong-type' || step === 'wrong-rowid';
  const allVectors = step === 'embed' || step === 'rowid' || step === 'float' || filled;
  const allRowids = step === 'rowid' || step === 'float' || filled;
  const floatLit = step === 'float';
  const badType = step === 'wrong-type';
  const badRowid = step === 'wrong-rowid';

  return (
    <Svg label="ตาราง vec_chunks ของ vec0 เป็นกล่องบัตร: บัตรหนึ่งใบมีเลข rowid ช่อง embedding 1024 ตัว ป้าย source/category และข้อความเต็มในช่อง +text">
      <T x={14} y={14} anchor="start" mono fill={MUTED}>
        vec_chunks · vec0
      </T>

      <T x={40} y={44} mono fill={MUTED}>
        rowid
      </T>
      <T x={116} y={44} mono fill={MUTED}>
        embedding
      </T>
      <T x={251} y={44} mono fill={MUTED}>
        source · category
      </T>
      <T x={391} y={44} mono fill={MUTED}>
        +text
      </T>

      <SketchRect seedKey="vt/box" x={8} y={30} w={444} h={232} rounded stroke={MUTED} strokeWidth={1.4} dashed />

      {ROWS.map((row, index) => {
        const hasRow = step !== 'empty' && (index === 0 || allVectors);
        const hasVector = step !== 'empty' && (index === 0 || allVectors);
        const hasRowid = step !== 'empty' && (index === 0 || allRowids);
        const hasLabels = (index === 0 && step !== 'empty') || filled;
        const isBadType = badType && index === 0;
        const isBadRowid = badRowid && index === 0;
        const litVector = floatLit && index === 0;
        const y = 58 + index * 52;
        return (
          <g key={row.rowid}>
            <SketchRect
              seedKey={`vt/card/${index}`}
              x={14}
              y={y}
              w={432}
              h={42}
              rounded
              stroke={isBadType || isBadRowid ? danger : litVector ? accent : hasRow ? INK : MUTED}
              strokeWidth={isBadType || isBadRowid ? 2.6 : litVector ? 2.2 : hasRow ? 1.8 : 1.4}
              dashed={!hasRow}
            />
            {hasRowid ? (
              <T x={40} y={y + 21} mono fill={isBadRowid ? danger : INK} weight={isBadRowid ? 700 : undefined}>
                {isBadRowid ? '1.0' : row.rowid}
              </T>
            ) : null}
            {hasVector ? (
              <T
                x={116}
                y={y + 21}
                mono
                fill={isBadType ? danger : litVector ? accent : INK}
                weight={isBadType || litVector ? 700 : undefined}
              >
                {isBadType ? 'number[]' : '1024'}
              </T>
            ) : null}
            {hasLabels ? (
              <T x={251} y={y + 21} mono>
                demo · general
              </T>
            ) : null}
            {hasLabels ? (
              <T x={436} y={y + 21} anchor="end" mono>
                {row.text}
              </T>
            ) : null}
          </g>
        );
      })}

      <T x={230} y={296} mono fill={tone} weight={note.tone === 'ink' ? undefined : 700}>
        {note.text}
      </T>
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 2: the question card and the k rows it brings back            */
/* ------------------------------------------------------------------ */

export type KnnStep = 'ask' | 'compare' | 'nearest' | 'query' | 'match' | 'result';

// Rows in the order the lesson's query returned them, with the distances it printed.
const HITS = [
  { text: 'ฉันชอบกินพิซซ่าและพาสต้า', distance: '0.5683' },
  { text: 'ร้านอาหารอิตาเลียนเจ้านี้อร่อย', distance: '0.6247' },
  { text: 'วันนี้ฝนตกหนักมาก', distance: '0.6833' },
  { text: 'แมวกำลังนอนหลับบนโซฟา', distance: '' },
];

/** The question card becomes a vector and goes into the box; k rows come back nearest first. */
export function KnnDesk({ step }: { step: KnnStep }) {
  const accent = roleColour('accent');
  const vector = step !== 'ask';
  const label = step === 'compare' ? 'เทียบทุกแถว' : vector ? 'MATCH ?' : '';
  const compareAll = step === 'compare';
  const allRows = step === 'nearest';
  const picked = step === 'match' || step === 'result';
  const distances = step === 'result';

  return (
    <Svg label="การ์ดคำถามถูก embed เป็นเวกเตอร์ 1024 ตัว แล้ว MATCH กับทุกบัตรในกล่อง คืน 3 ใบที่ใกล้สุดพร้อม distance">
      <SketchRect seedKey="kd/q" x={14} y={8} w={246} h={60} rounded stroke={INK} strokeWidth={2} />
      <T x={137} y={28}>
        ชอบอาหารอะไร
      </T>
      <T x={137} y={50} mono fill={vector ? accent : MUTED} weight={vector ? 700 : undefined}>
        {vector ? '1024 ตัวเลข' : 'คำถาม'}
      </T>

      <SketchArrow
        seedKey="kd/in"
        x1={137}
        y1={70}
        x2={137}
        y2={92}
        stroke={vector ? accent : MUTED}
        strokeWidth={vector ? 2 : 1.4}
        dashed={!vector}
      />
      {label ? (
        <T x={150} y={82} anchor="start" mono fill={accent} weight={700}>
          {label}
        </T>
      ) : null}

      <SketchRect seedKey="kd/box" x={14} y={96} w={432} h={196} rounded stroke={INK} strokeWidth={2} />
      <T x={24} y={116} anchor="start" mono weight={700}>
        vec_chunks
      </T>
      {picked ? (
        <T x={436} y={116} anchor="end" mono fill={accent} weight={700}>
          k = 3
        </T>
      ) : null}

      {HITS.map((hit, index) => {
        const near = index < 3;
        const lit = allRows || (picked && near);
        const dim = picked && !near;
        const y = 134 + index * 40;
        return (
          <g key={hit.text}>
            <SketchRect
              seedKey={`kd/row/${index}`}
              x={20}
              y={y}
              w={420}
              h={32}
              rounded
              stroke={compareAll || lit ? accent : dim ? MUTED : INK}
              strokeWidth={compareAll ? 1.8 : lit ? 2.2 : 1.4}
              fill={lit ? accent : undefined}
            />
            <T x={32} y={y + 16} anchor="start" fill={dim ? MUTED : INK}>
              {hit.text}
            </T>
            {distances && near ? (
              <T x={430} y={y + 16} anchor="end" mono weight={600}>
                {hit.distance}
              </T>
            ) : null}
            {dim ? (
              <T x={430} y={y + 16} anchor="end" fill={MUTED}>
                ไม่ติด k
              </T>
            ) : null}
          </g>
        );
      })}
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 3: the ruler that reads distance                              */
/* ------------------------------------------------------------------ */

export type RulerStep = 'scale' | 'trace' | 'metric' | 'cut' | 'wrong-score' | 'no-threshold';

// The lesson's real distances: the three that came back, and the fourth from the k = 4 run.
const MARKS = [
  { label: 'พิซซ่า', distance: 0.5683, text: '0.5683', w: 64 },
  { label: 'อิตาเลียน', distance: 0.6247, text: '0.6247', w: 88 },
  { label: 'ฝน', distance: 0.6833, text: '0.6833', w: 58 },
  { label: 'แมว', distance: 0.7331, text: '0.7331', w: 58 },
];
const FROM = 0.55;
const TO = 0.76;
const X0 = 60;
const X1 = 420;

/** Every card sits at its own distance on one scale, so the picture and the printed numbers agree. */
function at(distance: number): number {
  return X0 + ((distance - FROM) / (TO - FROM)) * (X1 - X0);
}

/** The ruler the shop measures with: distance along the line, no unit, and where the k cut falls. */
export function DistanceRuler({ step }: { step: RulerStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const traced = step === 'trace';
  const cut = step === 'cut';
  const wrong = step === 'wrong-score';
  const noThreshold = step === 'no-threshold';
  const CUT_X = (at(0.6833) + at(0.7331)) / 2;

  return (
    <Svg label="ไม้บรรทัดวัดระยะ: บัตรสี่ใบวางตาม distance ที่พิมพ์ออกมา 0.5683 ถึง 0.7331 และเส้นตัดของ k">
      {step === 'metric' ? (
        <>
          <T x={14} y={18} anchor="start" fill={MUTED}>
            เลือกตอน CREATE
          </T>
          <SketchRect seedKey="dr/metric" x={14} y={30} w={432} h={44} rounded stroke={accent} strokeWidth={1.8} />
          <T x={130} y={52} mono fill={accent} weight={700}>
            L2 · ค่าเริ่มต้น ✓
          </T>
          <T x={330} y={52} mono fill={MUTED}>
            cosine
          </T>
        </>
      ) : null}

      {MARKS.map((mark, index) => {
        const x = at(mark.distance);
        const lit = traced && index === 0;
        const dim = cut && index === 3;
        return (
          <g key={mark.label}>
            <SketchRect
              seedKey={`dr/card/${index}`}
              x={x - mark.w / 2}
              y={96}
              w={mark.w}
              h={44}
              rounded
              stroke={lit ? accent : dim ? MUTED : INK}
              strokeWidth={lit ? 2.8 : 1.8}
              fill={lit ? accent : undefined}
            />
            <T x={x} y={118} fill={dim ? MUTED : INK} weight={lit ? 600 : undefined}>
              {mark.label}
            </T>
            <T x={x} y={212} mono fill={lit ? accent : dim ? MUTED : INK} weight={lit ? 700 : undefined}>
              {mark.text}
            </T>
            {lit ? <SketchArrow seedKey="dr/lead" x1={x} y1={142} x2={x} y2={196} stroke={accent} strokeWidth={2} dashed /> : null}
          </g>
        );
      })}

      <SketchArrow seedKey="dr/axis" x1={X0} y1={190} x2={X1} y2={190} stroke={INK} strokeWidth={2} />
      <T x={X0} y={246} anchor="start" fill={MUTED}>
        ← ใกล้
      </T>
      <T x={X1} y={246} anchor="end" fill={MUTED}>
        ไกล →
      </T>

      {cut ? (
        <>
          <SketchArrow seedKey="dr/cut" x1={CUT_X} y1={90} x2={CUT_X} y2={226} stroke={accent} strokeWidth={2} dashed />
          <T x={CUT_X} y={80} mono fill={accent} weight={700}>
            k = 3
          </T>
        </>
      ) : null}

      {wrong ? (
        <>
          <SketchRect seedKey="dr/wrong" x={100} y={30} w={346} h={44} rounded stroke={danger} strokeWidth={2} />
          <T x={273} y={52} mono fill={danger} weight={700}>
            Part 50: 1 − distance = 0.4317 ✗
          </T>
        </>
      ) : null}

      {noThreshold ? (
        <>
          <SketchArrow seedKey="dr/thr" x1={436} y1={90} x2={436} y2={226} stroke={danger} strokeWidth={2} dashed />
          <T x={436} y={80} anchor="end" fill={danger} weight={700}>
            เกณฑ์ที่ไม่มี ✗
          </T>
        </>
      ) : null}
    </Svg>
  );
}
