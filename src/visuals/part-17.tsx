// Part 17's drawings: the loop the learner knows (Part 5), with the tray (Part 3/11) at its exit,
// and the slip whose args fill that tray.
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

export type AgentTrayStep = 'loop' | 'promise' | 'contract' | 'result' | 'fill';
export type AgentTrayMark = 'schema' | 'note' | 'slot' | 'messages' | 'tray' | 'extra' | 'loop';
/** The three mistakes the Part draws: no tray, parsing `.text`, or a slot filled with 0. */
export type AgentTrayFail = 'no-tray' | 'parse' | 'zero';

const FIELDS = [
  { name: 'expression', y: 104 },
  { name: 'result', y: 152 },
  { name: 'explanation', y: 200 },
];

/** The gate's second line on the last turn: the tool that carries the tray. */
const GATE = 'ขอ tool ไหม';

/**
 * The loop of Part 5 on the left, what comes out of it on the right.
 * - `loop`: the answer is a dish of text.
 * - `promise`: a dashed tray with a dashed card above it — a promise, nobody has filled it.
 * - `contract`: card and tray solid, and the card feeds the tray.
 * - `result`: the tray and the messages sit inside `result`.
 * - `fill`: the gate asks for `extract` too — the last slip fills the tray.
 */
export function AgentTray({
  step,
  highlight,
  fails,
  provider = false,
}: {
  step: AgentTrayStep;
  highlight?: AgentTrayMark;
  fails?: AgentTrayFail;
  /** The provider fills the tray itself: no tool call leaves the loop. */
  provider?: boolean;
}) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const boxed = step === 'result' || step === 'fill';
  const tray = step !== 'loop' && fails !== 'no-tray';
  const dashed = step === 'promise';
  const parsed = fails === 'parse';
  const zero = fails === 'zero';
  const lit = (mark: AgentTrayMark) => highlight === mark;
  const edge = (mark: AgentTrayMark | undefined, base = INK) => (mark && lit(mark) ? accent : base);
  const weight = (mark: AgentTrayMark, base = 1.8) => (lit(mark) ? 2.8 : base);
  const extra = step === 'fill' && !provider;

  return (
    <svg className="rs-figure" viewBox="0 0 480 330" role="img" aria-label="ลูปของ agent ทางซ้าย และถาดคำตอบที่ทางออก" fontFamily="var(--rs-font)">
      {/* ---------- the loop: ครัว ⇄ tool, the three stations of Part 5 ---------- */}
      <SketchRect seedKey="at/st/22" x={76} y={22} w={160} h={52} rounded stroke={edge('loop')} strokeWidth={weight('loop', 1.6)} fill={lit('loop') ? accent : undefined} />
      <T x={156} y={48} weight={lit('loop') ? 600 : undefined}>
        ครัว (LLM)
      </T>
      <SketchRect seedKey="at/st/104" x={76} y={104} w={160} h={52} rounded stroke={edge('loop')} strokeWidth={weight('loop', 1.6)} fill={lit('loop') ? accent : undefined} />
      <T x={156} y={extra ? 116 : 130} weight={lit('loop') ? 600 : undefined}>
        {GATE}
      </T>
      {extra ? (
        <>
          {lit('extra') ? (
            <SketchRect seedKey="at/extra-chip" x={92} y={128} w={128} h={26} rounded stroke={accent} strokeWidth={2.4} fill={accent} />
          ) : null}
          <T x={156} y={142} size={18} mono fill={accent} weight={700}>
            extract
          </T>
        </>
      ) : null}
      <SketchRect seedKey="at/st/186" x={76} y={186} w={160} h={52} rounded stroke={edge('loop')} strokeWidth={weight('loop', 1.6)} fill={lit('loop') ? accent : undefined} />
      <T x={156} y={212} weight={lit('loop') ? 600 : undefined}>
        โค้ดรัน tool
      </T>
      <SketchArrow seedKey="at/a1" x1={156} y1={76} x2={156} y2={102} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="at/a2" x1={156} y1={158} x2={156} y2={184} stroke={INK} strokeWidth={1.8} />
      <T x={170} y={171} anchor="start" size={18}>
        ใบเบิก
      </T>

      {/* the way back: out of the tool, up the left side, into the kitchen */}
      <SketchLine seedKey="at/b1" x1={76} y1={218} x2={40} y2={218} stroke={INK} strokeWidth={1.8} />
      <SketchLine seedKey="at/b2" x1={40} y1={218} x2={40} y2={130} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="at/badge" x={12} y={90} w={56} h={40} rounded stroke={INK} strokeWidth={1.6} fill={lit('loop') ? accent : undefined} />
      <T x={40} y={110} size={18}>
        วนอีก
      </T>
      <SketchLine seedKey="at/b3" x1={40} y1={90} x2={40} y2={48} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="at/b4" x1={40} y1={48} x2={74} y2={48} stroke={INK} strokeWidth={1.8} />

      {/* ---------- the exit ---------- */}
      <SketchArrow seedKey="at/out" x1={238} y1={130} x2={296} y2={130} stroke={INK} strokeWidth={1.8} />

      {/* ---------- what comes out: the dish of text, or the tray ---------- */}
      {!tray ? (
        <>
          <SketchEllipse seedKey="at/dish" cx={380} cy={150} w={160} h={110} stroke={fails ? danger : INK} strokeWidth={fails ? 2.6 : 1.8} />
          <T x={380} y={84} size={18} fill={MUTED}>
            จานข้อความ
          </T>
          <T x={380} y={138} fill={fails ? danger : INK}>
            123 × 45 = 5,535
          </T>
          <T x={380} y={168} fill={fails ? danger : INK}>
            อธิบายวิธีคิด…
          </T>
          {fails ? (
            <>
              <SketchRect seedKey="at/notray" x={308} y={226} w={144} h={44} rounded dashed stroke={danger} strokeWidth={2.4} />
              <T x={380} y={248} size={18} fill={danger} weight={700}>
                ไม่มีถาด
              </T>
            </>
          ) : null}
        </>
      ) : (
        <>
          {/* the contract above the tray */}
          <SketchRect
            seedKey="at/card"
            x={300}
            y={4}
            w={160}
            h={38}
            rounded
            stroke={lit('note') ? accent : edge('schema')}
            strokeWidth={weight(lit('note') ? 'note' : 'schema', dashed ? 2.2 : 1.8)}
            fill={lit('schema') || lit('note') ? accent : undefined}
            dashed={dashed}
          />
          <T x={380} y={23} size={18} weight={lit('schema') || lit('note') ? 600 : undefined}>
            แบบถาด (schema)
          </T>
          {step !== 'promise' ? (
            <SketchArrow seedKey="at/card-arrow" x1={380} y1={44} x2={380} y2={94} stroke={edge('schema')} strokeWidth={weight('schema', 1.8)} />
          ) : null}
          {lit('note') ? (
            <>
              <SketchRect seedKey="at/note" x={240} y={6} w={56} h={34} rounded dashed stroke={accent} strokeWidth={2.4} fill={accent} />
              <T x={268} y={23} size={18} weight={600}>
                โน้ต
              </T>
            </>
          ) : null}

          {/* result: the messages and the tray, together */}
          {boxed ? (
            <>
              <SketchRect seedKey="at/result" x={288} y={68} w={180} h={248} rounded stroke={INK} strokeWidth={1.6} />
              <T x={302} y={84} anchor="start" size={18} mono>
                result
              </T>
            </>
          ) : null}

          {/* the tray: one slot per field of the answer */}
          <SketchRect
            seedKey="at/tray"
            x={300}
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
            const traced = (lit('schema') || lit('slot')) && field.name === 'result';
            return (
              <g key={field.name}>
                <SketchRect
                  seedKey={`at/slot/${field.name}`}
                  x={308}
                  y={field.y}
                  w={144}
                  h={40}
                  rounded
                  stroke={bad ? danger : traced ? accent : INK}
                  strokeWidth={bad || traced ? 2.6 : 1.6}
                  fill={bad ? danger : traced ? accent : undefined}
                  dashed={dashed}
                />
                <T x={320} y={field.y + 20} anchor="start" size={18} mono fill={bad ? danger : INK} weight={bad ? 700 : undefined}>
                  {field.name}
                </T>
                {bad ? (
                  <T x={444} y={field.y + 20} anchor="end" size={18} mono fill={danger} weight={700}>
                    0
                  </T>
                ) : null}
              </g>
            );
          })}

          {/* messages: the slot of `result` the learner already knows */}
          {boxed ? (
            <>
              <SketchRect
                seedKey="at/messages"
                x={300}
                y={252}
                w={160}
                h={58}
                rounded
                stroke={parsed ? danger : edge('messages')}
                strokeWidth={weight('messages', parsed ? 2.6 : 1.8)}
                fill={lit('messages') && !parsed ? accent : undefined}
              />
              <T x={380} y={270} size={18} mono fill={parsed ? danger : INK} weight={parsed ? 700 : undefined}>
                {parsed ? 'JSON.parse' : 'messages'}
              </T>
              <T x={380} y={298} size={18} fill={parsed ? danger : lit('messages') ? INK : MUTED}>
                {parsed ? '✗ SyntaxError' : 'human · ai · tool'}
              </T>
            </>
          ) : null}

          {step === 'promise' ? (
            <T x={380} y={272} size={18} fill={MUTED}>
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
    <svg className="rs-figure" viewBox="0 0 460 260" role="img" aria-label="ใบเบิกใบสุดท้าย: tool_calls[0] ชื่อ extract-2 พร้อม args สามช่อง" fontFamily="var(--rs-font)">
      <SketchRect
        seedKey="at/slip"
        x={92}
        y={12}
        w={276}
        h={232}
        rounded
        stroke={highlight === 'slip' ? accent : INK}
        strokeWidth={highlight === 'slip' ? 2.8 : 1.8}
      />
      <T x={230} y={38} size={16} mono weight={700} fill={highlight === 'slip' ? accent : INK}>
        tool_calls[0]
      </T>
      <SketchRect seedKey="at/name" x={108} y={56} w={104} h={34} rounded stroke={INK} strokeWidth={1.6} />
      <T x={160} y={73} size={16} mono>
        extract-2
      </T>
      <T x={230} y={73} size={16} fill={MUTED} anchor="start">
        ← ชื่อ tool
      </T>
      <SketchRect seedKey="at/args" x={108} y={102} w={244} h={110} rounded stroke={INK} strokeWidth={1.6} />
      <T x={120} y={118} anchor="start" size={16} mono fill={MUTED}>
        args
      </T>
      {rows.map((row, index) => (
        <g key={row}>
          <T x={132} y={134 + index * 26} anchor="start" size={16} mono fill={highlight === 'keys' ? accent : INK} weight={highlight === 'keys' ? 700 : undefined}>
            {row}
          </T>
          <T x={340} y={134 + index * 26} anchor="end" size={16} fill={MUTED}>
            {index === 1 ? '5535' : '…'}
          </T>
        </g>
      ))}
      <T x={230} y={228} size={16} fill={MUTED}>
        อ่าน args แล้วได้ถาด
      </T>
    </svg>
  );
}
