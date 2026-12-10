// Part 12's drawings: the two halves of a tool card sewn into one object (Sew), the requisition slip
// a bound model sends back (Slip), and the three stations one tool.invoke passes (Fetch).
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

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
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

// ---------------------------------------------------------------------------------------------
// Sew: the card the kitchen reads and the function we run, in two boxes that must agree (split),
// and the one object tool() makes of them (one). Both halves, and the place they meet, stay where
// they are between the two steps; only the outline and the seam change.

export type SewStep = 'split' | 'one';
export type SewMark = 'gap' | 'fn' | 'head' | 'schema';

/** The function half, in the same place in both steps. */
const FN_Y = 68;
const FN_NOTE_Y = 95;
/** The line where the two halves meet, in the same place in both steps. */
const SEAM_Y = 161;

const CARD_ROWS: { mark: SewMark; y: number; label: string; value: string; mono: boolean }[] = [
  { mark: 'head', y: 220, label: 'name', value: 'calculate', mono: true },
  { mark: 'head', y: 252, label: 'description', value: 'คำนวณเลข 2 จำนวน', mono: false },
  { mark: 'schema', y: 284, label: 'schema', value: 'calculatorArgsSchema', mono: true },
];

export function Sew({ step, highlight }: { step: SewStep; highlight?: SewMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const secondary = roleColour('secondary');
  const one = step === 'one';
  const lit = (mark: SewMark) => highlight === mark;
  const row = (mark: SewMark, y: number, h: number) =>
    lit(mark) ? <SketchRect seedKey={`sew/row/${mark}/${y}`} x={40} y={y - h / 2} w={380} h={h} rounded stroke={accent} strokeWidth={2.6} fill={accent} /> : null;

  return (
    <Svg w={460} h={330} label="บัตรที่ครัวอ่าน กับฟังก์ชันที่เรารัน รวมเป็น object เดียวจาก tool()">
      {one ? (
        <>
          <T x={140} y={24} mono size={18} weight={700}>
            calculateTool
          </T>
          <T x={336} y={24} mono fill={MUTED}>
            StructuredTool
          </T>
        </>
      ) : null}

      {one ? (
        <SketchRect seedKey="sew/card" x={30} y={42} w={400} h={272} rounded stroke={INK} strokeWidth={2} />
      ) : (
        <>
          <SketchRect seedKey="sew/top" x={30} y={42} w={400} h={88} rounded stroke={INK} strokeWidth={1.8} />
          <SketchRect seedKey="sew/bottom" x={30} y={192} w={400} h={122} rounded stroke={INK} strokeWidth={1.8} />
        </>
      )}

      {/* the function half */}
      {row('fn', 81, 62)}
      <T x={230} y={FN_Y} mono weight={lit('fn') ? 700 : 600}>
        calculate(args)
      </T>
      <T x={230} y={FN_NOTE_Y} fill={MUTED}>
        คืน {'{ expression, result }'}
      </T>

      {/* where the halves meet: a join nobody checks (split) or the seam tool() drew (one) */}
      {one ? (
        <>
          <SketchLine seedKey="sew/seam-left" x1={44} y1={SEAM_Y} x2={186} y2={SEAM_Y} stroke={MUTED} strokeWidth={1.4} dashed />
          <SketchLine seedKey="sew/seam-right" x1={274} y1={SEAM_Y} x2={416} y2={SEAM_Y} stroke={MUTED} strokeWidth={1.4} dashed />
          {[120, 340].map((x) => (
            <SketchLine key={x} seedKey={`sew/tick/${x}`} x1={x} y1={SEAM_Y - 6} x2={x} y2={SEAM_Y + 6} stroke={MUTED} strokeWidth={1.4} />
          ))}
          <T x={230} y={SEAM_Y} fill={MUTED} weight={600}>
            เย็บแล้ว
          </T>
        </>
      ) : (
        <>
          <SketchLine seedKey="sew/tie-top" x1={230} y1={132} x2={230} y2={148} stroke={lit('gap') ? danger : MUTED} strokeWidth={lit('gap') ? 2.4 : 1.6} dashed />
          <SketchLine seedKey="sew/tie-bottom" x1={230} y1={174} x2={230} y2={190} stroke={lit('gap') ? danger : MUTED} strokeWidth={lit('gap') ? 2.4 : 1.6} dashed />
          <T x={230} y={SEAM_Y} fill={lit('gap') ? danger : MUTED} weight={lit('gap') ? 700 : 600}>
            ต้องตรงกันเอง
          </T>
        </>
      )}

      {/* the card half: the three fields the kitchen reads */}
      {CARD_ROWS.map((line) => (
        <g key={line.label}>
          {row(line.mark, line.y, 32)}
          <T x={52} y={line.y} anchor="start" mono fill={secondary} weight={700}>
            {line.label}
          </T>
          <T x={214} y={line.y} anchor="start" mono={line.mono} weight={lit(line.mark) ? 600 : undefined}>
            {line.value}
          </T>
        </g>
      ))}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Bind: bindTools() takes the model we had and returns another one that carries the card.

export type BindMark = 'card';

export function Bind({ highlight }: { highlight?: BindMark }) {
  const accent = roleColour('accent');
  const secondary = roleColour('secondary');
  const card = highlight === 'card';
  return (
    <Svg w={460} h={330} label="llm ถูกผูกด้วย bindTools() แล้วได้ llmWithTools ที่พกบัตร calculate ไปด้วย">
      <SketchRect seedKey="bind/llm" x={70} y={40} w={320} h={58} rounded stroke={INK} strokeWidth={1.8} />
      <T x={230} y={69} mono size={18} weight={600}>
        llm
      </T>

      <SketchArrow seedKey="bind/a1" x1={230} y1={98} x2={230} y2={126} stroke={INK} strokeWidth={1.8} />
      <T x={230} y={150} mono>
        bindTools([calculateTool])
      </T>
      <SketchArrow seedKey="bind/a2" x1={230} y1={174} x2={230} y2={202} stroke={INK} strokeWidth={1.8} />

      <SketchRect seedKey="bind/bound" x={70} y={204} w={250} h={58} rounded stroke={INK} strokeWidth={1.8} />
      <T x={195} y={233} mono size={18} weight={600}>
        llmWithTools
      </T>

      <SketchLine seedKey="bind/tie" x1={322} y1={233} x2={338} y2={233} stroke={MUTED} strokeWidth={1.4} dashed />
      <SketchRect seedKey="bind/card" x={340} y={210} w={100} h={46} rounded stroke={card ? accent : INK} strokeWidth={card ? 2.6 : 1.8} fill={card ? accent : undefined} />
      <T x={390} y={233} mono fill={card ? INK : secondary} weight={700}>
        calculate
      </T>
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Slip: the four fields of tool_calls[0], all on its top level — no `function.` wrapper.

const SLIP_ROWS: { label: string; value: string }[] = [
  { label: 'name', value: 'calculate' },
  { label: 'args', value: '{ a: 123, b: 45, … }' },
  { label: 'id', value: 'call_6c5b…' },
  { label: 'type', value: "'tool_call'" },
];

export function Slip() {
  const secondary = roleColour('secondary');
  return (
    <Svg w={460} h={330} label="tool_calls[0] มีสี่ช่อง: name, args, id และ type อยู่ชั้นบน">
      <T x={34} y={26} anchor="start" mono size={18} weight={700}>
        tool_calls[0]
      </T>
      <SketchRect seedKey="slip/box" x={24} y={48} w={412} h={250} rounded stroke={INK} strokeWidth={1.8} />
      {SLIP_ROWS.map((line, index) => {
        const y = 94 + index * 52;
        return (
          <g key={line.label}>
            {index > 0 ? <SketchLine seedKey={`slip/sep/${index}`} x1={40} y1={y - 26} x2={420} y2={y - 26} stroke={MUTED} strokeWidth={0.8} /> : null}
            <T x={40} y={y} anchor="start" mono fill={secondary} weight={700}>
              {line.label}
            </T>
            <T x={118} y={y} anchor="start" mono>
              {line.value}
            </T>
          </g>
        );
      })}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Fetch: one errand. The slip goes in at the top with its id, the schema is checked and calculate
// runs in the middle, and a ToolMessage comes out at the bottom.

export type FetchFocus = 'slip' | 'check' | 'message';

export function Fetch({ focus, mark }: { focus?: FetchFocus; mark?: 'id' }) {
  const accent = roleColour('accent');
  const on = (station: FetchFocus) => focus === station;
  const station = (seed: string, y: number, h: number, lit: boolean) => (
    <SketchRect seedKey={seed} x={30} y={y} w={400} h={h} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.6 : 1.7} fill={lit ? accent : undefined} />
  );

  return (
    <Svg w={460} h={330} label="toolCall เข้า tool.invoke ตรวจ schema รัน calculate แล้วได้ ToolMessage">
      {/* station 1: the whole slip, id included */}
      {station('fetch/slip', 6, 124, on('slip'))}
      <T x={46} y={28} anchor="start" mono size={17} weight={700}>
        toolCall
      </T>
      <T x={46} y={62} anchor="start" mono>
        args
      </T>
      <T x={100} y={62} anchor="start" mono>
        {'{ a: 123, b: 45, … }'}
      </T>
      <T x={46} y={98} anchor="start" mono>
        id
      </T>
      <T x={100} y={98} anchor="start" mono>
        call_6c5b…
      </T>
      {mark === 'id' ? <SketchRect seedKey="fetch/id-ring" x={36} y={82} w={388} h={32} rounded stroke={accent} strokeWidth={2.4} /> : null}

      <SketchArrow seedKey="fetch/a1" x1={230} y1={130} x2={230} y2={146} stroke={INK} strokeWidth={1.7} />

      {/* station 2: the schema check, then the real call */}
      {station('fetch/run', 148, 76, on('check'))}
      <T x={230} y={172}>
        zod ตรวจ schema
      </T>
      <T x={230} y={200} mono>
        calculate(args)
      </T>

      <SketchArrow seedKey="fetch/a2" x1={230} y1={224} x2={230} y2={240} stroke={INK} strokeWidth={1.7} />

      {/* station 3: what comes back */}
      {station('fetch/message', 242, 72, on('message'))}
      <T x={46} y={266} anchor="start" mono size={17} weight={700}>
        ToolMessage
      </T>
      <T x={46} y={294} anchor="start" mono>
        content · name · tool_call_id
      </T>
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Stack: steps one under the other, each joined to the next by an arrow down. Part 14 imports it
// from this file; keep it here until that Part draws its own.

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
