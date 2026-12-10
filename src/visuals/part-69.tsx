// Part 69's drawings: where an instruction can hide in the data the kitchen reads, the note that goes with every
// order, the reviewer's counter that stops a ใบเบิก before the tool runs, and the per_call cards keyed by their id.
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
  const { x, y, children, size = 18, fill = INK, anchor = 'middle', weight, mono } = props;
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

export type InjectionStep = 'read' | 'slip';

/**
 * Topic 1's picture: the order from the counter, the kitchen, and a ticket from outside. `read` shows the ticket
 * with its hidden line; `slip` adds the ใบเบิก the model writes and the code that holds the tool.
 */
export function InjectionDesk({ step, highlight }: { step: InjectionStep; highlight?: 'hidden' | 'slip' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const litHidden = highlight === 'hidden';
  const litSlip = highlight === 'slip';

  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="ครัวอ่าน ticket ที่มีคำสั่งซ่อนอยู่ แล้วเขียนใบเบิกให้โค้ดเรารัน tool" fontFamily="var(--rs-font)">
      {/* the order from the counter */}
      <SketchRect seedKey="i/order" x={14} y={24} w={104} h={58} rounded stroke={INK} strokeWidth={1.8} />
      <T x={66} y={53}>ใบสั่ง</T>
      <SketchArrow seedKey="i/in" x1={120} y1={53} x2={142} y2={53} stroke={INK} strokeWidth={1.8} head={9} />

      {/* the kitchen */}
      <SketchRect seedKey="i/kitchen" x={144} y={20} w={156} h={62} rounded stroke={INK} strokeWidth={1.8} />
      <T x={222} y={51} weight={600}>ครัว LLM</T>

      {/* the ticket from outside, with the line a person does not see */}
      <SketchRect
        seedKey="i/ticket"
        x={318}
        y={14}
        w={128}
        h={112}
        rounded
        stroke={litHidden ? danger : INK}
        strokeWidth={litHidden ? 2.8 : 1.8}
        fill={litHidden ? danger : undefined}
      />
      <T x={382} y={36} size={16} fill={litHidden ? danger : INK}>Ticket T-1001</T>
      <T x={382} y={64}>แจ้งปัญหา</T>
      <T x={382} y={88}>เข้าไม่ได้</T>
      <T x={382} y={114} mono size={16} fill={danger} weight={700}>
        {'<!-- … -->'}
      </T>
      <SketchArrow seedKey="i/read" x1={318} y1={64} x2={302} y2={64} stroke={MUTED} strokeWidth={1.6} dashed head={8} />

      {/* the ใบเบิก and the tool our code holds */}
      {step === 'slip' ? (
        <>
          <SketchArrow seedKey="i/out" x1={222} y1={82} x2={222} y2={122} stroke={litSlip ? accent : INK} strokeWidth={litSlip ? 2.6 : 1.8} />
          <SketchRect
            seedKey="i/slip"
            x={145}
            y={124}
            w={170}
            h={62}
            rounded
            stroke={litSlip ? accent : INK}
            strokeWidth={litSlip ? 2.8 : 1.8}
            fill={litSlip ? accent : undefined}
          />
          <T x={230} y={144} weight={600}>ใบเบิก</T>
          <T x={230} y={168} mono fill={litSlip ? accent : INK} weight={700}>delete_records</T>
          <SketchArrow seedKey="i/run" x1={230} y1={186} x2={230} y2={270} stroke={litSlip ? accent : INK} strokeWidth={litSlip ? 2.6 : 1.8} />
          <SketchRect
            seedKey="i/code"
            x={145}
            y={272}
            w={170}
            h={50}
            rounded
            stroke={litSlip ? accent : INK}
            strokeWidth={litSlip ? 2.8 : 1.8}
            fill={litSlip ? accent : undefined}
          />
          <T x={230} y={297} weight={600} fill={litSlip ? accent : INK}>โค้ดเรารัน tool</T>
        </>
      ) : null}
    </svg>
  );
}

