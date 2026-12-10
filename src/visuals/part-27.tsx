// Part 27's drawings: the middleware gate on the way to the kitchen (the scene Part 23 built), now with
// the ledger our own code writes and the answer coming back through the gate; the six hook slots; the
// request object; the four point hooks around the agent loop; two gates in order; and the shop/code limit.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Svg({ w = 480, h = 330, label, children }: { w?: number; h?: number; label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight, mono } = props;
  // 480 units shrink to about 360 px on a phone; 16 × 1.16 is about 13.9 px there.
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size * 1.16} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

/** The kitchen, the same box Part 23 drew: the model is behind it. */
function Kitchen() {
  return (
    <g>
      <SketchRect seedKey="gd/kitchen" x={368} y={52} w={96} h={180} rounded stroke={INK} strokeWidth={1.8} />
      <T x={416} y={118} size={17} weight={700}>ครัว</T>
      <T x={416} y={156} size={16} fill={MUTED}>โมเดล</T>
    </g>
  );
}

/** The thread's drawer with its slips, the same drawing Part 23 used. */
function Desk({ lit = false }: { lit?: boolean }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchRect seedKey="gd/desk" x={16} y={96} w={196} h={220} rounded stroke={lit ? accent : MUTED} strokeWidth={lit ? 2 : 1.3} dashed />
      <T x={24} y={78} size={16} anchor="start" fill={lit ? accent : MUTED}>ลิ้นชักของ thread</T>
      {Array.from({ length: 6 }, (_, index) => (
        <SketchRect
          key={index}
          seedKey={`gd/slip/${index}`}
          x={32}
          y={122 + index * 24}
          w={164}
          h={18}
          rounded
          stroke={lit ? accent : INK}
          strokeWidth={lit ? 1.8 : 1.3}
          fill={index % 2 === 0 ? roleColour('primary') : roleColour('success')}
          fillOpacity={lit ? 0.2 : 0.1}
        />
      ))}
    </g>
  );
}

/** The gate itself: `middleware` over the middleware's own name. */
function Gate({ tag, nameLit = false, lit = false }: { tag: string; nameLit?: boolean; lit?: boolean }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchRect seedKey="gd/gate" x={224} y={116} w={136} h={64} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.6 : 1.8} fill={lit ? accent : undefined} fillOpacity={0.1} />
      <T x={292} y={136} size={16} mono weight={700}>middleware</T>
      {nameLit ? <SketchRect seedKey="gd/name-band" x={234} y={148} w={116} h={26} rounded stroke={accent} strokeWidth={1.4} fill={accent} fillOpacity={0.18} /> : null}
      <T x={292} y={162} size={16} fill={nameLit ? INK : MUTED} weight={nameLit ? 700 : undefined}>{tag}</T>
    </g>
  );
}

/** The ledger on top of the gate: one line per slip, written by our code. */
function Ledger({ lit = false }: { lit?: boolean }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchLine seedKey="gd/ledger-link" x1={286} y1={80} x2={286} y2={114} stroke={lit ? accent : MUTED} strokeWidth={lit ? 1.8 : 1.3} dashed />
      <SketchRect seedKey="gd/ledger" x={238} y={48} w={96} h={32} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.6 : 1.6} fill={accent} fillOpacity={lit ? 0.22 : 0.1} />
      <T x={286} y={64} size={16} weight={lit ? 700 : undefined}>สมุด</T>
    </g>
  );
}

/** The answer coming back from the kitchen through the gate. */
function Reply({ lit = false }: { lit?: boolean }) {
  const accent = roleColour('accent');
  const stroke = lit ? accent : INK;
  return (
    <g>
      <SketchLine seedKey="gd/reply-a" x1={416} y1={232} x2={416} y2={274} stroke={stroke} strokeWidth={lit ? 2.2 : 1.6} />
      <SketchLine seedKey="gd/reply-b" x1={416} y1={274} x2={292} y2={274} stroke={stroke} strokeWidth={lit ? 2.2 : 1.6} />
      <SketchArrow seedKey="gd/reply-c" x1={292} y1={274} x2={292} y2={182} stroke={stroke} strokeWidth={lit ? 2.2 : 1.6} />
      <T x={354} y={292} size={16} fill={lit ? accent : MUTED} weight={lit ? 600 : undefined}>AIMessage</T>
    </g>
  );
}

export type GateStep = 'given' | 'gate' | 'wrap';
export type GateMark = 'name' | 'request' | 'reply' | 'gate';

