// Part 30's drawings.
// Shop: the shop's path — counter (CLI) → waiter (agent) ⇄ kitchen (model) with the five tool cards → accounts
// (service) → clerk (PrismaClient) → the ledger (dev.db). `hand` is what Part 29 did (a card we picked ourselves),
// `desk` is the CLI, `erase` is the delete that leaves a struck row.
// Drawer: the drawer under one thread_id, and the two ways to remember.
// Labels are 16–17 units in a 480-wide viewBox: 12 px or more on a phone.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; mono?: boolean }) {
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', mono } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

function Box(props: { seed: string; x: number; y: number; w: number; h: number; stroke?: string; strokeWidth?: number; fill?: string; fillStyle?: 'solid'; fillOpacity?: number; dashed?: boolean }) {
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
      fillStyle={props.fillStyle}
      fillOpacity={props.fillOpacity}
      dashed={props.dashed}
    />
  );
}

/** The two cards the slides name: the one the kitchen pulls out of the five. */
const CARD_NAME = { add: 'add_expense', delete: 'delete_expense' };

export type ShopStep = 'hand' | 'desk' | 'erase';

export function Shop({
  step,
  card = 'add',
  focus,
  gate,
  cards = 'shown',
}: {
  step: ShopStep;
  /** The card lying on top: the one the kitchen pulls. */
  card?: 'add' | 'delete';
  /** The part this slide is about. */
  focus?: 'cards' | 'route' | 'ledger';
  /** The approval gate of Part 26: fitted on the path, or missing. */
  gate?: 'on' | 'missing';
  /** `missing` draws the place where the five cards would be, empty: the "forgot tools:" mistake. */
  cards?: 'shown' | 'missing';
}) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const desk = step !== 'hand';
  const erase = step === 'erase';
  const route = focus === 'route' ? accent : INK;
  const routeWidth = focus === 'route' ? 2.8 : 1.7;
  const cardStroke = focus === 'cards' ? accent : INK;
  const cardWidth = focus === 'cards' ? 2.8 : 1.6;
  const cardFill = focus === 'cards' ? accent : undefined;
  const gateStroke = gate === 'missing' ? danger : accent;

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 480 372"
      role="img"
      aria-label={
        desk
          ? 'เคาน์เตอร์ CLI ส่งประโยคให้พนักงาน agent ซึ่งคุยกับครัว โมเดลผู้หยิบบัตรห้าใบเขียนใบเบิก แล้วฝ่ายบัญชีสั่งเสมียนเขียนแถวลงสมุดบัญชี'
          : 'มือเราหยิบบัตร tool เองแล้วเรียกฝ่ายบัญชี ซึ่งสั่งเสมียนเขียนแถวลงสมุดบัญชี'
      }
      fontFamily="var(--rs-font)"
    >
      {/* the counter, the waiter, the kitchen: they appear when the agent takes over */}
      {desk ? (
        <>
          <Box seed="sp/cli" x={12} y={24} w={136} h={64} />
          <T x={80} y={56}>เคาน์เตอร์ CLI</T>
          <Box seed="sp/agent" x={172} y={24} w={136} h={64} />
          <T x={240} y={56}>พนักงาน agent</T>
          <Box seed="sp/model" x={332} y={24} w={136} h={64} />
          <T x={400} y={56}>ครัว โมเดล</T>
          <SketchArrow seedKey="sp/a1" x1={150} y1={56} x2={168} y2={56} stroke={route} strokeWidth={routeWidth} />
          <SketchArrow seedKey="sp/a2" x1={310} y1={44} x2={328} y2={44} stroke={INK} strokeWidth={1.6} />
          <SketchArrow seedKey="sp/a3" x1={328} y1={68} x2={310} y2={68} stroke={route} strokeWidth={routeWidth} />
        </>
      ) : null}

      {/* the five cards, and the one the kitchen pulls out */}
      {cards === 'missing' ? (
        <>
          <Box seed="sp/nocards" x={268} y={100} w={200} h={76} stroke={danger} strokeWidth={2.4} dashed />
          <T x={368} y={124} fill={danger}>ยังไม่ได้ใส่</T>
          <T x={368} y={156} size={24} fill={danger}>✕</T>
        </>
      ) : (
        <>
          <Box seed="sp/card1" x={296} y={102} w={172} h={26} strokeWidth={1.2} />
          <Box seed="sp/card2" x={282} y={116} w={172} h={26} strokeWidth={1.2} fill={'#ffffff'} fillStyle="solid" fillOpacity={1} />
          <Box seed="sp/card3" x={268} y={140} w={200} h={40} stroke={cardStroke} strokeWidth={cardWidth} fill={'#ffffff'} fillStyle="solid" fillOpacity={1} />
          <Box seed="sp/card3tint" x={268} y={140} w={200} h={40} stroke={cardStroke} strokeWidth={0} fill={cardFill} fillOpacity={0.22} />
          <T x={368} y={160} mono>{CARD_NAME[card]}</T>
          <T x={368} y={200} fill={MUTED}>บัตร 5 ใบ</T>
        </>
      )}

      {/* the waiter runs the card: our hand in Part 29, the waiter from now on */}
      {desk ? (
        <>
          {gate === 'missing' ? (
            <>
              <Box seed="sp/gate" x={162} y={130} w={72} h={36} stroke={gateStroke} strokeWidth={2.2} dashed />
              <SketchLine seedKey="sp/gx1" x1={180} y1={138} x2={216} y2={158} stroke={danger} strokeWidth={2.4} />
              <SketchLine seedKey="sp/gx2" x1={216} y1={138} x2={180} y2={158} stroke={danger} strokeWidth={2.4} />
              <SketchLine seedKey="sp/run1" x1={240} y1={88} x2={240} y2={148} stroke={route} strokeWidth={routeWidth} />
              <SketchArrow seedKey="sp/run2" x1={240} y1={148} x2={152} y2={148} stroke={route} strokeWidth={routeWidth} />
            </>
          ) : (
            <>
              <SketchLine seedKey="sp/run1" x1={240} y1={88} x2={240} y2={148} stroke={route} strokeWidth={routeWidth} />
              <SketchArrow seedKey="sp/run2" x1={240} y1={148} x2={152} y2={148} stroke={route} strokeWidth={routeWidth} />
              {gate === 'on' ? (
                <>
                  <Box seed="sp/gate" x={162} y={130} w={72} h={36} stroke={gateStroke} strokeWidth={2.2} dashed fill={'#ffffff'} fillStyle="solid" fillOpacity={1} />
                  <Box seed="sp/gateTint" x={162} y={130} w={72} h={36} stroke={gateStroke} strokeWidth={0} fill={accent} fillOpacity={0.25} />
                  <T x={198} y={148}>ด่าน</T>
                </>
              ) : null}
            </>
          )}
        </>
      ) : (
        <>
          <SketchArrow seedKey="sp/hand" x1={264} y1={150} x2={152} y2={148} stroke={route} strokeWidth={routeWidth} dashed />
          <T x={210} y={126} fill={MUTED}>มือเรา</T>
        </>
      )}

      {/* accounts, the clerk, the ledger */}
      <Box seed="sp/service" x={12} y={124} w={136} h={56} />
      <T x={80} y={139}>ฝ่ายบัญชี</T>
      <T x={80} y={166}>service</T>
      <SketchArrow seedKey="sp/b1" x1={80} y1={180} x2={80} y2={192} stroke={route} strokeWidth={routeWidth} />
      <Box seed="sp/clerk" x={12} y={196} w={136} h={48} />
      <T x={80} y={220}>เสมียน Prisma</T>
      <SketchArrow seedKey="sp/b2" x1={80} y1={244} x2={80} y2={264} stroke={route} strokeWidth={routeWidth} />

      <Box seed="sp/ledger" x={12} y={268} w={136} h={88} stroke={focus === 'ledger' ? accent : INK} strokeWidth={focus === 'ledger' ? 2.4 : 1.6} />
      <T x={80} y={286}>สมุด dev.db</T>
      <SketchRect seedKey="sp/row1" x={22} y={296} w={116} h={24} rounded stroke={MUTED} strokeWidth={1.2} />
      <T x={80} y={308} mono>ข้าวผัด 120</T>
      {erase ? (
        <>
          <SketchRect seedKey="sp/row2" x={22} y={322} w={116} h={24} rounded stroke={danger} strokeWidth={1.6} />
          <T x={80} y={334} mono>กาแฟ 65</T>
          <SketchLine seedKey="sp/strike" x1={30} y1={337} x2={130} y2={336} stroke={danger} strokeWidth={1.8} />
        </>
      ) : null}
    </svg>
  );
}

