// Part 16's drawings: the kitchen with a folder of tool cards (AgentDesk), one card enlarged (ToolCard),
// and the message trace of one run (Trace). Steps stack (Stack) for the "next:" slides.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchPath, SketchRect, roleColour } from '../components';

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
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

// ---------------------------------------------------------------------------------------------
// AgentDesk: the kitchen holds a folder of tool cards and writes the requisitions itself.
// The cards never move; each step adds one thing (the second card, the arrows, the list, the hint,
// the duplicate, the raw card), so the learner watches one picture change.

export type AgentDeskStep = 'one' | 'two' | 'choose' | 'list' | 'hint' | 'dupe' | 'raw';

const CARD_ROW = { y: 24, h: 66 };
const CARD_A = { x: 16, w: 204 };
const CARD_B = { x: 240, w: 204 };
const CARD_WIDE = { x: 16, w: 428 };
const CHEF = { x: 16, y: 130, w: 428, h: 76 };
const SLIP = { y: 250, h: 36 };

export function AgentDesk({ step }: { step: AgentDeskStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const dupe = step === 'dupe';
  const raw = step === 'raw';
  const secondCard = step !== 'one' && !raw;
  const bothSlips = step === 'choose' || step === 'list';
  const slipA = step === 'one' || step === 'two' || step === 'choose' || step === 'list' || dupe;

  const card = (spec: { x: number; w: number }, name: string, desc: string, bad = false, nameSize = 17) => (
    <>
      <SketchRect
        seedKey={`ad/card/${spec.x}`}
        x={spec.x}
        y={CARD_ROW.y}
        w={spec.w}
        h={CARD_ROW.h}
        rounded
        stroke={bad ? danger : INK}
        strokeWidth={bad ? 2.6 : 1.8}
        dashed={bad && !raw}
      />
      <T x={spec.x + spec.w / 2} y={CARD_ROW.y + 22} size={nameSize} mono weight={700} fill={bad ? danger : INK}>
        {name}
      </T>
      <T x={spec.x + spec.w / 2} y={CARD_ROW.y + 48} fill={bad ? danger : MUTED}>
        {desc}
      </T>
    </>
  );

  return (
    <Svg w={460} h={304} label={`ครัวถือบัตรรายการ ${raw ? 'แบบดิบ' : secondCard ? 'สอง' : 'หนึ่ง'} ใบ — ${step}`}>
      {raw ? card(CARD_WIDE, '{ type: "function" }', 'บัตรดิบ ไม่ใช่ StructuredTool', true) : card(CARD_A, dupe ? 'get_weather' : 'calculate', dupe ? 'ใบเก่า' : 'บวก ลบ คูณ หาร')}
      {secondCard ? card(CARD_B, dupe ? 'get_weather' : 'get_weather', dupe ? 'ถูกทิ้ง ไม่ถูกใช้' : 'อากาศของเมือง', dupe) : null}
      {dupe || raw ? (
        <T x={raw ? CARD_WIDE.x + CARD_WIDE.w - 24 : CARD_B.x + CARD_B.w - 22} y={CARD_ROW.y + 24} size={22} weight={700} fill={danger}>
          ✗
        </T>
      ) : null}

      {step === 'list' ? (
        <>
          <SketchRect seedKey="ad/list" x={8} y={10} w={444} h={CARD_ROW.h + 20} rounded stroke={accent} strokeWidth={2.2} dashed />
          <T x={230} y={112} mono fill={accent} weight={700}>
            tools: [ … ]
          </T>
        </>
      ) : null}

      <SketchRect seedKey="ad/chef" x={CHEF.x} y={CHEF.y} w={CHEF.w} h={CHEF.h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={CHEF.x + CHEF.w / 2} y={CHEF.y + 28} size={18} weight={700}>
        ครัว
      </T>
      <T x={CHEF.x + CHEF.w / 2} y={CHEF.y + 60}>เขียนใบเบิก</T>

      {step !== 'raw' && step !== 'hint' ? (
        <SketchArrow seedKey="ad/a-to-chef" x1={CARD_A.x + CARD_A.w / 2} y1={CARD_ROW.y + CARD_ROW.h + 2} x2={CARD_A.x + CARD_A.w / 2} y2={CHEF.y - 2} stroke={accent} strokeWidth={2.2} />
      ) : null}
      {step === 'choose' || step === 'list' ? (
        <SketchArrow seedKey="ad/b-to-chef" x1={CARD_B.x + CARD_B.w / 2} y1={CARD_ROW.y + CARD_ROW.h + 2} x2={CARD_B.x + CARD_B.w / 2} y2={CHEF.y - 2} stroke={accent} strokeWidth={2.2} />
      ) : null}

      {slipA ? (
        <>
          <SketchArrow seedKey="ad/to-slip/a" x1={CARD_A.x + CARD_A.w / 2} y1={CHEF.y + CHEF.h + 2} x2={CARD_A.x + CARD_A.w / 2} y2={SLIP.y - 2} stroke={accent} strokeWidth={2.2} />
          <SketchRect seedKey="ad/slip/a" x={CARD_A.x} y={SLIP.y} w={CARD_A.w + 8} h={SLIP.h} rounded stroke={INK} strokeWidth={1.6} />
          <T x={CARD_A.x + CARD_A.w / 2} y={SLIP.y + SLIP.h / 2} mono>
            {dupe ? 'ใบเบิก get_weather' : 'ใบเบิก calculate'}
          </T>
        </>
      ) : null}
      {bothSlips ? (
        <>
          <SketchArrow seedKey="ad/to-slip/b" x1={CARD_B.x + CARD_B.w / 2} y1={CHEF.y + CHEF.h + 2} x2={CARD_B.x + CARD_B.w / 2} y2={SLIP.y - 2} stroke={accent} strokeWidth={2.2} />
          <SketchRect seedKey="ad/slip/b" x={CARD_B.x} y={SLIP.y} w={CARD_B.w + 4} h={SLIP.h} rounded stroke={INK} strokeWidth={1.6} />
          <T x={CARD_B.x + CARD_B.w / 2} y={SLIP.y + SLIP.h / 2} mono>
            ใบเบิก get_weather
          </T>
        </>
      ) : null}

      {step === 'hint' ? (
        <>
          <SketchRect seedKey="ad/bubble" x={16} y={SLIP.y} w={296} h={SLIP.h} rounded stroke={accent} strokeWidth={1.8} />
          <SketchPath seedKey="ad/tail" d="M 148 250 L 164 232 L 180 250" stroke={accent} strokeWidth={1.8} fill={accent} />
          <T x={164} y={SLIP.y + SLIP.h / 2}>ใช้ get_weather เมื่อถามอากาศ</T>
          <SketchRect seedKey="ad/ifelse" x={320} y={SLIP.y} w={134} h={SLIP.h} rounded stroke={danger} strokeWidth={2} dashed />
          <T x={376} y={SLIP.y + SLIP.h / 2} mono size={16} fill={danger}>
            if / else
          </T>
          <T x={436} y={SLIP.y + SLIP.h / 2} size={18} weight={700} fill={danger}>
            ✗
          </T>
        </>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// ToolCard: the same card, enlarged, with the three things the model reads.

export function ToolCard({ highlight }: { highlight?: 'name' | 'description' | 'schema' }) {
  const accent = roleColour('accent');
  const rows: { id: 'name' | 'description' | 'schema'; label: string; value: string; mono: boolean }[] = [
    { id: 'name', label: 'name', value: 'get_weather', mono: true },
    { id: 'description', label: 'description', value: 'ดึงข้อมูลอากาศของเมือง', mono: false },
    { id: 'schema', label: 'schema', value: '{ location, unit }', mono: true },
  ];
  return (
    <Svg w={460} h={290} label="บัตรรายการหนึ่งใบ: name, description, schema">
      <T x={16} y={16} anchor="start" fill={MUTED}>
        บัตรรายการ 1 ใบ
      </T>
      <SketchRect seedKey="tc/card" x={16} y={34} w={428} h={238} rounded stroke={INK} strokeWidth={2} />
      {rows.map((row, index) => {
        const y = 68 + index * 74;
        const lit = highlight === row.id;
        return (
          <g key={row.id}>
            <SketchRect
              seedKey={`tc/chip/${row.id}`}
              x={36}
              y={y}
              w={126}
              h={34}
              rounded
              stroke={lit ? accent : INK}
              strokeWidth={lit ? 2.4 : 1.4}
              fill={lit ? accent : undefined}
            />
            <T x={99} y={y + 17} mono weight={lit ? 700 : undefined}>
              {row.label}
            </T>
            <T x={178} y={y + 17} anchor="start" size={row.mono ? 17 : 16} mono={row.mono} weight={lit ? 700 : undefined}>
              {row.value}
            </T>
          </g>
        );
      })}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Trace: the messages of one run, top to bottom. Rows never move; the run grows downward.

export type TraceStep = 'ask' | 'calls' | 'answer';
export type TraceMark = 'all' | 'type' | 'empty' | 'last' | 'calls' | 'result';

const TAG = { x: 8, w: 104, h: 46 };
const BOX = { x: 124, w: 328 };
const ROW = [14, 72, 130, 188, 246];

export function Trace({ step, highlight }: { step: TraceStep; highlight?: TraceMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const primary = roleColour('primary');
  const ok = roleColour('success');
  const rows = step === 'ask' ? 1 : step === 'calls' ? 2 : 5;

  const tag = (index: number, label: string, colour: string) => (
    <g key={`tag${index}`}>
      <SketchRect seedKey={`tr/tag/${index}`} x={TAG.x} y={ROW[index]} w={TAG.w} h={TAG.h} rounded stroke={colour} strokeWidth={2} fill={colour} />
      <T x={TAG.x + TAG.w / 2} y={ROW[index] + TAG.h / 2} mono fill={colour} weight={700}>
        {label}
      </T>
    </g>
  );

  const box = (index: number, stroke: string, fill?: string, dashed = false, width = BOX.w, x = BOX.x) => (
    <SketchRect
      seedKey={`tr/box/${index}`}
      x={x}
      y={ROW[index]}
      w={width}
      h={TAG.h}
      rounded
      stroke={stroke}
      strokeWidth={stroke === INK ? 1.6 : 2.4}
      fill={fill}
      dashed={dashed}
    />
  );

  return (
    <Svg w={460} h={306} label={`result.messages 5 ใบ: human, ai ที่มี tool_calls สองใบ, tool, tool, ai — ${step}`}>
      {highlight === 'all' ? (
        <SketchRect seedKey="tr/ring" x={2} y={8} w={456} h={292} rounded stroke={accent} strokeWidth={2.2} dashed />
      ) : null}
      {highlight === 'type' ? <SketchRect seedKey="tr/type" x={2} y={8} w={116} h={292} rounded stroke={accent} strokeWidth={2.2} dashed fill={accent} /> : null}

      {tag(0, 'human', primary)}
      {box(0, INK)}
      <T x={BOX.x + BOX.w / 2} y={ROW[0] + TAG.h / 2}>
        คำถาม: อากาศ + 123 × 45
      </T>

      {rows >= 2 ? tag(1, 'ai', ok) : null}
      {rows >= 2 ? box(1, INK) : null}
      {rows >= 2 ? (
        <>
          <SketchRect seedKey="tr/call/a" x={BOX.x + 10} y={ROW[1] + 8} w={112} h={30} rounded stroke={accent} strokeWidth={1.8} fill={accent} />
          <T x={BOX.x + 66} y={ROW[1] + 23} mono weight={700}>
            get_weather
          </T>
          <SketchRect seedKey="tr/call/b" x={BOX.x + 130} y={ROW[1] + 8} w={100} h={30} rounded stroke={accent} strokeWidth={1.8} fill={accent} />
          <T x={BOX.x + 180} y={ROW[1] + 23} mono weight={700}>
            calculate
          </T>
        </>
      ) : null}
      {rows >= 2 && highlight === 'calls' ? (
        <SketchRect seedKey="tr/ring-calls" x={BOX.x - 5} y={ROW[1] - 4} w={BOX.w + 10} h={TAG.h + 8} rounded stroke={accent} strokeWidth={2.2} dashed />
      ) : null}
      {rows >= 4 && highlight === 'result' ? (
        <SketchRect seedKey="tr/ring-result" x={BOX.x - 5} y={ROW[2] - 4} w={BOX.w + 10} h={ROW[3] - ROW[2] + TAG.h + 8} rounded stroke={accent} strokeWidth={2.2} dashed />
      ) : null}
      {rows >= 2 && highlight === 'empty' ? (
        <>
          <SketchLine seedKey="tr/empty-sep" x1={BOX.x + 238} y1={ROW[1] + 6} x2={BOX.x + 238} y2={ROW[1] + TAG.h - 6} stroke={danger} strokeWidth={1.6} dashed />
          <T x={BOX.x + 246} y={ROW[1] + TAG.h / 2} anchor="start" mono fill={danger} weight={700}>
            {'text: ""'}
          </T>
        </>
      ) : null}

      {rows >= 3 ? tag(2, 'tool', accent) : null}
      {rows >= 3 ? box(2, INK) : null}
      {rows >= 3 ? (
        <T x={BOX.x + BOX.w / 2} y={ROW[2] + TAG.h / 2}>
          get_weather → 33°C
        </T>
      ) : null}

      {rows >= 4 ? tag(3, 'tool', accent) : null}
      {rows >= 4 ? box(3, INK) : null}
      {rows >= 4 ? (
        <T x={BOX.x + BOX.w / 2} y={ROW[3] + TAG.h / 2}>
          calculate → 5,535
        </T>
      ) : null}

      {rows >= 5 ? tag(4, 'ai', highlight === 'last' ? danger : ok) : null}
      {rows >= 5 ? box(4, highlight === 'last' ? danger : INK, undefined, highlight === 'last') : null}
      {rows >= 5 ? (
        <T x={highlight === 'last' ? BOX.x + 12 : BOX.x + BOX.w / 2} y={ROW[4] + TAG.h / 2} anchor={highlight === 'last' ? 'start' : 'middle'}>
          ตอบ: 33°C · 5,535
        </T>
      ) : null}
      {rows >= 5 && highlight === 'last' ? (
        <T x={BOX.x + BOX.w - 12} y={ROW[4] + TAG.h / 2} anchor="end" mono fill={danger} weight={700}>
          tool_calls: []
        </T>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Stack: steps top to bottom (a row of four is too small on a phone), each joined to the next.

export function Stack({ steps, highlight, mono = false }: { steps: string[]; highlight?: number; mono?: boolean }) {
  const W = 360;
  const BOX = 46;
  const GAP = 24;
  const H = 24 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <Svg w={W} h={H} label={steps.join(' → ')}>
      {steps.map((step, index) => {
        const y = 12 + index * (BOX + GAP);
        const lit = highlight === index;
        return (
          <g key={index}>
            <SketchRect seedKey={`st16/${index}`} x={40} y={y} w={W - 80} h={BOX} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.8 : 1.6} fill={lit ? accent : undefined} />
            <T x={W / 2} y={y + BOX / 2} mono={mono} weight={lit ? 600 : undefined}>
              {step}
            </T>
            {index < steps.length - 1 ? <SketchArrow seedKey={`st16/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.8} /> : null}
          </g>
        );
      })}
    </Svg>
  );
}
