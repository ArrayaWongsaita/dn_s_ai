// Part 17's drawings: the agent loop the learner knows (Part 15–16) with the tray (Part 3/11)
// at its exit, and the last slip of the loop whose args are the tray's fields.
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 18, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

/** `text`: the loop answers with a dish of text. `tray`: a dashed tray, nobody has filled it.
 *  `contract`: the schema card is fixed and feeds the tray. `result`: result holds messages and the tray.
 *  `fill`: the gate asks for `extract`, the last slip that fills the tray. */
export type LoopTrayStep = 'text' | 'tray' | 'contract' | 'result' | 'fill';
export type LoopTrayMark = 'schema' | 'loop' | 'result' | 'messages' | 'tray' | 'slot' | 'extra';
/** The three mistakes the Part draws: no tray, parsing `.text`, or a slot filled with 0. */
export type LoopTrayFail = 'no-tray' | 'parse' | 'zero';

const FIELDS = [
  { name: 'expression', y: 104 },
  { name: 'result', y: 152 },
  { name: 'explanation', y: 200 },
];

export function LoopTray({
  step,
  highlight,
  fails,
  provider = false,
}: {
  step: LoopTrayStep;
  highlight?: LoopTrayMark;
  fails?: LoopTrayFail;
  /** The provider fills the tray itself: no tool call leaves the loop. */
  provider?: boolean;
}) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const tray = step !== 'text' && fails !== 'no-tray';
  const dashed = step === 'tray';
  const parsed = fails === 'parse';
  const zero = fails === 'zero';
  const lit = (mark: LoopTrayMark) => highlight === mark;
  const edge = (mark: LoopTrayMark | undefined, base = INK) => (mark && lit(mark) ? accent : base);
  const weight = (mark: LoopTrayMark, base = 1.8) => (lit(mark) ? 2.8 : base);
  const asksExtract = step === 'fill' && !provider;

  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label={tray ? 'ลูปของ agent ทางซ้าย และถาดคำตอบที่ทางออก' : 'ลูปของ agent ทางซ้าย และจานข้อความที่ทางออก'} fontFamily="var(--rs-font)">
      {/* ---------- the loop: kitchen ⇄ gate ⇄ tool code ---------- */}
      <SketchRect seedKey="lt/st/22" x={70} y={24} w={170} h={52} rounded stroke={edge('loop')} strokeWidth={weight('loop', 1.6)} fill={lit('loop') ? accent : undefined} />
      <T x={155} y={50} weight={lit('loop') ? 600 : undefined}>
        ครัว (LLM)
      </T>
      <SketchRect seedKey="lt/st/104" x={70} y={104} w={170} h={52} rounded stroke={edge('extra')} strokeWidth={weight('extra', 1.6)} fill={lit('extra') ? accent : undefined} />
      <T x={155} y={130} weight={lit('extra') ? 600 : undefined}>
        {asksExtract ? 'ขอ extract' : 'ขอ tool ไหม'}
      </T>
      <SketchRect seedKey="lt/st/184" x={70} y={184} w={170} h={52} rounded stroke={edge('loop')} strokeWidth={weight('loop', 1.6)} fill={lit('loop') ? accent : undefined} />
      <T x={155} y={210} weight={lit('loop') ? 600 : undefined}>
        โค้ดรัน tool
      </T>
      <SketchArrow seedKey="lt/a1" x1={155} y1={76} x2={155} y2={102} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="lt/a2" x1={155} y1={156} x2={155} y2={182} stroke={INK} strokeWidth={1.8} />
      <T x={169} y={171} anchor="start" size={16}>
        ใบเบิก
      </T>

      {/* the way back: out of the tool, up the left side, into the kitchen */}
      <SketchLine seedKey="lt/b1" x1={70} y1={210} x2={38} y2={210} stroke={INK} strokeWidth={1.8} />
      <SketchLine seedKey="lt/b2" x1={38} y1={210} x2={38} y2={130} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="lt/badge" x={12} y={92} w={52} h={38} rounded stroke={INK} strokeWidth={1.6} fill={lit('loop') ? accent : undefined} />
      <T x={38} y={111} size={16}>
        วนอีก
      </T>
      <SketchLine seedKey="lt/b3" x1={38} y1={92} x2={38} y2={50} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="lt/b4" x1={38} y1={50} x2={68} y2={50} stroke={INK} strokeWidth={1.8} />

      {/* ---------- the exit ---------- */}
      <SketchArrow seedKey="lt/out" x1={240} y1={130} x2={268} y2={130} stroke={INK} strokeWidth={1.8} />

      {/* ---------- what comes out: a dish of text, or the tray ---------- */}
      {!tray ? (
        <>
          <SketchEllipse seedKey="lt/dish" cx={352} cy={150} w={160} h={110} stroke={fails ? danger : INK} strokeWidth={fails ? 2.6 : 1.8} />
          <T x={352} y={82} size={18} fill={MUTED}>
            จานข้อความ
          </T>
          <T x={352} y={138} fill={fails ? danger : INK}>
            123 × 45 = 5,535
          </T>
          <T x={352} y={168} fill={fails ? danger : INK}>
            อธิบายวิธีคิด…
          </T>
          {fails ? (
            <>
              <SketchRect seedKey="lt/notray" x={280} y={226} w={144} h={42} rounded dashed stroke={danger} strokeWidth={2.4} />
              <T x={352} y={247} size={18} fill={danger} weight={700}>
                ไม่มีถาด
              </T>
            </>
          ) : null}
        </>
      ) : (
        <>
          {step !== 'result' ? (
            <>
              {/* the contract above the tray */}
              <SketchRect
                seedKey="lt/card"
                x={272}
                y={12}
                w={160}
                h={40}
                rounded
                stroke={edge('schema')}
                strokeWidth={weight('schema', dashed ? 2.2 : 1.8)}
                fill={lit('schema') ? accent : undefined}
                dashed={dashed}
              />
              <T x={352} y={32} size={16} weight={lit('schema') ? 600 : undefined}>
                ถาด (schema)
              </T>
              {step !== 'tray' ? <SketchArrow seedKey="lt/card-arrow" x1={380} y1={54} x2={380} y2={92} stroke={edge('schema')} strokeWidth={weight('schema', 1.8)} /> : null}
            </>
          ) : null}

          {/* result: the messages and the tray, together */}
          {step === 'result' ? (
            <>
              <SketchRect seedKey="lt/result" x={260} y={64} w={180} h={252} rounded stroke={edge('result')} strokeWidth={weight('result', 1.6)} />
              <T x={274} y={82} anchor="start" size={18} mono weight={lit('result') ? 600 : undefined}>
                result
              </T>
            </>
          ) : null}

          {/* the tray: one slot per field of the answer */}
          <SketchRect
            seedKey="lt/tray"
            x={272}
            y={96}
            w={160}
            h={152}
            rounded
            stroke={lit('tray') ? accent : INK}
            strokeWidth={lit('tray') ? 2.6 : 1.8}
            dashed={dashed}
          />
          {FIELDS.map((field) => {
            const bad = zero && field.name === 'result';
            const traced = lit('slot') && field.name === 'result';
            return (
              <g key={field.name}>
                <SketchRect
                  seedKey={`lt/slot/${field.name}`}
                  x={280}
                  y={field.y}
                  w={144}
                  h={40}
                  rounded
                  stroke={bad || traced ? accent : INK}
                  strokeWidth={bad || traced ? 2.6 : 1.6}
                  fill={bad ? danger : traced ? accent : undefined}
                  dashed={dashed}
                />
                <T x={292} y={field.y + 20} anchor="start" size={18} mono fill={bad ? danger : INK} weight={bad ? 700 : undefined}>
                  {field.name}
                </T>
                {bad ? (
                  <T x={416} y={field.y + 20} anchor="end" size={18} mono fill={danger} weight={700}>
                    0
                  </T>
                ) : null}
              </g>
            );
          })}

          {/* messages: the other field of `result` */}
          {step === 'result' ? (
            <>
              <SketchRect
                seedKey="lt/messages"
                x={272}
                y={252}
                w={160}
                h={58}
                rounded
                stroke={parsed ? danger : edge('messages')}
                strokeWidth={weight('messages', parsed ? 2.6 : 1.8)}
                fill={lit('messages') && !parsed ? accent : undefined}
              />
              <T x={352} y={270} size={18} mono fill={parsed ? danger : INK} weight={parsed ? 700 : undefined}>
                {parsed ? 'JSON.parse' : 'messages'}
              </T>
              <T x={352} y={296} size={16} fill={parsed ? danger : lit('messages') ? INK : MUTED}>
                {parsed ? '✗ SyntaxError' : 'human · ai · tool'}
              </T>
            </>
          ) : null}

          {step === 'tray' ? (
            <T x={352} y={272} size={18} fill={MUTED}>
              ยังไม่มีใครกรอก
            </T>
          ) : null}
        </>
      )}
    </svg>
  );
}

