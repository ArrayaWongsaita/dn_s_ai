// Part 22's drawings, in the restaurant of the course: the drawer that keeps a thread's messages
// (Part 19–21), one agent with a card per customer, the card that rides with one invocation, and
// two runs of the same thread that each have to bring their own card.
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
  const { x, y, children, size = 15, fill = INK, anchor = 'middle', weight, mono } = props;
  // 460 wide shrinks to about 360 px on a phone; 15 × 1.16 reads at about 13.6 px.
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size * 1.16} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

/** Two crossing strokes: the one thing on the slide that does not happen. */
function Cross({ x, y, colour }: { x: number; y: number; colour: string }) {
  return (
    <>
      <SketchLine seedKey={`cx/cross-a/${x}/${y}`} x1={x - 8} y1={y - 8} x2={x + 8} y2={y + 8} stroke={colour} strokeWidth={2.4} />
      <SketchLine seedKey={`cx/cross-b/${x}/${y}`} x1={x + 8} y1={y - 8} x2={x - 8} y2={y + 8} stroke={colour} strokeWidth={2.4} />
    </>
  );
}

/** The card: the context of one run. */
function Card({ x, y, w, h, userId, plan, lit = false, danger = false, title = 'context' }: { x: number; y: number; w: number; h: number; userId: string; plan: string; lit?: boolean; danger?: boolean; title?: string }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const stroke = danger ? red : accent;
  return (
    <>
      <SketchRect seedKey={`cx/card/${x}/${y}`} x={x} y={y} w={w} h={h} rounded stroke={stroke} strokeWidth={lit || danger ? 2.6 : 2} fill={stroke} />
      <T x={x + w / 2} y={y + 22} size={16} weight={700} fill={danger ? red : INK}>
        {title}
      </T>
      <T x={x + w / 2} y={y + 52} size={15} mono fill={danger ? red : INK}>
        {userId}
      </T>
      <T x={x + w / 2} y={y + 82} size={15} mono fill={danger ? red : INK}>
        {plan}
      </T>
    </>
  );
}

