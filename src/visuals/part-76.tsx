// Part 76's drawings: the Postgres cabinet (ตู้หลังร้าน) with one thread's checkpoints,
// its three tables, and what prune keeps or throws away.
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight, mono } = props;
  // 480 wide shrinks to about 360 px on a phone; 16 × 1.16 reads at about 14 px.
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size * 1.16} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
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

export type PruneMode = 'before' | 'grow' | 'keep' | 'delete' | 'manual';
export type PruneMark = 'checkpoints' | 'head' | 'tables' | 'history' | 'empty' | 'leftover';

const COUNTS: Record<PruneMode, { checkpoints: string; blobs: string; writes: string }> = {
  before: { checkpoints: '—', blobs: '—', writes: '—' },
  grow: { checkpoints: '9', blobs: '16', writes: '7' },
  keep: { checkpoints: '1', blobs: '3', writes: '0' },
  delete: { checkpoints: '0', blobs: '0', writes: '0' },
  manual: { checkpoints: '0', blobs: '16', writes: '7' },
};

const CARD = { w: 42, h: 30, gapX: 8, gapY: 8 };

function Card({ x, y, lit = false, danger = false, faded = false, label }: { x: number; y: number; lit?: boolean; danger?: boolean; faded?: boolean; label?: string }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const primary = roleColour('primary');
  return (
    <g>
      <SketchRect
        seedKey={`pc/card/${x}/${y}/${label ?? ''}`}
        x={x}
        y={y}
        w={CARD.w}
        h={CARD.h}
        rounded
        stroke={danger ? red : lit ? accent : faded ? MUTED : MUTED}
        strokeWidth={lit || danger ? 2.4 : 1.2}
        dashed={faded}
        fill={danger ? red : lit ? accent : faded ? undefined : primary}
        fillOpacity={danger || lit ? 0.16 : faded ? undefined : 0.1}
      />
      {label ? <T x={x + CARD.w / 2} y={y + CARD.h / 2} size={14} mono={false} fill={danger ? red : lit ? accent : MUTED}>{label}</T> : null}
    </g>
  );
}

function TableBox({ x, y, name, count, lit, danger }: { x: number; y: number; name: string; count: string; lit?: boolean; danger?: boolean }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const stroke = danger ? red : lit ? accent : INK;
  return (
    <g>
      <SketchRect seedKey={`pc/table/${name}`} x={x} y={y} w={190} h={70} rounded stroke={stroke} strokeWidth={lit || danger ? 2.8 : 1.8} fill={lit ? accent : danger ? red : undefined} fillOpacity={lit || danger ? 0.07 : undefined} />
      <T x={x + 14} y={y + 23} size={15} anchor="start" weight={700} fill={danger ? red : lit ? accent : INK} mono>
        {name}
      </T>
      <T x={x + 176} y={y + 50} size={25} anchor="end" weight={700} fill={danger ? red : lit ? accent : INK} mono>
        {count}
      </T>
    </g>
  );
}

