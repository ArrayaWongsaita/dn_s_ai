// Part 20's drawings: the checkpointer's drawer with one compartment per thread_id and the slips a
// conversation leaves in it, the StateSnapshot card getState hands back, the two paths into a thread's
// messages, and the checkpoints getStateHistory yields, newest first.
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
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight, mono } = props;
  // A 480-wide drawing shrinks to about 350 px on a phone, so 16 reads at about 13.6 px there. Nothing
  // below 15: at 14 the check page reports the label as too small to read on a phone.
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size * 1.16} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

/** One slip in a compartment: a message of the conversation, `human` or `ai`, or a customer's name. */
type Slip = { text: string; ai?: boolean; name?: boolean };

/** `human`, `ai`, `human`, `ai` … as the messages of one exchange stack up in the drawer. */
const messages = (count: number): Slip[] =>
  Array.from({ length: count }, (_, i) => ({ text: i % 2 === 0 ? 'human' : 'ai', ai: i % 2 === 1 }));

type Slot = { id: string; slips: Slip[]; lit?: boolean; danger?: boolean; empty?: boolean };

export type DrawerStep = 'one' | 'two' | 'trace' | 'shared' | 'newid' | 'typo';

const DX = 132;
const DY = 40;
const DW = 334;
const DH = 260;
const SLOT_Y = DY + 12;
const SLOT_H = DH - 24;

/**
 * The drawer on the counter: one compartment per thread_id, every compartment holding the slips of its
 * own conversation. `step` adds a compartment, marks the one a config points at, or shows a way it goes wrong.
 */
