// Part 64's drawings: the conversation stack, the context-editing gate and the sticker over an old tool result.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

export type ContextStep =
  | 'full'
  | 'gate'
  | 'clear'
  | 'trigger'
  | 'keep'
  | 'placeholder'
  | 'defaults'
  | 'keepCovers'
  | 'keepZero'
  | 'stays'
  | 'gone';
export type ContextMark = 'gate' | 'trigger' | 'keep' | 'placeholder';

const Y = { human: 104, ai: 144, tool1: 184, tool2: 244 };
const H = { human: 34, ai: 34, tool: 52 };
const X = 16;
const W = 300;

function Row({ seed, y, h, role, text, mono }: { seed: string; y: number; h: number; role: string; text: string; mono?: boolean }) {
  return (
    <g>
      <SketchRect seedKey={seed} x={X} y={y} w={W} h={h} rounded stroke={INK} strokeWidth={1.6} />
      <T x={26} y={y + h / 2} anchor="start" size={16} fill={MUTED}>
        {role}
      </T>
      <T x={82} y={y + h / 2} anchor="start" size={16} mono={mono}>
        {text}
      </T>
    </g>
  );
}

function ToolRow({ seed, y, cleared, keepMark }: { seed: string; y: number; cleared: boolean; keepMark?: boolean }) {
  const danger = roleColour('danger');
  const accent = roleColour('accent');
  return (
    <g>
      <SketchRect seedKey={seed} x={X} y={y} w={W} h={H.tool} rounded stroke={cleared ? danger : INK} strokeWidth={cleared ? 1.8 : 1.6} dashed={cleared} />
      <T x={26} y={y + H.tool / 2} anchor="start" size={16} fill={MUTED}>
        tool
      </T>
      {cleared ? (
        <>
          <SketchRect seedKey={`${seed}/sticker`} x={76} y={y + 8} w={160} h={36} rounded stroke={keepMark ? accent : danger} strokeWidth={keepMark ? 2.8 : 2} fill={danger} dashed />
          <T x={156} y={y + 26} size={17} mono weight={700} fill={danger}>
            [cleared]
          </T>
          <T x={306} y={y + 26} anchor="end" size={16} fill={danger}>
            9 chars
          </T>
        </>
      ) : (
        <>
          {[0, 1, 2].map((i) => (
            <SketchLine key={i} seedKey={`${seed}/line/${i}`} x1={82} y1={y + 14 + i * 12} x2={204} y2={y + 14 + i * 12} stroke={MUTED} strokeWidth={1.3} />
          ))}
          <T x={306} y={y + 26} anchor="end" size={16} fill={MUTED}>
            1,725 chars
          </T>
        </>
      )}
    </g>
  );
}

