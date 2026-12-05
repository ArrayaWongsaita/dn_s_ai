// Part 23's drawings: the thread's slips on the desk, the gate (middleware) on the way to the kitchen and
// the note that replaces the old slips — one scene, one step per slide — plus the two trigger spellings.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';
const SLIP_H = 18;
const SLIP_GAP = 20;

function Svg({ w, h, label, children }: { w: number; h: number; label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight, mono } = props;
  // 480 wide shrinks to about 360 px on a phone; 16 × 1.16 reads at about 13.9 px.
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size * 1.16} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

function Kitchen() {
  return (
    <g>
      <SketchRect seedKey="sd/kitchen" x={372} y={64} w={92} h={176} rounded stroke={INK} strokeWidth={1.8} />
      <T x={418} y={92} size={17} weight={700}>ครัว</T>
      <T x={418} y={120} size={16} fill={MUTED}>โมเดล</T>
      <T x={418} y={150} size={16} fill={MUTED}>ตอบ</T>
    </g>
  );
}

function Gate({ lit = false, danger = false, tag = 'ด่านก่อนครัว' }: { lit?: boolean; danger?: boolean; tag?: string }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const stroke = danger ? red : lit ? accent : INK;
  return (
    <g>
      <SketchRect seedKey="sd/gate" x={222} y={120} w={136} h={56} rounded stroke={stroke} strokeWidth={lit || danger ? 2.8 : 1.8} fill={danger ? red : lit ? accent : undefined} />
      <T x={290} y={138} size={16} mono weight={700} fill={danger ? red : INK}>middleware</T>
      <T x={290} y={160} size={16} fill={danger ? red : MUTED}>{tag}</T>
    </g>
  );
}

/** The old slips of the thread: a stack, more than a screen would hold. */
function Slips({ x = 28, y = 150, w = 168, rows = 6, fade = false, danger = false }: { x?: number; y?: number; w?: number; rows?: number; fade?: boolean; danger?: boolean }) {
  const red = roleColour('danger');
  return (
    <g opacity={fade ? 0.35 : 1}>
      {Array.from({ length: rows }, (_, index) => (
        <SketchRect
          key={index}
          seedKey={`sd/slip/${index}`}
          x={x}
          y={y + index * SLIP_GAP}
          w={w}
          h={SLIP_H}
          rounded
          stroke={danger ? red : INK}
          strokeWidth={danger ? 2 : 1.3}
          fill={index % 2 === 0 ? roleColour('primary') : roleColour('success')}
          fillOpacity={0.12}
        />
      ))}
    </g>
  );
}

/** The summary note: one slip that stands for the old part of the thread. */
function Note({ x = 28, y = 118, w = 168, h = 60, title = 'สรุป 1 ใบ', lit = false, danger = false, faded = false }: { x?: number; y?: number; w?: number; h?: number; title?: string; lit?: boolean; danger?: boolean; faded?: boolean }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const stroke = danger ? red : lit ? accent : INK;
  const lines = h > 54 ? 2 : 1;
  return (
    <g>
      <SketchRect seedKey="sd/note" x={x} y={y} w={w} h={h} rounded stroke={stroke} strokeWidth={lit || danger ? 2.8 : 1.8} fill={danger ? red : accent} fillOpacity={0.14} />
      <T x={x + w / 2} y={y + 18} size={16} weight={700} fill={danger ? red : INK}>{title}</T>
      {Array.from({ length: lines }, (_, index) => {
        const lineY = y + 36 + index * 14;
        const gone = faded && index > 0;
        return (
          <SketchLine
            key={index}
            seedKey={`sd/note-line/${index}`}
            x1={x + 16}
            y1={lineY}
            x2={x + w - 16 - index * 12}
            y2={lineY}
            stroke={danger ? red : MUTED}
            strokeWidth={gone ? 1 : 2.2}
            dashed={gone}
          />
        );
      })}
    </g>
  );
}

function Desk({ children, danger = false }: { children: ReactNode; danger?: boolean }) {
  const red = roleColour('danger');
  return (
    <g>
      <SketchRect seedKey="sd/desk" x={16} y={112} w={192} h={204} rounded stroke={danger ? red : MUTED} strokeWidth={danger ? 2 : 1.3} dashed />
      <T x={24} y={94} size={16} anchor="start" fill={danger ? red : MUTED}>ลิ้นชักของ thread</T>
      {children}
    </g>
  );
}

export type DeskStep = 'full' | 'hook' | 'summary' | 'writer' | 'threshold' | 'after' | 'again' | 'lossy' | 'compare' | 'no-trigger';
export type DeskMark = 'mw' | 'model' | 'trigger' | 'counter' | 'keep' | 'note';

