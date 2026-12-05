// Part 12's drawings: the tool card made from two halves (ToolBench), the bound model and its
// requisition slip (Binding), and the one-errand tool.invoke flow (Return).
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchRect, roleColour } from '../components';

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
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

function Badge({ seed, x, y, n }: { seed: string; x: number; y: number; n: number }) {
  return (
    <g>
      <SketchEllipse seedKey={seed} cx={x} cy={y} w={28} h={28} stroke={roleColour('primary')} strokeWidth={2} fill={roleColour('primary')} fillStyle="solid" fillOpacity={1} />
      <T x={x} y={y} size={17} fill="#ffffff" weight={700}>
        {n}
      </T>
    </g>
  );
}

// ---------------------------------------------------------------------------------------------
// ToolBench: two halves that must agree (split) and the one card tool() makes (card).

export type BenchStep = 'split' | 'card';
export type BenchMark = 'gap' | 'fn' | 'head' | 'schema';

const CARD_ROWS: { id: BenchMark; label: string; value: string; y: number }[] = [
  { id: 'fn', label: 'function', value: 'calculate', y: 52 },
  { id: 'head', label: 'name', value: 'calculate', y: 112 },
  { id: 'head', label: 'description', value: 'คำนวณเลขพื้นฐาน 2 จำนวน', y: 172 },
  { id: 'schema', label: 'schema', value: 'a, b: number · + - * /', y: 232 },
];

