// Part 30's drawings.
// LedgerDesk: the shop's expense chain — counter (CLI) → waiter (agent) ⇄ kitchen (model) with the 5 tool
// cards → accounts (service) → clerk (PrismaClient) → the ledger (dev.db). One drawing, three steps.
// ThreadDrawer: the drawer under one thread_id, and the two ways to remember.
// Labels are 17–18 units in a 480-wide viewBox: 12.75 px or more on a phone.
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
  mono?: boolean;
}) {
  const { x, y, children, size = 18, fill = INK, anchor = 'middle', mono } = props;
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      dominantBaseline="central"
      fontSize={size}
      fill={fill}
      fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}
    >
      {children}
    </text>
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
      strokeWidth={props.strokeWidth ?? 1.6}
      fill={props.fill}
      dashed={props.dashed}
    />
  );
}

const CARDS = [
  { id: 'add', label: 'add' },
  { id: 'list', label: 'list' },
  { id: 'update', label: 'update' },
  { id: 'delete', label: 'delete' },
  { id: 'summarize', label: 'summarize' },
];

const CARD_Y = 146;
const CARD_H = 26;
const CARD_GAP = 6;

export type LedgerStep = 'hand' | 'desk' | 'erase';
export type LedgerMark = 'slip' | 'cards' | 'delete' | 'gate';

export function LedgerDesk({
  step,
  highlight,
  danger,
}: {
  step: LedgerStep;
  highlight?: LedgerMark;
  /** Draw the mistake in the danger colour. */
  danger?: 'nocards' | 'nogate';
}) {
  const accent = roleColour('accent');
  const dangerColour = roleColour('danger');
  const desk = step !== 'hand';
  const erase = step === 'erase';
  const route = highlight === 'slip' ? accent : INK;
  const routeWidth = highlight === 'slip' ? 2.8 : 1.8;
  const gate = highlight === 'gate' || danger === 'nogate';
  const gateStroke = danger === 'nogate' ? dangerColour : accent;

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 480 344"
      role="img"
      aria-label="เคาน์เตอร์ CLI ส่งประโยคให้พนักงาน agent ซึ่งรับใบเบิกจากครัว แล้วรัน tool ผ่านฝ่ายบัญชีและเสมียนไปเขียนสมุดบัญชี"
      fontFamily="var(--rs-font)"
    >
      {/* the counter, the waiter, the kitchen: they appear when the agent takes over */}
      {desk ? (
        <>
          <Box seed="ld/cli" x={12} y={24} w={138} h={66} />
          <T x={81} y={48}>เคาน์เตอร์</T>
          <T x={81} y={72}>CLI</T>
          <Box seed="ld/agent" x={176} y={24} w={138} h={66} />
          <T x={245} y={48}>พนักงาน</T>
          <T x={245} y={72}>agent</T>
          <Box seed="ld/model" x={340} y={24} w={128} h={66} />
          <T x={404} y={48}>ครัว</T>
          <T x={404} y={72}>โมเดล</T>
          <SketchArrow seedKey="ld/a1" x1={152} y1={57} x2={172} y2={57} stroke={INK} strokeWidth={1.8} />
          <SketchArrow seedKey="ld/a2" x1={318} y1={46} x2={336} y2={46} stroke={INK} strokeWidth={1.8} />
          <SketchArrow seedKey="ld/a3" x1={336} y1={72} x2={318} y2={72} stroke={route} strokeWidth={routeWidth} />
        </>
      ) : null}

      {/* the five cards the kitchen reads */}
      <T x={404} y={132}>บัตร 5 ใบ</T>
      {danger === 'nocards' ? (
        <>
          <Box seed="ld/nocards" x={340} y={146} w={128} h={154} stroke={dangerColour} strokeWidth={2.4} dashed />
          <T x={404} y={212} fill={dangerColour}>ยังไม่ได้ใส่</T>
          <T x={404} y={244} size={26} fill={dangerColour}>✕</T>
        </>
      ) : (
        CARDS.map((card, index) => {
          const y = CARD_Y + index * (CARD_H + CARD_GAP);
          const lit = highlight === 'delete' ? card.id === 'delete' : highlight === 'cards';
          const stroke = lit ? accent : INK;
          return (
            <g key={card.id}>
              <Box
                seed={`ld/card/${card.id}`}
                x={340}
                y={y}
                w={128}
                h={CARD_H}
                stroke={stroke}
                strokeWidth={lit ? 2.6 : 1.4}
                fill={lit ? accent : undefined}
              />
              <T x={354} y={y + CARD_H / 2} anchor="start" mono>
                {card.label}
              </T>
            </g>
          );
        })
      )}

      {/* how the card is run: straight from our hand in Part 29, through the waiter from now on */}
      {desk ? (
        gate ? (
          <>
            <SketchArrow seedKey="ld/run1" x1={214} y1={92} x2={200} y2={98} stroke={route} strokeWidth={routeWidth} />
            <SketchArrow seedKey="ld/run2" x1={166} y1={132} x2={140} y2={136} stroke={route} strokeWidth={routeWidth} />
          </>
        ) : (
          <SketchArrow seedKey="ld/run" x1={214} y1={92} x2={140} y2={136} stroke={route} strokeWidth={routeWidth} />
        )
      ) : (
        <>
          <SketchArrow seedKey="ld/hand" x1={336} y1={204} x2={152} y2={178} stroke={INK} strokeWidth={1.8} />
          <T x={244} y={216} fill={MUTED}>มือเรา</T>
        </>
      )}

      {/* accounts, the clerk, the ledger */}
      <Box seed="ld/service" x={12} y={136} w={138} h={44} />
      <T x={81} y={158}>ฝ่ายบัญชี</T>
      <SketchArrow seedKey="ld/b1" x1={81} y1={180} x2={81} y2={188} stroke={route} strokeWidth={routeWidth} />
      <Box seed="ld/clerk" x={12} y={190} w={138} h={44} />
      <T x={81} y={212}>เสมียน</T>
      <SketchArrow seedKey="ld/b2" x1={81} y1={234} x2={81} y2={242} stroke={route} strokeWidth={routeWidth} />

      <Box seed="ld/ledger" x={12} y={244} w={138} h={88} />
      <T x={81} y={262}>สมุด dev.db</T>
      <SketchRect seedKey="ld/row1" x={22} y={276} w={120} h={22} rounded stroke={MUTED} strokeWidth={1.2} />
      <T x={82} y={287} size={17} mono>ข้าวผัด 120</T>
      {erase ? (
        <>
          <SketchRect seedKey="ld/row2" x={22} y={302} w={120} h={22} rounded stroke={dangerColour} strokeWidth={1.8} fill={dangerColour} />
          <T x={70} y={313} size={17} mono>กาแฟ 65</T>
          <SketchLine seedKey="ld/x1" x1={126} y1={306} x2={136} y2={320} stroke={dangerColour} strokeWidth={2.2} />
          <SketchLine seedKey="ld/x2" x1={136} y1={306} x2={126} y2={320} stroke={dangerColour} strokeWidth={2.2} />
        </>
      ) : null}

      {/* the gate Part 26 taught, still not fitted in this CLI */}
      {gate ? (
        <>
          <Box
            seed="ld/gate"
            x={150}
            y={98}
            w={64}
            h={34}
            stroke={gateStroke}
            strokeWidth={2.2}
            dashed
            fill={danger === 'nogate' ? undefined : accent}
          />
          {danger === 'nogate' ? (
            <>
              <SketchLine seedKey="ld/gx1" x1={158} y1={104} x2={206} y2={126} stroke={dangerColour} strokeWidth={2.4} />
              <SketchLine seedKey="ld/gx2" x1={206} y1={104} x2={158} y2={126} stroke={dangerColour} strokeWidth={2.4} />
            </>
          ) : (
            <T x={182} y={115} size={17} fill={gateStroke}>ด่าน</T>
          )}
        </>
      ) : null}
    </svg>
  );
}

