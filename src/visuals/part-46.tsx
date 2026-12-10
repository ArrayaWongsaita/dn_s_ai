// Part 46's drawings: where the pause sits (in a station we wrote, then in the tool inside the agent's
// station), the tool function that stops for approval, and the exception that must reach the runtime.
// One drawing per idea, the same picture growing by `step` so nothing jumps between slides.
import type { ReactNode } from 'react';
import { SketchArrow, SketchRect, roleColour } from '../components';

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

export type StationStep = 'ours' | 'tools';

/**
 * The pause moves one level deeper: a station we wrote ourselves carries `interrupt()`, the agent's own
 * station carries only our tool — the file we hand to `createAgent`.
 */
export function Station({ step }: { step: StationStep }) {
  const accent = roleColour('accent');
  const inTool = step === 'tools';
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label={
        inTool
          ? 'ครัวเขียนใบเบิกถึงสถานี tools ของไลบรารี ซึ่งรัน tool ของเราที่มี interrupt() อยู่ข้างใน และมีใบคำถามวิ่งออกไปหาเรา'
          : 'สถานีที่เราเขียนเองมี interrupt() อยู่ข้างใน: ใบคำถามวิ่งออกไปหาเรา และใบตอบกลับวิ่งกลับเข้ามา'
      }
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="st/kitchen" x={128} y={8} w={204} h={42} rounded stroke={INK} strokeWidth={1.6} />
      <T x={230} y={29} size={16} weight={600}>ครัว (โมเดล)</T>
      <SketchArrow seedKey="st/request" x1={230} y1={50} x2={230} y2={84} stroke={INK} strokeWidth={1.8} />
      <T x={246} y={67} anchor="start" size={16}>ใบเบิก</T>

      <SketchRect seedKey="st/station" x={36} y={88} w={268} h={150} rounded stroke={inTool ? MUTED : INK} strokeWidth={2} />
      <T x={170} y={112} size={17} weight={700} fill={inTool ? MUTED : INK}>
        {inTool ? 'สถานี tools' : 'สถานีของเรา'}
      </T>

      {inTool ? (
        <>
          <SketchRect seedKey="st/tool" x={50} y={131} w={240} h={64} rounded stroke={accent} strokeWidth={2.2} fill={accent} />
          <T x={170} y={152} size={16} weight={600}>tool: send_email</T>
          <T x={170} y={178} size={16} mono>interrupt()</T>
        </>
      ) : (
        <>
          <SketchRect seedKey="st/pause" x={50} y={143} w={240} h={40} rounded stroke={INK} strokeWidth={1.6} dashed />
          <T x={170} y={163} size={16} mono>interrupt()</T>
        </>
      )}

      <SketchArrow seedKey="st/out" x1={306} y1={163} x2={448} y2={163} stroke={accent} strokeWidth={2.4} />
      <T x={377} y={138} size={16} fill={accent}>ใบคำถาม</T>
      <SketchArrow seedKey="st/answer" x1={448} y1={195} x2={306} y2={195} stroke={INK} strokeWidth={1.8} />
      <T x={377} y={220} size={16}>ใบตอบกลับ</T>
    </svg>
  );
}

export type ToolGateStep = 'gate' | 'answer' | 'wrong' | 'zones';

export type ToolGateMark = 'out' | 'value' | 'wrong' | 'restart' | 'zone1';

