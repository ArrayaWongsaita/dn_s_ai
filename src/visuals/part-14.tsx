// Part 14's drawings: the inner tool loop that runs every slip of one round (ToolLoop), and the
// two loops of the CLI chat with the history outside the inner one (ChatLoop).
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#6b6b6b';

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

/** A message chip in the history bar; the role's colour is the course's role colour. */
function Chip({ x, y, w, label, role, lit = false }: { x: number; y: number; w: number; label: string; role: 'system' | 'human' | 'ai' | 'tool'; lit?: boolean }) {
  const colour = role === 'system' ? roleColour('secondary') : role === 'human' ? roleColour('primary') : role === 'ai' ? roleColour('success') : roleColour('neutral');
  return (
    <g>
      <SketchRect seedKey={`chip/${x}/${label}`} x={x} y={y} w={w} h={30} rounded stroke={colour} strokeWidth={lit ? 2.8 : 1.8} fill={colour} fillStyle="solid" fillOpacity={lit ? 0.28 : 0.14} />
      <T x={x + w / 2} y={y + 15} size={16} mono weight={lit ? 700 : 600} fill={colour}>
        {label}
      </T>
    </g>
  );
}

// ---------------------------------------------------------------------------------------------
// ToolLoop: one invoke, the response's tool_calls holding two slips, the for that runs each one,
// and the messages bar they are pushed into before invoke runs again.

export type ToolStep = 'slips' | 'tool' | 'again' | 'plain';
export type ToolMark = 'slips' | 'ai' | 'tool' | 'again';

const INVOKE = { x: 116, y: 12, w: 330, h: 64 };
const CALLS = { x: 116, y: 90, w: 330, h: 64 };
const TOOL = { x: 116, y: 176, w: 330, h: 56 };
const BAR = { x: 116, y: 240, w: 330, h: 76 };
const CX = INVOKE.x + INVOKE.w / 2;
const FLOW = 152;

