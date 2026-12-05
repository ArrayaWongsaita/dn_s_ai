// Part 25's drawing: one model call is one trip from our code, through the gate, to the kitchen;
// runLimit counts trips per order, threadLimit counts them across the table's turns.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchPath, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

export type CallStep = 'steps' | 'twometers' | 'loop' | 'call' | 'two' | 'run' | 'runUsed' | 'gate' | 'end' | 'error' | 'crash' | 'cut' | 'thread' | 'nocheck' | 'compare';
export type CallHighlight = 'slips' | 'parts' | 'counter' | 'drawer';

const accent = roleColour('accent');
const danger = roleColour('danger');
const success = roleColour('success');
const neutral = roleColour('neutral');

function Counter({ step }: { step: CallStep }) {
  if (step === 'steps') {
    return (
      <>
        <SketchRect seedKey="cm/steps" x={190} y={14} w={120} h={58} rounded stroke={INK} />
        <T x={250} y={34} size={17} fill={MUTED}>ขั้น</T>
        <T x={250} y={56} size={26} weight={700} mono>25</T>
      </>
    );
  }
  if (step === 'twometers') {
    return (
      <>
        <SketchRect seedKey="cm/twosteps" x={108} y={14} w={104} h={58} rounded stroke={INK} />
        <T x={160} y={34} size={17} fill={MUTED}>ขั้น</T>
        <T x={160} y={56} size={24} weight={700} mono>25</T>
        <SketchRect seedKey="cm/twocalls" x={222} y={14} w={116} h={58} rounded stroke={accent} strokeWidth={2.4} fill={accent} />
        <T x={280} y={34} size={17}>model call</T>
        <T x={280} y={56} size={24} weight={700} mono>2</T>
      </>
    );
  }
  if (step === 'run' || step === 'runUsed' || step === 'cut' || step === 'gate' || step === 'end' || step === 'error' || step === 'crash') {
    const used = step === 'run' ? '0 / 1' : '1 / 1';
    return (
      <>
        <SketchRect seedKey="cm/run" x={190} y={14} w={120} h={58} rounded stroke={INK} />
        <T x={250} y={34} size={17} fill={MUTED}>runLimit 1</T>
        <T x={250} y={56} size={19} weight={700} mono>{used}</T>
      </>
    );
  }
  const value = step === 'call' ? '1' : step === 'two' ? '2' : '0';
  return (
    <>
      <SketchRect seedKey="cm/calls" x={190} y={14} w={120} h={58} rounded stroke={INK} />
      <T x={250} y={34} size={17} fill={MUTED}>model call</T>
      <T x={250} y={56} size={26} weight={700} mono>{value}</T>
    </>
  );
}

function Trips({ step }: { step: CallStep }) {
  const badge = (x: number, label: string, colour: string) => (
    <g>
      <SketchRect seedKey={`cm/badge/${x}`} x={x - 14} y={102} w={28} h={28} rounded stroke={colour} strokeWidth={2.2} fill={colour} />
      <T x={x} y={116} size={18} weight={700} fill={colour === danger ? '#fff' : INK}>{label}</T>
    </g>
  );
  if (step === 'call') return badge(176, '1', accent);
  if (step === 'two') {
    return (
      <>
        {badge(160, '1', accent)}
        {badge(330, '2', accent)}
      </>
    );
  }
  if (step === 'runUsed' || step === 'crash') {
    return (
      <>
        {badge(160, '1', success)}
        {badge(330, '✗', danger)}
        <SketchRect seedKey="cm/stop/used" x={226} y={104} w={8} h={64} rounded stroke={danger} strokeWidth={2.4} fill={danger} />
        <T x={340} y={88} size={17} fill={danger}>ตัดเที่ยว 2</T>
      </>
    );
  }
  if (step === 'cut') {
    return (
      <>
        {badge(160, '1', success)}
        {badge(330, '✗', danger)}
        <SketchRect seedKey="cm/stop" x={226} y={104} w={8} h={64} rounded stroke={danger} strokeWidth={2.4} fill={danger} />
      </>
    );
  }
  if (step === 'steps' || step === 'twometers') {
    return (
      <g>
        <SketchRect seedKey="cm/coin" x={301} y={98} w={26} h={26} rounded stroke={accent} strokeWidth={1.8} fill={accent} />
        <T x={314} y={112} size={18} weight={700}>฿</T>
      </g>
    );
  }
  return null;
}

function ExitDoors({ step }: { step: CallStep }) {
  if (!(step === 'gate' || step === 'end' || step === 'error' || step === 'crash')) return null;
  const endLit = step === 'end';
  const errorLit = step === 'error' || step === 'crash';
  return (
    <>
      <SketchRect
        seedKey="cm/door/end"
        x={318}
        y={12}
        w={66}
        h={60}
        rounded
        stroke={endLit ? success : neutral}
        strokeWidth={endLit ? 2.6 : 1.6}
        fill={endLit ? success : undefined}
      />
      <T x={351} y={36} size={18} weight={700} fill={endLit ? INK : MUTED}>end</T>
      <T x={351} y={58} size={17} fill={endLit ? INK : MUTED}>หยุด</T>
      <SketchRect
        seedKey="cm/door/error"
        x={392}
        y={12}
        w={66}
        h={60}
        rounded
        stroke={errorLit ? danger : neutral}
        strokeWidth={errorLit ? 2.6 : 1.6}
        fill={errorLit ? danger : undefined}
      />
      <T x={425} y={36} size={17} weight={700} fill={errorLit ? INK : MUTED}>error</T>
      <T x={425} y={58} size={17} fill={errorLit ? INK : MUTED}>โยน</T>
    </>
  );
}