export function SummaryDesk({ step, highlight }: { step: DeskStep; highlight?: DeskMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const muted = MUTED;

  if (step === 'compare') {
    return (
      <Svg w={480} h={330} label="โต๊ะที่เก็บทุกใบ เทียบกับโต๊ะที่เหลือโน้ตสรุปกับใบล่าสุด">
        <SketchRect seedKey="sd/cmp-l" x={8} y={40} w={220} h={252} rounded stroke={muted} strokeWidth={1.3} dashed />
        <T x={118} y={26} size={16} weight={700}>เก็บทุกใบ</T>
        <Slips x={32} y={84} w={172} rows={5} />
        <T x={118} y={196} size={16} weight={600}>21 ใบ ≈ 980</T>
        <T x={118} y={226} size={16} fill={muted}>ส่งทั้งกองทุกเทิร์น</T>

        <SketchRect seedKey="sd/cmp-r" x={252} y={40} w={220} h={252} rounded stroke={accent} strokeWidth={2} dashed />
        <T x={362} y={26} size={16} weight={700}>ย่อเป็นโน้ต</T>
        <Note x={274} y={60} w={176} h={60} title="สรุป 1 ใบ" lit />
        <Slips x={274} y={136} w={176} rows={4} />
        <T x={362} y={238} size={16} weight={600} fill={success}>6 ใบ ≈ 238</T>
        <T x={362} y={268} size={16} fill={muted}>โน้ต + 4 ใบ</T>
      </Svg>
    );
  }

  if (step === 'no-trigger') {
    return (
      <Svg w={480} h={330} label="สลิปบนโต๊ะทับกัน แต่ไม่มีด่านและไม่มีเกณฑ์ จึงไม่มีอะไรถูกย่อ">
        <Kitchen />
        <SketchArrow seedKey="sd/nt-path" x1={208} y1={148} x2={370} y2={148} stroke={danger} strokeWidth={2} />
        <SketchRect seedKey="sd/nt-gap" x={222} y={120} w={136} h={56} rounded stroke={danger} strokeWidth={2} dashed />
        <T x={290} y={138} size={16} weight={700} fill={danger}>ไม่มี trigger</T>
        <T x={290} y={160} size={16} fill={danger}>ไม่ย่อเลย</T>
        <Desk danger>
          <T x={112} y={132} size={16} fill={danger} weight={600}>ทับกันไปเรื่อย ๆ</T>
          <Slips y={156} rows={6} danger />
          <T x={112} y={296} size={16} weight={600} fill={danger}>22 ใบ ไม่มีโน้ต</T>
        </Desk>
      </Svg>
    );
  }

  const gated = step !== 'full';
  const noteOn = step === 'summary' || step === 'after' || step === 'again' || step === 'lossy';
  const keptOn = step === 'after' || step === 'again' || step === 'lossy';

  return (
    <Svg w={480} h={330} label="โต๊ะเก็บสลิปของ thread ไว้ agent ส่งเข้าครัวผ่านด่าน middleware">
      <Kitchen />
      {gated ? (
        <>
          <SketchArrow seedKey="sd/path-l" x1={208} y1={148} x2={220} y2={148} stroke={INK} strokeWidth={1.8} />
          <SketchArrow seedKey="sd/path-r" x1={360} y1={148} x2={370} y2={148} stroke={INK} strokeWidth={1.8} />
          <Gate
            lit={highlight === 'mw' || highlight === 'model' || step === 'summary'}
            danger={step === 'again'}
            tag={step === 'again' ? 'ย่อซ้ำ' : step === 'summary' ? 'ย่อของเก่า' : step === 'writer' ? 'โมเดลเขียน' : 'ด่านก่อนครัว'}
          />
        </>
      ) : (
        <SketchArrow seedKey="sd/path" x1={208} y1={148} x2={370} y2={148} stroke={INK} strokeWidth={2} />
      )}
      {step === 'summary' ? <SketchArrow seedKey="sd/gate-to-note" x1={220} y1={168} x2={200} y2={168} stroke={accent} strokeWidth={1.6} dashed /> : null}
      {step === 'again' ? (
        <>
          <SketchLine seedKey="sd/loop-a" x1={418} y1={244} x2={418} y2={300} stroke={danger} strokeWidth={1.6} dashed />
          <SketchLine seedKey="sd/loop-b" x1={418} y1={300} x2={298} y2={300} stroke={danger} strokeWidth={1.6} dashed />
          <SketchArrow seedKey="sd/loop-c" x1={298} y1={300} x2={298} y2={184} stroke={danger} strokeWidth={1.6} dashed />
          <T x={352} y={286} size={16} fill={danger}>เทิร์นถัดไป</T>
        </>
      ) : null}

      <Desk>
        {noteOn ? (
          <>
            <Note lit={highlight === 'note' && step !== 'again'} danger={step === 'again' || step === 'lossy'} faded={step === 'lossy'} title={step === 'again' ? 'สรุป (เขียนใหม่)' : 'สรุป 1 ใบ'} />
            {keptOn ? (
              <>
                <Slips y={188} rows={4} />
                {step === 'lossy' ? (
                  <T x={112} y={286} size={16} weight={600} fill={danger}>รายละเอียดหาย</T>
                ) : (
                  <T x={112} y={286} size={16} weight={600}>โน้ต 1 + เก็บ 4 = 6</T>
                )}
              </>
            ) : (
              <T x={112} y={204} size={16} weight={600} fill={muted}>ของเก่า → 1 ใบ</T>
            )}
          </>
        ) : (
          <>
            <Slips y={step === 'threshold' ? 168 : 150} rows={step === 'threshold' ? 4 : 6} fade={step === 'writer'} />
            {step === 'threshold' ? (
              <>
                <SketchRect seedKey="sd/pill" x={28} y={124} w={168} h={32} rounded stroke={highlight === 'trigger' || highlight === 'counter' ? accent : INK} strokeWidth={highlight === 'trigger' || highlight === 'counter' ? 2.6 : 1.4} fill={highlight === 'trigger' || highlight === 'counter' ? accent : undefined} />
                <T x={112} y={140} size={16} weight={700}>{highlight === 'counter' ? 'นับจากตัวอักษร' : 'เกณฑ์ 300 token'}</T>
                <T x={112} y={282} size={16} weight={600}>980 เกินเกณฑ์</T>
              </>
            ) : null}
            {step !== 'threshold' ? <T x={112} y={296} size={16} weight={600}>21 ใบ ≈ 980</T> : null}
          </>
        )}
      </Desk>

      {step === 'full' ? <T x={290} y={196} size={16} fill={muted}>ทั้งกองเข้าครัว</T> : null}
      {step === 'hook' ? <T x={290} y={196} size={16} fill={muted}>ทุกใบผ่านด่านนี้</T> : null}
      {step === 'threshold' ? <T x={290} y={196} size={16} fill={muted}>รอถึงเกณฑ์</T> : null}
      {step === 'summary' ? <T x={290} y={196} size={16} fill={accent} weight={600}>ย่อแล้วเขียนทับ</T> : null}
      {step === 'writer' ? <T x={290} y={196} size={16} fill={accent} weight={600}>โมเดล +1 ครั้ง</T> : null}
      {keptOn && step !== 'again' && step !== 'lossy' ? <T x={290} y={196} size={16} fill={muted}>ส่ง 6 ใบเข้าครัว</T> : null}
    </Svg>
  );
}

/** The two spellings of `trigger`: several values in one object (all must hold) or an array (any). */
export function TriggerForms() {
  const accent = roleColour('accent');
  const inks = roleColour('primary');
  return (
    <Svg w={480} h={330} label="object เดียวต้องครบทุกค่า กับ array ที่เงื่อนไขใดถึงก่อนก็ย่อ">
      <SketchRect seedKey="tf/l" x={8} y={40} w={220} h={252} rounded stroke={accent} strokeWidth={2} dashed />
      <T x={118} y={28} size={17} weight={700}>object เดียว</T>
      <SketchRect seedKey="tf/l1" x={26} y={86} w={184} h={44} rounded stroke={INK} strokeWidth={1.6} fill={inks} fillOpacity={0.12} />
      <T x={118} y={108} size={16} mono>tokens: 4000</T>
      <SketchRect seedKey="tf/l2" x={26} y={146} w={184} h={44} rounded stroke={INK} strokeWidth={1.6} fill={inks} fillOpacity={0.12} />
      <T x={118} y={168} size={16} mono>messages: 10</T>
      <T x={118} y={222} size={16} weight={700}>ต้องครบทุกค่า</T>
      <T x={118} y={248} size={16} fill={MUTED}>ถึง 4000 และ 10 ใบ</T>

      <SketchRect seedKey="tf/r" x={252} y={40} w={220} h={252} rounded stroke={accent} strokeWidth={2} dashed />
      <T x={362} y={28} size={17} weight={700}>array</T>
      <SketchRect seedKey="tf/r1" x={270} y={86} w={184} h={44} rounded stroke={INK} strokeWidth={1.6} fill={inks} fillOpacity={0.12} />
      <T x={362} y={108} size={16} mono>tokens: 3000</T>
      <SketchRect seedKey="tf/r2" x={270} y={146} w={184} h={44} rounded stroke={INK} strokeWidth={1.6} fill={inks} fillOpacity={0.12} />
      <T x={362} y={168} size={16} mono>messages: 6</T>
      <T x={362} y={222} size={16} weight={700}>อันใดถึงก่อน</T>
      <T x={362} y={248} size={16} fill={MUTED}>ถึง 3000 หรือ 6 ใบ</T>
    </Svg>
  );
}