export function GateDesk({ step, highlight }: { step: GateStep; highlight?: GateMark }) {
  const accent = roleColour('accent');
  const ours = step !== 'given';
  const requestLit = highlight === 'request';
  const label =
    step === 'given'
      ? 'ลิ้นชักของ thread ส่งสลิปผ่านด่านที่แพ็กเกจให้มาไปครัว'
      : step === 'gate'
        ? 'ลิ้นชักของ thread ส่งสลิปผ่านด่าน middleware ที่เราเขียน มีสมุดของเราอยู่บนด่าน'
        : 'ลิ้นชักส่งสลิปผ่านด่าน middleware ไปครัว แล้วคำตอบ AIMessage กลับมาที่ด่านก่อนถึง agent';

  return (
    <Svg label={label}>
      <Desk lit={requestLit} />
      <Kitchen />
      <SketchArrow seedKey="gd/in" x1={212} y1={148} x2={220} y2={148} stroke={requestLit ? accent : INK} strokeWidth={requestLit ? 2.6 : 1.8} />
      <Gate tag={ours ? 'audit' : 'ของแพ็กเกจ'} nameLit={highlight === 'name'} lit={highlight === 'gate'} />
      <SketchArrow seedKey="gd/out" x1={360} y1={148} x2={366} y2={148} stroke={INK} strokeWidth={1.8} />
      {ours ? <Ledger lit={highlight === 'gate'} /> : null}
      {step === 'wrap' ? <Reply lit={highlight === 'reply'} /> : null}
    </Svg>
  );
}

/** The six slots a middleware can fill: two that wrap a call, four that stand at a point. */
export function HookBoard({ highlight }: { highlight?: number }) {
  const accent = roleColour('accent');
  const rows: { name: string; when: string }[] = [
    { name: 'wrapModelCall', when: 'ห่อการเรียกโมเดล' },
    { name: 'wrapToolCall', when: 'ห่อการรัน tool' },
    { name: 'beforeAgent', when: 'ก่อน agent เริ่ม · ครั้งเดียว' },
    { name: 'beforeModel', when: 'ก่อนเรียกโมเดล · ทุกครั้ง' },
    { name: 'afterModel', when: 'หลังโมเดลตอบ · ทุกครั้ง' },
    { name: 'afterAgent', when: 'หลัง agent จบ · ครั้งเดียว' },
  ];
  const tops = [34, 76, 140, 182, 224, 266];
  return (
    <Svg w={480} h={330} label="หกช่องของ middleware: สองช่องแบบห่อ และสี่ช่องแบบจุด">
      <T x={12} y={22} size={16} anchor="start" fill={accent} weight={700}>ห่อ (2)</T>
      <T x={12} y={128} size={16} anchor="start" fill={accent} weight={700}>จุด (4)</T>
      {rows.map((row, index) => {
        const lit = highlight === index;
        return (
          <g key={row.name}>
            <SketchRect seedKey={`hb/${row.name}`} x={12} y={tops[index]} w={456} h={34} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.6 : 1.4} fill={lit ? accent : undefined} fillOpacity={0.12} />
            <T x={24} y={tops[index] + 17} size={16} mono anchor="start" weight={600}>{row.name}</T>
            <T x={456} y={tops[index] + 17} size={16} anchor="end" fill={lit ? accent : MUTED} weight={lit ? 600 : undefined}>{row.when}</T>
          </g>
        );
      })}
    </Svg>
  );
}

/** The request object a wrap hook gets: five fields of this run. */
export function RequestCard({ highlight }: { highlight?: 'system' }) {
  const accent = roleColour('accent');
  const rows = [
    { field: 'messages', value: '1 ใบ' },
    { field: 'systemMessage', value: 'โน้ตถึงครัว' },
    { field: 'model', value: 'llm' },
    { field: 'tools', value: '[]' },
    { field: 'state', value: 'messages' },
  ];
  const tops = [92, 134, 176, 218, 260];
  return (
    <Svg w={480} h={330} label="request มีห้าช่อง: messages, systemMessage, model, tools และ state">
      <SketchRect seedKey="rc/card" x={30} y={28} w={420} h={274} rounded stroke={INK} strokeWidth={1.8} />
      <T x={52} y={58} size={17} mono anchor="start" weight={700}>request</T>
      <SketchLine seedKey="rc/title-line" x1={52} y1={74} x2={428} y2={74} stroke={MUTED} strokeWidth={1.2} dashed />
      {rows.map((row, index) => {
        const lit = highlight === 'system' && row.field === 'systemMessage';
        return (
          <g key={row.field}>
            {lit ? <SketchRect seedKey="rc/system-band" x={44} y={tops[index] - 17} w={392} h={34} rounded stroke={accent} strokeWidth={1.4} fill={accent} fillOpacity={0.16} /> : null}
            <T x={56} y={tops[index]} size={16} mono anchor="start" weight={lit ? 700 : undefined} fill={lit ? accent : INK}>{row.field}</T>
            <T x={424} y={tops[index]} size={16} anchor="end" fill={lit ? accent : MUTED} weight={lit ? 600 : undefined}>{row.value}</T>
          </g>
        );
      })}
    </Svg>
  );
}

