// Part 5's drawings: the conversation as slips (Round), the run itself (Runner), and the loop that asks again (Loop).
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
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

// ---------------------------------------------------------------------------------------------
// Round: the four messages of a tool conversation. Rows never move, so the learner sees one
// picture grow: the question, the requisition, the delivery note, the answer.

export type RoundStep = 'ask' | 'flow' | 'reply' | 'null';
export type RoundMark = 'role' | 'id' | 'content' | 'assistant';

const TAG = { x: 8, w: 116, h: 64 };
const BOX = { x: 130, w: 338 };
const ROW = [16, 88, 160, 232];

export function Round({ step, highlight, wrong = false }: { step: RoundStep; highlight?: RoundMark; wrong?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const primary = roleColour('primary');

  const tag = (row: number, label: string, colour: string, lit = false) => (
    <g key={`tag${row}`}>
      <SketchRect seedKey={`r/tag/${row}`} x={TAG.x} y={ROW[row]} w={TAG.w} h={TAG.h} rounded stroke={colour} strokeWidth={2} fill={colour} />
      <T x={TAG.x + TAG.w / 2} y={ROW[row] + TAG.h / 2} mono fill={colour} weight={700}>
        {label}
      </T>
      {lit ? <SketchRect seedKey={`r/ring/${row}`} x={TAG.x - 5} y={ROW[row] - 5} w={TAG.w + 10} h={TAG.h + 10} rounded stroke={accent} strokeWidth={2.4} /> : null}
    </g>
  );

  const placeholder = (row: number, text: string) => (
    <g key={`empty${row}`}>
      <SketchRect seedKey={`r/box/${row}`} x={BOX.x} y={ROW[row]} w={BOX.w} h={TAG.h} rounded stroke={MUTED} strokeWidth={1.6} dashed />
      <T x={BOX.x + BOX.w / 2} y={ROW[row] + TAG.h / 2} fill={MUTED}>
        {text}
      </T>
    </g>
  );

  const toolRow =
    step === 'reply' ? (
      <g key="tool">
        {tag(2, 'tool', accent, highlight === 'role')}
        <SketchRect seedKey="r/tool" x={BOX.x} y={ROW[2]} w={BOX.w} h={TAG.h} rounded stroke={INK} strokeWidth={1.6} />
        <T x={BOX.x + 14} y={ROW[2] + 18} anchor="start" mono fill={highlight === 'id' ? accent : INK} weight={highlight === 'id' ? 700 : undefined}>
          tool_call_id: call_8358…
        </T>
        <T x={BOX.x + 14} y={ROW[2] + 46} anchor="start" mono fill={wrong ? danger : highlight === 'content' ? accent : INK} weight={highlight === 'content' ? 700 : undefined}>
          {wrong ? 'content: { … }' : 'content: "{…}"'}
        </T>
      </g>
    ) : (
      <g key="toolEmpty">
        {tag(2, 'tool', MUTED)}
        {placeholder(2, step === 'flow' ? 'ใบที่ 3: ผลของ tool' : 'ยังไม่มีใบส่งของคืน')}
      </g>
    );

  const answerRow =
    step === 'reply' ? (
      <g key="answer">
        {tag(3, 'assistant', ok)}
        <SketchRect seedKey="r/box/3" x={BOX.x} y={ROW[3]} w={BOX.w} h={TAG.h} rounded stroke={ok} strokeWidth={1.6} fill={ok} />
        <T x={BOX.x + BOX.w / 2} y={ROW[3] + TAG.h / 2} weight={600}>
          คำตอบ: 33°C มีเมฆบางส่วน
        </T>
      </g>
    ) : (
      <g key="noAnswer">
        {tag(3, 'assistant', MUTED)}
        {placeholder(3, step === 'flow' ? 'ใบที่ 4: คำตอบสุดท้าย' : 'ยังไม่มีคำตอบ')}
      </g>
    );

  const requisition =
    step === 'null' ? (
      <g key="nullRequest">
        {tag(1, 'assistant', ok)}
        <SketchRect seedKey="r/box/1" x={BOX.x} y={ROW[1]} w={BOX.w} h={TAG.h} rounded stroke={INK} strokeWidth={1.6} />
        <T x={BOX.x + 14} y={ROW[1] + 18} anchor="start" mono>
          tool_calls: get_weather(args)
        </T>
        <T x={BOX.x + 14} y={ROW[1] + 46} anchor="start" mono fill={danger} weight={700}>
          content: null
        </T>
      </g>
    ) : (
      <g key="ask">
        {tag(1, 'assistant', ok, highlight === 'assistant')}
        <SketchRect seedKey="r/box/1" x={BOX.x} y={ROW[1]} w={BOX.w} h={TAG.h} rounded stroke={INK} strokeWidth={1.6} />
        <T x={BOX.x + BOX.w / 2} y={ROW[1] + TAG.h / 2} mono>
          tool_calls: get_weather(args)
        </T>
      </g>
    );

  return (
    <Svg w={480} h={320} label={`messages 4 ใบ: user, assistant ที่มี tool_calls, tool, assistant — ${step}`}>
      {tag(0, 'user', primary)}
      <SketchRect seedKey="r/box/0" x={BOX.x} y={ROW[0]} w={BOX.w} h={TAG.h} rounded stroke={INK} strokeWidth={1.6} />
      <T x={BOX.x + BOX.w / 2} y={ROW[0] + TAG.h / 2}>
        วันนี้อากาศที่กรุงเทพฯ เป็นยังไง
      </T>
      {requisition}
      {toolRow}
      {answerRow}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Runner: what our code does with the requisition. The first row is the model's string; every
// row below it is ours. The left bracket says which side each row belongs to.

export type RunnerMark = 'args' | 'parse' | 'check' | 'call' | 'result';

const RUN = [
  { key: 'args', text: 'arguments: "{…}"', mono: true },
  { key: 'parse', text: 'JSON.parse → object', mono: false },
  { key: 'check', text: 'zod ตรวจ: location, unit', mono: false },
  { key: 'call', text: 'getWeather(args)', mono: true },
  { key: 'result', text: 'ผลลัพธ์: 33°C มีเมฆบางส่วน', mono: false },
] as const;
const RUN_TOP = 14;
const RUN_H = 40;
const RUN_GAP = 18;
const RUN_BOX = { x: 122, w: 316 };
const runY = (index: number) => RUN_TOP + index * (RUN_H + RUN_GAP);

export function Runner({ highlight }: { highlight?: RunnerMark }) {
  const accent = roleColour('accent');
  const last = runY(RUN.length - 1) + RUN_H;
  return (
    <Svg w={460} h={300} label="จากใบเบิก: arguments → JSON.parse → zod ตรวจ → getWeather → ผลลัพธ์">
      <T x={58} y={runY(0) + RUN_H / 2} size={16} fill={MUTED}>
        ใบเบิก
      </T>
      <SketchLine seedKey="rn/brace" x1={110} y1={runY(1)} x2={110} y2={last} stroke={MUTED} strokeWidth={1.4} />
      <SketchLine seedKey="rn/tick1" x1={110} y1={runY(1)} x2={102} y2={runY(1)} stroke={MUTED} strokeWidth={1.4} />
      <SketchLine seedKey="rn/tick2" x1={110} y1={last} x2={102} y2={last} stroke={MUTED} strokeWidth={1.4} />
      <T x={58} y={(runY(1) + last) / 2} size={16} fill={MUTED}>
        โค้ดเรา
      </T>
      {RUN.map((row, index) => {
        const lit = highlight === row.key;
        return (
          <g key={row.key}>
            <SketchRect
              seedKey={`rn/${row.key}`}
              x={RUN_BOX.x}
              y={runY(index)}
              w={RUN_BOX.w}
              h={RUN_H}
              rounded
              stroke={lit ? accent : INK}
              strokeWidth={lit ? 2.8 : 1.6}
              fill={lit ? accent : undefined}
            />
            <T x={RUN_BOX.x + RUN_BOX.w / 2} y={runY(index) + RUN_H / 2} mono={row.mono} weight={lit ? 600 : undefined}>
              {row.text}
            </T>
            {index < RUN.length - 1 ? (
              <SketchArrow seedKey={`rn/a/${index}`} x1={RUN_BOX.x + RUN_BOX.w / 2} y1={runY(index) + RUN_H + 2} x2={RUN_BOX.x + RUN_BOX.w / 2} y2={runY(index) + RUN_H + RUN_GAP - 2} stroke={INK} strokeWidth={1.8} />
            ) : null}
          </g>
        );
      })}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Loop: ask, look at tool_calls, run and append, ask again — with the round cap beside it.

export type LoopStep = 'cycle' | 'guard';
export type LoopMark = 'chat' | 'gate' | 'run' | 'guard' | 'exit';

export function Loop({ step = 'cycle', highlight }: { step?: LoopStep; highlight?: LoopMark }) {
  const accent = roleColour('accent');
  const station = (seed: string, y: number, label: string, lit: boolean) => (
    <g key={seed}>
      <SketchRect seedKey={seed} x={96} y={y} w={188} h={50} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.8 : 1.6} fill={lit ? accent : undefined} />
      <T x={190} y={y + 25} weight={lit ? 600 : undefined}>
        {label}
      </T>
    </g>
  );
  const cap = highlight === 'guard';
  return (
    <Svg w={480} h={300} label="วงจร: ส่ง messages → มี tool_calls ไหม → รันและต่อท้าย แล้ววนกลับ">
      {station('l/chat', 30, 'ส่ง messages ไปครัว', highlight === 'chat')}
      {station('l/gate', 122, 'มี tool_calls ไหม', highlight === 'gate')}
      {station('l/run', 214, 'รัน + ต่อท้าย 1 ใบ', highlight === 'run')}
      <SketchArrow seedKey="l/a1" x1={190} y1={80} x2={190} y2={122} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="l/a2" x1={190} y1={172} x2={190} y2={214} stroke={INK} strokeWidth={1.8} />
      <T x={208} y={193}>
        มี
      </T>
      <SketchRect
        seedKey="l/exit"
        x={328}
        y={120}
        w={140}
        h={58}
        rounded
        stroke={highlight === 'exit' ? accent : INK}
        strokeWidth={highlight === 'exit' ? 2.8 : 1.6}
        fill={highlight === 'exit' ? accent : undefined}
      />
      <T x={398} y={149} weight={highlight === 'exit' ? 600 : undefined}>
        คำตอบสุดท้าย
      </T>
      <SketchArrow seedKey="l/a3" x1={286} y1={149} x2={324} y2={149} stroke={INK} strokeWidth={1.8} />
      <T x={305} y={137}>
        ไม่มี
      </T>
      {/* the way back: out of "รัน", up past the badges, into "ส่ง" */}
      <SketchLine seedKey="l/b1" x1={96} y1={239} x2={46} y2={239} stroke={INK} strokeWidth={1.8} />
      <SketchLine seedKey="l/b2" x1={46} y1={239} x2={46} y2={186} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="l/badge" x={14} y={146} w={64} h={40} rounded stroke={INK} strokeWidth={1.6} />
      <T x={46} y={166}>
        วนอีก
      </T>
      {step === 'guard' ? (
        <g>
          <SketchLine seedKey="l/b3" x1={46} y1={146} x2={46} y2={136} stroke={INK} strokeWidth={1.8} />
          <SketchRect seedKey="l/cap" x={8} y={96} w={76} h={40} rounded stroke={cap ? accent : INK} strokeWidth={cap ? 2.8 : 1.6} fill={cap ? accent : undefined} />
          <T x={46} y={116} weight={cap ? 600 : undefined}>
            5 รอบ
          </T>
          <SketchLine seedKey="l/b4" x1={46} y1={96} x2={46} y2={55} stroke={INK} strokeWidth={1.8} />
        </g>
      ) : (
        <SketchLine seedKey="l/b3" x1={46} y1={146} x2={46} y2={55} stroke={INK} strokeWidth={1.8} />
      )}
      <SketchArrow seedKey="l/b5" x1={46} y1={55} x2={94} y2={55} stroke={INK} strokeWidth={1.8} />
    </Svg>
  );
}

/** Steps stacked top to bottom (a row of four is too small on a phone), each joined to the next by an arrow down. */
export function Stack({ steps, highlight, mono = false }: { steps: string[]; highlight?: number; mono?: boolean }) {
  const W = 360;
  const BOX = 46;
  const GAP = 24;
  const H = 24 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((step, index) => {
        const y = 12 + index * (BOX + GAP);
        const lit = highlight === index;
        return (
          <g key={index}>
            <SketchRect seedKey={`st/${index}`} x={40} y={y} w={W - 80} h={BOX} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.8 : 1.6} fill={lit ? accent : undefined} />
            <T x={W / 2} y={y + BOX / 2} mono={mono} weight={lit ? 600 : undefined}>
              {step}
            </T>
            {index < steps.length - 1 ? (
              <SketchArrow seedKey={`st/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.8} />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
