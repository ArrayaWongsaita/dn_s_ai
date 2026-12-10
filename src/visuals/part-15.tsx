// Part 15's drawings: the desk where the inner loop moves inside the agent (AgentDesk), the card of
// three values a new agent needs (AgentCard), the messages one invoke brings back (SlipTrace), and
// the two ceilings on the loop (Ceiling).
import type { ReactNode } from 'react';
import { SketchArrow, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Svg({ w, h, label, children }: { w: number; h: number; label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight, mono } = props;
  // A 480-wide drawing shrinks to about 360 px on a phone, so 16 reads at about 12 px there.
  // Nothing here goes below 16: 15 would be reported as too small to read on a phone.
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size * 1.16} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

// ---------------------------------------------------------------------------------------------
// AgentDesk: our code on the left, the waiter (LangChain), the kitchen (llm) and the tool counter
// on the right. `manual` leaves the inner loop in our code (dashed frame, accent arrows); `agent`
// moves that same frame into the agent; `loop` traces one order from question to answer.

export type DeskStep = 'manual' | 'agent' | 'loop';

export function AgentDesk({ step }: { step: DeskStep }) {
  const accent = roleColour('accent');
  const owned = step !== 'manual';
  const tracing = step === 'loop';
  const frame = owned ? accent : MUTED;
  const loop = tracing || !owned ? accent : INK;
  const code = owned ? INK : accent;
  const flow = tracing ? accent : INK;

  return (
    <Svg w={480} h={330} label="ลูปในย้ายจากโค้ดเราเข้าไปอยู่ในกรอบ agent: โค้ดเรียก invoke ครั้งเดียว agent วนระหว่างครัว llm กับ calculate จนได้คำตอบ">
      {/* our code */}
      <SketchRect seedKey="ad/code" x={12} y={124} w={88} h={72} rounded stroke={code} strokeWidth={owned ? 1.8 : 2.6} />
      <T x={56} y={150} size={16} weight={700}>โค้ดเรา</T>
      <T x={56} y={176} size={15} fill={MUTED}>CLI</T>
      <T x={62} y={228} size={15} fill={accent} weight={700}>
        {step === 'manual' ? 'เขียนลูปเอง' : tracing ? '5,535' : 'เรียกครั้งเดียว'}
      </T>
      {tracing ? <T x={62} y={104} size={15} fill={accent} weight={700}>123 × 45</T> : null}

      {/* the frame that owns the inner loop */}
      <SketchRect seedKey="ad/frame" x={150} y={44} w={318} h={266} rounded stroke={frame} strokeWidth={owned ? 2.8 : 1.8} dashed={!owned} />
      <T x={309} y={24} size={16} weight={700} fill={accent}>
        {owned ? 'agent' : 'ลูปใน: เราเขียนเอง'}
      </T>

      {/* waiter, kitchen, tool counter */}
      <SketchRect seedKey="ad/waiter" x={164} y={86} w={116} h={74} rounded stroke={INK} strokeWidth={1.8} />
      <T x={222} y={112} size={16} weight={700}>LangChain</T>
      <T x={222} y={138} size={15} fill={MUTED}>พนักงาน</T>

      <SketchRect seedKey="ad/kitchen" x={360} y={86} w={92} h={74} rounded stroke={INK} strokeWidth={1.8} />
      <T x={406} y={112} size={16} weight={700}>ครัว</T>
      <T x={406} y={138} size={15} fill={MUTED}>llm</T>

      <SketchRect seedKey="ad/tool" x={180} y={252} w={136} h={48} rounded stroke={INK} strokeWidth={1.8} />
      <T x={248} y={276} size={16} weight={700}>calculate</T>

      {/* code → frame and frame → code */}
      <SketchArrow seedKey="ad/in" x1={104} y1={148} x2={158} y2={148} stroke={flow} strokeWidth={tracing ? 2.4 : 1.8} />
      <SketchArrow seedKey="ad/out" x1={158} y1={180} x2={104} y2={180} stroke={flow} strokeWidth={tracing ? 2.4 : 1.8} />

      {/* the loop inside: invoke, tool_calls, the tool run, the ToolMessage */}
      <SketchArrow seedKey="ad/invoke" x1={284} y1={112} x2={354} y2={112} stroke={loop} strokeWidth={tracing ? 2.4 : 1.8} />
      <T x={319} y={94} size={15} fill={loop}>invoke</T>
      <SketchArrow seedKey="ad/calls" x1={354} y1={140} x2={286} y2={140} stroke={loop} strokeWidth={tracing ? 2.4 : 1.8} />
      <T x={320} y={158} size={15} fill={loop}>tool_calls</T>
      <SketchArrow seedKey="ad/run" x1={196} y1={162} x2={196} y2={246} stroke={loop} strokeWidth={tracing ? 2.4 : 1.8} />
      <T x={204} y={200} size={15} fill={loop} anchor="start">tool.invoke</T>
      <SketchArrow seedKey="ad/return" x1={264} y1={246} x2={264} y2={166} stroke={loop} strokeWidth={tracing ? 2.4 : 1.8} />
      <T x={272} y={226} size={15} fill={loop} anchor="start">ToolMessage</T>
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// AgentCard: the three values createAgent takes, as the card of a new employee. `highlight` lights
// one row for a parts slide, or all three labels on the know slide.

export type CardMark = 'labels' | 'model' | 'tools' | 'prompt';

const CARD_ROWS: { id: CardMark; label: string; value: string; y: number }[] = [
  { id: 'model', label: 'model', value: 'llm · ChatOpenAI', y: 54 },
  { id: 'tools', label: 'tools', value: '[calculateTool]', y: 130 },
  { id: 'prompt', label: 'systemPrompt', value: '"…เรียก calculate เสมอ"', y: 206 },
];

export function AgentCard({ highlight }: { highlight?: CardMark }) {
  const accent = roleColour('accent');
  const all = highlight === 'labels';
  return (
    <Svg w={480} h={316} label="createAgent รับสามค่า: model tools systemPrompt">
      <T x={32} y={22} anchor="start" size={16} weight={700} fill={all ? accent : INK}>createAgent</T>
      <T x={448} y={22} anchor="end" size={15} fill={accent} weight={700}>3 ค่า</T>
      <SketchRect seedKey="ad/card" x={32} y={40} w={416} h={252} rounded stroke={INK} strokeWidth={2} />
      {CARD_ROWS.map((row) => {
        const lit = all || highlight === row.id;
        return (
          <g key={row.id}>
            <SketchRect
              seedKey={`ad/card/${row.id}`}
              x={44}
              y={row.y}
              w={392}
              h={68}
              rounded
              stroke={lit ? accent : MUTED}
              strokeWidth={lit ? 2.6 : 1.2}
              fill={lit ? accent : undefined}
            />
            <T x={60} y={row.y + 18} anchor="start" mono size={15} fill={lit ? INK : MUTED} weight={700}>
              {row.label}
            </T>
            <T x={60} y={row.y + 50} anchor="start" mono={row.id !== 'prompt'} size={16} weight={lit ? 600 : undefined}>
              {row.value}
            </T>
          </g>
        );
      })}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// SlipTrace: what goes into one invoke and what comes back. `flow` shows the input object beside
// the state it returns; the other steps open the state and point at the one row a slide is about.

export type TraceStep = 'flow' | 'trace' | 'final' | 'wrongContent' | 'wrongFirst' | 'wrongInput';

const ROWS = [
  { type: 'human', colour: 'primary', line1: '123 * 45 เท่ากับเท่าไร', line2: null as string | null },
  { type: 'AIMessage', colour: 'success', line1: 'tool_calls: calculate', line2: "text: ''" },
  { type: 'ToolMessage', colour: 'neutral', line1: 'calculate', line2: '{… "result": 5535}' },
  { type: 'AIMessage', colour: 'success', line1: '123 × 45 = 5,535', line2: null as string | null },
];

export function SlipTrace({ step, highlight }: { step: TraceStep; highlight?: number }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const primary = roleColour('primary');

  if (step === 'flow') {
    return (
      <Svg w={480} h={340} label="invoke รับ object ที่มี key messages แล้วคืน state ที่เก็บ messages สี่ใบ">
        {/* the input object */}
        <SketchRect seedKey="st/in-card" x={16} y={64} w={174} h={144} rounded stroke={INK} strokeWidth={1.8} />
        <T x={30} y={86} anchor="start" mono size={16} weight={700}>{'{ messages }'}</T>
        <SketchRect seedKey="st/in-row" x={28} y={106} w={150} h={88} rounded stroke={primary} strokeWidth={2} fill={primary} />
        <T x={42} y={130} anchor="start" mono size={15} fill={primary} weight={700}>HumanMessage</T>
        <T x={42} y={164} anchor="start" size={15}>123 * 45 …</T>

        <SketchArrow seedKey="st/flow-arrow" x1={194} y1={136} x2={250} y2={136} stroke={INK} strokeWidth={1.8} />
        <T x={222} y={116} size={15} fill={MUTED}>invoke</T>

        {/* the state that comes back */}
        <SketchRect seedKey="st/flow-state" x={270} y={64} w={194} h={250} rounded stroke={INK} strokeWidth={1.8} />
        <T x={284} y={86} anchor="start" mono size={16} weight={700}>state</T>
        <T x={452} y={86} anchor="end" size={15} fill={danger} weight={700}>content ✗</T>
        <T x={284} y={108} anchor="start" mono size={15} fill={MUTED}>{'{ messages }'}</T>
        {ROWS.map((row, index) => {
          const y = 132 + index * 42;
          const colour = roleColour(row.colour);
          return (
            <g key={row.type + index}>
              <SketchRect seedKey={`st/flow-row/${index}`} x={280} y={y} w={174} h={36} rounded stroke={colour} strokeWidth={1.8} />
              <T x={292} y={y + 18} anchor="start" mono size={15} fill={colour} weight={700}>{row.type}</T>
            </g>
          );
        })}
      </Svg>
    );
  }

  if (step === 'wrongInput') {
    return (
      <Svg w={480} h={300} label="ส่ง string เข้า invoke โดยไม่มี key messages จึงถูกปฏิเสธ">
        <SketchRect seedKey="st/wrong-in" x={16} y={76} w={196} h={76} rounded stroke={danger} strokeWidth={2.8} fill={danger} />
        <T x={114} y={100} size={16} fill={danger} weight={700}>string</T>
        <T x={114} y={130} mono size={15} fill={danger}>"123 * 45"</T>
        <T x={240} y={112} size={30} fill={danger} weight={700}>✗</T>
        <SketchArrow seedKey="st/wrong-arrow" x1={272} y1={112} x2={330} y2={112} stroke={danger} strokeWidth={2.2} dashed />
        <SketchRect seedKey="st/wrong-agent" x={334} y={78} w={130} h={68} rounded stroke={MUTED} strokeWidth={1.8} dashed />
        <T x={399} y={102} size={16} fill={MUTED} weight={700}>agent</T>
        <T x={399} y={128} size={15} fill={MUTED}>invoke</T>
      </Svg>
    );
  }

  const wrongContent = step === 'wrongContent';
  const wrongFirst = step === 'wrongFirst';
  const final = step === 'final';

  return (
    <Svg w={480} h={344} label="result.messages สี่ใบ: human, AIMessage ที่ขอ tool, ToolMessage และ AIMessage คำตอบ">
      <SketchRect seedKey="st/frame" x={16} y={20} w={448} h={310} rounded stroke={wrongContent ? danger : INK} strokeWidth={wrongContent ? 2.6 : 1.8} />
      <T x={32} y={42} anchor="start" mono size={16} weight={700}>state</T>
      <T x={92} y={42} anchor="start" mono size={16} fill={MUTED}>{'{ messages }'}</T>
      {wrongContent ? (
        <T x={448} y={42} anchor="end" size={15} fill={danger} weight={700}>content: undefined</T>
      ) : (
        <T x={448} y={42} anchor="end" size={15} fill={MUTED}>4 ใบ</T>
      )}

      {ROWS.map((row, index) => {
        const y = 62 + index * 62;
        const bad = wrongFirst && index === 0;
        const last = (final || wrongFirst) && index === 3;
        const lit = highlight === index;
        const stroke = bad ? danger : lit || last ? accent : MUTED;
        const colour = roleColour(row.colour);
        return (
          <g key={row.type + index}>
            <SketchRect
              seedKey={`st/row/${index}`}
              x={28}
              y={y}
              w={424}
              h={60}
              rounded
              stroke={stroke}
              strokeWidth={bad || lit || last ? 2.6 : 1.1}
              fill={bad ? danger : lit || last ? accent : undefined}
            />
            <T x={40} y={bad || row.line2 ? y + 17 : y + 30} anchor="start" mono size={15} fill={colour} weight={700}>{row.type}</T>
            <T x={168} y={bad || row.line2 ? y + 17 : y + 30} anchor="start" size={15} weight={bad || lit || last ? 600 : undefined} fill={bad ? danger : INK}>
              {bad ? 'หยิบใบนี้มาเป็นคำตอบ' : row.line1}
            </T>
            {row.line2 && !bad ? (
              <T x={168} y={y + 47} anchor="start" mono size={15} fill={MUTED}>{row.line2}</T>
            ) : null}
            {final && index === 0 ? <T x={440} y={y + 30} anchor="end" size={15} fill={MUTED}>คำถาม</T> : null}
            {last ? <T x={440} y={y + 30} anchor="end" size={15} fill={accent} weight={700}>คำตอบ</T> : null}
          </g>
        );
      })}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Ceiling: the two limits on the loop, each in its own unit. Part 5's MAX_ROUNDS is a number we
// set; the agent's recursionLimit is its own default, counted in steps.

export function Ceiling() {
  const accent = roleColour('accent');
  return (
    <Svg w={480} h={286} label="Part 5 ตั้ง MAX_ROUNDS 5 เที่ยว; agent มี recursionLimit ค่าเริ่มต้น 25 ขั้น">
      <SketchRect seedKey="cl/left" x={20} y={40} w={200} h={206} rounded stroke={MUTED} strokeWidth={1.8} dashed />
      <T x={120} y={70} size={16} weight={700} fill={MUTED}>Part 5</T>
      <T x={120} y={106} mono size={15} fill={MUTED}>MAX_ROUNDS</T>
      <T x={120} y={164} size={30} weight={700} fill={MUTED}>5 เที่ยว</T>
      <T x={120} y={208} size={15} fill={MUTED}>เราตั้งเอง</T>

      <SketchRect seedKey="cl/right" x={260} y={40} w={200} h={206} rounded stroke={accent} strokeWidth={2.8} fill={accent} />
      <T x={360} y={70} size={16} weight={700}>Part 15</T>
      <T x={360} y={106} mono size={15}>recursionLimit</T>
      <T x={360} y={164} size={30} weight={700}>25 ขั้น</T>
      <T x={360} y={208} size={15}>ค่าเริ่มต้น</T>
    </Svg>
  );
}
