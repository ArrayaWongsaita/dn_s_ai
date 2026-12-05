// Part 4's drawings: the tool card (what the model may ask for), the returned tool_calls slip,
// and the tool_choice board. All continue the restaurant from Parts 1–3.
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchRect, roleColour } from '../components';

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
  const { x, y, children, size = 18, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

function Badge({ seed, x, y, n }: { seed: string; x: number; y: number; n: number }) {
  return (
    <g>
      <SketchEllipse seedKey={seed} cx={x} cy={y} w={28} h={28} stroke={roleColour('primary')} strokeWidth={2} fill={roleColour('primary')} fillStyle="solid" fillOpacity={1} />
      <T x={x} y={y} size={17} fill="#ffffff" weight={700}>
        {n}
      </T>
    </g>
  );
}

// ---------------------------------------------------------------------------------------------
// ToolCard: the requisition catalogue: name, description, parameters.

export type ToolMark = 'name' | 'description' | 'parameters';

const TOOL_ROWS: { id: ToolMark; label: string; value: string; y: number; h: number }[] = [
  { id: 'name', label: 'name', value: 'get_weather', y: 72, h: 52 },
  { id: 'description', label: 'description', value: 'ดึงข้อมูลสภาพอากาศปัจจุบัน', y: 132, h: 52 },
  { id: 'parameters', label: 'parameters', value: 'location: string (ต้องมี)', y: 192, h: 76 },
];

export function ToolCard({
  step,
  highlight,
  numbers = false,
}: {
  step: 'card' | 'read';
  highlight?: ToolMark;
  numbers?: boolean;
}) {
  const accent = roleColour('accent');
  const read = step === 'read';
  return (
    <Svg w={480} h={300} label="บัตรรายการ tool: name get_weather, description, parameters location และ unit">
      <SketchRect seedKey="tc/card" x={16} y={24} w={344} h={252} rounded stroke={INK} strokeWidth={1.8} />
      <T x={32} y={44} anchor="start" weight={700}>
        บัตรรายการ (tool)
      </T>
      <SketchLine seedKey="tc/line/1" x1={30} y1={128} x2={346} y2={128} stroke={MUTED} strokeWidth={1} />
      <SketchLine seedKey="tc/line/2" x1={30} y1={188} x2={346} y2={188} stroke={MUTED} strokeWidth={1} />
      {TOOL_ROWS.map((row, index) => {
        const lit = highlight === row.id;
        return (
          <g key={row.id}>
            {lit ? (
              <SketchRect
                seedKey={`tc/row/${row.id}`}
                x={22}
                y={row.y - 6}
                w={332}
                h={row.h + 10}
                rounded
                stroke={accent}
                strokeWidth={2.6}
                fill={accent}
              />
            ) : null}
            <T x={38} y={row.y + 14} anchor="start" mono size={17} fill={roleColour('secondary')} weight={700}>
              {row.label}
            </T>
            <T x={38} y={row.y + 44} anchor="start" size={17} mono={row.id !== 'description'}>
              {row.value}
            </T>
            {row.id === 'parameters' ? (
              <T x={38} y={row.y + 72} anchor="start" size={17} mono>
                unit: celsius | fahrenheit
              </T>
            ) : null}
            {numbers ? <Badge seed={`tc/n/${row.id}`} x={12} y={row.y + 26} n={index + 1} /> : null}
          </g>
        );
      })}
      {read ? (
        <>
          <SketchArrow seedKey="tc/read" x1={380} y1={150} x2={352} y2={150} stroke={accent} strokeWidth={2.6} />
          <T x={404} y={150} size={18} weight={600}>
            ครัว
          </T>
          <T x={404} y={178} size={17} fill={MUTED}>
            อ่าน
          </T>
        </>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// CallSlip: the order goes to the kitchen, and a tool_calls requisition slip comes back.

export type SlipMark = 'id' | 'name' | 'arguments' | 'content';

const SLIP_ROWS: { id: SlipMark; label: string; value: string; y: number; h: number }[] = [
  { id: 'id', label: 'id', value: 'call_…', y: 92, h: 30 },
  { id: 'name', label: 'function.name', value: 'get_weather', y: 126, h: 30 },
  { id: 'arguments', label: 'function.arguments', value: "'{\"location\":\"…\"}'", y: 160, h: 48 },
  { id: 'content', label: 'content', value: 'null', y: 216, h: 30 },
];

const ARG_RAW = "'{\"location\":\"กรุงเทพฯ\",\"unit\":\"celsius\"}'";

export function CallSlip({
  step,
  highlight,
  numbers = false,
  noTools = false,
  danger,
}: {
  step: 'ask' | 'idea' | 'send' | 'back' | 'read' | 'raw' | 'parse' | 'check' | 'none';
  highlight?: SlipMark;
  /** Number the slip rows in the order the parts slides take them. */
  numbers?: boolean;
  /** ask: the tools tag is missing. */
  noTools?: boolean;
  /** Draw a cell (or the missing tools tag) in the danger colour. */
  danger?: SlipMark | 'tools';
}) {
  const accent = roleColour('accent');
  const dangerC = roleColour('danger');
  const ok = roleColour('success');
  const slipMode = step === 'back' || step === 'read';
  const scene = step === 'ask' || step === 'idea' || step === 'send' || step === 'none';

  if (slipMode) {
    return (
      <Svg w={480} h={300} label="ใบเบิก tool_calls: id, function.name, function.arguments, content null">
        <SketchRect seedKey="cs/slip" x={24} y={16} w={432} h={272} rounded stroke={INK} strokeWidth={1.8} />
        <T x={40} y={38} anchor="start" mono weight={700}>
          tool_calls[0]
        </T>
        <T x={40} y={64} anchor="start" size={17} fill={MUTED} mono>
          {numbers ? '1. ' : ''}finish_reason: tool_calls
        </T>
        {SLIP_ROWS.map((row) => {
          const lit = highlight === row.id;
          const bad = danger === row.id;
          const label = numbers && row.id !== 'content' ? `${row.id === 'id' ? 2 : row.id === 'name' ? 3 : 4}. ${row.id}` : row.label;
          const line = row.id === 'arguments';
          return (
            <g key={row.id}>
              <SketchRect
                seedKey={`cs/row/${row.id}`}
                x={40}
                y={row.y}
                w={400}
                h={row.h}
                rounded
                stroke={bad ? dangerC : lit ? accent : MUTED}
                strokeWidth={bad || lit ? 2.6 : 0}
                fill={bad ? dangerC : lit ? accent : undefined}
              />
              <T x={48} y={row.y + (line ? 14 : 15)} anchor="start" mono size={17} fill={MUTED}>
                {label}
              </T>
              <T
                x={line ? 48 : 262}
                y={row.y + (line ? 36 : 15)}
                anchor="start"
                mono
                size={17}
                fill={bad ? dangerC : INK}
                weight={lit || bad ? 600 : undefined}
              >
                {row.value}
              </T>
            </g>
          );
        })}
      </Svg>
    );
  }

  if (scene) {
    const showTools = step !== 'ask' || noTools;
    const showChoice = step === 'send' || step === 'none' || (step === 'ask' && noTools);
    return (
      <Svg w={480} h={300} label="ใบสั่งมี messages และ tools ไปที่ครัว แล้วครัวส่งใบเบิก tool_calls กลับมา">
        <SketchRect seedKey="cs/order" x={14} y={64} w={172} h={172} rounded stroke={INK} strokeWidth={1.8} />
        <T x={28} y={84} anchor="start" weight={700}>
          ใบสั่ง
        </T>
        <T x={28} y={118} anchor="start" mono size={17}>
          messages
        </T>
        {showTools ? (
          <>
            <SketchRect
              seedKey="cs/tools"
              x={26}
              y={138}
              w={148}
              h={34}
              rounded
              stroke={noTools || danger === 'tools' ? dangerC : step === 'send' ? accent : MUTED}
              strokeWidth={noTools || danger === 'tools' || step === 'send' ? 2.6 : 1.2}
              fill={noTools || danger === 'tools' ? dangerC : step === 'send' ? accent : undefined}
              dashed={step !== 'send'}
            />
            <T x={100} y={155} size={17} mono fill={noTools || danger === 'tools' ? dangerC : INK} weight={step === 'send' ? 600 : undefined}>
              {noTools ? 'tools ?' : 'tools'}
            </T>
          </>
        ) : null}
        {showChoice ? (
          <>
            <T x={28} y={196} anchor="start" mono size={17}>
              tool_choice
            </T>
            <T x={28} y={220} anchor="start" mono size={17} fill={MUTED}>
              auto
            </T>
          </>
        ) : null}
        <SketchArrow seedKey="cs/to-kitchen" x1={190} y1={118} x2={208} y2={118} stroke={INK} strokeWidth={1.8} />
        <SketchRect seedKey="cs/kitchen" x={212} y={84} w={76} h={76} rounded stroke={INK} strokeWidth={1.8} />
        <T x={250} y={122}>ครัว</T>
        {step === 'ask' ? <T x={250} y={68} size={26} weight={700} fill={MUTED}>?</T> : null}
        {step === 'idea' ? (
          <>
            <SketchArrow seedKey="cs/idea-arrow" x1={290} y1={118} x2={316} y2={118} stroke={accent} strokeWidth={2.4} />
            <SketchRect seedKey="cs/idea-slip" x={320} y={80} w={146} h={86} rounded stroke={accent} strokeWidth={2.4} dashed />
            <T x={393} y={108} size={17} weight={600} fill={accent}>
              ใบเบิก
            </T>
            <T x={393} y={136} size={17} fill={MUTED} mono>
              tool_calls
            </T>
          </>
        ) : null}
        {step === 'send' ? (
          <>
            <SketchArrow seedKey="cs/send-arrow" x1={290} y1={118} x2={316} y2={118} stroke={MUTED} strokeWidth={1.6} dashed />
            <SketchRect seedKey="cs/send-slip" x={320} y={80} w={146} h={86} rounded stroke={MUTED} strokeWidth={1.4} dashed />
            <T x={393} y={112} size={17} fill={MUTED}>
              ครัวเลือก
            </T>
            <T x={393} y={140} size={17} fill={MUTED}>
              ทำเอง / เบิก
            </T>
          </>
        ) : null}
        {step === 'none' ? (
          <>
            <SketchArrow seedKey="cs/none-arrow" x1={290} y1={118} x2={316} y2={118} stroke={MUTED} strokeWidth={1.6} />
            <SketchRect seedKey="cs/none-bubble" x={320} y={76} w={146} h={84} rounded stroke={dangerC} strokeWidth={2.4} fill={dangerC} />
            <T x={393} y={106} size={17} weight={600} fill={dangerC}>
              2 + 2 = 4
            </T>
            <T x={393} y={138} size={17} mono fill={dangerC}>
              ไม่มีใบเบิก
            </T>
          </>
        ) : null}
      </Svg>
    );
  }

  if (step === 'raw') {
    const bad = danger === 'arguments';
    return (
      <Svg w={480} h={300} label="arguments เป็น JSON string อยู่ในเครื่องหมายคำพูด">
        <T x={30} y={28} anchor="start" mono weight={700}>
          tool_calls[0].function.arguments
        </T>
        <SketchRect seedKey="cs/raw" x={16} y={52} w={448} h={84} rounded stroke={bad ? dangerC : accent} strokeWidth={2.6} fill={bad ? dangerC : accent} />
        <T x={240} y={94} size={17} mono weight={600} fill={bad ? dangerC : INK}>
          {ARG_RAW}
        </T>
        <SketchArrow seedKey="cs/raw-arrow" x1={240} y1={150} x2={240} y2={178} stroke={bad ? dangerC : MUTED} strokeWidth={1.8} />
        <SketchRect seedKey="cs/raw-type" x={160} y={192} w={160} h={48} rounded stroke={bad ? dangerC : INK} strokeWidth={1.8} />
        <T x={240} y={216} size={17} mono fill={bad ? dangerC : INK}>
          typeof: string
        </T>
        <T x={240} y={268} size={17} fill={bad ? dangerC : MUTED}>
          {bad ? 'args.location → undefined' : 'ยังใช้ .location ไม่ได้'}
        </T>
      </Svg>
    );
  }

  // parse / check: the string becomes an object, then zod checks it.
  return (
    <Svg w={480} h={300} label="arguments string ผ่าน JSON.parse เป็น object แล้วตรวจด้วย zod">
      <SketchRect seedKey="cs/parse-raw" x={16} y={16} w={448} h={58} rounded stroke={INK} strokeWidth={1.6} />
      <T x={36} y={36} anchor="start" size={17} mono fill={MUTED}>
        arguments (string)
      </T>
      <T x={240} y={58} size={17} mono>
        {ARG_RAW}
      </T>
      <SketchArrow seedKey="cs/parse-a" x1={240} y1={78} x2={240} y2={102} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="cs/parse-box" x={184} y={108} w={112} h={40} rounded stroke={INK} strokeWidth={1.8} />
      <T x={240} y={128} size={17} mono>
        JSON.parse
      </T>
      <SketchArrow seedKey="cs/parse-b" x1={240} y1={152} x2={240} y2={176} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="cs/parse-obj" x={96} y={182} w={288} h={64} rounded stroke={INK} strokeWidth={1.8} />
      <T x={240} y={204} size={17} mono>
        {'{ location: \'กรุงเทพฯ\','}
      </T>
      <T x={240} y={228} size={17} mono>
        {"  unit: 'celsius' }"}
      </T>
      {step === 'check' ? (
        <>
          <SketchArrow seedKey="cs/check-arrow" x1={388} y1={214} x2={410} y2={214} stroke={ok} strokeWidth={2.4} />
          <SketchEllipse seedKey="cs/check-stamp" cx={440} cy={214} w={44} h={44} stroke={ok} strokeWidth={2.6} />
          <T x={440} y={214} size={20} weight={700} fill={ok}>
            ✓
          </T>
          <T x={440} y={252} size={17} fill={ok} mono>
            zod
          </T>
        </>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Choice: the four tool_choice values, and what auto leads to.

const CHOICES = [
  { id: 'auto', meaning: 'อาจเรียกหรือตอบเอง' },
  { id: 'none', meaning: 'ห้ามเรียก' },
  { id: 'required', meaning: 'ต้องเรียกอย่างน้อย 1' },
  { id: 'named', meaning: 'เรียกเฉพาะ get_weather' },
] as const;

export function Choice({ step }: { step: 'board' | 'all' | 'auto' }) {
  const accent = roleColour('accent');
  if (step === 'auto') {
    return (
      <Svg w={480} h={300} label="auto: ครัวเลือกได้ระหว่างตอบเองกับเขียนใบเบิก">
        <SketchRect seedKey="ch/auto" x={152} y={20} w={176} h={52} rounded stroke={accent} strokeWidth={2.8} fill={accent} />
        <T x={240} y={46} size={19} mono weight={700}>
          auto
        </T>
        <SketchArrow seedKey="ch/left" x1={210} y1={76} x2={130} y2={128} stroke={INK} strokeWidth={1.8} />
        <SketchArrow seedKey="ch/right" x1={270} y1={76} x2={350} y2={128} stroke={INK} strokeWidth={1.8} />
        <SketchRect seedKey="ch/answer" x={24} y={136} w={196} h={68} rounded stroke={INK} strokeWidth={1.8} />
        <T x={122} y={160} size={17}>
          ตอบเอง
        </T>
        <T x={122} y={186} size={17} mono fill={MUTED}>
          content
        </T>
        <SketchRect seedKey="ch/slip" x={260} y={136} w={196} h={68} rounded stroke={INK} strokeWidth={1.8} />
        <T x={358} y={160} size={17}>
          เขียนใบเบิก
        </T>
        <T x={358} y={186} size={17} mono fill={MUTED}>
          tool_calls
        </T>
        <T x={240} y={258} size={17} fill={MUTED}>
          ครัวเลือกเองว่าจะทำอะไร
        </T>
      </Svg>
    );
  }
  const all = step === 'all';
  return (
    <Svg w={480} h={300} label="tool_choice มีสี่ค่า: auto, none, required, named">
      <SketchRect seedKey="ch/board" x={16} y={18} w={448} h={264} rounded stroke={INK} strokeWidth={1.8} />
      <T x={32} y={40} anchor="start" mono weight={700}>
        tool_choice
      </T>
      {CHOICES.map((choice, index) => {
        const y = 58 + index * 52;
        const first = index === 0;
        return (
          <g key={choice.id}>
            <SketchRect
              seedKey={`ch/row/${choice.id}`}
              x={30}
              y={y}
              w={420}
              h={42}
              rounded
              stroke={first ? accent : MUTED}
              strokeWidth={first ? 2.6 : 1.2}
              fill={first ? accent : undefined}
              dashed={!first}
            />
            <T x={44} y={y + 21} anchor="start" size={17} mono weight={700}>
              {choice.id}
            </T>
            {all ? (
              <T x={200} y={y + 21} anchor="start" size={17}>
                {choice.meaning}
              </T>
            ) : null}
          </g>
        );
      })}
    </Svg>
  );
}