function TripMeter({ step }: { step: CallStep }) {
  const toolValue = step === 'two' ? 'ผล 5535' : step === 'cut' ? '5535 ค้าง' : 'tool';
  return (
    <svg className="rs-figure" viewBox="0 0 480 330" role="img" aria-label="โค้ดเราเดินผ่านประตูนับไปถามครัว (model) และไปหยิบ tool เอง" fontFamily="var(--rs-font)">
      <Counter step={step} />
      <ExitDoors step={step} />

      <SketchRect seedKey="cm/code" x={16} y={104} w={104} h={64} rounded stroke={INK} strokeWidth={1.8} />
      <T x={68} y={128} size={18} weight={600}>โค้ดเรา</T>
      <T x={68} y={152} size={17} fill={MUTED}>agent</T>
      {step === 'crash' ? (
        <>
          <SketchRect seedKey="cm/crash" x={12} y={100} w={112} h={72} rounded stroke={danger} strokeWidth={2.4} dashed />
          <T x={124} y={188} size={17} fill={danger} anchor="start">โปรแกรมจบ</T>
        </>
      ) : null}

      <SketchRect seedKey="cm/kitchen" x={360} y={104} w={104} h={64} rounded stroke={INK} strokeWidth={1.8} />
      <T x={412} y={128} size={18} weight={600}>ครัว</T>
      <T x={412} y={152} size={17} fill={MUTED}>model</T>

      <SketchArrow seedKey="cm/to-gate" x1={122} y1={136} x2={226} y2={136} stroke={INK} strokeWidth={2} />
      <SketchArrow seedKey="cm/to-kitchen" x1={274} y1={136} x2={356} y2={136} stroke={INK} strokeWidth={2} />

      <SketchRect seedKey="cm/gate" x={232} y={108} w={36} h={56} rounded stroke={step === 'cut' || step === 'error' || step === 'crash' ? danger : INK} strokeWidth={2.2} />
      <T x={250} y={92} size={17} fill={step === 'cut' || step === 'error' || step === 'crash' ? danger : MUTED}>ประตู</T>

      <SketchLine seedKey="cm/tool-down" x1={68} y1={168} x2={68} y2={276} stroke={INK} strokeWidth={1.8} dashed />
      <SketchArrow seedKey="cm/tool-right" x1={68} y1={276} x2={172} y2={276} stroke={INK} strokeWidth={1.8} dashed />
      <T x={114} y={262} size={17} fill={MUTED}>tool</T>
      <T x={114} y={296} size={17} fill={MUTED}>ไม่นับ</T>

      <SketchRect seedKey="cm/store" x={176} y={246} w={128} h={58} rounded stroke={step === 'cut' ? danger : INK} strokeWidth={step === 'cut' ? 2.4 : 1.7} />
      <T x={240} y={268} size={17} weight={600}>ห้องเก็บของ</T>
      <T x={240} y={292} size={17} fill={step === 'cut' ? danger : MUTED}>{toolValue}</T>

      <Trips step={step} />
    </svg>
  );
}