/** The conversation stack with the context-editing gate; one state adds the next element, nothing moves. */
export function ContextStack({ step, highlight }: { step: ContextStep; highlight?: ContextMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const muted = roleColour('neutral');
  const showGate = step !== 'full';
  const tool1Cleared = step === 'clear' || step === 'placeholder' || step === 'stays' || step === 'gone' || step === 'keepZero';
  const tool2Cleared = step === 'keepZero';
  const gateLit = highlight === 'gate' || highlight === 'trigger';
  const gateSub =
    step === 'gate' ? 'ด่านก่อนถึงครัว' : step === 'defaults' ? 'trigger 100,000' : step === 'trigger' ? 'trigger 100' : 'trigger 100';
  const mark = step === 'defaults' ? '✗' : step === 'gate' ? '' : '✓';
  const markFill = step === 'defaults' ? danger : step === 'gate' ? muted : success;
  const bracket = step === 'keep' || step === 'keepCovers' || step === 'keepZero';
  const bracketTop = step === 'keepCovers' ? Y.tool1 : Y.tool2;
  const bracketBottom = Y.tool2 + H.tool;
  const bracketLabel = step === 'keepCovers' ? 'keep 3' : step === 'keepZero' ? 'keep 0' : 'keep 1';
  const bracketFill = step === 'keepZero' ? danger : accent;

  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="กองข้อความ human ai tool result ยาว 2 ใบ และด่าน context editing" fontFamily="var(--rs-font)">
      {step === 'full' ? (
        <T x={166} y={80} size={16} fill={MUTED}>
          กองที่ส่งครัว
        </T>
      ) : null}

      {showGate ? (
        <>
          <SketchRect
            seedKey="cs/gate"
            x={X}
            y={42}
            w={W}
            h={54}
            rounded
            stroke={gateLit ? accent : INK}
            strokeWidth={gateLit ? 3 : 1.8}
            fill={gateLit ? accent : undefined}
          />
          <T x={150} y={58} size={16} weight={gateLit ? 700 : 600}>
            context editing
          </T>
          <T x={150} y={79} size={15} fill={step === 'defaults' ? danger : INK} weight={step === 'defaults' ? 700 : undefined}>
            {gateSub}
          </T>
          <T x={296} y={70} size={20} weight={700} fill={markFill}>
            {mark}
          </T>
          <SketchArrow seedKey="cs/to-kitchen" x1={316} y1={70} x2={352} y2={70} stroke={INK} strokeWidth={1.8} />
          <SketchRect seedKey="cs/kitchen" x={356} y={48} w={88} h={44} rounded stroke={INK} strokeWidth={1.8} />
          <T x={400} y={70} size={16} weight={600}>
            ครัว
          </T>
        </>
      ) : null}

      <Row seed="cs/human" y={Y.human} h={H.human} role="human" text="ช่วยค้นหา 2 เรื่อง" />
      <Row seed="cs/ai" y={Y.ai} h={H.ai} role="ai" text="tool_calls ×2" mono />
      <ToolRow seed="cs/tool1" y={Y.tool1} cleared={tool1Cleared} keepMark={highlight === 'placeholder'} />
      <ToolRow seed="cs/tool2" y={Y.tool2} cleared={tool2Cleared} keepMark={false} />

      {bracket ? (
        <g>
          <SketchLine seedKey="cs/bracket" x1={322} y1={bracketTop} x2={322} y2={bracketBottom} stroke={bracketFill} strokeWidth={2.2} dashed={step === 'keepZero'} />
          <SketchLine seedKey="cs/bracket/top" x1={318} y1={bracketTop} x2={326} y2={bracketTop} stroke={bracketFill} strokeWidth={2.2} />
          <SketchLine seedKey="cs/bracket/bottom" x1={318} y1={bracketBottom} x2={326} y2={bracketBottom} stroke={bracketFill} strokeWidth={2.2} />
          <T x={332} y={(bracketTop + bracketBottom) / 2} anchor="start" size={16} fill={bracketFill} weight={600}>
            {bracketLabel}
          </T>
        </g>
      ) : null}

      {step === 'stays' ? (
        <>
          <SketchRect seedKey="cs/stays" x={12} y={Y.tool1 - 4} w={W + 8} h={H.tool + 8} rounded stroke={success} strokeWidth={2.2} dashed />
          <T x={322} y={210} anchor="start" size={16} fill={success} weight={600}>
            message ยังอยู่
          </T>
        </>
      ) : null}

      {step === 'placeholder' ? (
        <T x={322} y={210} anchor="start" size={16} fill={accent} weight={600}>
          tool_call_id
        </T>
      ) : null}

      {step === 'gone' ? (
        <>
          <T x={322} y={210} anchor="start" size={16} fill={danger} weight={600}>
            ต้นฉบับ?
          </T>
          <T x={414} y={210} size={20} weight={700} fill={danger}>
            ✗
          </T>
        </>
      ) : null}
    </svg>
  );
}

/** Four steps stacked top to bottom; a row of four boxes is too small on a phone. */
export function StepStack({ steps, highlight }: { steps: string[]; highlight?: number }) {
  const width = 360;
  const box = 46;
  const gap = 22;
  const height = 24 + steps.length * box + (steps.length - 1) * gap;
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((step, index) => {
        const y = 12 + index * (box + gap);
        const lit = highlight === index;
        return (
          <g key={index}>
            <SketchRect seedKey={`p64/ss/${index}`} x={40} y={y} w={width - 80} h={box} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.8 : 1.6} fill={lit ? accent : undefined} />
            <T x={width / 2} y={y + box / 2} size={17} weight={lit ? 700 : undefined}>
              {step}
            </T>
            {index < steps.length - 1 ? (
              <SketchArrow seedKey={`p64/ss/a/${index}`} x1={width / 2} y1={y + box + 3} x2={width / 2} y2={y + box + gap - 3} stroke={INK} strokeWidth={1.8} />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