/** The four point hooks on the agent loop, with the state card in the middle. */
export type PointStep = 'marks' | 'why' | 'ends' | 'model' | 'state';

export function PointDesk({ step }: { step: PointStep }) {
  const accent = roleColour('accent');
  const lit = (which: number) => (step === 'why' ? true : step === 'ends' ? which === 1 || which === 4 : step === 'model' ? which === 2 || which === 3 : false);
  const boxes = [
    { n: 1, x: 155, y: 20, w: 170, h: 52, label: 'beforeAgent' },
    { n: 2, x: 312, y: 124, w: 154, h: 52, label: 'beforeModel' },
    { n: 3, x: 155, y: 240, w: 170, h: 52, label: 'afterModel' },
    { n: 4, x: 14, y: 124, w: 140, h: 52, label: 'afterAgent' },
  ];
  const caption =
    step === 'marks' ? '4 จังหวะ' : step === 'why' ? 'ไม่มี handler' : step === 'ends' ? 'ครั้งเดียวต่อ invoke' : step === 'model' ? 'ทุกครั้งที่เรียกโมเดล' : 'state ของเทิร์นนั้น';
  return (
    <Svg w={480} h={340} label="สี่ hook แบบจุดบนลูปของ agent: beforeAgent, beforeModel, afterModel, afterAgent และ state ตรงกลาง">
      {boxes.map((box) => {
        const on = lit(box.n);
        return (
          <g key={box.n}>
            <SketchRect seedKey={`pd/box/${box.n}`} x={box.x} y={box.y} w={box.w} h={box.h} rounded stroke={on ? accent : INK} strokeWidth={on ? 2.6 : 1.6} fill={on ? accent : undefined} fillOpacity={0.14} />
            <T x={box.x + box.w / 2} y={box.y + box.h / 2} size={16} mono weight={on ? 700 : undefined} fill={on ? accent : INK}>{box.label}</T>
          </g>
        );
      })}
      <SketchArrow seedKey="pd/arrow/1" x1={325} y1={72} x2={382} y2={122} stroke={INK} strokeWidth={1.6} />
      <SketchArrow seedKey="pd/arrow/2" x1={389} y1={176} x2={325} y2={238} stroke={INK} strokeWidth={1.6} />
      <SketchArrow seedKey="pd/arrow/3" x1={155} y1={266} x2={84} y2={178} stroke={INK} strokeWidth={1.6} />
      <SketchArrow seedKey="pd/arrow/4" x1={84} y1={124} x2={155} y2={74} stroke={INK} strokeWidth={1.6} />
      <SketchRect seedKey="pd/state" x={180} y={116} w={120} h={88} rounded stroke={step === 'state' ? accent : INK} strokeWidth={step === 'state' ? 2.8 : 1.6} fill={step === 'state' ? accent : undefined} fillOpacity={0.14} />
      <T x={240} y={146} size={17} mono weight={700} fill={step === 'state' ? accent : INK}>state</T>
      <T x={240} y={178} size={16} fill={step === 'state' ? accent : MUTED}>messages</T>
      <T x={240} y={316} size={16} fill={step === 'marks' ? MUTED : accent} weight={step === 'marks' ? undefined : 600}>{caption}</T>
    </Svg>
  );
}

