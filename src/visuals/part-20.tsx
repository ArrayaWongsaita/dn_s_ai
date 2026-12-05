// Part 20's drawings: the memory drawer with one compartment per table (thread_id),
// the StateSnapshot card that getState hands back, and the stack of checkpoints getStateHistory yields.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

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

function Agent({ x = 16, y = 14, w = 110, h = 66 }: { x?: number; y?: number; w?: number; h?: number }) {
  return (
    <g>
      <SketchRect seedKey="dw/agent" x={x} y={y} w={w} h={h} rounded stroke={INK} strokeWidth={1.6} />
      <T x={x + w / 2} y={y + 24} size={17} weight={700}>agent</T>
      <T x={x + w / 2} y={y + 46} size={15} fill={MUTED}>พนักงาน</T>
    </g>
  );
}

type Slot = { id: string; slips?: number; danger?: boolean; lit?: boolean; muted?: boolean; empty?: boolean; names?: string[] };

export type DrawerStep = 'one' | 'two' | 'trace' | 'shared' | 'newid' | 'typo';

/** The drawer (checkpointer) with one compartment per table number, and the slips kept in it. */
export function Drawer({ step }: { step: DrawerStep }) {
  const danger = roleColour('danger');
  const accent = roleColour('accent');
  const primary = roleColour('primary');
  const success = roleColour('success');

  const slots: Slot[] =
    step === 'one'
      ? [{ id: 'memory-demo-1', slips: 4 }]
      : step === 'shared'
        ? [{ id: 'user-a', names: ['อลิส', 'บ๊อบ'], danger: true }]
        : step === 'newid'
          ? [
              { id: 'chat-1', slips: 1, danger: true },
              { id: 'chat-2', slips: 1, danger: true },
              { id: 'chat-3', slips: 1, danger: true },
            ]
          : step === 'typo'
            ? [
                { id: 'user-a', slips: 4 },
                { id: 'user-a-typo', slips: 0, empty: true, danger: true },
              ]
            : [
                { id: 'user-a', slips: 4, muted: step === 'trace' },
                { id: 'user-b', slips: 4, lit: step === 'trace' },
              ];

  const DX = 16;
  const DY = 96;
  const DW = 448;
  const DH = 222;
  const inner = DW - 32;
  const gap = slots.length === 1 ? 0 : slots.length === 2 ? 16 : 16;
  const slotW = (inner - gap * (slots.length - 1)) / slots.length;
  const slotY = DY + 50;
  const slotH = DH - 68;

  return (
    <Svg w={480} h={330} label="ลิ้นชักเก็บใบสั่ง แยกช่องตามเลขโต๊ะ">
      <Agent />
      <SketchRect seedKey="dw/box" x={DX} y={DY} w={DW} h={DH} rounded stroke={INK} strokeWidth={2} />
      <T x={DX + 20} y={DY + 29} size={16} weight={700} anchor="start">ลิ้นชัก</T>

      {step === 'trace' ? (
        <>
          <SketchRect seedKey="dw/tag" x={314} y={14} w={134} h={62} rounded stroke={accent} strokeWidth={2.4} fill={accent} />
          <T x={381} y={34} size={14} mono>config</T>
          <T x={381} y={56} size={14} mono weight={700}>user-b</T>
          <SketchArrow seedKey="dw/tag-arrow" x1={381} y1={80} x2={381} y2={DY + 30} stroke={accent} strokeWidth={2.2} />
        </>
      ) : null}
      {step === 'newid' ? <T x={314} y={30} size={15} fill={danger} weight={600} anchor="start">ทุกครั้งช่องใหม่</T> : null}

      {slots.map((slot, index) => {
        const x = DX + 16 + index * (slotW + gap);
        const stroke = slot.danger ? danger : slot.lit ? accent : slot.muted ? MUTED : INK;
        const slips = slot.slips ?? 0;
        return (
          <g key={slot.id}>
            <SketchRect
              seedKey={`dw/slot/${index}`}
              x={x}
              y={slotY}
              w={slotW}
              h={slotH}
              rounded
              stroke={stroke}
              strokeWidth={slot.lit || slot.danger ? 2.6 : 1.6}
              fill={slot.lit ? accent : slot.danger ? danger : undefined}
              fillOpacity={slot.lit || slot.danger ? 0.08 : undefined}
              dashed={slot.empty}
            />
            <T x={x + slotW / 2} y={slotY + 18} size={14} mono weight={700} fill={slot.danger ? danger : slot.lit ? accent : slot.muted ? MUTED : INK}>
              {slot.id}
            </T>
            {slot.names ? (
              <>
                {slot.names.map((name, i) => (
                  <g key={name}>
                    <SketchRect seedKey={`dw/name/${i}`} x={x + 24 + i * 168} y={slotY + 52} w={140} h={44} rounded stroke={danger} strokeWidth={1.8} />
                    <T x={x + 94 + i * 168} y={slotY + 74} size={16} fill={danger} weight={600}>{name}</T>
                  </g>
                ))}
                <T x={x + slotW / 2} y={slotY + 132} size={15} fill={danger} weight={600}>สองคนในช่องเดียว</T>
              </>
            ) : slot.empty ? (
              <T x={x + slotW / 2} y={slotY + slotH / 2 + 8} size={16} fill={danger}>ว่าง</T>
            ) : (
              Array.from({ length: slips }, (_, row) => {
                const rowY = slotY + 34 + row * 30;
                return (
                  <g key={row}>
                    <SketchRect seedKey={`dw/slip/${index}/${row}`} x={x + 12} y={rowY} w={slotW - 24} h={24} rounded stroke={MUTED} strokeWidth={1} fill={row % 2 === 0 ? primary : success} fillOpacity={0.1} />
                    <T x={x + 22} y={rowY + 12} size={14} mono anchor="start" fill={slot.danger ? danger : MUTED}>
                      {row % 2 === 0 ? 'human' : 'ai'}
                    </T>
                  </g>
                );
              })
            )}
          </g>
        );
      })}
    </Svg>
  );
}

