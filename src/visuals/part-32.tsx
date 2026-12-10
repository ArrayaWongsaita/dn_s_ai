// Part 32's drawings: the CLI as the person at the HITL counter (the turn stops and waits),
// the slips with the decisions that must line up under them, and the loop that keeps asking.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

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
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight, mono } = props;
  // 480 wide shrinks to about 360 px on a phone; 17 is the smallest label that stays readable there.
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      dominantBaseline="central"
      fontSize={Math.max(17, size)}
      fill={fill}
      fontWeight={weight}
      fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}
    >
      {children}
    </text>
  );
}

function Svg({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox="0 0 480 340" role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

/* ------------------------------------------------------------------ *
 * ResumeDesk: who asks whom in one turn
 * ------------------------------------------------------------------ */

export type ResumeStep = 'scripted' | 'turn' | 'paused' | 'early';

const TERM = { x: 12, y: 12, w: 456, h: 104 };
const COUNTER = { x: 12, y: 168, w: 248, h: 158 };
const DRAWER = { x: 272, y: 168, w: 196, h: 158 };

type Line = { text: string; tone?: 'ink' | 'accent' | 'muted' | 'danger'; mono?: boolean; weight?: number };

function terminalLines(step: ResumeStep): Line[] {
  if (step === 'scripted') {
    return [
      { text: 'คุณ: ลบรายการ id 9' },
      { text: 'decisions: [{ type: "approve" }]', tone: 'accent', mono: true },
    ];
  }
  if (step === 'paused') {
    return [
      { text: 'คุณ: ลบรายการ id 9' },
      { text: 'ยังไม่มีคำตอบ', tone: 'muted' },
    ];
  }
  if (step === 'early') {
    return [
      { text: 'คุณ: ลบรายการ id 9' },
      { text: 'AI:', tone: 'danger', weight: 700 },
    ];
  }
  return [
    { text: 'คุณ: ลบรายการ id 9' },
    { text: 'อนุมัติ? (y/n): _', tone: 'accent', weight: 700 },
  ];
}

export function ResumeDesk({ step }: { step: ResumeStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const scripted = step === 'scripted';
  const paused = step === 'paused';
  const lines = terminalLines(step);
  const tone = (line: Line) => (line.tone === 'accent' ? accent : line.tone === 'muted' ? MUTED : line.tone === 'danger' ? danger : INK);

  return (
    <Svg label="เทอร์มินัลของ CLI ด้านบน เคาน์เตอร์ HITL ที่ถือใบเบิก delete_expense ด้านล่างซ้าย และลิ้นชักที่เก็บ thread ด้านล่างขวา">
      {/* ---------------- the terminal: the person at the counter ---------------- */}
      <SketchRect seedKey="rd/term" x={TERM.x} y={TERM.y} w={TERM.w} h={TERM.h} rounded stroke={INK} strokeWidth={1.8} />
      <SketchLine seedKey="rd/term-bar" x1={TERM.x} y1={TERM.y + 30} x2={TERM.x + TERM.w} y2={TERM.y + 30} stroke={MUTED} strokeWidth={1.2} />
      <T x={TERM.x + 16} y={TERM.y + 15} anchor="start" weight={700}>
        CLI
      </T>
      {lines.map((line, index) => (
        <T key={`${step}-${index}`} x={TERM.x + 18} y={62 + index * 26} anchor="start" fill={tone(line)} mono={line.mono} weight={line.weight}>
          {line.text}
        </T>
      ))}

      {/* ---------------- arrows: the question down, the Command back up ---------------- */}
      <SketchArrow
        seedKey={`rd/ask/${step}`}
        x1={148}
        y1={120}
        x2={148}
        y2={162}
        stroke={step === 'turn' ? accent : MUTED}
        strokeWidth={2}
        dashed={step !== 'turn'}
      />
      <SketchArrow
        seedKey={`rd/back/${step}`}
        x1={344}
        y1={162}
        x2={344}
        y2={120}
        stroke={scripted ? success : MUTED}
        strokeWidth={2}
        dashed={!scripted}
      />
      {scripted ? (
        <T x={160} y={141} anchor="start" fill={danger}>
          ไม่ถาม
        </T>
      ) : null}
      {step === 'turn' ? (
        <T x={160} y={141} anchor="start" fill={accent}>
          ถาม
        </T>
      ) : null}
      {scripted || step === 'turn' ? (
        <T x={332} y={141} anchor="end" fill={scripted ? success : MUTED} mono={scripted}>
          Command
        </T>
      ) : null}

      {/* ---------------- the counter and the slip it holds ---------------- */}
      <SketchRect seedKey="rd/counter" x={COUNTER.x} y={COUNTER.y} w={COUNTER.w} h={COUNTER.h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={COUNTER.x + COUNTER.w / 2} y={COUNTER.y + 22} weight={700}>
        เคาน์เตอร์ HITL
      </T>
      <SketchRect
        seedKey="rd/slip"
        x={COUNTER.x + 14}
        y={COUNTER.y + 34}
        w={COUNTER.w - 28}
        h={96}
        rounded
        stroke={scripted ? MUTED : accent}
        strokeWidth={scripted ? 1.6 : 2.2}
        dashed={scripted || paused}
      />
      <T x={COUNTER.x + COUNTER.w / 2} y={COUNTER.y + 62} weight={700} fill={scripted ? MUTED : INK}>
        delete_expense
      </T>
      <T x={COUNTER.x + COUNTER.w / 2} y={COUNTER.y + 94} mono fill={scripted ? MUTED : INK}>
        {'args { id: 9 }'}
      </T>

      {/* ---------------- the drawer: the thread that holds the paused state ---------------- */}
      <SketchRect
        seedKey="rd/drawer"
        x={DRAWER.x}
        y={DRAWER.y}
        w={DRAWER.w}
        h={DRAWER.h}
        rounded
        stroke={paused ? accent : MUTED}
        strokeWidth={paused ? 2.4 : 1.5}
        dashed={!paused}
        fill={paused ? accent : undefined}
        fillOpacity={paused ? 0.1 : undefined}
      />
      <T x={DRAWER.x + DRAWER.w / 2} y={DRAWER.y + 22} weight={700} fill={paused ? accent : INK}>
        ลิ้นชัก
      </T>
      <T x={DRAWER.x + DRAWER.w / 2} y={DRAWER.y + 52} mono fill={MUTED}>
        thread_id
      </T>
      <T x={DRAWER.x + DRAWER.w / 2} y={DRAWER.y + 78} mono fill={MUTED}>
        expense-cli-hitl
      </T>
      {paused ? (
        <>
          <T x={DRAWER.x + DRAWER.w / 2} y={DRAWER.y + 108} mono fill={accent} weight={700}>
            __interrupt__
          </T>
          <T x={DRAWER.x + DRAWER.w / 2} y={DRAWER.y + 136} mono fill={MUTED}>
            actionRequests: 1
          </T>
        </>
      ) : (
        <T x={DRAWER.x + DRAWER.w / 2} y={DRAWER.y + 108} fill={MUTED}>
          state ที่หยุด
        </T>
      )}
    </Svg>
  );
}

/* ------------------------------------------------------------------ *
 * SlipOrder: two slips, one answer each, decisions in the same order
 * ------------------------------------------------------------------ */

const COL_A = { x: 52, w: 180 };
const COL_B = { x: 268, w: 180 };
const SLIP_Y = { y: 14, h: 86 };
const CHIP_Y = { y: 118, h: 38 };
const DEC_Y = { y: 204, h: 70 };

export function SlipOrder({ step, highlight }: { step: 'pair' | 'answers' | 'mismatch'; highlight?: 'slips' }) {
  const accent = roleColour('accent');
  const primary = roleColour('primary');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const answered = step !== 'pair';
  const filled = step !== 'pair';
  const lit = highlight === 'slips';

  const slip = (x: number, n: number, id: number) => (
    <g key={`slip-${n}`}>
      <SketchRect
        seedKey={`so/slip/${n}`}
        x={x}
        y={SLIP_Y.y}
        w={COL_A.w}
        h={SLIP_Y.h}
        rounded
        stroke={lit ? accent : INK}
        strokeWidth={lit ? 2.6 : 1.8}
        fill={lit ? accent : undefined}
        fillOpacity={lit ? 0.1 : undefined}
      />
      <T x={x + COL_A.w / 2} y={SLIP_Y.y + 46} weight={700}>
        delete_expense
      </T>
      <T x={x + COL_A.w / 2} y={SLIP_Y.y + 74} mono>
        {`args { id: ${id} }`}
      </T>
      <SketchRect seedKey={`so/num/${n}`} x={x + 8} y={SLIP_Y.y + 8} w={24} h={24} rounded stroke={INK} strokeWidth={1.6} />
      <T x={x + 20} y={SLIP_Y.y + 20} weight={700}>
        {n}
      </T>
    </g>
  );

  const chip = (x: number, answer: string) => (
    <g key={`chip-${answer}`}>
      <SketchRect
        seedKey={`so/chip/${answer}`}
        x={x}
        y={CHIP_Y.y}
        w={COL_A.w}
        h={CHIP_Y.h}
        rounded
        stroke={answered ? primary : MUTED}
        strokeWidth={answered ? 2 : 1.5}
        dashed={!answered}
      />
      <T x={x + COL_A.w / 2} y={CHIP_Y.y + CHIP_Y.h / 2} fill={answered ? primary : MUTED} weight={answered ? 700 : undefined}>
        {answered ? `ตอบ ${answer}` : 'รอคำตอบ'}
      </T>
    </g>
  );

  const decision = (x: number, n: number, first: string, second: string, colour: string, missing = false) => (
    <g key={`dec-${n}`}>
      <SketchRect
        seedKey={`so/dec/${n}`}
        x={x}
        y={DEC_Y.y}
        w={COL_A.w}
        h={DEC_Y.h}
        rounded
        stroke={missing ? danger : filled ? colour : MUTED}
        strokeWidth={missing ? 2.4 : filled ? 2.2 : 1.5}
        dashed={missing || !filled}
        fill={filled ? colour : undefined}
        fillOpacity={filled ? 0.12 : undefined}
      />
      <T x={x + COL_A.w / 2} y={DEC_Y.y + 25} weight={700} fill={missing ? danger : filled ? colour : MUTED} mono={!filled}>
        {missing ? 'ขาด' : filled ? first : `decisions[${n}]`}
      </T>
      {filled && !missing ? (
        <T x={x + COL_A.w / 2} y={DEC_Y.y + 52} fill={MUTED}>
          {second}
        </T>
      ) : null}
    </g>
  );

  return (
    <Svg label="ใบเบิก delete_expense สองใบเรียงเป็นใบที่ 1 และ 2 มีคำตอบของแต่ละใบอยู่ใต้ใบ แล้วมี decisions อยู่ใต้อีกชั้น">
      {slip(COL_A.x, 1, 22)}
      {slip(COL_B.x, 2, 21)}
      {chip(COL_A.x, 'n')}
      {chip(COL_B.x, 'y')}
      <T x={250} y={182} fill={MUTED}>
        decisions
      </T>
      {decision(COL_A.x, 0, 'reject', 'ไม่รัน + message', danger, step === 'mismatch')}
      {decision(COL_B.x, 1, 'approve', 'รัน tool ตาม args', success)}
      {step === 'mismatch' ? (
        <T x={250} y={310} mono fill={danger} weight={700}>
          decisions: 1 requests: 2
        </T>
      ) : (
        <T x={250} y={310} fill={MUTED}>
          1 ใบ = 1 คำตอบ
        </T>
      )}
    </Svg>
  );
}

const L_IN = { x: 48, y: 10, w: 220, h: 46 };
const L_Q = { x: 48, y: 84, w: 220, h: 46 };
const L_A = { x: 48, y: 158, w: 220, h: 46 };
const L_C = { x: 48, y: 232, w: 220, h: 46 };
const L_X = { x: 330, y: 84, w: 138, h: 46 };
const L_N = { x: 330, y: 176, w: 138, h: 70 };

export function TurnLoop({ step }: { step: 'loop' | 'again' | 'if' }) {
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const again = step === 'again';
  const broken = step === 'if';

  return (
    <Svg label="วงของหนึ่งเทิร์น: agent.invoke ลงมาถามว่ามี __interrupt__ ไหม ถ้ามีก็ถามทีละใบแล้วส่ง Command กลับขึ้นไป ถ้าไม่มีก็ออกไปพิมพ์ AI">
      {/* the loop-back line, drawn first so the boxes sit on top */}
      <SketchLine seedKey="tl/back-h" x1={L_C.x} y1={255} x2={24} y2={255} stroke={broken ? danger : accent} strokeWidth={2} dashed={broken} />
      <SketchLine seedKey="tl/back-v" x1={24} y1={255} x2={24} y2={33} stroke={broken ? danger : accent} strokeWidth={2} dashed={broken} />
      <SketchArrow seedKey="tl/back-top" x1={24} y1={33} x2={44} y2={33} stroke={broken ? danger : accent} strokeWidth={2} dashed={broken} />
      {broken ? (
        <>
          <SketchLine seedKey="tl/x1" x1={15} y1={140} x2={33} y2={158} stroke={danger} strokeWidth={2.6} />
          <SketchLine seedKey="tl/x2" x1={33} y1={140} x2={15} y2={158} stroke={danger} strokeWidth={2.6} />
        </>
      ) : null}

      <SketchRect seedKey="tl/invoke" x={L_IN.x} y={L_IN.y} w={L_IN.w} h={L_IN.h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={L_IN.x + L_IN.w / 2} y={L_IN.y + L_IN.h / 2} mono>
        agent.invoke
      </T>

      <SketchRect seedKey="tl/q" x={L_Q.x} y={L_Q.y} w={L_Q.w} h={L_Q.h} rounded stroke={accent} strokeWidth={2.2} fill={accent} fillOpacity={0.1} />
      <T x={L_Q.x + L_Q.w / 2} y={L_Q.y + L_Q.h / 2} mono fill={accent} weight={700}>
        __interrupt__ ?
      </T>

      <SketchRect seedKey="tl/ask" x={L_A.x} y={L_A.y} w={L_A.w} h={L_A.h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={L_A.x + L_A.w / 2} y={L_A.y + L_A.h / 2}>
        ถามทีละใบ
      </T>

      <SketchRect seedKey="tl/command" x={L_C.x} y={L_C.y} w={L_C.w} h={L_C.h} rounded stroke={INK} strokeWidth={1.8} />
      <T x={L_C.x + L_C.w / 2} y={L_C.y + L_C.h / 2} mono>
        Command({'{'} resume {'}'})
      </T>

      <SketchRect
        seedKey="tl/print"
        x={L_X.x}
        y={L_X.y}
        w={L_X.w}
        h={L_X.h}
        rounded
        stroke={broken ? danger : success}
        strokeWidth={broken ? 1.6 : 2.2}
        dashed={broken}
        fill={broken ? undefined : success}
        fillOpacity={broken ? undefined : 0.1}
      />
      <T x={L_X.x + L_X.w / 2} y={L_X.y + L_X.h / 2} fill={broken ? danger : success} weight={700}>
        {broken ? 'AI:' : 'พิมพ์ AI'}
      </T>

      <SketchArrow seedKey="tl/a1" x1={158} y1={56} x2={158} y2={80} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="tl/a2" x1={158} y1={130} x2={158} y2={154} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="tl/a3" x1={268} y1={107} x2={326} y2={107} stroke={success} strokeWidth={1.8} />
      <T x={172} y={68} anchor="start" fill={MUTED}>
        มี
      </T>
      <T x={297} y={122} fill={MUTED}>
        ไม่มี
      </T>

      {again ? (
        <>
          <SketchRect seedKey="tl/new" x={L_N.x} y={L_N.y} w={L_N.w} h={L_N.h} rounded stroke={accent} strokeWidth={2.4} fill={accent} fillOpacity={0.12} />
          <T x={L_N.x + L_N.w / 2} y={L_N.y + 24} fill={accent} weight={700}>
            ใบใหม่
          </T>
          <T x={L_N.x + L_N.w / 2} y={L_N.y + 52} mono>
            id 23
          </T>
          <SketchArrow seedKey="tl/a4" x1={326} y1={205} x2={272} y2={188} stroke={accent} strokeWidth={1.8} />
        </>
      ) : null}
    </Svg>
  );
}