export type ThreadMark = 'thread' | 'drawer' | 'message';

export function ThreadDrawer({ highlight }: { highlight?: ThreadMark }) {
  const accent = roleColour('accent');
  const lit = (mark: ThreadMark) => (highlight === mark ? accent : INK);
  const weight = (mark: ThreadMark) => (highlight === mark ? 2.6 : 1.4);
  const incoming = highlight === 'message';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 480 300"
      role="img"
      aria-label="เคาน์เตอร์ CLI ส่งประโยคเข้าลิ้นชักใต้ป้าย thread_id ซึ่งเก็บข้อความของทุกเทิร์นไว้"
      fontFamily="var(--rs-font)"
    >
      <Box seed="td/cli" x={12} y={96} w={188} h={126} />
      <T x={106} y={122}>เคาน์เตอร์ CLI</T>
      <T x={106} y={154} size={17} mono>ซื้อกาแฟ 65 บาท</T>
      <T x={106} y={184} size={17} mono>ลบกาแฟทิ้ง</T>

      <SketchArrow
        seedKey="td/a1"
        x1={204}
        y1={170}
        x2={234}
        y2={170}
        stroke={incoming ? accent : MUTED}
        strokeWidth={incoming ? 2.4 : 1.6}
      />

      <Box
        seed="td/thread"
        x={240}
        y={40}
        w={228}
        h={56}
        stroke={lit('thread')}
        strokeWidth={weight('thread')}
        fill={highlight === 'thread' ? accent : undefined}
      />
      <T x={354} y={56}>thread_id</T>
      <T x={354} y={85} size={17} mono>expense-cli-1</T>

      <Box
        seed="td/drawer"
        x={240}
        y={104}
        w={228}
        h={142}
        stroke={lit('drawer')}
        strokeWidth={highlight === 'drawer' ? 2.6 : 1.6}
        fill={highlight === 'drawer' ? accent : undefined}
      />
      <T x={354} y={126}>ลิ้นชัก</T>
      <SketchRect seedKey="td/m1" x={256} y={144} w={196} h={26} rounded stroke={MUTED} strokeWidth={1.2} />
      <T x={354} y={157} size={17} mono>user: กาแฟ 65 บาท</T>
      <SketchRect seedKey="td/m2" x={256} y={178} w={196} h={26} rounded stroke={MUTED} strokeWidth={1.2} />
      <T x={354} y={191} size={17} mono>ai: บันทึกแล้ว</T>
      <SketchRect
        seedKey="td/m3"
        x={256}
        y={212}
        w={196}
        h={26}
        rounded
        stroke={incoming ? accent : MUTED}
        strokeWidth={incoming ? 2.6 : 1.2}
        fill={incoming ? accent : undefined}
      />
      <T x={354} y={225} size={17} mono>user: ลบกาแฟทิ้ง</T>
      <T x={354} y={276} size={17} fill={MUTED}>{incoming ? 'ประโยคใหม่ต่อท้ายของเก่า' : 'ทั้งบทสนทนาอยู่ที่นี่'}</T>
    </svg>
  );
}
