// Part 24's drawings: the counter that runs the same slip again (Retry), the two ways a tool call can
// end (Signal), the attempts and the waits between them (Tries), three slips of three calls (Slips),
// and the gate that sorts errors before a retry (Gate).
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
// Retry: the kitchen writes one requisition; the counter (the middleware) runs the same call again
// and again inside itself, so the kitchen sees one delivery slip, not three.
// Steps: today (no counter: the kitchen writes a new slip), band (the counter, three attempts),
// same (the same slip, the same arguments), hook (wrapToolCall: the hook that wraps the call).

export type RetryStep = 'today' | 'band' | 'same' | 'hook';

const CHEF = { x: 12, y: 24, w: 152, h: 84 };
const SLIP = { x: 12, y: 140, w: 152, h: 62 };
const BAND = { x: 240, y: 24, w: 208, h: 244 };
const TOOL = { x: 256, y: 182, w: 176, h: 66 };
const BACK = { x: 240, y: 284, w: 208, h: 34 };

export function Retry({ step }: { step: RetryStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const today = step === 'today';
  const same = step === 'same';
  const hook = step === 'hook';
  return (
    <Svg
      w={460}
      h={330}
      label={
        today
          ? 'ครัวเขียนใบเบิก โค้ดรัน tool ล้มเหลว ใบส่งของสถานะ error กลับไปถึงครัว แล้วครัวเขียนใบเบิกใหม่'
          : 'ครัวเขียนใบเบิกใบเดียว ด่าน middleware เรียก tool ซ้ำจนสำเร็จ แล้วส่งใบส่งของใบเดียวกลับถึงครัว'
      }
    >
      {/* the kitchen, the model */}
      <SketchRect seedKey="rt/chef" x={CHEF.x} y={CHEF.y} w={CHEF.w} h={CHEF.h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={88} y={52} size={18} weight={700}>
        ครัว
      </T>
      <T x={88} y={82}>โมเดล</T>
      <SketchArrow seedKey="rt/chef-slip" x1={88} y1={110} x2={88} y2={136} stroke={INK} strokeWidth={1.6} />

      {/* the slip: one tool call */}
      <SketchRect seedKey="rt/slip" x={SLIP.x} y={SLIP.y} w={SLIP.w} h={SLIP.h} rounded stroke={same ? accent : INK} strokeWidth={same ? 2.8 : 1.6} fill={same ? accent : undefined} />
      <T x={88} y={160}>ใบเบิก</T>
      <T x={88} y={186} mono>
        tool_calls
      </T>

      {/* the slip goes to the counter, or straight to the tool when there is no counter */}
      <SketchArrow seedKey="rt/slip-in" x1={166} y1={171} x2={(today ? TOOL.x : BAND.x) - 4} y2={today ? TOOL.y + 13 : 171} stroke={INK} strokeWidth={1.6} />
      {same ? (
        <T x={232} y={148} anchor="end" fill={accent} weight={600}>
          ใบเดิม
        </T>
      ) : null}

      {/* the counter: the middleware band around the tool call */}
      {today ? null : (
        <>
          <SketchRect seedKey="rt/band" x={BAND.x} y={BAND.y} w={BAND.w} h={BAND.h} rounded dashed stroke={hook ? accent : INK} strokeWidth={hook ? 2.6 : 1.8} fill={hook ? accent : undefined} />
          <T x={344} y={56} size={hook ? 16 : 17} weight={700} mono={hook} fill={hook ? accent : INK}>
            {hook ? 'wrapToolCall' : 'ด่าน'}
          </T>
          {hook ? null : (
            <T x={344} y={84} mono>
              middleware
            </T>
          )}
          <T x={344} y={112} fill={danger}>ครั้งที่ 1 ✗</T>
          <T x={344} y={136} fill={danger}>ครั้งที่ 2 ✗</T>
          <T x={344} y={160} fill={ok}>ครั้งที่ 3 ✓</T>
        </>
      )}

      {/* the tool's code */}
      <SketchRect seedKey="rt/tool" x={TOOL.x} y={TOOL.y} w={TOOL.w} h={TOOL.h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={344} y={215}>โค้ดรัน tool</T>

      {/* one delivery slip back to the kitchen */}
      <SketchArrow seedKey="rt/out" x1={344} y1={today ? TOOL.y + TOOL.h + 2 : BAND.y + BAND.h + 2} x2={344} y2={BACK.y - 3} stroke={INK} strokeWidth={1.6} />
      <SketchRect seedKey="rt/back" x={BACK.x} y={BACK.y} w={BACK.w} h={BACK.h} rounded stroke={today ? danger : INK} strokeWidth={today ? 2.6 : 1.6} />
      <T x={344} y={301} fill={today ? danger : INK}>
        {today ? 'ใบส่งของ status error' : 'ใบส่งของ 1 ใบ'}
      </T>

      {/* without the counter the kitchen has to write the slip again */}
      {today ? (
        <>
          <SketchLine seedKey="rt/back-line" x1={238} y1={301} x2={208} y2={301} stroke={danger} strokeWidth={2} dashed />
          <SketchArrow seedKey="rt/back-up" x1={204} y1={298} x2={176} y2={116} stroke={danger} strokeWidth={2} dashed />
          <T x={86} y={252} fill={danger} weight={600}>
            เขียนใบเบิกใหม่
          </T>
        </>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Signal: what the counter counts as a failure. Throwing ends the call as a failure and the counter
// retries; a returned value ends it as a success, whatever is inside it.

export type SignalStep = 'throw' | 'return';

export function Signal({ step }: { step: SignalStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const throws = step === 'throw';
  return (
    <Svg w={460} h={172} label={throws ? 'throw จบด้วยล้มเหลว ด่านจึงลองใหม่; return จบด้วยสำเร็จ ด่านปล่อยผ่าน' : 'return คืน object ที่บอก error ข้างในก็ยังนับว่าสำเร็จ ด่านจึงไม่ลองใหม่'}>
      <SketchRect seedKey="sg/throw" x={12} y={20} w={210} h={52} rounded stroke={throws ? accent : INK} strokeWidth={throws ? 2.6 : 1.6} fill={throws ? accent : undefined} />
      <T x={117} y={46} mono>
        throw new Error()
      </T>
      <SketchArrow seedKey="sg/a1" x1={228} y1={46} x2={272} y2={46} stroke={throws ? accent : MUTED} strokeWidth={1.8} />
      <T x={376} y={46} fill={throws ? danger : MUTED} weight={throws ? 600 : undefined}>
        ✗ ด่านลองใหม่
      </T>

      <SketchRect seedKey="sg/return" x={12} y={96} w={210} h={52} rounded stroke={throws ? INK : danger} strokeWidth={throws ? 1.6 : 2.6} fill={throws ? undefined : danger} />
      <T x={117} y={122} mono>
        {'return { ok: false }'}
      </T>
      <SketchArrow seedKey="sg/a2" x1={228} y1={122} x2={272} y2={122} stroke={throws ? MUTED : danger} strokeWidth={1.8} />
      <T x={376} y={122} fill={throws ? MUTED : danger} weight={throws ? undefined : 600}>
        {throws ? '✓ ปล่อยผ่าน' : '✓ ถือว่าสำเร็จ'}
      </T>
      {throws ? null : (
        <T x={376} y={150} fill={danger} weight={600}>
          ไม่มีการลองใหม่
        </T>
      )}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Tries: the first attempt, the retries after it, and the wait before each retry.
// Steps: whole (no annotation), count (which boxes maxRetries counts), first (initialDelayMs),
// backoff (× backoffFactor), cap (maxDelayMs), jitter (±25%).

export type TriesStep = 'whole' | 'count' | 'first' | 'backoff' | 'cap' | 'jitter';

const ROWS = [14, 82, 150, 218];
const WAITS = [70, 138, 206];
const ROW_LABELS = ['ครั้งแรก', 'ลองใหม่ 1', 'ลองใหม่ 2', 'หมดสิทธิ์'];
const WAIT_LABELS = ['รอ 50 ms', 'รอ 100 ms', 'รอ 200 ms'];

export function Tries({ step }: { step: TriesStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  return (
    <Svg w={460} h={290} label="สี่ช่อง: ครั้งแรก ลองใหม่สองครั้ง แล้วหมดสิทธิ์ มีเวลารอระหว่างช่อง">
      {ROWS.map((y, index) => {
        const last = index === 3;
        const lit = step === 'count' && (index === 1 || index === 2);
        return (
          <g key={y}>
            <SketchRect
              seedKey={`tr/row/${index}`}
              x={24}
              y={y}
              w={208}
              h={44}
              rounded
              stroke={last ? danger : lit ? accent : INK}
              strokeWidth={lit ? 2.8 : 1.6}
              fill={lit ? accent : undefined}
            />
            <T x={128} y={y + 22} fill={last ? danger : INK} weight={lit ? 600 : undefined}>
              {ROW_LABELS[index]}
            </T>
          </g>
        );
      })}

      {WAITS.map((y, index) => {
        const lit = (step === 'first' && index === 0) || (step === 'backoff' && index === 1) || (step === 'cap' && index === 2) || step === 'jitter';
        return (
          <T key={y} x={128} y={y} fill={lit ? accent : MUTED} weight={lit ? 700 : undefined}>
            {step === 'jitter' ? `${WAIT_LABELS[index]} ±25%` : WAIT_LABELS[index]}
          </T>
        );
      })}

      {step === 'count' ? (
        <>
          <SketchLine seedKey="tr/brace" x1={250} y1={82} x2={250} y2={194} stroke={accent} strokeWidth={2.2} />
          <SketchLine seedKey="tr/brace-top" x1={250} y1={82} x2={264} y2={82} stroke={accent} strokeWidth={2.2} />
          <SketchLine seedKey="tr/brace-end" x1={250} y1={194} x2={264} y2={194} stroke={accent} strokeWidth={2.2} />
          <T x={356} y={138} mono fill={accent} weight={700}>
            maxRetries 2
          </T>
        </>
      ) : null}
      {step === 'first' ? (
        <T x={348} y={70} mono fill={accent} weight={600}>
          initialDelayMs
        </T>
      ) : null}
      {step === 'backoff' ? (
        <>
          <T x={348} y={138} mono fill={accent} weight={600}>
            backoffFactor
          </T>
          <T x={40} y={138} fill={accent} weight={600}>
            ×2
          </T>
          <T x={40} y={206} fill={accent} weight={600}>
            ×2
          </T>
        </>
      ) : null}
      {step === 'cap' ? (
        <>
          <T x={348} y={196} mono fill={accent} weight={600}>
            maxDelayMs
          </T>
          <T x={348} y={224} mono fill={accent} weight={600}>
            60,000 ms
          </T>
        </>
      ) : null}
      {step === 'jitter' ? (
        <T x={348} y={206} mono fill={accent} weight={600}>
          jitter
        </T>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Slips: the model can write a new requisition after an error, and the counter starts again from
// zero for each one — three slips of three attempts make nine calls.

export function Slips() {
  const danger = roleColour('danger');
  const cols = [24, 176, 328];
  return (
    <Svg w={460} h={300} label="สามใบเบิกที่ครัวเขียนใหม่ ใบละสามครั้งที่ tool ถูกเรียก รวมเก้าครั้ง">
      {cols.map((x, n) => (
        <g key={x}>
          <SketchRect seedKey={`sl/slip/${n}`} x={x} y={34} w={120} h={52} rounded stroke={INK} strokeWidth={1.6} />
          <T x={x + 60} y={60} weight={600}>{`ใบเบิก ${n + 1}`}</T>
          {[0, 1, 2].map((k) => (
            <T key={k} x={x + 60} y={118 + k * 40} size={22} weight={700} fill={danger}>
              ✗
            </T>
          ))}
        </g>
      ))}
      <SketchArrow seedKey="sl/a1" x1={148} y1={60} x2={172} y2={60} stroke={INK} strokeWidth={1.6} />
      <SketchArrow seedKey="sl/a2" x1={300} y1={60} x2={324} y2={60} stroke={INK} strokeWidth={1.6} />
      <T x={230} y={262} size={18} weight={700} fill={danger}>
        รวม 9 ครั้ง
      </T>
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Gate: retryOn sorts the errors — the ones worth another try go back to the counter, the others
// leave at once — and what happens when the attempts are spent (onFailure).
// Steps: whole, gate, fn (a function), tools (one tool only), after (onFailure), wrong (a permanent
// error retried anyway).

export type GateStep = 'whole' | 'gate' | 'fn' | 'tools' | 'after' | 'wrong';

const ERR1 = { x: 12, y: 44, w: 158, h: 44 };
const ERR2 = { x: 12, y: 124, w: 158, h: 44 };
const GATE = { x: 200, y: 56, w: 96, h: 104 };
const NO = { x: 320, y: 44, w: 128, h: 44 };
const YES = { x: 320, y: 124, w: 128, h: 44 };
const EX1 = { x: 300, y: 208, w: 148, h: 40 };
const EX2 = { x: 300, y: 262, w: 148, h: 40 };

export function Gate({ step }: { step: GateStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const wrong = step === 'wrong';
  const gateLit = step === 'gate' || step === 'fn' || step === 'tools';
  return (
    <Svg w={460} h={330} label="network error ผ่านประตู retryOn ไปลองใหม่ AuthError ออกทันทีเมื่อกรองแล้ว">
      {/* the two errors */}
      <SketchRect seedKey="gt/err1" x={ERR1.x} y={ERR1.y} w={ERR1.w} h={ERR1.h} rounded stroke={INK} strokeWidth={1.6} />
      <T x={91} y={66} mono>
        network error
      </T>
      <SketchRect seedKey="gt/err2" x={ERR2.x} y={ERR2.y} w={ERR2.w} h={ERR2.h} rounded stroke={wrong ? danger : INK} strokeWidth={wrong ? 2.6 : 1.6} fill={wrong ? danger : undefined} />
      <T x={91} y={146} mono fill={wrong ? danger : INK}>
        AuthError
      </T>

      <SketchArrow seedKey="gt/in1" x1={172} y1={66} x2={196} y2={86} stroke={INK} strokeWidth={1.6} />
      <SketchArrow seedKey="gt/in2" x1={172} y1={146} x2={196} y2={126} stroke={wrong ? danger : INK} strokeWidth={wrong ? 2.4 : 1.6} />

      {/* the gate */}
      <SketchRect seedKey="gt/gate" x={GATE.x} y={GATE.y} w={GATE.w} h={GATE.h} rounded stroke={gateLit ? accent : INK} strokeWidth={gateLit ? 2.8 : 1.8} fill={gateLit ? accent : undefined} />
      <T x={248} y={108} mono weight={600}>
        retryOn
      </T>

      {/* its two exits */}
      <SketchArrow seedKey="gt/out-no" x1={298} y1={86} x2={316} y2={66} stroke={INK} strokeWidth={1.6} />
      <SketchRect seedKey="gt/no" x={NO.x} y={NO.y} w={NO.w} h={NO.h} rounded stroke={INK} strokeWidth={1.6} />
      <T x={384} y={66}>ไม่ลอง</T>

      <SketchArrow seedKey="gt/out-yes" x1={298} y1={126} x2={316} y2={146} stroke={wrong ? danger : INK} strokeWidth={wrong ? 2.4 : 1.6} />
      <SketchRect seedKey="gt/yes" x={YES.x} y={YES.y} w={YES.w} h={YES.h} rounded stroke={wrong ? danger : INK} strokeWidth={wrong ? 2.6 : 1.6} fill={wrong ? danger : undefined} />
      <T x={384} y={146} fill={wrong ? danger : INK}>
        ลองใหม่
      </T>

      {step === 'fn' ? (
        <T x={248} y={30} mono fill={accent} weight={600}>
          (error) =&gt; true / false
        </T>
      ) : null}
      {step === 'tools' ? (
        <T x={248} y={30} mono fill={accent} weight={600}>
          tools: flaky_lookup
        </T>
      ) : null}
      {wrong ? (
        <T x={248} y={200} fill={danger} weight={600}>
          ลองทั้งที่ไม่มีทางผ่าน
        </T>
      ) : null}

      {/* when the attempts are spent */}
      {step === 'after' ? (
        <>
          <SketchArrow seedKey="gt/to-ex" x1={384} y1={170} x2={376} y2={204} stroke={accent} strokeWidth={2.4} />
          <SketchRect seedKey="gt/ex1" x={EX1.x} y={EX1.y} w={EX1.w} h={EX1.h} rounded stroke={accent} strokeWidth={2.6} fill={accent} />
          <T x={374} y={228} mono>
            ToolMessage
          </T>
          <SketchLine seedKey="gt/ex-line" x1={374} y1={250} x2={374} y2={260} stroke={MUTED} strokeWidth={1.4} dashed />
          <SketchRect seedKey="gt/ex2" x={EX2.x} y={EX2.y} w={EX2.w} h={EX2.h} rounded stroke={accent} strokeWidth={2.6} fill={accent} />
          <T x={374} y={282}>โยน error ออกมา</T>
          <T x={196} y={236} mono fill={accent} weight={600}>
            onFailure
          </T>
        </>
      ) : null}
    </Svg>
  );
}
