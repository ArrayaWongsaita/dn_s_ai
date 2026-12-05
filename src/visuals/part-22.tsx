// Part 22's drawing: the waiter's run card. One scene grows from the memory drawer
// through the invocation card, its schema, the tool that reads it, and the two places it is not.
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';
const WHITE = '#ffffff';

function Svg({ w, h, label, children }: { w: number; h: number; label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight, mono } = props;
  // 480 wide shrinks to about 360 px on a phone; 17 × 1.16 reads at about 14.8 px.
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size * 1.16} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

function Badge({ x, y, n }: { x: number; y: number; n: number }) {
  const accent = roleColour('accent');
  return (
    <g>
      <SketchEllipse seedKey={`cx/badge/${n}`} cx={x} cy={y} w={22} h={22} fill={accent} fillStyle="solid" stroke={accent} strokeWidth={1.4} />
      <T x={x} y={y} size={15} fill={WHITE} weight={700}>{String(n)}</T>
    </g>
  );
}

function Frame({ lit = false }: { lit?: boolean }) {
  const accent = roleColour('accent');
  return (
    <>
      <SketchRect seedKey="cx/frame" x={10} y={46} w={196} h={260} rounded dashed stroke={lit ? accent : INK} strokeWidth={lit ? 2.2 : 1.5} />
      <T x={108} y={30} size={15} weight={700}>การเรียกครั้งนี้</T>
    </>
  );
}

function Messages() {
  return (
    <>
      <SketchRect seedKey="cx/msg" x={24} y={62} w={168} h={66} rounded stroke={INK} strokeWidth={1.8} />
      <T x={108} y={82} size={17} weight={700}>messages</T>
      <T x={108} y={108} size={14} mono fill={MUTED}>user: …</T>
    </>
  );
}

function ContextCard({ danger = false, warning = false, gold = false, text = 'context' }: { danger?: boolean; warning?: boolean; gold?: boolean; text?: string }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const warn = roleColour('warning');
  const stroke = danger ? red : warning ? warn : accent;
  return (
    <>
      <SketchRect seedKey="cx/card" x={24} y={170} w={168} h={92} rounded stroke={stroke} strokeWidth={2.4} fill={danger ? red : warning ? warn : accent} fillOpacity={0.12} />
      <T x={108} y={191} size={17} weight={700} fill={danger ? red : warning ? warn : INK}>{text}</T>
      {text === 'context' ? (
        <>
          <T x={108} y={217} size={14} mono>userId: u-123</T>
          <T x={108} y={240} size={14} mono fill={gold ? (danger ? red : warn) : INK}>plan: {gold ? 'gold' : 'pro'}</T>
        </>
      ) : (
        <T x={108} y={228} size={15} fill={danger ? red : MUTED}>?</T>
      )}
    </>
  );
}

function Agent() {
  return (
    <>
      <SketchRect seedKey="cx/agent" x={222} y={62} w={92} h={78} rounded stroke={INK} strokeWidth={1.8} />
      <T x={268} y={88} size={17} weight={700}>agent</T>
      <T x={268} y={114} size={14} fill={MUTED}>พนักงาน</T>
    </>
  );
}

function Kitchen({ danger = false, question = false }: { danger?: boolean; question?: boolean }) {
  const red = roleColour('danger');
  return (
    <>
      <SketchRect seedKey="cx/kitchen" x={360} y={54} w={110} h={66} rounded stroke={danger ? red : INK} strokeWidth={danger ? 2.6 : 1.8} />
      <T x={415} y={78} size={17} weight={700} fill={danger ? red : INK}>ครัว</T>
      <T x={415} y={102} size={14} fill={MUTED}>{question ? '?' : 'LLM'}</T>
    </>
  );
}

function Tool({ danger = false, warning = false }: { danger?: boolean; warning?: boolean }) {
  const red = roleColour('danger');
  const warn = roleColour('warning');
  const stroke = danger ? red : warning ? warn : INK;
  return (
    <>
      <SketchRect seedKey="cx/tool" x={214} y={198} w={110} h={66} rounded stroke={stroke} strokeWidth={danger || warning ? 2.6 : 1.8} />
      <T x={269} y={218} size={17} weight={700} fill={danger || warning ? stroke : INK}>tool</T>
      <T x={269} y={243} size={14} fill={danger ? red : MUTED}>{danger ? 'undefined' : 'อ่าน context'}</T>
    </>
  );
}

