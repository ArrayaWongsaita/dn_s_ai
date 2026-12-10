// Part 44's drawings: one graph, drawn in the same place on every slide.
// `PauseDesk` grows the pause: a graph that runs to END by itself → the same station with interrupt()
// inside → the question card leaving through __interrupt__ → the drawer (checkpointer) that keeps the
// paused work under its thread_id. `ResumeDesk` grows the reply: the Command card coming back in, the
// station starting over from its first line, and the two threads that are easy to mix up.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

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
  // The drawing is about 360 px wide on a phone: 16 in a 460-wide viewBox reads at about 12.5 px.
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

/* Everything that never moves between the two drawings. */
const FRAME = { x: 8, y: 98, w: 312, h: 128 };
const START = { x: 30, y: 130, w: 58, h: 36 };
const NODE = { x: 110, y: 110, w: 132, h: 76 };
const END = { x: 256, y: 130, w: 52, h: 36 };
const CARD = { x: 90, y: 4, w: 172, h: 66 };
const DRAWER = { x: 8, y: 238, w: 444, h: 94 };
const CX = NODE.x + NODE.w / 2;
const ECX = END.x + END.w / 2;

/** The graph: START → approval → END, with the call inside the station when there is one. */
function Graph({ call, station = 'plain', end = 'plain', caught = false }: {
  call: boolean;
  station?: 'plain' | 'lit' | 'danger';
  end?: 'plain' | 'reached';
  caught?: boolean;
}) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const stroke = station === 'lit' ? accent : station === 'danger' ? danger : INK;
  return (
    <>
      <SketchRect seedKey="pd/frame" x={FRAME.x} y={FRAME.y} w={FRAME.w} h={FRAME.h} rounded stroke={MUTED} strokeWidth={1.2} dashed />
      <T x={FRAME.x + FRAME.w - 10} y={112} anchor="end" fill={MUTED}>กราฟ</T>
      <SketchRect seedKey="pd/start" x={START.x} y={START.y} w={START.w} h={START.h} rounded stroke={INK} strokeWidth={1.6} />
      <T x={START.x + START.w / 2} y={148} mono weight={700}>START</T>
      <SketchArrow seedKey="pd/a1" x1={90} y1={148} x2={106} y2={148} stroke={INK} strokeWidth={1.7} head={10} />
      <SketchRect
        seedKey="pd/node"
        x={NODE.x}
        y={NODE.y}
        w={NODE.w}
        h={NODE.h}
        rounded
        stroke={stroke}
        strokeWidth={station === 'plain' ? 1.9 : 2.6}
        fill={station === 'lit' ? accent : undefined}
      />
      <T x={CX} y={132} size={17} weight={700}>approval</T>
      {call ? (
        <T x={CX} y={162} mono fill={station === 'danger' ? danger : INK}>interrupt()</T>
      ) : (
        <T x={CX} y={162} fill={MUTED}>สถานี</T>
      )}
      <SketchArrow seedKey="pd/a2" x1={244} y1={148} x2={252} y2={148} stroke={INK} strokeWidth={1.7} head={10} />
      <SketchRect
        seedKey="pd/end"
        x={END.x}
        y={END.y}
        w={END.w}
        h={END.h}
        rounded
        stroke={end === 'reached' ? success : INK}
        strokeWidth={end === 'reached' ? 2.2 : 1.6}
        fill={end === 'reached' ? success : undefined}
      />
      <T x={ECX} y={148} mono weight={700}>END</T>
      {caught ? (
        <>
          <SketchRect seedKey="pd/caught" x={100} y={104} w={152} h={88} rounded stroke={danger} strokeWidth={2.2} dashed />
          <T x={CX} y={208} mono fill={danger}>try/catch</T>
        </>
      ) : null}
    </>
  );
}

