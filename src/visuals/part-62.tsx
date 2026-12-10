// Part 62's drawings: the note the kitchen reads (system prompt), the gate that rewrites it before every
// model call, the two places the gate can read from (context, state) and the if that picks a note.
import type { ReactNode } from 'react';
import { SketchArrow, SketchRect, roleColour } from '../components';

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

export type NoteStep = 'fixed' | 'tables' | 'two';

/** The note to the kitchen, the kitchen that reads it and the two tables: one note for every table, or one per call. */
export function Note({ step }: { step: NoteStep }) {
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const two = step === 'two';
  const tables = step !== 'fixed';

  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="โน้ตถึงครัว ครัว และโต๊ะสองโต๊ะ" fontFamily="var(--rs-font)">
      {/* the note */}
      <SketchRect seedKey="p62/note" x={64} y={14} w={332} h={104} rounded stroke={INK} strokeWidth={1.8} />
      <T x={84} y={40} size={16} anchor="start" fill={MUTED} mono>system prompt</T>
      {two ? (
        <>
          <T x={84} y={68} size={16} anchor="start">รอบ 1 · ตอบภาษาไทย</T>
          <T x={84} y={98} size={16} anchor="start" fill={accent} weight={600}>รอบ 2 · Answer in English</T>
        </>
      ) : (
        <T x={84} y={78} size={17} anchor="start">โน้ตถึงเชฟ: ตอบภาษาไทย</T>
      )}

      {/* the kitchen */}
      <SketchRect seedKey="p62/kitchen" x={120} y={148} w={220} h={64} rounded stroke={INK} strokeWidth={1.8} />
      <T x={230} y={180} size={18} weight={700}>ครัว (LLM)</T>
      <SketchArrow seedKey="p62/note-kitchen" x1={230} y1={118} x2={230} y2={146} stroke={MUTED} strokeWidth={1.8} />

      {tables ? (
        <>
          {/* table A */}
          <SketchRect seedKey="p62/table-a" x={16} y={252} w={204} h={72} rounded stroke={INK} strokeWidth={1.6} />
          <T x={118} y={278} size={16}>โต๊ะ A · สวัสดี</T>
          <T x={118} y={304} size={16} fill={success}>ตอบ: สวัสดีครับ</T>
          <SketchArrow seedKey="p62/a-kitchen" x1={118} y1={252} x2={170} y2={214} stroke={MUTED} strokeWidth={1.6} />

          {/* table B */}
          <SketchRect seedKey="p62/table-b" x={240} y={252} w={204} h={72} rounded stroke={INK} strokeWidth={1.6} />
          <T x={342} y={278} size={16}>โต๊ะ B · Hello</T>
          <T x={342} y={304} size={16} fill={two ? success : danger}>ตอบ: {two ? "Hello, I'm an AI." : 'สวัสดีครับ'}</T>
          <SketchArrow seedKey="p62/b-kitchen" x1={342} y1={252} x2={290} y2={214} stroke={MUTED} strokeWidth={1.6} />
        </>
      ) : (
        <T x={230} y={240} size={16} fill={MUTED}>โน้ตเดิมทุกเที่ยว</T>
      )}
    </svg>
  );
}

export type GateStep = 'gate' | 'card' | 'append' | 'noreturn';