/** The last slip of the loop: a tool call whose args are the fields of the answer. */
export function FillSlip({ highlight }: { highlight?: 'slip' | 'keys' }) {
  const accent = roleColour('accent');
  const rows = ['expression', 'result', 'explanation'];
  return (
    <svg className="rs-figure" viewBox="0 0 460 250" role="img" aria-label="ใบเบิกใบสุดท้าย: tool_calls[0] ชื่อ extract-2 พร้อม args สามช่อง" fontFamily="var(--rs-font)">
      <SketchRect
        seedKey="fs/slip"
        x={94}
        y={16}
        w={272}
        h={218}
        rounded
        stroke={highlight === 'slip' ? accent : INK}
        strokeWidth={highlight === 'slip' ? 2.8 : 1.8}
      />
      <T x={230} y={40} size={16} mono weight={700} fill={highlight === 'slip' ? accent : INK}>
        tool_calls[0]
      </T>
      <SketchRect seedKey="fs/name" x={110} y={54} w={112} h={32} rounded stroke={INK} strokeWidth={1.6} />
      <T x={166} y={70} size={16} mono>
        extract-2
      </T>
      <T x={232} y={70} size={16} fill={MUTED} anchor="start">
        ← ชื่อ tool
      </T>
      <SketchRect seedKey="fs/args" x={110} y={98} w={248} h={116} rounded stroke={INK} strokeWidth={1.6} />
      <T x={122} y={116} anchor="start" size={16} mono fill={MUTED}>
        args
      </T>
      {rows.map((row, index) => (
        <g key={row}>
          <T x={132} y={140 + index * 28} anchor="start" size={16} mono fill={highlight === 'keys' ? accent : INK} weight={highlight === 'keys' ? 700 : undefined}>
            {row}
          </T>
          <T x={346} y={140 + index * 28} anchor="end" size={16} fill={MUTED}>
            {index === 1 ? '5535' : '…'}
          </T>
        </g>
      ))}
    </svg>
  );
}