/** What invoke returns after the pause: the question card, or an empty slot where it would be. */
function QuestionCard({ lit, absent }: { lit?: boolean; absent?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const stroke = absent ? danger : lit ? accent : INK;
  return (
    <>
      <SketchRect
        seedKey="pd/card"
        x={CARD.x}
        y={CARD.y}
        w={CARD.w}
        h={CARD.h}
        rounded
        stroke={stroke}
        strokeWidth={lit || absent ? 2.4 : 1.8}
        fill={lit ? accent : undefined}
        dashed={absent}
      />
      {absent ? (
        <>
          <T x={CX} y={27} fill={danger}>ไม่มี</T>
          <T x={CX} y={55} mono fill={danger}>__interrupt__</T>
        </>
      ) : (
        <>
          <T x={CX} y={27} mono weight={700} fill={lit ? accent : INK}>__interrupt__</T>
          <T x={CX} y={55} mono fill={MUTED}>{'[{ id, value }]'}</T>
        </>
      )}
    </>
  );
}

/** The reply that goes back in: new Command({ resume }), or the plain input that asks again. */
function ReplyCard({ lit, wrong }: { lit?: boolean; wrong?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const stroke = wrong ? danger : lit ? accent : INK;
  return (
    <>
      <SketchRect
        seedKey="pd/reply"
        x={CARD.x}
        y={CARD.y}
        w={CARD.w}
        h={CARD.h}
        rounded
        stroke={stroke}
        strokeWidth={lit || wrong ? 2.4 : 1.8}
        fill={lit ? accent : undefined}
      />
      {wrong ? (
        <>
          <T x={CX} y={27} mono weight={700} fill={danger}>{'invoke({})'}</T>
          <T x={CX} y={55} fill={danger}>ไม่มี resume</T>
          <SketchLine seedKey="pd/x1" x1={232} y1={16} x2={248} y2={32} stroke={danger} strokeWidth={2.4} />
          <SketchLine seedKey="pd/x2" x1={232} y1={32} x2={248} y2={16} stroke={danger} strokeWidth={2.4} />
        </>
      ) : (
        <>
          <T x={CX} y={27} mono weight={700} fill={lit ? accent : INK}>Command</T>
          <T x={CX} y={55} mono fill={MUTED}>{'{ resume: true }'}</T>
        </>
      )}
    </>
  );
}

/** The drawer under the graph: the paused work, and where the graph is waiting. */
function Drawer({ lit, missing }: { lit?: boolean; missing?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  if (missing) {
    return (
      <>
        <SketchRect seedKey="pd/drawer" x={DRAWER.x} y={DRAWER.y} w={DRAWER.w} h={DRAWER.h} rounded stroke={danger} strokeWidth={2.4} dashed />
        <T x={26} y={260} anchor="start" weight={700} fill={danger}>ไม่มีลิ้นชัก</T>
        <T x={26} y={288} anchor="start" mono fill={danger}>No checkpointer set</T>
      </>
    );
  }
  return (
    <>
      <SketchRect
        seedKey="pd/drawer"
        x={DRAWER.x}
        y={DRAWER.y}
        w={DRAWER.w}
        h={DRAWER.h}
        rounded
        stroke={lit ? accent : INK}
        strokeWidth={lit ? 2.6 : 1.8}
        fill={lit ? accent : undefined}
      />
      <T x={26} y={260} anchor="start" weight={700}>ลิ้นชัก · checkpointer</T>
      <T x={26} y={288} anchor="start" mono>thread_id: interrupt-demo-1</T>
      <T x={26} y={316} anchor="start" mono>{"next: ['approval']"}</T>
      <T x={DRAWER.x + DRAWER.w - 16} y={316} anchor="end" mono fill={MUTED}>getState()</T>
    </>
  );
}

/** Two drawers: the paused work is in one thread, the other has nothing. */
function Drawers() {
  const danger = roleColour('danger');
  return (
    <>
      <SketchRect seedKey="pd/slot-a" x={8} y={DRAWER.y} w={296} h={DRAWER.h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={22} y={260} anchor="start" weight={700}>ลิ้นชัก</T>
      <T x={22} y={288} anchor="start" mono>thread_id: interrupt-demo-1</T>
      <T x={22} y={316} anchor="start" mono>{"next: ['approval']"}</T>
      <SketchRect seedKey="pd/slot-b" x={312} y={DRAWER.y} w={140} h={DRAWER.h} rounded stroke={danger} strokeWidth={2.2} />
      <T x={326} y={260} anchor="start" weight={700} fill={danger}>thread อื่น</T>
      <T x={326} y={288} anchor="start" fill={MUTED}>ว่าง</T>
    </>
  );
}

export type PauseStep = 'run' | 'pause' | 'result' | 'drawer' | 'noSaver' | 'tryCatch';
export type PauseMark = 'station' | 'payload' | 'result' | 'drawer';

export function PauseDesk({ step, highlight }: { step: PauseStep; highlight?: PauseMark }) {
  const accent = roleColour('accent');
  const lit = (mark: PauseMark) => highlight === mark;
  const paused = step === 'pause' || step === 'result' || step === 'drawer';
  const noCard = step === 'noSaver' || step === 'tryCatch';
  const station = step === 'noSaver' ? 'danger' : step === 'pause' && lit('station') ? 'lit' : 'plain';
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 344"
      role="img"
      aria-label="กราฟ START ไปสถานี approval ไป END: สถานียกใบคำถามออกมาเป็น __interrupt__ และงานที่ค้างอยู่ในลิ้นชักตาม thread_id"
      fontFamily="var(--rs-font)"
    >
      <Graph
        call={step !== 'run'}
        station={station}
        end={step === 'tryCatch' ? 'reached' : 'plain'}
        caught={step === 'tryCatch'}
      />
      {paused ? <QuestionCard lit={lit('result')} /> : null}
      {noCard ? <QuestionCard absent /> : null}
      {paused ? (
        <>
          <SketchArrow
            seedKey="pd/out"
            x1={CX}
            y1={108}
            x2={CX}
            y2={74}
            stroke={lit('payload') ? accent : INK}
            strokeWidth={lit('payload') ? 2.6 : 1.8}
          />
          <T x={CX + 12} y={82} anchor="start" fill={lit('payload') ? accent : MUTED}>payload</T>
        </>
      ) : null}
      {step === 'noSaver' ? <Drawer missing /> : null}
      {paused ? <Drawer lit={lit('drawer')} /> : null}
    </svg>
  );
}

export type ResumeStep = 'command' | 'replay' | 'wrongThread' | 'plain';
export type ResumeMark = 'command' | 'replay';

export function ResumeDesk({ step, highlight }: { step: ResumeStep; highlight?: ResumeMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const wrong = step === 'plain';
  const replaying = step === 'replay';
  const commandLit = highlight === 'command';
  const replayLit = highlight === 'replay' && replaying;
  const wire = wrong ? danger : commandLit || replayLit ? accent : INK;
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 344"
      role="img"
      aria-label="Command { resume } ส่งคำตอบกลับเข้าสถานีเดิม แล้วสถานีเริ่มใหม่ตั้งแต่บรรทัดแรก"
      fontFamily="var(--rs-font)"
    >
      <Graph call station="plain" />
      <ReplyCard lit={commandLit} wrong={wrong} />
      <SketchArrow seedKey="pd/in" x1={CX} y1={74} x2={CX} y2={replaying ? 118 : 108} stroke={wire} strokeWidth={wrong || commandLit || replayLit ? 2.6 : 1.8} />
      <T x={CX + 12} y={82} anchor="start" fill={wrong ? danger : commandLit || replayLit ? accent : MUTED}>
        {wrong ? 'ถามซ้ำ' : replayLit ? 'เริ่มบรรทัดแรก' : 'resume'}
      </T>
      {step === 'wrongThread' ? <Drawers /> : <Drawer />}
    </svg>
  );
}