/** The gate (middleware) between the table and the kitchen: it takes the card, writes the note, or fails before the kitchen. */
export function Gate({ step, lit }: { step: GateStep; lit?: 'card' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const cardOn = step !== 'gate';
  const append = step === 'append';
  const noReturn = step === 'noreturn';
  const cardLit = lit === 'card';

  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="ด่านระหว่างโต๊ะกับครัว การ์ดและโน้ต" fontFamily="var(--rs-font)">
      {/* the note */}
      <SketchRect
        seedKey="p62/gate-note"
        x={20}
        y={14}
        w={272}
        h={104}
        rounded
        stroke={noReturn ? MUTED : INK}
        strokeWidth={noReturn ? 1.3 : 1.8}
        dashed={noReturn}
      />
      <T x={40} y={38} size={16} anchor="start" fill={MUTED} mono>system prompt</T>
      {append ? (
        <>
          <T x={40} y={66} size={16} anchor="start" fill={danger}>ตอบเป็นภาษาอังกฤษเท่านั้น</T>
          <T x={40} y={96} size={16} anchor="start" fill={danger}>คุณเป็นผู้ช่วยภาษาไทย…</T>
        </>
      ) : noReturn ? (
        <T x={156} y={78} size={16} fill={danger}>ไม่มีโน้ตใหม่</T>
      ) : (
        <T x={40} y={78} size={17} anchor="start">โน้ตถึงเชฟ: ตอบภาษาไทย</T>
      )}

      {/* the kitchen */}
      <SketchRect seedKey="p62/gate-kitchen" x={310} y={40} w={138} h={64} rounded stroke={INK} strokeWidth={1.8} />
      <T x={379} y={72} size={17} weight={700}>ครัว (LLM)</T>
      {noReturn ? null : (
        <SketchArrow seedKey="p62/gate-to-kitchen" x1={292} y1={68} x2={308} y2={68} stroke={append ? danger : MUTED} strokeWidth={append ? 2.2 : 1.8} />
      )}

      {/* the gate */}
      <SketchRect
        seedKey="p62/gate"
        x={110}
        y={150}
        w={220}
        h={64}
        rounded
        stroke={noReturn ? danger : INK}
        strokeWidth={noReturn ? 2.6 : 1.8}
        fill={noReturn ? danger : undefined}
        fillOpacity={noReturn ? 0.12 : undefined}
      />
      <T x={220} y={170} size={18} weight={700}>ด่าน</T>
      {noReturn ? (
        <T x={220} y={202} size={16} fill={danger} weight={600}>ไม่คืนข้อความ</T>
      ) : (
        <T x={220} y={202} size={16} mono fill={MUTED}>middleware</T>
      )}
      <SketchArrow
        seedKey="p62/gate-to-note"
        x1={220}
        y1={150}
        x2={220}
        y2={120}
        stroke={noReturn ? danger : MUTED}
        strokeWidth={noReturn ? 2.2 : 1.8}
        dashed={noReturn}
      />
      {noReturn ? <T x={262} y={134} size={18} fill={danger} weight={700}>∅</T> : null}

      {/* the table */}
      <SketchRect seedKey="p62/gate-table" x={24} y={252} w={180} h={70} rounded stroke={INK} strokeWidth={1.6} />
      <T x={114} y={278} size={17}>โต๊ะ A</T>
      <T x={114} y={304} size={16} fill={MUTED}>สวัสดี</T>
      <SketchArrow seedKey="p62/table-gate" x1={114} y1={252} x2={168} y2={216} stroke={MUTED} strokeWidth={1.6} />

      {/* the card (context) */}
      {cardOn ? (
        <>
          <SketchRect
            seedKey="p62/card"
            x={250}
            y={252}
            w={190}
            h={70}
            rounded
            stroke={cardLit ? accent : INK}
            strokeWidth={cardLit ? 2.8 : 1.6}
            fill={cardLit ? accent : undefined}
            fillOpacity={cardLit ? 0.14 : undefined}
          />
          <T x={345} y={278} size={16} weight={cardLit ? 700 : undefined}>การ์ด context</T>
          <T x={345} y={304} size={16} mono>lang: th</T>
          <SketchArrow seedKey="p62/card-gate" x1={345} y1={252} x2={272} y2={216} stroke={cardLit ? accent : MUTED} strokeWidth={cardLit ? 2.4 : 1.6} />
        </>
      ) : null}
    </svg>
  );
}

export type SourceStep = 'both' | 'context' | 'state';

