// Part 36's drawings: one slot in the order folder with a merge gate (reducer),
// and the messages slot with its message-aware gate (MessagesValue).
import type { ReactNode } from 'react';
import { SketchArrow, SketchRect, roleColour } from '../components';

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

export type MergeGateStep = 'overwrite' | 'wanted' | 'rule' | 'value' | 'input' | 'default' | 'wrongInput';
export type MergeGateMark = 'gate' | 'slot' | 'update' | 'default';

const FOLDER_X = 50;
const FOLDER_W = 380;
const SLOT_Y = 226;

export function MergeGate({ step, highlight }: { step: MergeGateStep; highlight?: MergeGateMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');

  const hasGate = step === 'rule' || step === 'value' || step === 'input' || step === 'default' || step === 'wrongInput';
  const wrong = step === 'wrongInput';
  const slotLit = highlight === 'slot' || highlight === 'default';
  const gateLit = highlight === 'gate';
  const updateLit = highlight === 'update';
  const slotStroke = wrong ? danger : slotLit ? accent : INK;
  const gateStroke = wrong ? danger : gateLit ? accent : INK;
  const cardStroke = wrong ? danger : updateLit ? accent : INK;

  const value =
    step === 'overwrite'
      ? "'second'"
      : step === 'default'
        ? '[]'
        : step === 'wanted' || step === 'rule' || step === 'value' || step === 'input'
          ? "['first', 'second']"
          : step === 'wrongInput'
            ? '[]'
            : "'second'";

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 480 330"
      role="img"
      aria-label="แฟ้มออเดอร์ช่อง tags กับประตูรวม reducer ที่รวมค่าจากสถานี first และ second"
      fontFamily="var(--rs-font)"
    >
      {/* stations and their update slips */}
      <SketchRect seedKey="mg/st1" x={40} y={18} w={120} h={48} rounded stroke={INK} strokeWidth={1.6} />
      <T x={100} y={34} size={17} weight={700}>first</T>
      <T x={100} y={54} size={17} fill={MUTED}>สถานี</T>
      <SketchArrow seedKey="mg/a1" x1={100} y1={66} x2={100} y2={96} stroke={MUTED} strokeWidth={1.5} />

      <SketchRect seedKey="mg/st2" x={320} y={18} w={120} h={48} rounded stroke={INK} strokeWidth={1.6} />
      <T x={380} y={34} size={17} weight={700}>second</T>
      <T x={380} y={54} size={17} fill={MUTED}>สถานี</T>
      <SketchArrow seedKey="mg/a2" x1={380} y1={66} x2={380} y2={96} stroke={MUTED} strokeWidth={1.5} />

      <SketchRect
        seedKey="mg/u1"
        x={40}
        y={98}
        w={120}
        h={48}
        rounded
        stroke={updateLit ? accent : INK}
        strokeWidth={updateLit ? 2.8 : 1.6}
        fill={updateLit ? accent : undefined}
      />
      <T x={100} y={122} size={17} mono>"first"</T>

      <SketchRect
        seedKey="mg/u2"
        x={320}
        y={98}
        w={120}
        h={48}
        rounded
        stroke={wrong ? danger : updateLit ? accent : INK}
        strokeWidth={wrong || updateLit ? 2.8 : 1.6}
        fill={updateLit ? accent : undefined}
      />
      <T x={380} y={122} size={17} mono fill={wrong ? danger : INK}>{wrong ? '["first"]' : '"second"'}</T>

      {/* the merge gate */}
      {hasGate ? (
        <>
          <SketchArrow seedKey="mg/i1" x1={160} y1={122} x2={175} y2={136} stroke={gateStroke} strokeWidth={2} />
          <SketchArrow seedKey="mg/i2" x1={320} y1={122} x2={305} y2={136} stroke={gateStroke} strokeWidth={2} />
          <SketchRect
            seedKey="mg/gate"
            x={175}
            y={108}
            w={130}
            h={64}
            rounded
            stroke={gateStroke}
            strokeWidth={wrong || gateLit ? 3 : 1.8}
            fill={gateLit ? accent : undefined}
          />
          <T x={240} y={128} size={17} weight={700} fill={wrong ? danger : INK}>reducer</T>
          <T x={240} y={152} size={17} fill={wrong ? danger : MUTED}>left + right</T>
          <SketchArrow seedKey="mg/out" x1={240} y1={172} x2={240} y2={SLOT_Y} stroke={gateStroke} strokeWidth={2} />
        </>
      ) : (
        <>
          <SketchArrow seedKey="mg/d1" x1={160} y1={146} x2={262} y2={SLOT_Y} stroke={step === 'overwrite' ? danger : MUTED} strokeWidth={2} />
          <SketchArrow seedKey="mg/d2" x1={320} y1={146} x2={300} y2={SLOT_Y} stroke={step === 'overwrite' ? danger : MUTED} strokeWidth={2} />
          {step === 'overwrite' ? (
            <T x={268} y={186} size={17} weight={700} fill={danger}>เขียนทับ</T>
          ) : null}
        </>
      )}

      {/* the order folder and its tags slot */}
      <SketchRect seedKey="mg/tab" x={FOLDER_X} y={178} w={160} h={28} rounded stroke={INK} strokeWidth={1.5} />
      <T x={FOLDER_X + 10} y={190} size={17} anchor="start">แฟ้มออเดอร์</T>
      <SketchRect seedKey="mg/folder" x={FOLDER_X} y={204} w={FOLDER_W} h={110} rounded stroke={INK} strokeWidth={1.8} />
      <SketchRect
        seedKey="mg/slot"
        x={66}
        y={SLOT_Y}
        w={348}
        h={70}
        rounded
        stroke={slotStroke}
        strokeWidth={slotLit ? 3 : 1.8}
        fill={slotLit ? accent : undefined}
      />
      <T x={82} y={SLOT_Y + 20} size={17} weight={700} anchor="start">tags</T>
      <T x={142} y={SLOT_Y + 20} size={17} mono anchor="start" fill={wrong ? danger : INK}>{value}</T>

      {step === 'overwrite' ? (
        <>
          <T x={142} y={SLOT_Y + 48} size={17} mono anchor="start" fill={MUTED}>"first"</T>
          <line x1={138} y1={SLOT_Y + 48} x2={196} y2={SLOT_Y + 48} stroke={danger} strokeWidth={1.8} />
        </>
      ) : null}
      {step === 'value' ? (
        <T x={82} y={SLOT_Y + 48} size={17} anchor="start" fill={accent}>value schema: string[]</T>
      ) : null}
      {step === 'input' ? (
        <T x={240} y={88} size={17} fill={accent}>inputSchema: string</T>
      ) : null}
      {step === 'default' ? (
        <T x={82} y={SLOT_Y + 48} size={17} anchor="start" fill={accent}>default: []</T>
      ) : null}
      {step === 'rule' || step === 'input' ? (
        <T x={82} y={SLOT_Y + 48} size={17} anchor="start" fill={MUTED}>เก็บเป็น array ของ string</T>
      ) : null}
      {step === 'wanted' ? (
        <T x={82} y={SLOT_Y + 48} size={17} anchor="start" fill={MUTED}>อยากได้ทั้งสองค่า</T>
      ) : null}
      {step === 'wrongInput' ? (
        <T x={82} y={SLOT_Y + 48} size={17} anchor="start" fill={danger}>Validation failed</T>
      ) : null}
    </svg>
  );
}

