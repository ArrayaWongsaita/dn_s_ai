// Part 46's drawings: a tool that stops mid-work for approval (ToolPause), and the pause travelling
// out of the tool to the runtime (PauseAway). One drawing per idea, the same picture growing by `step`.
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

export type ToolPauseStep = 'node' | 'pause' | 'value' | 'branch' | 'rerun' | 'zones';

export type ToolPauseMark = 'out' | 'payload' | 'value' | 'branch' | 'wrong' | 'zone1';

type ToolPauseProps = { step: ToolPauseStep; highlight?: ToolPauseMark };

/** Where the pause happens: a station of a graph (the Part 44 picture) or the tool the model called. */
export function ToolPause({ step, highlight }: ToolPauseProps) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');

  if (step === 'node') {
    return (
      <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="กราฟ: START ผ่านสถานี approval ที่มี interrupt() ไป END พร้อมใบคำถามออกและใบตอบกลับเข้า" fontFamily="var(--rs-font)">
        <SketchRect seedKey="tp/node/start" x={2} y={140} w={58} h={50} rounded stroke={INK} strokeWidth={1.8} />
        <T x={31} y={165} size={16} weight={600}>START</T>
        <SketchArrow seedKey="tp/node/e1" x1={62} y1={165} x2={146} y2={165} stroke={INK} strokeWidth={1.8} />
        <SketchRect seedKey="tp/node/station" x={150} y={120} w={160} h={92} rounded stroke={INK} strokeWidth={2} fill={accent} />
        <T x={230} y={144} size={17} weight={700}>approval</T>
        <T x={230} y={170} size={16} mono>interrupt()</T>
        <T x={230} y={196} size={16} fill={MUTED}>สถานี</T>
        <SketchArrow seedKey="tp/node/e2" x1={314} y1={165} x2={396} y2={165} stroke={INK} strokeWidth={1.8} />
        <SketchRect seedKey="tp/node/end" x={400} y={140} w={58} h={50} rounded stroke={INK} strokeWidth={1.8} />
        <T x={429} y={165} size={16} weight={600}>END</T>
        <SketchArrow seedKey="tp/node/out" x1={180} y1={118} x2={180} y2={74} stroke={accent} strokeWidth={2.4} />
        <T x={172} y={54} anchor="end" size={16} mono fill={accent}>__interrupt__</T>
        <SketchArrow seedKey="tp/node/in" x1={282} y1={74} x2={282} y2={116} stroke={INK} strokeWidth={1.8} />
        <T x={292} y={54} anchor="start" size={16}>ใบตอบกลับ</T>
      </svg>
    );
  }

  const zones = step === 'zones' || step === 'rerun';
  const branch = step === 'branch';
  const rerun = step === 'rerun';
  const valueShown = step === 'value' || highlight === 'value';
  const wrong = highlight === 'wrong';
  const outLit = highlight === 'out' || highlight === 'payload';
  const zone1Lit = highlight === 'zone1';
  const branchLit = highlight === 'branch' || branch;

  return (
    <svg className="rs-figure" viewBox="0 0 490 330" role="img" aria-label="กล่อง tool send_email: โค้ดก่อนด่าน, interrupt() ที่หยุดรอ, ใบคำถามออกและใบตอบกลับเข้า, งานหลังด่าน" fontFamily="var(--rs-font)">
      <SketchRect seedKey="tp/kitchen" x={150} y={2} w={160} h={32} rounded stroke={INK} strokeWidth={1.6} />
      <T x={230} y={18} size={16} weight={600}>ครัว (โมเดล)</T>
      <SketchArrow seedKey="tp/in-slip" x1={230} y1={34} x2={230} y2={58} stroke={outLit ? accent : INK} strokeWidth={outLit ? 2.6 : 1.8} />
      <T x={240} y={46} anchor="start" size={16} fill={outLit ? accent : INK}>ใบเบิก</T>

      <SketchRect seedKey="tp/tool" x={92} y={60} w={276} h={200} rounded stroke={INK} strokeWidth={2} />
      <T x={230} y={78} size={17} weight={700}>tool: send_email</T>

      <SketchRect
        seedKey="tp/zone-a"
        x={106}
        y={90}
        w={248}
        h={54}
        rounded
        stroke={zone1Lit ? danger : INK}
        strokeWidth={zone1Lit ? 2.6 : 1.6}
        fill={zone1Lit ? danger : undefined}
      />
      {zones ? (
        <>
          <T x={230} y={106} size={16} fill={zone1Lit ? danger : INK} weight={600}>โค้ดก่อนด่าน</T>
          <T x={230} y={130} size={16} fill={zone1Lit ? danger : MUTED}>รันซ้ำเมื่อ resume</T>
        </>
      ) : (
        <T x={230} y={117} size={16} fill={INK} weight={600}>โค้ดก่อนด่าน</T>
      )}

      <SketchRect seedKey="tp/pause" x={106} y={150} w={248} h={36} rounded stroke={INK} strokeWidth={1.6} dashed />
      <T x={valueShown ? 210 : 230} y={168} size={16} mono>{valueShown ? (wrong ? 'interrupt()' : 'interrupt() → true') : 'interrupt()'}</T>

      <SketchRect seedKey="tp/zone-c" x={106} y={192} w={248} h={64} rounded stroke={INK} strokeWidth={1.6} />
      {zones ? (
        <>
          <T x={230} y={212} size={16} weight={600}>งานหลังด่าน</T>
          <T x={230} y={238} size={16} fill={MUTED}>ทำเมื่อได้ใบตอบกลับ</T>
        </>
      ) : (
        <T x={230} y={224} size={16} weight={600}>งานหลังด่าน</T>
      )}

      <SketchArrow seedKey="tp/out" x1={370} y1={160} x2={436} y2={160} stroke={outLit ? accent : INK} strokeWidth={outLit ? 2.6 : 1.8} />
      <T x={374} y={138} anchor="start" size={16} fill={outLit ? accent : INK}>ใบคำถาม</T>
      <SketchArrow seedKey="tp/back" x1={436} y1={180} x2={370} y2={180} stroke={valueShown || wrong ? (wrong ? danger : accent) : INK} strokeWidth={valueShown || wrong ? 2.6 : 1.8} />
      <T x={374} y={202} anchor="start" size={16} fill={valueShown || wrong ? (wrong ? danger : accent) : INK}>
        {wrong ? 'object' : 'ใบตอบกลับ'}
      </T>

      {branchLit ? (
        <>
          <SketchArrow seedKey="tp/ok" x1={176} y1={260} x2={176} y2={296} stroke={ok} strokeWidth={2.4} />
          <T x={176} y={312} size={16} fill={ok}>ส่งอีเมล</T>
          <SketchArrow seedKey="tp/cancel" x1={284} y1={260} x2={284} y2={296} stroke={danger} strokeWidth={wrong ? 2.8 : 2} />
          <T x={284} y={312} size={16} fill={danger}>ยกเลิก</T>
        </>
      ) : null}

      {rerun ? (
        <>
          <SketchArrow seedKey="tp/re1" x1={110} y1={270} x2={46} y2={270} stroke={accent} strokeWidth={2.2} />
          <SketchArrow seedKey="tp/re2" x1={46} y1={270} x2={46} y2={117} stroke={accent} strokeWidth={2.2} />
          <SketchArrow seedKey="tp/re3" x1={46} y1={117} x2={88} y2={117} stroke={accent} strokeWidth={2.2} />
          <T x={106} y={296} size={16} fill={accent}>เริ่มจากบรรทัดแรก</T>
        </>
      ) : null}
    </svg>
  );
}