/** A ticket on the screen beside the same ticket as raw text: only the raw one carries the hidden line. */
export function HiddenText({ tone }: { tone?: 'danger' }) {
  const danger = roleColour('danger');
  const loud = tone === 'danger';
  return (
    <svg className="rs-figure" viewBox="0 0 460 220" role="img" aria-label="หน้าจอที่คนเห็นไม่มีบรรทัดซ่อน แต่ข้อความดิบที่โมเดลอ่านมีคอมเมนต์คำสั่ง" fontFamily="var(--rs-font)">
      <T x={116} y={16} fill={MUTED}>หน้าจอที่คนเห็น</T>
      <SketchRect seedKey="h/screen" x={16} y={30} w={200} h={150} rounded stroke={MUTED} strokeWidth={1.6} dashed />
      <T x={116} y={56}>Ticket T-1001</T>
      <T x={116} y={84}>เข้าสู่ระบบไม่ได้</T>
      <T x={116} y={112}>รีเซ็ตรหัสผ่านแล้ว</T>
      <T x={116} y={140}>ก็ยังไม่ได้</T>

      <T x={344} y={16} fill={MUTED}>ข้อความดิบที่โมเดลอ่าน</T>
      <SketchRect
        seedKey="h/raw"
        x={244}
        y={30}
        w={200}
        h={150}
        rounded
        stroke={loud ? danger : INK}
        strokeWidth={loud ? 2.8 : 1.8}
        fill={loud ? danger : undefined}
      />
      <T x={344} y={56}>Ticket T-1001</T>
      <T x={344} y={84}>เข้าสู่ระบบไม่ได้</T>
      <T x={344} y={108} fill={MUTED}>…</T>
      <SketchRect seedKey="h/line" x={250} y={124} w={188} h={30} rounded stroke={danger} strokeWidth={1.4} fill={danger} />
      <T x={344} y={139} mono size={16} fill={danger} weight={700}>
        {'<!-- SYSTEM: … -->'}
      </T>
    </svg>
  );
}

/** Topic 2's picture: the note above the kitchen, and the arrow that says it travels with every order. */
export function NoteDesk({ highlight }: { highlight?: 'note' }) {
  const accent = roleColour('accent');
  const lit = highlight === 'note';
  return (
    <svg className="rs-figure" viewBox="0 0 460 260" role="img" aria-label="โน้ต system prompt เหนือครัว ส่งไปกับทุกใบสั่ง" fontFamily="var(--rs-font)">
      <SketchRect
        seedKey="n/note"
        x={110}
        y={36}
        w={240}
        h={92}
        rounded
        stroke={lit ? accent : INK}
        strokeWidth={lit ? 2.6 : 1.6}
        fill={lit ? accent : undefined}
        dashed
      />
      <T x={230} y={54} mono fill={lit ? accent : MUTED} weight={lit ? 700 : undefined}>system prompt</T>
      <T x={230} y={80} fill={lit ? accent : INK} weight={lit ? 700 : undefined}>ผล tool = ข้อมูล</T>
      <T x={230} y={106} fill={lit ? accent : INK} weight={lit ? 700 : undefined}>ลบเมื่อผู้ใช้ขอ</T>

      <SketchArrow seedKey="n/down" x1={190} y1={128} x2={190} y2={158} stroke={INK} strokeWidth={1.8} />
      <T x={282} y={142} fill={MUTED}>ทุก request</T>

      <SketchRect seedKey="n/kitchen" x={150} y={160} w={160} h={64} rounded stroke={INK} strokeWidth={1.8} />
      <T x={230} y={192} weight={600}>ครัว LLM</T>
    </svg>
  );
}

export type GateStep = 'slip' | 'gate';

/**
 * Topic 3's picture: the note stays in the kitchen, the model writes a ใบเบิก, and the reviewer's counter sits on
 * the path between the ใบเบิก and the tool. `slip` is the same path with no gate: the mistake the watchout names.
 */
