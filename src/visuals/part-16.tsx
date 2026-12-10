// Part 16's drawings: the one question that needs two cards (Ask), the kitchen that reads the cards
// and picks one itself (Desk), one card enlarged with the three labels the model reads (ToolCard),
// and the five messages of one round (Trace).
//
// Every label here is a name, not a sentence, and every name is one the lesson really uses: the card
// names get_weather / calculate, the two requisitions, the five message types, and the 33°C / 5,535
// the run printed (part-16.data.ts, 2026-12-04).
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchPath, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

/** 420 wide: a label drawn at 16 px is about 13.6 px on a phone, over the 12 px the check page allows. */
function Svg({ h, label, children }: { h: number; label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox={`0 0 420 ${h}`} role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

// ---------------------------------------------------------------------------------------------
// Ask: the opening problem. One sentence asks two things; only the number has a card to lend, so
// one requisition comes back. Nothing here grows: it is the picture of the problem, shown once.

export function Ask() {
  const danger = roleColour('danger');
  return (
    <Svg h={254} label="คำถามเดียวสองเรื่อง: เรื่องอากาศไม่มีบัตรให้เบิก เรื่องเลขมีบัตร calculate">
      <SketchRect seedKey="ask/question" x={12} y={8} w={396} h={94} rounded stroke={INK} strokeWidth={1.8} />
      <T x={210} y={36}>วันนี้อากาศที่กรุงเทพฯ เป็นยังไง</T>
      <T x={210} y={72}>แล้ว 123 * 45 เท่ากับเท่าไร</T>

      <SketchLine seedKey="ask/lead/a" x1={107} y1={103} x2={107} y2={115} stroke={INK} strokeWidth={1.4} />
      <SketchLine seedKey="ask/lead/b" x1={309} y1={103} x2={309} y2={115} stroke={INK} strokeWidth={1.4} />

      <SketchRect seedKey="ask/nocard" x={12} y={118} w={190} h={70} rounded stroke={danger} strokeWidth={2} dashed />
      <T x={107} y={142}>อากาศกรุงเทพฯ</T>
      <T x={107} y={170} fill={danger} weight={600}>
        ไม่มีบัตร
      </T>

      <SketchRect seedKey="ask/card" x={210} y={118} w={198} h={70} rounded stroke={INK} strokeWidth={1.8} />
      <T x={309} y={142} size={17} mono weight={600}>
        calculate
      </T>
      <T x={309} y={170}>บวก ลบ คูณ หาร</T>

      <SketchRect seedKey="ask/slip" x={12} y={202} w={396} h={40} rounded stroke={INK} strokeWidth={1.6} />
      <T x={210} y={222}>ได้ใบเบิก 1 ใบ</T>
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Desk: the cards on the wall, the kitchen that reads them, and the requisitions it writes.
// The cards, the kitchen and the rows keep their places on every slide; a step adds the array
// around the cards, the note in the prompt, the mistake — or lights the kitchen that reads them.

export type DeskStep = 'two' | 'pick' | 'list' | 'hint' | 'dupe' | 'raw';

const CARD_Y = 30;
const CARD_H = 62;
const CARD_A = { x: 12, w: 192 };
const CARD_B = { x: 216, w: 192 };
const CARD_WIDE = { x: 12, w: 396 };
const CHEF = { x: 12, y: 118, w: 396, h: 70 };
const ROW_Y = 222;
const ROW_H = 40;

export function Desk({ step }: { step: DeskStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const lit = step === 'pick';
  const dupe = step === 'dupe';
  const raw = step === 'raw';
  const second = !raw;
  const slips = step !== 'hint';

  const card = (slot: { x: number; w: number }, name: string, desc: string, bad = false) => (
    <>
      <SketchRect
        seedKey={`desk/card/${slot.x}`}
        x={slot.x}
        y={CARD_Y}
        w={slot.w}
        h={CARD_H}
        rounded
        stroke={bad ? danger : INK}
        strokeWidth={bad ? 2.4 : 1.8}
        dashed={bad}
      />
      <T x={slot.x + slot.w / 2} y={CARD_Y + 20} size={17} mono weight={600} fill={bad ? danger : INK}>
        {name}
      </T>
      <T x={slot.x + slot.w / 2} y={CARD_Y + 48} fill={bad ? danger : MUTED}>
        {desc}
      </T>
    </>
  );

  return (
    <Svg h={274} label={`รายการบัตร บัตรสองใบ ครัว และใบเบิก — ${step}`}>
      {step === 'list' ? (
        <>
          <SketchRect seedKey="desk/tools" x={6} y={8} w={408} h={96} rounded stroke={accent} strokeWidth={2} dashed />
          <T x={210} y={21} mono fill={accent} weight={600}>
            tools: [ … ]
          </T>
        </>
      ) : null}

      {raw
        ? card(CARD_WIDE, 'weather.tool.ts', 'บัตรดิบ ไม่ใช่ StructuredTool', true)
        : dupe
          ? card(CARD_A, 'get_weather', 'ใบที่ถูกเรียก')
          : card(CARD_A, 'calculate', 'บวก ลบ คูณ หาร')}
      {dupe ? card(CARD_B, 'get_weather', 'ใบที่ไม่ถูกเรียก', true) : null}
      {step === 'two' || step === 'pick' || step === 'list' || step === 'hint' ? card(CARD_B, 'get_weather', 'อากาศของเมือง') : null}

      {raw ? (
        <T x={388} y={CARD_Y + 20} size={22} weight={700} fill={danger}>
          ✗
        </T>
      ) : null}
      <SketchRect seedKey="desk/chef" x={CHEF.x} y={CHEF.y} w={CHEF.w} h={CHEF.h} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.6 : 1.8} fill={lit ? accent : undefined} />
      <T x={210} y={CHEF.y + 22} size={18} weight={600}>
        ครัว
      </T>
      <T x={210} y={CHEF.y + 52}>อ่านป้ายบนบัตร</T>

      <SketchArrow seedKey="desk/up/a" x1={raw ? 210 : CARD_A.x + CARD_A.w / 2} y1={CARD_Y + CARD_H + 2} x2={raw ? 210 : CARD_A.x + CARD_A.w / 2} y2={CHEF.y - 2} stroke={lit ? accent : INK} strokeWidth={lit ? 2.4 : 1.8} />
      {second && !dupe ? (
        <SketchArrow seedKey="desk/up/b" x1={CARD_B.x + CARD_B.w / 2} y1={CARD_Y + CARD_H + 2} x2={CARD_B.x + CARD_B.w / 2} y2={CHEF.y - 2} stroke={lit ? accent : INK} strokeWidth={lit ? 2.4 : 1.8} />
      ) : null}

      {slips ? (
        <>
          <SketchArrow seedKey="desk/down/a" x1={CARD_A.x + CARD_A.w / 2} y1={CHEF.y + CHEF.h + 2} x2={CARD_A.x + CARD_A.w / 2} y2={ROW_Y - 2} stroke={INK} strokeWidth={1.8} />
          {raw ? (
            <>
              <SketchRect seedKey="desk/row/a" x={CARD_A.x} y={ROW_Y} w={CARD_WIDE.w} h={ROW_H} rounded stroke={danger} strokeWidth={2} dashed />
              <T x={210} y={ROW_Y + ROW_H / 2} fill={danger} weight={600}>
                ใบส่งของ: error
              </T>
            </>
          ) : (
            <>
              <SketchRect seedKey="desk/row/a" x={CARD_A.x} y={ROW_Y} w={CARD_A.w} h={ROW_H} rounded stroke={INK} strokeWidth={1.6} />
              <T x={CARD_A.x + CARD_A.w / 2} y={ROW_Y + ROW_H / 2} mono>
                {dupe ? 'ใบเบิก get_weather' : 'ใบเบิก calculate'}
              </T>
            </>
          )}
          {!raw && !dupe ? (
            <>
              <SketchArrow seedKey="desk/down/b" x1={CARD_B.x + CARD_B.w / 2} y1={CHEF.y + CHEF.h + 2} x2={CARD_B.x + CARD_B.w / 2} y2={ROW_Y - 2} stroke={INK} strokeWidth={1.8} />
              <SketchRect seedKey="desk/row/b" x={CARD_B.x} y={ROW_Y} w={CARD_B.w} h={ROW_H} rounded stroke={INK} strokeWidth={1.6} />
              <T x={CARD_B.x + CARD_B.w / 2} y={ROW_Y + ROW_H / 2} mono>
                ใบเบิก get_weather
              </T>
            </>
          ) : null}
        </>
      ) : (
        <>
          <SketchPath seedKey="desk/note-tail" d="M 200 222 L 210 202 L 220 222" stroke={accent} strokeWidth={1.8} fill={accent} />
          <SketchRect seedKey="desk/note" x={12} y={ROW_Y} w={396} h={ROW_H} rounded stroke={accent} strokeWidth={1.8} />
          <T x={210} y={ROW_Y + ROW_H / 2}>ใช้ get_weather เมื่อถามอากาศ</T>
        </>
      )}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// ToolCard: one card enlarged, with the three labels the kitchen reads. No step: it is the card
// itself, the same on the one slide that shows it.

export function ToolCard() {
  const rows = [
    { field: 'name', value: 'get_weather', mono: true },
    { field: 'description', value: 'อากาศของเมือง', mono: false },
    { field: 'schema', value: '{ location, unit }', mono: true },
  ];
  return (
    <Svg h={250} label="บัตรรายการหนึ่งใบ: name, description, schema">
      <SketchRect seedKey="tool/card" x={12} y={10} w={396} h={228} rounded stroke={INK} strokeWidth={2} />
      {rows.map((row, index) => {
        const y = 52 + index * 64;
        return (
          <g key={row.field}>
            <SketchRect seedKey={`tool/chip/${row.field}`} x={28} y={y - 17} w={112} h={34} rounded stroke={INK} strokeWidth={1.4} />
            <T x={84} y={y} mono weight={600}>
              {row.field}
            </T>
            <T x={152} y={y} anchor="start" size={17} mono={row.mono}>
              {row.value}
            </T>
          </g>
        );
      })}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Trace: the five messages of one round, top to bottom, in the order result.messages holds them.
// The two ai cards are the taller ones: they are the only messages with two fields, tool_calls and
// text. Rows never move; a mark rings or tints the one thing the slide is about.

export type TraceMark = 'calls' | 'empty' | 'type' | 'last';

const TRACE_ROWS = [
  { y: 8, h: 46 },
  { y: 66, h: 64 },
  { y: 142, h: 46 },
  { y: 200, h: 46 },
  { y: 258, h: 64 },
];
const TRACE_TAG = { x: 8, w: 96 };
const TRACE_BOX = { x: 112, w: 300 };
const TRACE_H = 334;

export function Trace({ highlight }: { highlight?: TraceMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const primary = roleColour('primary');
  const ok = roleColour('success');
  const calls = highlight === 'calls';
  const empty = highlight === 'empty';
  const last = highlight === 'last';

  const tag = (index: number, label: string, colour: string, bad = false) => {
    const row = TRACE_ROWS[index];
    return (
      <g key={`tag${index}`}>
        <SketchRect seedKey={`trace/tag/${index}`} x={TRACE_TAG.x} y={row.y} w={TRACE_TAG.w} h={row.h} rounded stroke={bad ? danger : colour} strokeWidth={2} fill={bad ? danger : colour} />
        <T x={TRACE_TAG.x + TRACE_TAG.w / 2} y={row.y + row.h / 2} mono fill={bad ? danger : colour} weight={700}>
          {label}
        </T>
      </g>
    );
  };

  const box = (index: number, bad = false) => {
    const row = TRACE_ROWS[index];
    return (
      <SketchRect seedKey={`trace/box/${index}`} x={TRACE_BOX.x} y={row.y} w={TRACE_BOX.w} h={row.h} rounded stroke={bad ? danger : INK} strokeWidth={bad ? 2.4 : 1.6} dashed={bad} />
    );
  };

  /** A short rule under one line of a card: the field the slide is about. It runs below the
   *  descenders, so it marks the line without touching the Thai marks above it. */
  const underline = (seed: string, y: number, w: number) => (
    <SketchLine seedKey={seed} x1={262 - w / 2} y1={y} x2={262 + w / 2} y2={y} stroke={danger} strokeWidth={2.4} />
  );

  return (
    <Svg h={TRACE_H} label="result.messages ห้าใบ: human, ai ที่มี tool_calls สองใบ, tool, tool, ai ที่ตอบ">
      {highlight === 'type' ? <SketchRect seedKey="trace/ring-type" x={3} y={3} w={102} h={TRACE_H - 6} rounded stroke={accent} strokeWidth={2.2} dashed fill={accent} /> : null}

      {tag(0, 'human', primary)}
      {box(0)}
      <T x={262} y={TRACE_ROWS[0].y + TRACE_ROWS[0].h / 2}>คำถาม: อากาศ + 123 × 45</T>

      {tag(1, 'ai', ok)}
      {box(1)}
      <T x={262} y={84} weight={calls ? 600 : undefined}>tool_calls: 2 ใบ</T>
      {empty ? underline('trace/under-text', 123, 96) : null}
      <T x={262} y={112} mono fill={empty ? danger : MUTED} weight={empty ? 600 : undefined}>{'text: ""'}</T>
      {calls ? <SketchRect seedKey="trace/ring-calls" x={107} y={61} w={310} h={74} rounded stroke={accent} strokeWidth={2.2} dashed /> : null}

      {tag(2, 'tool', accent)}
      {box(2)}
      <T x={262} y={TRACE_ROWS[2].y + TRACE_ROWS[2].h / 2}>get_weather → 33°C</T>

      {tag(3, 'tool', accent)}
      {box(3)}
      <T x={262} y={TRACE_ROWS[3].y + TRACE_ROWS[3].h / 2}>calculate → 5,535</T>

      {tag(4, 'ai', ok, last)}
      {box(4, last)}
      <T x={262} y={276} weight={last ? 600 : undefined}>ตอบ: 33°C · 5,535</T>
      {last ? underline('trace/under-calls', 315, 132) : null}
      <T x={262} y={304} mono fill={last ? danger : MUTED} weight={last ? 600 : undefined}>tool_calls: []</T>
    </Svg>
  );
}
