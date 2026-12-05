// Part 74's drawing: the shop owner's answer key (ใบเฉลย) beside the three cards the
// clerk pulled, the slot the correct card landed in, the points a slot pays, and the
// arithmetic at the end of the board.
// Every value is one the lesson and this Part's own scripts really printed
// (2026-12-04, mistral-embed 1024, 7 cards in `demoChunks`).
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchRect, roleColour } from '../components';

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

export type EvalStep = 'key' | 'slots' | 'rank' | 'count' | 'points' | 'sum' | 'board';
/** The one place the slide is about: a key row, the id it names, the slot that matched, the points of that slot. */
export type EvalMark = 'row1' | 'rows45' | 'id' | 'rank' | 'row';

/** The four key rows the slides use, with the card each one should get. */
const KEY_ROWS = [
  { question: 'ลาพักร้อน →', id: '1', cy: 132 },
  { question: 'ลาป่วย →', id: '2', cy: 172 },
  { question: 'WFH →', id: '5', cy: 212 },
  { question: 'ทำงานจากบ้าน →', id: '5', cy: 252 },
];

/** What the search really returned for "ลาพักร้อนได้กี่วัน" (lesson 80's own run). */
const SLOTS = [
  { rank: '1', card: '7', cy: 140, points: '1.00' },
  { rank: '2', card: '1', cy: 182, points: '0.50' },
  { rank: '3', card: '2', cy: 224, points: '0.33' },
];

/** What 1/rank pays, and what 1/index wrongly pays, slot by slot. */
const WRONG_POINTS = ['1/0=∞', '1/1=1', '1/2=0.50'];
/** The three cards that came back for the question the key cannot match (probe: "ต้องแจ้งหัวหน้ากี่วันก่อนลาพักร้อน"). */
const MISS_CARDS = ['2', '5', '7'];

const STEP_ORDER: EvalStep[] = ['key', 'slots', 'rank', 'count', 'points', 'sum', 'board'];

export function EvalDesk({
  step,
  highlight,
  danger = false,
}: {
  step: EvalStep;
  highlight?: EvalMark;
  /** The mistake: a right card crossed out, a miss counted, or the index used as the divisor. */
  danger?: boolean;
}) {
  const accent = roleColour('accent');
  const dangerColour = roleColour('danger');
  const at = (wanted: EvalStep) => STEP_ORDER.indexOf(step) >= STEP_ORDER.indexOf(wanted);
  const lit = (mark: EvalMark) => highlight === mark;

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="ใบเฉลยของเจ้าของร้าน การ์ด 3 ใบที่ค้นได้พร้อมช่องที่การ์ดถูกอยู่ และแต้มของแต่ละช่อง"
      fontFamily="var(--rs-font)"
    >
      {/* The box of 7 cards: the key's numbers come from here. */}
      <T x={243} y={24}>
        กล่องการ์ด 7 ใบ
      </T>
      {Array.from({ length: 7 }, (_, index) => {
        const x = 154 + index * 26;
        const card = index + 1;
        const wrong = danger && step === 'key' && card === 7;
        const marked = (lit('rows45') && card === 5) || (lit('id') && card === 1);
        const stroke = wrong ? dangerColour : marked ? accent : INK;
        return (
          <g key={`card-${card}`}>
            <SketchRect
              seedKey={`ev/card/${card}`}
              x={x}
              y={40}
              w={22}
              h={28}
              rounded
              stroke={stroke}
              strokeWidth={wrong || marked ? 2.4 : 1.4}
            />
            <T x={x + 11} y={54} fill={wrong ? dangerColour : INK} weight={wrong || marked ? 600 : undefined}>
              {card}
            </T>
            {wrong ? (
              <SketchEllipse seedKey="ev/card-7-ring" cx={x + 11} cy={54} w={32} h={36} stroke={dangerColour} strokeWidth={2} />
            ) : null}
          </g>
        );
      })}
      <T x={396} y={24}>
        ค้นได้ 3 ใบ
      </T>

      {/* The answer key: one row per question, the card id at the right of each row. */}
      <SketchRect seedKey="ev/slip" x={14} y={84} w={192} h={216} rounded stroke={INK} strokeWidth={1.4} />
      <T x={110} y={102}>
        ใบเฉลย
      </T>
      {KEY_ROWS.map((row, index) => {
        const first = index === 0;
        const wfh = index === 2 || index === 3;
        const marked = (lit('row1') && first) || (lit('rows45') && wfh);
        const idMarked = lit('id') && first;
        return (
          <g key={`key-${index}`}>
            <SketchRect
              seedKey={`ev/key/${index}`}
              x={22}
              y={row.cy - 17}
              w={176}
              h={34}
              rounded
              stroke={marked ? accent : INK}
              strokeWidth={marked ? 2.4 : 1.2}
              fill={marked ? accent : undefined}
              fillOpacity={marked ? 0.14 : undefined}
            />
            <T x={98} y={row.cy}>
              {row.question}
            </T>
            <T x={178} y={row.cy} fill={idMarked ? accent : INK} weight={600}>
              {row.id}
            </T>
          </g>
        );
      })}

      {/* The three cards the search returned, in the order it returned them. */}
      {SLOTS.map((slot, index) => {
        const filled = at('slots');
        const miss = danger && step === 'rank';
        const card = miss ? MISS_CARDS[index] : slot.card;
        const matched = !miss && card === '1';
        const ringed = lit('rank') && matched;
        const pointsLit = lit('row') && matched;
        const strong = filled && (ringed || matched);
        return (
          <g key={`slot-${slot.rank}`}>
            <SketchEllipse
              seedKey={`ev/badge/${slot.rank}`}
              cx={232}
              cy={slot.cy}
              w={30}
              h={30}
              stroke={filled ? (strong ? accent : INK) : MUTED}
              strokeWidth={strong ? 2.2 : 1.2}
              dashed={!filled}
            />
            <T x={232} y={slot.cy} fill={filled ? INK : MUTED}>
              {slot.rank}
            </T>
            <SketchRect
              seedKey={`ev/slot/${slot.rank}`}
              x={258}
              y={slot.cy - 17}
              w={94}
              h={34}
              rounded
              stroke={filled ? (strong ? accent : INK) : MUTED}
              strokeWidth={strong ? 2.4 : 1.2}
              dashed={!filled}
              fill={matched && filled ? accent : undefined}
              fillOpacity={matched && filled ? 0.14 : undefined}
            />
            {filled ? <T x={305} y={slot.cy}>{`การ์ด ${card}`}</T> : null}
            {at('points') ? (
              <T
                x={410}
                y={slot.cy}
                fill={danger ? dangerColour : pointsLit ? accent : INK}
                weight={pointsLit || danger ? 600 : undefined}
                mono
              >
                {danger ? WRONG_POINTS[index] : slot.points}
              </T>
            ) : null}
          </g>
        );
      })}

      {/* The arrow that says which slot the key's card landed in: row 1 → slot 2. */}
      {at('rank') && !(danger && step === 'rank') ? (
        <SketchArrow
          seedKey="ev/rank-arrow"
          x1={209}
          y1={139}
          x2={216}
          y2={174}
          stroke={accent}
          strokeWidth={2}
          dashed
        />
      ) : null}

      {/* A miss: the card is in none of the three slots, so the rank is 0. */}
      {danger && step === 'rank' ? (
        <g>
          <SketchEllipse seedKey="ev/badge-0" cx={232} cy={266} w={30} h={30} stroke={dangerColour} strokeWidth={2} dashed />
          <T x={232} y={266} fill={dangerColour} weight={600}>
            0
          </T>
          <SketchRect seedKey="ev/slot-0" x={258} y={249} w={94} h={34} rounded stroke={dangerColour} strokeWidth={2} dashed />
          <T x={305} y={266} fill={dangerColour}>
            ไม่เจอ
          </T>
        </g>
      ) : null}

      {/* The counters, the sum, then the number at the end. */}
      {step === 'count' ? (
        <g>
          <T x={316} y={266} mono>hitAt1 5 ÷ 6</T>
          <T x={316} y={292} mono>hitAt3 6 ÷ 6</T>
          <T x={316} y={318} fill={accent} weight={600} mono>0.83 · 1.00</T>
        </g>
      ) : null}
      {step === 'sum' ? (
        <g>
          <T x={316} y={266} mono>0.50 + 1.00 × 5</T>
          <T x={316} y={296} size={18} fill={accent} weight={600} mono>= 5.5</T>
        </g>
      ) : null}
      {step === 'board' ? (
        <g>
          <T x={316} y={266} size={18} mono>5.5 ÷ 6</T>
          <T x={316} y={296} size={20} fill={accent} weight={600} mono>= 0.92</T>
        </g>
      ) : null}
    </svg>
  );
}