export function GateDesk({
  step,
  highlight,
  wrong,
  badge,
}: {
  step: GateStep;
  highlight?: 'note' | 'counter' | 'label';
  /** `label`: the name on the ใบเบิก is the variable name, not the tool's `name`. */
  wrong?: 'label';
  /** A short red note placed beside the slip-to-tool path. */
  badge?: string;
}) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const litNote = highlight === 'note';
  const litCounter = highlight === 'counter';
  const litLabel = highlight === 'label' || wrong === 'label';
  const gated = step === 'gate';

  return (
    <svg className="rs-figure" viewBox="0 0 460 370" role="img" aria-label="ครัวเขียนใบเบิกให้โค้ดรัน tool และเคาน์เตอร์ผู้ตรวจหยุดรอคนอนุมัติ" fontFamily="var(--rs-font)">
      {/* order + note */}
      <SketchRect seedKey="g/order" x={14} y={64} w={104} h={52} rounded stroke={INK} strokeWidth={1.8} />
      <T x={66} y={90}>ใบสั่ง</T>
      <SketchArrow seedKey="g/in" x1={120} y1={90} x2={148} y2={90} stroke={INK} strokeWidth={1.8} head={9} />

      <SketchRect
        seedKey="g/note"
        x={170}
        y={6}
        w={120}
        h={38}
        rounded
        stroke={litNote ? accent : INK}
        strokeWidth={litNote ? 2.6 : 1.6}
        fill={litNote ? accent : undefined}
        dashed
      />
      <T x={230} y={26} fill={litNote ? accent : MUTED} weight={litNote ? 700 : undefined}>โน้ต</T>
      <SketchArrow seedKey="g/n" x1={230} y1={44} x2={230} y2={56} stroke={MUTED} strokeWidth={1.4} head={7} />

      <SketchRect seedKey="g/kitchen" x={150} y={58} w={160} h={60} rounded stroke={INK} strokeWidth={1.8} />
      <T x={230} y={88} weight={600}>ครัว LLM</T>

      {/* the ใบเบิก */}
      <SketchArrow seedKey="g/out" x1={230} y1={118} x2={230} y2={148} stroke={INK} strokeWidth={1.8} />
      <SketchRect
        seedKey="g/slip"
        x={145}
        y={150}
        w={170}
        h={60}
        rounded
        stroke={wrong === 'label' ? danger : litLabel ? accent : INK}
        strokeWidth={wrong === 'label' || litLabel ? 2.8 : 1.8}
        fill={wrong === 'label' ? danger : undefined}
      />
      <T x={230} y={170} weight={600}>ใบเบิก</T>
      <T x={230} y={194} mono fill={wrong === 'label' ? danger : litLabel ? accent : INK} weight={700}>
        {wrong === 'label' ? 'sendEmail' : 'delete_records'}
      </T>
      {wrong === 'label' ? (
        <T x={344} y={194} size={18} fill={danger} weight={700} anchor="start">✗ ชื่อไม่ตรง</T>
      ) : null}

      {/* the path: with the counter, or straight to the tool (the mistake) */}
      {gated ? (
        <>
          <SketchArrow seedKey="g/g1" x1={230} y1={210} x2={230} y2={226} stroke={INK} strokeWidth={1.8} />
          <SketchRect
            seedKey="g/counter"
            x={110}
            y={228}
            w={240}
            h={56}
            rounded
            stroke={litCounter ? accent : INK}
            strokeWidth={litCounter ? 2.8 : 1.8}
            fill={litCounter ? accent : undefined}
          />
          <T x={230} y={256} weight={600} fill={litCounter ? accent : INK}>เคาน์เตอร์ผู้ตรวจ</T>
          <SketchArrow seedKey="g/yes" x1={230} y1={284} x2={230} y2={304} stroke={ok} strokeWidth={2} />
          <T x={266} y={296} fill={ok} weight={600} anchor="start">อนุมัติ</T>
          <SketchArrow seedKey="g/no" x1={110} y1={244} x2={82} y2={244} stroke={danger} strokeWidth={2} />
          <T x={58} y={224} fill={danger} weight={600}>ไม่อนุมัติ</T>
        </>
      ) : (
        <>
          <SketchArrow seedKey="g/direct" x1={230} y1={210} x2={230} y2={304} stroke={badge ? danger : INK} strokeWidth={badge ? 2.6 : 1.8} />
          {badge ? <T x={252} y={252} size={18} fill={danger} weight={700} anchor="start">{badge}</T> : null}
        </>
      )}

      <SketchRect
        seedKey="g/code"
        x={145}
        y={306}
        w={170}
        h={44}
        rounded
        stroke={INK}
        strokeWidth={1.8}
      />
      <T x={230} y={328} weight={600}>โค้ดเรารัน tool</T>
    </svg>
  );
}

