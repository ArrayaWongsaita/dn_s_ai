// Part 23's drawings: the thread's messages on the desk, the middleware gate on the way to the kitchen,
// the summary note that replaces the old messages, and the two spellings of trigger.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Svg({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox="0 0 480 330" role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight, mono } = props;
  // 480 units shrink to about 360 px on a phone; 16 × 1.16 is about 13.9 px there.
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      dominantBaseline="central"
      fontSize={size * 1.16}
      fill={fill}
      fontWeight={weight}
      fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}
    >
      {children}
    </text>
  );
}

function Kitchen() {
  return (
    <g>
      <SketchRect seedKey="sd/kitchen" x={368} y={52} w={96} h={180} rounded stroke={INK} strokeWidth={1.8} />
      <T x={416} y={122} size={17} weight={700}>ครัว</T>
      <T x={416} y={160} size={16} fill={MUTED}>โมเดล</T>
    </g>
  );
}

function Gate({ lit = false, danger = false, tag = 'ด่านก่อนครัว' }: { lit?: boolean; danger?: boolean; tag?: string }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const stroke = danger ? red : lit ? accent : INK;
  return (
    <g>
      <SketchRect seedKey="sd/gate" x={224} y={116} w={136} h={64} rounded stroke={stroke} strokeWidth={lit || danger ? 2.8 : 1.8} fill={danger ? red : lit ? accent : undefined} />
      <T x={292} y={136} size={16} mono weight={700} fill={danger ? red : INK}>middleware</T>
      <T x={292} y={166} size={16} fill={danger ? red : MUTED}>{tag}</T>
    </g>
  );
}