function Drawer({ lit = false }: { lit?: boolean }) {
  const accent = roleColour('accent');
  const primary = roleColour('primary');
  const success = roleColour('success');
  return (
    <>
      <SketchRect seedKey="cx/tag" x={356} y={146} w={104} h={32} rounded stroke={MUTED} strokeWidth={1.2} />
      <T x={408} y={162} size={14} mono fill={MUTED}>thread_id</T>
      <SketchLine seedKey="cx/tag-line" x1={408} y1={178} x2={408} y2={196} stroke={MUTED} strokeWidth={1.2} />
      <SketchRect seedKey="cx/drawer" x={348} y={196} w={120} h={104} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.6 : 1.8} />
      <T x={408} y={214} size={17} weight={700} fill={lit ? accent : INK}>ลิ้นชัก</T>
      <T x={408} y={237} size={14} fill={MUTED}>state</T>
      <SketchRect seedKey="cx/row0" x={360} y={252} w={96} h={18} rounded stroke={MUTED} strokeWidth={1} fill={primary} fillOpacity={0.12} />
      <T x={408} y={261} size={14} mono fill={MUTED}>human</T>
      <SketchRect seedKey="cx/row1" x={360} y={274} w={96} h={18} rounded stroke={MUTED} strokeWidth={1} fill={success} fillOpacity={0.12} />
      <T x={408} y={283} size={14} mono fill={MUTED}>ai</T>
    </>
  );
}

function Cross({ x, y }: { x: number; y: number }) {
  const red = roleColour('danger');
  return (
    <>
      <SketchLine seedKey={`cx/x1/${x}/${y}`} x1={x - 9} y1={y - 9} x2={x + 9} y2={y + 9} stroke={red} strokeWidth={2.8} />
      <SketchLine seedKey={`cx/x2/${x}/${y}`} x1={x + 9} y1={y - 9} x2={x - 9} y2={y + 9} stroke={red} strokeWidth={2.8} />
    </>
  );
}

function MiniCard({ x, y, title, userId, colour }: { x: number; y: number; title: string; userId: string; colour: string }) {
  return (
    <>
      <SketchRect seedKey={`cx/mini/${title}`} x={x} y={y} w={154} h={84} rounded stroke={colour} strokeWidth={2.2} fill={colour} fillOpacity={0.12} />
      <T x={x + 77} y={y + 25} size={17} weight={700}>{title}</T>
      <T x={x + 77} y={y + 55} size={14} mono>{userId}</T>
    </>
  );
}

export type ContextStep = 'memory' | 'memory-missing' | 'customers' | 'split' | 'pocket' | 'path' | 'steps' | 'schema' | 'unchecked' | 'noctx' | 'drawer' | 'reload' | 'memoryloss' | 'kitchen' | 'kitchenwrong' | 'limit';