/** The tool function of `send_email`: the work before the gate, `interrupt()`, and the work after the answer. */
export function ToolGate({ step, highlight }: { step: ToolGateStep; highlight?: ToolGateMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const zones = step === 'zones';
  const wrong = step === 'wrong';
  const answered = step === 'answer' || wrong;
  const outLit = highlight === 'out' || step === 'gate';
  const valueLit = highlight === 'value' || answered;
  const zone1Lit = highlight === 'zone1';
  const restartLit = highlight === 'restart';
  const value = wrong ? 'interrupt() → object' : answered ? 'interrupt() → true' : 'interrupt()';
  const valueColour = wrong ? danger : answered ? accent : INK;
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label={
        restartLit || zones
          ? 'ฟังก์ชันของ tool แบ่งเป็นโค้ดก่อนด่าน, interrupt() และงานหลังด่าน พร้อมลูกศรวิ่งกลับขึ้นไปเริ่มจากบรรทัดแรก'
          : 'ฟังก์ชันของ tool: ครัวเขียนใบเบิกเข้ามา งานหยุดที่ interrupt() และมีใบคำถามวิ่งออกไปหาเรา'
      }
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="tg/kitchen" x={140} y={4} w={180} h={40} rounded stroke={INK} strokeWidth={1.6} />
      <T x={230} y={24} size={16} weight={600}>ครัว (โมเดล)</T>
      <SketchArrow seedKey="tg/request" x1={230} y1={44} x2={230} y2={78} stroke={outLit ? accent : INK} strokeWidth={outLit ? 2.4 : 1.8} />
      <T x={246} y={61} anchor="start" size={16} fill={outLit ? accent : INK}>ใบเบิก</T>

      <SketchRect seedKey="tg/tool" x={18} y={82} w={292} h={218} rounded stroke={INK} strokeWidth={2} />
      <T x={164} y={106} size={17} weight={700}>tool: send_email</T>

      <SketchRect
        seedKey="tg/before"
        x={32}
        y={116}
        w={264}
        h={66}
        rounded
        stroke={zone1Lit ? danger : INK}
        strokeWidth={zone1Lit ? 2.6 : 1.6}
        fill={zone1Lit ? danger : undefined}
      />
      {zones ? (
        <>
          <T x={164} y={138} size={16} weight={600}>โค้ดก่อนด่าน</T>
          <T x={164} y={162} size={16} fill={MUTED}>รันซ้ำเมื่อ resume</T>
        </>
      ) : (
        <T x={164} y={149} size={16} weight={600}>โค้ดก่อนด่าน</T>
      )}

      <SketchRect seedKey="tg/pause" x={32} y={188} w={264} h={34} rounded stroke={INK} strokeWidth={1.6} dashed />
      <T x={164} y={205} size={16} mono fill={valueColour}>{value}</T>

      <SketchRect seedKey="tg/after" x={32} y={228} w={264} h={64} rounded stroke={INK} strokeWidth={1.6} />
      {zones ? (
        <>
          <T x={164} y={248} size={16} weight={600}>งานหลังด่าน</T>
          <T x={164} y={272} size={16} fill={MUTED}>ทำเมื่อได้คำตอบ</T>
        </>
      ) : (
        <T x={164} y={260} size={16} weight={600}>งานหลังด่าน</T>
      )}

      <SketchArrow seedKey="tg/out" x1={314} y1={198} x2={448} y2={198} stroke={outLit ? accent : INK} strokeWidth={outLit ? 2.6 : 1.8} />
      <T x={381} y={174} size={16} fill={outLit ? accent : INK}>ใบคำถาม</T>
      <SketchArrow
        seedKey="tg/answer"
        x1={448}
        y1={226}
        x2={314}
        y2={226}
        stroke={wrong ? danger : valueLit ? accent : INK}
        strokeWidth={valueLit ? 2.6 : 1.8}
      />
      <T x={381} y={252} size={16} fill={wrong ? danger : valueLit ? accent : INK}>
        {wrong ? 'object' : 'ใบตอบกลับ'}
      </T>

      {restartLit ? (
        <>
          <SketchArrow seedKey="tg/re1" x1={34} y1={300} x2={14} y2={300} stroke={accent} strokeWidth={2.2} />
          <SketchArrow seedKey="tg/re2" x1={14} y1={300} x2={14} y2={149} stroke={accent} strokeWidth={2.2} />
          <SketchArrow seedKey="tg/re3" x1={14} y1={149} x2={28} y2={149} stroke={accent} strokeWidth={2.2} />
          <T x={170} y={318} size={16} fill={accent}>เริ่มจากบรรทัดแรก</T>
        </>
      ) : null}
    </svg>
  );
}

