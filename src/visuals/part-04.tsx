// Part 4's drawings: why a model guesses (Guess), what we send and keep (Pass), the tool card
// and its three fields (Card), the tool_calls it returns (Slip), turning arguments into an object
// (Unwrap), and who decides whether a tool is called (Who).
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
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight, mono } = props;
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

/** A number used by the parts slides, so each step names a piece the picture also marks. */
function Badge({ seed, x, y, n }: { seed: string; x: number; y: number; n: number }) {
  return (
    <g>
      <SketchEllipse seedKey={seed} cx={x} cy={y} w={26} h={26} stroke={roleColour('primary')} strokeWidth={2} fill={roleColour('primary')} fillStyle="solid" fillOpacity={1} />
      <T x={x} y={y} fill="#ffffff" weight={700}>
        {n}
      </T>
    </g>
  );
}

// ---------------------------------------------------------------------------------------------
// Guess: the model answers from what it learned; today's data is out of its reach.

export function Guess() {
  const danger = roleColour('danger');
  return (
    <Svg w={440} h={280} label="คำถามเข้าโมเดล ได้คำตอบที่เดาจากความจำ ส่วนข้อมูลสดวันนี้ส่งไปไม่ถึง">
      <SketchRect seedKey="gs/q" x={16} y={96} w={112} h={56} rounded stroke={INK} />
      <T x={72} y={124}>อากาศวันนี้?</T>
      <SketchArrow seedKey="gs/a1" x1={132} y1={124} x2={164} y2={124} stroke={INK} />
      <SketchRect seedKey="gs/model" x={168} y={88} w={110} h={72} rounded stroke={INK} strokeWidth={1.8} />
      <T x={223} y={124} weight={700}>โมเดล</T>
      <SketchArrow seedKey="gs/a2" x1={282} y1={124} x2={314} y2={124} stroke={INK} />
      <SketchRect seedKey="gs/ans" x={318} y={80} w={106} h={88} rounded stroke={MUTED} />
      <T x={371} y={108}>เดา</T>
      <T x={371} y={140} fill={MUTED}>จากความจำ</T>
      <SketchRect seedKey="gs/live" x={150} y={208} w={148} h={56} rounded stroke={MUTED} dashed />
      <T x={224} y={236} fill={MUTED}>ข้อมูลสดวันนี้</T>
      <SketchArrow seedKey="gs/up" x1={224} y1={204} x2={224} y2={166} stroke={MUTED} dashed />
      <SketchLine seedKey="gs/x1" x1={213} y1={175} x2={235} y2={197} stroke={danger} strokeWidth={2.6} />
      <SketchLine seedKey="gs/x2" x1={235} y1={175} x2={213} y2={197} stroke={danger} strokeWidth={2.6} />
      <T x={248} y={186} anchor="start" fill={danger}>ไม่ถึง</T>
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Pass: we send the list of tools, the model answers with tool_calls, and our code runs the function.

export function Pass({ missing = false }: { missing?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  return (
    <Svg w={440} h={300} label={missing ? 'ไม่ได้ส่ง tools: โมเดลจึงตอบเป็นข้อความ ไม่มี tool_calls' : 'เราส่ง tools ให้โมเดล โมเดลตอบ tool_calls กลับมา แล้วโค้ดเรารัน getWeather เอง'}>
      <SketchRect
        seedKey="ps/tools"
        x={16}
        y={44}
        w={118}
        h={64}
        rounded
        stroke={missing ? danger : accent}
        strokeWidth={missing ? 2.6 : 2.4}
        fill={missing ? undefined : accent}
        dashed={missing}
      />
      <T x={75} y={76} mono weight={600}>{missing ? 'tools ?' : 'tools'}</T>
      {missing ? null : <SketchArrow seedKey="ps/1" x1={138} y1={76} x2={166} y2={76} stroke={INK} />}
      <SketchRect seedKey="ps/model" x={170} y={44} w={104} h={64} rounded stroke={INK} strokeWidth={1.8} />
      <T x={222} y={76} weight={700}>โมเดล</T>
      <SketchArrow seedKey="ps/2" x1={278} y1={76} x2={306} y2={76} stroke={INK} />
      <SketchRect seedKey="ps/calls" x={310} y={44} w={114} h={64} rounded stroke={missing ? MUTED : INK} dashed={missing} />
      <T x={367} y={76} mono={!missing} weight={missing ? undefined : 600} fill={missing ? MUTED : undefined}>{missing ? 'ข้อความตอบ' : 'tool_calls'}</T>
      {missing ? null : (
        <>
          <SketchArrow seedKey="ps/3" x1={367} y1={112} x2={367} y2={184} stroke={INK} />
          <T x={356} y={148} anchor="end" fill={MUTED}>โค้ดเรารัน</T>
        </>
      )}
      <SketchRect seedKey="ps/fn" x={262} y={188} w={162} h={64} rounded stroke={missing ? MUTED : INK} dashed={missing} />
      <T x={343} y={220} mono fill={missing ? MUTED : undefined}>getWeather(args)</T>
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Card: one tool, three fields. `step` adds the code we keep behind it; `highlight` lights one field.

export type CardMark = 'name' | 'description' | 'parameters';

const CARD_ROWS: { id: CardMark; label: string; value: string; line: number; h: number }[] = [
  { id: 'name', label: 'name', value: 'get_weather', line: 100, h: 58 },
  { id: 'description', label: 'description', value: 'ดึงข้อมูลสภาพอากาศปัจจุบันของเมือง', line: 158, h: 58 },
  { id: 'parameters', label: 'parameters', value: 'location: string (ต้องมี)', line: 216, h: 80 },
];

const CARD_TOP = { name: 64, description: 122, parameters: 180 };

export function Card({ step, highlight, numbers = false }: { step: 'card' | 'cut'; highlight?: CardMark; numbers?: boolean }) {
  const accent = roleColour('accent');
  const second = roleColour('secondary');
  return (
    <Svg w={440} h={336} label="บัตร tool: name get_weather, description, parameters location และ unit">
      <SketchRect seedKey="cd/card" x={24} y={16} w={392} h={240} rounded stroke={INK} strokeWidth={1.8} />
      <T x={40} y={38} anchor="start" mono weight={700}>tool</T>
      <T x={400} y={38} anchor="end" mono fill={MUTED}>weatherTool</T>
      <SketchLine seedKey="cd/l1" x1={32} y1={60} x2={408} y2={60} stroke={MUTED} strokeWidth={1} />
      <SketchLine seedKey="cd/l2" x1={32} y1={118} x2={408} y2={118} stroke={MUTED} strokeWidth={1} />
      <SketchLine seedKey="cd/l3" x1={32} y1={176} x2={408} y2={176} stroke={MUTED} strokeWidth={1} />
      {CARD_ROWS.map((row, index) => (
        <g key={row.id}>
          {highlight === row.id ? (
            <SketchRect seedKey={`cd/lit/${row.id}`} x={32} y={CARD_TOP[row.id]} w={376} h={row.h - 8} rounded stroke={accent} strokeWidth={2.6} fill={accent} />
          ) : null}
          {numbers ? <Badge seed={`cd/n/${row.id}`} x={46} y={row.line - 26} n={index + 1} /> : null}
          <T x={66} y={row.line - 26} anchor="start" mono fill={second} weight={700}>{row.label}</T>
          <T x={66} y={row.line} anchor="start" mono={row.id !== 'description'}>{row.value}</T>
          {row.id === 'parameters' ? (
            <T x={66} y={row.line + 26} anchor="start" mono>unit: celsius | fahrenheit</T>
          ) : null}
        </g>
      ))}
      {step === 'cut' ? (
        <>
          <SketchRect seedKey="cd/code" x={24} y={280} w={392} h={44} rounded stroke={MUTED} dashed />
          <T x={220} y={302} mono fill={MUTED}>getWeather() {'{ … }'}</T>
        </>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Slip: what the model sends back. `numbers` marks the four points, `highlight` lights one of them.

export type SlipMark = 'content' | 'id' | 'name' | 'arguments';

const SLIP_LIT: Record<SlipMark, { x: number; y: number; w: number }> = {
  content: { x: 32, y: 74, w: 376 },
  id: { x: 32, y: 140, w: 376 },
  name: { x: 48, y: 192, w: 360 },
  arguments: { x: 48, y: 218, w: 360 },
};

export function Slip({ numbers = false, highlight, danger }: { numbers?: boolean; highlight?: SlipMark; danger?: SlipMark }) {
  const accent = roleColour('accent');
  const bad = roleColour('danger');
  const lit = highlight ? SLIP_LIT[highlight] : null;
  const litColour = danger ? bad : accent;
  const n = (mark: SlipMark, text: string) => (numbers && mark === 'content' ? `1. ${text}` : text);
  return (
    <Svg w={440} h={300} label="คำตอบ tool_calls: finish_reason, content null, id, function.name, function.arguments">
      <T x={24} y={26} anchor="start" mono fill={MUTED}>choices[0].message</T>
      <T x={24} y={58} anchor="start" mono>finish_reason: tool_calls</T>
      {lit ? <SketchRect seedKey={`sl/lit/${highlight}`} x={lit.x} y={lit.y} w={lit.w} h={24} rounded stroke={litColour} strokeWidth={2.2} fill={litColour} /> : null}
      {lit && danger ? (
        <>
          <SketchLine seedKey={`sl/x1/${danger}`} x1={lit.x + lit.w - 26} y1={lit.y + 5} x2={lit.x + lit.w - 10} y2={lit.y + 19} stroke={bad} strokeWidth={2.4} />
          <SketchLine seedKey={`sl/x2/${danger}`} x1={lit.x + lit.w - 10} y1={lit.y + 5} x2={lit.x + lit.w - 26} y2={lit.y + 19} stroke={bad} strokeWidth={2.4} />
        </>
      ) : null}
      <T x={24} y={86} anchor="start" mono>{n('content', 'content: null')}</T>
      <SketchRect seedKey="sl/slip" x={24} y={104} w={392} h={174} rounded stroke={INK} strokeWidth={1.8} />
      <T x={40} y={126} anchor="start" mono fill={MUTED}>tool_calls[0]</T>
      <T x={40} y={152} anchor="start" mono>{n('id', 'id: call_d9fd7a3d…')}</T>
      <T x={40} y={178} anchor="start" mono>function: {'{'}</T>
      <T x={56} y={204} anchor="start" mono>{n('name', "name: 'get_weather'")}</T>
      <T x={56} y={230} anchor="start" mono>{n('arguments', "arguments: '{\"location\": …}'")}</T>
      <T x={40} y={256} anchor="start" mono>{'}'}</T>
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Unwrap: arguments is a string. JSON.parse makes it an object, zod checks it.

export function Unwrap({ step, wrong = false }: { step: 'raw' | 'parse' | 'check'; wrong?: boolean }) {
  const danger = roleColour('danger');
  const ok = roleColour('success');
  return (
    <Svg w={440} h={300} label="arguments เป็นสตริง JSON, JSON.parse ได้ object, zod ตรวจผ่าน schema">
      <SketchRect seedKey="uw/raw" x={24} y={24} w={392} h={76} rounded stroke={INK} strokeWidth={1.8} />
      <T x={40} y={52} anchor="start" mono>{"'{\"location\":\"กรุงเทพฯ\","}</T>
      <T x={40} y={78} anchor="start" mono>{`"unit":"celsius"}'`}</T>
      <T x={24} y={118} anchor="start" mono fill={MUTED}>typeof: string</T>
      {wrong ? <T x={24} y={150} anchor="start" mono fill={danger}>arguments.location → undefined</T> : null}
      {step !== 'raw' ? (
        <>
          <SketchArrow seedKey="uw/parse" x1={220} y1={128} x2={220} y2={152} stroke={INK} strokeWidth={1.8} />
          <T x={232} y={140} anchor="start" mono>JSON.parse</T>
          <SketchRect seedKey="uw/obj" x={24} y={158} w={392} h={78} rounded stroke={INK} strokeWidth={1.8} />
          <T x={40} y={186} anchor="start" mono>{"{ location: 'กรุงเทพฯ',"}</T>
          <T x={40} y={212} anchor="start" mono>{"  unit: 'celsius' }"}</T>
        </>
      ) : null}
      {step === 'check' ? (
        <>
          <SketchRect seedKey="uw/ok" x={24} y={252} w={392} h={44} rounded stroke={ok} strokeWidth={2.4} fill={ok} />
          <SketchEllipse seedKey="uw/tick" cx={48} cy={274} w={26} h={26} stroke={ok} strokeWidth={2.2} fill={ok} fillStyle="solid" fillOpacity={1} />
          <T x={48} y={274} fill="#ffffff" weight={700}>✓</T>
          <T x={72} y={274} anchor="start">ผ่าน weatherArgsSchema</T>
        </>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Who: tool_choice decides whether the model may ask, must ask, or may not ask at all.

const CHOICES: { value: string; meaning: string; lines?: string[] }[] = [
  { value: '"auto"', meaning: 'โมเดลเลือกเอง' },
  { value: '"none"', meaning: 'ห้ามขอ tool' },
  { value: '"required"', meaning: 'ต้องขออย่างน้อย 1' },
  { value: '', meaning: 'บังคับ get_weather', lines: ['{type: "function",', '"function": {…}}'] },
];

export function Who({ step }: { step: 'auto' | 'all' }) {
  const accent = roleColour('accent');
  if (step === 'auto') {
    return (
      <Svg w={440} h={300} label="auto: โมเดลเลือกได้ระหว่างตอบเองกับขอ tool">
        <SketchRect seedKey="wh/auto" x={110} y={20} w={220} h={52} rounded stroke={accent} strokeWidth={2.8} fill={accent} />
        <T x={220} y={46} mono weight={700}>tool_choice: "auto"</T>
        <SketchArrow seedKey="wh/l" x1={170} y1={76} x2={111} y2={124} stroke={INK} strokeWidth={1.8} />
        <SketchArrow seedKey="wh/r" x1={270} y1={76} x2={329} y2={124} stroke={INK} strokeWidth={1.8} />
        <SketchRect seedKey="wh/answer" x={16} y={128} w={190} h={80} rounded stroke={INK} />
        <T x={111} y={156}>ตอบเอง</T>
        <T x={111} y={184} mono fill={MUTED}>content</T>
        <SketchRect seedKey="wh/slip" x={234} y={128} w={190} h={80} rounded stroke={INK} />
        <T x={329} y={156}>ขอ tool</T>
        <T x={329} y={184} mono fill={MUTED}>tool_calls</T>
      </Svg>
    );
  }
  return (
    <Svg w={440} h={300} label="tool_choice สี่ค่า: auto, none, required และ object ที่ระบุชื่อ tool">
      {CHOICES.map((choice, index) => {
        const y = index < 3 ? 20 + index * 56 : 188;
        const h = index < 3 ? 44 : 64;
        return (
          <g key={choice.meaning}>
            <SketchRect seedKey={`wh/row/${index}`} x={24} y={y} w={200} h={h} rounded stroke={MUTED} strokeWidth={1.4} />
            {choice.lines ? (
              choice.lines.map((line, i) => (
                <T key={line} x={40} y={y + 22 + i * 26} anchor="start" mono>{line}</T>
              ))
            ) : (
              <T x={124} y={y + h / 2} mono weight={700}>{choice.value}</T>
            )}
            <T x={248} y={y + h / 2} anchor="start">{choice.meaning}</T>
          </g>
        );
      })}
    </Svg>
  );
}
