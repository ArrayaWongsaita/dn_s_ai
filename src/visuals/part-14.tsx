// Part 14's drawings: the inner tool loop with several slips (ToolLoop) and the two loops of the
// CLI chat with LangChain inside (ChatLoop).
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
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

function Box({ seed, x, y, w, h, label, lit = false, bad = false, dashed = false }: { seed: string; x: number; y: number; w: number; h: number; label: ReactNode; lit?: boolean; bad?: boolean; dashed?: boolean }) {
  return (
    <g>
      <SketchRect
        seedKey={seed}
        x={x}
        y={y}
        w={w}
        h={h}
        rounded
        stroke={bad ? roleColour('danger') : lit ? roleColour('accent') : INK}
        strokeWidth={bad || lit ? 2.7 : 1.7}
        fill={bad ? roleColour('danger') : lit ? roleColour('accent') : undefined}
        dashed={dashed}
      />
      {typeof label === 'string' ? (
        <T x={x + w / 2} y={y + h / 2} size={17} weight={bad || lit ? 600 : undefined} fill={bad ? roleColour('danger') : INK}>
          {label}
        </T>
      ) : (
        label
      )}
    </g>
  );
}

/** A message chip in the history bar; the role's colour is the course's role colour. */
function Chip({ x, y, w, label, role, lit = false, danger = false }: { x: number; y: number; w: number; label: string; role: 'system' | 'human' | 'ai' | 'tool'; lit?: boolean; danger?: boolean }) {
  const colour = danger ? roleColour('danger') : role === 'system' ? roleColour('secondary') : role === 'human' ? roleColour('primary') : role === 'ai' ? roleColour('success') : roleColour('neutral');
  return (
    <g>
      <SketchRect seedKey={`chip/${x}/${label}`} x={x} y={y} w={w} h={28} rounded stroke={colour} strokeWidth={lit || danger ? 2.8 : 1.8} fill={colour} fillStyle="solid" fillOpacity={0.18} />
      <T x={x + w / 2} y={y + 14} size={17} mono weight={lit || danger ? 700 : 600} fill={colour}>
        {label}
      </T>
    </g>
  );
}

// ---------------------------------------------------------------------------------------------
// ToolLoop: the kitchen returns several requisition slips, the for runs every one, each becomes a
// ToolMessage, all are pushed into messages, and invoke runs again.

export type ToolLoopStep = 'call' | 'for' | 'stack' | 'again' | 'plain';
export type ToolLoopMark = 'array' | 'for' | 'assistant' | 'invoke';