export type DrawerMark = 'thread' | 'drawer' | 'message';

export function Drawer({ highlight }: { highlight?: DrawerMark }) {
  const accent = roleColour('accent');
  const lit = (mark: DrawerMark) => (highlight === mark ? accent : INK);
  const weight = (mark: DrawerMark) => (highlight === mark ? 2.6 : 1.5);
  const incoming = highlight === 'message';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 480 300"
      role="img"
      aria-label="เคาน์เตอร์ CLI ส่งประโยคเข้าลิ้นชักใต้ป้าย thread_id ซึ่งเก็บข้อความของทุกเทิร์นไว้"
      fontFamily="var(--rs-font)"
    >
      <Box seed="dw/cli" x={12} y={76} w={200} h={148} />
      <T x={112} y={98}>เคาน์เตอร์ CLI</T>
      <SketchRect seedKey="dw/m1" x={24} y={112} w={176} h={32} rounded stroke={MUTED} strokeWidth={1.2} />
      <T x={112} y={128} mono>ซื้อกาแฟ 65 บาท</T>
      <SketchRect seedKey="dw/m2" x={24} y={152} w={176} h={32} rounded stroke={MUTED} strokeWidth={1.2} />
      <T x={112} y={168} mono>ลบกาแฟทิ้ง</T>

      <SketchArrow seedKey="dw/a1" x1={216} y1={152} x2={232} y2={152} stroke={incoming ? accent : MUTED} strokeWidth={incoming ? 2.4 : 1.6} />

      <T x={352} y={24} fill={lit('thread')}>thread_id</T>
      <T x={352} y={50} mono fill={lit('thread')}>expense-cli-1</T>

      <Box seed="dw/drawer" x={236} y={68} w={232} h={182} stroke={lit('drawer')} strokeWidth={weight('drawer')} fill={highlight === 'drawer' ? accent : undefined} />
      <T x={352} y={90}>ลิ้นชัก</T>
      <SketchRect seedKey="dw/d1" x={248} y={104} w={208} h={34} rounded stroke={MUTED} strokeWidth={1.2} />
      <T x={352} y={121} mono>user: กาแฟ 65 บาท</T>
      <SketchRect seedKey="dw/d2" x={248} y={146} w={208} h={34} rounded stroke={MUTED} strokeWidth={1.2} />
      <T x={352} y={163} mono>ai: บันทึกแล้ว</T>
      <SketchRect
        seedKey="dw/d3"
        x={248}
        y={188}
        w={208}
        h={34}
        rounded
        stroke={incoming ? accent : MUTED}
        strokeWidth={incoming ? 2.6 : 1.2}
        fill={incoming ? accent : undefined}
      />
      <T x={352} y={205} mono>user: ลบกาแฟทิ้ง</T>
    </svg>
  );
}
