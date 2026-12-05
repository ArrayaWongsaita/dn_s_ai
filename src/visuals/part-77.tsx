// Part 77's drawings: our shop front (the HTTP server between the caller and the kitchen),
// the SSE wire with its frames, the three gates in front of the counter, and the line that
// gets cut when nobody waits. Every label is a drawing label; the sentence stays in the slide.
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchPath, SketchRect, roleColour } from '../components';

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

type Tone = 'plain' | 'lit' | 'wrong' | 'ghost';
const strokeOf = (tone: Tone) => (tone === 'lit' ? roleColour('accent') : tone === 'wrong' ? roleColour('danger') : tone === 'ghost' ? MUTED : INK);
const widthOf = (tone: Tone) => (tone === 'lit' || tone === 'wrong' ? 2.8 : 1.6);

function Box(props: {
  seed: string;
  x: number;
  y: number;
  w: number;
  h: number;
  lines: ReactNode[];
  tone?: Tone;
  mono?: boolean;
  dashed?: boolean;
  size?: number;
}) {
  const { seed, x, y, w, h, lines, tone = 'plain', mono, dashed, size = 18 } = props;
  const centre = y + h / 2;
  const gap = size * 1.7;
  const first = centre - ((lines.length - 1) * gap) / 2;
  return (
    <g>
      <SketchRect
        seedKey={seed}
        x={x}
        y={y}
        w={w}
        h={h}
        rounded
        stroke={strokeOf(tone)}
        strokeWidth={widthOf(tone)}
        fill={tone === 'lit' ? roleColour('accent') : tone === 'wrong' ? roleColour('danger') : undefined}
        dashed={dashed || tone === 'ghost'}
      />
      {lines.map((line, index) => (
        <T key={index} x={x + w / 2} y={first + index * gap} mono={mono} size={size} fill={tone === 'wrong' ? roleColour('danger') : tone === 'ghost' ? MUTED : INK} weight={tone === 'lit' || tone === 'wrong' ? 600 : undefined}>
          {line}
        </T>
      ))}
    </g>
  );
}

function Pill(props: { seed: string; x: number; y: number; w: number; h: number; label: ReactNode; tone: Tone; mono?: boolean; size?: number }) {
  const { seed, x, y, w, h, label, tone, mono, size = 17 } = props;
  return (
    <g>
      <SketchRect
        seedKey={seed}
        x={x}
        y={y}
        w={w}
        h={h}
        rounded
        stroke={strokeOf(tone)}
        strokeWidth={widthOf(tone)}
        fill={tone === 'lit' ? roleColour('accent') : tone === 'wrong' ? roleColour('danger') : undefined}
      />
      <T x={x + w / 2} y={y + h / 2} size={size} mono={mono} weight={600} fill={tone === 'wrong' ? roleColour('danger') : INK}>
        {label}
      </T>
    </g>
  );
}

// ---------------------------------------------------------------------------------------------
// HttpShop: the caller on the left, our server in the middle, the kitchen on the right.

export type ShopStep = 'before' | 'counter' | 'route' | 'status';
export type ShopMark = 'request' | 'server' | 'route' | 'response';