export type MessageGateStep = 'messages' | 'compare' | 'append' | 'byId' | 'shorthand' | 'plain';
export type MessageGateMark = 'new' | 'id' | 'wire';

type Card = { role: string; text: string; id?: string };

function MessageCard({
  x,
  y,
  w,
  h,
  card,
  lit,
  danger,
  muted,
  seed,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  card: Card;
  lit?: boolean;
  danger?: boolean;
  muted?: boolean;
  seed: string;
}) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const stroke = danger ? red : lit ? accent : INK;
  return (
    <g>
      <SketchRect seedKey={seed} x={x} y={y} w={w} h={h} rounded stroke={stroke} strokeWidth={danger || lit ? 2.6 : 1.5} fill={lit ? accent : undefined} />
      <T x={x + 8} y={y + 17} size={16} anchor="start" fill={danger ? red : muted ? MUTED : MUTED}>{card.role}</T>
      {card.id ? <T x={x + w - 10} y={y + 16} size={17} anchor="end" fill={danger ? red : MUTED}>{card.id}</T> : null}
      <T x={x + 8} y={y + 39} size={16} anchor="start" fill={danger ? red : muted ? MUTED : INK}>{card.text}</T>
    </g>
  );
}

export function MessageGate({ step, highlight }: { step: MessageGateStep; highlight?: MessageGateMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const hasGate = step !== 'plain';
  const newLit = highlight === 'new';
  const idLit = highlight === 'id';
  const wireLit = highlight === 'wire';
  const three: Card[] = [
    { role: 'user', text: 'hello' },
    { role: 'ai', text: 'จาก first' },
    { role: 'ai', text: 'จาก second' },
  ];
  const one: Card[] = [{ role: 'ai', text: 'จาก second' }];

  if (step === 'compare') {
    return (
      <svg
        className="rs-figure"
        viewBox="0 0 480 340"
        role="img"
        aria-label="ช่อง messages ที่ใช้ MessagesValue เก็บสามใบ เทียบกับ array ธรรมดาที่เหลือใบเดียว"
        fontFamily="var(--rs-font)"
      >
        <SketchRect seedKey="msg/cmp/tab" x={30} y={4} w={160} h={26} rounded stroke={INK} strokeWidth={1.5} />
        <T x={40} y={16} size={17} anchor="start">แฟ้มออเดอร์</T>
        <SketchRect seedKey="msg/cmp/folder" x={30} y={28} w={420} h={302} rounded stroke={INK} strokeWidth={1.8} />

        <T x={48} y={54} size={17} weight={700} anchor="start" fill={roleColour('success')}>MessagesValue</T>
        <T x={438} y={54} size={17} anchor="end" fill={MUTED}>3 ใบ</T>
        {three.map((card, index) => (
          <MessageCard key={`c${index}`} seed={`msg/cmp/a/${index}`} x={48 + index * 136} y={70} w={124} h={54} card={card} />
        ))}

        <T x={48} y={158} size={17} weight={700} anchor="start" fill={danger}>array ธรรมดา</T>
        <T x={438} y={158} size={17} anchor="end" fill={danger}>1 ใบ</T>
        {one.map((card, index) => (
          <MessageCard key={`p${index}`} seed={`msg/cmp/b/${index}`} x={48} y={174} w={124} h={54} card={card} danger />
        ))}
        <T x={190} y={196} size={17} anchor="start" fill={danger}>สถานีที่สองทับทั้งกอง</T>
        <T x={190} y={222} size={17} anchor="start" fill={MUTED}>ใบ user กับ ai แรกหาย</T>
      </svg>
    );
  }

  const cards = step === 'plain' ? one : step === 'byId' ? [{ role: 'ai', text: 'แก้ข้อความเดิม', id: 'm1' }] : three;
  const count = cards.length;

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 480 340"
      role="img"
      aria-label="ช่อง messages ในแฟ้มออเดอร์กับประตู MessagesValue ที่ต่อใบสั่งใหม่หรือแทนใบเลขเดิม"
      fontFamily="var(--rs-font)"
    >
      {/* incoming order slip */}
      <SketchRect
        seedKey="msg/in"
        x={100}
        y={18}
        w={280}
        h={76}
        rounded
        stroke={wireLit || newLit ? accent : INK}
        strokeWidth={wireLit || newLit ? 2.8 : 1.6}
        fill={wireLit || newLit ? accent : undefined}
      />
      <T x={112} y={36} size={17} anchor="start" fill={MUTED}>ใบสั่งใหม่</T>
      {step === 'byId' ? (
        <>
          <T x={112} y={58} size={17} mono anchor="start">{'{ id: "m1",'}</T>
          <T x={112} y={77} size={17} mono anchor="start">{'content: "แก้…" }'}</T>
        </>
      ) : (
        <>
          <T x={112} y={58} size={17} mono anchor="start">{'{ role: "ai",'}</T>
          <T x={112} y={77} size={17} mono anchor="start">{'content: "จาก second" }'}</T>
        </>
      )}

      {hasGate ? (
        <>
          <SketchArrow seedKey="msg/ai" x1={240} y1={94} x2={240} y2={108} stroke={INK} strokeWidth={1.8} />
          <SketchRect seedKey="msg/gate" x={160} y={110} w={160} h={58} rounded stroke={INK} strokeWidth={1.8} />
          <T x={240} y={131} size={17} weight={700}>MessagesValue</T>
          <T x={240} y={153} size={17} fill={MUTED}>
            {step === 'shorthand' ? 'เป็น AIMessage' : step === 'byId' ? 'id เดิม → แทนที่' : 'ใบใหม่ → ต่อท้าย'}
          </T>
          <SketchArrow seedKey="msg/ao" x1={240} y1={168} x2={240} y2={216} stroke={INK} strokeWidth={1.8} />
        </>
      ) : (
        <>
          <SketchArrow seedKey="msg/plainarrow" x1={240} y1={94} x2={240} y2={232} stroke={danger} strokeWidth={2.2} />
          <T x={352} y={106} size={17} weight={700} fill={danger} anchor="start">ไม่มี reducer</T>
          <T x={352} y={132} size={17} weight={700} fill={danger} anchor="start">✗</T>
        </>
      )}

      {/* the messages slot */}
      <SketchRect seedKey="msg/tab" x={FOLDER_X} y={176} w={160} h={28} rounded stroke={INK} strokeWidth={1.5} />
      <T x={FOLDER_X + 10} y={186} size={17} anchor="start">แฟ้มออเดอร์</T>
      <SketchRect seedKey="msg/folder" x={FOLDER_X} y={202} w={FOLDER_W} h={124} rounded stroke={INK} strokeWidth={1.8} />
      <T x={70} y={228} size={17} weight={700} anchor="start">messages</T>
      <T x={416} y={228} size={17} anchor="end" fill={step === 'plain' ? danger : MUTED}>{count} ใบ</T>
      <SketchRect
        seedKey="msg/slot"
        x={66}
        y={238}
        w={348}
        h={74}
        rounded
        stroke={step === 'plain' ? danger : INK}
        strokeWidth={step === 'plain' ? 2.8 : 1.6}
      />
      {cards.map((card, index) => (
        <MessageCard
          key={index}
          seed={`msg/card/${index}`}
          x={74 + index * 112}
          y={246}
          w={cards.length === 1 ? 200 : 106}
          h={58}
          card={card}
          danger={step === 'plain'}
          lit={(newLit && index === 2) || (idLit && index === 0) || (wireLit && index === 2)}
        />
      ))}
    </svg>
  );
}

/** Parts stacked top to bottom: long Thai labels stay readable on a phone. */
export function Stack({ steps, highlight }: { steps: string[]; highlight?: number }) {
  const W = 360;
  const BOX = 46;
  const GAP = 16;
  const H = 12 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((step, index) => {
        const y = 6 + index * (BOX + GAP);
        const lit = highlight === index;
        return (
          <g key={index}>
            <SketchRect seedKey={`msg/stack/${index}`} x={16} y={y} w={W - 32} h={BOX} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.8 : 1.6} fill={lit ? accent : undefined} />
            <T x={W / 2} y={y + BOX / 2} size={17} weight={lit ? 700 : undefined}>{step}</T>
            {index < steps.length - 1 ? (
              <SketchArrow seedKey={`msg/stack/a/${index}`} x1={W / 2} y1={y + BOX + 1} x2={W / 2} y2={y + BOX + GAP - 1} stroke={INK} strokeWidth={1.5} />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
