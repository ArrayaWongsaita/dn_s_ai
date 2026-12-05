// Part 15's drawings: the waiter that owns the whole order (AgentDesk), and the four
// messages that come back from one invoke (SlipTrace).
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchRect, roleColour } from '../components';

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
  const { x, y, children, size = 18, fill = INK, anchor = 'middle', weight, mono } = props;
  // A 480-wide viewBox shrinks to about 360 px on a phone, so 16 px reads at 12 px.
  // Draw everything a little larger to keep the smallest label above the check page's 12 px.
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size * 1.16} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

export type DeskStep = 'manual' | 'agent' | 'loop' | 'config' | 'limit';
export type DeskMark = 'labels' | 'model' | 'tools' | 'prompt' | 'loop';

const CARD_ROWS: { id: DeskMark; label: string; value: string; y: number }[] = [
  { id: 'model', label: 'model', value: 'llm · ChatOpenAI', y: 84 },
  { id: 'tools', label: 'tools', value: '[calculateTool]', y: 150 },
  { id: 'prompt', label: 'systemPrompt', value: '"เรียก calculate เสมอ"', y: 216 },
];

// The restaurant floor: code on the left, the agent harness around the waiter, the kitchen,
// and the tool counter. `manual` shows our code holding the two loops; `agent` moves the
// inner loop inside the harness; `loop` traces one order; `config` zooms into the harness.
export function AgentDesk({ step, highlight }: { step: DeskStep; highlight?: DeskMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const muted = MUTED;

  if (step === 'config') {
    const named = highlight === 'labels';
    return (
      <Svg w={480} h={310} label="agent หนึ่งตัวมีสามค่า model tools systemPrompt">
        <T x={40} y={32} anchor="start" size={18} weight={700} fill={named ? accent : INK}>
          {named ? 'createAgent' : 'agent'}
        </T>
        {named ? <T x={440} y={32} anchor="end" size={17} fill={accent} weight={600}>3 ค่า</T> : null}
        <SketchRect seedKey="ad/card" x={40} y={48} w={400} h={242} rounded stroke={INK} strokeWidth={2} />
        {CARD_ROWS.map((row) => {
          const lit = highlight === row.id;
          return (
            <g key={row.id}>
              <SketchRect
                seedKey={`ad/card/${row.id}`}
                x={50}
                y={row.y}
                w={380}
                h={58}
                rounded
                stroke={lit ? accent : MUTED}
                strokeWidth={lit ? 2.8 : 1}
                fill={lit ? accent : undefined}
              />
              <T x={66} y={row.y + 17} anchor="start" mono size={16} fill={lit ? INK : roleColour('secondary')} weight={700}>
                {row.label}
              </T>
              <T x={66} y={row.y + 43} anchor="start" mono={row.id !== 'prompt'} size={17} weight={lit ? 600 : undefined}>
                {row.value}
              </T>
            </g>
          );
        })}
      </Svg>
    );
  }

  if (step === 'limit') {
    return (
      <Svg w={480} h={300} label="Part 5 ตั้ง MAX_ROUNDS 5 เอง ส่วน agent ใช้ recursionLimit 25 ขั้น">
        <SketchRect seedKey="ad/lim-l" x={24} y={54} w={200} h={190} rounded stroke={MUTED} strokeWidth={1.8} dashed />
        <T x={124} y={84} size={18} weight={700} fill={MUTED}>Part 5</T>
        <T x={124} y={120} mono size={17} fill={MUTED}>MAX_ROUNDS</T>
        <T x={124} y={174} size={40} weight={700} fill={MUTED}>5</T>
        <T x={124} y={218} size={16} fill={MUTED}>วิ่งไม่เกิน 5 เที่ยว</T>

        <SketchRect seedKey="ad/lim-r" x={256} y={54} w={200} h={190} rounded stroke={accent} strokeWidth={2.8} fill={accent} />
        <T x={356} y={84} size={18} weight={700}>Part 15</T>
        <T x={356} y={120} mono size={17}>recursionLimit</T>
        <T x={356} y={174} size={40} weight={700}>25</T>
        <T x={356} y={218} size={16}>ขั้น</T>
      </Svg>
    );
  }

  const isManual = step === 'manual';
  const isAgent = step === 'agent' || step === 'loop';
  const lit = step === 'loop';
  const loopColour = lit ? accent : INK;
  const badge = isManual ? accent : accent;

  return (
    <Svg w={480} h={320} label="agent คือพนักงานที่ถือออเดอร์ทั้งใบ วนระหว่างครัวกับเคาน์เตอร์ tool จนได้คำตอบ">
      {/* outer CLI loop: the code asks the next question */}
      <SketchEllipse seedKey="ad/cli" cx={64} cy={161} w={104} h={92} stroke={isManual ? badge : muted} strokeWidth={isManual ? 2.4 : 1.4} dashed />
      <T x={64} y={228} size={16} fill={isManual ? accent : lit ? accent : muted} weight={isManual || lit ? 600 : undefined}>
        {isManual ? 'โค้ดสั่งเอง' : lit ? '5,535' : 'ลูปนอก'}
      </T>
      {lit ? <T x={64} y={106} size={16} fill={accent} weight={600}>123 × 45</T> : null}

      <SketchRect seedKey="ad/code" x={20} y={128} w={88} h={66} rounded stroke={INK} strokeWidth={1.6} />
      <T x={64} y={151} size={17} weight={600}>โค้ดเรา</T>
      <T x={64} y={175} size={16} fill={MUTED}>CLI</T>

      {/* the harness: model, waiter and tools live inside it */}
      <T x={296} y={30} size={18} weight={700} fill={isAgent ? accent : muted}>
        {isManual ? 'ลูปใน' : 'agent'}
      </T>
      <SketchRect
        seedKey="ad/harness"
        x={124}
        y={48}
        w={344}
        h={252}
        rounded
        stroke={isAgent ? accent : muted}
        strokeWidth={isAgent ? 2.8 : 1.4}
        dashed={isManual}
      />

      <SketchRect seedKey="ad/waiter" x={140} y={96} w={112} h={92} rounded stroke={INK} strokeWidth={1.6} />
      <T x={196} y={122} size={17} weight={600}>LangChain</T>
      <T x={196} y={150} size={16} fill={MUTED}>พนักงาน</T>

      <SketchRect seedKey="ad/kitchen" x={368} y={96} w={88} h={92} rounded stroke={INK} strokeWidth={1.6} />
      <T x={412} y={122} size={17} weight={600}>ครัว</T>
      <T x={412} y={150} size={16} fill={MUTED}>llm</T>

      <SketchRect seedKey="ad/tool" x={180} y={244} w={132} h={46} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.6 : 1.6} />
      <T x={246} y={lit ? 257 : 267} size={lit ? 16 : 17} weight={600}>calculate</T>
      {lit ? <T x={246} y={278} size={16} fill={accent} weight={700}>5535</T> : null}

      {/* code → waiter: the order goes in once */}
      <SketchArrow seedKey="ad/a1" x1={112} y1={144} x2={136} y2={144} stroke={lit ? accent : INK} strokeWidth={lit ? 2.3 : 1.6} />

      {/* waiter → kitchen: invoke */}
      <SketchArrow seedKey="ad/a2" x1={256} y1={130} x2={364} y2={130} stroke={loopColour} strokeWidth={lit ? 2.3 : 1.6} />
      <T x={310} y={112} size={16} fill={lit ? accent : MUTED}>invoke</T>

      {/* kitchen → waiter: tool_calls */}
      <SketchArrow seedKey="ad/a3" x1={364} y1={158} x2={260} y2={158} stroke={loopColour} strokeWidth={lit ? 2.3 : 1.6} dashed={!lit} />
      <T x={312} y={178} size={16} fill={lit ? accent : MUTED}>tool_calls</T>

      {/* waiter → tool counter: the request */}
      <SketchArrow seedKey="ad/a4" x1={210} y1={192} x2={210} y2={240} stroke={lit ? accent : INK} strokeWidth={lit ? 2.3 : 1.6} />

      {/* tool counter → waiter: the delivery slip */}
      <SketchArrow seedKey="ad/a5" x1={282} y1={240} x2={282} y2={196} stroke={lit ? accent : INK} strokeWidth={lit ? 2.3 : 1.6} />

      {/* waiter → code: the answer */}
      <SketchArrow seedKey="ad/a6" x1={140} y1={180} x2={114} y2={180} stroke={lit ? accent : INK} strokeWidth={lit ? 2.3 : 1.6} />
    </Svg>
  );
}