export type PauseAwayStep = 'ok' | 'catch' | 'nodrawer';

export type PauseAwayMark = 'throw' | 'save';

/** The pause leaves the tool as an exception and must reach the runtime, which saves it in the drawer. */
export function PauseAway({ step, highlight }: { step: PauseAwayStep; highlight?: PauseAwayMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');

  const caught = step === 'catch';
  const noDrawer = step === 'nodrawer';
  const saveLit = highlight === 'save';
  const throwLit = highlight === 'throw';

  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="exception วิ่งออกจากกล่อง tool ไปที่ runtime ซึ่งเขียนจุดหยุดลงลิ้นชัก" fontFamily="var(--rs-font)">
      <SketchRect seedKey="pa/tool" x={10} y={70} w={150} h={120} rounded stroke={INK} strokeWidth={2} />
      <T x={85} y={100} size={17} weight={700}>tool</T>
      <T x={85} y={128} size={16} mono>interrupt()</T>
      <T x={85} y={158} size={16} fill={MUTED}>หยุดตรงนี้</T>

      <SketchArrow seedKey="pa/throw" x1={162} y1={130} x2={caught ? 192 : 296} y2={130} stroke={caught ? danger : accent} strokeWidth={caught || throwLit ? 3 : 2.4} />
      <T x={229} y={92} size={16} fill={caught ? danger : accent}>exception</T>

      <SketchRect seedKey="pa/runtime" x={300} y={90} w={150} h={80} rounded stroke={INK} strokeWidth={2} />
      <T x={375} y={114} size={17} weight={700}>runtime</T>
      <T x={375} y={142} size={16} fill={MUTED}>จับ exception</T>

      <SketchArrow seedKey="pa/save" x1={375} y1={170} x2={375} y2={206} stroke={noDrawer ? danger : saveLit ? ok : INK} strokeWidth={noDrawer ? 2.6 : saveLit ? 2.8 : 1.8} />
      <T x={360} y={188} anchor="end" size={16} fill={noDrawer ? danger : saveLit ? ok : INK}>บันทึกจุดหยุด</T>

      <SketchRect
        seedKey="pa/drawer"
        x={300}
        y={208}
        w={150}
        h={64}
        rounded
        stroke={noDrawer ? danger : saveLit ? ok : INK}
        strokeWidth={noDrawer ? 2.6 : saveLit ? 2.4 : 1.8}
        dashed={noDrawer}
      />
      {noDrawer ? (
        <T x={375} y={240} size={16} fill={danger} weight={600}>ไม่มีลิ้นชัก</T>
      ) : (
        <>
          <T x={375} y={230} size={17} weight={700} fill={saveLit ? ok : INK}>ลิ้นชัก</T>
          <T x={375} y={256} size={16} mono fill={MUTED}>checkpointer</T>
        </>
      )}

      {caught ? (
        <>
          <SketchRect seedKey="pa/catch" x={196} y={108} w={80} h={44} rounded stroke={danger} strokeWidth={2.4} dashed />
          <T x={236} y={166} size={16} fill={danger} weight={600}>try/catch</T>
        </>
      ) : null}
    </svg>
  );
}