export type ThrownStep = 'ok' | 'catch' | 'nodrawer';

/** `interrupt()` stops the tool by throwing; the runtime catches it and writes the pause into the drawer. */
export function Thrown({ step, highlight }: { step: ThrownStep; highlight?: 'throw' | 'save' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const caught = step === 'catch';
  const noDrawer = step === 'nodrawer';
  const saveLit = highlight === 'save';
  const throwLit = highlight === 'throw';
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label={
        caught
          ? 'exception ของ interrupt() ถูก try/catch ในตัว tool ดักไว้ จึงไม่วิ่งออกไปถึง runtime'
          : noDrawer
            ? 'exception วิ่งถึง runtime แต่ runtime ไม่มีลิ้นชักให้เขียนจุดหยุด'
            : 'exception วิ่งออกจาก tool ไปถึง runtime ซึ่งเขียนจุดหยุดลงลิ้นชัก'
      }
      fontFamily="var(--rs-font)"
    >
      <SketchRect
        seedKey="th/tool"
        x={14}
        y={56}
        w={152}
        h={160}
        rounded
        stroke={caught ? danger : INK}
        strokeWidth={caught ? 2.6 : 2}
        dashed={caught}
      />
      <T x={90} y={84} size={17} weight={700}>tool</T>
      <SketchRect seedKey="th/pause" x={26} y={104} w={128} h={36} rounded stroke={INK} strokeWidth={1.6} dashed />
      <T x={90} y={122} size={16} mono>interrupt()</T>
      <T x={90} y={164} size={16} fill={MUTED}>หยุดตรงนี้</T>
      {caught ? <T x={90} y={196} size={16} fill={danger} weight={600}>try/catch</T> : null}

      {caught ? (
        <>
          <SketchArrow seedKey="th/stub" x1={168} y1={122} x2={196} y2={122} stroke={danger} strokeWidth={2.2} dashed />
          <T x={214} y={122} size={18} fill={danger}>✕</T>
        </>
      ) : (
        <>
          <SketchArrow
            seedKey="th/throw"
            x1={168}
            y1={122}
            x2={286}
            y2={122}
            stroke={caught ? danger : accent}
            strokeWidth={caught || throwLit ? 3 : 2.4}
          />
          <T x={227} y={96} size={16} fill={accent}>exception</T>
        </>
      )}

      <SketchRect seedKey="th/runtime" x={292} y={78} w={156} h={88} rounded stroke={INK} strokeWidth={2} />
      <T x={370} y={104} size={17} weight={700}>runtime</T>
      <T x={370} y={132} size={16} fill={MUTED}>จับ exception</T>

      <SketchArrow
        seedKey="th/save"
        x1={370}
        y1={168}
        x2={370}
        y2={206}
        stroke={noDrawer ? danger : saveLit ? ok : INK}
        strokeWidth={noDrawer ? 2.6 : saveLit ? 2.8 : 1.8}
        dashed={noDrawer}
      />
      <T x={358} y={187} anchor="end" size={16} fill={noDrawer ? danger : saveLit ? ok : INK}>บันทึกจุดหยุด</T>

      <SketchRect
        seedKey="th/drawer"
        x={292}
        y={210}
        w={156}
        h={76}
        rounded
        stroke={noDrawer ? danger : saveLit ? ok : INK}
        strokeWidth={noDrawer ? 2.6 : saveLit ? 2.4 : 1.8}
        dashed={noDrawer}
      />
      <T x={370} y={236} size={17} weight={700} fill={noDrawer ? danger : INK}>
        {noDrawer ? 'ไม่มีลิ้นชัก' : 'ลิ้นชัก'}
      </T>
      <T x={370} y={262} size={16} mono fill={MUTED}>checkpointer</T>
    </svg>
  );
}
