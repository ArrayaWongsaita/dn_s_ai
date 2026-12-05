// Part 27's drawings: the same gate as Part 23 (drawer → gate → kitchen), now with the ledger our code
// writes in, the answer coming back through the gate, the four point hooks on the path, and the six slots.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';
const SLIP_H = 18;
const SLIP_GAP = 22;

function Svg({ w, h, label, children }: { w: number; h: number; label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight, mono } = props;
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
      <SketchRect seedKey="gd/kitchen" x={372} y={56} w={94} h={186} rounded stroke={INK} strokeWidth={1.8} />
      <T x={419} y={86} size={17} weight={700}>ครัว</T>
      <T x={419} y={116} size={16} fill={MUTED}>โมเดล</T>
      <T x={419} y={146} size={16} fill={MUTED}>ตอบ</T>
    </g>
  );
}

/** The thread's drawer with its slips: the same drawing Part 23 ended on. */
function Drawer({ lit = false, oneSlip = false }: { lit?: boolean; oneSlip?: boolean }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchRect seedKey="gd/desk" x={12} y={104} w={190} h={206} rounded stroke={MUTED} strokeWidth={1.3} dashed />
      <T x={20} y={84} size={16} anchor="start" fill={MUTED}>ลิ้นชักของ thread</T>
      {Array.from({ length: 6 }, (_, index) => {
        const on = lit || (oneSlip && index === 5);
        return (
          <SketchRect
            key={index}
            seedKey={`gd/slip/${index}`}
            x={30}
            y={126 + index * SLIP_GAP}
            w={152}
            h={SLIP_H}
            rounded
            stroke={on ? accent : INK}
            strokeWidth={on ? 2.4 : 1.3}
            fill={index % 2 === 0 ? roleColour('primary') : roleColour('success')}
            fillOpacity={on ? 0.24 : 0.12}
          />
        );
      })}
    </g>
  );
}

/** The gate: `middleware` over the middleware's own name. */
function Gate({ name, nameLit, lit, danger, x = 214, y = 110 }: { name: string; nameLit?: boolean; lit?: boolean; danger?: boolean; x?: number; y?: number }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const on = danger || lit || nameLit;
  return (
    <g>
      <SketchRect seedKey={`gd/gate/${x}`} x={x} y={y} w={136} h={60} rounded stroke={danger ? red : on ? accent : INK} strokeWidth={on ? 2.8 : 1.8} fill={danger ? red : on ? accent : undefined} fillOpacity={on ? 0.14 : undefined} />
      <T x={x + 68} y={y + 22} size={16} mono weight={700} fill={danger ? red : INK}>middleware</T>
      <T x={x + 68} y={y + 46} size={16} weight={nameLit ? 700 : undefined} fill={danger ? red : nameLit ? accent : MUTED}>{name}</T>
    </g>
  );
}

/** The ledger on top of the gate: our code writes one line per slip. */
function Ledger({ lit = false, danger = false }: { lit?: boolean; danger?: boolean }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  return (
    <g>
      <SketchLine seedKey="gd/ledger-link" x1={310} y1={80} x2={310} y2={108} stroke={danger ? red : MUTED} strokeWidth={1.3} dashed />
      <SketchRect seedKey="gd/ledger" x={246} y={50} w={74} h={30} rounded stroke={danger ? red : lit ? accent : INK} strokeWidth={lit || danger ? 2.6 : 1.6} fill={danger ? red : accent} fillOpacity={0.14} />
      <T x={283} y={65} size={16} fill={danger ? red : INK}>สมุด</T>
    </g>
  );
}

/** The answer coming back from the kitchen to the gate, with the plate the gate gets to hold. */
function Reply({ lit = false, danger = false, plate = false }: { lit?: boolean; danger?: boolean; plate?: boolean }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const stroke = danger ? red : lit ? accent : INK;
  const wide = lit || danger ? 2.2 : 1.6;
  return (
    <g>
      <SketchLine seedKey="gd/reply-a" x1={419} y1={242} x2={419} y2={276} stroke={stroke} strokeWidth={wide} />
      <SketchLine seedKey="gd/reply-b" x1={419} y1={276} x2={292} y2={276} stroke={stroke} strokeWidth={wide} />
      <SketchArrow seedKey="gd/reply-c" x1={292} y1={276} x2={292} y2={plate ? 232 : 176} stroke={stroke} strokeWidth={wide} />
      {plate ? (
        <g>
          <SketchRect seedKey="gd/plate" x={236} y={200} w={112} h={30} rounded stroke={danger ? red : accent} strokeWidth={2.2} fill={danger ? red : accent} fillOpacity={0.16} />
          <T x={292} y={215} size={16} mono weight={700} fill={danger ? red : INK}>AIMessage</T>
          <SketchArrow seedKey="gd/plate-up" x1={292} y1={200} x2={292} y2={174} stroke={danger ? red : accent} strokeWidth={2.2} />
        </g>
      ) : (
        <T x={338} y={298} size={16} fill={lit ? accent : MUTED} weight={lit ? 600 : undefined}>AIMessage</T>
      )}
    </g>
  );
}

/** One of the four point hooks: a mark on the path, no door. */
function Mark({ x, y, lit, danger }: { x: number; y: number; lit?: boolean; danger?: boolean }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  return <SketchRect seedKey={`gd/mark/${x}/${y}`} x={x - 8} y={y - 8} w={16} h={16} rounded stroke={danger ? red : lit ? accent : MUTED} strokeWidth={lit || danger ? 2.8 : 1.4} fill={danger ? red : lit ? accent : MUTED} fillOpacity={lit || danger ? 0.55 : 0.16} />;
}