/** The Postgres cabinet: one thread slot with its cards, and the three tables prune touches. */
export function PruneCabinet({ mode, highlight }: { mode: PruneMode; highlight?: PruneMark }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const counts = COUNTS[mode];
  const litSlot = highlight === 'checkpoints' || highlight === 'head' || highlight === 'empty';
  const litHead = highlight === 'head';
  const litTables = highlight === 'tables';
  const litHistory = highlight === 'history';
  const dangerSlot = mode === 'delete' || mode === 'manual' || highlight === 'empty';
  const dangerTables = mode === 'manual' && highlight === 'leftover';
  const cards = mode === 'grow' ? 9 : mode === 'before' ? 3 : mode === 'keep' ? 1 : 0;

  return (
    <Svg label="ตู้หลังร้าน Postgres: ช่องของ thread prune-demo-1 กับสามตาราง checkpoints blobs writes">
      <T x={16} y={16} anchor="start" size={15} weight={700}>ตู้หลังร้าน · Postgres</T>
      <SketchRect seedKey="pc/cabinet" x={12} y={34} w={248} h={284} rounded stroke={INK} strokeWidth={2} />
      <SketchRect
        seedKey="pc/slot"
        x={24}
        y={54}
        w={160}
        h={250}
        rounded
        stroke={dangerSlot ? red : litSlot ? accent : INK}
        strokeWidth={dangerSlot || litSlot ? 2.8 : 1.8}
        fill={litSlot ? accent : undefined}
        fillOpacity={litSlot ? 0.05 : undefined}
      />
      <T x={32} y={74} anchor="start" size={14} mono fill={MUTED}>prune-demo-1</T>

      {mode === 'delete' || mode === 'manual' ? (
        <>
          <T x={104} y={150} size={22} weight={700} fill={red}>ว่าง</T>
          <T x={104} y={180} size={14} fill={red}>{mode === 'manual' ? 'ลบ checkpoints' : 'ลบทั้ง thread'}</T>
        </>
      ) : mode === 'keep' ? (
        <>
          <Card x={34} y={102} lit={litHead} label="หัว" />
          <T x={104} y={136} size={14} fill={litHead ? accent : MUTED}>1 ใบ</T>
          {litHistory ? (
            <>
              <SketchRect seedKey="pc/ghost" x={34} y={190} w={142} h={58} rounded dashed stroke={red} strokeWidth={2.2} />
              <T x={105} y={208} size={14} fill={red}>ใบเก่า</T>
              <T x={105} y={228} size={14} fill={red}>replay ไม่ได้</T>
              <SketchLine seedKey="pc/x1" x1={150} y1={198} x2={166} y2={214} stroke={red} strokeWidth={2.2} />
              <SketchLine seedKey="pc/x2" x1={166} y1={198} x2={150} y2={214} stroke={red} strokeWidth={2.2} />
            </>
          ) : (
            <>
              <SketchRect seedKey="pc/gone" x={34} y={174} w={142} h={62} rounded dashed stroke={MUTED} strokeWidth={1.4} />
              <T x={105} y={194} size={14} fill={red}>ลบ 8 ใบ</T>
              <T x={105} y={214} size={14} fill={MUTED}>ที่เก่ากว่า</T>
            </>
          )}
        </>
      ) : (
        <>
          {Array.from({ length: cards }, (_, index) => {
            const col = index % 3;
            const row = Math.floor(index / 3);
            return <Card key={index} x={34 + col * (CARD.w + CARD.gapX)} y={102 + row * (CARD.h + CARD.gapY)} />;
          })}
          <T x={104} y={292} size={14} fill={MUTED}>{mode === 'grow' ? '9 ใบ' : 'ทุกก้าว'}</T>
        </>
      )}

      <TableBox x={276} y={mode === 'before' ? 64 : 56} name="checkpoints" count={counts.checkpoints} lit={litSlot || litTables} danger={mode === 'manual' || mode === 'delete'} />
      <TableBox x={276} y={146} name="blobs" count={counts.blobs} lit={litTables} danger={mode === 'delete' || dangerTables} />
      <TableBox x={276} y={236} name="writes" count={counts.writes} lit={litTables} danger={mode === 'delete' || dangerTables} />

      {mode === 'manual' ? (
        <T x={466} y={42} anchor="end" size={14} mono fill={red}>SQL ลบตารางเดียว</T>
      ) : null}

      {mode === 'delete' && highlight === 'empty' ? (
        <T x={466} y={42} anchor="end" size={14} fill={red}>ลบ 3 ตาราง</T>
      ) : null}

    </Svg>
  );
}

