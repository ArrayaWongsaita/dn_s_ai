// Part 57's drawings: the index-card box that one document becomes a row in, the question card that
// looks for its k nearest neighbours, and the ruler that reads the distance. One drawing per idea,
// growing by `step`; every number is the one the lesson and the probes really printed.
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

/** Steps stacked top to bottom (a row of four is too small on a phone), each joined to the next by an arrow down. */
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
            <SketchRect seedKey={`p57s/${index}`} x={40} y={y} w={W - 80} h={BOX} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.8 : 1.6} fill={lit ? accent : undefined} />
            <T x={W / 2} y={y + BOX / 2} mono weight={lit ? 600 : undefined}>
              {step}
            </T>
            {index < steps.length - 1 ? (
              <SketchArrow seedKey={`p57s/a/${index}`} x1={W / 2} y1={y + BOX + 2} x2={W / 2} y2={y + BOX + GAP - 2} stroke={INK} strokeWidth={1.8} />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}

export type VecStep = 'empty' | 'one' | 'embed' | 'rowid' | 'float' | 'filled' | 'wrong-type' | 'wrong-rowid';

// The lesson's four documents, in row order, cut to what a cell of the card can hold.
const CARDS = ['ฉันชอบ…', 'วันนี้ฝน…', 'แมวกำลัง…', 'ร้านอาหาร…'];

const NOTE: Record<VecStep, { text: string; tone: 'ink' | 'accent' | 'danger' | 'success' }> = {
  empty: { text: 'ยังไม่มีแถว', tone: 'ink' },
  one: { text: 'หนึ่งแถว = เวกเตอร์ + ป้าย + ข้อความ', tone: 'ink' },
  embed: { text: 'vectors[0] คู่กับ docs[0]', tone: 'accent' },
  rowid: { text: 'rowid = BigInt(index + 1)', tone: 'accent' },
  float: { text: '1024 ต้องห่อเป็น Float32Array', tone: 'accent' },
  filled: { text: 'inserted: 4 ✓', tone: 'success' },
  'wrong-type': { text: 'number[] → RangeError', tone: 'danger' },
  'wrong-rowid': { text: 'Only integers are allows …', tone: 'danger' },
};

/** The vec0 table as the shop's card-index box: a row is a card with a vector, two labels and the sentence behind it. */
export function VecTable({ step }: { step: VecStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const tone = { ink: INK, accent, danger, success }[NOTE[step].tone];
  const filled = step === 'filled';
  const one = step === 'one' || step === 'embed' || step === 'rowid' || step === 'float' || step === 'wrong-type' || step === 'wrong-rowid';
  const numbers = step === 'rowid' || step === 'float' || filled || step === 'wrong-rowid';
  const embedLit = step === 'embed';
  const floatLit = step === 'float';
  const rowidLit = step === 'rowid';
  const bad = step === 'wrong-type' ? 'embedding' : step === 'wrong-rowid' ? 'rowid' : null;

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="ตาราง vec_chunks ของ vec0 เป็นกล่องบัตร: บัตรหนึ่งใบมีเลข rowid ช่อง embedding 1024 ตัว ป้าย source/category และข้อความเต็มในช่อง +text"
      fontFamily="var(--rs-font)"
    >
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

      {CARDS.map((sentence, index) => {
        const y = 58 + index * 52;
        const drawn = filled || (one && index === 0);
        const rowid = index + 1;
        const rowidBad = bad === 'rowid' && index === 0;
        return (
          <g key={sentence}>
            <SketchRect
              seedKey={`vt/card/${index}`}
              x={14}
              y={y}
              w={432}
              h={42}
              rounded
              stroke={rowidBad ? danger : drawn ? INK : MUTED}
              strokeWidth={rowidBad ? 2.6 : drawn ? 1.8 : 1.4}
              dashed={!drawn}
            />
            {drawn || numbers ? (
              <T x={40} y={y + 21} mono fill={rowidBad ? danger : rowidLit && index === 0 ? accent : INK} weight={rowidBad || (rowidLit && index === 0) ? 700 : undefined}>
                {rowidBad ? '1.0' : String(rowid)}
              </T>
            ) : null}
            {drawn ? (
              <>
                <T
                  x={116}
                  y={y + 21}
                  mono
                  fill={bad === 'embedding' ? danger : embedLit || floatLit ? accent : INK}
                  weight={bad === 'embedding' || embedLit || floatLit ? 700 : undefined}
                >
                  {bad === 'embedding' ? 'number[]' : '1024'}
                </T>
                <T x={251} y={y + 21} mono fill={INK}>
                  demo · general
                </T>
                <T x={436} y={y + 21} anchor="end" mono fill={INK}>
                  {sentence}
                </T>
              </>
            ) : null}
          </g>
        );
      })}

      <T x={230} y={284} mono fill={tone} weight={NOTE[step].tone === 'ink' ? undefined : 700}>
        {NOTE[step].text}
      </T>
    </svg>
  );
}

export type KnnStep = 'ask' | 'trace' | 'query' | 'match' | 'result';

// Rows in the order the lesson's query returned them, with the distances it printed.
const HITS = [
  { text: 'ฉันชอบกินพิซซ่าและพาสต้า', distance: '0.5683' },
  { text: 'ร้านอาหารอิตาเลียนเจ้านี้อร่อย', distance: '0.6247' },
  { text: 'วันนี้ฝนตกหนักมาก', distance: '0.6833' },
  { text: 'แมวกำลังนอนหลับบนโซฟา', distance: '' },
];

/** The question card goes into the box and k rows come back nearest first. */
export function KnnDesk({ step }: { step: KnnStep }) {
  const accent = roleColour('accent');
  const asked = step === 'trace' || step === 'query' || step === 'match' || step === 'result';
  const vector = step === 'query' || step === 'match' || step === 'result';
  const matched = step === 'match' || step === 'result';
  const distances = step === 'result';
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="การ์ดคำถามถูก embed เป็นเวกเตอร์ 1024 ตัว แล้ว MATCH กับทุกบัตรในกล่อง คืน 3 ใบที่ใกล้สุดพร้อม distance"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="kd/q" x={14} y={8} w={246} h={60} rounded stroke={INK} strokeWidth={2} />
      <T x={137} y={28}>
        ชอบอาหารอะไร
      </T>
      <T x={137} y={50} mono fill={vector ? accent : MUTED} weight={vector ? 700 : undefined}>
        {vector ? '1024 ตัวเลข' : 'คำถาม'}
      </T>

      <SketchArrow seedKey="kd/in" x1={137} y1={70} x2={137} y2={94} stroke={asked ? INK : MUTED} strokeWidth={asked ? 2 : 1.4} dashed={!asked} />
      {matched ? (
        <T x={150} y={82} anchor="start" mono fill={accent} weight={700}>
          MATCH ?
        </T>
      ) : null}

      <SketchRect seedKey="kd/box" x={14} y={96} w={432} h={196} rounded stroke={INK} strokeWidth={2} />
      <T x={24} y={116} anchor="start" mono weight={700}>
        vec_chunks
      </T>
      {matched ? (
        <T x={436} y={116} anchor="end" mono fill={accent} weight={700}>
          k = 3
        </T>
      ) : null}

      {HITS.map((hit, index) => {
        const y = 134 + index * 40;
        const near = index < 3;
        const dim = distances && !near;
        return (
          <g key={hit.text}>
            <SketchRect
              seedKey={`kd/row/${index}`}
              x={20}
              y={y}
              w={420}
              h={32}
              rounded
              stroke={asked && near ? accent : dim ? MUTED : INK}
              strokeWidth={asked && near ? 2.2 : 1.4}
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
    </svg>
  );
}

export type RulerStep = 'scale' | 'trace' | 'metric' | 'cut' | 'wrong-score' | 'no-threshold';

// The lesson's real distances: the three that came back, and the fourth from the k = 4 run.
const MARKS = [
  { label: 'พิซซ่า', distance: 0.5683, text: '0.5683', w: 64 },
  { label: 'อิตาเลียน', distance: 0.6247, text: '0.6247', w: 88 },
  { label: 'ฝน', distance: 0.6833, text: '0.6833', w: 64 },
  { label: 'แมว', distance: 0.7331, text: '0.7331', w: 64 },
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

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="ไม้บรรทัดวัดระยะ: บัตรสี่ใบวางตาม distance ที่พิมพ์ออกมา 0.5683 ถึง 0.7331 และเส้นตัดของ k"
      fontFamily="var(--rs-font)"
    >
      {step === 'metric' ? (
        <>
          <SketchRect seedKey="dr/metric" x={14} y={30} w={432} h={44} rounded stroke={accent} strokeWidth={1.8} />
          <T x={130} y={52} mono fill={accent} weight={700}>
            L2 · ค่าเริ่ม ✓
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
      <T x={X0} y={268} anchor="start" fill={MUTED}>
        ← ใกล้
      </T>
      <T x={X1} y={268} anchor="end" fill={MUTED}>
        ไกล →
      </T>
      <T x={X0} y={242} anchor="start" mono fill={MUTED}>
        0.55
      </T>
      <T x={X1} y={242} anchor="end" mono fill={MUTED}>
        0.76
      </T>

      {cut ? (
        <>
          <SketchArrow seedKey="dr/cut" x1={330} y1={90} x2={330} y2={226} stroke={accent} strokeWidth={2} dashed />
          <T x={330} y={80} mono fill={accent} weight={700}>
            k = 3
          </T>
        </>
      ) : null}

      {wrong ? (
        <>
          <SketchRect seedKey="dr/wrong" x={110} y={30} w={336} h={44} rounded stroke={danger} strokeWidth={2} />
          <T x={278} y={52} mono fill={danger} weight={700}>
            1 − 0.5683 = 0.4317 ✗
          </T>
        </>
      ) : null}

      {noThreshold ? (
        <>
          <SketchArrow seedKey="dr/thr" x1={436} y1={90} x2={436} y2={226} stroke={danger} strokeWidth={2} dashed />
          <T x={428} y={70} anchor="end" fill={danger} weight={700}>
            ใกล้พอ? ✗
          </T>
        </>
      ) : null}
    </svg>
  );
}
