// Part 24's drawings: the kitchen and the counter that keeps walking back (Retry), the attempt slots with their waits
// (Timeline), and the gate that sorts errors before a retry (Gate). Steps stack (StepStack) for the "next:" slides.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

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
// Retry: the kitchen writes one requisition, the tool walks to the storeroom, and the retry happens
// inside the counter (the middleware) — not by the kitchen writing a second slip.
// Steps: today (the kitchen writes again), middleware/loop (the counter walks again), same-slip (one
// slip), slot (the middleware array), hook (wrapToolCall), swallow (a return is a success), compare.

export type RetryStep = 'today' | 'middleware' | 'loop' | 'same-slip' | 'slot' | 'hook' | 'swallow' | 'compare';

const CHEF = { x: 16, y: 16, w: 150, h: 64 };
const SLIP = { x: 16, y: 100, w: 150, h: 46 };
const BAND = { x: 266, y: 16, w: 180, h: 176 };
const TOOL = { x: 280, y: 56, w: 152, h: 52 };
const BACK = { x: 266, y: 212, w: 180, h: 46 };

export function Retry({ step }: { step: RetryStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const today = step === 'today';
  const swallow = step === 'swallow';
  const loop = !today && !swallow;
  const lit = (name: RetryStep) => step === name;
  const bandLabel = lit('slot') ? 'middleware: [ ]' : 'ด่าน';
  const slipLabel = lit('same-slip') ? 'ใบเบิกเดิม' : '1 ใบ';
  const loopLabel = lit('hook') ? 'wrapToolCall' : 'ลองใหม่';
  return (
    <Svg w={460} h={300} label={`ครัวเขียนใบเบิก ด่านวิ่งไปหยิบของ ${today ? 'วันนี้ไม่มีด่าน ครัวเขียนใบเบิกใหม่เอง' : swallow ? 'tool คืนค่าปกติ ด่านถือว่าสำเร็จ' : 'ด่านลองใหม่ให้เอง'} — ${step}`}>
      {/* the kitchen */}
      <SketchRect seedKey="rt/chef" x={CHEF.x} y={CHEF.y} w={CHEF.w} h={CHEF.h} rounded stroke={today ? danger : INK} strokeWidth={today ? 2.6 : 1.8} />
      <T x={CHEF.x + CHEF.w / 2} y={CHEF.y + 26} size={18} weight={700} fill={today ? danger : INK}>
        ครัว
      </T>
      <T x={CHEF.x + CHEF.w / 2} y={CHEF.y + 50}>โมเดล</T>
      <SketchArrow seedKey="rt/chef-to-slip" x1={CHEF.x + CHEF.w / 2} y1={CHEF.y + CHEF.h + 2} x2={CHEF.x + CHEF.w / 2} y2={SLIP.y - 3} stroke={INK} strokeWidth={1.6} />
      <SketchRect seedKey="rt/slip" x={SLIP.x} y={SLIP.y} w={SLIP.w} h={SLIP.h} rounded stroke={lit('same-slip') ? accent : INK} strokeWidth={lit('same-slip') ? 2.8 : 1.6} fill={lit('same-slip') ? accent : undefined} />
      <T x={SLIP.x + SLIP.w / 2} y={SLIP.y + 15}>ใบเบิก</T>
      <T x={SLIP.x + SLIP.w / 2} y={SLIP.y + 33} mono>
        tool_calls
      </T>

      {/* one slip, many walks */}
      <SketchArrow seedKey="rt/slip-to-band" x1={SLIP.x + SLIP.w + 2} y1={SLIP.y + 23} x2={(today ? TOOL.x : BAND.x) - 3} y2={SLIP.y + 23} stroke={INK} strokeWidth={1.6} />
      <T x={(SLIP.x + SLIP.w + BAND.x) / 2} y={SLIP.y + 4} fill={lit('same-slip') ? accent : INK} weight={lit('same-slip') ? 600 : undefined}>
        {slipLabel}
      </T>

      {/* the counter: the middleware band around the tool call — not there before it is added */}
      {today ? null : (
        <>
          <SketchRect seedKey="rt/band" x={BAND.x} y={BAND.y} w={BAND.w} h={BAND.h} rounded dashed stroke={swallow ? danger : accent} strokeWidth={2} />
          <T x={BAND.x + BAND.w / 2} y={BAND.y + 18} size={lit('slot') ? 16 : 18} weight={700} mono={lit('slot')} fill={lit('slot') ? accent : INK}>
            {bandLabel}
          </T>
        </>
      )}
      <SketchRect seedKey="rt/tool" x={TOOL.x} y={TOOL.y} w={TOOL.w} h={TOOL.h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={TOOL.x + TOOL.w / 2} y={TOOL.y + 26} mono>
        โค้ดรัน tool
      </T>

      {loop ? (
        <>
          <T x={296} y={144} size={20} weight={700} fill={danger}>
            ✗
          </T>
          <T x={332} y={144} size={20} weight={700} fill={danger}>
            ✗
          </T>
          <T x={368} y={144} size={20} weight={700} fill={ok}>
            ✓
          </T>
          <SketchArrow seedKey="rt/loop" x1={404} y1={150} x2={404} y2={112} stroke={lit('hook') || lit('loop') ? accent : INK} strokeWidth={lit('hook') || lit('loop') ? 2.6 : 1.8} />
          <T x={336} y={172} mono={lit('hook') || lit('loop')} fill={lit('hook') || lit('loop') ? accent : INK} weight={lit('hook') || lit('loop') ? 600 : undefined}>
            {loopLabel}
          </T>
        </>
      ) : null}

      {swallow ? (
        <>
          <T x={332} y={144} size={20} weight={700} fill={danger}>
            ✓
          </T>
          <T x={356} y={172} fill={danger} weight={600}>
            ถือว่าสำเร็จ
          </T>
        </>
      ) : null}

      {today ? (
        <>
          <T x={216} y={56} fill={danger} weight={600}>
            รัน 3 ครั้ง
          </T>
          <T x={216} y={84} fill={danger} weight={600}>
            ครัวเรียก 4
          </T>
          <SketchArrow seedKey="rt/back" x1={BACK.x - 2} y1={236} x2={170} y2={148} stroke={danger} strokeWidth={2.2} dashed />
          <T x={216} y={252} fill={danger} weight={600}>
            เขียนใหม่
          </T>
        </>
      ) : null}

      {/* the counter hands one tool message back */}
      <SketchArrow seedKey="rt/band-to-back" x1={BAND.x + BAND.w / 2} y1={today ? TOOL.y + TOOL.h + 2 : BAND.y + BAND.h + 2} x2={BACK.x + BACK.w / 2} y2={BACK.y - 3} stroke={swallow ? danger : INK} strokeWidth={swallow ? 2.6 : 1.6} />
      <SketchRect seedKey="rt/back" x={BACK.x} y={BACK.y} w={BACK.w} h={BACK.h} rounded stroke={today ? danger : INK} strokeWidth={today ? 2.6 : 1.6} />
      <T x={BACK.x + BACK.w / 2} y={BACK.y + 23} fill={today ? danger : INK}>
        {today ? 'ใบส่งของ error' : 'ใบส่งของ 1 ใบ'}
      </T>
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Timeline: the first attempt, then the retries and what the code waits between them.
// Steps: count (which boxes maxRetries counts), first (initialDelayMs), backoff (× backoffFactor),
// cap (maxDelayMs), jitter (±25%), again (three slips × three attempts).

export type TimelineStep = 'count' | 'first' | 'backoff' | 'cap' | 'jitter' | 'again';

const ROW = { x: 48, w: 250, h: 44 };
const ROWS = [14, 88, 162, 236];
const WAITS = [73, 147, 221];

export function Timeline({ step }: { step: TimelineStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');

  if (step === 'again') {
    const group = { x: 70 };
    return (
      <Svg w={460} h={300} label="สามใบเบิก ใบละสามครั้ง รวมเก้าครั้ง">
        {[0, 1, 2].map((n) => (
          <g key={n}>
            <T x={group.x + n * 145} y={38} fill={n === 2 ? danger : INK} weight={600}>
              {`ใบเบิก ${n + 1}`}
            </T>
            {[0, 1, 2].map((k) => (
              <T key={k} x={group.x + n * 145} y={86 + k * 44} size={20} weight={700} fill={k === 2 ? ok : danger}>
                {k === 2 ? '✓' : '✗'}
              </T>
            ))}
          </g>
        ))}
        <T x={230} y={248} size={18} weight={700} fill={danger}>
          รวม 9 ครั้ง
        </T>
      </Svg>
    );
  }

  const labels = ['ครั้งแรก', 'ลองใหม่ 1', 'ลองใหม่ 2', 'หมดสิทธิ์'];
  const waits = ['รอ 50 ms', 'รอ 100 ms', 'รอ 200 ms'];
  return (
    <Svg w={460} h={310} label={`สี่ช่อง: ครั้งแรก ลองใหม่สองครั้ง แล้วหมดสิทธิ์ — ${step}`}>
      {ROWS.map((y, index) => {
        const last = index === 3;
        const lit = step === 'count' && (index === 1 || index === 2);
        return (
          <g key={y}>
            <SketchRect
              seedKey={`tl/row/${index}`}
              x={ROW.x}
              y={y}
              w={ROW.w}
              h={ROW.h}
              rounded
              stroke={last ? danger : lit ? accent : INK}
              strokeWidth={lit ? 2.8 : 1.6}
              fill={lit ? accent : undefined}
            />
            <T x={ROW.x + ROW.w / 2} y={y + ROW.h / 2} fill={last ? danger : INK} weight={lit ? 600 : undefined}>
              {labels[index]}
            </T>
          </g>
        );
      })}

      {WAITS.map((y, index) => {
        const lit = (step === 'first' && index === 0) || (step === 'backoff' && index === 1);
        return (
          <g key={y}>
            <T x={ROW.x + ROW.w / 2} y={y} fill={lit ? accent : MUTED} weight={lit ? 700 : undefined}>
              {step === 'jitter' ? `${waits[index]} ±25%` : waits[index]}
            </T>
          </g>
        );
      })}

      {step === 'count' ? (
        <>
          <SketchLine seedKey="tl/count" x1={316} y1={ROWS[1]} x2={316} y2={ROWS[2] + ROW.h} stroke={accent} strokeWidth={2.2} />
          <SketchLine seedKey="tl/count-top" x1={316} y1={ROWS[1]} x2={330} y2={ROWS[1]} stroke={accent} strokeWidth={2.2} />
          <SketchLine seedKey="tl/count-end" x1={316} y1={ROWS[2] + ROW.h} x2={330} y2={ROWS[2] + ROW.h} stroke={accent} strokeWidth={2.2} />
          <T x={384} y={ROWS[1] + 58} mono fill={accent} weight={700}>
            maxRetries 2
          </T>
        </>
      ) : null}
      {step === 'first' ? (
        <T x={382} y={WAITS[0]} mono fill={accent} weight={600}>
          initialDelayMs
        </T>
      ) : null}
      {step === 'backoff' ? (
        <T x={382} y={WAITS[1]} mono fill={accent} weight={600}>
          backoffFactor
        </T>
      ) : null}
      {step === 'cap' ? (
        <>
          <SketchLine seedKey="tl/cap-a" x1={306} y1={WAITS[0]} x2={320} y2={WAITS[0]} stroke={accent} strokeWidth={2} />
          <SketchLine seedKey="tl/cap-b" x1={306} y1={WAITS[2]} x2={320} y2={WAITS[2]} stroke={accent} strokeWidth={2} />
          <SketchLine seedKey="tl/cap-c" x1={320} y1={WAITS[0]} x2={320} y2={WAITS[2]} stroke={accent} strokeWidth={2} />
          <T x={382} y={WAITS[1] - 10} fill={accent} weight={600}>
            เพดาน
          </T>
          <T x={382} y={WAITS[1] + 12} mono fill={accent} weight={600}>
            60,000 ms
          </T>
        </>
      ) : null}
      {step === 'jitter' ? (
        <T x={382} y={WAITS[2]} mono fill={accent} weight={600}>
          jitter
        </T>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Gate: an error walks to the gate (retryOn); the ones it lets through are walked again, the others
// leave at once — and what happens when the attempts are spent (onFailure).

export type GateStep = 'whole' | 'gate' | 'fn' | 'tools' | 'after' | 'wrong';

const SLIP_A = { x: 14, y: 44, w: 142, h: 40 };
const SLIP_B = { x: 14, y: 116, w: 142, h: 40 };
const GATE = { x: 206, y: 60, w: 86, h: 80 };
const YES = { x: 352, y: 58, w: 94, h: 52 };
const NO = { x: 352, y: 114, w: 94, h: 52 };
const OUT_1 = { x: 300, y: 180, w: 146, h: 30 };
const OUT_2 = { x: 300, y: 222, w: 146, h: 30 };

export function Gate({ step }: { step: GateStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const wrong = step === 'wrong';
  const gateLit = step === 'gate' || step === 'fn' || step === 'whole';
  const afterLit = step === 'after';
  return (
    <Svg w={460} h={300} label={`ประตูคัด error: network error ผ่านไปลองใหม่, AuthError ออกทันที — ${step}`}>
      <SketchRect seedKey="gt/slip-a" x={SLIP_A.x} y={SLIP_A.y} w={SLIP_A.w} h={SLIP_A.h} rounded stroke={INK} strokeWidth={1.6} />
      <T x={SLIP_A.x + SLIP_A.w / 2} y={SLIP_A.y + SLIP_A.h / 2} mono>
        network error
      </T>
      <SketchRect seedKey="gt/slip-b" x={SLIP_B.x} y={SLIP_B.y} w={SLIP_B.w} h={SLIP_B.h} rounded stroke={wrong ? danger : INK} strokeWidth={wrong ? 2.6 : 1.6} />
      <T x={SLIP_B.x + SLIP_B.w / 2} y={SLIP_B.y + SLIP_B.h / 2} mono fill={wrong ? danger : INK}>
        AuthError
      </T>

      <SketchArrow seedKey="gt/in-a" x1={SLIP_A.x + SLIP_A.w + 2} y1={SLIP_A.y + 20} x2={GATE.x - 3} y2={GATE.y + 24} stroke={INK} strokeWidth={1.6} />
      {wrong ? null : (
        <SketchArrow seedKey="gt/in-b" x1={SLIP_B.x + SLIP_B.w + 2} y1={SLIP_B.y + 20} x2={GATE.x - 3} y2={GATE.y + 56} stroke={INK} strokeWidth={1.6} />
      )}

      {wrong ? <SketchArrow seedKey="gt/wrong" x1={SLIP_B.x + SLIP_B.w + 2} y1={SLIP_B.y + 12} x2={YES.x - 6} y2={YES.y + 44} stroke={danger} strokeWidth={2.4} /> : null}
      {wrong ? (
        <T x={110} y={200} fill={danger} weight={600}>
          ทั้งที่ไม่ควรลอง
        </T>
      ) : null}
      <SketchRect seedKey="gt/gate" x={GATE.x} y={GATE.y} w={GATE.w} h={GATE.h} rounded stroke={wrong ? danger : gateLit ? accent : INK} strokeWidth={gateLit || wrong ? 2.8 : 1.8} fill={gateLit ? accent : undefined} />
      <T x={GATE.x + GATE.w / 2} y={GATE.y + GATE.h / 2} mono weight={600}>
        retryOn
      </T>

      <SketchArrow seedKey="gt/out-yes" x1={GATE.x + GATE.w + 2} y1={GATE.y + 24} x2={YES.x - 3} y2={YES.y + 26} stroke={INK} strokeWidth={1.6} />
      <SketchRect seedKey="gt/yes" x={YES.x} y={YES.y} w={YES.w} h={YES.h} rounded stroke={INK} strokeWidth={1.6} />
      <T x={YES.x + YES.w / 2} y={YES.y + YES.h / 2} fill={INK}>
        ลองใหม่
      </T>

      <SketchArrow seedKey="gt/out-no" x1={GATE.x + GATE.w + 2} y1={GATE.y + 56} x2={NO.x - 3} y2={NO.y + 26} stroke={INK} strokeWidth={1.6} />
      <SketchRect seedKey="gt/no" x={NO.x} y={NO.y} w={NO.w} h={NO.h} rounded stroke={INK} strokeWidth={1.6} />
      <T x={NO.x + NO.w / 2} y={NO.y + NO.h / 2} fill={INK}>
        ไม่ลอง
      </T>

      <SketchArrow seedKey="gt/to-after" x1={NO.x + NO.w / 2} y1={NO.y + NO.h + 2} x2={OUT_1.x + OUT_1.w / 2} y2={OUT_1.y - 3} stroke={afterLit ? accent : INK} strokeWidth={afterLit ? 2.6 : 1.6} />
      <SketchRect seedKey="gt/out-1" x={OUT_1.x} y={OUT_1.y} w={OUT_1.w} h={OUT_1.h} rounded stroke={afterLit ? accent : INK} strokeWidth={afterLit ? 2.8 : 1.6} fill={afterLit ? accent : undefined} />
      <T x={OUT_1.x + OUT_1.w / 2} y={OUT_1.y + OUT_1.h / 2} mono>
        ToolMessage
      </T>
      <SketchLine seedKey="gt/between" x1={OUT_1.x + OUT_1.w / 2} y1={OUT_1.y + OUT_1.h + 1} x2={OUT_1.x + OUT_1.w / 2} y2={OUT_2.y - 1} stroke={MUTED} strokeWidth={1.4} dashed />
      <SketchRect seedKey="gt/out-2" x={OUT_2.x} y={OUT_2.y} w={OUT_2.w} h={OUT_2.h} rounded stroke={afterLit ? accent : INK} strokeWidth={afterLit ? 2.8 : 1.6} fill={afterLit ? accent : undefined} />
      <T x={OUT_2.x + OUT_2.w / 2} y={OUT_2.y + OUT_2.h / 2} mono>
        throw
      </T>
      <T x={330} y={168} anchor="end" fill={afterLit ? accent : MUTED} weight={afterLit ? 700 : undefined}>
        onFailure
      </T>

      {step === 'fn' ? (
        <T x={249} y={34} mono fill={accent} weight={600}>
          {'(error) => true / false'}
        </T>
      ) : null}
      {step === 'tools' ? (
        <>
          <SketchRect seedKey="gt/tool-box" x={176} y={4} w={154} h={32} rounded stroke={accent} strokeWidth={2.2} />
          <T x={253} y={20} mono fill={accent} weight={600}>
            flaky_lookup
          </T>
          <T x={348} y={20} fill={accent} weight={600}>
            tools
          </T>
          <SketchArrow seedKey="gt/tool-arrow" x1={251} y1={37} x2={249} y2={57} stroke={accent} strokeWidth={2.2} />
        </>
      ) : null}
    </Svg>
  );
}

/** Steps stacked top to bottom (a row of four is too small on a phone), each joined to the next by an arrow down. */
export function StepStack({ steps, highlight, mono = false }: { steps: string[]; highlight?: number; mono?: boolean }) {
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
            <SketchRect seedKey={`ss/${index}`} x={40} y={y} w={W - 80} h={BOX} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.8 : 1.6} fill={lit ? accent : undefined} />
            <T x={W / 2} y={y + BOX / 2} mono={mono} weight={lit ? 600 : undefined}>
              {step}
            </T>
            {index < steps.length - 1 ? <SketchArrow seedKey={`ss/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.8} /> : null}
          </g>
        );
      })}
    </Svg>
  );
}
