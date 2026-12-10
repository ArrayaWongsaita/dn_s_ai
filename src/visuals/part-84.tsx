// Part 84's drawings: the waiter (agent) we build, the bag the harness brings with it,
// the same question asked to two waiters, and the two settings createDeepAgent fills in
// for us. Every tool name and count here is one the lesson or this Part's probes really
// printed (2026-12-04): the bag's 7 + 1 cards are the "8 ใบ" of `tools: []`, and
// messages 2 / 6 are the two runs' `messages:` lines.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchPath, SketchRect, roleColour } from '../components';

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

function Svg({ label, h = 300, children }: { label: string; h?: number; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox={`0 0 440 ${h}`} role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

/* ------------------------------------------------------------------ Waiter */

export type WaiterStep = 'plain' | 'bag';
export type WaiterMark = 'three' | 'kit' | 'loop';

/**
 * The three fields we fill, the waiter, the kitchen with the loop, and — from `bag` on —
 * the bag the harness hangs on the waiter. The bag is drawn only from its step, in the
 * place it keeps on every slide, so the picture grows instead of jumping.
 */
export function Waiter({
  step,
  highlight,
  emptyTools = false,
}: {
  step: WaiterStep;
  highlight?: WaiterMark;
  /** The mistake: the `tools` field is `[]`, yet the bag is still on the waiter. */
  emptyTools?: boolean;
}) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const bag = step === 'bag';
  const litThree = highlight === 'three';
  const litKit = highlight === 'kit';
  const litLoop = highlight === 'loop';
  return (
    <Svg label="สามช่องที่เราเขียน (model, tools, systemPrompt) ส่งให้ agent ซึ่งวนกับครัว llm; กระเป๋าที่ harness ให้มาแขวนอยู่กับ agent">
      {/* the three fields we pass */}
      <SketchRect
        seedKey="w/left"
        x={8}
        y={40}
        w={148}
        h={176}
        rounded
        stroke={litThree ? accent : INK}
        strokeWidth={litThree ? 2.8 : 1.6}
        fill={litThree ? accent : undefined}
      />
      <T x={82} y={66} weight={600}>
        สร้าง agent
      </T>
      <T x={24} y={100} anchor="start">
        model
      </T>
      <T x={24} y={128} anchor="start">
        tools
      </T>
      <T x={38} y={154} anchor="start" size={16} mono fill={emptyTools ? red : MUTED}>
        {emptyTools ? '[]' : 'calculate'}
      </T>
      <T x={24} y={186} anchor="start">
        systemPrompt
      </T>

      <SketchArrow seedKey="w/a1" x1={158} y1={92} x2={172} y2={92} stroke={INK} strokeWidth={1.6} />

      {/* the waiter */}
      <SketchRect seedKey="w/agent" x={174} y={60} w={132} h={60} rounded stroke={INK} strokeWidth={1.9} />
      <T x={240} y={90} size={18} weight={600}>
        agent
      </T>

      <SketchArrow seedKey="w/a2" x1={308} y1={90} x2={330} y2={90} stroke={INK} strokeWidth={1.6} />

      {/* the kitchen */}
      <SketchRect seedKey="w/kitchen" x={332} y={60} w={100} h={60} rounded stroke={INK} strokeWidth={1.9} />
      <T x={382} y={90}>
        ครัว llm
      </T>

      {/* the loop both agents run */}
      <SketchPath
        seedKey="w/loop"
        d="M 210 56 Q 282 20 360 56"
        stroke={litLoop ? accent : INK}
        strokeWidth={litLoop ? 2.6 : 1.6}
        dashed
      />
      <T x={285} y={16} fill={litLoop ? accent : MUTED} weight={litLoop ? 600 : undefined}>
        ลูปเดิม
      </T>

      {/* the bag the harness brings: there from the `bag` step on */}
      {bag ? (
        <>
          <SketchLine seedKey="w/strap" x1={240} y1={121} x2={240} y2={139} stroke={INK} strokeWidth={1.6} />
          <SketchRect
            seedKey="w/bag"
            x={174}
            y={140}
            w={132}
            h={96}
            rounded
            stroke={emptyTools ? red : litKit ? accent : INK}
            strokeWidth={emptyTools || litKit ? 2.8 : 1.8}
            fill={litKit && !emptyTools ? accent : undefined}
          />
          <T x={240} y={168} size={17} weight={600}>
            กระเป๋า
          </T>
          <T x={240} y={197} fill={emptyTools ? red : MUTED}>
            บัตร 8 ใบ
          </T>
        </>
      ) : null}
    </Svg>
  );
}

/* ------------------------------------------------------------------ Bag */

export type BagMark = 'all' | 'files' | 'task' | 'notes';

const BAG_ROWS: { id: BagMark; label: string; right: string; y: number }[] = [
  { id: 'files', label: 'กระดานจด', right: '7 บัตร', y: 54 },
  { id: 'task', label: 'ผู้ช่วย', right: 'task', y: 132 },
  { id: 'notes', label: 'โน้ตสรุป', right: 'middleware', y: 210 },
];

/** The bag opened: the three groups of cards and helpers inside it. */
export function Bag({ highlight }: { highlight?: BagMark }) {
  const accent = roleColour('accent');
  const lit = (id: BagMark) => highlight === 'all' || highlight === id;
  return (
    <Svg label="กระเป๋าของ deep agent แบ่งสามกลุ่ม: กระดานจด 7 บัตร, ผู้ช่วย task, โน้ตสรุป middleware">
      <T x={220} y={20} size={18} weight={600}>
        กระเป๋า
      </T>
      <SketchRect seedKey="b/outer" x={14} y={38} w={412} h={250} rounded stroke={INK} strokeWidth={1.8} />
      {BAG_ROWS.map((row) => (
        <g key={row.id}>
          <SketchRect
            seedKey={`b/row/${row.id}`}
            x={28}
            y={row.y}
            w={384}
            h={70}
            rounded
            stroke={lit(row.id) ? accent : INK}
            strokeWidth={lit(row.id) ? 2.8 : 1.5}
            fill={lit(row.id) ? accent : undefined}
          />
          <T x={44} y={row.y + 35} anchor="start" size={17} weight={600}>
            {row.label}
          </T>
          <T x={396} y={row.y + 35} anchor="end" mono fill={lit(row.id) ? INK : MUTED}>
            {row.right}
          </T>
        </g>
      ))}
    </Svg>
  );
}

/* ------------------------------------------------------------------ TwoLanes */

export type TwoLanesStep = 'ask' | 'answer';

/**
 * One question, two waiters: the plain agent (one card) and the deep agent (a bag with
 * file cards). `answer` adds what each run printed: 2 messages against 6.
 */
export function TwoLanes({ step }: { step: TwoLanesStep }) {
  const muted = MUTED;
  const answered = step === 'answer';
  return (
    <Svg h={330} label="คำถามเดียวกันถามสอง agent: createAgent ได้ 2 ใบ ตอบว่าทำไม่ได้; createDeepAgent ได้ 6 ใบ เขียนแล้วอ่านคืน">
      <SketchRect seedKey="t/q" x={90} y={8} w={260} h={52} rounded stroke={INK} strokeWidth={1.8} />
      <T x={220} y={34}>
        จดโน้ตลง /notes.md
      </T>

      {/* fork down to both waiters */}
      <SketchLine seedKey="t/fork" x1={220} y1={62} x2={220} y2={74} stroke={INK} strokeWidth={1.6} />
      <SketchLine seedKey="t/bar" x1={110} y1={74} x2={330} y2={74} stroke={INK} strokeWidth={1.6} />
      <SketchArrow seedKey="t/al" x1={110} y1={74} x2={110} y2={86} stroke={INK} strokeWidth={1.6} />
      <SketchArrow seedKey="t/ar" x1={330} y1={74} x2={330} y2={86} stroke={INK} strokeWidth={1.6} />

      {/* left lane: the plain agent */}
      <SketchRect seedKey="t/plain" x={20} y={88} w={180} h={64} rounded stroke={INK} strokeWidth={1.8} />
      <T x={110} y={120} mono>
        createAgent
      </T>
      <SketchLine seedKey="t/l1" x1={110} y1={152} x2={110} y2={164} stroke={INK} strokeWidth={1.6} />
      <SketchRect seedKey="t/card" x={45} y={166} w={130} h={48} rounded stroke={INK} strokeWidth={1.5} />
      <T x={110} y={190} mono>
        calculate
      </T>

      {/* right lane: the deep agent and its file cards */}
      <SketchRect seedKey="t/deep" x={240} y={88} w={180} h={64} rounded stroke={INK} strokeWidth={1.8} />
      <T x={330} y={120} mono>
        createDeepAgent
      </T>
      <SketchLine seedKey="t/r1" x1={330} y1={152} x2={330} y2={164} stroke={INK} strokeWidth={1.6} />
      <SketchRect seedKey="t/bag" x={255} y={166} w={150} h={74} rounded stroke={INK} strokeWidth={1.5} />
      <T x={330} y={190} mono>
        write_file
      </T>
      <T x={330} y={216} mono>
        read_file
      </T>

      {/* what each run printed */}
      {answered ? (
        <>
          <T x={110} y={270} mono weight={600}>
            messages: 2
          </T>
          <T x={110} y={298} fill={muted}>
            ตอบว่าทำไม่ได้
          </T>
          <T x={330} y={270} mono weight={600}>
            messages: 6
          </T>
          <T x={330} y={298} fill={muted}>
            เขียนแล้วอ่านคืน
          </T>
        </>
      ) : null}
    </Svg>
  );
}

/* ------------------------------------------------------------------ Defaults */

export type DefaultMark = 'model' | 'planning' | 'both';

const CARDS = [
  { id: 'model' as const, x: 14, head: 'model', value: 'Anthropic', note: ['ไม่ได้ติดตั้ง', 'ในโปรเจกต์'] },
  { id: 'planning' as const, x: 230, head: 'write_todos', value: 'ไม่มี', note: ['ต้องเพิ่มเอง', 'ด้วย middleware'] },
];

/** The two defaults of deepagents 1.17.1: the model it picks, and the planner it leaves out. */
export function Defaults({ highlight, danger = false }: { highlight?: DefaultMark; danger?: boolean }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  return (
    <Svg label="ค่าเริ่มต้นสองข้อ: ไม่ส่ง model ได้ Anthropic ซึ่งยังไม่ได้ติดตั้ง และไม่มี write_todos ต้องเพิ่ม middleware เอง">
      {CARDS.map((card) => {
        const lit = highlight === 'both' || highlight === card.id;
        const bad = danger && card.id === 'planning';
        const stroke = bad ? red : lit ? accent : INK;
        const value = bad ? red : INK;
        return (
          <g key={card.id}>
            <SketchRect
              seedKey={`d/${card.id}`}
              x={card.x}
              y={24}
              w={196}
              h={200}
              rounded
              stroke={stroke}
              strokeWidth={lit || bad ? 2.8 : 1.7}
              fill={lit ? accent : bad ? red : undefined}
            />
            <T x={card.x + 20} y={54} anchor="start" mono fill={MUTED}>
              {card.head}
            </T>
            <T x={card.x + 20} y={96} anchor="start" size={18} weight={600} fill={value}>
              {card.value}
            </T>
            <T x={card.x + 20} y={140} anchor="start" fill={bad ? red : MUTED}>
              {card.note[0]}
            </T>
            <T x={card.x + 20} y={168} anchor="start" fill={bad ? red : MUTED}>
              {card.note[1]}
            </T>
          </g>
        );
      })}
    </Svg>
  );
}