export function ToolLoop({ step, highlight }: { step: ToolLoopStep; highlight?: ToolLoopMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const plain = step === 'plain';
  const lit = (mark: ToolLoopMark) => highlight === mark;
  const showSlips = !plain;
  const showTools = step === 'stack';

  return (
    <Svg w={480} h={330} label="ลูปใน: ครัวส่งใบเบิกหลายใบ for วิ่งทุกใบ แล้ว push ToolMessage กลับเข้า messages">
      {/* top: our invoke and the kitchen */}
      <Box seed="tl/invoke" x={18} y={14} w={160} h={54} lit={lit('invoke')} bad={plain}
        label={<><T x={98} y={34} size={17} mono weight={600} fill={plain ? danger : INK}>{plain ? 'invoke llm' : 'invoke'}</T><T x={98} y={54} size={17} fill={plain ? danger : MUTED}>{plain ? 'ไม่มี tool' : 'llmWithTools'}</T></>} />
      <Box seed="tl/kitchen" x={354} y={14} w={108} h={54} label="ครัว" />
      <SketchArrow seedKey="tl/out" x1={182} y1={41} x2={350} y2={41} stroke={INK} strokeWidth={1.7} />
      <T x={266} y={28} size={17} fill={MUTED} mono>messages</T>
      <SketchArrow seedKey="tl/back" x1={350} y1={56} x2={182} y2={56} stroke={MUTED} strokeWidth={1.5} dashed />

      {/* the two slips the kitchen wrote */}
      {showSlips ? (
        <g>
          <SketchRect seedKey="tl/slip1" x={236} y={86} w={100} h={30} rounded stroke={lit('array') ? accent : INK} strokeWidth={lit('array') ? 2.6 : 1.5} fill={lit('array') ? accent : undefined} />
          <T x={286} y={101} size={17} mono>ใบเบิก 1</T>
          <SketchRect seedKey="tl/slip2" x={350} y={86} w={112} h={30} rounded stroke={lit('array') ? accent : INK} strokeWidth={lit('array') ? 2.6 : 1.5} fill={lit('array') ? accent : undefined} />
          <T x={406} y={101} size={17} mono>ใบเบิก 2</T>
          <SketchArrow seedKey="tl/slip-down" x1={406} y1={70} x2={406} y2={84} stroke={MUTED} strokeWidth={1.3} />
          <T x={286} y={76} size={17} fill={MUTED}>tool_calls</T>
        </g>
      ) : (
        <T x={300} y={102} size={17} fill={danger} weight={600}>tool_calls: []</T>
      )}

      {/* the for and the tool invocation */}
      <Box seed="tl/for" x={18} y={132} w={196} h={50} lit={lit('for')} dashed={plain}
        label={<T x={116} y={157} size={17} mono={!plain} weight={lit('for') ? 600 : undefined}>for each ใบ</T>} />
      <Box seed="tl/tool" x={250} y={132} w={212} h={50} dashed={plain}
        label={<><T x={356} y={151} size={17} mono>tool.invoke</T><T x={356} y={169} size={17} fill={MUTED}>→ ToolMessage</T></>} />

      {showSlips ? (
        <>
          <SketchArrow seedKey="tl/to-for" x1={286} y1={116} x2={122} y2={132} stroke={MUTED} strokeWidth={1.5} />
          <T x={186} y={120} size={17} fill={MUTED}>2 ใบ</T>
        </>
      ) : null}
      <SketchArrow seedKey="tl/for-tool" x1={218} y1={157} x2={246} y2={157} stroke={INK} strokeWidth={1.7} />
      <SketchArrow seedKey="tl/push" x1={356} y1={184} x2={356} y2={210} stroke={showTools ? accent : MUTED} strokeWidth={showTools ? 2.2 : 1.5} />
      <T x={368} y={197} size={17} anchor="start" fill={showTools ? accent : MUTED}>push</T>

      {/* messages */}
      <SketchRect seedKey="tl/msgs" x={18} y={212} w={444} h={92} rounded stroke={lit('assistant') ? accent : INK} strokeWidth={lit('assistant') ? 2.7 : 1.7} />
      <T x={32} y={228} anchor="start" size={17} mono fill={MUTED}>messages</T>
      {plain ? (
        <>
          <Chip x={32} y={244} w={88} label="human" role="human" />
          <Chip x={128} y={244} w={168} label="ai · tool_calls" role="ai" danger />
          <T x={310} y={258} anchor="start" size={17} fill={danger}>ไม่มีใบเบิก</T>
        </>
      ) : (
        <>
          <Chip x={32} y={244} w={92} label="human" role="human" />
          <Chip x={132} y={244} w={152} label="ai · tool_calls" role="ai" lit={lit('assistant')} />
          <Chip x={292} y={244} w={76} label="tool 1" role="tool" />
          <Chip x={376} y={244} w={76} label="tool 2" role="tool" />
          <T x={360} y={290} size={17} fill={MUTED}>push ครบทุกใบ</T>
        </>
      )}

      {/* the return to invoke */}
      <SketchLine seedKey="tl/loop1" x1={18} y1={258} x2={8} y2={258} stroke={step === 'again' ? accent : MUTED} strokeWidth={step === 'again' ? 2.4 : 1.5} dashed={step !== 'again'} />
      <SketchLine seedKey="tl/loop2" x1={8} y1={258} x2={8} y2={41} stroke={step === 'again' ? accent : MUTED} strokeWidth={step === 'again' ? 2.4 : 1.5} dashed={step !== 'again'} />
      <SketchArrow seedKey="tl/loop3" x1={8} y1={41} x2={14} y2={41} stroke={step === 'again' ? accent : MUTED} strokeWidth={step === 'again' ? 2.4 : 1.5} dashed={step !== 'again'} />
      <T x={14} y={198} anchor="start" size={17} fill={step === 'again' ? accent : MUTED} weight={step === 'again' ? 600 : undefined}>invoke อีกครั้ง</T>
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// ChatLoop: the outer loop waits for a question; inside, one question runs invoke, the tool loop,
// then prints the answer; messages grow at the bottom.

export type ChatLoopStep = 'both' | 'outer' | 'inner' | 'slips' | 'hang';

export function ChatLoop({ step }: { step: ChatLoopStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const outerLit = step === 'outer';
  const innerLit = step === 'inner';
  const slipsLit = step === 'slips';
  const hang = step === 'hang';

  return (
    <Svg w={480} h={340} label="สองลูป: ลูปนอกรอคำถาม ลูปใน invoke และวน tool_calls จนได้คำตอบ">
      <SketchRect seedKey="cl/outer" x={14} y={14} w={452} h={316} rounded stroke={hang ? danger : outerLit ? accent : INK} strokeWidth={outerLit || hang ? 2.7 : 1.8} />
      <T x={240} y={34} size={18} fill={hang ? danger : outerLit ? accent : INK} weight={outerLit || hang ? 600 : undefined}>ลูปนอก: รอคำถาม</T>

      <SketchRect seedKey="cl/inner" x={36} y={64} w={408} h={198} rounded stroke={innerLit ? accent : hang ? danger : INK} strokeWidth={innerLit || hang ? 2.6 : 1.5} />
      <T x={240} y={82} size={17} fill={innerLit ? accent : hang ? danger : INK} weight={innerLit ? 600 : undefined}>ลูปใน: ทำหนึ่งคำถามให้จบ</T>

      <Box seed="cl/invoke" x={54} y={96} w={156} h={52}
        label={<><T x={132} y={114} size={17} mono weight={600}>invoke</T><T x={132} y={136} size={17} fill={MUTED}>llmWithTools</T></>} />
      <Box seed="cl/calls" x={270} y={96} w={154} h={52}
        label={<><T x={347} y={114} size={17} mono weight={600}>tool_calls?</T><T x={347} y={136} size={17} fill={MUTED}>ว่างหรือยัง</T></>} />
      <SketchArrow seedKey="cl/ask" x1={214} y1={122} x2={266} y2={122} stroke={INK} strokeWidth={1.7} />

      <Box seed="cl/for" x={54} y={180} w={156} h={50}
        label={<T x={132} y={205} size={17} mono>for each ใบ</T>} />
      <Box seed="cl/tool" x={270} y={180} w={154} h={50}
        label={<><T x={347} y={198} size={17} mono>tool.invoke</T><T x={347} y={218} size={17} fill={MUTED}>→ ToolMessage</T></>} />
      <SketchArrow seedKey="cl/for-tool" x1={214} y1={205} x2={266} y2={205} stroke={INK} strokeWidth={1.7} />
      <SketchArrow seedKey="cl/yes" x1={347} y1={152} x2={140} y2={176} stroke={MUTED} strokeWidth={1.5} />
      <T x={250} y={170} size={17} fill={MUTED}>ยังขอ</T>
      <SketchArrow seedKey="cl/push" x1={347} y1={232} x2={347} y2={262} stroke={MUTED} strokeWidth={1.5} />
      <T x={360} y={247} size={17} anchor="start" fill={MUTED}>push</T>

      <SketchRect seedKey="cl/bar" x={36} y={272} w={408} h={42} rounded stroke={slipsLit ? accent : hang ? danger : INK} strokeWidth={slipsLit || hang ? 2.5 : 1.5} />
      {hang ? (
        <>
          <T x={150} y={293} anchor="start" size={17} mono fill={danger}>คุณ: exit</T>
          <T x={330} y={293} anchor="start" size={17} fill={danger} weight={600}>ยังรอ stdin</T>
        </>
      ) : (
        <>
          <T x={48} y={293} anchor="start" size={17} mono fill={MUTED}>messages</T>
          <Chip x={148} y={279} w={76} label="system" role="system" />
          <Chip x={230} y={279} w={62} label="human" role="human" />
          <Chip x={298} y={279} w={48} label="ai" role="ai" />
          <Chip x={352} y={279} w={46} label="tool" role="tool" />
          <Chip x={404} y={279} w={38} label="ai" role="ai" lit={slipsLit} />
        </>
      )}
    </Svg>
  );
}
