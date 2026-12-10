// Part 31's drawings: the gate on the one destructive tool, and the counter that holds the slip
// while the row waits in the ledger.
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
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight, mono } = props;
  // 480 units shrink to about 366 px on a phone; 17 units is about 13 px, the smallest readable label.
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

function Svg({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox="0 0 480 330" role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

function Box(props: {
  seed: string;
  x: number;
  y: number;
  w: number;
  h: number;
  stroke?: string;
  strokeWidth?: number;
  fill?: string;
  fillOpacity?: number;
  dashed?: boolean;
}) {
  return (
    <SketchRect
      seedKey={props.seed}
      x={props.x}
      y={props.y}
      w={props.w}
      h={props.h}
      rounded
      stroke={props.stroke ?? INK}
      strokeWidth={props.strokeWidth ?? 1.7}
      fill={props.fill}
      fillOpacity={props.fillOpacity}
      dashed={props.dashed}
    />
  );
}

/* ------------------------------------------------------------------ *
 * GatePath: five tools, one gate, one ledger
 * ------------------------------------------------------------------ */

export type GateStep = 'direct' | 'gate';

export function GatePath({ step }: { step: GateStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const direct = step === 'direct';

  return (
    <Svg
      label={
        direct
          ? 'โมเดลเลือกบัตร delete_expense ซึ่งวิ่งผ่านที่ที่ไม่มีประตูไปที่ agent แล้วลบแถวในสมุดทันที ส่วนอีกสี่ tool ไม่แตะแถว'
          : 'โมเดลเลือกบัตร delete_expense แล้วผ่านประตูที่หยุดรอ approve ก่อนถึง agent ส่วนอีกสี่ tool ไปที่ agent ได้เลย และแถวยังอยู่ในสมุด'
      }
    >
      {/* the model: the one that picks a card */}
      <Box seed="gp/model" x={12} y={20} w={110} h={56} />
      <T x={67} y={40}>โมเดล</T>
      <T x={67} y={63} fill={MUTED}>ครัว</T>

      {/* four tools that do not remove a row */}
      <Box seed="gp/four" x={12} y={110} w={140} h={58} />
      <T x={82} y={126}>อีก 4 tools</T>
      <T x={82} y={153} fill={MUTED}>ไม่แตะแถว</T>

      {/* the one card that removes a row */}
      <Box seed="gp/delete" x={170} y={110} w={160} h={58} stroke={danger} strokeWidth={2.4} fill={danger} fillOpacity={0.12} />
      <T x={250} y={139} mono fill={danger} weight={700}>delete_expense</T>

      {/* the gate, or the empty place where it would be */}
      <Box
        seed="gp/gate"
        x={365}
        y={102}
        w={103}
        h={86}
        dashed
        stroke={direct ? danger : accent}
        strokeWidth={2.2}
        fill={direct ? undefined : accent}
        fillOpacity={direct ? undefined : 0.1}
      />
      {direct ? (
        <>
          <T x={416} y={132} fill={danger} weight={700}>ไม่มีประตู</T>
          <T x={416} y={162} fill={danger}>ลบทันที</T>
        </>
      ) : (
        <>
          <T x={416} y={120} weight={700} fill={accent}>ประตู HITL</T>
          <T x={416} y={148} fill={accent}>รออนุมัติ</T>
          <T x={416} y={174} mono fill={accent}>approve</T>
        </>
      )}

      {/* the agent runs the chosen tool */}
      <Box seed="gp/agent" x={80} y={240} w={160} h={56} />
      <T x={160} y={258} mono>agent</T>
      <T x={160} y={285} fill={MUTED}>รัน tool</T>

      {/* the ledger, with the test row */}
      <Box seed="gp/ledger" x={300} y={240} w={168} h={80} stroke={direct ? danger : INK} strokeWidth={direct ? 2.2 : 1.7} />
      <T x={384} y={256} weight={700}>สมุด dev.db</T>
      <SketchRect seedKey="gp/row" x={308} y={268} w={152} h={22} rounded stroke={direct ? danger : MUTED} strokeWidth={1.4} />
      <T x={384} y={279} mono fill={direct ? danger : INK}>{direct ? 'กาแฟ 65' : 'ทดสอบ 50'}</T>
      {direct ? <SketchLine seedKey="gp/strike" x1={312} y1={282} x2={456} y2={281} stroke={danger} strokeWidth={2} /> : null}
      <T x={384} y={306} fill={direct ? danger : accent} weight={700}>{direct ? 'แถวหาย' : 'แถวยังอยู่'}</T>

      {/* the routes: model -> four tools, model -> delete, four tools -> agent, delete -> gate -> agent, agent -> ledger */}
      <SketchArrow seedKey="gp/a-model-four" x1={67} y1={78} x2={67} y2={106} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="gp/a-model-delete" x1={122} y1={60} x2={166} y2={120} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="gp/a-four-agent" x1={82} y1={170} x2={82} y2={236} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="gp/a-delete-gate" x1={330} y1={139} x2={361} y2={139} stroke={direct ? danger : accent} strokeWidth={2} />
      <SketchArrow seedKey="gp/a-gate-agent" x1={390} y1={188} x2={230} y2={240} stroke={direct ? danger : accent} strokeWidth={2} />
      <SketchArrow seedKey="gp/a-agent-ledger" x1={240} y1={268} x2={296} y2={268} stroke={INK} strokeWidth={1.8} />
    </Svg>
  );
}

/* ------------------------------------------------------------------ *
 * ApprovalDesk: the slip at the counter, the drawer, and the ledger
 * ------------------------------------------------------------------ */

export type ApprovalStep = 'paused' | 'approve' | 'guard';

export function ApprovalDesk({ step }: { step: ApprovalStep }) {
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const paused = step === 'paused';
  const approved = step === 'approve';
  const guard = step === 'guard';

  const counterStroke = guard ? MUTED : approved ? success : accent;
  const counterFill = guard ? undefined : approved ? success : accent;
  const drawerStroke = paused ? accent : MUTED;
  const flowStroke = approved ? success : MUTED;

  return (
    <Svg
      label={
        paused
          ? 'โค้ดเรา invoke เข้าเคาน์เตอร์ HITL ซึ่งถือใบเบิก delete_expense รออนุมัติ ลิ้นชักเก็บ __interrupt__ ไว้ และแถวยังอยู่ในสมุด'
          : approved
            ? 'โค้ดเราส่ง resume กลับไปที่เคาน์เตอร์ ใบเบิก delete_expense ได้ approve แล้ว agent ลบแถวในสมุด'
            : 'โค้ดเราพบว่าไม่มีใบเบิกที่เคาน์เตอร์และไม่มี __interrupt__ ในลิ้นชัก จึงไม่ส่ง resume แถวยังอยู่ในสมุด'
      }
    >
      {/* our code: the caller */}
      <Box seed="ad/code" x={12} y={96} w={100} h={80} stroke={approved ? success : INK} strokeWidth={approved ? 2.2 : 1.7} />
      <T x={62} y={124}>โค้ดเรา</T>
      {approved ? <T x={62} y={151} mono fill={success} weight={700}>resume</T> : null}
      {guard ? <T x={62} y={151} fill={danger} weight={700}>ไม่ resume</T> : null}

      {/* the counter with the slip */}
      <Box seed="ad/counter" x={142} y={56} w={178} h={148} stroke={counterStroke} strokeWidth={guard ? 1.7 : 2.2} dashed={guard} fill={counterFill} fillOpacity={guard ? undefined : 0.08} />
      <T x={231} y={76} weight={700} fill={guard ? MUTED : INK}>เคาน์เตอร์ HITL</T>
      <SketchRect
        seedKey="ad/slip"
        x={154}
        y={92}
        w={154}
        h={98}
        rounded
        stroke={counterStroke}
        strokeWidth={guard ? 1.5 : 2}
        dashed={guard}
        fill={counterFill}
        fillOpacity={guard ? undefined : 0.1}
      />
      {guard ? (
        <T x={231} y={132} fill={MUTED}>ไม่มีใบเบิก</T>
      ) : (
        <>
          <T x={231} y={114} mono fill={approved ? success : INK} weight={700}>delete_expense</T>
          <T x={231} y={140} mono fill={approved ? success : INK}>args {'{'} id: 7 {'}'}</T>
          <T x={231} y={168} fill={approved ? success : accent} weight={700}>{approved ? '✓ approve' : 'รออนุมัติ'}</T>
        </>
      )}

      {/* the drawer: where the paused state lives */}
      <Box seed="ad/drawer" x={328} y={56} w={140} h={148} dashed={!paused} stroke={drawerStroke} strokeWidth={paused ? 2.2 : 1.5} fill={paused ? accent : undefined} fillOpacity={paused ? 0.08 : undefined} />
      <T x={398} y={76} weight={700} fill={paused ? accent : INK}>ลิ้นชัก</T>
      <T x={398} y={102} mono fill={MUTED}>checkpointer</T>
      <T x={398} y={128} mono fill={MUTED}>thread_id</T>
      <T x={398} y={154} mono fill={paused ? accent : MUTED} weight={paused ? 700 : undefined}>
        {paused ? '__interrupt__' : approved ? 'state ไปต่อ' : 'ว่าง'}
      </T>

      {/* the ledger */}
      <Box seed="ad/ledger" x={142} y={240} w={326} h={80} stroke={approved ? success : INK} strokeWidth={approved ? 2.2 : 1.7} />
      <T x={305} y={256} weight={700}>สมุด dev.db</T>
      <SketchRect seedKey="ad/row" x={154} y={268} w={302} h={22} rounded stroke={approved ? success : MUTED} strokeWidth={1.4} />
      <T x={305} y={279} mono fill={approved ? success : INK}>ทดสอบ 50</T>
      {approved ? <SketchLine seedKey="ad/strike" x1={160} y1={282} x2={450} y2={281} stroke={success} strokeWidth={2} /> : null}
      <T x={305} y={306} fill={approved ? success : paused ? accent : MUTED} weight={700}>{approved ? 'ลบแล้ว' : 'แถวยังอยู่'}</T>

      {/* the answer goes in; the tool runs only after approve */}
      <SketchArrow seedKey="ad/a-code" x1={112} y1={136} x2={138} y2={136} stroke={approved ? success : MUTED} strokeWidth={approved ? 2.2 : 1.6} dashed={!approved} />
      {guard ? (
        <>
          <SketchLine seedKey="ad/gx1" x1={119} y1={130} x2={131} y2={142} stroke={danger} strokeWidth={2.4} />
          <SketchLine seedKey="ad/gx2" x1={131} y1={130} x2={119} y2={142} stroke={danger} strokeWidth={2.4} />
        </>
      ) : null}
      <SketchArrow seedKey="ad/a-ledger" x1={231} y1={204} x2={231} y2={236} stroke={flowStroke} strokeWidth={approved ? 2.2 : 1.6} dashed={!approved} />
    </Svg>
  );
}
