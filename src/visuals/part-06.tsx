// Part 6's drawings, all in the restaurant from Parts 1–5:
// Service (the pass window serves spoon by spoon), Wire (the SSE line on a conveyor),
// Bowl (the answer collects the fragments) and Stop (the cancel signal to the kitchen).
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

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

// ---------------------------------------------------------------------------------------------
// Service: the kitchen's pass window. Wait = a closed hatch and a covered plate; stream = the
// hatch is open and spoons of the answer come across to the bowl, one fragment at a time.

export type ServiceStep = 'wait' | 'stream' | 'piece' | 'ticket' | 'both' | 'limit';
export type ServiceMark = 'piece' | 'ticket' | 'switch';

const SPOONS = [
  { text: 'วัน', y: 110 },
  { text: 'นี้', y: 146 },
  { text: 'อากาศ', y: 182 },
];

export function Service({ step, highlight, receipt = true }: { step: ServiceStep; highlight?: ServiceMark; receipt?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');

  if (step === 'both') {
    return (
      <Svg w={480} h={300} label="ซ้าย: รอจานครบ ขวา: สตรีมเสิร์ฟทีละคำ">
        <SketchRect seedKey="sv/both/l" x={8} y={20} w={222} h={262} rounded stroke={MUTED} strokeWidth={1.4} dashed />
        <T x={119} y={42} weight={700}>รอทั้งจาน</T>
        <SketchRect seedKey="sv/both/lwin" x={28} y={62} w={182} h={126} rounded stroke={INK} strokeWidth={1.6} />
        <T x={119} y={82} weight={600}>ครัว</T>
        <SketchRect seedKey="sv/both/lopen" x={40} y={100} w={158} h={70} rounded stroke={MUTED} strokeWidth={1.2} dashed />
        <SketchRect seedKey="sv/both/lshut" x={40} y={130} w={158} h={12} rounded stroke={INK} strokeWidth={1.6} fill={INK} fillStyle="solid" fillOpacity={1} />
        <SketchEllipse seedKey="sv/both/lplate" cx={119} cy={214} w={104} h={18} stroke={INK} strokeWidth={1.6} />
        <SketchPath seedKey="sv/both/ldome" d="M67,214 Q119,178 171,214" stroke={INK} strokeWidth={1.6} />
        <T x={119} y={252} size={17}>จานคำตอบ</T>

        <SketchRect seedKey="sv/both/r" x={250} y={20} w={222} h={262} rounded stroke={MUTED} strokeWidth={1.4} dashed />
        <T x={361} y={42} weight={700}>สตรีม</T>
        <SketchRect seedKey="sv/both/rwin" x={270} y={62} w={182} h={126} rounded stroke={INK} strokeWidth={1.6} />
        <T x={361} y={82} weight={600}>ครัว</T>
        <SketchRect seedKey="sv/both/ropen" x={282} y={100} w={158} h={70} rounded stroke={MUTED} strokeWidth={1.2} dashed />
        <SketchRect seedKey="sv/both/rup" x={282} y={96} w={158} h={10} rounded stroke={INK} strokeWidth={1.4} fill={INK} fillStyle="solid" fillOpacity={1} />
        <SketchRect seedKey="sv/both/ra" x={290} y={124} w={62} h={26} rounded stroke={INK} strokeWidth={1.4} />
        <T x={321} y={137} size={17}>วัน</T>
        <SketchRect seedKey="sv/both/rb" x={290} y={158} w={62} h={26} rounded stroke={INK} strokeWidth={1.4} />
        <T x={321} y={171} size={17}>นี้</T>
        <SketchArrow seedKey="sv/both/rarrow" x1={392} y1={168} x2={430} y2={196} stroke={accent} strokeWidth={2.2} />
        <SketchEllipse seedKey="sv/both/rbowl" cx={393} cy={212} w={112} h={22} stroke={INK} strokeWidth={1.6} />
        <SketchPath seedKey="sv/both/rbody" d="M337,212 Q393,262 449,212" stroke={INK} strokeWidth={1.6} />
        <T x={393} y={252} size={17}>ชามคำตอบ</T>
      </Svg>
    );
  }

  const waiting = step === 'wait';
  const limited = step === 'limit';
  return (
    <Svg w={480} h={300} label="ครัวส่งคำตอบทีละท่อนผ่านหน้าต่างมาลงชาม">
      {/* the order's switch */}
      {!waiting ? (
        <>
          <SketchRect
            seedKey="sv/switch"
            x={16}
            y={12}
            w={124}
            h={28}
            rounded
            stroke={highlight === 'switch' ? accent : MUTED}
            strokeWidth={highlight === 'switch' ? 2.6 : 1.2}
            fill={highlight === 'switch' ? accent : undefined}
          />
          <T x={78} y={26} size={17} mono fill={highlight === 'switch' ? INK : MUTED}>stream: true</T>
        </>
      ) : null}

      {/* kitchen window */}
      <SketchRect seedKey="sv/win" x={14} y={48} w={190} h={198} rounded stroke={INK} strokeWidth={1.8} />
      <T x={109} y={70} weight={700}>ครัว</T>
      <SketchRect seedKey="sv/open" x={26} y={108} w={166} h={84} rounded stroke={MUTED} strokeWidth={1.2} dashed />
      {waiting ? (
        <SketchRect seedKey="sv/shut" x={26} y={140} w={166} h={14} rounded stroke={INK} strokeWidth={1.8} fill={INK} fillStyle="solid" fillOpacity={1} />
      ) : (
        <SketchRect seedKey="sv/up" x={26} y={104} w={166} h={10} rounded stroke={INK} strokeWidth={1.4} fill={INK} fillStyle="solid" fillOpacity={1} />
      )}
      <SketchLine seedKey="sv/counter" x1={14} y1={210} x2={204} y2={210} stroke={INK} strokeWidth={1.6} />

      {/* the clock only while waiting */}
      {waiting ? (
        <>
          <SketchEllipse seedKey="sv/clock" cx={408} cy={54} w={52} h={52} stroke={accent} strokeWidth={2.4} />
          <SketchLine seedKey="sv/h1" x1={408} y1={54} x2={408} y2={38} stroke={accent} strokeWidth={2} />
          <SketchLine seedKey="sv/h2" x1={408} y1={54} x2={420} y2={61} stroke={accent} strokeWidth={2} />
          <T x={408} y={94} size={17} fill={accent} weight={600}>รอ</T>
        </>
      ) : (
        <>
          {/* the bill arrives at the end */}
          {receipt ? (
            <>
              <SketchRect
                seedKey="sv/receipt"
                x={330}
                y={24}
                w={124}
                h={50}
                rounded
                stroke={highlight === 'ticket' ? accent : MUTED}
                strokeWidth={highlight === 'ticket' ? 2.6 : 1.2}
                fill={highlight === 'ticket' ? accent : undefined}
              />
              <T x={392} y={42} size={17} weight={highlight === 'ticket' ? 700 : undefined} fill={highlight === 'ticket' ? INK : MUTED}>
                ใบเสร็จ
              </T>
              <T x={392} y={62} size={17} mono fill={MUTED}>46/97/143</T>
            </>
          ) : null}
        </>
      )}

      {/* the table and the bowl (or the covered plate) */}
      <SketchLine seedKey="sv/table" x1={280} y1={248} x2={466} y2={248} stroke={INK} strokeWidth={1.6} />
      {waiting ? (
        <>
          <SketchEllipse seedKey="sv/plate" cx={366} cy={218} w={150} h={20} stroke={INK} strokeWidth={1.6} />
          <SketchPath seedKey="sv/dome" d="M291,218 Q366,146 441,218" stroke={INK} strokeWidth={1.6} />
          <T x={366} y={280} size={17}>จานคำตอบ</T>
        </>
      ) : (
        <>
          <SketchEllipse seedKey="sv/rim" cx={366} cy={204} w={150} h={36} stroke={INK} strokeWidth={1.6} />
          <SketchPath seedKey="sv/body" d="M291,204 Q366,246 441,204" stroke={INK} strokeWidth={1.6} />
          <T x={366} y={224} size={17}>วันนี้</T>
          <T x={366} y={282} size={17}>ชามคำตอบ</T>
        </>
      )}

      {/* the spoons crossing the pass */}
      {!waiting && !limited ? (
        <>
          <SketchArrow seedKey="sv/serve" x1={206} y1={214} x2={288} y2={214} stroke={accent} strokeWidth={2.2} />
          {SPOONS.map((spoon, index) => {
            const lit = highlight === 'piece' && index === 1;
            return (
              <g key={spoon.text}>
                <SketchRect
                  seedKey={`sv/spoon/${index}`}
                  x={214}
                  y={spoon.y}
                  w={64}
                  h={28}
                  rounded
                  stroke={lit ? accent : INK}
                  strokeWidth={lit ? 2.8 : 1.4}
                  fill={lit ? accent : undefined}
                />
                <T x={246} y={spoon.y + 14} size={17} weight={lit ? 600 : undefined}>
                  {spoon.text}
                </T>
              </g>
            );
          })}
          {highlight === 'piece' ? (
            <T x={300} y={146} anchor="start" size={17} fill={accent} weight={600}>ท่อนใหม่</T>
          ) : null}
        </>
      ) : null}

      {limited ? (
        <>
          <SketchArrow seedKey="sv/back" x1={330} y1={204} x2={230} y2={142} stroke={danger} strokeWidth={2.4} />
          <SketchLine seedKey="sv/x1" x1={270} y1={184} x2={292} y2={204} stroke={danger} strokeWidth={2.6} />
          <SketchLine seedKey="sv/x2" x1={270} y1={204} x2={292} y2={184} stroke={danger} strokeWidth={2.6} />
          <T x={366} y={112} size={17} fill={danger} weight={600}>เอากลับไม่ได้</T>
        </>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Wire: the SSE line on a conveyor. Every packet has a data: label; the last one is [DONE].

export type WireStep = 'full' | 'lines' | 'tap' | 'cut' | 'data' | 'buffered' | 'done';

const PACKETS = [52, 158, 264, 370];
const PW = 94;
const PY = 132;
const PH = 44;

export function Wire({ step }: { step: WireStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const muted = MUTED;
  const litValve = step === 'tap' || step === 'full';
  const buffered = step === 'buffered';
  const done = step === 'done';
  const data = step === 'data';

  return (
    <Svg w={480} h={300} label="สาย SSE: ถาด data: หลายถาดจบด้วย [DONE]">
      {[[20, 52], [146, 158], [252, 264], [358, 370]].map(([x1, x2], index) => (
        <SketchLine key={index} seedKey={`w/line/${index}`} x1={x1} y1={154} x2={x2} y2={154} stroke={INK} strokeWidth={2} />
      ))}

      {/* the valve that lets the body through instead of buffering it */}
      <SketchEllipse
        seedKey="w/valve"
        cx={28}
        cy={154}
        w={26}
        h={26}
        stroke={buffered ? danger : litValve ? accent : INK}
        strokeWidth={buffered || litValve ? 2.8 : 1.6}
        fill={buffered ? danger : litValve ? accent : undefined}
      />
      <SketchLine seedKey="w/lever" x1={28} y1={154} x2={40} y2={142} stroke={buffered ? danger : litValve ? accent : INK} strokeWidth={2} />
      {buffered ? <SketchLine seedKey="w/close" x1={20} y1={142} x2={36} y2={166} stroke={danger} strokeWidth={2.6} /> : null}
      {step !== 'lines' && step !== 'cut' && step !== 'data' ? (
        <T x={16} y={108} anchor="start" size={17} mono fill={step === 'tap' ? accent : MUTED}>responseType</T>
      ) : null}

      {/* packets: three data lines and the [DONE] sign */}
      {PACKETS.map((x, index) => {
        const last = index === 3;
        const bad = last && done;
        const cut = step === 'cut' && index === 2;
        const first = index === 0;
        const box = (xx: number, w: number) => (
          <SketchRect
            seedKey={`w/p/${index}/${xx}`}
            x={xx}
            y={PY}
            w={w}
            h={PH}
            rounded
            stroke={bad ? danger : (data && first) || (step === 'lines' && first) ? accent : INK}
            strokeWidth={bad || ((data || step === 'lines') && first) ? 2.6 : 1.4}
            fill={bad ? danger : (data || step === 'lines') && first ? accent : undefined}
          />
        );
        if (cut) {
          return (
            <g key="cutpacket">
              {box(x, 46)}
              {box(x + 48, 46)}
              <T x={x + 23} y={PY + 22} size={17} mono>data:</T>
              <T x={x + 71} y={PY + 22} size={17} mono>{'{…}'}</T>
            </g>
          );
        }
        return (
          <g key={x}>
            {box(x, PW)}
            {last ? (
              <T x={x + PW / 2} y={PY + PH / 2} size={17} mono fill={bad ? danger : INK}>[DONE]</T>
            ) : (
              <>
                <T x={x + 8} y={PY + PH / 2} anchor="start" size={17} mono fill={(data || step === 'lines') && first ? INK : MUTED}>data:</T>
                <T x={x + 62} y={PY + PH / 2} anchor="start" size={17} mono>{'{…}'}</T>
              </>
            )}
          </g>
        );
      })}

      {/* scissors and tape: a chunk can cut a line, readline waits for the rest */}
      <SketchLine seedKey="w/cutline" x1={311} y1={116} x2={311} y2={186} stroke={step === 'cut' ? accent : muted} strokeWidth={step === 'cut' ? 2 : 1.2} dashed />
      <T x={311} y={92} size={17} fill={step === 'cut' ? accent : MUTED}>ตัด</T>

      {/* the parser under the line */}
      {step !== 'cut' ? (
        <>
          <SketchRect
            seedKey="w/parse"
            x={250}
            y={216}
            w={140}
            h={50}
            rounded
            stroke={done ? danger : data ? accent : INK}
            strokeWidth={done || data ? 2.6 : 1.4}
          />
          <T x={320} y={241} size={17} mono>JSON.parse</T>
        </>
      ) : null}

      {/* readline joins the two cut halves into one line */}
      {step === 'cut' ? (
        <>
          <SketchArrow seedKey="w/join/1" x1={287} y1={180} x2={248} y2={206} stroke={accent} strokeWidth={2.2} />
          <SketchArrow seedKey="w/join/2" x1={335} y1={180} x2={302} y2={206} stroke={accent} strokeWidth={2.2} />
          <SketchRect seedKey="w/readline" x={150} y={208} w={180} h={58} rounded stroke={accent} strokeWidth={2.6} />
          <T x={240} y={227} size={17} mono fill={accent} weight={600}>readline</T>
          <T x={240} y={250} size={17}>รอจนครบบรรทัด</T>
          <SketchArrow seedKey="w/joined" x1={332} y1={237} x2={348} y2={237} stroke={accent} strokeWidth={2.2} />
          <SketchRect seedKey="w/joined-box" x={348} y={208} w={112} h={58} rounded stroke={INK} strokeWidth={1.6} />
          <T x={404} y={237} size={17} mono>data: {'{…}'}</T>
        </>
      ) : null}
      {data ? <SketchArrow seedKey="w/to-parse" x1={99} y1={178} x2={250} y2={226} stroke={accent} strokeWidth={2.2} /> : null}
      {done ? (
        <>
          <SketchArrow seedKey="w/done-arrow" x1={413} y1={178} x2={368} y2={216} stroke={danger} strokeWidth={2.2} />
        </>
      ) : null}

      {/* a buffered body lands in a string bucket */}
      {buffered ? (
        <>
          <SketchArrow seedKey="w/to-bucket" x1={38} y1={170} x2={70} y2={214} stroke={danger} strokeWidth={2.2} dashed />
          <SketchRect seedKey="w/bucket" x={28} y={216} w={126} h={50} rounded stroke={danger} strokeWidth={2.4} fill={danger} />
          <T x={91} y={241} size={17} mono fill={danger}>string</T>
        </>
      ) : null}

      {step === 'lines' ? <T x={99} y={108} size={17} fill={accent} weight={600}>1 บรรทัด</T> : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Bowl: the fragments fall into one bowl. delta is one spoon; += keeps them; = replaces them.

export type BowlStep = 'fill' | 'delta' | 'sum' | 'done' | 'last';
export type BowlMark = 'content' | 'plus' | 'piece';

const FRAGMENTS = [
  { text: 'วัน', x: 90, y: 62 },
  { text: 'นี้', x: 165, y: 96 },
  { text: 'อากาศ', x: 240, y: 62 },
  { text: 'ดี', x: 315, y: 96 },
  { text: 'มาก', x: 390, y: 62 },
];

export function Bowl({ step, highlight, wrong }: { step: BowlStep; highlight?: BowlMark; wrong?: 'message' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const last = step === 'last';

  return (
    <Svg w={480} h={340} label="ชามคำตอบ: แต่ละท่อนคือช้อนหนึ่งคันที่เทลงชามเดิม">
      {!last && step !== 'done' ? (
        <>
          {FRAGMENTS.map((fragment, index) => {
            const lit = (step === 'delta' && index === 2) || (highlight === 'piece' && index === 2);
            return (
              <g key={fragment.text}>
                <SketchRect
                  seedKey={`b/spoon/${index}`}
                  x={fragment.x - 31}
                  y={fragment.y - 14}
                  w={62}
                  h={28}
                  rounded
                  stroke={lit ? accent : INK}
                  strokeWidth={lit ? 2.8 : 1.4}
                  fill={lit ? accent : undefined}
                />
                <T x={fragment.x} y={fragment.y} size={17} weight={lit ? 600 : undefined}>
                  {fragment.text}
                </T>
              </g>
            );
          })}
          <SketchArrow seedKey="b/drop" x1={240} y1={120} x2={240} y2={172} stroke={highlight === 'plus' ? accent : MUTED} strokeWidth={highlight === 'plus' ? 2.4 : 1.6} dashed />
        </>
      ) : null}

      {last ? (
        <>
          <SketchRect seedKey="b/last" x={359} y={48} w={62} h={28} rounded stroke={INK} strokeWidth={1.6} />
          <T x={390} y={62} size={17}>มาก</T>
          {[0, 1, 2, 3].map((index) => {
            const fragment = FRAGMENTS[index];
            return (
              <g key={fragment.text}>
                <SketchRect seedKey={`b/gone/${index}`} x={fragment.x - 31} y={fragment.y - 14} w={62} h={28} rounded stroke={MUTED} strokeWidth={1.2} dashed />
                <T x={fragment.x} y={fragment.y} size={17} fill={MUTED}>{fragment.text}</T>
                <SketchLine seedKey={`b/x/${index}`} x1={fragment.x - 22} y1={fragment.y - 11} x2={fragment.x + 22} y2={fragment.y + 11} stroke={danger} strokeWidth={2.2} />
              </g>
            );
          })}
          <T x={240} y={118} size={26} mono fill={danger} weight={700}>=</T>
          <T x={240} y={142} size={17} fill={danger} weight={600}>ทับของเดิม</T>
        </>
      ) : null}

      {/* the bowl */}
      <SketchEllipse seedKey="b/rim" cx={240} cy={180} w={300} h={44} stroke={INK} strokeWidth={1.8} />
      <SketchPath seedKey="b/body" d="M90,180 Q240,310 390,180" stroke={INK} strokeWidth={1.8} />
      {step === 'done' ? (
        <>
          <T x={240} y={228} size={17} weight={600}>วันนี้อากาศ</T>
          <T x={240} y={258} size={17} weight={600}>ดีมาก</T>
          <T x={240} y={326} size={17} mono>answer</T>
          <SketchEllipse seedKey="b/check" cx={414} cy={205} w={40} h={40} stroke={ok} strokeWidth={2.4} />
          <T x={414} y={205} size={20} fill={ok} weight={700}>✓</T>
        </>
      ) : last ? (
        <>
          <T x={240} y={230} size={17} fill={danger} weight={600}>" มาก"</T>
          <T x={240} y={326} size={17} mono fill={danger}>answer</T>
        </>
      ) : (
        <>
          <T x={240} y={230} size={17}>วันนี้</T>
          {step === 'sum' ? <T x={240} y={258} size={17}>อากาศ</T> : null}
          <T x={240} y={326} size={17} mono>answer</T>
        </>
      )}

      {step === 'delta' || highlight === 'content' ? (
        <T x={240} y={28} size={17} fill={accent} weight={600}>{highlight === 'content' ? 'delta.content' : 'delta'}</T>
      ) : null}
      {highlight === 'plus' ? <T x={270} y={150} size={22} mono fill={accent} weight={700}>+=</T> : null}
      {wrong === 'message' ? (
        <>
          <SketchRect seedKey="b/message" x={322} y={112} w={138} h={38} rounded stroke={danger} strokeWidth={2.4} fill={danger} />
          <T x={391} y={131} size={17} mono fill={danger}>message?</T>
        </>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Stop: the controller sends the signal down the line; abort cuts it, and the bowl keeps what came.

export type StopStep = 'signal' | 'stop' | 'abort';
export type StopMark = 'controller' | 'wire' | 'button';

export function Stop({ step, highlight }: { step: StopStep; highlight?: StopMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const pressed = step === 'stop' || step === 'abort';
  const cut = step === 'abort';

  return (
    <Svg w={480} h={300} label="controller ส่ง signal ไปครัว; abort ตัดกลางทาง แต่ชามยังมีข้อความที่มาแล้ว">
      {/* controller */}
      <SketchRect
        seedKey="sp/box"
        x={14}
        y={64}
        w={170}
        h={150}
        rounded
        stroke={highlight === 'controller' ? accent : INK}
        strokeWidth={highlight === 'controller' ? 2.8 : 1.8}
      />
      <T x={99} y={88} size={17} mono fill={highlight === 'controller' ? accent : INK} weight={600}>controller</T>
      <SketchEllipse
        seedKey="sp/button"
        cx={99}
        cy={160}
        w={64}
        h={64}
        stroke={pressed || highlight === 'button' ? accent : INK}
        strokeWidth={pressed || highlight === 'button' ? 2.8 : 1.6}
        fill={pressed ? accent : undefined}
      />
      <T x={99} y={160} size={17} mono weight={pressed ? 700 : undefined}>abort()</T>

      {/* the signal line */}
      {cut ? (
        <>
          <SketchLine seedKey="sp/w1" x1={184} y1={160} x2={232} y2={160} stroke={accent} strokeWidth={2.4} />
          <SketchLine seedKey="sp/w2" x1={248} y1={160} x2={292} y2={160} stroke={MUTED} strokeWidth={1.6} dashed />
          <SketchLine seedKey="sp/x1" x1={230} y1={148} x2={250} y2={172} stroke={danger} strokeWidth={2.6} />
          <SketchLine seedKey="sp/x2" x1={230} y1={172} x2={250} y2={148} stroke={danger} strokeWidth={2.6} />
        </>
      ) : (
        <SketchLine seedKey="sp/wire" x1={184} y1={160} x2={292} y2={160} stroke={highlight === 'wire' || step === 'stop' ? accent : INK} strokeWidth={highlight === 'wire' || step === 'stop' ? 2.6 : 1.8} />
      )}
      <SketchArrow seedKey="sp/arrow" x1={292} y1={160} x2={304} y2={160} stroke={cut ? MUTED : INK} strokeWidth={1.8} />
      <T x={238} y={136} size={17} mono fill={highlight === 'wire' ? accent : MUTED}>signal</T>

      {/* kitchen window */}
      <SketchRect seedKey="sp/win" x={296} y={64} w={170} h={150} rounded stroke={INK} strokeWidth={1.8} />
      <T x={381} y={88} weight={700}>ครัว</T>
      <SketchRect seedKey="sp/open" x={308} y={108} w={146} h={76} rounded stroke={MUTED} strokeWidth={1.2} dashed />
      {pressed ? (
        <>
          <SketchRect seedKey="sp/flag" x={336} y={126} w={90} h={38} rounded stroke={danger} strokeWidth={2.4} fill={danger} />
          <T x={381} y={145} size={17} weight={600} fill={danger}>พอแล้ว</T>
        </>
      ) : (
        <T x={381} y={146} size={17} fill={MUTED}>รอคำตอบ</T>
      )}

      {/* the bowl keeps what already came */}
      <SketchEllipse seedKey="sp/rim" cx={381} cy={224} w={140} h={34} stroke={INK} strokeWidth={1.6} />
      <SketchPath seedKey="sp/body" d="M311,224 Q381,276 451,224" stroke={INK} strokeWidth={1.6} />
      <T x={358} y={240} size={17}>วัน</T>
      <T x={404} y={240} size={17}>นี้</T>
      <T x={381} y={286} size={17}>ชามคำตอบ</T>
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
            <T x={W / 2} y={y + BOX / 2} mono={mono} weight={lit ? 600 : undefined}>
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
