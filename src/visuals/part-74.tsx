// Part 74's drawings: where the search step sits in the RAG loop, the answer key
// (six rows of question → card), the three slots the search returned with the slot
// the right card landed in, the board that counts the six questions, the points a
// slot pays, and the seven cards of the shelf.
// Every number is one the lesson or this Part's own probes really printed
// (2026-12-04, mistral-embed 1024, 7 cards in `demoChunks`). The card that came
// third was never printed, so the drawings say "อีกใบ" rather than name it.
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchRect, roleColour } from '../components';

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

/** The RAG loop: the search step is the one this Part measures, and the kitchen plays no part in it. */
export function SearchLoop({ step }: { step: 'ask' | 'judge' }) {
  const accent = roleColour('accent');
  const judge = step === 'judge';
  const boxes = [
    { label: 'คำถาม', x: 8, w: 96 },
    { label: 'ค้นการ์ด', x: 150, w: 120 },
    { label: 'ครัว', x: 316, w: 120 },
  ];
  const ways = ['hybrid', 'rerank', 'rewrite'];
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 214"
      role="img"
      aria-label="ลูป RAG สามกล่อง: คำถาม ค้นการ์ด ครัว — ขั้นค้นการ์ดคือขั้นที่ Part นี้วัด"
      fontFamily="var(--rs-font)"
    >
      {boxes.map((box, index) => {
        const lit = index === 1;
        const away = judge && index === 2;
        return (
          <g key={box.label}>
            <SketchRect
              seedKey={`sl/box/${index}`}
              x={box.x}
              y={44}
              w={box.w}
              h={52}
              rounded
              stroke={away ? MUTED : lit ? accent : INK}
              strokeWidth={lit && !away ? 2.6 : 1.6}
              fill={lit && !away ? accent : undefined}
              fillOpacity={lit && !away ? 0.16 : undefined}
              dashed={away}
            />
            <T x={box.x + box.w / 2} y={70} size={18} fill={away ? MUTED : INK} weight={lit && !away ? 600 : undefined}>
              {box.label}
            </T>
            {index < boxes.length - 1 ? (
              <SketchArrow seedKey={`sl/arrow/${index}`} x1={box.x + box.w + 2} y1={70} x2={boxes[index + 1].x - 4} y2={70} stroke={MUTED} strokeWidth={1.8} />
            ) : null}
          </g>
        );
      })}

      {judge ? (
        <g>
          <SketchArrow seedKey="sl/key-arrow" x1={210} y1={112} x2={210} y2={98} stroke={accent} strokeWidth={2} />
          <SketchRect seedKey="sl/key" x={150} y={114} w={120} h={40} rounded stroke={accent} strokeWidth={2.2} />
          <T x={210} y={134} size={17} fill={accent} weight={600}>
            ใบเฉลย
          </T>
          <T x={376} y={112} size={16} fill={MUTED}>
            ไม่เรียก
          </T>
        </g>
      ) : (
        <g>
          <SketchEllipse seedKey="sl/q-mark" cx={210} cy={22} w={26} h={26} stroke={roleColour('danger')} strokeWidth={2} />
          <T x={210} y={22} size={18} fill={roleColour('danger')} weight={600}>
            ?
          </T>
          {ways.map((way, index) => (
            <g key={way}>
              <SketchRect seedKey={`sl/way/${index}`} x={150} y={112 + index * 32} w={120} h={26} rounded stroke={accent} strokeWidth={1.4} dashed />
              <T x={210} y={125 + index * 32} size={16} fill={accent}>
                {way}
              </T>
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}

/** The six rows of the answer key, and what goes wrong when a row may name only one card. */
const KEY_ROWS = [
  { question: 'ลาพักร้อนได้กี่วัน', id: '1' },
  { question: 'ลาป่วยต้องแจ้งใคร', id: '2' },
  { question: 'ประกันสุขภาพเริ่มเมื่อไหร่', id: '3' },
  { question: 'WFH ได้กี่วันต่อสัปดาห์', id: '5' },
  { question: 'ทำงานจากบ้านได้กี่วันต่อสัปดาห์', id: '5' },
  { question: 'รหัสผ่านต้องยาวเท่าไหร่', id: '6' },
];

export function KeySheet({
  step,
  mark,
  danger = false,
}: {
  step: 'rows' | 'question' | 'id';
  /** The row or rows the slide is about. */
  mark?: 'row1' | 'rows45';
  /** The mistake: the row names card 1, and card 7 that answers it too is not counted. */
  danger?: boolean;
}) {
  const accent = roleColour('accent');
  const dangerColour = roleColour('danger');
  const questionLit = step === 'question';
  const idLit = step === 'id';
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="ใบเฉลยหกแถว คำถามคู่กับเลขการ์ดที่ตอบคำถามนั้น"
      fontFamily="var(--rs-font)"
    >
      <T x={22} y={16} anchor="start" fill={MUTED}>
        คำถาม
      </T>
      <T x={362} y={16} fill={MUTED}>
        การ์ด
      </T>
      {KEY_ROWS.map((row, index) => {
        const y = 28 + index * 48;
        const marked = (mark === 'row1' && index === 0) || (mark === 'rows45' && (index === 3 || index === 4));
        const wrong = danger && index === 0;
        return (
          <g key={row.question}>
            <SketchRect
              seedKey={`ks/row/${index}`}
              x={10}
              y={y}
              w={440}
              h={40}
              rounded
              stroke={marked ? accent : wrong ? dangerColour : INK}
              strokeWidth={marked || wrong ? 2.2 : 1.2}
              fill={marked ? accent : undefined}
              fillOpacity={marked ? 0.12 : undefined}
            />
            <T
              x={22}
              y={y + 20}
              anchor="start"
              fill={questionLit ? accent : idLit ? MUTED : INK}
              weight={questionLit ? 600 : undefined}
            >
              {row.question}
            </T>
            <SketchRect
              seedKey={`ks/id/${index}`}
              x={340}
              y={y + 6}
              w={44}
              h={28}
              rounded
              stroke={idLit ? accent : wrong ? dangerColour : INK}
              strokeWidth={idLit || wrong ? 2.2 : 1.2}
              fill={idLit ? accent : undefined}
              fillOpacity={idLit ? 0.18 : undefined}
            />
            <T
              x={362}
              y={y + 20}
              size={17}
              fill={idLit ? accent : wrong ? dangerColour : questionLit ? MUTED : INK}
              weight={600}
            >
              {row.id}
            </T>
            {wrong ? (
              <g>
                <SketchRect seedKey="ks/second" x={392} y={y + 6} w={44} h={28} rounded stroke={dangerColour} strokeWidth={1.6} dashed />
                <T x={414} y={y + 20} size={17} fill={dangerColour}>
                  7
                </T>
                <SketchLine seedKey="ks/second-strike" x1={396} y1={y + 30} x2={432} y2={y + 10} stroke={dangerColour} strokeWidth={2} />
              </g>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}

/** The three cards the search returned for "ลาพักร้อนได้กี่วัน", their distances, and what a slot pays. */
const SLOTS = [
  { rank: '1', card: 'การ์ด 7', distance: '0.4872', points: '1.00' },
  { rank: '2', card: 'การ์ด 1', distance: '0.4927', points: '0.50' },
  { rank: '3', card: 'อีกใบ', distance: '…', points: '0.33' },
];
/** The array `ids` holds: the card at each position. The third was never printed. */
const IDS = ['7', '1', '…'];

export function Slots({ step }: { step: 'three' | 'rank' | 'index' | 'points' }) {
  const accent = roleColour('accent');
  const found = 1; // the index of the row that holds the card the key asks for
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 300"
      role="img"
      aria-label="คำถามหนึ่งข้อ การ์ดสามใบที่ค้นได้พร้อมระยะห่าง และช่องที่การ์ดถูกอยู่"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="sl/question" x={8} y={6} w={444} h={34} rounded stroke={INK} strokeWidth={1.4} />
      <T x={230} y={23} size={17}>
        ลาพักร้อนได้กี่วัน
      </T>

      {SLOTS.map((slot, index) => {
        const cy = 68 + index * 56 + 18;
        const lit = index === found && step !== 'three';
        return (
          <g key={slot.rank}>
            <SketchEllipse
              seedKey={`sl/badge/${slot.rank}`}
              cx={44}
              cy={cy}
              w={30}
              h={30}
              stroke={lit ? accent : INK}
              strokeWidth={lit ? 2.4 : 1.4}
              fill={lit ? accent : undefined}
              fillOpacity={lit ? 0.16 : undefined}
            />
            <T x={44} y={cy} size={17} weight={600} fill={lit ? accent : INK}>
              {slot.rank}
            </T>
            <SketchRect
              seedKey={`sl/card/${slot.rank}`}
              x={70}
              y={cy - 18}
              w={166}
              h={36}
              rounded
              stroke={lit ? accent : INK}
              strokeWidth={lit ? 2.4 : 1.4}
              fill={lit ? accent : undefined}
              fillOpacity={lit ? 0.14 : undefined}
            />
            <T x={153} y={cy} weight={lit ? 600 : undefined}>
              {slot.card}
            </T>
            <T x={252} y={cy} anchor="start" mono fill={slot.distance === '…' ? MUTED : INK}>
              {slot.distance}
            </T>
            {step === 'points' ? (
              <T x={384} y={cy} size={17} mono fill={lit ? accent : INK} weight={lit ? 600 : undefined}>
                {slot.points}
              </T>
            ) : null}
          </g>
        );
      })}

      {step === 'points' ? (
        <g>
          <T x={252} y={52} anchor="start" size={16} fill={MUTED}>
            distance
          </T>
          <T x={384} y={52} size={16} fill={MUTED}>
            แต้ม
          </T>
        </g>
      ) : null}

      {step === 'rank' ? (
        <T x={384} y={142} size={17} mono fill={accent} weight={600}>
          rank = 2
        </T>
      ) : null}

      {step === 'index' ? (
        <g>
          {IDS.map((id, index) => (
            <g key={`ids-${index}`}>
              <SketchRect
                seedKey={`sl/id/${index}`}
                x={40 + index * 60}
                y={232}
                w={44}
                h={32}
                rounded
                stroke={index === found ? accent : INK}
                strokeWidth={index === found ? 2.4 : 1.4}
              />
              <T x={62 + index * 60} y={248} mono>
                {id}
              </T>
              <T x={62 + index * 60} y={278} mono fill={MUTED}>
                {index}
              </T>
            </g>
          ))}
          <T x={330} y={250} size={16} mono fill={accent} weight={600}>
            rank = index + 1
          </T>
        </g>
      ) : null}
    </svg>
  );
}

/** The six questions with the rank each one got, the two counters, and the division at the end. */
const BOARD = [
  { n: '1', rank: '2' },
  { n: '2', rank: '1' },
  { n: '3', rank: '1' },
  { n: '4', rank: '1' },
  { n: '5', rank: '1' },
  { n: '6', rank: '1' },
];

export function CountBoard({ step }: { step: 'board' | 'rules' | 'ratio' | 'miss' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  /** From the second slide on, the two columns we count stand in a box of their own. */
  const counted = step !== 'board';
  const miss = step === 'miss';
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="กระดานหกข้อ: อันดับของแต่ละข้อ ช่อง 1 และช่อง 1–3 ที่นับ แล้วผลหารท้ายกระดาษ"
      fontFamily="var(--rs-font)"
    >
      {counted ? (
        <SketchRect
          seedKey="cb/columns"
          x={166}
          y={28}
          w={282}
          h={miss ? 248 : 214}
          rounded
          stroke={accent}
          strokeWidth={1.4}
          fill={accent}
          fillOpacity={0.07}
        />
      ) : null}
      <T x={30} y={16} fill={MUTED}>
        ข้อ
      </T>
      <T x={98} y={16} mono fill={MUTED}>
        rank
      </T>
      <T x={210} y={16} fill={counted ? accent : MUTED}>
        ช่อง 1
      </T>
      <T x={330} y={16} fill={counted ? accent : MUTED}>
        ช่อง 1–3
      </T>

      {BOARD.map((row, index) => {
        const y = 36 + index * 34;
        const first = row.rank === '1';
        return (
          <g key={row.n}>
            <T x={30} y={y + 14} fill={MUTED}>
              {row.n}
            </T>
            <T x={98} y={y + 14} mono weight={600} fill={first ? INK : accent}>
              {row.rank}
            </T>
            <T x={210} y={y + 14} size={18} fill={first ? accent : MUTED}>
              {first ? '✓' : '✗'}
            </T>
            <T x={330} y={y + 14} size={18} fill={success}>
              ✓
            </T>
          </g>
        );
      })}

      {miss ? (
        <g>
          <T x={30} y={255} fill={danger}>
            7
          </T>
          <T x={98} y={255} mono fill={danger} weight={600}>
            -
          </T>
          <T x={210} y={255} size={18} fill={MUTED}>
            ✗
          </T>
          <T x={330} y={255} size={18} fill={danger} weight={600}>
            ✓
          </T>
          <T x={230} y={292} size={16} mono fill={danger} weight={600}>
            7/7 = 1.00
          </T>
          <T x={230} y={314} size={16} mono fill={success} weight={600}>
            6/7 = 0.86
          </T>
        </g>
      ) : null}

      {step === 'ratio' ? (
        <T x={230} y={298} size={16} mono fill={accent} weight={600}>
          ช่อง 1: 5/6 = 0.83 · ช่อง 1–3: 6/6 = 1.00
        </T>
      ) : null}
    </svg>
  );
}

/** What a slot pays: 1/rank, and the sum over the six questions. */
const POINTS = [
  { label: 'ช่อง 1', value: '1/1 = 1.00' },
  { label: 'ช่อง 2', value: '1/2 = 0.50' },
  { label: 'ช่อง 3', value: '1/3 = 0.33' },
  { label: 'ไม่เจอ', value: '0' },
];
const WRONG = [
  { label: 'index 0', value: '1/0 = ∞' },
  { label: 'index 1', value: '1/1 = 1' },
];

export function Points({ step }: { step: 'table' | 'sum' | 'mean' | 'danger' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const rows = step === 'danger' ? WRONG : POINTS;
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 310"
      role="img"
      aria-label="แต้มของแต่ละช่อง 1 ส่วนอันดับ ผลรวมของทั้งกระดาษ และค่าที่ได้หลังหาร"
      fontFamily="var(--rs-font)"
    >
      {rows.map((row, index) => {
        const y = 20 + index * 44;
        return (
          <g key={row.label}>
            <SketchRect
              seedKey={`pt/row/${index}`}
              x={16}
              y={y}
              w={428}
              h={36}
              rounded
              stroke={step === 'danger' ? danger : INK}
              strokeWidth={step === 'danger' ? 1.6 : 1.2}
            />
            <T x={120} y={y + 18} size={17} fill={step === 'danger' ? danger : INK}>
              {row.label}
            </T>
            <T x={290} y={y + 18} size={17} mono fill={step === 'danger' ? danger : INK} weight={600}>
              {row.value}
            </T>
          </g>
        );
      })}

      {step === 'sum' || step === 'mean' ? (
        <T x={230} y={232} size={18} mono weight={600}>
          0.50 + 1.00 × 5 = 5.5
        </T>
      ) : null}

      {step === 'mean' ? (
        <g>
          <T x={230} y={272} size={20} mono fill={accent} weight={700}>
            5.5 ÷ 6 = 0.92
          </T>
        </g>
      ) : null}
    </svg>
  );
}

/** The seven cards of the shelf: two of them are in no question of the key. */
export function Shelf() {
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 220"
      role="img"
      aria-label="การ์ดเจ็ดใบ การ์ด 4 และ 7 ไม่มีคำถามไหนในเฉลยถามถึง"
      fontFamily="var(--rs-font)"
    >
      <T x={230} y={20} size={16} fill={MUTED}>
        การ์ด 7 ใบ
      </T>
      {Array.from({ length: 7 }, (_, index) => {
        const card = index + 1;
        const asked = card !== 4 && card !== 7;
        const x = 16 + index * 62;
        return (
          <g key={`sh/${card}`}>
            <SketchRect
              seedKey={`sh/card/${card}`}
              x={x}
              y={44}
              w={46}
              h={58}
              rounded
              stroke={asked ? INK : MUTED}
              strokeWidth={asked ? 1.6 : 1.4}
              dashed={!asked}
            />
            <T x={x + 23} y={73} size={18} fill={asked ? INK : MUTED} weight={asked ? undefined : 600}>
              {card}
            </T>
          </g>
        );
      })}
      <T x={230} y={140} size={17}>
        ไม่มีใครถาม: 4, 7
      </T>
    </svg>
  );
}