/** The RAG loop, with the search step marked: the three Parts that changed how it searches. */
export function RagSteps({ highlight = 1 }: { highlight?: number }) {
  const accent = roleColour('accent');
  const stages = ['คำถาม', 'ค้นการ์ด ?', 'ใบสั่ง', 'ครัว'];
  const ways = ['hybrid', 'rerank', 'rewrite'];
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 180"
      role="img"
      aria-label="ลูป RAG สี่ขั้น: คำถาม ค้นการ์ด ใบสั่ง ครัว — ขั้นค้นการ์ดเปลี่ยนวิธีมาแล้วสามบท และยังไม่มีตัวเลขวัด"
      fontFamily="var(--rs-font)"
    >
      {stages.map((stage, index) => {
        const x = 14 + index * 114;
        const lit = index === highlight;
        return (
          <g key={stage}>
            <SketchRect
              seedKey={`rg/box/${index}`}
              x={x}
              y={22}
              w={98}
              h={52}
              rounded
              stroke={lit ? accent : INK}
              strokeWidth={lit ? 2.6 : 1.6}
              fill={lit ? accent : undefined}
              fillOpacity={lit ? 0.16 : undefined}
            />
            <T x={x + 49} y={48} size={18} weight={lit ? 600 : undefined}>
              {stage}
            </T>
            {index < stages.length - 1 ? (
              <SketchArrow
                seedKey={`rg/arrow/${index}`}
                x1={x + 100}
                y1={48}
                x2={x + 112}
                y2={48}
                stroke={MUTED}
                strokeWidth={1.8}
              />
            ) : null}
          </g>
        );
      })}
      {ways.map((way, index) => (
        <g key={way}>
          <SketchRect
            seedKey={`rg/way/${index}`}
            x={125}
            y={90 + index * 30}
            w={76}
            h={24}
            rounded
            stroke={accent}
            strokeWidth={1.4}
            dashed
          />
          <T x={163} y={102 + index * 30} size={16} fill={accent}>
            {way}
          </T>
        </g>
      ))}
    </svg>
  );
}
