// Part 36's two drawings. Slot: one slot of the state, with the reducer that combines the
// old value and the new one standing between the stations and it. Msgs: the messages slot,
// whose reducer appends a new message or replaces the message with the same id.
import type { ReactNode } from 'react';
import { SketchArrow, SketchRect, roleColour } from '../components';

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
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight, mono } = props;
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

export type SlotStep = 'overwrite' | 'rule' | 'value' | 'input' | 'default' | 'wrong';

/**
 * The state as one slot. `overwrite` has no reducer: both stations write the slot and the
 * later write is the only value left. The other steps put the reducer between them.
 */
export function Slot({ step, highlight }: { step: SlotStep; highlight?: 'gate' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const hasGate = step !== 'overwrite';
  const bad = step === 'wrong';
  /** Nothing has written yet: the stations and the reducer are drawn, waiting. */
  const pending = step === 'default';
  const gateStroke = bad ? danger : highlight === 'gate' ? accent : pending ? MUTED : INK;
  const nodeLit = step === 'input';
  const valueLit = step === 'value' || step === 'default';
  const value =
    step === 'default' ? '[]' : step === 'wrong' ? "['first']" : step === 'overwrite' ? '"second"' : "['first', 'second']";

  const node = (x: number, name: string, line: string, lineBad: boolean) => {
    const stroke = lineBad ? danger : nodeLit ? accent : pending ? MUTED : INK;
    return (
      <g>
        <SketchRect
          seedKey={`slot/node/${name}`}
          x={x}
          y={14}
          w={150}
          h={76}
          rounded
          stroke={stroke}
          strokeWidth={lineBad || nodeLit ? 2.6 : 1.7}
          fill={nodeLit ? accent : undefined}
        />
        <T x={x + 75} y={38} size={18} weight={700} fill={lineBad ? danger : pending ? MUTED : INK}>
          {name}
        </T>
        <T x={x + 75} y={68} size={16} mono fill={lineBad ? danger : pending ? MUTED : INK}>
          {line}
        </T>
      </g>
    );
  };

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 440 330"
      role="img"
      aria-label="แฟ้มออเดอร์ state ที่มีช่อง tags กับสถานี first และ second ที่เขียนช่องเดียวกัน"
      fontFamily="var(--rs-font)"
    >
      {node(24, 'first', 'tags: "first"', false)}
      {node(266, 'second', bad ? 'tags: ["first"]' : 'tags: "second"', bad)}

      {hasGate ? (
        <>
          <SketchArrow
            seedKey="slot/in1"
            x1={99}
            y1={90}
            x2={170}
            y2={116}
            stroke={gateStroke}
            strokeWidth={2}
            dashed={pending}
          />
          <SketchArrow
            seedKey="slot/in2"
            x1={341}
            y1={90}
            x2={270}
            y2={116}
            stroke={gateStroke}
            strokeWidth={2}
            dashed={pending}
          />
          <SketchRect
            seedKey="slot/gate"
            x={145}
            y={118}
            w={150}
            h={72}
            rounded
            stroke={gateStroke}
            strokeWidth={highlight === 'gate' || bad ? 2.8 : 1.8}
            fill={highlight === 'gate' ? accent : undefined}
          />
          <T x={220} y={143} size={18} weight={700} fill={bad ? danger : pending ? MUTED : INK}>
            reducer
          </T>
          <T x={220} y={173} size={16} fill={bad ? danger : step === 'input' ? accent : MUTED}>
            {bad ? 'ตรวจไม่ผ่าน' : step === 'input' ? 'รับทีละ string' : 'left + right'}
          </T>
          <SketchArrow seedKey="slot/out" x1={220} y1={190} x2={220} y2={214} stroke={gateStroke} strokeWidth={2} dashed={pending} />
        </>
      ) : (
        <>
          <SketchArrow seedKey="slot/w1" x1={99} y1={90} x2={160} y2={214} stroke={MUTED} strokeWidth={2} />
          <SketchArrow seedKey="slot/w2" x1={341} y1={90} x2={280} y2={214} stroke={MUTED} strokeWidth={2} />
          <T x={220} y={156} size={16} fill={MUTED}>
            เขียนช่องเดียวกัน
          </T>
        </>
      )}

      <SketchRect seedKey="slot/folder" x={30} y={216} w={380} h={94} rounded stroke={INK} strokeWidth={1.8} />
      <T x={46} y={232} size={16} anchor="start" fill={MUTED}>
        state
      </T>
      <T x={46} y={262} size={18} weight={700} mono anchor="start">
        tags
      </T>
      <T x={120} y={262} size={18} mono anchor="start" fill={valueLit ? accent : INK}>
        {value}
      </T>

      {step === 'overwrite' ? (
        <T x={46} y={292} size={16} anchor="start" fill={MUTED}>
          &quot;first&quot; ถูกทับ
        </T>
      ) : null}
      {step === 'value' ? (
        <T x={46} y={292} size={16} anchor="start" fill={accent}>
          เก็บเป็น array ของ string
        </T>
      ) : null}
      {step === 'default' ? (
        <T x={46} y={292} size={16} anchor="start" fill={accent}>
          ค่ายังว่างก่อนสถานีแรก
        </T>
      ) : null}
      {step === 'wrong' ? (
        <T x={46} y={292} size={16} anchor="start" fill={MUTED}>
          ช่องไม่เปลี่ยน
        </T>
      ) : null}
    </svg>
  );
}