export function Drawer({ step }: { step: DrawerStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const primary = roleColour('primary');
  const success = roleColour('success');

  const slots: Slot[] =
    step === 'shared'
      ? [{ id: 'shared-1', danger: true, slips: [{ text: 'อลิส', name: true }, { text: 'บ๊อบ', name: true }] }]
      : step === 'newid'
        ? ['chat-1', 'chat-2', 'chat-3'].map((id) => ({ id, danger: true, slips: messages(2) }))
        : step === 'typo'
          ? [
              { id: 'user-a', slips: messages(4) },
              { id: 'user-A', slips: [], danger: true, empty: true },
            ]
          : step === 'one'
            ? [{ id: 'user-a', slips: messages(4) }]
            : [
                { id: 'user-a', slips: messages(4) },
                { id: 'user-b', slips: messages(4), lit: step === 'trace' },
              ];

  const inner = DW - 32;
  const gap = slots.length > 1 ? 14 : 0;
  const slotW = (inner - gap * (slots.length - 1)) / slots.length;

  return (
    <Svg w={480} h={330} label="ลิ้นชักของ checkpointer แยกช่องตาม thread_id">
      <SketchRect seedKey="dw/agent" x={10} y={40} w={110} h={84} rounded stroke={INK} strokeWidth={1.8} />
      <T x={65} y={66} size={16} weight={700}>agent</T>
      <T x={65} y={98} size={15} fill={MUTED}>พนักงาน</T>

      <SketchRect seedKey="dw/box" x={DX} y={DY} w={DW} h={DH} rounded stroke={INK} strokeWidth={2} />
      <T x={200} y={DY + DH + 16} size={15} weight={700} anchor="start">ลิ้นชัก</T>
      <T x={268} y={DY + DH + 16} size={15} mono fill={MUTED} anchor="start">checkpointer</T>

      {step === 'trace' ? (
        <>
          <SketchRect seedKey="dw/tag" x={244} y={4} w={222} h={32} rounded stroke={accent} strokeWidth={2.4} fill={accent} />
          <T x={355} y={20} size={15} mono weight={700}>thread_id: "user-b"</T>
          <SketchArrow seedKey="dw/tag-arrow" x1={330} y1={36} x2={378} y2={SLOT_Y - 2} stroke={accent} strokeWidth={2.2} />
        </>
      ) : null}
      {step === 'newid' ? (
        <T x={466} y={20} size={15} weight={700} fill={danger} anchor="end">ช่องใหม่ทุกครั้ง</T>
      ) : null}

      {slots.map((slot, index) => {
        const x = DX + 16 + index * (slotW + gap);
        const stroke = slot.danger ? danger : slot.lit ? accent : INK;
        const tone = slot.danger ? danger : slot.lit ? accent : INK;
        return (
          <g key={slot.id}>
            <SketchRect
              seedKey={`dw/slot/${index}`}
              x={x}
              y={SLOT_Y}
              w={slotW}
              h={SLOT_H}
              rounded
              stroke={stroke}
              strokeWidth={slot.danger || slot.lit ? 2.6 : 1.6}
              fill={slot.danger ? danger : slot.lit ? accent : undefined}
              fillOpacity={slot.danger || slot.lit ? 0.08 : undefined}
              dashed={slot.empty}
            />
            <T x={x + slotW / 2} y={SLOT_Y + 18} size={15} mono weight={700} fill={tone}>
              {slot.id}
            </T>
            {slot.empty ? (
              <T x={x + slotW / 2} y={SLOT_Y + SLOT_H / 2 + 10} size={15} fill={danger}>ว่าง</T>
            ) : (
              slot.slips.map((slip, row) => {
                const rowY = SLOT_Y + 40 + row * 30;
                return (
                  <g key={row}>
                    <SketchRect
                      seedKey={`dw/slip/${index}/${row}`}
                      x={x + 10}
                      y={rowY}
                      w={slotW - 20}
                      h={24}
                      rounded
                      stroke={MUTED}
                      strokeWidth={1}
                      fill={slip.ai ? success : primary}
                      fillOpacity={0.1}
                    />
                    <T x={x + 20} y={rowY + 12} size={slip.name ? 16 : 15} mono={!slip.name} anchor="start" fill={slot.danger ? danger : MUTED}>
                      {slip.text}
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

export type SnapshotStep = 'full' | 'open' | 'graph' | 'values' | 'next';

/**
 * The card getState returns: the call above it, then the three places a learner reads. The drawer stays on
 * the left, so the card is always seen as something taken out of a compartment.
 */
export function Snapshot({ step }: { step: SnapshotStep }) {
  const accent = roleColour('accent');
  const primary = roleColour('primary');
  const success = roleColour('success');

  const rows: { key: 'values' | 'next' | 'step'; left: string; right: string; role: string }[] = [
    { key: 'values', left: 'values', right: 'messages: 4', role: primary },
    { key: 'next', left: 'next', right: '[]', role: success },
    { key: 'step', left: 'metadata.step', right: '4', role: MUTED },
  ];
  const lit = (name: 'graph' | 'values' | 'next') => step === name;

  return (
    <Svg w={480} h={330} label="การ์ด StateSnapshot ที่ getState คืนมา พร้อมช่อง values, next และ metadata.step">
      <SketchRect seedKey="sn/drawer" x={12} y={112} w={88} h={140} rounded stroke={INK} strokeWidth={1.8} />
      <T x={56} y={136} size={15} weight={700}>ลิ้นชัก</T>
      <SketchRect
        seedKey="sn/slot"
        x={20}
        y={158}
        w={72}
        h={44}
        rounded
        stroke={step === 'open' ? accent : MUTED}
        strokeWidth={step === 'open' ? 2.4 : 1.2}
        fill={step === 'open' ? accent : undefined}
        fillOpacity={step === 'open' ? 0.1 : undefined}
      />
      <T x={56} y={180} size={15} mono fill={step === 'open' ? accent : MUTED}>user-a</T>
      <SketchArrow seedKey="sn/read" x1={102} y1={180} x2={118} y2={180} stroke={step === 'open' ? accent : INK} strokeWidth={step === 'open' ? 2.6 : 1.8} />

      <SketchRect
        seedKey="sn/call"
        x={120}
        y={12}
        w={346}
        h={34}
        rounded
        stroke={lit('graph') ? accent : MUTED}
        strokeWidth={lit('graph') ? 2.4 : 1.1}
        dashed={!lit('graph')}
        fill={lit('graph') ? accent : undefined}
        fillOpacity={lit('graph') ? 0.1 : undefined}
      />
      <T x={132} y={29} size={15} mono anchor="start" weight={lit('graph') ? 700 : undefined} fill={lit('graph') ? accent : INK}>
        agent.graph.getState(config)
      </T>

      <SketchRect seedKey="sn/card" x={120} y={54} w={346} h={242} rounded stroke={step === 'open' ? accent : INK} strokeWidth={step === 'open' ? 2.4 : 1.8} />
      {rows.map((row) => {
        const active =
          (step === 'values' && row.key === 'values') || (step === 'next' && row.key === 'next');
        const y = row.key === 'values' ? 68 : row.key === 'next' ? 138 : 208;
        return (
          <g key={row.key}>
            <SketchRect
              seedKey={`sn/row/${row.key}`}
              x={132}
              y={y}
              w={322}
              h={56}
              rounded
              stroke={active ? accent : MUTED}
              strokeWidth={active ? 2.6 : 1.1}
              fill={active ? accent : row.role}
              fillOpacity={active ? 0.12 : 0.07}
            />
            <T x={144} y={y + 28} size={15} mono anchor="start" weight={active ? 700 : undefined} fill={active ? accent : INK}>
              {row.left}
            </T>
            <T x={442} y={y + 28} size={15} mono anchor="end" fill={active ? accent : MUTED}>
              {row.right}
            </T>
          </g>
        );
      })}
      <T x={293} y={314} size={15} mono weight={700} fill={MUTED}>StateSnapshot</T>
    </Svg>
  );
}

/**
 * The two ways to reach the messages of a state: through `values`, which is where they are, and straight
 * from the card, which is `undefined`. Drawn as two paths, side by side, with the result of each.
 */
export function ReadPath() {
  const success = roleColour('success');
  const danger = roleColour('danger');
  return (
    <Svg w={480} h={220} label="อ่าน messages ผ่าน values ได้ แต่ state.messages ได้ undefined">
      <SketchRect seedKey="rp/ok" x={14} y={36} w={286} h={52} rounded stroke={INK} strokeWidth={1.6} fill={success} fillOpacity={0.08} />
      <T x={30} y={62} size={15} mono anchor="start">state.values.messages</T>
      <SketchArrow seedKey="rp/ok-arrow" x1={304} y1={62} x2={340} y2={62} stroke={success} strokeWidth={2.2} />
      <T x={348} y={62} size={15} anchor="start" fill={success} weight={600}>ได้ messages</T>

      <SketchRect seedKey="rp/no" x={14} y={120} w={286} h={52} rounded stroke={danger} strokeWidth={2.2} fill={danger} fillOpacity={0.08} />
      <T x={30} y={146} size={15} mono anchor="start" fill={danger}>state.messages</T>
      <SketchArrow seedKey="rp/no-arrow" x1={304} y1={146} x2={340} y2={146} stroke={danger} strokeWidth={2.2} />
      <T x={348} y={146} size={15} mono anchor="start" fill={danger} weight={600}>undefined</T>
    </Svg>
  );
}

export type HistoryStep = 'cards' | 'count' | 'await';

/** The checkpoints of thread A after the lesson's two invokes, newest first, as getStateHistory yields them. */
const CHECKPOINTS = [
  { step: '4', next: '[]' },
  { step: '3', next: "['model_request']" },
  { step: '2', next: "['__start__']" },
  { step: '1', next: '[]' },
  { step: '0', next: "['model_request']" },
  { step: '-1', next: "['__start__']" },
];

const CARD_X = 16;
const CARD_W = 304;
const CARD_H = 34;
const CARD_GAP = 8;
const CARD_TOP = 34;
const cardY = (i: number) => CARD_TOP + i * (CARD_H + CARD_GAP);

/**
 * The stack getStateHistory walks: `cards` marks which end is newest, `count` groups the slips one
 * invoke wrote, `await` shows the loop holding one card while the rest have not arrived yet.
 */
export function History({ step }: { step: HistoryStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const muted = MUTED;

  return (
    <Svg w={480} h={330} label="checkpoint ของ thread หนึ่ง เรียงจากใหม่สุดไปเก่าสุด">
      <T x={16} y={18} size={15} mono weight={700} anchor="start">getStateHistory</T>

      {CHECKPOINTS.map((card, i) => {
        const waiting = step === 'await' && i > 0;
        const stroke = waiting ? muted : step === 'await' && i === 0 ? accent : INK;
        return (
          <g key={card.step}>
            <SketchRect
              seedKey={`hs/card/${i}`}
              x={CARD_X}
              y={cardY(i)}
              w={CARD_W}
              h={CARD_H}
              rounded
              stroke={stroke}
              strokeWidth={step === 'await' && i === 0 ? 2.4 : 1.3}
              dashed={waiting}
              fill={step === 'await' && i === 0 ? accent : undefined}
              fillOpacity={step === 'await' && i === 0 ? 0.1 : undefined}
            />
            <T x={CARD_X + 12} y={cardY(i) + CARD_H / 2} size={15} mono anchor="start" fill={waiting ? muted : INK}>
              step {card.step}
            </T>
            <T x={CARD_X + CARD_W - 12} y={cardY(i) + CARD_H / 2} size={15} mono anchor="end" fill={muted}>
              {card.next}
            </T>
          </g>
        );
      })}

      {step === 'cards' ? (
        <>
          <SketchArrow seedKey="hs/order" x1={340} y1={42} x2={340} y2={270} stroke={INK} strokeWidth={1.6} />
          <T x={348} y={42} size={15} anchor="start" weight={600}>ใหม่สุด</T>
          <T x={348} y={270} size={15} anchor="start" weight={600}>เก่าสุด</T>
        </>
      ) : null}

      {step === 'count' ? (
        <>
          <SketchLine seedKey="hs/b1" x1={334} y1={CARD_TOP} x2={334} y2={cardY(2) + CARD_H} stroke={INK} strokeWidth={1.6} />
          <T x={342} y={cardY(1) + CARD_H / 2} size={15} anchor="start" weight={600}>ครั้งที่ 2</T>
          <SketchLine seedKey="hs/b2" x1={334} y1={cardY(3)} x2={334} y2={cardY(5) + CARD_H} stroke={INK} strokeWidth={1.6} />
          <T x={342} y={cardY(4) + CARD_H / 2} size={15} anchor="start" weight={600}>ครั้งที่ 1</T>
        </>
      ) : null}

      {step === 'await' ? (
        <T x={330} y={cardY(0) + CARD_H / 2} size={15} anchor="start" fill={accent} weight={600}>ได้ทีละใบ</T>
      ) : null}
    </Svg>
  );
}