export type SnapshotStep = 'full' | 'open' | 'graph' | 'values' | 'next' | 'wrong';

/** The StateSnapshot card getState returns, and the drawer it is read from. */
export function Snapshot({ step }: { step: SnapshotStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const primary = roleColour('primary');
  const success = roleColour('success');
  const lit = (name: 'graph' | 'values' | 'next') => step === name;

  const rows: { key: 'values' | 'next' | 'step'; left: string; right: string }[] = [
    { key: 'values', left: 'values', right: 'messages: 4' },
    { key: 'next', left: 'next', right: '[]' },
    { key: 'step', left: 'metadata.step', right: '4' },
  ];

  return (
    <Svg w={480} h={330} label="การ์ด StateSnapshot ที่อ่านจากลิ้นชักของโต๊ะหนึ่ง">
      {/* the drawer on the left, read by the call on the right */}
      <SketchRect seedKey="sn/drawer" x={14} y={92} w={98} h={128} rounded stroke={INK} strokeWidth={1.8} />
      <T x={63} y={112} size={15} weight={700}>ลิ้นชัก</T>
      {['user-a', 'user-b'].map((id, i) => (
        <g key={id}>
          <SketchRect seedKey={`sn/slot/${i}`} x={24} y={126 + i * 44} w={78} h={34} rounded stroke={MUTED} strokeWidth={1.2} dashed={i === 1} />
          <T x={63} y={143 + i * 44} size={14} mono fill={MUTED}>{id}</T>
        </g>
      ))}
      <SketchArrow seedKey="sn/read" x1={116} y1={152} x2={138} y2={152} stroke={step === 'open' ? accent : INK} strokeWidth={step === 'open' ? 2.6 : 1.8} />

      <SketchRect seedKey="sn/card" x={140} y={50} w={324} h={206} rounded stroke={INK} strokeWidth={2} />
      <SketchRect
        seedKey="sn/call"
        x={152}
        y={64}
        w={300}
        h={30}
        rounded
        stroke={lit('graph') ? accent : MUTED}
        strokeWidth={lit('graph') ? 2.4 : 1.1}
        dashed={!lit('graph')}
        fill={lit('graph') ? accent : undefined}
      />
      <T x={160} y={79} size={14} mono anchor="start" weight={lit('graph') ? 700 : undefined} fill={lit('graph') ? accent : INK}>
        agent.graph.getState(config)
      </T>

      {rows.map((row, i) => {
        const active = (step === 'values' && row.key === 'values') || (step === 'next' && row.key === 'next');
        const y = 104 + i * 46;
        return (
          <g key={row.key}>
            <SketchRect
              seedKey={`sn/row/${row.key}`}
              x={152}
              y={y}
              w={300}
              h={40}
              rounded
              stroke={active ? accent : MUTED}
              strokeWidth={active ? 2.6 : 1.1}
              fill={active ? accent : row.key === 'values' ? primary : row.key === 'next' ? success : undefined}
              fillOpacity={active ? 0.12 : 0.07}
            />
            <T x={166} y={y + 20} size={14} mono anchor="start" weight={active ? 700 : undefined} fill={active ? accent : INK}>{row.left}</T>
            <T x={438} y={y + 20} size={14} mono anchor="end" fill={active ? accent : MUTED}>{row.right}</T>
          </g>
        );
      })}

      {step === 'wrong' ? (
        <>
          <T x={140} y={26} size={14} mono anchor="start" fill={danger} weight={700}>state.messages</T>
          <T x={464} y={26} size={15} anchor="end" fill={danger} weight={700}>undefined</T>
          <SketchArrow seedKey="sn/wrong-arrow" x1={250} y1={32} x2={306} y2={48} stroke={danger} strokeWidth={2.2} dashed />
        </>
      ) : null}
    </Svg>
  );
}

export type HistoryStep = 'cards' | 'count' | 'await' | 'step' | 'order';

const HISTORY: { step: string; next: string }[] = [
  { step: '4', next: '[]' },
  { step: '3', next: "['model_request']" },
  { step: '2', next: "['__start__']" },
  { step: '1', next: '[]' },
  { step: '0', next: "['model_request']" },
  { step: '-1', next: "['__start__']" },
];

/** The checkpoints of one thread, newest first, as getStateHistory yields them. */
export function History({ step }: { step: HistoryStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const muted = MUTED;
  const CARD_H = 32;
  const GAP = 7;
  const TOP = 46;
  const cardY = (i: number) => TOP + i * (CARD_H + GAP);

  return (
    <Svg w={480} h={330} label="checkpoint ของ thread หนึ่ง เรียงใหม่สุดไปเก่าสุด">
      <T x={16} y={22} size={14} mono anchor="start" weight={step === 'await' ? 700 : undefined} fill={step === 'await' ? accent : INK}>
        getStateHistory
      </T>
      <T x={282} y={22} size={14} anchor="end" fill={muted}>next</T>

      {HISTORY.map((card, i) => {
        const hot = step === 'count' || (step === 'await' && i === 0) || (step === 'step' && i === 1) || (step === 'order' && i === 0);
        const wrong = step === 'order' && i === 0;
        const stroke = wrong ? danger : hot ? accent : INK;
        return (
          <g key={card.step}>
            <SketchRect
              seedKey={`hs/card/${i}`}
              x={32}
              y={cardY(i)}
              w={262}
              h={CARD_H}
              rounded
              stroke={stroke}
              strokeWidth={hot ? 2.4 : 1.3}
              fill={wrong ? danger : hot ? accent : undefined}
              fillOpacity={hot ? 0.1 : undefined}
            />
            <T x={46} y={cardY(i) + CARD_H / 2} size={14} mono anchor="start" fill={step === 'order' && i === 0 ? danger : INK} weight={step === 'order' && i === 0 ? 700 : undefined}>
              step {card.step}
            </T>
            <T x={282} y={cardY(i) + CARD_H / 2} size={14} mono anchor="end" fill={muted}>
              {card.next}
            </T>
          </g>
        );
      })}

      {step === 'count' ? (
        <>
          <SketchLine seedKey="hs/b1" x1={302} y1={cardY(0) - 4} x2={302} y2={cardY(2) + CARD_H + 4} stroke={INK} strokeWidth={1.6} />
          <T x={304} y={cardY(1) + CARD_H / 2} size={14} anchor="start" weight={600}>ครั้งที่ 2</T>
          <SketchLine seedKey="hs/b2" x1={302} y1={cardY(3) - 4} x2={302} y2={cardY(5) + CARD_H + 4} stroke={INK} strokeWidth={1.6} />
          <T x={304} y={cardY(4) + CARD_H / 2} size={14} anchor="start" weight={600}>ครั้งที่ 1</T>
        </>
      ) : null}

      {step === 'step' ? (
        <T x={304} y={cardY(1) + CARD_H / 2} size={14} anchor="start" fill={accent} weight={600}>step + next</T>
      ) : null}

      {step === 'order' ? (
        <>
          <T x={304} y={cardY(0) + CARD_H / 2} size={14} anchor="start" fill={danger} weight={700}>จุดเริ่มต้น?</T>
          <T x={304} y={cardY(5) + CARD_H / 2} size={14} anchor="start" fill={success} weight={600}>เริ่มจริง</T>
        </>
      ) : null}
    </Svg>
  );
}

/** A short vertical list of a phase's parts, in the order the slides take them. */
export function StepList({ steps }: { steps: string[] }) {
  const W = 360;
  const BOX = 46;
  const GAP = 22;
  const H = 12 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <Svg w={W} h={H} label={steps.join(' → ')}>
      {steps.map((label, index) => {
        const y = 8 + index * (BOX + GAP);
        return (
          <g key={label}>
            <SketchRect seedKey={`sl/${index}`} x={30} y={y} w={W - 60} h={BOX} rounded stroke={INK} strokeWidth={1.6} />
            <T x={W / 2} y={y + BOX / 2} size={16} weight={600}>{label}</T>
            {index < steps.length - 1 ? (
              <SketchArrow seedKey={`sl/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={accent} strokeWidth={1.8} />
            ) : null}
          </g>
        );
      })}
    </Svg>
  );
}
