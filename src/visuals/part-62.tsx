// Part 62's drawing: the note to the kitchen (system prompt), the customer card (context),
// the order slips (state) and the middleware gate that rewrites the note before each model call.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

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

export type NoteStep =
  | 'static'
  | 'tables'
  | 'dynamic'
  | 'gate'
  | 'card'
  | 'writer'
  | 'plug'
  | 'append'
  | 'noreturn'
  | 'sources'
  | 'noschema'
  | 'limit';

const GATE_ON: NoteStep[] = ['gate', 'card', 'writer', 'plug', 'append', 'noreturn', 'sources', 'noschema', 'limit'];
const CARD_ON: NoteStep[] = ['card', 'writer', 'plug', 'append', 'noreturn', 'sources', 'noschema', 'limit'];
const SLIPS_ON: NoteStep[] = ['sources', 'noschema', 'limit'];

/** Four parts stacked top to bottom: a row of four names is too small on a phone. */
export function Stack({ steps, highlight }: { steps: string[]; highlight?: number }) {
  const W = 360;
  const BOX = 46;
  const GAP = 22;
  const H = 20 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((step, index) => {
        const y = 10 + index * (BOX + GAP);
        const lit = highlight === index;
        return (
          <g key={index}>
            <SketchRect seedKey={`nb/stack/${index}`} x={36} y={y} w={W - 72} h={BOX} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.8 : 1.7} fill={lit ? accent : undefined} />
            <T x={W / 2} y={y + BOX / 2} size={18} weight={lit ? 600 : undefined}>{step}</T>
            {index < steps.length - 1 ? (
              <SketchArrow seedKey={`nb/stack/a/${index}`} x1={W / 2} y1={y + BOX + 2} x2={W / 2} y2={y + BOX + GAP - 2} stroke={INK} strokeWidth={1.7} />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}

export function NoteBoard({ step, tag, highlight, lit }: { step: NoteStep; tag?: string; highlight?: 'both'; lit?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const gateOn = GATE_ON.includes(step);
  const cardOn = CARD_ON.includes(step);
  const slipsOn = SLIPS_ON.includes(step);
  const twoTables = step !== 'static';
  const append = step === 'append' || step === 'limit';
  const noReturn = step === 'noreturn';
  const noSchema = step === 'noschema';
  const limit = step === 'limit';
  const noteDanger = step === 'tables' || noReturn || limit;
  const gateLit = lit || step === 'writer' || step === 'plug' || highlight === 'both';

  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="โน้ตถึงครัว การ์ดลูกค้า ใบสั่ง และด่าน middleware" fontFamily="var(--rs-font)">
      {/* note to the kitchen */}
      <SketchRect
        seedKey="nb/note"
        x={148}
        y={18}
        w={204}
        h={118}
        rounded
        stroke={noteDanger ? danger : step === 'dynamic' ? accent : INK}
        strokeWidth={noteDanger || step === 'dynamic' ? 2.6 : 1.8}
      />
      <T x={250} y={36} size={17} weight={700}>system prompt</T>
      {append ? (
        <>
          <T x={160} y={68} size={15} anchor="start">ตอบเป็นอังกฤษเท่านั้น</T>
          <T x={160} y={94} size={15} anchor="start" fill={danger}>คุณเป็นผู้ช่วยไทย…</T>
          <SketchLine seedKey="nb/join" x1={160} y1={112} x2={340} y2={112} stroke={danger} strokeWidth={2} />
          <T x={250} y={127} size={16} fill={danger} weight={600}>ต่อกัน</T>
        </>
      ) : noReturn ? (
        <>
          <T x={250} y={76} size={28} fill={danger} weight={700}>∅</T>
          <T x={250} y={108} size={16} fill={danger}>ไม่มีข้อความ</T>
        </>
      ) : step === 'dynamic' ? (
        <>
          <T x={250} y={70} size={16} fill={success} weight={600}>เที่ยว 1: ไทย</T>
          <T x={250} y={98} size={16} fill={accent} weight={600}>เที่ยว 2: English</T>
        </>
      ) : step === 'static' || step === 'tables' ? (
        <>
          <T x={250} y={82} size={17}>ตอบภาษาไทย</T>
          <T x={250} y={110} size={16} fill={MUTED}>ค่าเดียว ใช้ทุกครั้ง</T>
        </>
      ) : (
        <>
          <T x={250} y={78} size={17}>โน้ตใหม่ทุกเที่ยว</T>
          <T x={250} y={106} size={16} fill={MUTED}>th / en</T>
        </>
      )}

      {/* the kitchen */}
      <SketchRect seedKey="nb/kitchen" x={376} y={62} w={72} h={200} rounded stroke={INK} strokeWidth={1.8} />
      <T x={412} y={92} size={17} weight={700}>ครัว</T>
      <T x={412} y={120} size={16} fill={MUTED}>โมเดล</T>
      {limit ? (
        <>
          <T x={412} y={226} size={16} fill={danger} weight={600}>อาจไม่</T>
          <T x={412} y={252} size={16} fill={danger} weight={600}>ทำตาม</T>
        </>
      ) : null}
      <SketchArrow seedKey="nb/to-kitchen" x1={352} y1={82} x2={374} y2={82} stroke={MUTED} strokeWidth={1.8} />

      {/* customer card = context */}
      {cardOn ? (
        <>
          <SketchRect
            seedKey="nb/card"
            x={12}
            y={28}
            w={124}
            h={80}
            rounded
            stroke={noSchema ? danger : INK}
            strokeWidth={noSchema ? 2.6 : 1.8}
            fill={noSchema ? danger : accent}
            fillOpacity={noSchema ? 0.12 : 0}
          />
          <T x={74} y={46} size={17} weight={700}>การ์ด</T>
          <T x={74} y={72} size={16} fill={MUTED}>context</T>
          <T x={74} y={98} size={16} mono fill={noSchema ? danger : INK}>{noSchema ? 'lang: jp' : 'lang: en'}</T>
          {noSchema ? <T x={74} y={126} size={16} fill={danger} weight={600}>ผ่านเงียบ</T> : null}
          <SketchArrow seedKey="nb/card-gate" x1={120} y1={108} x2={164} y2={196} stroke={noSchema ? danger : accent} strokeWidth={highlight === 'both' || noSchema ? 2.4 : 2} dashed={noSchema} />
        </>
      ) : null}

      {/* order slips = state */}
      {slipsOn ? (
        <>
          <SketchRect seedKey="nb/slips" x={20} y={206} w={112} h={86} rounded stroke={MUTED} strokeWidth={1.3} dashed />
          <T x={76} y={222} size={16} fill={MUTED}>ใบสั่ง (state)</T>
          {[0, 1, 2].map((index) => (
            <SketchRect
              key={index}
              seedKey={`nb/slip/${index}`}
              x={32}
              y={238 + index * 16}
              w={88}
              h={12}
              rounded
              stroke={INK}
              strokeWidth={1.2}
              fill={index === 2 ? accent : success}
              fillOpacity={0.14}
            />
          ))}
          <SketchArrow seedKey="nb/slips-gate" x1={132} y1={238} x2={164} y2={206} stroke={highlight === 'both' ? success : MUTED} strokeWidth={highlight === 'both' ? 2.4 : 1.8} />
        </>
      ) : null}

      {/* middleware gate */}
      {gateOn ? (
        <>
          <SketchRect
            seedKey="nb/gate"
            x={166}
            y={166}
            w={138}
            h={56}
            rounded
            stroke={noReturn ? danger : gateLit ? accent : INK}
            strokeWidth={noReturn || gateLit ? 2.8 : 1.8}
            fill={noReturn ? danger : gateLit ? accent : undefined}
            fillOpacity={noReturn ? 0.12 : gateLit ? 0.14 : undefined}
          />
          <T x={235} y={186} size={16} mono weight={700} fill={noReturn ? danger : INK}>middleware</T>
          <T x={235} y={210} size={16} mono fill={noReturn ? danger : INK}>dynamicPrompt</T>
          {tag ? <T x={255} y={154} size={16} fill={accent} weight={600}>{tag}</T> : null}
          {step === 'plug' ? <T x={255} y={154} size={16} mono fill={accent} weight={600}>middleware: [...]</T> : null}
          {noReturn ? <T x={255} y={154} size={16} fill={danger} weight={600}>ไม่คืนข้อความ</T> : null}
          <SketchArrow
            seedKey="nb/gate-note"
            x1={180}
            y1={166}
            x2={180}
            y2={140}
            stroke={noReturn ? danger : accent}
            strokeWidth={noReturn ? 2.2 : 2}
            dashed={noReturn}
          />
          <SketchArrow seedKey="nb/a-gate" x1={200} y1={252} x2={200} y2={224} stroke={MUTED} strokeWidth={1.6} />
          {twoTables ? <SketchArrow seedKey="nb/b-gate" x1={316} y1={252} x2={300} y2={224} stroke={MUTED} strokeWidth={1.6} /> : null}
        </>
      ) : (
        <>
          <SketchArrow seedKey="nb/a-note" x1={200} y1={252} x2={200} y2={140} stroke={MUTED} strokeWidth={1.6} dashed />
          {twoTables ? <SketchArrow seedKey="nb/b-note" x1={316} y1={252} x2={300} y2={140} stroke={MUTED} strokeWidth={1.6} dashed /> : null}
        </>
      )}

      {/* tables */}
      <SketchRect seedKey="nb/table-a" x={150} y={252} w={100} h={56} rounded stroke={INK} strokeWidth={1.6} />
      <T x={200} y={270} size={17} weight={600}>โต๊ะ A</T>
      <T x={200} y={294} size={16} fill={MUTED}>สวัสดี</T>
      {twoTables ? (
        <>
          <SketchRect seedKey="nb/table-b" x={266} y={252} w={100} h={56} rounded stroke={step === 'tables' ? danger : INK} strokeWidth={step === 'tables' ? 2.6 : 1.6} />
          <T x={316} y={270} size={17} weight={600} fill={step === 'tables' ? danger : INK}>โต๊ะ B</T>
          <T x={316} y={294} size={16} fill={step === 'tables' ? danger : MUTED}>Hello</T>
        </>
      ) : null}
    </svg>
  );
}