function Messages({ x, y, w, h, text = 'user: …' }: { x: number; y: number; w: number; h: number; text?: string }) {
  return (
    <>
      <SketchRect seedKey={`cx/msg/${x}/${y}`} x={x} y={y} w={w} h={h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={x + w / 2} y={y + 20} size={16} weight={700}>
        messages
      </T>
      <T x={x + w / 2} y={y + 50} size={15} mono fill={MUTED}>
        {text}
      </T>
    </>
  );
}

/** `memory`: the drawer holds the thread's messages. `who`: the drawer has no card for the customer. */
export type DrawerStep = 'memory' | 'who';

export function DrawerScene({ step }: { step: DrawerStep }) {
  const danger = roleColour('danger');
  const who = step === 'who';
  const primary = roleColour('primary');
  const success = roleColour('success');
  return (
    <Svg
      w={460}
      h={330}
      label={who ? 'ลิ้นชักเก็บ messages ของ thread แต่ไม่มีการ์ดของลูกค้า' : 'agent เก็บ messages ของแต่ละ thread ไว้ในลิ้นชัก'}
    >
      <SketchRect seedKey="cx/agent" x={30} y={88} w={110} h={76} rounded stroke={INK} strokeWidth={1.8} />
      <T x={85} y={112} size={17} weight={700}>
        agent
      </T>
      <T x={85} y={142} size={15} fill={MUTED}>
        พนักงาน
      </T>
      <SketchArrow seedKey="cx/keep" x1={142} y1={126} x2={214} y2={126} stroke={INK} strokeWidth={1.8} head={9} />
      <T x={178} y={106} size={15} fill={MUTED}>
        เก็บ
      </T>

      <SketchRect seedKey="cx/tag" x={238} y={28} w={124} h={32} rounded stroke={MUTED} strokeWidth={1.2} />
      <T x={300} y={44} size={15} mono fill={MUTED}>
        thread_id
      </T>
      <SketchLine seedKey="cx/tag-line" x1={300} y1={60} x2={300} y2={76} stroke={MUTED} strokeWidth={1.2} />
      <SketchRect seedKey="cx/drawer" x={228} y={76} w={144} h={130} rounded stroke={INK} strokeWidth={1.8} />
      <T x={300} y={96} size={17} weight={700}>
        ลิ้นชัก
      </T>
      <SketchRect seedKey="cx/row-human" x={242} y={112} w={116} h={26} rounded stroke={MUTED} strokeWidth={1} fill={primary} />
      <T x={300} y={125} size={15} mono fill={MUTED}>
        human
      </T>
      <SketchRect seedKey="cx/row-ai" x={242} y={144} w={116} h={26} rounded stroke={MUTED} strokeWidth={1} fill={success} />
      <T x={300} y={157} size={15} mono fill={MUTED}>
        ai
      </T>
      <T x={300} y={188} size={15} fill={MUTED}>
        state
      </T>

      {who ? (
        <>
          <SketchLine seedKey="cx/who-line" x1={270} y1={208} x2={234} y2={244} stroke={danger} strokeWidth={1.8} dashed />
          <Cross x={252} y={226} colour={danger} />
          <T x={284} y={226} size={15} anchor="start" fill={danger}>
            ไม่มี
          </T>
          <SketchRect seedKey="cx/who-slot" x={150} y={246} w={160} h={64} rounded dashed stroke={danger} strokeWidth={1.8} />
          <T x={230} y={270} size={15} mono fill={danger}>
            userId?
          </T>
          <T x={230} y={298} size={15} mono fill={danger}>
            plan?
          </T>
        </>
      ) : null}
    </Svg>
  );
}

/** One agent serves many customers: every call brings that customer's card. */
export function TwoCustomers() {
  const accent = roleColour('accent');
  const secondary = roleColour('secondary');
  return (
    <Svg w={460} h={330} label="agent ตัวเดียว รับการ์ดของลูกค้า A และ B คนละรอบ">
      <T x={360} y={56} size={15} fill={MUTED}>
        agent ตัวเดียว
      </T>
      <SketchRect seedKey="cx/cu-agent" x={300} y={84} w={120} h={84} rounded stroke={INK} strokeWidth={1.8} />
      <T x={360} y={112} size={17} weight={700}>
        agent
      </T>
      <T x={360} y={142} size={15} fill={MUTED}>
        พนักงาน
      </T>

      <SketchRect seedKey="cx/cu-a" x={24} y={40} w={180} h={88} rounded stroke={accent} strokeWidth={2.2} fill={accent} />
      <T x={114} y={68} size={17} weight={700}>
        A · plan pro
      </T>
      <T x={114} y={98} size={15} mono>
        userId: u-123
      </T>
      <SketchRect seedKey="cx/cu-b" x={24} y={200} w={180} h={88} rounded stroke={secondary} strokeWidth={2.2} fill={secondary} />
      <T x={114} y={228} size={17} weight={700}>
        B · plan free
      </T>
      <T x={114} y={258} size={15} mono>
        userId: u-999
      </T>

      <SketchArrow seedKey="cx/cu-a-arrow" x1={208} y1={96} x2={296} y2={122} stroke={accent} strokeWidth={2} head={9} />
      <SketchArrow seedKey="cx/cu-b-arrow" x1={208} y1={232} x2={296} y2={166} stroke={secondary} strokeWidth={2} head={9} />
      <T x={230} y={312} size={15} weight={600} fill={accent}>
        สลับการ์ดทุกครั้งที่เรียก
      </T>
    </Svg>
  );
}

/** `deck`: the frame with messages and the card. `send`: plus the agent and the kitchen the messages reach.
 *  `read`: plus the tool the card reaches. `declared`: the schema drawn around the card. `noctx`: the card missing. */
export type CallStep = 'deck' | 'send' | 'read' | 'declared' | 'noctx';

export function CallCard({ step }: { step: CallStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const sent = step !== 'deck';
  const tool = step === 'read' || step === 'declared' || step === 'noctx';
  const schema = step === 'declared' || step === 'noctx';
  const missing = step === 'noctx';
  const cardEdge = missing ? danger : accent;
  return (
    <Svg w={460} h={330} label="การเรียกครั้งนี้มี messages กับการ์ด context; messages ไปครัว การ์ดไป tool">
      <T x={114} y={28} size={15} weight={600}>
        การเรียกครั้งนี้
      </T>
      <SketchRect seedKey="cx/frame" x={12} y={44} w={204} h={250} rounded dashed stroke={INK} strokeWidth={1.4} />
      <Messages x={28} y={58} w={172} h={62} />

      {schema ? (
        <>
          <SketchRect seedKey="cx/schema" x={20} y={166} w={188} h={116} rounded dashed stroke={cardEdge} strokeWidth={1.8} />
          <T x={114} y={152} size={15} weight={600} fill={cardEdge}>
            contextSchema
          </T>
        </>
      ) : null}

      {missing ? (
        <>
          <SketchRect seedKey="cx/slot" x={28} y={174} w={172} h={100} rounded dashed stroke={danger} strokeWidth={1.8} />
          <T x={114} y={224} size={16} weight={700} fill={danger}>
            การ์ดหาย
          </T>
        </>
      ) : (
        <Card x={28} y={174} w={172} h={100} userId="userId: u-123" plan="plan: pro" lit={step === 'deck'} />
      )}

      {sent ? (
        <>
          <SketchRect seedKey="cx/agent" x={248} y={56} w={90} h={76} rounded stroke={INK} strokeWidth={1.8} />
          <T x={293} y={82} size={16} weight={700}>
            agent
          </T>
          <T x={293} y={112} size={15} fill={MUTED}>
            พนักงาน
          </T>
          <SketchArrow seedKey="cx/msg-agent" x1={202} y1={89} x2={242} y2={89} stroke={INK} strokeWidth={1.7} head={8} />
          <SketchRect seedKey="cx/kitchen" x={364} y={40} w={88} h={66} rounded stroke={INK} strokeWidth={1.8} />
          <T x={408} y={62} size={16} weight={700}>
            ครัว
          </T>
          <T x={408} y={92} size={15} fill={MUTED}>
            LLM
          </T>
          <SketchArrow seedKey="cx/agent-kitchen" x1={340} y1={72} x2={360} y2={72} stroke={INK} strokeWidth={1.7} head={8} />
        </>
      ) : null}

      {tool ? (
        <>
          <SketchRect seedKey="cx/tool" x={236} y={192} w={120} h={64} rounded stroke={INK} strokeWidth={1.8} />
          <T x={296} y={212} size={16} weight={700}>
            tool
          </T>
          <T x={296} y={242} size={15} fill={MUTED}>
            อ่าน context
          </T>
          <SketchArrow seedKey="cx/tool-agent" x1={296} y1={190} x2={296} y2={136} stroke={accent} strokeWidth={1.8} head={9} />
          {missing ? (
            <>
              <SketchLine seedKey="cx/card-tool" x1={202} y1={224} x2={234} y2={222} stroke={danger} strokeWidth={1.8} dashed />
              <Cross x={218} y={223} colour={danger} />
              <T x={296} y={272} size={15} weight={600} fill={danger}>
                schema ไม่ผ่าน
              </T>
            </>
          ) : (
            <SketchArrow seedKey="cx/card-tool" x1={202} y1={224} x2={232} y2={222} stroke={accent} strokeWidth={2} head={9} />
          )}
        </>
      ) : null}
    </Svg>
  );
}

/** `two`: two runs, a card each, one drawer. `store`: the card does not go into it. `lost`: the second run has no card. */
export type NextStep = 'two' | 'store' | 'lost';

function Run({ x, title, userId, plan, missing }: { x: number; title: string; userId: string; plan: string; missing: boolean }) {
  const danger = roleColour('danger');
  return (
    <>
      <T x={x + 100} y={20} size={15} weight={600}>
        {title}
      </T>
      <SketchRect seedKey={`cx/run/${x}`} x={x} y={30} w={200} h={140} rounded dashed stroke={INK} strokeWidth={1.4} />
      {missing ? (
        <>
          <SketchRect seedKey={`cx/run-card/${x}`} x={x + 14} y={44} w={172} h={100} rounded dashed stroke={danger} strokeWidth={1.8} />
          <T x={x + 100} y={74} size={16} weight={700} fill={danger}>
            การ์ดหาย
          </T>
          <T x={x + 100} y={104} size={15} fill={danger}>
            schema ไม่ผ่าน
          </T>
        </>
      ) : (
        <Card x={x + 14} y={44} w={172} h={100} userId={userId} plan={plan} />
      )}
    </>
  );
}

export function NextRun({ step }: { step: NextStep }) {
  const danger = roleColour('danger');
  return (
    <Svg w={460} h={290} label="สองรอบของ thread เดียวกัน สองการ์ด และลิ้นชักที่เก็บแค่ state">
      <Run x={10} title="รอบ 1" userId="userId: u-123" plan="plan: pro" missing={false} />
      <Run x={250} title="รอบ 2" userId="userId: u-999" plan="plan: free" missing={step === 'lost'} />

      <SketchArrow seedKey="cx/st-1" x1={190} y1={172} x2={190} y2={198} stroke={MUTED} strokeWidth={1.4} dashed head={8} />
      <SketchArrow seedKey="cx/st-2" x1={310} y1={172} x2={310} y2={198} stroke={MUTED} strokeWidth={1.4} dashed head={8} />

      {step === 'store' ? (
        <>
          <SketchLine seedKey="cx/store-line" x1={60} y1={146} x2={60} y2={198} stroke={danger} strokeWidth={1.8} dashed />
          <Cross x={60} y={180} colour={danger} />
          <T x={74} y={180} size={15} anchor="start" weight={600} fill={danger}>
            ไม่ถูกเก็บ
          </T>
        </>
      ) : null}

      <SketchRect seedKey="cx/drawer" x={100} y={200} w={260} h={64} rounded stroke={INK} strokeWidth={1.8} />
      <T x={230} y={232} size={16} weight={700}>
        ลิ้นชัก · state
      </T>
    </Svg>
  );
}
