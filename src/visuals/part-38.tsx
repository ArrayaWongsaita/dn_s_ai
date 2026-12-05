// Part 38's drawing: the order folder (state) runs through the same station again
// and again through a signpost (router) that sends it back, or out the END door.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchPath, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 18, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

export type LoopMapStep = 'branch' | 'loop' | 'exit' | 'noExit' | 'limit' | 'nested';
export type LoopMapMark = 'back' | 'exit' | 'count' | 'meter';

export function LoopMap({ step, highlight }: { step: LoopMapStep; highlight?: LoopMapMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');

  if (step === 'branch') {
    return (
      <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="กราฟทางแยกจาก Part 37: START ผ่านป้ายทางแยกไป big หรือ small แล้วจบที่ END" fontFamily="var(--rs-font)">
        <SketchRect seedKey="lm/br/start" x={12} y={140} w={46} h={56} rounded stroke={INK} strokeWidth={1.8} />
        <T x={35} y={122} size={17} weight={600}>START</T>
        <SketchRect seedKey="lm/br/sign" x={122} y={130} w={126} h={76} rounded stroke={INK} strokeWidth={1.8} />
        <T x={185} y={154} size={17} weight={700}>ป้ายทางแยก</T>
        <T x={185} y={182} size={16} mono fill={MUTED}>value &gt; 10?</T>
        <SketchRect seedKey="lm/br/big" x={300} y={60} w={100} h={52} rounded stroke={INK} strokeWidth={1.8} />
        <T x={350} y={86} size={18} weight={700}>big</T>
        <SketchRect seedKey="lm/br/small" x={300} y={214} w={100} h={52} rounded stroke={INK} strokeWidth={1.8} />
        <T x={350} y={240} size={18} weight={700}>small</T>
        <SketchRect seedKey="lm/br/end" x={402} y={140} w={46} h={56} rounded stroke={INK} strokeWidth={1.8} />
        <T x={425} y={168} size={17} weight={600}>END</T>
        <SketchArrow seedKey="lm/br/a1" x1={58} y1={168} x2={120} y2={168} stroke={INK} strokeWidth={1.8} />
        <SketchArrow seedKey="lm/br/a2" x1={248} y1={156} x2={298} y2={88} stroke={INK} strokeWidth={1.8} />
        <SketchArrow seedKey="lm/br/a3" x1={248} y1={180} x2={298} y2={238} stroke={INK} strokeWidth={1.8} />
        <SketchArrow seedKey="lm/br/a4" x1={400} y1={86} x2={402} y2={152} stroke={INK} strokeWidth={1.8} />
        <SketchArrow seedKey="lm/br/a5" x1={400} y1={240} x2={402} y2={184} stroke={INK} strokeWidth={1.8} />
      </svg>
    );
  }

  const isLimit = step === 'limit' || step === 'nested';
  const isNested = step === 'nested';
  const count = step === 'loop' ? 0 : 5;
  const backLit = highlight === 'back';
  const exitLit = highlight === 'exit';
  const countLit = highlight === 'count';
  const meterLit = highlight === 'meter';
  const ret = step === 'noExit' ? danger : backLit ? accent : INK;
  const exit = step === 'noExit' ? MUTED : exitLit ? accent : INK;
  const endStroke = step === 'noExit' ? danger : exitLit ? accent : INK;

  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="กราฟลูป: START ผ่านสถานี tick ไปป้ายทางแยก แล้ววนกลับ tick หรือออกที่ END" fontFamily="var(--rs-font)">
      <SketchRect seedKey="lm/start" x={12} y={62} w={46} h={56} rounded stroke={INK} strokeWidth={1.8} />
      <T x={35} y={44} size={17} weight={600}>START</T>
      <SketchRect seedKey="lm/tick" x={132} y={38} w={128} h={84} rounded stroke={INK} strokeWidth={1.8} />
      <T x={196} y={64} size={18} weight={700}>tick</T>
      <T x={196} y={92} size={16} fill={MUTED}>สถานี</T>

      <SketchRect seedKey="lm/sign" x={312} y={40} w={132} h={80} rounded stroke={INK} strokeWidth={1.8} />
      <T x={378} y={64} size={17} weight={700}>ป้ายทางแยก</T>
      <T x={378} y={92} size={16} mono>count &lt; 5?</T>

      <SketchArrow seedKey="lm/a1" x1={58} y1={80} x2={128} y2={80} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="lm/a2" x1={260} y1={80} x2={308} y2={80} stroke={INK} strokeWidth={1.8} />

      <SketchRect seedKey="lm/end" x={348} y={192} w={100} h={64} rounded stroke={endStroke} strokeWidth={exitLit ? 2.6 : 1.8} />
      <T x={398} y={214} size={18} weight={700} fill={step === 'noExit' ? danger : INK}>END</T>
      <T x={398} y={240} size={16} fill={MUTED}>ทางออก</T>

      <SketchArrow seedKey="lm/exit" x1={410} y1={120} x2={410} y2={192} stroke={exit} strokeWidth={exitLit ? 2.6 : 1.8} dashed={step === 'noExit'} />
      {step === 'noExit' ? (
        <>
          <T x={398} y={272} size={16} fill={danger}>ไปไม่ถึง END</T>
          <T x={428} y={176} size={20} weight={700} fill={danger}>✗</T>
        </>
      ) : (
        <T x={400} y={158} anchor="end" size={16} fill={exitLit ? accent : MUTED}>ครบ 5</T>
      )}

      {/* the folder comes back to tick until the signpost says END */}
      <SketchPath seedKey="lm/back" d="M330,120 V152 H196 V126" stroke={ret} strokeWidth={backLit || step === 'noExit' ? 2.6 : 1.8} />
      <SketchLine seedKey="lm/back/h1" x1={196} y1={126} x2={188} y2={138} stroke={ret} strokeWidth={backLit || step === 'noExit' ? 2.6 : 1.8} />
      <SketchLine seedKey="lm/back/h2" x1={196} y1={126} x2={204} y2={138} stroke={ret} strokeWidth={backLit || step === 'noExit' ? 2.6 : 1.8} />
      <T x={263} y={138} size={16} fill={step === 'noExit' ? danger : backLit ? accent : MUTED}>วนต่อ</T>

      {!isNested ? (
        <>
          <SketchRect seedKey="lm/folder" x={28} y={176} w={296} h={128} rounded stroke={countLit ? accent : INK} strokeWidth={countLit ? 2.6 : 1.8} />
          <T x={44} y={196} anchor="start" size={17} weight={700}>แฟ้มออเดอร์</T>
          <T x={48} y={230} anchor="start" mono size={16} fill={countLit ? accent : INK}>count</T>
          <T x={130} y={230} anchor="start" mono size={17} weight={700} fill={countLit ? accent : INK}>{count}</T>
          {isLimit ? (
            <>
              <T x={44} y={262} anchor="start" size={16} fill={meterLit ? accent : INK}>super-step 6 / 25</T>
              <SketchLine seedKey="lm/meter" x1={44} y1={280} x2={308} y2={280} stroke={MUTED} strokeWidth={2} />
              <SketchLine seedKey="lm/meter/fill" x1={44} y1={280} x2={107} y2={280} stroke={accent} strokeWidth={5} />
            </>
          ) : null}
        </>
      ) : (
        <>
          <SketchRect seedKey="lm/config" x={28} y={168} w={296} h={136} rounded stroke={danger} strokeWidth={2} />
          <T x={44} y={188} anchor="start" size={17} weight={700}>config</T>
          <T x={46} y={214} anchor="start" mono size={16}>{'{ configurable: {'}</T>
          <T x={54} y={236} anchor="start" mono size={16} fill={danger}>recursionLimit: 5</T>
          <SketchLine seedKey="lm/config/strike" x1={50} y1={236} x2={212} y2={236} stroke={danger} strokeWidth={2} />
          <T x={46} y={258} anchor="start" mono size={16}>{'} }'}</T>
          <T x={314} y={236} anchor="end" size={16} fill={danger}>ถูกเมิน</T>
          <T x={44} y={282} anchor="start" size={16} fill={danger}>ใช้ 25 / 25</T>
          <SketchLine seedKey="lm/config/meter" x1={44} y1={298} x2={308} y2={298} stroke={danger} strokeWidth={5} />
        </>
      )}
    </svg>
  );
}

/** A narrow vertical flow for a short list of steps. */
export function LoopFlow({ steps }: { steps: string[] }) {
  const W = 340;
  const BOX = 42;
  const GAP = 22;
  const H = 14 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((step, index) => {
        const y = 6 + index * (BOX + GAP);
        return (
          <g key={index}>
            <SketchRect seedKey={`lf/${index}`} x={26} y={y} w={W - 52} h={BOX} rounded stroke={index === 0 ? accent : INK} strokeWidth={index === 0 ? 2.4 : 1.6} />
            <T x={W / 2} y={y + BOX / 2} size={18} weight={600}>{step}</T>
            {index < steps.length - 1 ? <SketchArrow seedKey={`lf/a/${index}`} x1={W / 2} y1={y + BOX + 2} x2={W / 2} y2={y + BOX + GAP - 2} stroke={INK} strokeWidth={1.7} /> : null}
          </g>
        );
      })}
    </svg>
  );
}