/** Two thread slots, each keeping its own latest card: one thread can leave more than one card. */
export function NamespaceSlots() {
  const accent = roleColour('accent');
  const primary = roleColour('primary');
  const slots = [
    { x: 30, title: "root ''", note: 'กราฟแม่' },
    { x: 260, title: 'child: node:…', note: 'กราฟลูก' },
  ];
  return (
    <Svg label="หนึ่ง thread มีหลาย namespace: root และกราฟลูก เก็บหัวช่องละหนึ่งใบ">
      <T x={16} y={18} anchor="start" size={16} weight={700}>thread เดียว · หลายช่อง</T>
      {slots.map((slot, index) => (
        <g key={slot.title}>
          <SketchRect seedKey={`ns/slot/${index}`} x={slot.x} y={52} w={190} h={196} rounded stroke={index === 1 ? accent : INK} strokeWidth={index === 1 ? 2.8 : 1.8} fill={index === 1 ? accent : undefined} fillOpacity={index === 1 ? 0.06 : undefined} />
          <T x={slot.x + 95} y={76} size={15} mono weight={700} fill={index === 1 ? accent : INK}>{slot.title}</T>
          <T x={slot.x + 95} y={100} size={14} fill={MUTED}>{slot.note}</T>
          <SketchRect seedKey={`ns/card/${index}`} x={slot.x + 26} y={124} w={138} h={42} rounded stroke={index === 1 ? accent : MUTED} strokeWidth={2} fill={primary} fillOpacity={0.12} />
          <T x={slot.x + 95} y={145} size={16} weight={700}>1 ใบ</T>
          <T x={slot.x + 95} y={196} size={14} fill={MUTED}>หัวที่เก็บ</T>
        </g>
      ))}
      <T x={240} y={282} size={16} weight={700} fill={accent}>1 ใบต่อช่อง</T>
      <SketchLine seedKey="ns/line" x1={100} y1={260} x2={380} y2={260} stroke={MUTED} strokeWidth={1.4} />
    </Svg>
  );
}

/** Two thread slots: a prune list with only A on it leaves B alone. */
export function ThreadBoard() {
  const accent = roleColour('accent');
  const success = roleColour('success');
  const muted = MUTED;
  return (
    <Svg label="prune([A]) เก็บกวาด thread A เหลือ 1 ใบ ส่วน thread B ยังมี 6 ใบ">
      <SketchRect seedKey="tb/list" x={148} y={8} w={184} h={38} rounded stroke={accent} strokeWidth={2.4} fill={accent} fillOpacity={0.1} />
      <T x={240} y={27} size={16} mono weight={700} fill={accent}>prune([A])</T>
      <SketchArrow seedKey="tb/to-a" x1={240} y1={48} x2={160} y2={70} stroke={accent} strokeWidth={2.2} />
      {[
        { x: 30, name: 'thread A', count: 1, old: 6, lit: true },
        { x: 260, name: 'thread B', count: 6, old: 6, lit: false },
      ].map((slot, index) => (
        <g key={slot.name}>
          <SketchRect seedKey={`tb/slot/${index}`} x={slot.x} y={76} w={190} h={210} rounded stroke={slot.lit ? accent : INK} strokeWidth={slot.lit ? 2.8 : 1.8} />
          <T x={slot.x + 95} y={98} size={16} weight={700} fill={slot.lit ? accent : INK}>{slot.name}</T>
          {Array.from({ length: slot.count }, (_, card) => (
            <SketchRect key={card} seedKey={`tb/card/${index}/${card}`} x={slot.x + 22 + (card % 2) * 72} y={118 + Math.floor(card / 2) * 38} w={62} h={30} rounded stroke={muted} strokeWidth={1.2} fill={roleColour('primary')} fillOpacity={0.1} />
          ))}
          <T x={slot.x + 95} y={244} size={16} weight={700} fill={slot.lit ? accent : success}>{slot.lit ? '6 → 1' : '6'}</T>
          <T x={slot.x + 95} y={264} size={14} fill={muted}>{slot.lit ? 'ถูก prune' : 'ไม่ถูกแตะ'}</T>
        </g>
      ))}
    </Svg>
  );
}