export function ToolLoop({ step, mark }: { step: ToolStep; mark?: ToolMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const plain = step === 'plain';
  const lit = (name: ToolMark) => mark === name && !plain;
  const hasTool = step === 'tool' || step === 'again';
  const hasTools = step === 'again';

  return (
    <Svg w={460} h={330} label="ลูปใน: invoke ได้ tool_calls สองใบ for วิ่งทุกใบเป็น ToolMessage แล้ว push ลง messages">
      {/* the model that was given the tool cards */}
      <SketchRect seedKey="tl/invoke" x={INVOKE.x} y={INVOKE.y} w={INVOKE.w} h={INVOKE.h} rounded stroke={lit('again') ? accent : plain ? danger : INK} strokeWidth={lit('again') ? 2.6 : plain ? 2.4 : 1.7} fill={lit('again') ? accent : undefined} />
      {plain ? (
        <>
          <T x={CX} y={28} size={16} mono weight={600} fill={danger}>invoke llm</T>
          <T x={CX} y={54} size={16} fill={danger}>ไม่ผูก tool</T>
        </>
      ) : (
        <>
          <T x={CX} y={28} size={16} mono weight={600}>invoke</T>
          <T x={CX} y={54} size={16} fill={MUTED}>llmWithTools</T>
        </>
      )}
      <SketchArrow seedKey="tl/down1" x1={FLOW} y1={INVOKE.y + INVOKE.h} x2={FLOW} y2={CALLS.y - 2} stroke={INK} strokeWidth={1.6} />

      {/* the response: an AIMessage whose tool_calls holds the slips */}
      <SketchRect
        seedKey="tl/calls"
        x={CALLS.x}
        y={CALLS.y}
        w={CALLS.w}
        h={CALLS.h}
        rounded
        stroke={INK}
        strokeWidth={1.7}
      />
      <T x={CALLS.x + 12} y={CALLS.y + 16} anchor="start" size={16} mono fill={plain ? MUTED : INK}>response.tool_calls</T>
      {plain ? (
        <T x={CX} y={CALLS.y + 44} size={16} mono weight={600} fill={danger}>tool_calls: []</T>
      ) : (
        <>
          <SketchRect seedKey="tl/slip1" x={136} y={CALLS.y + 28} w={142} h={28} rounded stroke={lit('slips') ? accent : INK} strokeWidth={lit('slips') ? 2.4 : 1.5} fill={lit('slips') ? accent : undefined} />
          <T x={207} y={CALLS.y + 42} size={16}>ใบเบิก 1</T>
          <SketchRect seedKey="tl/slip2" x={290} y={CALLS.y + 28} w={142} h={28} rounded stroke={lit('slips') ? accent : INK} strokeWidth={lit('slips') ? 2.4 : 1.5} fill={lit('slips') ? accent : undefined} />
          <T x={361} y={CALLS.y + 42} size={16}>ใบเบิก 2</T>
        </>
      )}

      {/* the for that runs every slip, and what it returns */}
      {hasTool ? (
        <>
          <SketchArrow seedKey="tl/down2" x1={FLOW} y1={CALLS.y + CALLS.h} x2={FLOW} y2={TOOL.y - 2} stroke={lit('tool') ? accent : INK} strokeWidth={lit('tool') ? 2.4 : 1.6} />
          <T x={FLOW + 24} y={TOOL.y - 12} anchor="start" size={16} fill={lit('tool') ? accent : MUTED}>for ทุกใบ</T>
        </>
      ) : null}
      <SketchRect
        seedKey="tl/tool"
        x={TOOL.x}
        y={TOOL.y}
        w={TOOL.w}
        h={TOOL.h}
        rounded
        stroke={lit('tool') ? accent : plain ? MUTED : INK}
        strokeWidth={lit('tool') ? 2.6 : 1.7}
        dashed={!hasTool || plain}
      />
      <T x={CX} y={TOOL.y + 18} size={16} mono weight={600} fill={hasTool && !plain ? INK : MUTED}>calculateTool.invoke</T>
      <T x={CX} y={TOOL.y + 44} size={16} fill={MUTED}>→ ToolMessage</T>

      {/* the history they come back to */}
      <SketchRect seedKey="tl/bar" x={BAR.x} y={BAR.y} w={BAR.w} h={BAR.h} rounded stroke={INK} strokeWidth={1.7} />
      <T x={BAR.x + 12} y={BAR.y + 14} anchor="start" size={16} mono fill={MUTED}>messages</T>
      <Chip x={128} y={BAR.y + 32} w={72} label="human" role="human" />
      <Chip x={208} y={BAR.y + 32} w={48} label="ai" role="ai" lit={lit('ai')} />
      {hasTools ? (
        <>
          <Chip x={264} y={BAR.y + 32} w={58} label="tool" role="tool" />
          <Chip x={330} y={BAR.y + 32} w={58} label="tool" role="tool" />
        </>
      ) : null}

      {/* the way back to invoke */}
      {step === 'again' ? (
        <>
          <SketchLine seedKey="tl/back1" x1={BAR.x} y1={BAR.y + 38} x2={88} y2={BAR.y + 38} stroke={accent} strokeWidth={2.4} />
          <SketchLine seedKey="tl/back2" x1={88} y1={BAR.y + 38} x2={88} y2={38} stroke={accent} strokeWidth={2.4} />
          <SketchArrow seedKey="tl/back3" x1={88} y1={38} x2={INVOKE.x - 4} y2={38} stroke={accent} strokeWidth={2.4} />
          <T x={50} y={148} size={16} fill={accent} weight={600}>invoke</T>
          <T x={50} y={176} size={16} fill={accent} weight={600}>อีกครั้ง</T>
        </>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// ChatLoop: the outer loop waits for a question, the inner loop of the first topic answers it, and
// the messages that make the second turn remember anything sit outside the inner loop.

export type ChatStep = 'inner' | 'history' | 'hang';
export type ChatMark = 'inner' | 'history';

const CHAT_OUTER = { x: 12, y: 12, w: 436, h: 306 };
const CHAT_INNER = { x: 32, y: 84, w: 396, h: 110 };
const CHAT_BAR = { x: 32, y: 212, w: 396, h: 94 };

export function ChatLoop({ step, mark }: { step: ChatStep; mark?: ChatMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const hang = step === 'hang';
  const lit = (name: ChatMark) => mark === name && !hang;

  return (
    <Svg w={460} h={330} label="ลูปนอก: รอคำถาม ลูปในตอบหนึ่งคำถาม และ messages ที่อยู่นอกลูปใน">
      <SketchRect
        seedKey="cl/outer"
        x={CHAT_OUTER.x}
        y={CHAT_OUTER.y}
        w={CHAT_OUTER.w}
        h={CHAT_OUTER.h}
        rounded
        stroke={hang ? danger : INK}
        strokeWidth={hang ? 2.4 : 1.8}
      />
      <T x={230} y={30} size={16} weight={600} fill={hang ? danger : INK}>ลูปนอก: รอคำถาม</T>

      {/* what the terminal shows while the outer loop waits */}
      <T x={30} y={58} anchor="start" size={16} mono fill={hang ? danger : INK}>{hang ? 'คุณ: exit' : 'คุณ: ▮'}</T>
      <T x={430} y={58} anchor="end" size={16} mono fill={hang ? danger : MUTED}>{hang ? 'ยังรอ stdin' : 'rl.question'}</T>
      <SketchArrow seedKey="cl/ask" x1={100} y1={66} x2={100} y2={CHAT_INNER.y - 2} stroke={hang ? MUTED : INK} strokeWidth={1.5} dashed={hang} />

      {/* the inner loop: the whole tool loop of the first topic, as one box */}
      <SketchRect
        seedKey="cl/inner"
        x={CHAT_INNER.x}
        y={CHAT_INNER.y}
        w={CHAT_INNER.w}
        h={CHAT_INNER.h}
        rounded
        stroke={lit('inner') ? accent : hang ? MUTED : INK}
        strokeWidth={lit('inner') ? 2.6 : hang ? 1.4 : 1.7}
        dashed={hang}
      />
      <T x={230} y={CHAT_INNER.y + 18} size={16} weight={600} fill={lit('inner') ? accent : hang ? MUTED : INK}>ลูปใน: ตอบหนึ่งคำถาม</T>
      <T x={230} y={CHAT_INNER.y + 54} size={16} mono fill={hang ? MUTED : INK}>invoke → tool.invoke → ToolMessage</T>
      <T x={230} y={CHAT_INNER.y + 82} size={16} fill={MUTED}>จน tool_calls ว่าง</T>

      {/* the history: declared once, outside the inner loop */}
      {step === 'inner' ? (
        <>
          <SketchRect seedKey="cl/bar" x={CHAT_BAR.x} y={CHAT_BAR.y} w={CHAT_BAR.w} h={CHAT_BAR.h} rounded stroke={MUTED} strokeWidth={1.3} dashed />
          <T x={CHAT_BAR.x + 12} y={CHAT_BAR.y + 18} anchor="start" size={16} mono fill={MUTED}>messages</T>
        </>
      ) : (
        <>
          <SketchRect
            seedKey="cl/bar"
            x={CHAT_BAR.x}
            y={CHAT_BAR.y}
            w={CHAT_BAR.w}
            h={CHAT_BAR.h}
            rounded
            stroke={lit('history') ? accent : INK}
            strokeWidth={lit('history') ? 2.6 : 1.7}
          />
          <T x={CHAT_BAR.x + 12} y={CHAT_BAR.y + 18} anchor="start" size={16} mono fill={lit('history') ? accent : MUTED}>messages</T>
          <Chip x={44} y={CHAT_BAR.y + 34} w={78} label="system" role="system" />
          <Chip x={130} y={CHAT_BAR.y + 34} w={62} label="human" role="human" />
          <Chip x={200} y={CHAT_BAR.y + 34} w={46} label="ai" role="ai" />
          <Chip x={254} y={CHAT_BAR.y + 34} w={56} label="tool" role="tool" />
          <Chip x={318} y={CHAT_BAR.y + 34} w={46} label="ai" role="ai" />
        </>
      )}
    </Svg>
  );
}
