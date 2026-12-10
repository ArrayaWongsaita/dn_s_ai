// Part 6's drawings, all in the restaurant of Parts 1–5:
// Pass (the kitchen serves spoon by spoon), Wire (the SSE line and its readers),
// Bowl (the answer collects the fragments) and Stop (the cancel signal into the kitchen).
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchPath, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Svg({ w, h, label, children }: { w: number; h: number; label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

function T({ x, y, children, size = 18, fill = INK, anchor = 'middle', weight, mono }: {
  x: number; y: number; children: ReactNode; size?: number; fill?: string;
  anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight}
      fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

/** The kitchen: its pass window (dashed) and the counter under it, with the label over both. */
function Kitchen({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <>
      <SketchRect seedKey={`k/${x}/${y}/wall`} x={x} y={y} w={w} h={h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={x + w / 2} y={y + 22} size={20} weight={700}>ครัว</T>
      <SketchRect seedKey={`k/${x}/${y}/window`} x={x + 14} y={y + 44} w={w - 28} h={h - 92} rounded stroke={MUTED} strokeWidth={1.2} dashed />
      <SketchLine seedKey={`k/${x}/${y}/counter`} x1={x + 14} y1={y + h - 22} x2={x + w - 14} y2={y + h - 22} stroke={INK} strokeWidth={1.6} />
    </>
  );
}

/** A bowl: the rim seen at an angle, the deep body under it, and the name of the variable under the bowl. */
function BowlShape({ seed, cx, y, w, label }: { seed: string; cx: number; y: number; w: number; label?: string }) {
  const rim = w * 0.19;
  const dip = y + w * 0.4;
  return (
    <>
      <SketchEllipse seedKey={`${seed}/rim`} cx={cx} cy={y} w={w} h={rim} stroke={INK} strokeWidth={1.8} />
      <SketchPath seedKey={`${seed}/body`} d={`M${cx - w / 2},${y} Q${cx},${y + (dip - y) * 2} ${cx + w / 2},${y}`} stroke={INK} strokeWidth={1.8} />
      {label ? <T x={cx} y={dip + 26} mono>{label}</T> : null}
    </>
  );
}

// ---------------------------------------------------------------------------------------------
// Pass: the kitchen's pass window. Waiting, a covered plate is the only thing on the table; with a
// stream, spoons of the answer cross the pass one fragment at a time and land in the bowl.

export type PassStep = 'wait' | 'stream' | 'full' | 'piece';
export type PassMark = 'switch' | 'piece';

const SPOONS = [
  { text: 'อากาศ', y: 104 },
  { text: 'ดี', y: 148 },
  { text: 'มาก', y: 192 },
];

export function Pass({ step, highlight }: { step: PassStep; highlight?: PassMark }) {
  const accent = roleColour('accent');
  const waiting = step === 'wait';
  const switched = step === 'full' || step === 'piece';
  const litSwitch = highlight === 'switch';
  return (
    <Svg w={440} h={300} label={waiting ? 'ครัวยกจานที่ปิดฝามาทีเดียว ต้องรอ' : 'ครัวตักเสิร์ฟทีละท่อนลงชามคำตอบ'}>
      {switched ? (
        <>
          <SketchRect seedKey="p/switch" x={12} y={10} w={136} h={32} rounded
            stroke={litSwitch ? accent : MUTED} strokeWidth={litSwitch ? 2.8 : 1.2}
            fill={litSwitch ? accent : undefined} />
          <T x={80} y={26} size={16} mono fill={litSwitch ? INK : MUTED}>stream: true</T>
        </>
      ) : null}

      <Kitchen x={12} y={70} w={136} h={164} />

      {waiting ? (
        <>
          <SketchEllipse seedKey="p/plate" cx={332} cy={224} w={130} h={16} stroke={INK} strokeWidth={1.8} />
          <SketchPath seedKey="p/dome" d="M267,224 Q332,140 397,224" stroke={INK} strokeWidth={1.8} />
          <SketchEllipse seedKey="p/knob" cx={332} cy={178} w={16} h={12} stroke={INK} strokeWidth={1.6} />
          <T x={332} y={262}>คำตอบ</T>
          <SketchEllipse seedKey="p/clock" cx={332} cy={96} w={48} h={48} stroke={accent} strokeWidth={2.2} />
          <SketchLine seedKey="p/hour" x1={332} y1={96} x2={332} y2={82} stroke={accent} strokeWidth={2} />
          <SketchLine seedKey="p/min" x1={332} y1={96} x2={344} y2={102} stroke={accent} strokeWidth={2} />
          <T x={368} y={96} size={17} anchor="start" fill={accent} weight={600}>รอ</T>
        </>
      ) : (
        <>
          <SketchArrow seedKey="p/serve" x1={150} y1={152} x2={166} y2={152} stroke={accent} strokeWidth={2.2} />
          {SPOONS.map((spoon, index) => {
            const lit = highlight === 'piece' && index === 0;
            return (
              <g key={spoon.text}>
                <SketchRect seedKey={`p/spoon/${index}`} x={170} y={spoon.y} w={80} h={30} rounded
                  stroke={lit ? accent : INK} strokeWidth={lit ? 2.8 : 1.4} fill={lit ? accent : undefined} />
                <T x={210} y={spoon.y + 15} weight={lit ? 600 : undefined}>{spoon.text}</T>
              </g>
            );
          })}
          {highlight === 'piece' ? <T x={210} y={80} size={17} fill={accent} weight={600}>ท่อนใหม่</T> : null}
          <BowlShape seed="p/bowl" cx={332} y={168} w={146} label="answer" />
          <T x={332} y={202}>วันนี้</T>
        </>
      )}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Wire: the SSE line. Four pictures of what reading it takes: the events one after another, a
// line cut in two and joined again, a body that arrives whole as one string, and [DONE] at parse.

export type WireStep = 'full' | 'split' | 'buffered' | 'done';

const EVENTS = [
  { x: 14, text: 'data: {…}' },
  { x: 151, text: 'data: {…}' },
  { x: 288, text: '[DONE]' },
];

export function Wire({ step }: { step: WireStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');

  if (step === 'full') {
    return (
      <Svg w={440} h={210} label="สายข้อมูล: แต่ละบรรทัดคือหนึ่ง event จบด้วย [DONE]">
        {EVENTS.map((event, index) => (
          <g key={index}>
            <SketchRect seedKey={`w/event/${index}`} x={event.x} y={76} w={118} h={38} rounded
              stroke={index === 0 ? accent : INK} strokeWidth={index === 0 ? 2.8 : 1.4}
              fill={index === 0 ? accent : undefined} dashed={index === 2} />
            <T x={event.x + 59} y={95} size={17} mono>{event.text}</T>
          </g>
        ))}
        <SketchArrow seedKey="w/a1" x1={134} y1={95} x2={149} y2={95} stroke={INK} strokeWidth={1.8} />
        <SketchArrow seedKey="w/a2" x1={271} y1={95} x2={286} y2={95} stroke={INK} strokeWidth={1.8} />
        <T x={73} y={146} size={17} fill={accent} weight={600}>1 event</T>
      </Svg>
    );
  }

  if (step === 'split') {
    return (
      <Svg w={440} h={300} label="ข้อมูลมาถึงสองก้อนตัดกลางบรรทัด readline รอจนครบแล้วส่งหนึ่งบรรทัด">
        <SketchRect seedKey="w/front" x={24} y={34} w={176} h={38} rounded stroke={INK} strokeWidth={1.6} />
        <T x={112} y={53} size={17} mono>{'data: {"cho'}</T>
        <SketchRect seedKey="w/back" x={240} y={34} w={176} h={38} rounded stroke={INK} strokeWidth={1.6} />
        <T x={328} y={53} size={17} mono>{'ices":…}'}</T>
        <SketchLine seedKey="w/cut" x1={220} y1={24} x2={220} y2={80} stroke={MUTED} strokeWidth={1.2} dashed />
        <T x={220} y={14} size={16} fill={MUTED}>ตัด</T>

        <SketchArrow seedKey="w/in1" x1={112} y1={76} x2={176} y2={116} stroke={INK} strokeWidth={1.6} />
        <SketchArrow seedKey="w/in2" x1={328} y1={76} x2={266} y2={116} stroke={INK} strokeWidth={1.6} />
        <SketchRect seedKey="w/readline" x={130} y={120} w={180} h={52} rounded stroke={accent} strokeWidth={2.4} />
        <T x={220} y={146} size={19} mono fill={accent} weight={600}>readline</T>

        <SketchArrow seedKey="w/out" x1={220} y1={174} x2={220} y2={212} stroke={accent} strokeWidth={2} />
        <SketchRect seedKey="w/line" x={120} y={216} w={200} h={40} rounded stroke={INK} strokeWidth={1.6} />
        <T x={220} y={236} size={18} mono>data: {'{…}'}</T>
      </Svg>
    );
  }

  if (step === 'buffered') {
    return (
      <Svg w={440} h={250} label="รอจนจบ 2.5 วินาที แล้วได้ทั้ง body เป็น string ก้อนเดียว">
        <SketchEllipse seedKey="w/clock" cx={48} cy={40} w={44} h={44} stroke={danger} strokeWidth={2.2} />
        <SketchLine seedKey="w/h1" x1={48} y1={40} x2={48} y2={27} stroke={danger} strokeWidth={2} />
        <SketchLine seedKey="w/h2" x1={48} y1={40} x2={59} y2={45} stroke={danger} strokeWidth={2} />
        <T x={80} y={40} size={17} anchor="start" fill={danger} weight={600}>รอ 2.5 วิ</T>

        <SketchRect seedKey="w/string" x={40} y={92} w={360} h={130} rounded stroke={danger} strokeWidth={2.2} fill={danger} />
        <T x={220} y={144} size={20} mono fill={danger} weight={600}>string</T>
        <SketchLine seedKey="w/l1" x1={90} y1={178} x2={350} y2={178} stroke={danger} strokeWidth={1.2} />
        <SketchLine seedKey="w/l2" x1={90} y1={194} x2={350} y2={194} stroke={danger} strokeWidth={1.2} />
        <SketchLine seedKey="w/l3" x1={90} y1={210} x2={350} y2={210} stroke={danger} strokeWidth={1.2} />
      </Svg>
    );
  }

  return (
    <Svg w={440} h={230} label="บรรทัด [DONE] เข้า JSON.parse ไม่ได้ จึงได้ SyntaxError">
      <SketchRect seedKey="w/done" x={24} y={80} w={124} h={44} rounded stroke={INK} strokeWidth={1.6} />
      <T x={86} y={102} size={19} mono>[DONE]</T>
      <SketchArrow seedKey="w/to-parse" x1={152} y1={102} x2={250} y2={102} stroke={danger} strokeWidth={2.2} />
      <SketchLine seedKey="w/x1" x1={193} y1={94} x2={209} y2={110} stroke={danger} strokeWidth={2.6} />
      <SketchLine seedKey="w/x2" x1={193} y1={110} x2={209} y2={94} stroke={danger} strokeWidth={2.6} />
      <SketchRect seedKey="w/parse" x={250} y={80} w={166} h={48} rounded stroke={INK} strokeWidth={1.6} />
      <T x={333} y={104} size={19} mono>JSON.parse</T>
      <T x={333} y={168} fill={danger} weight={600}>SyntaxError</T>
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Bowl: the fragments land in one bowl. delta is the fragment that just arrived; one wrong field
// name, or `=` in place of `+=`, and the bowl keeps only the last fragment.

export type BowlStep = 'fill' | 'delta' | 'wrong' | 'last';

const FRAGMENTS = [
  { text: 'วัน', x: 52 },
  { text: 'นี้', x: 136 },
  { text: 'อากาศ', x: 220 },
  { text: 'ดี', x: 304 },
  { text: 'มาก', x: 388 },
];

export function Bowl({ step, highlight }: { step: BowlStep; highlight?: 'piece' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const rim = 180;

  if (step === 'wrong') {
    return (
      <Svg w={440} h={340} label="ในท่อนมี delta ไม่มี message">
        <SketchRect seedKey="b/delta" x={44} y={40} w={150} h={42} rounded stroke={accent} strokeWidth={2.6} fill={accent} />
        <T x={119} y={61} size={18} mono weight={600}>delta</T>
        <SketchRect seedKey="b/message" x={246} y={40} w={150} h={42} rounded stroke={danger} strokeWidth={2.2} dashed />
        <T x={314} y={61} size={18} mono fill={danger}>message</T>
        <SketchLine seedKey="b/mx1" x1={358} y1={46} x2={374} y2={66} stroke={danger} strokeWidth={2.4} />
        <SketchLine seedKey="b/mx2" x1={358} y1={66} x2={374} y2={46} stroke={danger} strokeWidth={2.4} />

        <SketchArrow seedKey="b/drop" x1={119} y1={86} x2={186} y2={140} stroke={accent} strokeWidth={2} dashed />
        <BowlShape seed="b" cx={220} y={rim} w={300} label="answer" />
        <T x={220} y={rim + 66}>วันนี้</T>
      </Svg>
    );
  }

  return (
    <Svg w={440} h={340} label="เศษข้อความหลายท่อนตกลงชามคำตอบเดียวกัน">
      {FRAGMENTS.map((fragment, index) => {
        const lit = highlight === 'piece' && index === 2;
        const lost = step === 'last' && index < 4;
        return (
          <g key={fragment.text}>
            <SketchRect seedKey={`b/f/${index}`} x={fragment.x - 38} y={56} w={76} h={34} rounded
              stroke={lit ? accent : lost ? MUTED : INK} strokeWidth={lit ? 2.8 : lost ? 1.2 : 1.6}
              fill={lit ? accent : undefined} dashed={lost} />
            <T x={fragment.x} y={73} size={18} fill={lost ? MUTED : INK} weight={lit ? 600 : undefined}>{fragment.text}</T>
            {lost ? (
              <>
                <SketchLine seedKey={`b/x/${index}`} x1={fragment.x + 18} y1={52} x2={fragment.x + 36} y2={70} stroke={danger} strokeWidth={2.2} />
                <SketchLine seedKey={`b/y/${index}`} x1={fragment.x + 18} y1={70} x2={fragment.x + 36} y2={52} stroke={danger} strokeWidth={2.2} />
              </>
            ) : null}
          </g>
        );
      })}

      {step === 'last' ? <T x={186} y={132} size={28} mono fill={danger} weight={700}>=</T> : null}
      <SketchArrow seedKey="b/dropf" x1={220} y1={94} x2={220} y2={146} stroke={highlight === 'piece' ? accent : MUTED}
        strokeWidth={highlight === 'piece' ? 2.2 : 1.6} dashed />

      <BowlShape seed="b" cx={220} y={rim} w={300} label="answer" />

      {step === 'last' ? (
        <T x={220} y={rim + 68} fill={danger} weight={600}>{' มาก'}</T>
      ) : step === 'fill' ? null : (
        <T x={220} y={rim + 66}>วันนี้</T>
      )}

      {highlight === 'piece' ? <T x={220} y={26} size={17} fill={accent} weight={600}>delta</T> : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Stop: the controller holds the signal that goes with the request; abort cuts the line, and the
// bowl keeps what already came.

export type StopStep = 'signal' | 'abort';
export type StopMark = 'controller' | 'wire';

export function Stop({ step, highlight }: { step: StopStep; highlight?: StopMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const cut = step === 'abort';
  const litController = highlight === 'controller';
  const litWire = highlight === 'wire';

  return (
    <Svg w={440} h={330} label="controller ส่ง signal ไปครัว; abort ตัดกลางทาง แต่ชามยังมีข้อความที่มาแล้ว">
      <T x={91} y={26} size={17} mono fill={litController ? accent : MUTED} weight={litController ? 700 : undefined}>controller</T>
      <SketchRect seedKey="s/box" x={12} y={50} w={158} h={150} rounded
        stroke={litController ? accent : INK} strokeWidth={litController ? 2.8 : 1.8} />
      <SketchEllipse seedKey="s/button" cx={91} cy={125} w={92} h={88}
        stroke={cut ? danger : INK} strokeWidth={cut ? 2.8 : 1.8} fill={cut ? danger : undefined} />
      <T x={91} y={125} size={16} mono weight={cut ? 700 : undefined}>abort()</T>

      {cut ? (
        <>
          <SketchLine seedKey="s/w1" x1={170} y1={125} x2={208} y2={125} stroke={danger} strokeWidth={2.4} />
          <SketchLine seedKey="s/w2" x1={232} y1={125} x2={272} y2={125} stroke={MUTED} strokeWidth={1.4} dashed />
          <SketchLine seedKey="s/x1" x1={211} y1={115} x2={229} y2={135} stroke={danger} strokeWidth={2.6} />
          <SketchLine seedKey="s/x2" x1={211} y1={135} x2={229} y2={115} stroke={danger} strokeWidth={2.6} />
        </>
      ) : (
        <SketchLine seedKey="s/wire" x1={170} y1={125} x2={272} y2={125}
          stroke={litWire ? accent : INK} strokeWidth={litWire ? 2.8 : 1.8} />
      )}
      <T x={220} y={101} size={16} mono fill={litWire ? accent : MUTED} weight={litWire ? 700 : undefined}>signal</T>

      <SketchRect seedKey="s/kitchen" x={276} y={50} w={150} h={150} rounded stroke={INK} strokeWidth={1.8} />
      <T x={351} y={112} size={20} weight={700}>ครัว</T>
      {cut ? (
        <T x={351} y={168} size={17} fill={danger} weight={600}>พอแล้ว</T>
      ) : (
        <T x={351} y={168} size={17} fill={MUTED}>รอคำตอบ</T>
      )}

      <BowlShape seed="s" cx={351} y={236} w={150} label="answer" />
      {cut ? <T x={351} y={266} size={17}>วันนี้</T> : null}
    </Svg>
  );
}

/** Steps stacked top to bottom (a row of three is too small on a phone), each joined to the next by an arrow down. */
export function Stack({ steps, highlight, mono = false }: { steps: string[]; highlight?: number; mono?: boolean }) {
  const W = 360;
  const BOX = 46;
  const GAP = 24;
  const H = 24 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((step, index) => {
        const y = 12 + index * (BOX + GAP);
        const lit = highlight === index;
        return (
          <g key={index}>
            <SketchRect seedKey={`st/${index}`} x={40} y={y} w={W - 80} h={BOX} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.8 : 1.6} fill={lit ? accent : undefined} />
            <T x={W / 2} y={y + BOX / 2} size={18} mono={mono} weight={lit ? 600 : undefined}>
              {step}
            </T>
            {index < steps.length - 1 ? (
              <SketchArrow seedKey={`st/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.8} />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