function ThreadMeter({ step, highlight }: { step: 'thread' | 'nocheck'; highlight?: CallHighlight }) {
  const missing = step === 'nocheck';
  const litSlips = highlight === 'slips';
  const litCounter = highlight === 'counter' || highlight === 'parts';
  const litDrawer = highlight === 'drawer' || highlight === 'parts';
  return (
    <svg className="rs-figure" viewBox="0 0 480 330" role="img" aria-label="สองใบสั่งของโต๊ะเดียวกับลิ้นชักของ thread_id และเพดาน threadLimit" fontFamily="var(--rs-font)">
      <T x={24} y={30} size={20} weight={700} anchor="start">โต๊ะ A</T>
      <T x={24} y={54} size={17} fill={MUTED} anchor="start">thread เดียวกัน</T>

      <SketchRect seedKey="cm/slip/1" x={20} y={80} w={160} h={90} rounded stroke={litSlips ? accent : INK} strokeWidth={litSlips ? 2.4 : 1.8} fill={litSlips ? accent : undefined} />
      <T x={36} y={104} size={17} weight={700} anchor="start">ใบสั่ง 1</T>
      <T x={36} y={132} size={17} fill={success} anchor="start">run 1 / 1</T>
      <T x={36} y={158} size={17} fill={missing ? danger : accent} anchor="start">{missing ? 'thread 0 / 2' : 'thread 1 / 2'}</T>

      <SketchRect seedKey="cm/slip/2" x={20} y={190} w={160} h={90} rounded stroke={litSlips ? accent : INK} strokeWidth={litSlips ? 2.4 : 1.8} fill={litSlips ? accent : undefined} />
      <T x={36} y={214} size={17} weight={700} anchor="start">ใบสั่ง 2</T>
      <T x={36} y={242} size={17} fill={success} anchor="start">run 1 / 1</T>
      <T x={36} y={268} size={17} fill={missing ? danger : accent} anchor="start">{missing ? 'thread 0 / 2' : 'thread 2 / 2'}</T>

      <SketchRect seedKey="cm/thread-counter" x={300} y={30} w={160} h={54} rounded stroke={missing ? danger : litCounter ? accent : INK} strokeWidth={missing || litCounter ? 2.4 : 1.8} fill={!missing && litCounter ? accent : undefined} />
      <T x={380} y={48} size={17} fill={missing ? danger : MUTED}>threadLimit 2</T>
      <T x={380} y={68} size={19} weight={700} fill={missing ? danger : INK} mono>{missing ? '0 / 2' : '2 / 2'}</T>

      <SketchRect
        seedKey="cm/drawer"
        x={300}
        y={100}
        w={160}
        h={120}
        rounded
        stroke={missing ? danger : litDrawer ? accent : INK}
        strokeWidth={missing || litDrawer ? 2.4 : 1.8}
        fill={!missing && litDrawer ? accent : undefined}
        dashed={missing}
      />
      <T x={380} y={128} size={18} weight={700} fill={missing ? danger : INK}>ลิ้นชัก</T>
      <T x={380} y={154} size={17} fill={missing ? danger : MUTED}>{missing ? 'ไม่มี checkpointer' : 'checkpointer'}</T>
      <T x={380} y={182} size={17} fill={missing ? danger : MUTED}>{missing ? 'เพดานไม่นับ' : 'เลขโต๊ะ A'}</T>

      <SketchLine seedKey="cm/join/1" x1={180} y1={125} x2={240} y2={125} stroke={missing ? danger : neutral} dashed />
      <SketchLine seedKey="cm/join/2" x1={180} y1={235} x2={240} y2={235} stroke={missing ? danger : neutral} dashed />
      <SketchLine seedKey="cm/join/3" x1={240} y1={125} x2={240} y2={235} stroke={missing ? danger : neutral} dashed />
      <SketchArrow seedKey="cm/join/4" x1={240} y1={180} x2={296} y2={180} stroke={missing ? danger : accent} strokeWidth={2.2} />
      <T x={268} y={164} size={17} fill={missing ? danger : accent}>{missing ? 'ไม่นับ' : 'นับรวม'}</T>
      {highlight === 'parts' ? (
        <>
          <SketchRect seedKey="cm/part/1" x={274} y={42} w={24} h={24} rounded stroke={accent} strokeWidth={2} fill={accent} />
          <T x={290} y={54} size={17} weight={700}>1</T>
          <SketchRect seedKey="cm/part/2" x={274} y={112} w={24} h={24} rounded stroke={accent} strokeWidth={2} fill={accent} />
          <T x={290} y={124} size={17} weight={700}>2</T>
        </>
      ) : null}
    </svg>
  );
}

function CompareMeter() {
  return (
    <svg className="rs-figure" viewBox="0 0 480 330" role="img" aria-label="runLimit ต่อการเรียกหนึ่งครั้งเทียบกับ threadLimit ทั้ง thread" fontFamily="var(--rs-font)">
      <SketchRect seedKey="cm/cmp/left" x={18} y={58} w={210} h={212} rounded stroke={neutral} strokeWidth={1.5} />
      <T x={123} y={92} size={20} weight={700}>runLimit</T>
      <T x={123} y={124} size={17} fill={MUTED}>ต่อการเรียก 1 ครั้ง</T>
      <T x={123} y={176} size={26} weight={700} mono>1 → 0</T>
      <T x={123} y={212} size={17} fill={success}>รีเซ็ตทุก invoke</T>
      <T x={123} y={244} size={17} fill={MUTED}>เพดานต่อคำขอ</T>

      <SketchRect seedKey="cm/cmp/right" x={252} y={58} w={210} h={212} rounded stroke={neutral} strokeWidth={1.5} />
      <T x={357} y={92} size={20} weight={700}>threadLimit</T>
      <T x={357} y={124} size={17} fill={MUTED}>ทั้ง thread</T>
      <T x={357} y={176} size={26} weight={700} mono>2 → 3</T>
      <T x={357} y={212} size={17} fill={accent}>นับต่อ</T>
      <T x={357} y={244} size={17} fill={MUTED}>ต้องมี checkpointer</T>
    </svg>
  );
}

export function CallMeter({ step, highlight }: { step: CallStep; highlight?: CallHighlight }) {
  if (step === 'compare') return <CompareMeter />;
  if (step === 'thread' || step === 'nocheck') return <ThreadMeter step={step} highlight={highlight} />;
  return <TripMeter step={step} />;
}
