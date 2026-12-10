// Part 38's drawings: the station a signpost sends back to itself, the state folder it drags
// around with its count, and the ceiling that stops a loop whose exit is missing.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchPath, SketchRect, roleColour } from '../components';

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

/* ------------------------------------------------------------------ */
/* 1. five stations in a row: a graph that cannot run one of them twice */
/* ------------------------------------------------------------------ */

const CHAIN_W = 52;
const CHAIN_GAP = 26;
const CHAIN_N = 5;

export function StationChain() {
  const total = CHAIN_N * CHAIN_W + (CHAIN_N - 1) * CHAIN_GAP;
  const x0 = (440 - total) / 2;
  const y = 22;
  const h = 54;
  return (
    <svg className="rs-figure" viewBox="0 0 440 132" role="img" aria-label="กราฟที่ไม่มีลูป: ห้าสถานี tick ต่อกันเพื่อให้ครบห้ารอบ" fontFamily="var(--rs-font)">
      {Array.from({ length: CHAIN_N }, (_, i) => {
        const x = x0 + i * (CHAIN_W + CHAIN_GAP);
        return (
          <g key={i}>
            <SketchRect seedKey={`sc/box/${i}`} x={x} y={y} w={CHAIN_W} h={h} rounded stroke={INK} strokeWidth={1.8} />
            <T x={x + CHAIN_W / 2} y={y + h / 2} size={18} weight={700}>tick</T>
            {i < CHAIN_N - 1 ? (
              <SketchArrow seedKey={`sc/a/${i}`} x1={x + CHAIN_W + 2} y1={y + h / 2} x2={x + CHAIN_W + CHAIN_GAP - 2} y2={y + h / 2} stroke={INK} strokeWidth={1.7} head={8} />
            ) : null}
          </g>
        );
      })}
      <SketchLine seedKey="sc/br/line" x1={x0} y1={96} x2={x0 + total} y2={96} stroke={MUTED} strokeWidth={1.6} />
      <SketchLine seedKey="sc/br/l" x1={x0} y1={96} x2={x0} y2={90} stroke={MUTED} strokeWidth={1.6} />
      <SketchLine seedKey="sc/br/r" x1={x0 + total} y1={96} x2={x0 + total} y2={90} stroke={MUTED} strokeWidth={1.6} />
      <T x={x0 + total / 2} y={114} size={16} fill={MUTED}>5 สถานี</T>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* 2. the loop: one station, a signpost, a way back and a door out      */
/* ------------------------------------------------------------------ */

export type LoopStep = 'loop' | 'noExit' | 'limit' | 'nested';
export type LoopMark = 'back' | 'exit' | 'count' | 'meter';

const START = { x: 10, y: 46, w: 48, h: 52 };
const TICK = { x: 104, y: 32, w: 132, h: 84 };
const SIGN = { x: 284, y: 32, w: 164, h: 84 };
const END = { x: 340, y: 196, w: 104, h: 64 };
const PANEL = { x: 10, y: 176, w: 300, h: 100 };
const METER_Y = 302;

/** The width the meter fills: how many of the allowed steps this run used. */
const barLength = (used: number, allowed: number) => Math.round((162 * Math.min(used, allowed)) / allowed);

export function LoopMap({ step, highlight }: { step: LoopStep; highlight?: LoopMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');

  /** A graph with no way out: the exit is drawn but never taken. */
  const sealed = step === 'noExit' || step === 'nested';
  const backLit = highlight === 'back';
  const exitLit = highlight === 'exit';
  const countLit = highlight === 'count';
  const meterLit = highlight === 'meter';
  const backStroke = step === 'noExit' ? danger : backLit ? accent : INK;
  const exitStroke = sealed ? MUTED : exitLit ? accent : INK;
  const endStroke = sealed ? MUTED : exitLit ? accent : INK;
  const meterColour = step === 'nested' ? danger : accent;

  return (
    <svg className="rs-figure" viewBox="0 0 460 322" role="img" aria-label="กราฟลูป: ประตู START ไปสถานี tick ไปป้ายทางแยก แล้ววนกลับ tick หรือออกที่ END พร้อมแฟ้มออเดอร์ที่เก็บ count และแถบขั้นที่ใช้ไป" fontFamily="var(--rs-font)">
      {/* the doors and the station */}
      <SketchRect seedKey="lm/start" x={START.x} y={START.y} w={START.w} h={START.h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={START.x + START.w / 2} y={30} size={16} weight={700}>START</T>
      <SketchRect seedKey="lm/tick" x={TICK.x} y={TICK.y} w={TICK.w} h={TICK.h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={TICK.x + TICK.w / 2} y={60} size={18} weight={700}>tick</T>
      <T x={TICK.x + TICK.w / 2} y={90} size={16} fill={MUTED}>สถานี</T>

      {/* the signpost that answers with a name */}
      <SketchRect seedKey="lm/sign" x={SIGN.x} y={SIGN.y} w={SIGN.w} h={SIGN.h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={SIGN.x + SIGN.w / 2} y={58} size={17} weight={700}>ป้ายทางแยก</T>
      <T x={SIGN.x + SIGN.w / 2} y={88} size={16} mono>count &lt; 5?</T>

      <SketchArrow seedKey="lm/a1" x1={62} y1={72} x2={100} y2={72} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="lm/a2" x1={240} y1={72} x2={280} y2={72} stroke={INK} strokeWidth={1.8} />

      {/* the door out */}
      <SketchRect seedKey="lm/end" x={END.x} y={END.y} w={END.w} h={END.h} rounded stroke={endStroke} strokeWidth={exitLit ? 2.6 : 1.8} />
      <T x={END.x + END.w / 2} y={220} size={18} weight={700} fill={sealed ? MUTED : INK}>END</T>
      <T x={END.x + END.w / 2} y={246} size={16} fill={sealed ? danger : exitLit ? accent : MUTED}>{sealed ? 'ไปไม่ถึง' : 'ทางออก'}</T>

      <SketchArrow seedKey="lm/exit" x1={396} y1={118} x2={396} y2={192} stroke={exitStroke} strokeWidth={exitLit ? 2.6 : 1.8} dashed={sealed} />
      {sealed ? null : <T x={386} y={154} anchor="end" size={16} fill={exitLit ? accent : MUTED}>ครบ 5</T>}

      {/* the way back to the same station */}
      <SketchPath seedKey="lm/back" d="M330,118 V150 H170 V122" stroke={backStroke} strokeWidth={backLit || step === 'noExit' ? 2.6 : 1.8} />
      <SketchLine seedKey="lm/back/h1" x1={170} y1={120} x2={162} y2={132} stroke={backStroke} strokeWidth={backLit || step === 'noExit' ? 2.6 : 1.8} />
      <SketchLine seedKey="lm/back/h2" x1={170} y1={120} x2={178} y2={132} stroke={backStroke} strokeWidth={backLit || step === 'noExit' ? 2.6 : 1.8} />
      <T x={196} y={134} anchor="start" size={16} fill={step === 'noExit' ? danger : backLit ? accent : MUTED}>วนต่อ</T>

      {/* the state folder, or the config someone put in the wrong place */}
      {step === 'nested' ? (
        <>
          <SketchRect seedKey="lm/config" x={PANEL.x} y={PANEL.y} w={PANEL.w} h={PANEL.h} rounded stroke={danger} strokeWidth={2} />
          <T x={26} y={200} anchor="start" size={16} mono>{'{ configurable: {'}</T>
          <T x={34} y={228} anchor="start" size={16} mono fill={danger}>recursionLimit: 5</T>
          <SketchLine seedKey="lm/config/strike" x1={32} y1={228} x2={206} y2={228} stroke={danger} strokeWidth={2} />
          <T x={26} y={256} anchor="start" size={16} mono>{'} }'}</T>
        </>
      ) : (
        <>
          <SketchRect seedKey="lm/folder" x={PANEL.x} y={PANEL.y} w={PANEL.w} h={PANEL.h} rounded stroke={countLit ? accent : INK} strokeWidth={countLit ? 2.6 : 1.8} />
          <T x={26} y={196} anchor="start" size={16} weight={700}>แฟ้มออเดอร์</T>
          <SketchLine seedKey="lm/folder/rule" x1={22} y1={214} x2={298} y2={214} stroke={MUTED} strokeWidth={1} />
          <T x={26} y={240} anchor="start" size={16} mono fill={countLit ? accent : MUTED}>count</T>
          <T x={104} y={240} anchor="start" size={18} mono weight={700} fill={countLit ? accent : INK}>5</T>
        </>
      )}

      {/* how much of the ceiling the run used: a label, a gauge and the number */}
      {step === 'limit' || step === 'nested' ? (
        <>
          <T x={26} y={METER_Y} anchor="start" size={16} fill={meterLit ? accent : INK}>ขั้น</T>
          <SketchLine seedKey="lm/meter/track" x1={70} y1={METER_Y} x2={232} y2={METER_Y} stroke={MUTED} strokeWidth={6} />
          <SketchLine
            seedKey="lm/meter/fill"
            x1={70}
            y1={METER_Y}
            x2={70 + barLength(step === 'nested' ? 25 : 6, 25)}
            y2={METER_Y}
            stroke={step === 'nested' ? danger : accent}
            strokeWidth={6}
          />
          <T x={254} y={METER_Y} anchor="start" size={16} mono fill={step === 'nested' ? danger : meterLit ? accent : INK}>
            {step === 'nested' ? '25 / 25' : '6 / 25'}
          </T>
        </>
      ) : null}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* 3. the same loop, counted in steps: five rounds and the way out      */
/* ------------------------------------------------------------------ */

const STEP_W = 64;
const STEP_GAP = 8;
const STEP_N = 6;

export function StepRow() {
  const accent = roleColour('accent');
  const total = STEP_N * STEP_W + (STEP_N - 1) * STEP_GAP;
  const x0 = (460 - total) / 2;
  const y = 30;
  const h = 58;
  return (
    <svg className="rs-figure" viewBox="0 0 460 132" role="img" aria-label="หกขั้นของการรัน: tick ห้าขั้นแล้วออกที่ END อีกหนึ่งขั้น" fontFamily="var(--rs-font)">
      {Array.from({ length: STEP_N }, (_, i) => {
        const x = x0 + i * (STEP_W + STEP_GAP);
        const last = i === STEP_N - 1;
        return (
          <g key={i}>
            <SketchRect seedKey={`sr/box/${i}`} x={x} y={y} w={STEP_W} h={h} rounded stroke={last ? accent : INK} strokeWidth={last ? 2.4 : 1.8} />
            <T x={x + STEP_W / 2} y={y + h / 2} size={18} weight={700} fill={last ? accent : INK}>{last ? 'END' : 'tick'}</T>
            <T x={x + STEP_W / 2} y={y + h + 22} size={16} fill={last ? accent : MUTED}>{i + 1}</T>
          </g>
        );
      })}
    </svg>
  );
}
