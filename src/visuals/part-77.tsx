// Part 77's drawings: the shop front (callers, our server, the kitchen), the request's way in,
// the SSE wire and one of its events, the three gates, and the line that gets cut when nobody waits.
// Every label names a thing; the sentence stays in the slide.
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#5f5f5f';
const ACCENT = roleColour('accent');
const DANGER = roleColour('danger');
const SUCCESS = roleColour('success');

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
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight, mono } = props;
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

function Svg({ label, height = 330, children }: { label: string; height?: number; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox={`0 0 460 ${height}`} role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

type Tone = 'plain' | 'lit' | 'wrong' | 'ghost';
const strokeOf = (tone: Tone) => (tone === 'lit' ? ACCENT : tone === 'wrong' ? DANGER : tone === 'ghost' ? MUTED : INK);
const widthOf = (tone: Tone) => (tone === 'lit' || tone === 'wrong' ? 2.7 : 1.6);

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
  const { seed, x, y, w, h, lines, tone = 'plain', mono, dashed, size = 17 } = props;
  const gap = size * 1.9;
  const first = y + h / 2 - ((lines.length - 1) * gap) / 2;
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
        fill={tone === 'lit' ? ACCENT : tone === 'wrong' ? DANGER : undefined}
        dashed={dashed || tone === 'ghost'}
      />
      {lines.map((line, index) => (
        <T
          key={index}
          x={x + w / 2}
          y={first + index * gap}
          mono={mono}
          size={size}
          fill={tone === 'wrong' ? DANGER : tone === 'ghost' ? MUTED : INK}
          weight={tone === 'lit' || tone === 'wrong' ? 600 : undefined}
        >
          {line}
        </T>
      ))}
    </g>
  );
}

function Pill(props: {
  seed: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: ReactNode;
  tone?: Tone;
  mono?: boolean;
  size?: number;
  fill?: string;
  fillOpacity?: number;
}) {
  const { seed, x, y, w, h, label, tone = 'plain', mono, size = 16, fill, fillOpacity } = props;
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
        fill={fill ?? (tone === 'lit' ? ACCENT : tone === 'wrong' ? DANGER : undefined)}
        fillOpacity={fillOpacity}
      />
      <T x={x + w / 2} y={y + h / 2} size={size} mono={mono} weight={600} fill={tone === 'wrong' ? DANGER : INK}>
        {label}
      </T>
    </g>
  );
}

// ---------------------------------------------------------------------------------------------
// BeforeShop: the older picture, code on the left and the kitchen on the right.