export function HttpShop({ step, highlight }: { step: ShopStep; highlight?: ShopMark }) {
  if (step === 'before') {
    return (
      <svg className="rs-figure" viewBox="0 0 480 330" role="img" aria-label="โค้ดของเราส่งใบสั่งไปที่ครัว llm แล้วได้คำตอบกลับมา" fontFamily="var(--rs-font)">
        <Box seed="shop/before-client" x={12} y={118} w={118} h={78} lines={['โค้ดของเรา']} />
        <Box seed="shop/before-kitchen" x={350} y={118} w={118} h={78} lines={['ครัว llm']} />
        <SketchArrow seedKey="shop/before-req" x1={132} y1={140} x2={348} y2={140} stroke={INK} strokeWidth={1.7} />
        <SketchArrow seedKey="shop/before-res" x1={348} y1={172} x2={132} y2={172} stroke={INK} strokeWidth={1.7} />
        <T x={240} y={122} size={18} fill={MUTED}>ใบสั่ง</T>
        <T x={240} y={190} size={18} fill={MUTED}>คำตอบ</T>
      </svg>
    );
  }
  const lit = (mark: ShopMark) => (highlight === mark ? 'lit' : 'plain') as Tone;
  const serverTone = lit('server');
  const routeTone = highlight === 'route' ? 'lit' : 'plain';
  const requestTone = lit('request');
  const responseTone = lit('response');
  return (
    <svg className="rs-figure" viewBox="0 0 480 330" role="img" aria-label="แอปอื่นส่ง request ไปที่เซิร์ฟเวอร์เรา ซึ่งไปสั่งครัว llm แล้วส่ง response กลับ" fontFamily="var(--rs-font)">
      <Box seed="shop/client" x={12} y={118} w={118} h={78} lines={['แอปอื่น', 'ลูกค้า']} />
      <Box seed="shop/kitchen" x={350} y={118} w={118} h={78} lines={['ครัว', 'llm']} />
      <Box
        seed="shop/server"
        x={168}
        y={100}
        w={144}
        h={114}
        lines={step === 'route' ? ['เซิร์ฟเวอร์เรา', 'POST /chat', 'GET /health'] : ['เซิร์ฟเวอร์เรา', 'POST /chat']}
        tone={serverTone}
        size={18}
      />

      <SketchArrow seedKey="shop/req-a" x1={132} y1={130} x2={166} y2={130} stroke={requestTone === 'lit' ? roleColour('accent') : INK} strokeWidth={requestTone === 'lit' ? 2.6 : 1.7} />
      <SketchArrow seedKey="shop/req-b" x1={314} y1={130} x2={348} y2={130} stroke={requestTone === 'lit' ? roleColour('accent') : INK} strokeWidth={requestTone === 'lit' ? 2.6 : 1.7} />
      <SketchArrow seedKey="shop/res-a" x1={348} y1={188} x2={314} y2={188} stroke={responseTone === 'lit' ? roleColour('accent') : INK} strokeWidth={responseTone === 'lit' ? 2.6 : 1.7} />
      <SketchArrow seedKey="shop/res-b" x1={166} y1={188} x2={132} y2={188} stroke={responseTone === 'lit' ? roleColour('accent') : INK} strokeWidth={responseTone === 'lit' ? 2.6 : 1.7} />

      <T x={149} y={110} size={18} fill={requestTone === 'lit' ? roleColour('accent') : MUTED} weight={requestTone === 'lit' ? 600 : undefined}>
        req
      </T>
      {step === 'status' ? (
        <g>
          <Pill seed="shop/200" x={186} y={234} w={54} h={28} label="200" tone="plain" mono />
          <Pill seed="shop/400" x={252} y={234} w={54} h={28} label="400" tone="wrong" mono />
        </g>
      ) : (
        <T x={149} y={226} size={18} fill={responseTone === 'lit' ? roleColour('accent') : MUTED} weight={responseTone === 'lit' ? 600 : undefined}>
          res
        </T>
      )}

      {step === 'route' ? (
        <Pill seed="shop/route-tag" x={186} y={66} w={108} h={26} label="route" tone={routeTone} />
      ) : null}
    </svg>
  );
}

// ---------------------------------------------------------------------------------------------
// SseWire: the kitchen produces, our server writes frames, the caller reads them.

export type WireStep = 'stream' | 'headers' | 'frame' | 'done';
export type WireMark = 'stream' | 'headers' | 'frame' | 'done';

