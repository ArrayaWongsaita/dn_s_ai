// Part 64's drawings: the thread's message stack (what the gate reads) and the gate that clears old tool results.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';
const X = 16;
const W = 300;
const TOOL_H = 58;

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

/** One line of the thread: its role on the left, its text beside it. */
function Row({ seed, y, h, role, text, mono }: { seed: string; y: number; h: number; role: string; text: string; mono?: boolean }) {
  return (
    <g>
      <SketchRect seedKey={seed} x={X} y={y} w={W} h={h} rounded stroke={INK} strokeWidth={1.6} />
      <T x={30} y={y + h / 2} anchor="start" fill={MUTED}>
        {role}
      </T>
      <T x={86} y={y + h / 2} anchor="start" mono={mono}>
        {text}
      </T>
    </g>
  );
}

/** A tool message: its long result, or the placeholder that stands in its content. */
function ToolRow({ seed, y, cleared }: { seed: string; y: number; cleared: boolean }) {
  const danger = roleColour('danger');
  return (
    <g>
      <SketchRect seedKey={seed} x={X} y={y} w={W} h={TOOL_H} rounded stroke={INK} strokeWidth={1.6} />
      <T x={30} y={y + TOOL_H / 2} anchor="start" fill={MUTED}>
        tool
      </T>
      {cleared ? (
        <>
          <SketchRect seedKey={`${seed}/placeholder`} x={86} y={y + 9} w={140} h={40} rounded stroke={danger} strokeWidth={1.8} dashed fill={danger} />
          <T x={156} y={y + TOOL_H / 2} weight={700} mono fill={danger}>
            [cleared]
          </T>
          <T x={306} y={y + TOOL_H / 2} anchor="end" fill={danger}>
            9 chars
          </T>
        </>
      ) : (
        <T x={306} y={y + TOOL_H / 2} anchor="end" fill={MUTED}>
          1,725 chars
        </T>
      )}
    </g>
  );
}

const HUMAN = 40;
const AI = 88;
const TOOL1 = 140;
const TOOL2 = 206;
const BOTTOM = TOOL2 + TOOL_H;

/**
 * The thread the model is sent: three messages plus the two long tool results. `cleared` is how many of the two
 * old results the gate has replaced; `keep` brackets the results a `keep` setting would hold back.
 */
export function Thread({ cleared = 0, keep }: { cleared?: 0 | 1 | 2; keep?: 'one' | 'both' }) {
  const accent = roleColour('accent');
  const top = keep === 'both' ? TOOL1 : TOOL2;
  return (
    <svg className="rs-figure" viewBox="0 0 460 280" role="img" aria-label="กองข้อความใน thread: human, ai ที่ขอ tool 2 ใบ และ tool message สองใบยาว 1,725 ตัวอักษร" fontFamily="var(--rs-font)">
      <Row seed="th/human" y={HUMAN} h={40} role="human" text="ช่วยค้นหา 2 เรื่อง" />
      <Row seed="th/ai" y={AI} h={40} role="ai" text="tool_calls ×2" mono />
      <ToolRow seed="th/tool1" y={TOOL1} cleared={cleared >= 1} />
      <ToolRow seed="th/tool2" y={TOOL2} cleared={cleared >= 2} />
      {keep ? (
        <g>
          <SketchLine seedKey="th/keep" x1={326} y1={top} x2={326} y2={BOTTOM} stroke={accent} strokeWidth={2.2} />
          <SketchLine seedKey="th/keep/top" x1={322} y1={top} x2={330} y2={top} stroke={accent} strokeWidth={2.2} />
          <SketchLine seedKey="th/keep/bottom" x1={322} y1={BOTTOM} x2={330} y2={BOTTOM} stroke={accent} strokeWidth={2.2} />
          <T x={338} y={(top + BOTTOM) / 2} anchor="start" weight={600} fill={accent}>
            {keep === 'both' ? 'keep 3' : 'keep 1'}
          </T>
        </g>
      ) : null}
    </svg>
  );
}

/**
 * The path a request takes: the thread's messages, the context-editing gate and the model. `cut` is the lesson's
 * trigger firing; `no` is the default 100,000 tokens that never fires.
 */
export function Gate({ state }: { state: 'plain' | 'cut' | 'no' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const lit = state === 'cut';
  const sub = state === 'plain' ? 'แทนใบเก่าด้วย [cleared]' : state === 'cut' ? 'trigger 100 · ตัดใบเก่า' : 'trigger 100,000 (ค่าเริ่มต้น)';
  const mark = state === 'plain' ? '' : state === 'cut' ? '✓' : '✗';
  return (
    <svg className="rs-figure" viewBox="0 0 460 280" role="img" aria-label="กองข้อความผ่านด่าน context editing แล้วถึงครัว" fontFamily="var(--rs-font)">
      <SketchRect seedKey="gate/messages" x={110} y={28} w={240} h={44} rounded stroke={INK} strokeWidth={1.8} />
      <T x={230} y={50} weight={600}>
        กองข้อความ
      </T>
      <SketchArrow seedKey="gate/in" x1={230} y1={78} x2={230} y2={100} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="gate/box" x={36} y={104} w={388} h={84} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.6 : 1.8} fill={lit ? accent : undefined} />
      <T x={230} y={130} size={17} weight={600}>
        context editing
      </T>
      <T x={230} y={158} fill={state === 'no' ? danger : INK} weight={state === 'no' ? 700 : undefined}>
        {sub}
      </T>
      {mark ? (
        <T x={404} y={130} size={20} weight={700} fill={state === 'cut' ? success : danger}>
          {mark}
        </T>
      ) : null}
      <SketchArrow seedKey="gate/out" x1={230} y1={190} x2={230} y2={214} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="gate/kitchen" x={150} y={218} w={160} h={44} rounded stroke={INK} strokeWidth={1.8} />
      <T x={230} y={240} weight={600}>
        ครัว
      </T>
    </svg>
  );
}