export function ToolBench({ step, highlight, numbers = false }: { step: BenchStep; highlight?: BenchMark; numbers?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');

  if (step === 'split') {
    const gap = highlight === 'gap';
    return (
      <Svg w={480} h={300} label="บัตรรายการที่ครัวอ่าน กับฟังก์ชันที่เรารัน แยกกันอยู่">
        <T x={36} y={22} anchor="start" size={18} weight={700}>
          บัตรรายการ (Part 4)
        </T>
        <SketchRect seedKey="tb/card" x={24} y={40} w={200} h={176} rounded stroke={INK} strokeWidth={1.8} />

        <T x={40} y={62} anchor="start" mono size={17} fill={roleColour('secondary')} weight={700}>name</T>
        <T x={40} y={84} anchor="start" mono size={17}>calculate</T>
        <SketchLine seedKey="tb/line1" x1={32} y1={100} x2={216} y2={100} stroke={MUTED} strokeWidth={1} />

        <T x={40} y={118} anchor="start" mono size={17} fill={roleColour('secondary')} weight={700}>description</T>
        <T x={40} y={140} anchor="start" size={17}>คำนวณเลข 2 จำนวน</T>
        <SketchLine seedKey="tb/line2" x1={32} y1={158} x2={216} y2={158} stroke={MUTED} strokeWidth={1} />

        <T x={40} y={176} anchor="start" mono size={17} fill={roleColour('secondary')} weight={700}>parameters</T>
        <T x={40} y={198} anchor="start" mono size={17}>a, b, operator</T>

        <T x={370} y={48} size={18} weight={700}>
          ฟังก์ชันของเรา
        </T>
        <SketchRect seedKey="tb/fn" x={276} y={66} w={188} h={122} rounded stroke={highlight === 'fn' ? accent : INK} strokeWidth={highlight === 'fn' ? 2.8 : 1.8} fill={highlight === 'fn' ? accent : undefined} />
        <T x={370} y={96} mono size={17} weight={600}>calculate(args)</T>
        <T x={370} y={126} mono size={17} fill={MUTED}>→</T>
        <T x={300} y={150} anchor="start" mono size={17}>{'{ expression,'}</T>
        <T x={300} y={172} anchor="start" mono size={17}>{'  result }'}</T>

        <SketchArrow seedKey="tb/a1" x1={230} y1={130} x2={270} y2={130} stroke={gap ? danger : MUTED} strokeWidth={gap ? 2.4 : 1.6} dashed />
        <SketchArrow seedKey="tb/a2" x1={270} y1={148} x2={230} y2={148} stroke={gap ? danger : MUTED} strokeWidth={gap ? 2.4 : 1.6} dashed />
        <T x={250} y={246} size={17} fill={gap ? danger : MUTED} weight={gap ? 600 : undefined}>
          {gap ? 'ต้องตรงกันเอง' : 'สองครึ่ง'}
        </T>
      </Svg>
    );
  }

  return (
    <Svg w={480} h={320} label="calculateTool หนึ่งใบ มี function, name, description และ schema">
      <T x={40} y={20} anchor="start" mono size={18} weight={700}>calculateTool</T>
      <T x={440} y={20} anchor="end" size={17} fill={MUTED}>StructuredTool</T>
      <SketchRect seedKey="tb/one" x={40} y={36} w={400} h={262} rounded stroke={INK} strokeWidth={2} />
      {CARD_ROWS.map((row, index) => {
        const lit = highlight === row.id;
        return (
          <g key={row.label}>
            <SketchRect
              seedKey={`tb/row/${index}`}
              x={48}
              y={row.y}
              w={384}
              h={58}
              rounded
              stroke={lit ? accent : MUTED}
              strokeWidth={lit ? 2.6 : 1}
              fill={lit ? accent : undefined}
              dashed={!lit}
            />
            <T x={62} y={row.y + 12} anchor="start" mono size={17} fill={roleColour('secondary')} weight={700}>{row.label}</T>
            <T x={62} y={row.y + 45} anchor="start" mono={index !== 2} size={17} weight={lit ? 600 : undefined}>{row.value}</T>
            {numbers ? <Badge seed={`tb/n/${index}`} x={26} y={row.y + 26} n={index + 1} /> : null}
          </g>
        );
      })}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Binding: our code → the LangChain waiter → the kitchen; what it carries, and the slip it returns.

export type BindStep = 'llm' | 'bound' | 'deck' | 'slip' | 'call';
export type BindMark = 'tools' | 'model' | 'args' | 'id';

export function Binding({ step, highlight, wrong }: { step: BindStep; highlight?: BindMark; wrong?: 'function' | 'auto' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const showCard = step !== 'llm';
  const label = step === 'llm' ? 'llm' : 'llmWithTools';

  const row = (y: number, name: string, value: string, lit = false, bad = false, valueX = 160) => (
    <g key={name}>
      <T x={32} y={y} anchor="start" mono size={17} fill={bad ? danger : lit ? accent : MUTED} weight={bad || lit ? 700 : undefined}>{name}</T>
      <T x={valueX} y={y} anchor="start" mono size={17} fill={bad ? danger : INK} weight={lit ? 600 : undefined}>{value}</T>
    </g>
  );

  return (
    <Svg w={480} h={330} label="โค้ดเราส่งใบสั่งให้พนักงาน LangChain ที่ถือบัตร tool แล้วครัวเขียนใบเบิกกลับมา">
      <T x={220} y={34} mono size={17} weight={700} fill={step === 'llm' ? MUTED : accent}>{label}</T>

      <SketchRect seedKey="bd/code" x={8} y={84} w={88} h={58} rounded stroke={INK} strokeWidth={1.6} />
      <T x={52} y={113} size={17}>โค้ดเรา</T>

      <SketchRect seedKey="bd/waiter" x={160} y={70} w={120} h={86} rounded stroke={highlight === 'model' ? accent : INK} strokeWidth={highlight === 'model' ? 2.8 : 1.8} fill={highlight === 'model' ? accent : undefined} />
      <T x={220} y={101} size={18} weight={600}>LangChain</T>
      <T x={220} y={127} size={17} fill={MUTED}>พนักงาน</T>

      <SketchRect seedKey="bd/card" x={286} y={48} w={104} h={30} rounded stroke={showCard ? (highlight === 'tools' ? accent : INK) : MUTED} strokeWidth={highlight === 'tools' ? 2.6 : 1.6} fill={highlight === 'tools' ? accent : undefined} dashed={!showCard} />
      <T x={338} y={63} mono size={17} fill={showCard ? INK : MUTED}>{showCard ? 'calculate' : '?'}</T>

      <SketchRect seedKey="bd/kitchen" x={384} y={84} w={88} h={58} rounded stroke={INK} strokeWidth={1.6} />
      <T x={428} y={113} size={17}>ครัว</T>

      <SketchArrow seedKey="bd/out" x1={96} y1={106} x2={156} y2={106} stroke={INK} strokeWidth={1.7} />
      <SketchArrow seedKey="bd/out2" x1={280} y1={106} x2={380} y2={106} stroke={INK} strokeWidth={1.7} />
      <SketchArrow seedKey="bd/back" x1={380} y1={136} x2={284} y2={136} stroke={MUTED} strokeWidth={1.5} dashed />

      {step === 'llm' ? <T x={240} y={210} size={18} fill={MUTED}>ยังไม่รู้จัก tool</T> : null}
      {step === 'bound' ? <T x={240} y={210} size={18} fill={MUTED}>ใช้ตัวนี้ตอน invoke</T> : null}

      {step === 'deck' ? (
        <>
          <SketchRect seedKey="bd/deck1" x={128} y={186} w={224} h={38} rounded stroke={accent} strokeWidth={2.6} fill={accent} />
          <T x={240} y={205} mono size={17} weight={600}>calculateTool</T>
          <T x={240} y={252} size={17} fill={MUTED}>array ใส่กี่ใบก็ได้</T>
          <T x={240} y={284} size={17} fill={MUTED}>ครัวเห็นทุกใบ</T>
        </>
      ) : null}

      {step === 'slip' ? (
        <>
          <SketchRect seedKey="bd/slip" x={20} y={166} w={440} h={148} rounded stroke={INK} strokeWidth={1.8} />
          <T x={32} y={184} anchor="start" mono size={17} weight={700}>tool_calls[0]</T>
          {wrong === 'function' ? (
            <>
              {row(212, 'function.name', 'undefined', false, true, 250)}
              {row(242, 'function.arguments', 'undefined', false, true, 250)}
              {row(272, 'id', 'call_6c5b…')}
              {row(300, 'type', "'tool_call'")}
            </>
          ) : (
            <>
              {row(212, 'name', 'calculate')}
              {row(242, 'args', '{ a: 123, b: 45, … }', highlight === 'args')}
              {row(272, 'id', 'call_6c5b…', highlight === 'id')}
              {row(300, 'type', "'tool_call'")}
            </>
          )}
        </>
      ) : null}

      {step === 'call' ? (
        <>
          <SketchRect seedKey="bd/call-slip" x={20} y={166} w={290} h={130} rounded stroke={INK} strokeWidth={1.8} />
          <T x={32} y={184} anchor="start" mono size={17} weight={700}>tool_calls[0]</T>
          {row(214, 'name', 'calculate', false, false, 110)}
          {row(244, 'args', '{ a: 123, b: 45 }', false, false, 110)}
          <T x={32} y={276} anchor="start" size={17} fill={MUTED}>ครัวเขียนใบเบิกแล้วรอ</T>
          <SketchRect seedKey="bd/empty" x={330} y={182} w={130} h={96} rounded stroke={danger} strokeWidth={2.4} fill={danger} />
          <T x={395} y={210} mono size={17} fill={danger} weight={700}>content: ""</T>
          <T x={395} y={244} size={17} fill={danger}>ไม่มีคำตอบ</T>
        </>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Return: one errand — the whole tool call goes in, the schema is checked, calculate runs,
// and a ToolMessage comes out. The last state shows we still turn the loop ourselves.

export type ReturnStep = 'slip' | 'invoke' | 'parts' | 'check' | 'run' | 'message' | 'args' | 'argsOnly' | 'limit';

export function Return({ step, numbers = false, mark }: { step: ReturnStep; numbers?: boolean; mark?: 'id' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const all = step === 'parts' || step === 'args' || step === 'argsOnly' || step === 'limit';
  const showCheck = step !== 'slip';
  const showRun = all || step === 'run' || step === 'message';
  const showMessage = all || step === 'message';
  const argsOnly = step === 'argsOnly';

  const station = (seed: string, x: number, y: number, w: number, h: number, lit: boolean, ghost: boolean, bad = false) => (
    <SketchRect
      seedKey={seed}
      x={x}
      y={y}
      w={w}
      h={h}
      rounded
      stroke={bad ? danger : lit ? accent : ghost ? MUTED : INK}
      strokeWidth={bad || lit ? 2.8 : 1.6}
      fill={bad ? danger : lit ? accent : undefined}
      dashed={ghost}
    />
  );

  return (
    <Svg w={480} h={330} label="toolCall เข้า tool.invoke ตรวจ schema รัน calculate แล้วได้ ToolMessage">
      {/* station 1: the tool call */}
      {station('rt/slip', 40, 10, 340, 102, false, false, argsOnly)}
      <T x={56} y={28} anchor="start" mono size={17} weight={700} fill={argsOnly || step === 'args' ? danger : INK}>
        {argsOnly ? 'args เดี่ยว' : step === 'args' ? 'toolCall · JSON.parse ✗' : 'toolCall'}
      </T>
      {argsOnly ? (
        <>
          <T x={56} y={58} anchor="start" mono size={17} fill={danger}>{'{ a: 123, b: 45, … }'}</T>
          <T x={56} y={86} anchor="start" size={17} fill={danger}>ไม่มี id ให้ตอบกลับ</T>
        </>
      ) : (
        <>
          <T x={56} y={50} anchor="start" mono size={17}>name: calculate</T>
          <T x={56} y={72} anchor="start" mono size={17} fill={step === 'args' ? danger : INK} weight={step === 'args' ? 700 : undefined}>
            args: {'{ a: 123, b: 45, … }'}
          </T>
          <T x={56} y={92} anchor="start" mono size={17}>id: call_6c5b…</T>
          {mark === 'id' ? <SketchRect seedKey="rt/id-ring" x={48} y={82} w={324} h={22} rounded stroke={accent} strokeWidth={2.4} /> : null}
        </>
      )}
      {numbers ? <Badge seed="rt/n1" x={22} y={59} n={1} /> : null}

      <SketchArrow seedKey="rt/a1" x1={210} y1={112} x2={210} y2={126} stroke={showCheck ? INK : MUTED} strokeWidth={1.7} dashed={!showCheck} />

      {/* station 2: the schema check */}
      {station('rt/check', 100, 126, 220, 38, step === 'check', !showCheck)}
      <T x={210} y={145} size={17} weight={step === 'check' ? 600 : undefined} fill={showCheck ? INK : MUTED}>zod ตรวจ schema</T>
      {numbers ? <Badge seed="rt/n2" x={22} y={145} n={2} /> : null}

      <SketchArrow seedKey="rt/a2" x1={210} y1={164} x2={210} y2={178} stroke={showRun ? INK : MUTED} strokeWidth={1.7} dashed={!showRun} />

      {/* station 3: calculate */}
      {station('rt/run', 100, 178, 220, 52, step === 'run', !showRun)}
      <T x={210} y={196} mono size={17} weight={step === 'run' ? 600 : undefined} fill={showRun ? INK : MUTED}>calculate(args)</T>
      <T x={210} y={218} mono size={17} fill={MUTED}>→ expression, result</T>
      {numbers ? <Badge seed="rt/n3" x={22} y={204} n={3} /> : null}

      <SketchArrow seedKey="rt/a3" x1={210} y1={230} x2={210} y2={244} stroke={showMessage ? INK : MUTED} strokeWidth={1.7} dashed={!showMessage} />

      {/* station 4: the ToolMessage */}
      {station('rt/msg', 40, 244, 340, 78, step === 'message', !showMessage, argsOnly)}
      <T x={56} y={262} anchor="start" mono size={17} weight={700} fill={argsOnly ? danger : INK}>
        {argsOnly ? 'Object' : 'ToolMessage'}
      </T>
      {argsOnly ? (
        <T x={56} y={288} anchor="start" size={17} fill={danger}>ไม่มี tool_call_id</T>
      ) : (
        <>
          <T x={56} y={286} anchor="start" mono size={17} fill={MUTED}>content (string)</T>
          <T x={56} y={306} anchor="start" mono size={17} fill={MUTED}>name · tool_call_id</T>
        </>
      )}
      {numbers ? <Badge seed="rt/n4" x={22} y={283} n={4} /> : null}

      {step === 'limit' ? (
        <>
          <SketchLine seedKey="rt/loop" x1={400} y1={322} x2={400} y2={59} stroke={danger} strokeWidth={2} dashed />
          <SketchArrow seedKey="rt/loop-a" x1={400} y1={59} x2={386} y2={59} stroke={danger} strokeWidth={2} />
          <T x={438} y={172} size={17} fill={danger} weight={600}>วนเอง</T>
        </>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Stack: steps one under the other, each joined to the next by an arrow down.

export function Stack({ steps, highlight, mono = false }: { steps: string[]; highlight?: number; mono?: boolean }) {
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
            <SketchRect seedKey={`st/${index}`} x={36} y={y} w={W - 72} h={BOX} rounded stroke={on ? accent : INK} strokeWidth={on ? 2.8 : 1.6} fill={on ? accent : undefined} />
            <T x={W / 2} y={y + BOX / 2} mono={mono} size={18} weight={on ? 600 : undefined}>
              {step}
            </T>
            {index < steps.length - 1 ? <SketchArrow seedKey={`st/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.8} /> : null}
          </g>
        );
      })}
    </Svg>
  );
}
