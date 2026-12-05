// Part 35's drawing: one order folder (state) with named slots; each station returns
// only the slots it changed, and LangGraph fills them back into the same folder.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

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

export type StateSheetStep = 'one' | 'slots' | 'merge' | 'overwrite' | 'recall' | 'default' | 'empty';
export type StateSheetMark = 'boxes' | 'count' | 'note';

const FX = 48;
const FY = 180;
const FW = 384;
const FH = 126;
const ROW1 = 222;
const ROW2 = 268;
const VALUE_X = 150;

export function StateSheet({ step, highlight }: { step: StateSheetStep; highlight?: StateSheetMark }) {  const accent = roleColour('accent');
  const danger = roleColour('danger');
    const folderStroke = step === 'empty' ? danger : highlight === 'boxes' ? accent : INK;
  const folderWidth = highlight === 'boxes' ? 3 : 1.8;
  const slot = (y: number, name: string, value: ReactNode, opts: { lit?: boolean; muted?: boolean; bad?: boolean; mono?: boolean } = {}) => {
    const lit = opts.lit || (highlight === 'boxes' && (name === 'count' || name === 'note'));
    return (
      <g>
        <T x={66} y={y} anchor="start" mono size={17} weight={700} fill={opts.bad ? danger : lit ? accent : INK}>
          {name}
        </T>
        <T x={VALUE_X} y={y} anchor="start" mono={opts.mono !== false} size={16} fill={opts.bad ? danger : opts.muted && !lit ? MUTED : lit ? accent : INK}>
          {value}
        </T>
      </g>
    );
  };

  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="แฟ้มออเดอร์ state ที่มีช่อง count และ note และสถานีที่เขียนกลับเฉพาะช่อง" fontFamily="var(--rs-font)">
      <SketchRect seedKey="ss/folder" x={FX} y={FY} w={FW} h={FH} rounded stroke={folderStroke} strokeWidth={folderWidth} />
      <T x={FX + 12} y={FY + 18} anchor="start" size={16} weight={700} fill={step === 'empty' ? danger : INK}>
        แฟ้มออเดอร์
      </T>
      <SketchLine seedKey="ss/rule" x1={FX + 12} y1={245} x2={FX + FW - 12} y2={245} stroke={MUTED} strokeWidth={1} />

      {/* ---------------- the one-station bridge from Part 34 ---------------- */}
      {step === 'one' ? (
        <>
          <SketchRect seedKey="ss/one/station" x={168} y={40} w={144} h={66} rounded stroke={INK} strokeWidth={1.8} />
          <T x={240} y={64} size={18} weight={700}>upper</T>
          <T x={240} y={90} size={16} fill={MUTED}>สถานี</T>
          <SketchArrow seedKey="ss/one/readwrite" x1={240} y1={110} x2={240} y2={178} stroke={MUTED} strokeWidth={1.6} dashed />
          <T x={250} y={144} anchor="start" size={16} fill={MUTED}>อ่าน / เขียน</T>
          <SketchRect seedKey="ss/one/note" x={326} y={42} w={124} h={62} rounded stroke={accent} strokeWidth={2} />
          <T x={388} y={62} size={16} mono weight={600} fill={accent}>{'{ output }'}</T>
          <T x={388} y={86} size={16} fill={MUTED}>คืนช่องเดียว</T>
          {slot(ROW1, 'input', 'hello langgraph')}
          {slot(ROW2, 'output', 'HELLO LANGGRAPH', { lit: true })}
        </>
      ) : null}

      {/* ---------------- two stations, named slots ---------------- */}
      {step === 'slots' ? (
        <>
          <SketchRect seedKey="ss/slots/increment" x={58} y={40} w={156} h={66} rounded stroke={INK} strokeWidth={1.8} />
          <T x={136} y={64} size={18} weight={700}>increment</T>
          <T x={136} y={90} size={16} fill={MUTED}>สถานี</T>
          <SketchRect seedKey="ss/slots/addnote" x={266} y={40} w={156} h={66} rounded stroke={INK} strokeWidth={1.8} />
          <T x={344} y={64} size={18} weight={700}>addNote</T>
          <T x={344} y={90} size={16} fill={MUTED}>สถานี</T>
          <SketchArrow seedKey="ss/slots/read1" x1={136} y1={110} x2={136} y2={178} stroke={MUTED} strokeWidth={1.6} dashed />
          <SketchArrow seedKey="ss/slots/read2" x1={344} y1={110} x2={344} y2={178} stroke={MUTED} strokeWidth={1.6} dashed />
          {slot(ROW1, 'count', '—', { muted: true })}
          {slot(ROW2, 'note', '—', { muted: true })}
        </>
      ) : null}

      {/* ---------------- merge: only the returned slot is filled ---------------- */}
      {step === 'merge' ? (
        <>
          <SketchRect seedKey="ss/merge/station" x={58} y={40} w={156} h={66} rounded stroke={INK} strokeWidth={1.8} />
          <T x={136} y={64} size={18} weight={700}>increment</T>
          <T x={136} y={90} size={16} fill={MUTED}>สถานี</T>
          <SketchArrow seedKey="ss/merge/read" x1={136} y1={108} x2={136} y2={178} stroke={MUTED} strokeWidth={1.6} dashed />
          <SketchRect seedKey="ss/merge/note" x={250} y={42} w={190} h={72} rounded stroke={accent} strokeWidth={2.2} />
          <T x={345} y={64} size={18} mono weight={600} fill={accent}>{'{ count: 1 }'}</T>
          <T x={345} y={92} size={16} fill={MUTED}>คืนช่องเดียว</T>
          <SketchArrow seedKey="ss/merge/fill" x1={345} y1={116} x2={345} y2={178} stroke={accent} strokeWidth={2.2} />
          <T x={354} y={148} anchor="start" size={16} fill={accent}>เติมช่อง count</T>
          {slot(ROW1, 'count', '1', { lit: true })}
          {slot(ROW2, 'note', '""', { muted: true })}
          <T x={250} y={ROW2} anchor="start" size={16} fill={MUTED}>ไม่ถูกแตะ</T>
        </>
      ) : null}

      {/* ---------------- overwrite: the new value replaces, never adds ---------------- */}
      {step === 'overwrite' ? (
        <>
          <SketchRect seedKey="ss/over/station" x={58} y={40} w={156} h={66} rounded stroke={INK} strokeWidth={1.8} />
          <T x={136} y={64} size={18} weight={700}>increment</T>
          <T x={136} y={90} size={16} fill={MUTED}>สถานี</T>
          <SketchArrow seedKey="ss/over/read" x1={136} y1={108} x2={136} y2={178} stroke={MUTED} strokeWidth={1.6} dashed />
          <SketchRect seedKey="ss/over/note" x={250} y={42} w={190} h={72} rounded stroke={accent} strokeWidth={2.2} />
          <T x={345} y={64} size={18} mono weight={600} fill={accent}>{'{ count: 11 }'}</T>
          <T x={345} y={92} size={16} fill={accent}>ทับ ไม่บวก</T>
          <SketchArrow seedKey="ss/over/fill" x1={345} y1={116} x2={345} y2={178} stroke={accent} strokeWidth={2.2} />
          {slot(ROW1, 'count', '', { lit: true })}
          <T x={VALUE_X} y={ROW1} anchor="start" mono size={16} fill={MUTED}>10</T>
          <SketchLine seedKey="ss/over/strike" x1={VALUE_X - 2} y1={ROW1} x2={VALUE_X + 24} y2={ROW1} stroke={MUTED} strokeWidth={1.8} />
          <T x={VALUE_X + 34} y={ROW1} anchor="start" size={17} fill={MUTED}>→</T>
          <T x={VALUE_X + 62} y={ROW1} anchor="start" mono size={17} weight={700} fill={accent}>11</T>
          {slot(ROW2, 'note', "'นับได้ 11 ครั้ง'", { muted: false })}
        </>
      ) : null}

      {/* ---------------- recall: wrong key / direct edit disappear silently ---------------- */}
      {step === 'recall' ? (
        <>
          <T x={58} y={54} anchor="start" size={16} weight={600} fill={danger}>แก้ state ตรง ๆ</T>
          <SketchArrow seedKey="ss/recall/direct" x1={118} y1={68} x2={118} y2={178} stroke={danger} strokeWidth={2} dashed />
          <T x={128} y={120} size={22} weight={700} fill={danger}>✗</T>
          <SketchRect seedKey="ss/recall/note" x={266} y={40} w={182} h={70} rounded stroke={danger} strokeWidth={2.2} />
          <T x={357} y={64} size={17} mono weight={600} fill={danger}>{'{ cuont: 11 }'}</T>
          <T x={357} y={90} size={16} fill={danger}>ชื่อไม่ตรง</T>
          <T x={254} y={52} size={22} weight={700} fill={danger}>✗</T>
          {slot(ROW1, 'count', '10')}
          {slot(ROW2, 'note', '""', { muted: true })}
          <T x={240} y={318} size={16} fill={danger}>ไม่มี error — ค่าแค่หาย</T>
        </>
      ) : null}

      {/* ---------------- default: printed value, then invoke overrides it ---------------- */}
      {step === 'default' ? (
        <>
          <SketchRect seedKey="ss/default/invoke" x={58} y={40} w={160} h={66} rounded stroke={accent} strokeWidth={2} />
          <T x={138} y={62} size={17} weight={700} fill={accent}>invoke</T>
          <T x={138} y={88} size={16} mono fill={accent}>{'{ count: 10 }'}</T>
          <SketchArrow seedKey="ss/default/write" x1={138} y1={108} x2={138} y2={178} stroke={accent} strokeWidth={2} dashed />
          <T x={210} y={156} anchor="start" size={16} fill={MUTED}>0 / "" พิมพ์ไว้ล่วงหน้า</T>
          {slot(ROW1, 'count', '', { lit: true })}
          <T x={VALUE_X} y={ROW1} anchor="start" mono size={16} fill={MUTED}>0</T>
          <T x={VALUE_X + 24} y={ROW1} anchor="start" size={17} fill={MUTED}>→</T>
          <T x={VALUE_X + 50} y={ROW1} anchor="start" mono size={17} weight={700} fill={accent}>10</T>
          {slot(ROW2, 'note', '""', { muted: true })}
        </>
      ) : null}

      {/* ---------------- empty: no default and not passed ---------------- */}
      {step === 'empty' ? (
        <>
          <T x={240} y={152} size={16} weight={600} fill={danger}>ไม่มี default + ไม่ส่ง count</T>
          {slot(ROW1, 'count', '', { bad: true })}
          <T x={VALUE_X} y={ROW1} anchor="start" mono size={16} fill={MUTED}>undefined</T>
          <T x={VALUE_X + 92} y={ROW1} anchor="start" size={16} fill={MUTED}>+ 1 →</T>
          <T x={VALUE_X + 160} y={ROW1} anchor="start" mono size={18} weight={700} fill={danger}>NaN</T>
          <T x={424} y={ROW1} size={22} weight={700} fill={danger}>✗</T>
          {slot(ROW2, 'note', '""', { muted: true })}
        </>
      ) : null}

    </svg>
  );
}

/** Three steps stacked top to bottom: large enough to read on a phone. */
export function SheetFlow({ steps }: { steps: string[] }) {
  const W = 340;
  const BOX = 42;
  const GAP = 24;
  const H = 16 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((step, index) => {
        const y = 8 + index * (BOX + GAP);
        return (
          <g key={index}>
            <SketchRect seedKey={`sf/${index}`} x={26} y={y} w={W - 52} h={BOX} rounded stroke={index === 0 ? accent : INK} strokeWidth={index === 0 ? 2.6 : 1.6} />
            <T x={W / 2} y={y + BOX / 2} size={18} weight={600}>{step}</T>
            {index < steps.length - 1 ? (
              <SketchArrow seedKey={`sf/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.8} />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}