export type GateStep = 'given' | 'gate' | 'wrap' | 'point' | 'reply';
export type GateMark = 'slip' | 'name' | 'request' | 'handler' | 'reply' | 'points' | 'ends' | 'model-marks' | 'state';
export type GateFault = 'unplugged' | 'noreturn' | 'no-request' | 'wrong-style';

export function GateDesk({ step, highlight, fault }: { step: GateStep; highlight?: GateMark; fault?: GateFault }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const offPath = fault === 'unplugged';
  const gateName = step === 'given' ? 'ของแพ็กเกจ' : 'audit';
  const nameLit = highlight === 'name';
  const ledgerOn = step !== 'given';
  const replyOn = step !== 'given' && step !== 'gate';
  const marksOn = step === 'point';
  const replyLit = highlight === 'reply' || step === 'reply';
  const caption =
    fault === 'wrong-style' ? 'ผิดรูปแบบ' : highlight === 'ends' ? 'ครั้งเดียว' : highlight === 'model-marks' ? 'ทุกครั้ง' : highlight === 'points' ? '4 จังหวะ' : undefined;
  const captionAt: [number, number] = [150, 60];
  const label = offPath
    ? 'ด่านที่สร้างไว้แต่ไม่ได้เสียบเข้ากับ agent ลอยอยู่นอกทาง สลิปวิ่งตรงเข้าครัว'
    : 'ลิ้นชักของ thread ส่งสลิปผ่านด่าน middleware ไปครัว แล้วคำตอบกลับมาที่ด่าน';

  return (
    <Svg w={480} h={330} label={label}>
      <Drawer lit={highlight === 'state' || highlight === 'request'} oneSlip={highlight === 'slip'} />
      <Kitchen />
      {offPath ? (
        <>
          <SketchArrow seedKey="gd/direct" x1={202} y1={140} x2={370} y2={140} stroke={red} strokeWidth={2} />
          <T x={286} y={182} size={16} fill={red} weight={600}>ไม่อยู่บนทาง</T>
          <Gate name={gateName} danger x={222} y={210} />
        </>
      ) : (
        <>
          {fault === 'no-request' ? (
            <>
              <SketchLine seedKey="gd/in-cut" x1={202} y1={140} x2={206} y2={140} stroke={red} strokeWidth={2} dashed />
              <T x={208} y={140} size={16} fill={red} weight={700}>✕</T>
            </>
          ) : (
            <SketchArrow seedKey="gd/in" x1={202} y1={140} x2={212} y2={140} stroke={highlight === 'request' ? accent : INK} strokeWidth={highlight === 'request' ? 2.6 : 1.8} />
          )}
          <Gate name={gateName} nameLit={nameLit} lit={highlight === 'handler' || fault === 'noreturn'} danger={fault === 'noreturn' || fault === 'no-request'} />
          {fault === 'noreturn' ? (
            <>
              <SketchLine seedKey="gd/cut" x1={352} y1={140} x2={358} y2={140} stroke={red} strokeWidth={2} dashed />
              <T x={364} y={140} size={16} fill={red} weight={700}>✕</T>
            </>
          ) : (
            <SketchArrow seedKey="gd/out" x1={352} y1={140} x2={370} y2={140} stroke={highlight === 'handler' ? accent : INK} strokeWidth={highlight === 'handler' ? 2.6 : 1.8} />
          )}
          {ledgerOn ? <Ledger lit={step === 'gate' && highlight === undefined && !fault} /> : null}
          {replyOn ? <Reply lit={replyLit && step !== 'reply'} plate={step === 'reply'} /> : null}
          {marksOn ? (
            <>
              <Mark x={204} y={94} lit={highlight === 'points' || highlight === 'ends'} danger={fault === 'wrong-style'} />
              <Mark x={200} y={120} lit={highlight === 'points' || highlight === 'model-marks'} />
              <Mark x={362} y={120} lit={highlight === 'points' || highlight === 'model-marks'} />
              <Mark x={362} y={214} lit={highlight === 'points' || highlight === 'ends'} />
            </>
          ) : null}
        </>
      )}
      {caption ? <T x={captionAt[0]} y={captionAt[1]} size={16} fill={fault === 'wrong-style' ? red : accent} weight={600}>{caption}</T> : null}
    </Svg>
  );
}

/** The six slots a middleware can fill: two that wrap a call, four that stand at a point. */
export function HookBoard() {
  const accent = roleColour('accent');
  const rows: { name: string; when: string }[] = [
    { name: 'wrapModelCall', when: 'ห่อการเรียกโมเดล' },
    { name: 'wrapToolCall', when: 'ห่อการรัน tool' },
    { name: 'beforeAgent', when: 'ก่อน agent เริ่ม' },
    { name: 'beforeModel', when: 'ก่อนเรียกโมเดล' },
    { name: 'afterModel', when: 'หลังโมเดลตอบ' },
    { name: 'afterAgent', when: 'หลัง agent จบ' },
  ];
  const tops = [24, 66, 132, 174, 216, 258];
  return (
    <Svg w={460} h={310} label="หกช่องของ middleware: สองช่องแบบห่อ และสี่ช่องแบบจุด">
      <T x={8} y={12} size={16} anchor="start" fill={accent} weight={700}>ห่อ (2)</T>
      <T x={8} y={120} size={16} anchor="start" fill={accent} weight={700}>จุด (4)</T>
      {rows.map((row, index) => (
        <g key={row.name}>
          <SketchRect seedKey={`hb/${row.name}`} x={8} y={tops[index]} w={444} h={38} rounded stroke={INK} strokeWidth={1.4} />
          <T x={20} y={tops[index] + 19} size={16} mono anchor="start" weight={600}>{row.name}</T>
          <T x={440} y={tops[index] + 19} size={16} anchor="end" fill={MUTED}>{row.when}</T>
        </g>
      ))}
    </Svg>
  );
}