export type TraceStep = 'state' | 'order' | 'trace' | 'final' | 'wrongContent' | 'wrongFirst' | 'wrongInput';

// The result of one invoke: four messages in a state, or the input object that starts it.
export function SlipTrace({ step }: { step: TraceStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const primary = roleColour('primary');
  const success = roleColour('success');
  const secondary = roleColour('secondary');

  if (step === 'order') {
    return (
      <Svg w={480} h={300} label="agent.invoke รับ object ที่มี key messages ข้างในเป็น HumanMessage">
        <SketchRect seedKey="st/order" x={20} y={58} w={280} h={148} rounded stroke={INK} strokeWidth={1.8} />
        <T x={36} y={82} anchor="start" mono size={17} weight={700}>{'{ messages }'}</T>
        <SketchRect seedKey="st/order-in" x={40} y={104} w={240} h={62} rounded stroke={primary} strokeWidth={2.2} fill={primary} />
        <T x={56} y={126} anchor="start" mono size={16} fill={primary} weight={700}>HumanMessage</T>
        <T x={56} y={150} anchor="start" size={16}>123 * 45 เท่ากับเท่าไร</T>
        <SketchArrow seedKey="st/order-a" x1={302} y1={134} x2={342} y2={134} stroke={INK} strokeWidth={1.8} />
        <SketchRect seedKey="st/order-agent" x={346} y={104} w={114} h={62} rounded stroke={INK} strokeWidth={1.6} />
        <T x={403} y={126} size={17} weight={600}>agent</T>
        <T x={403} y={150} size={16} fill={MUTED}>invoke</T>
      </Svg>
    );
  }

  if (step === 'wrongInput') {
    return (
      <Svg w={480} h={300} label="ส่ง string เข้า agent.invoke โดยไม่มี key messages จึงถูกปฏิเสธ">
        <SketchRect seedKey="st/wrong-in" x={24} y={86} w={212} h={64} rounded stroke={danger} strokeWidth={2.6} fill={danger} />
        <T x={130} y={110} size={17} fill={danger} weight={700}>string</T>
        <T x={130} y={134} size={16} fill={danger}>"123 * 45"</T>
        <T x={252} y={118} size={34} fill={danger} weight={700}>✗</T>
        <SketchArrow seedKey="st/wrong-a" x1={282} y1={118} x2={344} y2={118} stroke={danger} strokeWidth={2} dashed />
        <SketchRect seedKey="st/wrong-agent" x={348} y={90} w={112} h={56} rounded stroke={MUTED} strokeWidth={1.6} dashed />
        <T x={404} y={110} size={17} fill={MUTED}>agent</T>
        <T x={404} y={134} size={16} fill={MUTED}>invoke</T>
        <T x={240} y={214} size={17} fill={danger} weight={600}>ต้องเป็น object ที่มี messages</T>
      </Svg>
    );
  }

  const rows = [
    { type: 'human', colour: primary, line1: '123 * 45 เท่ากับเท่าไร', line2: null as string | null },
    { type: 'AIMessage', colour: success, line1: 'tool_calls: calculate', line2: "text: ''" },
    { type: 'ToolMessage', colour: secondary, line1: 'calculate', line2: '{… "result": 5535}' },
    { type: 'AIMessage', colour: success, line1: '123 × 45 = 5,535', line2: null as string | null },
  ];
  const wrong = step === 'wrongContent' || step === 'wrongFirst';

  return (
    <Svg w={480} h={322} label="result.messages สี่ใบ: human, AIMessage ที่ขอ tool, ToolMessage และ AIMessage คำตอบ">
      <SketchRect seedKey="st/frame" x={16} y={26} w={448} h={282} rounded stroke={wrong ? danger : INK} strokeWidth={wrong ? 2.6 : 1.8} />
      <T x={32} y={48} anchor="start" mono size={17} weight={700}>state</T>
      <T x={94} y={48} anchor="start" mono size={17} fill={MUTED}>{'{ messages }'}</T>
      {step === 'state' || step === 'wrongContent' ? (
        <T x={448} y={48} anchor="end" size={16} fill={danger} weight={600}>
          {step === 'wrongContent' ? 'content: undefined' : 'content ✗'}
        </T>
      ) : null}

      {rows.map((row, index) => {
        const y = 66 + index * 58;
        const bad = step === 'wrongFirst' && index === 0;
        const last = (step === 'final' || step === 'wrongFirst') && index === 3;
        return (
          <g key={row.type + index}>
            <SketchRect
              seedKey={`st/row/${index}`}
              x={28}
              y={y}
              w={424}
              h={50}
              rounded
              stroke={bad || last ? (bad ? danger : accent) : MUTED}
              strokeWidth={bad || last ? 2.6 : 1.1}
              fill={bad ? danger : last ? accent : undefined}
            />
            <T x={40} y={y + 16} anchor="start" mono size={16} fill={row.colour} weight={700}>{row.type}</T>
            <T x={172} y={y + 16} anchor="start" size={16} weight={bad || last ? 600 : undefined} fill={bad ? danger : INK}>
              {bad ? 'หยิบใบนี้มาเป็นคำตอบ' : row.line1}
            </T>
            {row.line2 && !bad ? (
              <T x={172} y={y + 38} anchor="start" mono size={16} fill={MUTED}>{row.line2}</T>
            ) : null}
            {step === 'final' && index === 0 ? (
              <T x={440} y={y + 16} anchor="end" size={16} fill={MUTED}>คำถาม</T>
            ) : null}
            {last ? (
              <T x={440} y={y + 16} anchor="end" size={16} fill={accent} weight={700}>คำตอบ</T>
            ) : null}
          </g>
        );
      })}
    </Svg>
  );
}

// Stack: steps one under the other, each joined to the next by an arrow down.
export function Stack({ steps, highlight }: { steps: string[]; highlight?: number }) {
  const W = 380;
  const BOX = 46;
  const GAP = 22;
  const H = 20 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <Svg w={W} h={H} label={steps.join(' → ')}>
      {steps.map((step, index) => {
        const y = 10 + index * (BOX + GAP);
        const on = highlight === index;
        return (
          <g key={index}>
            <SketchRect seedKey={`stk/${index}`} x={36} y={y} w={W - 72} h={BOX} rounded stroke={on ? accent : INK} strokeWidth={on ? 2.8 : 1.6} fill={on ? accent : undefined} />
            <T x={W / 2} y={y + BOX / 2} size={17} weight={on ? 600 : undefined}>
              {step}
            </T>
            {index < steps.length - 1 ? <SketchArrow seedKey={`stk/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.8} /> : null}
          </g>
        );
      })}
    </Svg>
  );
}
