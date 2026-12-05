// Part 44's drawing: the graph station that raises a question card out of the graph,
// the memory drawer with its thread_id, and the Command that brings the answer back.
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchPath, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Svg({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox="0 0 480 330" role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight, mono } = props;
  // 480 wide shrinks to about 360 px on a phone; 15 × 1.16 reads at about 13 px.
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={Math.max(15, size) * 1.16} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

/** The graph itself: START → approval → END, with the order folder under the station. */
function GraphBase({ approved = 'false', noFolder = false }: { approved?: string; noFolder?: boolean }) {
  return (
    <>
      <SketchRect seedKey="pd/frame" x={8} y={28} w={292} h={194} rounded stroke={MUTED} strokeWidth={1.2} dashed />
      <T x={18} y={16} anchor="start" size={15} fill={MUTED}>กราฟ</T>
      <SketchRect seedKey="pd/start" x={14} y={78} w={58} h={34} rounded stroke={INK} strokeWidth={1.6} />
      <T x={43} y={95} size={13} mono weight={700}>START</T>
      <SketchArrow seedKey="pd/a1" x1={72} y1={95} x2={84} y2={95} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="pd/station" x={86} y={58} w={126} h={78} rounded stroke={INK} strokeWidth={1.9} />
      <T x={149} y={82} size={18} weight={700}>approval</T>
      <T x={149} y={108} size={15} fill={MUTED}>สถานี</T>
      <SketchArrow seedKey="pd/a2" x1={212} y1={95} x2={240} y2={95} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="pd/end" x={242} y={78} w={46} h={34} rounded stroke={INK} strokeWidth={1.6} />
      <T x={265} y={95} size={15} mono weight={700}>END</T>
      {noFolder ? null : (
        <>
          <SketchArrow seedKey="pd/to-folder" x1={149} y1={136} x2={149} y2={154} stroke={MUTED} strokeWidth={1.5} />
          <SketchRect seedKey="pd/folder" x={58} y={156} w={182} h={54} rounded stroke={INK} strokeWidth={1.6} />
          <T x={149} y={172} size={15} weight={700}>แฟ้มออเดอร์</T>
          <T x={149} y={194} size={12} mono fill={MUTED}>approved: {approved}</T>
        </>
      )}
    </>
  );
}

/** The code outside the graph: what invoke returns at the pause. */
function Caller({ x = 306, y = 42, w = 168, h = 100, state = 'card', lit = false, danger = false }: { x?: number; y?: number; w?: number; h?: number; state?: 'card' | 'none' | 'new'; lit?: boolean; danger?: boolean }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const stroke = danger ? red : lit ? accent : INK;
  return (
    <>
      <SketchRect seedKey={`pd/caller/${x}/${y}`} x={x} y={y} w={w} h={h} rounded stroke={stroke} strokeWidth={lit || danger ? 2.6 : 1.8} fill={lit ? accent : danger ? red : undefined} />
      <T x={x + w / 2} y={y + 20} size={15} weight={700} fill={danger ? red : INK}>โค้ดเรา</T>
      {state === 'none' && danger ? (
        <>
          <T x={x + w / 2} y={y + 50} size={15} fill={red}>ไม่มี</T>
          <T x={x + w / 2} y={y + 76} size={15} mono fill={red}>__interrupt__</T>
        </>
      ) : state === 'none' ? (
        <T x={x + w / 2} y={y + 62} size={15} fill={MUTED}>ยังไม่มีจุดหยุด</T>
      ) : (
        <>
          <T x={x + w / 2} y={y + 48} size={15} mono fill={danger ? red : MUTED}>__interrupt__</T>
          <T x={x + w / 2} y={y + 76} size={12} mono fill={danger ? red : INK}>{state === 'new' ? '[ id ใหม่ ]' : '[{ id, value }]'}</T>
        </>
      )}
    </>
  );
}

/** The memory drawer: thread_id, and the saved order folder cards. */
function Drawer({ x = 8, y = 238, w = 460, h = 80, title = 'ลิ้นชัก', tag = 'thread_id: interrupt-demo-1', cards = ['approved: false', "next: ['approval']"], empty = false, danger = false, lit = false }: { x?: number; y?: number; w?: number; h?: number; title?: string; tag?: string; cards?: string[]; empty?: boolean; danger?: boolean; lit?: boolean }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const stroke = danger ? red : lit ? accent : INK;
  return (
    <>
      <SketchRect seedKey={`pd/drawer/${x}/${y}`} x={x} y={y} w={w} h={h} rounded stroke={stroke} strokeWidth={danger || lit ? 2.6 : 1.8} fill={lit ? accent : undefined} />
      <T x={x + 16} y={y + 22} size={15} weight={700} anchor="start" fill={danger ? red : INK}>{title}</T>
      <T x={x + w - 16} y={y + 22} size={15} mono anchor="end" fill={danger ? red : MUTED}>{tag}</T>
      {empty ? (
        <T x={x + w / 2} y={y + 54} size={16} fill={danger ? red : MUTED}>ว่าง</T>
      ) : (
        cards.slice(0, 2).map((card, i) => {
          const cardW = (w - 42) / 2;
          const cardX = x + 14 + i * (cardW + 14);
          return (
            <g key={card}>
              <SketchRect seedKey={`pd/card/${x}/${i}`} x={cardX} y={y + 38} w={cardW} h={30} rounded stroke={MUTED} strokeWidth={1} fill={accent} fillOpacity={0.06} />
              <T x={cardX + 10} y={y + 53} size={15} mono anchor="start" fill={MUTED}>{card}</T>
            </g>
          );
        })
      )}
    </>
  );
}

/** One of the two boxes at the bottom: the right drawer and the wrong one. */
function Slot({ x, y, w, h, name, status, pending = false, danger = false }: { x: number; y: number; w: number; h: number; name: string; status: string; pending?: boolean; danger?: boolean }) {
  const red = roleColour('danger');
  const accent = roleColour('accent');
  return (
    <>
      <SketchRect seedKey={`pd/slot/${x}`} x={x} y={y} w={w} h={h} rounded stroke={danger ? red : INK} strokeWidth={danger ? 2.4 : 1.8} />
      <T x={x + 14} y={y + 22} size={15} mono weight={700} anchor="start" fill={danger ? red : INK}>{name}</T>
      <T x={x + w - 14} y={y + 22} size={15} anchor="end" fill={danger ? red : MUTED}>{status}</T>
      {pending ? (
        <>
          <SketchRect seedKey={`pd/slot-card/${x}`} x={x + 10} y={y + 38} w={w - 20} h={30} rounded stroke={accent} strokeWidth={1.4} fill={accent} fillOpacity={0.1} />
          <T x={x + 18} y={y + 53} size={15} mono anchor="start" fill={MUTED}>next: ['approval']</T>
        </>
      ) : null}
    </>
  );
}

/** The reply card outside the graph: Command({ resume }). */
function CommandCard({ x = 316, y = 158, value = 'resume: true', title = 'Command', danger = false, crossed = false }: { x?: number; y?: number; value?: string; title?: string; danger?: boolean; crossed?: boolean }) {
  const red = roleColour('danger');
  return (
    <>
      <SketchRect seedKey={`pd/command/${x}/${y}`} x={x} y={y} w={152} h={52} rounded stroke={danger ? red : INK} strokeWidth={danger ? 2.4 : 1.8} />
      <T x={x + 76} y={y + 16} size={15} mono weight={700} fill={danger ? red : INK}>{title}</T>
      <T x={x + 76} y={y + 36} size={15} mono fill={danger ? red : MUTED}>{value}</T>
      {crossed ? (
        <>
          <SketchLine seedKey="pd/x1" x1={x + 118} y1={y + 8} x2={x + 136} y2={y + 26} stroke={red} strokeWidth={2.2} />
          <SketchLine seedKey="pd/x2" x1={x + 118} y1={y + 26} x2={x + 136} y2={y + 8} stroke={red} strokeWidth={2.2} />
        </>
      ) : null}
    </>
  );
}

/** Three parts stacked top to bottom: a row of three is too small on a phone. */
export function PartStack({ steps }: { steps: string[] }) {
  const W = 360;
  const BOX = 48;
  const GAP = 18;
  const H = 22 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((step, index) => {
        const y = 10 + index * (BOX + GAP);
        return (
          <g key={step}>
            <SketchRect seedKey={`ps/${index}`} x={8} y={y} w={W - 16} h={BOX} rounded stroke={index === 0 ? accent : INK} strokeWidth={index === 0 ? 2.2 : 1.6} fill={index === 0 ? accent : undefined} />
            <T x={W / 2} y={y + BOX / 2} size={17} weight={index === 0 ? 600 : undefined}>{step}</T>
            {index < steps.length - 1 ? <SketchArrow seedKey={`ps/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.8} /> : null}
          </g>
        );
      })}
    </svg>
  );
}

export type PauseDeskStep = 'agent' | 'line' | 'pause' | 'resume' | 'replay' | 'noSaver' | 'tryCatch' | 'wrongThread' | 'plainInput';
export type PauseDeskMark = 'card' | 'payload' | 'result' | 'drawer' | 'command' | 'before';

export function PauseDesk({ step, highlight }: { step: PauseDeskStep; highlight?: PauseDeskMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const lit = (mark: PauseDeskMark) => highlight === mark;

  // Part 26's counter: the agent stops before the tool, and the reviewer answers.
  if (step === 'agent') {
    return (
      <Svg label="Part 26: agent หยุดที่เคาน์เตอร์ HITL ก่อนรัน tool">
        <T x={16} y={22} anchor="start" size={15} weight={700} fill={MUTED}>Part 26</T>
        <SketchRect seedKey="pd/agent" x={16} y={68} w={118} h={96} rounded stroke={INK} strokeWidth={1.9} />
        <T x={75} y={94} size={18} weight={700}>agent</T>
        <T x={75} y={122} size={15} fill={MUTED}>พนักงาน</T>
        <SketchArrow seedKey="pd/agent-to-counter" x1={134} y1={116} x2={168} y2={116} stroke={INK} strokeWidth={1.8} />
        <SketchRect seedKey="pd/counter" x={170} y={62} w={136} h={110} rounded stroke={INK} strokeWidth={1.9} />
        <T x={238} y={88} size={17} weight={700}>เคาน์เตอร์</T>
        <T x={238} y={114} size={15} fill={MUTED}>HITL · ผู้ตรวจ</T>
        <T x={238} y={148} size={15} mono fill={accent}>interrupt()</T>
        <SketchArrow seedKey="pd/counter-to-tool" x1={306} y1={116} x2={340} y2={116} stroke={INK} strokeWidth={1.8} />
        <SketchRect seedKey="pd/tool" x={342} y={68} w={122} h={96} rounded stroke={INK} strokeWidth={1.9} />
        <T x={403} y={94} size={18} weight={700}>tool</T>
        <T x={403} y={122} size={15} fill={MUTED}>send_email</T>
        <SketchRect seedKey="pd/qcard" x={160} y={8} w={156} h={42} rounded stroke={accent} strokeWidth={2.4} fill={accent} />
        <T x={238} y={29} size={15} mono weight={700} fill={accent}>__interrupt__</T>
        <SketchArrow seedKey="pd/qcard-down" x1={238} y1={50} x2={238} y2={60} stroke={accent} strokeWidth={2} />
        <SketchRect seedKey="pd/ccard" x={152} y={206} w={218} h={52} rounded stroke={INK} strokeWidth={1.8} />
        <T x={261} y={222} size={15} mono weight={700}>Command</T>
        <T x={261} y={242} size={15} mono fill={MUTED}>resume: decisions</T>
        <SketchArrow seedKey="pd/ccard-up" x1={261} y1={204} x2={261} y2={174} stroke={INK} strokeWidth={1.8} />
        <T x={272} y={190} anchor="start" size={15} fill={MUTED}>resume</T>
        <T x={16} y={292} anchor="start" size={15} fill={MUTED}>ลิ้นชักเก็บ state ตาม thread_id</T>
      </Svg>
    );
  }

  // The opening bridge: the graph before it has a pause, then the full pause picture.
  if (step === 'line') {
    return (
      <Svg label="กราฟ START → approval → END ที่ยังไม่มีจุดหยุด">
        <GraphBase />
        <Caller state="none" />
      </Svg>
    );
  }

  const paused = step === 'pause' || step === 'noSaver' || step === 'tryCatch' || step === 'wrongThread' || step === 'plainInput';
  const resumed = step === 'resume' || step === 'replay';
  const stateLabel = step === 'noSaver'
    ? { text: 'หยุดไม่ได้', colour: danger }
    : step === 'tryCatch'
      ? { text: 'ไม่หยุด', colour: danger }
      : step === 'wrongThread'
        ? { text: 'ยังค้าง', colour: accent }
        : step === 'plainInput'
          ? { text: 'ถามซ้ำ', colour: danger }
          : step === 'replay'
            ? { text: 'เริ่มใหม่', colour: accent }
            : resumed
              ? { text: 'รับคำตอบ', colour: success }
              : { text: 'หยุดรอ', colour: accent };

  return (
    <Svg label="สถานี approval ยกใบคำถามออกมา และลิ้นชักเก็บงานที่หยุดไว้ตาม thread_id">
      <GraphBase />
      {step === 'tryCatch' ? null : <T x={149} y={44} size={15} weight={700} fill={stateLabel.colour}>{stateLabel.text}</T>}

      {/* the question leaves the station for the caller */}
      {step !== 'tryCatch' ? (
        <>
          <SketchArrow seedKey="pd/payload" x1={204} y1={66} x2={302} y2={84} stroke={lit('payload') ? accent : INK} strokeWidth={lit('payload') ? 2.8 : 1.8} />
          <T x={256} y={54} size={15} fill={lit('payload') ? accent : MUTED}>payload</T>
        </>
      ) : null}

      <Caller state={step === 'tryCatch' || step === 'noSaver' ? 'none' : step === 'plainInput' ? 'new' : 'card'} lit={lit('card') || lit('result')} danger={step === 'tryCatch' || step === 'noSaver' || step === 'plainInput'} />

      {/* the drawer with the paused work */}
      {step === 'wrongThread' ? (
        <>
          <Slot x={8} y={238} w={242} h={80} name="p44-b1" status="ยังค้าง" pending />
          <Slot x={258} y={238} w={210} h={80} name="p44-b2" status="ว่าง" danger />
          <T x={400} y={226} anchor="start" size={15} fill={danger}>ผิดช่อง</T>
        </>
      ) : step === 'noSaver' ? (
        <>
          <SketchRect seedKey="pd/nodrawer" x={8} y={238} w={460} h={80} rounded stroke={danger} strokeWidth={2.4} dashed />
          <T x={24} y={260} anchor="start" size={16} weight={700} fill={danger}>ไม่มีลิ้นชัก</T>
          <T x={24} y={286} anchor="start" size={15} mono fill={danger}>No checkpointer set</T>
        </>
      ) : (
        <Drawer lit={lit('drawer')} cards={step === 'tryCatch' ? ['approved: false'] : ['approved: false', "next: ['approval']"]} />
      )}

      {/* the reply card that resumes the pause */}
      {resumed ? (
        <>
          <CommandCard />
          <SketchArrow seedKey="pd/command-in" x1={316} y1={184} x2={210} y2={130} stroke={lit('command') ? accent : INK} strokeWidth={lit('command') ? 2.8 : 1.8} />
          <T x={262} y={132} size={15} fill={lit('command') ? accent : MUTED}>resume</T>
        </>
      ) : null}

      {/* a wrong reply: resume hits the wrong drawer, or a plain input asks again */}
      {step === 'wrongThread' ? (
        <>
          <CommandCard danger />
          <SketchArrow seedKey="pd/wrong-in" x1={392} y1={210} x2={356} y2={236} stroke={danger} strokeWidth={2.2} />
        </>
      ) : null}

      {step === 'plainInput' ? (
        <>
          <CommandCard title="invoke" value="{}" danger crossed />
          <SketchArrow seedKey="pd/plain-in" x1={316} y1={184} x2={210} y2={130} stroke={danger} strokeWidth={2.2} />
          <T x={262} y={132} size={15} fill={danger}>ถามซ้ำ</T>
        </>
      ) : null}

      {/* replay: the station starts again from its first line */}
      {step === 'replay' ? (
        <>
          <SketchPath seedKey="pd/loop" d="M 214 98 C 244 98, 244 130, 214 130" stroke={lit('before') ? accent : danger} strokeWidth={2.2} />
          <SketchArrow seedKey="pd/loop-head" x1={222} y1={130} x2={212} y2={130} stroke={lit('before') ? accent : danger} strokeWidth={2.2} head={8} />
        </>
      ) : null}

      {/* try/catch swallows the GraphInterrupt: the graph runs on to END */}
      {step === 'tryCatch' ? (
        <>
          <SketchArrow seedKey="pd/caught" x1={204} y1={66} x2={226} y2={56} stroke={danger} strokeWidth={1.8} dashed />
          <SketchRect seedKey="pd/try" x={74} y={52} w={150} h={94} rounded stroke={danger} strokeWidth={2.2} dashed />
          <T x={149} y={38} size={15} mono fill={danger}>try / catch</T>
          <SketchLine seedKey="pd/xa" x1={230} y1={48} x2={240} y2={58} stroke={danger} strokeWidth={2.4} />
          <SketchLine seedKey="pd/xb" x1={230} y1={58} x2={240} y2={48} stroke={danger} strokeWidth={2.4} />
          <T x={248} y={44} anchor="start" size={15} fill={danger}>จับไว้</T>
          <SketchEllipse seedKey="pd/end-ok" cx={265} cy={95} w={58} h={44} stroke={success} strokeWidth={2} dashed />
        </>
      ) : null}
    </Svg>
  );
}