/** The thread's messages: a stack of slips, more than a screen would hold. */
function Slips({ x = 28, y = 126, w = 172, rows = 6, danger = false }: { x?: number; y?: number; w?: number; rows?: number; danger?: boolean }) {
  const red = roleColour('danger');
  return (
    <g>
      {Array.from({ length: rows }, (_, index) => (
        <SketchRect
          key={index}
          seedKey={`sd/slip/${index}`}
          x={x}
          y={y + index * 21}
          w={w}
          h={18}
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
function Note({ x = 28, y = 106, w = 172, h = 76, title = 'สรุป 1 ใบ', subtitle = 'แทนของเก่า', lit = false, danger = false, dashed = false }: { x?: number; y?: number; w?: number; h?: number; title?: string; subtitle?: string; lit?: boolean; danger?: boolean; dashed?: boolean }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const stroke = danger ? red : lit ? accent : INK;
  return (
    <g>
      <SketchRect seedKey="sd/note" x={x} y={y} w={w} h={h} rounded stroke={stroke} strokeWidth={lit || danger ? 2.8 : 1.8} fill={danger ? red : accent} fillOpacity={0.14} />
      <T x={x + w / 2} y={y + 24} size={16} weight={700} fill={danger ? red : INK}>{title}</T>
      {dashed ? (
        <>
          <SketchLine seedKey="sd/note-line/0" x1={x + 18} y1={y + 52} x2={x + w - 18} y2={y + 52} stroke={red} strokeWidth={2.2} />
          <SketchLine seedKey="sd/note-line/1" x1={x + 18} y1={y + 68} x2={x + w - 50} y2={y + 68} stroke={red} strokeWidth={1.6} dashed />
        </>
      ) : (
        <T x={x + w / 2} y={y + 54} size={16} fill={MUTED}>{subtitle}</T>
      )}
    </g>
  );
}

function Desk({ children, danger = false }: { children: ReactNode; danger?: boolean }) {
  const red = roleColour('danger');
  return (
    <g>
      <SketchRect seedKey="sd/desk" x={16} y={96} w={196} h={220} rounded stroke={danger ? red : MUTED} strokeWidth={danger ? 2 : 1.3} dashed />
      <T x={24} y={78} size={16} anchor="start" fill={danger ? red : MUTED}>ลิ้นชักของ thread</T>
      {children}
    </g>
  );
}

export type DeskStep = 'full' | 'gate' | 'summary' | 'threshold' | 'keep' | 'after' | 'again' | 'lossy' | 'no-trigger' | 'compare';
export type DeskMark = 'trigger' | 'counter' | 'note' | 'keep';

export function SummaryDesk({ step, highlight }: { step: DeskStep; highlight?: DeskMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const muted = MUTED;

  if (step === 'compare') {
    return (
      <Svg label="โต๊ะที่เก็บทุกใบ เทียบกับโต๊ะที่เหลือโน้ตสรุปกับใบล่าสุด">
        <SketchRect seedKey="sd/cmp-l" x={14} y={44} w={218} h={260} rounded stroke={muted} strokeWidth={1.3} dashed />
        <T x={123} y={28} size={16} weight={700}>เก็บทุกใบ</T>
        <Slips x={32} y={88} w={182} rows={5} />
        <T x={123} y={220} size={16} weight={600}>21 ใบ ≈ 980</T>
        <T x={123} y={252} size={16} fill={muted}>ส่งทั้งกองทุกเทิร์น</T>

        <SketchRect seedKey="sd/cmp-r" x={248} y={44} w={218} h={260} rounded stroke={accent} strokeWidth={2} dashed />
        <T x={357} y={28} size={16} weight={700}>ย่อเป็นโน้ต</T>
        <Note x={266} y={64} w={182} h={68} title="สรุป 1 ใบ" subtitle="แทนของเก่า" lit />
        <Slips x={266} y={144} w={182} rows={4} />
        <T x={357} y={252} size={16} weight={600} fill={success}>6 ใบ ≈ 238</T>
        <T x={357} y={282} size={16} fill={muted}>โน้ต + 4 ใบ</T>
      </Svg>
    );
  }

  if (step === 'no-trigger') {
    return (
      <Svg label="ลิ้นชักมีสลิปทับกัน แต่ไม่มีด่านและไม่มีเกณฑ์ จึงไม่มีอะไรถูกย่อ">
        <Kitchen />
        <SketchArrow seedKey="sd/nt-path" x1={212} y1={148} x2={366} y2={148} stroke={danger} strokeWidth={2} />
        <Desk danger>
          <Slips y={126} rows={6} danger />
          <T x={112} y={278} size={16} weight={600} fill={danger}>22 ใบ ไม่มีโน้ต</T>
        </Desk>
        <T x={292} y={200} size={16} fill={danger} weight={600}>ไม่ย่อเลย</T>
      </Svg>
    );
  }

  const gated = step !== 'full';
  const noteOn = step === 'summary' || step === 'keep' || step === 'after' || step === 'again' || step === 'lossy';
  const keptOn = step === 'keep' || step === 'after' || step === 'again' || step === 'lossy';

  return (
    <Svg label="ลิ้นชักเก็บ messages ของ thread ไว้ agent ส่งเข้าครัวผ่านด่าน middleware">
      <Kitchen />
      {gated ? (
        <>
          <SketchArrow seedKey="sd/path-l" x1={212} y1={148} x2={220} y2={148} stroke={INK} strokeWidth={1.8} />
          <SketchArrow seedKey="sd/path-r" x1={360} y1={148} x2={366} y2={148} stroke={INK} strokeWidth={1.8} />
          <Gate
            lit={step === 'summary'}
            danger={step === 'again'}
            tag={step === 'again' ? 'ย่อซ้ำ' : step === 'summary' ? 'ย่อของเก่า' : step === 'threshold' ? 'รอถึงเกณฑ์' : 'ด่านก่อนครัว'}
          />
        </>
      ) : (
        <SketchArrow seedKey="sd/path" x1={212} y1={148} x2={366} y2={148} stroke={INK} strokeWidth={2} />
      )}

      {step === 'summary' ? <SketchArrow seedKey="sd/gate-to-note" x1={220} y1={160} x2={204} y2={160} stroke={accent} strokeWidth={1.6} dashed /> : null}
      {step === 'again' ? (
        <>
          <SketchLine seedKey="sd/loop-a" x1={416} y1={232} x2={416} y2={300} stroke={danger} strokeWidth={1.6} dashed />
          <SketchLine seedKey="sd/loop-b" x1={416} y1={300} x2={292} y2={300} stroke={danger} strokeWidth={1.6} dashed />
          <SketchArrow seedKey="sd/loop-c" x1={292} y1={300} x2={292} y2={184} stroke={danger} strokeWidth={1.6} dashed />
          <T x={356} y={286} size={16} fill={danger}>เทิร์นถัดไป</T>
        </>
      ) : null}

      <Desk>
        {step === 'threshold' ? (
          <>
            <SketchRect seedKey="sd/pill" x={24} y={104} w={180} h={36} rounded stroke={highlight === 'trigger' || highlight === 'counter' ? accent : INK} strokeWidth={highlight === 'trigger' || highlight === 'counter' ? 2.6 : 1.4} fill={highlight === 'trigger' || highlight === 'counter' ? accent : undefined} />
            <T x={114} y={122} size={16} weight={700}>{highlight === 'counter' ? 'นับจากตัวอักษร' : 'เกณฑ์ 300 token'}</T>
            <Slips y={148} rows={6} />
            <T x={112} y={282} size={16} weight={600}>21 ใบ ≈ 980</T>
          </>
        ) : noteOn ? (
          <>
            <Note
              lit={highlight === 'note' && step !== 'again'}
              danger={step === 'again' || step === 'lossy'}
              dashed={step === 'lossy'}
              title={step === 'again' ? 'สรุปใหม่' : 'สรุป 1 ใบ'}
              subtitle={step === 'again' ? 'เขียนทับ' : 'แทนของเก่า'}
            />
            {keptOn ? (
              <>
                <Slips y={190} rows={4} danger={step === 'lossy'} />
                {step === 'after' ? (
                  <>
                    <SketchRect seedKey="sd/answer" x={28} y={278} w={172} h={24} rounded stroke={INK} strokeWidth={1.6} fill={success} fillOpacity={0.14} />
                    <T x={114} y={290} size={16} weight={600}>คำตอบ</T>
                  </>
                ) : step === 'again' ? null : (
                  <T x={112} y={step === 'lossy' ? 296 : 292} size={16} weight={600} fill={step === 'lossy' ? danger : INK}>
                    {step === 'lossy' ? 'รายละเอียดหาย' : 'โน้ต 1 + เก็บ 4'}
                  </T>
                )}
              </>
            ) : (
              <T x={112} y={210} size={16} weight={600} fill={muted}>ของเก่า → 1 ใบ</T>
            )}
          </>
        ) : (
          <>
            <Slips y={126} rows={6} />
            <T x={112} y={278} size={16} weight={600}>21 ใบ ≈ 980</T>
          </>
        )}
      </Desk>

      {step === 'full' ? <T x={292} y={200} size={16} fill={muted}>ทั้งกองเข้าครัว</T> : null}
      {step === 'gate' ? <T x={292} y={200} size={16} fill={muted}>ทุกใบผ่านด่านนี้</T> : null}
    </Svg>
  );
}

/** The two spellings of `trigger`: one object whose values must all hold, or an array where any one holds. */
export function TriggerForms() {
  const accent = roleColour('accent');
  const primary = roleColour('primary');
  return (
    <Svg label="object เดียวต้องครบทุกค่า กับ array ที่เงื่อนไขใดถึงก่อนก็ย่อ">
      <SketchRect seedKey="tf/l-panel" x={14} y={40} w={218} h={264} rounded stroke={accent} strokeWidth={2} dashed />
      <T x={123} y={28} size={16} weight={700}>object เดียว</T>
      <SketchRect seedKey="tf/l-obj" x={32} y={78} w={182} h={96} rounded stroke={INK} strokeWidth={1.6} fill={primary} fillOpacity={0.12} />
      <T x={123} y={108} size={16} mono>tokens: 4000</T>
      <T x={123} y={148} size={16} mono>messages: 10</T>
      <T x={123} y={214} size={16} weight={700}>ต้องครบทุกค่า</T>
      <T x={123} y={248} size={16} fill={MUTED}>ถึง 4000 และ 10 ใบ</T>

      <SketchRect seedKey="tf/r-panel" x={248} y={40} w={218} h={264} rounded stroke={accent} strokeWidth={2} dashed />
      <T x={357} y={28} size={16} weight={700}>array</T>
      <SketchRect seedKey="tf/r-arr" x={264} y={64} w={186} h={122} rounded stroke={MUTED} strokeWidth={1.4} dashed />
      <SketchRect seedKey="tf/r1" x={278} y={72} w={158} h={48} rounded stroke={INK} strokeWidth={1.6} fill={primary} fillOpacity={0.12} />
      <T x={357} y={96} size={16} mono>tokens: 3000</T>
      <SketchRect seedKey="tf/r2" x={278} y={130} w={158} h={48} rounded stroke={INK} strokeWidth={1.6} fill={primary} fillOpacity={0.12} />
      <T x={357} y={154} size={16} mono>messages: 6</T>
      <T x={357} y={214} size={16} weight={700}>อันใดถึงก่อน</T>
      <T x={357} y={248} size={16} fill={MUTED}>ถึง 3000 หรือ 6 ใบ</T>
    </Svg>
  );
}