/** The nightly choice: active threads keep their head, quiet ones are deleted. */
export function RetentionDesk() {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const muted = MUTED;
  return (
    <Svg label="cron ทุกคืน: thread ที่ยังใช้เก็บหัวด้วย keep_latest, thread ที่เงียบเกิน N วันลบด้วย delete">
      <SketchEllipse seedKey="rd/clock" cx={76} cy={96} w={96} h={96} stroke={INK} strokeWidth={2} />
      <SketchLine seedKey="rd/h1" x1={76} y1={96} x2={76} y2={66} stroke={INK} strokeWidth={2.2} />
      <SketchLine seedKey="rd/h2" x1={76} y1={96} x2={98} y2={108} stroke={INK} strokeWidth={2.2} />
      <T x={76} y={170} size={16} weight={700}>cron</T>
      <T x={76} y={192} size={14} fill={muted}>ทุกคืน</T>
      <SketchLine seedKey="rd/to1" x1={124} y1={76} x2={150} y2={62} stroke={muted} strokeWidth={1.5} dashed />
      <SketchLine seedKey="rd/to2" x1={124} y1={120} x2={150} y2={176} stroke={muted} strokeWidth={1.5} dashed />

      <SketchRect seedKey="rd/keep" x={152} y={30} w={310} h={96} rounded stroke={accent} strokeWidth={2.2} fill={accent} fillOpacity={0.07} />
      <T x={170} y={56} anchor="start" size={16} weight={700} fill={accent}>ยังใช้</T>
      <T x={444} y={56} anchor="end" size={15} mono fill={accent}>keep_latest</T>
      <SketchRect seedKey="rd/card" x={172} y={76} w={70} h={30} rounded stroke={accent} strokeWidth={1.6} />
      <T x={207} y={91} size={14} fill={accent}>1 ใบ</T>
      <T x={260} y={91} anchor="start" size={14} fill={muted}>เก็บหัวไว้</T>

      <SketchRect seedKey="rd/delete" x={152} y={152} w={310} h={96} rounded stroke={danger} strokeWidth={2.2} fill={danger} fillOpacity={0.07} />
      <T x={170} y={178} anchor="start" size={16} weight={700} fill={danger}>เงียบ &gt; N วัน</T>
      <T x={444} y={178} anchor="end" size={15} mono fill={danger}>delete</T>
      <SketchRect seedKey="rd/empty" x={172} y={198} w={70} h={30} rounded dashed stroke={danger} strokeWidth={1.6} />
      <T x={207} y={213} size={14} fill={danger}>ว่าง</T>
      <T x={260} y={213} anchor="start" size={14} fill={muted}>โยนทั้งช่อง</T>
      <T x={152} y={286} anchor="start" size={14} fill={muted}>เลือก thread เอง — prune ไม่มีโหมดตามวัน</T>
    </Svg>
  );
}

/** Steps stacked top to bottom: the parts of a call, large enough to read on a phone. */
export function Stack({ steps, highlight }: { steps: string[]; highlight?: number }) {
  const W = 360;
  const BOX = 48;
  const GAP = 22;
  const H = 24 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((step, index) => {
        const y = 12 + index * (BOX + GAP);
        const lit = highlight === index;
        return (
          <g key={step}>
            <SketchRect seedKey={`p76/stack/${index}`} x={40} y={y} w={W - 80} h={BOX} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.8 : 1.6} fill={lit ? accent : undefined} />
            <T x={W / 2} y={y + BOX / 2} size={17} weight={lit ? 600 : undefined}>{step}</T>
            {index < steps.length - 1 ? <SketchArrow seedKey={`p76/stack/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.8} /> : null}
          </g>
        );
      })}
    </svg>
  );
}

/** The two values of `strategy`, side by side with what each one does. */
export function StrategySwitch() {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  return (
    <Svg label="strategy สองค่า: keep_latest เก็บหัวหนึ่งใบ, delete ลบทั้ง thread">
      <T x={16} y={16} anchor="start" size={15} weight={700} mono>strategy</T>
      <SketchRect seedKey="ss/keep" x={40} y={48} w={400} h={96} rounded stroke={accent} strokeWidth={2.4} fill={accent} fillOpacity={0.07} />
      <T x={64} y={80} anchor="start" size={21} mono weight={700} fill={accent}>keep_latest</T>
      <T x={64} y={112} anchor="start" size={16}>เก็บหัว 1 ใบต่อช่อง</T>
      <T x={416} y={80} anchor="end" size={14} fill={accent}>ค่าเริ่มต้น</T>
      <SketchRect seedKey="ss/delete" x={40} y={176} w={400} h={96} rounded stroke={danger} strokeWidth={2.4} fill={danger} fillOpacity={0.07} />
      <T x={64} y={208} anchor="start" size={21} mono weight={700} fill={danger}>delete</T>
      <T x={64} y={240} anchor="start" size={16}>ลบทั้ง thread</T>
      <T x={416} y={208} anchor="end" size={14} fill={danger}>ไม่เก็บหัว</T>
    </Svg>
  );
}