export function BeforeShop() {
  return (
    <Svg label="โค้ดของเราส่ง request ไปที่ครัว llm แล้วรอ response กลับมา" height={250}>
      <Box seed="before/client" x={20} y={90} w={150} h={70} lines={['โค้ดของเรา']} size={18} />
      <Box seed="before/kitchen" x={290} y={90} w={150} h={70} lines={['ครัว llm']} size={18} />
      <SketchArrow seedKey="before/req" x1={172} y1={112} x2={288} y2={112} stroke={INK} strokeWidth={1.7} />
      <SketchArrow seedKey="before/res" x1={288} y1={138} x2={172} y2={138} stroke={INK} strokeWidth={1.7} />
      <T x={230} y={94} size={16} mono fill={MUTED}>
        request
      </T>
      <T x={230} y={156} size={16} mono fill={MUTED}>
        response
      </T>
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// ShopMap: another app on the left, our server in the middle, the kitchen on the right.

export type ShopMark = 'caller' | 'server' | 'kitchen' | 'request' | 'response';

export function ShopMap({ highlight, listen = false }: { highlight?: ShopMark; listen?: boolean }) {
  const caller = highlight === 'caller' ? 'lit' : 'plain';
  const server = highlight === 'server' ? 'lit' : 'plain';
  const kitchen = highlight === 'kitchen' ? 'lit' : 'plain';
  const request = highlight === 'request';
  const response = highlight === 'response';
  const reqStroke = request ? ACCENT : INK;
  const resStroke = response ? ACCENT : INK;
  const reqWidth = request ? 2.6 : 1.7;
  const resWidth = response ? 2.6 : 1.7;
  return (
    <Svg label="แอปอื่นส่ง request เข้าเซิร์ฟเวอร์เรา ซึ่งไปสั่งครัว llm แล้วส่ง response กลับ">
      <Box seed="shop/caller" x={0} y={126} w={100} h={72} lines={['แอปอื่น']} tone={caller} />
      <Box seed="shop/server" x={180} y={100} w={100} h={124} lines={['เซิร์ฟเวอร์', 'ของเรา']} tone={server} size={16} />
      <Box seed="shop/kitchen" x={360} y={126} w={100} h={72} lines={['ครัว llm']} tone={kitchen} />

      <SketchArrow seedKey="shop/req-a" x1={102} y1={142} x2={178} y2={142} stroke={reqStroke} strokeWidth={reqWidth} />
      <SketchArrow seedKey="shop/req-b" x1={282} y1={142} x2={358} y2={142} stroke={reqStroke} strokeWidth={reqWidth} />
      <SketchArrow seedKey="shop/res-a" x1={358} y1={176} x2={282} y2={176} stroke={resStroke} strokeWidth={resWidth} />
      <SketchArrow seedKey="shop/res-b" x1={178} y1={176} x2={102} y2={176} stroke={resStroke} strokeWidth={resWidth} />

      <T x={140} y={112} size={16} mono fill={request ? ACCENT : MUTED} weight={request ? 600 : undefined}>
        request
      </T>
      <T x={320} y={112} size={16} mono fill={request ? ACCENT : MUTED} weight={request ? 600 : undefined}>
        request
      </T>
      <T x={140} y={210} size={16} mono fill={response ? ACCENT : MUTED} weight={response ? 600 : undefined}>
        response
      </T>
      <T x={320} y={210} size={16} mono fill={response ? ACCENT : MUTED} weight={response ? 600 : undefined}>
        stream
      </T>

      {listen ? <Pill seed="shop/listen" x={176} y={238} w={108} h={30} label="app.listen" mono size={16} /> : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// RouteBoard: the server's two routes, each a method + a path with a handler behind it.

export function RouteBoard({ highlight = 'chat' }: { highlight?: 'chat' | 'health' | 'both' }) {
  const chat = highlight === 'chat' || highlight === 'both' ? 'lit' : 'plain';
  const health = highlight === 'health' || highlight === 'both' ? 'lit' : 'plain';
  return (
    <Svg label="เซิร์ฟเวอร์เรามีสอง route: POST /chat กับ GET /health แต่ละ route มี handler ของตัวเอง">
      <Box seed="route/caller" x={150} y={10} w={160} h={42} lines={['แอปอื่น']} />
      <SketchArrow seedKey="route/in" x1={200} y1={52} x2={200} y2={78} stroke={INK} strokeWidth={1.7} />
      <T x={212} y={64} anchor="start" size={16} mono fill={MUTED}>
        request
      </T>

      <SketchRect seedKey="route/server" x={50} y={80} w={360} h={222} rounded stroke={INK} strokeWidth={1.7} />
      <T x={230} y={104} size={17} weight={700}>
        เซิร์ฟเวอร์เรา
      </T>

      <Pill seed="route/chat" x={74} y={128} w={196} h={42} label="POST /chat" tone={chat} mono size={17} />
      <T x={290} y={149} anchor="start" size={16} mono fill={chat === 'lit' ? ACCENT : MUTED} weight={chat === 'lit' ? 600 : undefined}>
        handler
      </T>

      <Pill seed="route/health" x={74} y={200} w={196} h={42} label="GET /health" tone={health} mono size={17} />
      <T x={290} y={221} anchor="start" size={16} mono fill={health === 'lit' ? ACCENT : MUTED} weight={health === 'lit' ? 600 : undefined}>
        handler
      </T>
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// JsonLetter: the JSON body, express.json() and the object it becomes.

export function JsonLetter({ wrong = false }: { wrong?: boolean }) {
  return (
    <Svg label="body ที่เป็น JSON ผ่าน express.json() แล้วกลายเป็น req.body ที่มีช่อง message">
      <Box
        seed="json/letter"
        x={12}
        y={48}
        w={252}
        h={126}
        lines={['Content-Type', 'application/json', '{"message":"สวัสดี"}']}
        mono
        size={16}
      />
      <SketchLine seedKey="json/divider" x1={24} y1={126} x2={252} y2={126} stroke={MUTED} strokeWidth={1.2} dashed />
      <SketchArrow seedKey="json/in" x1={266} y1={111} x2={282} y2={111} stroke={INK} strokeWidth={1.7} />
      <Pill seed="json/parser" x={284} y={86} w={170} h={50} label="express.json()" mono size={16} />
      <SketchArrow seedKey="json/down" x1={368} y1={138} x2={368} y2={180} stroke={INK} strokeWidth={1.7} />

      {wrong ? (
        <g>
          <Box seed="json/body" x={276} y={182} w={172} h={120} lines={['req.body', 'undefined']} tone="wrong" mono size={17} />
          <T x={200} y={300} size={16} mono fill={DANGER} weight={600}>
            ไม่มี Content-Type
          </T>
        </g>
      ) : (
        <Box seed="json/body" x={276} y={182} w={172} h={120} lines={['req.body', 'message:', '"สวัสดี"']} mono size={17} />
      )}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// ReplyCards: two responses, each with the status we chose.

export function ReplyCards({ highlight = 'both' }: { highlight?: 'ok' | 'bad' | 'both' }) {
  const ok = highlight === 'ok' || highlight === 'both';
  const bad = highlight === 'bad' || highlight === 'both';
  return (
    <Svg label="สอง response จากเซิร์ฟเวอร์เรา: res.json ตอบ 200 และ res.status(400).json ตอบ 400">
      <SketchRect
        seedKey="reply/ok"
        x={26}
        y={28}
        w={408}
        h={112}
        rounded
        stroke={ok ? SUCCESS : INK}
        strokeWidth={ok ? 2.7 : 1.6}
        fill={ok ? SUCCESS : undefined}
      />
      <T x={44} y={60} anchor="start" size={16} mono>
        {'res.json({ok:true})'}
      </T>
      <Pill seed="reply/200" x={44} y={92} w={58} h={30} label="200" mono fill={SUCCESS} fillOpacity={0.22} tone="plain" />
      <T x={118} y={107} anchor="start" size={16} mono>
        {'{"ok":true}'}
      </T>

      <SketchRect
        seedKey="reply/bad"
        x={26}
        y={186}
        w={408}
        h={112}
        rounded
        stroke={bad ? DANGER : INK}
        strokeWidth={bad ? 2.7 : 1.6}
        fill={bad ? DANGER : undefined}
      />
      <T x={44} y={218} anchor="start" size={16} mono>
        {'res.status(400).json({error})'}
      </T>
      <Pill seed="reply/400" x={44} y={250} w={58} h={30} label="400" mono tone="wrong" />
      <T x={118} y={265} anchor="start" size={16} mono fill={DANGER}>
        {'{"error":"…"}'}
      </T>
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Wire: kitchen above, our server in the middle, the caller below, events on the right.

export type WireStep = 'stream' | 'done';
export type WireMark = 'stream' | 'done';

export function Wire({ step = 'stream', highlight }: { step?: WireStep; highlight?: WireMark }) {
  const streamLit = highlight === 'stream';
  const doneLit = highlight === 'done';
  return (
    <Svg label="ครัว llm ส่ง stream ให้เซิร์ฟเวอร์เราเขียนเป็น event ลงสายไปยังแอปอื่น">
      <Box seed="wire/kitchen" x={14} y={12} w={164} h={50} lines={['ครัว llm']} />
      <Box seed="wire/server" x={14} y={134} w={164} h={58} lines={['เซิร์ฟเวอร์เรา']} tone={streamLit ? 'lit' : 'plain'} />
      <Box seed="wire/caller" x={14} y={262} w={164} h={50} lines={['แอปอื่น']} />

      <SketchArrow seedKey="wire/down-a" x1={96} y1={64} x2={96} y2={132} stroke={streamLit ? ACCENT : INK} strokeWidth={streamLit ? 2.6 : 1.7} />
      <SketchArrow seedKey="wire/down-b" x1={96} y1={194} x2={96} y2={260} stroke={streamLit ? ACCENT : INK} strokeWidth={streamLit ? 2.6 : 1.7} />
      <T x={108} y={98} anchor="start" size={16} mono fill={streamLit ? ACCENT : MUTED} weight={streamLit ? 600 : undefined}>
        stream
      </T>
      <T x={108} y={228} anchor="start" size={16} mono fill={streamLit ? ACCENT : MUTED} weight={streamLit ? 600 : undefined}>
        res.write
      </T>

      <T x={330} y={28} size={16} fill={MUTED} weight={600}>
        event บนสาย
      </T>
      <Pill seed="wire/e0" x={216} y={42} w={230} h={36} label={'data: {"text":"หนึ่ง"}'} mono size={16} />
      <Pill seed="wire/e1" x={216} y={84} w={230} h={36} label={'data: {"text":"สอง"}'} mono size={16} />

      {step === 'done' ? (
        <g>
          <Pill seed="wire/done" x={216} y={126} w={230} h={36} label="data: [DONE]" tone={doneLit ? 'lit' : 'plain'} mono size={16} />
          <Pill seed="wire/end" x={216} y={180} w={230} h={36} label="res.end()" tone={doneLit ? 'lit' : 'plain'} mono size={16} />
          <T x={330} y={238} size={16} fill={doneLit ? ACCENT : MUTED} weight={doneLit ? 600 : undefined}>
            {doneLit ? 'ปิดสาย' : 'จบสาย'}
          </T>
        </g>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// HeaderCard: the three headers that make the connection an event stream.

export function HeaderCard() {
  return (
    <Svg label="หัว response สามบรรทัด: Content-Type text/event-stream, Cache-Control no-cache, Connection keep-alive แล้ว flushHeaders">
      <T x={230} y={26} size={16} fill={MUTED} weight={600}>
        หัว response
      </T>
      <SketchRect seedKey="header/card" x={40} y={44} w={380} h={156} rounded stroke={ACCENT} strokeWidth={2.7} fill={ACCENT} />
      <T x={58} y={84} anchor="start" size={16} mono>
        Content-Type: text/event-stream
      </T>
      <T x={58} y={122} anchor="start" size={16} mono>
        Cache-Control: no-cache
      </T>
      <T x={58} y={160} anchor="start" size={16} mono>
        Connection: keep-alive
      </T>
      <SketchArrow seedKey="header/down" x1={230} y1={200} x2={230} y2={224} stroke={INK} strokeWidth={1.7} />
      <Pill seed="header/flush" x={140} y={226} w={180} h={44} label="flushHeaders()" tone="lit" mono size={17} />
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// EventCard: one event, and the blank line that ends it.

export function EventCard({ wrong = false }: { wrong?: boolean }) {
  return (
    <Svg label="หนึ่ง event: บรรทัด data: ตามด้วย JSON แล้วจบด้วยบรรทัดว่าง">
      <T x={230} y={26} size={17} weight={600}>
        หนึ่ง event
      </T>
      <SketchRect
        seedKey="event/card"
        x={30}
        y={44}
        w={400}
        h={190}
        rounded
        stroke={wrong ? DANGER : ACCENT}
        strokeWidth={2.7}
        fill={wrong ? DANGER : ACCENT}
      />
      <T x={52} y={102} anchor="start" size={17} mono fill={wrong ? DANGER : INK}>
        {'data: {"text":"หนึ่ง"}'}
      </T>
      <T x={52} y={162} anchor="start" size={18} mono fill={wrong ? DANGER : ACCENT} weight={700}>
        {wrong ? '\\n' : '\\n\\n'}
      </T>
      <T x={120} y={162} anchor="start" size={16} fill={wrong ? DANGER : MUTED} weight={wrong ? 600 : undefined}>
        {wrong ? 'ขาดอีกบรรทัด' : 'บรรทัดว่าง'}
      </T>
      {wrong ? (
        <T x={52} y={204} anchor="start" size={16} fill={DANGER} weight={600}>
          client ยังไม่จบ event
        </T>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Gates: three checkpoints between the caller and the counter.

export type GateStep = 'flow' | 'body' | 'auth' | 'rate';
export type GateMark = GateStep | 'wrong';

const GATES = [
  { id: 'body', label: 'body ≤ 16kb', code: '413' },
  { id: 'auth', label: 'token Bearer', code: '401' },
  { id: 'rate', label: 'โควตา 1/นาที', code: '429' },
] as const;

export function Gates({ highlight, wrong = false }: { highlight?: GateMark; wrong?: boolean }) {
  const flow = highlight === 'flow';
  return (
    <Svg label="แอปอื่นผ่านสามด่าน คือขนาด body, token Bearer และโควตา แล้วจึงถึงเซิร์ฟเวอร์เรา" height={340}>
      <Box seed="gates/caller" x={140} y={6} w={180} h={42} lines={['แอปอื่น']} />
      <Box seed="gates/server" x={140} y={272} w={180} h={42} lines={['เซิร์ฟเวอร์เรา']} tone={flow ? 'lit' : 'plain'} />

      {GATES.map((gate, index) => {
        const y = 64 + index * 58;
        const lit = flow || highlight === gate.id;
        const bad = wrong && gate.id === 'auth';
        return (
          <g key={gate.id}>
            <SketchRect
              seedKey={`gates/${gate.id}`}
              x={60}
              y={y}
              w={340}
              h={42}
              rounded
              stroke={bad ? DANGER : lit ? ACCENT : INK}
              strokeWidth={bad || lit ? 2.7 : 1.6}
              fill={bad ? DANGER : lit ? ACCENT : undefined}
            />
            <T x={76} y={y + 21} anchor="start" size={17} fill={bad ? DANGER : INK} weight={bad || lit ? 600 : undefined}>
              {gate.label}
            </T>
            <Pill seed={`gates/code/${gate.id}`} x={338} y={y + 8} w={44} h={26} label={gate.code} tone={bad ? 'wrong' : 'plain'} mono size={16} />
          </g>
        );
      })}

      {[
        [48, 62],
        [106, 120],
        [164, 178],
        [222, 270],
      ].map(([from, to], index) => {
        const leak = wrong && index >= 2;
        return (
          <SketchArrow
            key={index}
            seedKey={`gates/arrow/${index}`}
            x1={230}
            y1={from}
            x2={230}
            y2={to}
            stroke={leak ? DANGER : flow ? ACCENT : INK}
            strokeWidth={leak || flow ? 2.6 : 1.7}
            dashed={leak}
          />
        );
      })}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Cut: the caller can leave, a timer can run out, and the generation has to stop.

export type CutStep = 'why' | 'switch' | 'timer' | 'close' | 'error';

function Clock({ cx, cy, tone = 'plain' }: { cx: number; cy: number; tone?: Tone }) {
  const stroke = strokeOf(tone);
  return (
    <g>
      <SketchEllipse seedKey={`cut/clock/${cx}/${cy}`} cx={cx} cy={cy} w={30} h={30} stroke={stroke} strokeWidth={tone === 'plain' ? 1.6 : 2.6} />
      <SketchLine seedKey={`cut/clock/h1`} x1={cx} y1={cy} x2={cx} y2={cy - 8} stroke={stroke} strokeWidth={2} />
      <SketchLine seedKey={`cut/clock/h2`} x1={cx} y1={cy} x2={cx + 7} y2={cy + 3} stroke={stroke} strokeWidth={2} />
      <T x={cx} y={cy + 26} size={16} fill={tone === 'wrong' ? DANGER : MUTED} weight={600}>
        30s
      </T>
    </g>
  );
}

function Switch({ x, y, tone = 'plain' }: { x: number; y: number; tone?: Tone }) {
  const stroke = strokeOf(tone);
  return (
    <g>
      <SketchRect seedKey={`cut/switch`} x={x} y={y} w={48} h={22} rounded stroke={stroke} strokeWidth={tone === 'plain' ? 1.6 : 2.6} />
      <SketchEllipse seedKey={`cut/switch/knob`} cx={x + (tone === 'plain' ? 12 : 36)} cy={y + 11} w={14} h={14} stroke={stroke} strokeWidth={1.6} fill={tone === 'plain' ? undefined : ACCENT} />
    </g>
  );
}

export function Cut({ step = 'why', wrong = false, producing = false }: { step?: CutStep; wrong?: boolean; producing?: boolean }) {
  const gone = step === 'why' || step === 'close';
  const closeTone: Tone = wrong && step === 'close' ? 'wrong' : step === 'close' ? 'lit' : 'plain';
  const kitchenBusy = (wrong && step === 'close') || (producing && step === 'why');
  const kitchenTone: Tone = kitchenBusy ? 'wrong' : 'plain';
  const clockTone: Tone = step === 'timer' ? 'lit' : step === 'error' ? 'wrong' : 'plain';
  const switchTone: Tone = step === 'timer' ? 'lit' : step === 'switch' ? 'lit' : step === 'error' ? 'wrong' : 'plain';
  return (
    <Svg label="แอปอื่น เซิร์ฟเวอร์เรา และครัว llm พร้อมสวิตช์ AbortController นาฬิกา 30 วินาที และ event close">
      <Box seed="cut/caller" x={8} y={118} w={120} h={76} lines={gone ? ['แอปอื่น', 'จากไป'] : ['แอปอื่น']} tone={gone ? 'wrong' : 'plain'} dashed={gone} />
      <Box seed="cut/kitchen" x={332} y={118} w={120} h={76} lines={kitchenBusy ? ['ครัว', 'ผลิตต่อ'] : ['ครัว llm']} tone={kitchenTone} />      <Box seed="cut/server" x={164} y={92} w={132} h={132} lines={['เซิร์ฟเวอร์เรา']} tone="plain" size={17} />

      <SketchArrow seedKey="cut/req-a" x1={130} y1={138} x2={162} y2={138} stroke={INK} strokeWidth={1.7} />
      <SketchArrow seedKey="cut/req-b" x1={298} y1={138} x2={330} y2={138} stroke={INK} strokeWidth={1.7} />
      <SketchArrow seedKey="cut/res-a" x1={330} y1={172} x2={298} y2={172} stroke={INK} strokeWidth={1.7} />
      <SketchArrow seedKey="cut/res-b" x1={162} y1={172} x2={130} y2={172} stroke={INK} strokeWidth={1.7} />

      <Clock cx={230} cy={44} tone={clockTone} />

      {step === 'switch' ? (
        <g>
          <SketchArrow seedKey="cut/signal" x1={298} y1={110} x2={330} y2={110} stroke={ACCENT} strokeWidth={2.4} dashed />
          <T x={314} y={84} size={16} mono fill={ACCENT} weight={600}>
            signal
          </T>
        </g>
      ) : null}

      {step === 'timer' ? (
        <T x={230} y={14} size={16} mono fill={ACCENT} weight={600}>
          REQUEST_TIMEOUT_MS
        </T>
      ) : null}

      {step !== 'why' ? (
        <g>
          <Switch x={206} y={190} tone={switchTone} />
          <T x={230} y={236} size={16} mono fill={switchTone === 'wrong' ? DANGER : MUTED} weight={switchTone === 'plain' ? undefined : 600}>
            AbortController
          </T>
        </g>
      ) : null}

      {step === 'why' || step === 'close' ? (
        <Pill seed="cut/close" x={20} y={204} w={70} h={26} label="close" tone={closeTone} mono size={16} />
      ) : null}

      {step === 'error' ? (
        <g>
          {wrong ? null : <Pill seed="cut/error" x={140} y={250} w={180} h={34} label={'data: {"error":…}'} tone="wrong" mono size={16} />}
          <T x={230} y={wrong ? 268 : 308} size={16} mono fill={wrong ? DANGER : MUTED} weight={wrong ? 600 : undefined}>
            {wrong ? 'ไม่มี res.end()' : 'finally'}
          </T>
        </g>
      ) : null}

      {wrong && step === 'close' ? (
        <T x={392} y={210} size={16} fill={DANGER} weight={600}>
          ไม่ abort
        </T>
      ) : null}
    </Svg>
  );
}