export function ContextDesk({ step }: { step: ContextStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const warning = roleColour('warning');
  const secondary = roleColour('secondary');

  if (step === 'customers') {
    return (
      <Svg w={480} h={330} label="agent ตัวเดียวรับลูกค้าสองคน การ์ด context คนละใบต่อรอบ">
        <Agent />
        <MiniCard x={20} y={62} title="A · pro" userId="userId: u-123" colour={accent} />
        <MiniCard x={20} y={196} title="B · free" userId="userId: u-999" colour={secondary} />
        <SketchArrow seedKey="cx/cu-a" x1={176} y1={104} x2={220} y2={142} stroke={accent} strokeWidth={2} head={8} />
        <SketchArrow seedKey="cx/cu-b" x1={176} y1={238} x2={220} y2={182} stroke={secondary} strokeWidth={2} head={8} />
        <T x={268} y={158} size={14} weight={600} fill={MUTED}>agent ตัวเดียว</T>
        <T x={240} y={318} size={14} weight={600} fill={accent}>สลับการ์ดทุกครั้งที่เรียก</T>
      </Svg>
    );
  }

  const memory = step === 'memory';
  const memoryMissing = step === 'memory-missing';
  const showCard = !memory && !memoryMissing && step !== 'noctx' && step !== 'memoryloss';
  const showTool = !memory && !memoryMissing;
  const schema = step === 'schema';
  const steps = step === 'steps';
  const unchecked = step === 'unchecked';
  const noctx = step === 'noctx';
  const drawer = step === 'drawer';
  const reload = step === 'reload';
  const memoryloss = step === 'memoryloss';
  const kitchen = step === 'kitchen';
  const kitchenWrong = step === 'kitchenwrong';
  const limit = step === 'limit';
  const pocket = step === 'pocket';

  return (
    <Svg w={480} h={330} label="การเรียกครั้งนี้มี messages กับการ์ด context; tool อ่านการ์ด; ลิ้นชักเก็บ state แต่ไม่เก็บการ์ด">
      <Frame lit={pocket} />
      <Messages />
      <Agent />
      <Kitchen danger={kitchenWrong} question={kitchen} />
      {showTool ? <Tool warning={unchecked} /> : null}
      <Drawer lit={drawer || reload || memoryloss} />

      {/* the card, its format, and the empty slot when it is missing */}
      {showCard ? <ContextCard gold={unchecked} warning={unchecked} /> : null}
      {memoryMissing || noctx || memoryloss ? <ContextCard danger text="การ์ดหาย" /> : null}
      {schema ? (
        <>
          <SketchRect seedKey="cx/schema" x={16} y={160} w={184} h={112} rounded dashed stroke={accent} strokeWidth={2} />
          <T x={108} y={151} size={14} weight={700} fill={accent}>contextSchema</T>
        </>
      ) : null}

      {/* messages go to the kitchen; the card goes to the tool */}
      <SketchArrow seedKey="cx/m-a" x1={192} y1={95} x2={220} y2={95} stroke={INK} strokeWidth={1.7} head={8} />
      <SketchArrow seedKey="cx/a-k" x1={314} y1={86} x2={358} y2={86} stroke={INK} strokeWidth={1.7} head={8} />
      <T x={336} y={104} size={14} fill={MUTED}>ส่ง</T>
      {showCard && showTool ? <SketchArrow seedKey="cx/c-t" x1={192} y1={216} x2={212} y2={216} stroke={accent} strokeWidth={2} head={8} /> : null}
      {showTool ? <SketchArrow seedKey="cx/t-a" x1={269} y1={198} x2={269} y2={142} stroke={accent} strokeWidth={1.8} head={8} /> : null}
      <SketchArrow seedKey="cx/a-d" x1={314} y1={120} x2={346} y2={220} stroke={MUTED} strokeWidth={1.4} dashed head={8} />
      <T x={332} y={164} size={14} fill={MUTED}>state</T>

      {steps ? (
        <>
          <Badge x={36} y={184} n={1} />
          <Badge x={18} y={56} n={2} />
          <Badge x={226} y={212} n={3} />
        </>
      ) : null}

      {pocket ? <T x={108} y={320} size={14} weight={600} fill={accent}>โค้ดของเรา</T> : null}

      {unchecked ? (
        <T x={269} y={286} size={14} weight={600} fill={warning}>ไม่มีการตรวจ</T>
      ) : null}
      {noctx ? (
        <T x={108} y={284} size={14} weight={600} fill={danger}>contextSchema ไม่ผ่าน</T>
      ) : null}

      {drawer ? (
        <>
          <SketchArrow seedKey="cx/c-d" x1={192} y1={284} x2={346} y2={284} stroke={danger} strokeWidth={1.8} dashed head={8} />
          <Cross x={269} y={284} />
          <T x={269} y={310} size={14} weight={600} fill={danger}>ไม่ถูกเก็บ</T>
        </>
      ) : null}
      {reload ? (
        <>
          <SketchArrow seedKey="cx/c-d" x1={192} y1={284} x2={346} y2={284} stroke={danger} strokeWidth={1.8} dashed head={8} />
          <Cross x={269} y={284} />
          <T x={408} y={318} size={14} weight={600} fill={accent}>โหลดกลับ</T>
        </>
      ) : null}
      {memoryloss ? (
        <>
          <SketchArrow seedKey="cx/c-d" x1={192} y1={284} x2={346} y2={284} stroke={danger} strokeWidth={1.8} dashed head={8} />
          <Cross x={269} y={284} />
          <T x={408} y={318} size={14} weight={600} fill={danger}>ลิ้นชักไม่เก็บ</T>
        </>
      ) : null}

      {kitchen ? (
        <>
          <SketchArrow seedKey="cx/c-k" x1={192} y1={178} x2={378} y2={120} stroke={MUTED} strokeWidth={1.6} dashed head={8} />
          <T x={415} y={34} size={14} weight={600} fill={MUTED}>ครัวไม่เห็น</T>
        </>
      ) : null}
      {kitchenWrong ? (
        <>
          <SketchArrow seedKey="cx/c-k" x1={192} y1={178} x2={378} y2={120} stroke={danger} strokeWidth={1.8} dashed head={8} />
          <Cross x={300} y={145} />
          <T x={415} y={34} size={14} weight={600} fill={danger}>ครัวไม่เห็น</T>
        </>
      ) : null}

      {limit ? <T x={240} y={319} size={14} weight={600} fill={danger}>ต้องยื่นใหม่ทุกครั้ง</T> : null}
    </Svg>
  );
}

export function Stack({ steps }: { steps: string[] }) {
  const W = 360;
  const BOX = 46;
  const GAP = 20;
  const H = 20 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <Svg w={W} h={H} label={steps.join(' → ')}>
      {steps.map((step, index) => {
        const y = 10 + index * (BOX + GAP);
        return (
          <g key={index}>
            <SketchRect seedKey={`cx-st/${index}`} x={40} y={y} w={W - 80} h={BOX} rounded stroke={INK} strokeWidth={1.6} />
            <T x={W / 2} y={y + BOX / 2} size={17} weight={600}>{step}</T>
            {index < steps.length - 1 ? <SketchArrow seedKey={`cx-st/a/${index}`} x1={W / 2} y1={y + BOX + 2} x2={W / 2} y2={y + BOX + GAP - 2} stroke={INK} strokeWidth={1.6} head={8} /> : null}
          </g>
        );
      })}
    </Svg>
  );
}