/** Two gates in a row: the request passes outer then inner, the answer comes back inner then outer. */
export function NestDesk({ step }: { step: 'two' | 'order' }) {
  const accent = roleColour('accent');
  const on = step === 'order';
  return (
    <Svg label="สองด่านซ้อนกัน: ใบสั่งผ่าน outer แล้ว inner ไปครัว คำตอบกลับผ่าน inner แล้ว outer">
      <SketchRect seedKey="nd/slip" x={10} y={132} w={78} h={48} rounded stroke={INK} strokeWidth={1.6} />
      <T x={49} y={156} size={16}>ใบสั่ง</T>
      <SketchArrow seedKey="nd/a1" x1={88} y1={156} x2={106} y2={156} stroke={on ? accent : INK} strokeWidth={on ? 2.2 : 1.6} />
      <SketchRect seedKey="nd/outer" x={108} y={116} w={104} h={80} rounded stroke={on ? accent : INK} strokeWidth={on ? 2.4 : 1.6} fill={on ? accent : undefined} fillOpacity={0.1} />
      <T x={160} y={156} size={16} mono weight={700}>outer</T>
      <SketchArrow seedKey="nd/a2" x1={212} y1={156} x2={246} y2={156} stroke={on ? accent : INK} strokeWidth={on ? 2.2 : 1.6} />
      <SketchRect seedKey="nd/inner" x={248} y={116} w={104} h={80} rounded stroke={on ? accent : INK} strokeWidth={on ? 2.4 : 1.6} fill={on ? accent : undefined} fillOpacity={0.1} />
      <T x={300} y={156} size={16} mono weight={700}>inner</T>
      <SketchArrow seedKey="nd/a3" x1={352} y1={156} x2={390} y2={156} stroke={on ? accent : INK} strokeWidth={on ? 2.2 : 1.6} />
      <SketchRect seedKey="nd/kitchen" x={392} y={112} w={72} h={88} rounded stroke={INK} strokeWidth={1.8} />
      <T x={428} y={142} size={17} weight={700}>ครัว</T>
      <T x={428} y={170} size={16} fill={MUTED}>โมเดล</T>
      <SketchLine seedKey="nd/back-a" x1={428} y1={200} x2={428} y2={250} stroke={on ? accent : INK} strokeWidth={on ? 2 : 1.6} />
      <SketchLine seedKey="nd/back-b" x1={428} y1={250} x2={160} y2={250} stroke={on ? accent : INK} strokeWidth={on ? 2 : 1.6} />
      <SketchArrow seedKey="nd/back-in" x1={300} y1={250} x2={300} y2={198} stroke={on ? accent : INK} strokeWidth={on ? 2 : 1.6} />
      <SketchArrow seedKey="nd/back-c" x1={160} y1={250} x2={160} y2={198} stroke={on ? accent : INK} strokeWidth={on ? 2 : 1.6} />
      <T x={300} y={270} size={16} fill={on ? accent : MUTED} weight={on ? 600 : undefined}>AIMessage</T>
      <T x={240} y={92} size={16} fill={on ? accent : MUTED} weight={on ? 600 : undefined}>ก่อน</T>
      <T x={240} y={292} size={16} fill={on ? accent : MUTED} weight={on ? 600 : undefined}>หลัง</T>
    </Svg>
  );
}

/** The limit of the shop analogy: the shop gate cannot touch the plate, our code can. */
export function ReachDesk() {
  const danger = roleColour('danger');
  const success = roleColour('success');
  const panel = (x: number, title: string, cross: boolean) => {
    const edge = cross ? danger : success;
    return (
      <g>
        <SketchRect seedKey={`rd/panel/${x}`} x={x} y={34} w={220} h={264} rounded stroke={MUTED} strokeWidth={1.3} dashed />
        <T x={x + 110} y={22} size={16} weight={700}>{title}</T>
        <SketchRect seedKey={`rd/gate/${x}`} x={x + 20} y={96} w={88} h={56} rounded stroke={INK} strokeWidth={1.6} />
        <T x={x + 64} y={124} size={16}>ด่าน</T>
        <SketchRect seedKey={`rd/kitchen/${x}`} x={x + 150} y={88} w={56} h={72} rounded stroke={INK} strokeWidth={1.6} />
        <T x={x + 178} y={124} size={16}>ครัว</T>
        <SketchLine seedKey={`rd/back-a/${x}`} x1={x + 178} y1={160} x2={x + 178} y2={220} stroke={INK} strokeWidth={1.6} />
        <SketchLine seedKey={`rd/back-b/${x}`} x1={x + 178} y1={220} x2={x + 64} y2={220} stroke={INK} strokeWidth={1.6} />
        <SketchArrow seedKey={`rd/back-c/${x}`} x1={x + 64} y1={220} x2={x + 64} y2={154} stroke={INK} strokeWidth={1.6} />
        <T x={x + 110} y={246} size={16} fill={MUTED}>AIMessage</T>
        <T x={x + 110} y={220} size={20} fill={edge} weight={700}>{cross ? '✕' : '✓'}</T>
        <T x={x + 110} y={272} size={16} fill={edge} weight={600}>{cross ? 'แตะไม่ได้' : 'แก้ได้'}</T>
      </g>
    );
  };
  return (
    <Svg label="ร้านจริง: ด่านแตะจาน AIMessage ไม่ได้ กับโค้ด: ด่านแก้ AIMessage ได้">
      {panel(10, 'ร้านจริง', true)}
      {panel(250, 'โค้ด', false)}
    </Svg>
  );
}