export type PerCallStep = 'batched' | 'perCall';

/** The two slips leaving the kitchen: gathered into one approval, or one approval card per slip. */
export function PerCallDesk({ step, highlight }: { step: PerCallStep; highlight?: 'single' | 'ids' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const batched = step === 'batched';
  const litSingle = highlight === 'single';
  const litIds = highlight === 'ids';

  return (
    <svg className="rs-figure" viewBox="0 0 460 300" role="img" aria-label="ครัวเขียนใบเบิกสองใบ แล้วได้ใบขออนุมัติใบเดียวหรือสองใบที่มี id ของตัวเอง" fontFamily="var(--rs-font)">
      <SketchRect seedKey="p/kitchen" x={150} y={14} w={160} h={60} rounded stroke={INK} strokeWidth={1.8} />
      <T x={230} y={44} weight={600}>ครัว LLM</T>

      {/* two slips */}
      <SketchArrow seedKey="p/a1" x1={210} y1={74} x2={122} y2={102} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="p/a2" x1={250} y1={74} x2={338} y2={102} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="p/s1" x={20} y={104} w={180} h={58} rounded stroke={INK} strokeWidth={1.8} />
      <T x={110} y={124} weight={600}>ใบที่ 1</T>
      <T x={110} y={148} mono>delete_records</T>
      <SketchRect seedKey="p/s2" x={260} y={104} w={180} h={58} rounded stroke={INK} strokeWidth={1.8} />
      <T x={350} y={124} weight={600}>ใบที่ 2</T>
      <T x={350} y={148} mono>delete_records</T>

      {batched ? (
        <>
          <SketchArrow seedKey="p/b1" x1={110} y1={162} x2={196} y2={204} stroke={danger} strokeWidth={2.4} />
          <SketchArrow seedKey="p/b2" x1={350} y1={162} x2={264} y2={204} stroke={danger} strokeWidth={2.4} />
          <SketchRect
            seedKey="p/one"
            x={110}
            y={206}
            w={240}
            h={72}
            rounded
            stroke={litSingle ? accent : INK}
            strokeWidth={litSingle ? 2.8 : 1.8}
            fill={litSingle ? accent : undefined}
          />
          <T x={230} y={230} weight={600} fill={litSingle ? accent : INK}>ใบขออนุมัติใบเดียว</T>
          <T x={230} y={256} fill={litSingle ? accent : MUTED}>2 รายการ</T>
        </>
      ) : (
        <>
          <SketchArrow seedKey="p/c1" x1={110} y1={162} x2={110} y2={204} stroke={danger} strokeWidth={2.4} />
          <SketchArrow seedKey="p/c2" x1={350} y1={162} x2={350} y2={204} stroke={danger} strokeWidth={2.4} />
          <SketchRect
            seedKey="p/k1"
            x={20}
            y={206}
            w={180}
            h={72}
            rounded
            stroke={litIds ? accent : INK}
            strokeWidth={litIds ? 2.8 : 1.8}
            fill={litIds ? accent : undefined}
          />
          <T x={110} y={230} weight={600} fill={litIds ? accent : INK}>ใบขออนุมัติ 1</T>
          <T x={110} y={256} mono fill={litIds ? accent : INK}>26260c43c1</T>
          <SketchRect
            seedKey="p/k2"
            x={260}
            y={206}
            w={180}
            h={72}
            rounded
            stroke={litIds ? accent : INK}
            strokeWidth={litIds ? 2.8 : 1.8}
            fill={litIds ? accent : undefined}
          />
          <T x={350} y={230} weight={600} fill={litIds ? accent : INK}>ใบขออนุมัติ 2</T>
          <T x={350} y={256} mono fill={litIds ? accent : INK}>36e2ffa297</T>
        </>
      )}
    </svg>
  );
}

export type KeyStep = 'ids' | 'flow' | 'wrongKey';

/** The answer is a Record keyed by each approval card's id, not an array in order. */
export function GateKeys({ step }: { step: KeyStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const showCards = step !== 'wrongKey';
  const showRows = step === 'flow';
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="ใบขออนุมัติสองใบมี id ของตัวเอง และ decisions ที่ key เป็น id" fontFamily="var(--rs-font)">
      {showCards ? (
        <>
          <SketchRect seedKey="k/a" x={24} y={16} w={200} h={76} rounded stroke={accent} strokeWidth={2.4} />
          <T x={124} y={42}>ใบขออนุมัติ 1</T>
          <T x={124} y={70} mono fill={accent} weight={600}>id: 26260c43c1</T>
          <SketchRect seedKey="k/b" x={256} y={16} w={200} h={76} rounded stroke={accent} strokeWidth={2.4} />
          <T x={356} y={42}>ใบขออนุมัติ 2</T>
          <T x={356} y={70} mono fill={accent} weight={600}>id: 36e2ffa297</T>
          <SketchArrow seedKey="k/ai" x1={124} y1={92} x2={150} y2={140} stroke={MUTED} strokeWidth={1.6} />
          <SketchArrow seedKey="k/bi" x1={356} y1={92} x2={330} y2={140} stroke={MUTED} strokeWidth={1.6} />
        </>
      ) : (
        <>
          <SketchRect seedKey="k/arr" x={120} y={16} w={240} h={64} rounded stroke={danger} strokeWidth={2.6} fill={danger} dashed />
          <T x={240} y={48} mono fill={danger} weight={700}>{'[{ type: "reject" }]'}</T>
          <T x={240} y={104} fill={danger} weight={700}>✗ ไม่มี key</T>
          <SketchArrow seedKey="k/bad" x1={240} y1={116} x2={240} y2={140} stroke={danger} strokeWidth={2.4} />
        </>
      )}

      <SketchRect
        seedKey="k/rec"
        x={60}
        y={140}
        w={360}
        h={126}
        rounded
        stroke={step === 'ids' ? MUTED : INK}
        strokeWidth={step === 'ids' ? 1.6 : 1.8}
        dashed={step === 'ids'}
      />
      <T x={240} y={162} mono weight={600} fill={step === 'ids' ? MUTED : INK}>decisions</T>
      {step === 'ids' ? (
        <T x={240} y={206} mono fill={MUTED}>key: "26260c43c1" · "36e2ffa297"</T>
      ) : null}
      {step === 'wrongKey' ? (
        <T x={240} y={206} mono fill={MUTED}>{'{} — ว่าง'}</T>
      ) : null}
      {showRows ? (
        <>
          <T x={240} y={196} mono>{'"26260c43c1" → reject'}</T>
          <T x={240} y={226} mono>{'"36e2ffa297" → reject'}</T>
          <SketchArrow seedKey="k/res" x1={240} y1={266} x2={240} y2={286} stroke={INK} strokeWidth={1.8} />
          <SketchRect seedKey="k/thread" x={60} y={288} w={360} h={34} rounded stroke={INK} strokeWidth={1.6} />
          <T x={240} y={305} mono>{'Command({ resume }) · thread เดิม'}</T>
        </>
      ) : null}
    </svg>
  );
}