/** The two places the gate reads from: the card sent with this call, and the thread's messages in the drawer. */
export function TwoSources({ step }: { step: SourceStep }) {
  const accent = roleColour('accent');
  const contextLit = step === 'context';
  const stateLit = step === 'state';

  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="การ์ด context กองใบสั่ง state และด่านที่เขียนโน้ต" fontFamily="var(--rs-font)">
      {/* context */}
      <SketchRect seedKey="p62/src-context" x={16} y={16} w={200} h={112} rounded stroke={contextLit ? accent : INK} strokeWidth={contextLit ? 2.8 : 1.6} fill={contextLit ? accent : undefined} fillOpacity={contextLit ? 0.14 : undefined} />
      <T x={116} y={44} size={18} weight={700}>context</T>
      <T x={116} y={76} size={16}>การ์ดส่งมากับ invoke</T>
      <T x={116} y={104} size={16} fill={MUTED}>ไม่ถูกเก็บ</T>
      <SketchArrow seedKey="p62/context-gate" x1={116} y1={128} x2={186} y2={176} stroke={contextLit ? accent : MUTED} strokeWidth={contextLit ? 2.4 : 1.6} />

      {/* state */}
      <SketchRect seedKey="p62/src-state" x={244} y={16} w={200} h={112} rounded stroke={stateLit ? accent : INK} strokeWidth={stateLit ? 2.8 : 1.6} fill={stateLit ? accent : undefined} fillOpacity={stateLit ? 0.14 : undefined} />
      <T x={344} y={44} size={18} weight={700}>state</T>
      <T x={344} y={76} size={16}>messages ของ thread</T>
      <T x={344} y={104} size={16} fill={MUTED}>อยู่ในลิ้นชัก</T>
      <SketchArrow seedKey="p62/state-gate" x1={344} y1={128} x2={274} y2={176} stroke={stateLit ? accent : MUTED} strokeWidth={stateLit ? 2.4 : 1.6} />

      {/* the gate */}
      <SketchRect seedKey="p62/src-gate" x={140} y={178} w={180} h={64} rounded stroke={INK} strokeWidth={1.8} />
      <T x={230} y={199} size={17} weight={700}>ด่าน</T>
      <T x={230} y={229} size={16} mono fill={MUTED}>middleware</T>

      {/* the note it writes */}
      <SketchArrow seedKey="p62/gate-out" x1={230} y1={242} x2={230} y2={266} stroke={MUTED} strokeWidth={1.8} />
      <SketchRect seedKey="p62/src-note" x={140} y={268} w={180} h={54} rounded stroke={INK} strokeWidth={1.6} />
      <T x={230} y={295} size={17} weight={700}>โน้ตใหม่</T>
    </svg>
  );
}

export type BranchValue = 'th' | 'en' | 'jp';

/** The if in the function: only "en" takes the English note; any other value takes the Thai one. */
export function Branch({ value }: { value: BranchValue }) {
  const success = roleColour('success');
  const danger = roleColour('danger');
  const english = value === 'en';
  const wrong = value === 'jp';
  const thaiStroke = english ? MUTED : wrong ? danger : success;
  const englishStroke = english ? success : MUTED;

  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="การ์ด lang ทางแยกของ if และโน้ตสองใบ" fontFamily="var(--rs-font)">
      {/* the card */}
      <SketchRect seedKey="p62/br-card" x={150} y={14} w={160} h={88} rounded stroke={wrong ? danger : INK} strokeWidth={wrong ? 2.6 : 1.8} />
      <T x={230} y={40} size={17} weight={700}>การ์ด</T>
      <T x={230} y={72} size={16} mono fill={wrong ? danger : INK}>lang: {value}</T>

      {/* the if */}
      <SketchArrow seedKey="p62/br-th" x1={230} y1={102} x2={130} y2={160} stroke={thaiStroke} strokeWidth={english ? 1.6 : 2.4} />
      <SketchArrow seedKey="p62/br-en" x1={230} y1={102} x2={330} y2={160} stroke={englishStroke} strokeWidth={english ? 2.4 : 1.6} />
      <T x={132} y={132} size={16} fill={thaiStroke} weight={wrong || !english ? 600 : undefined}>ไม่ใช่ en</T>
      <T x={320} y={132} size={16} fill={englishStroke} weight={english ? 600 : undefined}>en</T>

      {/* the two notes */}
      <SketchRect seedKey="p62/br-th-note" x={24} y={162} w={196} h={76} rounded stroke={wrong ? danger : INK} strokeWidth={wrong ? 2.4 : 1.6} />
      <T x={122} y={188} size={17} weight={700}>โน้ตไทย</T>
      <T x={122} y={216} size={16} fill={wrong ? danger : INK}>ตอบภาษาไทย</T>

      <SketchRect seedKey="p62/br-en-note" x={240} y={162} w={196} h={76} rounded stroke={INK} strokeWidth={1.6} />
      <T x={338} y={188} size={17} weight={700}>โน้ตอังกฤษ</T>
      <T x={338} y={216} size={16}>Answer in English</T>

      {/* the kitchen */}
      <SketchArrow seedKey="p62/br-th-kitchen" x1={122} y1={238} x2={190} y2={270} stroke={thaiStroke} strokeWidth={english ? 1.6 : 2.2} />
      <SketchArrow seedKey="p62/br-en-kitchen" x1={338} y1={238} x2={270} y2={270} stroke={englishStroke} strokeWidth={english ? 2.2 : 1.6} />
      <SketchRect seedKey="p62/br-kitchen" x={150} y={272} w={160} h={54} rounded stroke={INK} strokeWidth={1.6} />
      <T x={230} y={299} size={17} weight={700}>ครัว (LLM)</T>
    </svg>
  );
}