export type MsgsStep = 'slot' | 'append' | 'byId' | 'plain';

type Msg = { role: string; text: string; id?: string };

const THREE: Msg[] = [
  { role: 'user', text: 'hello' },
  { role: 'ai', text: 'จาก first' },
  { role: 'ai', text: 'จาก second' },
];
const ONE: Msg[] = [{ role: 'ai', text: 'จาก second' }];
const EDITED: Msg[] = [{ role: 'ai', id: 'm1', text: 'แก้ข้อความเดิม' }];

/** One message of the slot: its role, its text and, when the run gave it one, its id. */
function Row({ y, msg, lit, bad }: { y: number; msg: Msg; lit?: boolean; bad?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  return (
    <g>
      {lit ? (
        <SketchRect seedKey={`msgs/lit/${msg.text}`} x={28} y={y - 16} w={384} h={32} rounded stroke={accent} strokeWidth={2.4} />
      ) : null}
      <T x={36} y={y} size={16} anchor="start" fill={bad ? danger : MUTED}>
        {msg.role}
      </T>
      <T x={104} y={y} size={16} anchor="start" fill={bad ? danger : INK}>
        {msg.text}
      </T>
      {msg.id ? (
        <T x={404} y={y} size={16} anchor="end" fill={bad ? danger : MUTED}>
          {msg.id}
        </T>
      ) : null}
    </g>
  );
}

/**
 * The messages slot of the state. `slot` is the list with nothing arriving; `append` and
 * `byId` put MessagesValue between the message a station returns and the slot; `plain` has
 * no reducer, so the last message is all that is left.
 */
export function Msgs({ step, highlight }: { step: MsgsStep; highlight?: 'new' | 'id' }) {
  const danger = roleColour('danger');
  const hasGate = step === 'append' || step === 'byId';
  const bad = step === 'plain';
  const messages = bad ? ONE : step === 'byId' ? EDITED : THREE;
  const slip =
    step === 'byId' ? ['{ id: "m1",', 'content: "แก้ข้อความเดิม" }'] : ['{ role: "ai",', 'content: "จาก second" }'];

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 440 330"
      role="img"
      aria-label={
        bad
          ? 'ช่อง messages ที่ไม่มี reducer เหลือใบสุดท้ายใบเดียว'
          : 'ช่อง messages ในแฟ้มออเดอร์ กับประตู MessagesValue ที่ต่อใบใหม่หรือแทนใบเลขเดิม'
      }
      fontFamily="var(--rs-font)"
    >
      {step === 'slot' ? (
        <T x={220} y={150} size={17} fill={MUTED}>
          บทสนทนาทั้งกอง
        </T>
      ) : null}

      {hasGate || bad ? (
        <>
          <SketchRect seedKey="msgs/slip" x={70} y={10} w={300} h={68} rounded stroke={INK} strokeWidth={1.7} />
          <T x={84} y={36} size={16} mono anchor="start">
            {slip[0]}
          </T>
          <T x={84} y={62} size={16} mono anchor="start">
            {slip[1]}
          </T>
        </>
      ) : null}

      {hasGate ? (
        <>
          <SketchArrow seedKey="msgs/in" x1={220} y1={78} x2={220} y2={92} stroke={INK} strokeWidth={1.8} />
          <SketchRect seedKey="msgs/gate" x={120} y={92} w={200} h={64} rounded stroke={INK} strokeWidth={1.8} />
          <T x={220} y={114} size={17} weight={700}>
            MessagesValue
          </T>
          <T x={220} y={142} size={16} fill={MUTED}>
            {step === 'byId' ? 'id เดิม → แทนที่' : 'ใบใหม่ → ต่อท้าย'}
          </T>
          <SketchArrow seedKey="msgs/out" x1={220} y1={156} x2={220} y2={168} stroke={INK} strokeWidth={1.8} />
        </>
      ) : null}

      {bad ? (
        <>
          <SketchArrow seedKey="msgs/plain" x1={220} y1={78} x2={220} y2={168} stroke={danger} strokeWidth={2.2} />
          <T x={232} y={124} size={16} weight={600} anchor="start" fill={danger}>
            ไม่มี reducer
          </T>
        </>
      ) : null}

      <SketchRect
        seedKey="msgs/folder"
        x={20}
        y={170}
        w={400}
        h={140}
        rounded
        stroke={bad ? danger : INK}
        strokeWidth={bad ? 2.4 : 1.8}
      />
      <T x={36} y={192} size={17} weight={700} mono anchor="start">
        messages
      </T>
      <T x={404} y={192} size={16} anchor="end" fill={bad ? danger : MUTED}>
        {messages.length} ใบ
      </T>

      {messages.map((msg, index) => (
        <Row
          key={index}
          y={222 + index * 30}
          msg={msg}
          lit={(highlight === 'new' && index === 2) || (highlight === 'id' && index === 0)}
          bad={bad}
        />
      ))}
    </svg>
  );
}