export function SseWire({ step, highlight, wrong = false }: { step: WireStep; highlight?: WireMark; wrong?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const lit = (mark: WireMark) => highlight === mark;
  return (
    <svg className="rs-figure" viewBox="0 0 480 330" role="img" aria-label="ครัว llm ส่งท่อนคำตอบให้เซิร์ฟเวอร์เราเขียนเป็นเฟรม SSE ลงสายไปยังแอปอื่น" fontFamily="var(--rs-font)">
      <Box seed="wire/kitchen" x={24} y={16} w={150} h={56} lines={['ครัว llm']} size={17} />
      <Box seed="wire/server" x={24} y={136} w={150} h={56} lines={['เซิร์ฟเวอร์เรา']} size={17} tone={lit('stream') || lit('frame') ? 'lit' : 'plain'} />
      <Box seed="wire/client" x={24} y={256} w={150} h={56} lines={['แอปอื่น']} size={17} />

      <SketchArrow seedKey="wire/down-a" x1={99} y1={74} x2={99} y2={134} stroke={lit('stream') ? accent : INK} strokeWidth={lit('stream') ? 2.6 : 1.7} />
      <SketchArrow seedKey="wire/down-b" x1={99} y1={194} x2={99} y2={254} stroke={lit('stream') ? accent : INK} strokeWidth={lit('stream') ? 2.6 : 1.7} />
      <T x={110} y={104} anchor="start" size={17} mono fill={MUTED}>
        stream
      </T>
      <T x={110} y={224} anchor="start" size={17} mono fill={MUTED}>
        res.write
      </T>

      {step === 'headers' ? (
        <g>
          <T x={331} y={18} size={17} fill={MUTED} weight={600}>
            Content-Type
          </T>
          <Pill seed="wire/header-tag" x={206} y={28} w={250} h={56} label="text/event-stream" tone={lit('headers') ? 'lit' : 'plain'} mono size={18} />
          <T x={331} y={104} size={18} fill={lit('headers') ? accent : MUTED} weight={lit('headers') ? 600 : undefined}>
            flushHeaders()
          </T>
        </g>
      ) : null}

      {step === 'frame' ? (
        <g>
          <SketchRect seedKey="wire/frame-card" x={206} y={64} w={250} h={150} rounded stroke={wrong ? danger : lit('frame') ? accent : INK} strokeWidth={wrong || lit('frame') ? 2.8 : 1.6} />
          <T x={220} y={94} anchor="start" size={17} mono fill={lit('frame') ? accent : INK} weight={600}>
            data:
          </T>
          <T x={285} y={94} anchor="start" size={18} fill={MUTED}>
            ชื่อช่อง
          </T>
          <T x={220} y={132} anchor="start" size={18} mono>
            {'{"text":"หนึ่ง"}'}
          </T>
          <T x={392} y={132} anchor="start" size={17} fill={MUTED}>
            ค่า
          </T>
          <T x={220} y={174} anchor="start" size={18} mono fill={wrong ? danger : accent} weight={700}>
            {wrong ? '\\n' : '\\n\\n'}
          </T>
          <T x={285} y={174} anchor="start" size={18} fill={wrong ? danger : MUTED} weight={wrong ? 600 : undefined}>
            {wrong ? 'ขาดอีกบรรทัด' : 'จบ event'}
          </T>
        </g>
      ) : null}

      {step === 'stream' || step === 'done' ? (
        <g>
          <T x={331} y={40} size={18} fill={MUTED} weight={600}>
            เฟรมบนสาย
          </T>
          {[0, 1].map((index) => (
            <Pill
              key={index}
              seed={`wire/frame-${index}`}
              x={206}
              y={58 + index * 52}
              w={250}
              h={38}
              label={`data: {"text":"${index === 0 ? 'หนึ่ง' : 'สอง'}"}`}
              tone={lit('stream') ? 'lit' : 'plain'}
              mono
              size={18}
            />
          ))}
          {step === 'done' ? (
            <>
              <Pill seed="wire/done" x={206} y={162} w={250} h={38} label="data: [DONE]" tone={lit('done') ? 'lit' : 'plain'} mono size={18} />
              <Pill seed="wire/end" x={206} y={214} w={250} h={34} label="res.end()" tone={lit('done') ? 'lit' : 'plain'} mono size={18} />
            </>
          ) : null}
          <SketchLine seedKey="wire/bracket" x1={198} y1={58} x2={198} y2={step === 'done' ? 248 : 196} stroke={INK} strokeWidth={1.4} />
          <SketchLine seedKey="wire/tick-a" x1={198} y1={77} x2={206} y2={77} stroke={INK} strokeWidth={1.4} />
          <SketchLine seedKey="wire/tick-b" x1={198} y1={129} x2={206} y2={129} stroke={INK} strokeWidth={1.4} />
          {step === 'done' ? <SketchLine seedKey="wire/tick-c" x1={198} y1={181} x2={206} y2={181} stroke={INK} strokeWidth={1.4} /> : null}
          <SketchLine seedKey="wire/join" x1={174} y1={164} x2={198} y2={164} stroke={INK} strokeWidth={1.4} />
        </g>
      ) : null}
    </svg>
  );
}

// ---------------------------------------------------------------------------------------------
// DoorGates: three checkpoints between the caller and the counter.

export type GateStep = 'all' | 'body' | 'auth' | 'rate' | 'next';
export type GateMark = 'flow' | 'body' | 'auth' | 'rate' | 'next';

const GATES = [
  { id: 'body', label: 'body ≤ 16kb', code: '413' },
  { id: 'auth', label: 'กุญแจ Bearer', code: '401' },
  { id: 'rate', label: 'โควตา 1/นาที', code: '429' },
] as const;

export function DoorGates({ step, highlight, wrong = false }: { step: GateStep; highlight?: GateMark; wrong?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  return (
    <svg className="rs-figure" viewBox="0 0 480 330" role="img" aria-label="แอปอื่นผ่านสามด่าน คือขนาด body กุญแจ Bearer และโควตา แล้วจึงถึงเซิร์ฟเวอร์เรา" fontFamily="var(--rs-font)">
      <Box seed="gate/client" x={150} y={10} w={180} h={50} lines={['แอปอื่น']} size={17} />
      <Box seed="gate/server" x={150} y={270} w={180} h={50} lines={['เซิร์ฟเวอร์เรา']} size={17} tone={highlight === 'flow' || highlight === 'next' ? 'lit' : 'plain'} />

      {GATES.map((gate, index) => {
        const y = 78 + index * 58;
        const isLit = highlight === gate.id || (highlight === 'flow' && !wrong);
        const isWrong = wrong && gate.id === 'auth';
        return (
          <g key={gate.id}>
            <SketchRect
              seedKey={`gate/${gate.id}`}
              x={70}
              y={y}
              w={340}
              h={48}
              rounded
              stroke={isWrong ? danger : isLit ? accent : INK}
              strokeWidth={isWrong || isLit ? 2.8 : 1.6}
              fill={isWrong ? danger : isLit ? accent : undefined}
            />
            <T x={86} y={y + 24} anchor="start" size={18} fill={isWrong ? danger : INK} weight={isWrong || isLit ? 600 : undefined}>
              {gate.label}
            </T>
            <Pill seed={`gate/code/${gate.id}`} x={358} y={y + 10} w={40} h={28} label={gate.code} tone={isWrong ? 'wrong' : 'plain'} mono size={17} />
          </g>
        );
      })}

      <SketchArrow seedKey="gate/a" x1={240} y1={60} x2={240} y2={76} stroke={highlight === 'flow' || highlight === 'next' ? accent : INK} strokeWidth={highlight === 'flow' || highlight === 'next' ? 2.6 : 1.7} />
      <SketchArrow seedKey="gate/b" x1={240} y1={126} x2={240} y2={134} stroke={highlight === 'flow' || highlight === 'next' ? accent : INK} strokeWidth={highlight === 'flow' || highlight === 'next' ? 2.6 : 1.7} />
      <SketchArrow seedKey="gate/c" x1={240} y1={184} x2={240} y2={192} stroke={highlight === 'flow' || highlight === 'next' ? accent : INK} strokeWidth={highlight === 'flow' || highlight === 'next' ? 2.6 : 1.7} />
      <SketchArrow seedKey="gate/d" x1={240} y1={242} x2={240} y2={268} stroke={highlight === 'flow' || highlight === 'next' ? accent : INK} strokeWidth={highlight === 'flow' || highlight === 'next' ? 2.6 : 1.7} />

      {wrong ? (
        <SketchPath seedKey="gate/bypass" d="M410 160 L 444 160 L 444 295 L 332 295" stroke={danger} strokeWidth={2.4} dashed />
      ) : null}

      {step === 'next' && !wrong ? (
        <T x={252} y={256} anchor="start" size={18} fill={accent} weight={600}>
          next()
        </T>
      ) : null}
    </svg>
  );
}

// ---------------------------------------------------------------------------------------------
// CutLine: the caller can leave, a timer can run out, and the generation has to stop.

export type CutStep = 'why' | 'switch' | 'timer' | 'close' | 'error';
export type CutMark = 'switch' | 'timer' | 'close' | 'error';

function Clock({ x, y, label, tone = 'plain' }: { x: number; y: number; label?: string; tone?: Tone }) {
  const stroke = strokeOf(tone);
  return (
    <g>
      <SketchEllipse seedKey={`clock/${x}/${y}`} cx={x} cy={y} w={34} h={34} stroke={stroke} strokeWidth={tone === 'plain' ? 1.6 : 2.6} />
      <SketchLine seedKey={`clock/h1/${x}/${y}`} x1={x} y1={y} x2={x} y2={y - 9} stroke={stroke} strokeWidth={2} />
      <SketchLine seedKey={`clock/h2/${x}/${y}`} x1={x} y1={y} x2={x + 8} y2={y + 4} stroke={stroke} strokeWidth={2} />
      {label ? (
        <T x={x} y={y + 27} size={18} fill={tone === 'wrong' ? roleColour('danger') : MUTED} weight={600}>
          {label}
        </T>
      ) : null}
    </g>
  );
}

function Switch({ x, y, tone = 'plain' }: { x: number; y: number; tone?: Tone }) {
  const stroke = strokeOf(tone);
  return (
    <g>
      <SketchRect seedKey={`switch/${x}/${y}`} x={x} y={y} w={46} h={22} rounded stroke={stroke} strokeWidth={tone === 'plain' ? 1.6 : 2.6} />
      <SketchEllipse seedKey={`switch/knob/${x}/${y}`} cx={x + (tone === 'lit' ? 34 : 12)} cy={y + 11} w={14} h={14} stroke={stroke} strokeWidth={1.6} fill={tone === 'lit' ? roleColour('accent') : undefined} />
    </g>
  );
}

export function CutLine({ step, highlight, wrong = false }: { step: CutStep; highlight?: CutMark; wrong?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const clientTone: Tone = step === 'why' || (step === 'close' && wrong) ? 'wrong' : 'plain';
  const clientDashed = step === 'why' || (step === 'close' && wrong);
  return (
    <svg className="rs-figure" viewBox="0 0 480 330" role="img" aria-label="แอปอื่น เซิร์ฟเวอร์เรา และครัว llm พร้อมสวิตช์หยุด นาฬิกา และสัญญาณลูกค้าจากไป" fontFamily="var(--rs-font)">
      <Box seed="cut/client" x={12} y={118} w={118} h={78} lines={step === 'why' || (step === 'close' && wrong) ? ['แอปอื่น', 'จากไป'] : ['แอปอื่น', 'ลูกค้า']} tone={clientTone} dashed={clientDashed} />
      <Box seed="cut/kitchen" x={350} y={118} w={118} h={78} lines={step === 'close' && wrong ? ['ครัว', 'ผลิตต่อ'] : ['ครัว', 'llm']} tone={step === 'close' && wrong ? 'wrong' : 'plain'} />
      <Box seed="cut/server" x={168} y={100} w={144} h={114} lines={['เซิร์ฟเวอร์เรา', 'POST /chat']} tone={highlight === 'switch' || highlight === 'error' ? 'lit' : 'plain'} size={18} />

      <SketchArrow seedKey="cut/req-a" x1={132} y1={130} x2={166} y2={130} stroke={INK} strokeWidth={1.7} />
      <SketchArrow seedKey="cut/req-b" x1={314} y1={130} x2={348} y2={130} stroke={INK} strokeWidth={1.7} />
      <SketchArrow seedKey="cut/res-a" x1={348} y1={188} x2={314} y2={188} stroke={INK} strokeWidth={1.7} />
      <SketchArrow seedKey="cut/res-b" x1={166} y1={188} x2={132} y2={188} stroke={INK} strokeWidth={1.7} />

      {step === 'why' ? (
        <g>
          <Clock x={240} y={58} label="30s" />
          <Pill seed="cut/close-tag" x={20} y={206} w={70} h={26} label="close" tone="wrong" mono />
        </g>
      ) : null}

      {step === 'switch' ? (
        <g>
          <Switch x={222} y={192} tone={highlight === 'switch' ? 'lit' : 'plain'} />
          <SketchArrow seedKey="cut/abort" x1={312} y1={158} x2={348} y2={158} stroke={accent} strokeWidth={2.4} dashed />
          <T x={240} y={230} size={18} fill={MUTED}>
            AbortController
          </T>
        </g>
      ) : null}

      {step === 'timer' ? (
        <g>
          <Clock x={240} y={58} label="30s" tone={highlight === 'timer' ? 'lit' : 'plain'} />
          <T x={240} y={28} size={17} mono fill={highlight === 'timer' ? accent : MUTED}>
            REQUEST_TIMEOUT_MS
          </T>
          <Switch x={222} y={192} tone={highlight === 'timer' ? 'lit' : 'plain'} />
        </g>
      ) : null}

      {step === 'close' ? (
        <g>
          <Pill seed="cut/close-event" x={20} y={206} w={70} h={26} label="close" tone={wrong ? 'wrong' : highlight === 'close' ? 'lit' : 'plain'} mono />
          <T x={240} y={230} size={18} fill={wrong ? danger : MUTED} weight={wrong ? 600 : undefined}>
            {wrong ? 'ครัวยังผลิตต่อ' : 'ถ้ายังไม่จบ → abort'}
          </T>
          {wrong ? (
            <g>
              <SketchLine seedKey="cut/scissor-1" x1={146} y1={178} x2={158} y2={198} stroke={danger} strokeWidth={2.4} />
              <SketchLine seedKey="cut/scissor-2" x1={146} y1={198} x2={158} y2={178} stroke={danger} strokeWidth={2.4} />
              <SketchArrow seedKey="cut/still" x1={312} y1={158} x2={348} y2={158} stroke={danger} strokeWidth={2.4} dashed />
              
            </g>
          ) : null}
        </g>
      ) : null}

      {step === 'error' ? (
        <g>
          <Pill seed="cut/error-card" x={196} y={232} w={250} h={36} label={wrong ? 'ไม่มี res.end' : 'data: {"error":"…"}'} tone={wrong ? 'wrong' : 'plain'} mono size={18} />
          <T x={240} y={290} size={18} mono fill={wrong ? danger : MUTED} weight={wrong ? 600 : undefined}>
            {wrong ? 'timer ยังไม่ถูก clear' : 'finally: clearTimeout + res.end()'}
          </T>
          {wrong ? <Clock x={240} y={58} label="30s" tone="wrong" /> : null}
        </g>
      ) : null}
    </svg>
  );
}

// ---------------------------------------------------------------------------------------------
// A vertical stack of the parts named in a parts intro (a row of four is too small on a phone).

export function Stack({ steps, highlight, mono = false }: { steps: string[]; highlight?: number; mono?: boolean }) {
  const W = 360;
  const BOX = 44;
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
            <SketchRect seedKey={`stack/${index}`} x={40} y={y} w={W - 80} h={BOX} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.8 : 1.6} fill={lit ? accent : undefined} />
            <T x={W / 2} y={y + BOX / 2} mono={mono} weight={lit ? 600 : undefined}>
              {step}
            </T>
            {index < steps.length - 1 ? <SketchArrow seedKey={`stack/a/${index}`} x1={W / 2} y1={y + BOX + 2} x2={W / 2} y2={y + BOX + GAP - 2} stroke={INK} strokeWidth={1.7} /> : null}
          </g>
        );
      })}
    </svg>
  );
}
