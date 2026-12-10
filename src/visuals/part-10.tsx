// Part 10's drawings: the messages array as slips with a role stamp (Slips), the role of Part 2
// against the class of LangChain (RoleMap), the AIMessage read two ways (Reply), and the prompt
// template as a form with blanks (Form).
import type { ReactNode } from 'react';
import { SketchArrow, SketchRect, roleColour } from '../components';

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
// Slips: the messages array as rows with the role stamp Part 2 used, and the kitchen on the
// right, because the whole array leaves on every call. The three rows keep their place on every
// slide; a step only changes what a row holds.

export type SlipStep = 'part8' | 'set' | 'missing';
export type SlipRole = 'system' | 'human' | 'ai';

const ROLES: { role: SlipRole; y: number }[] = [
  { role: 'system', y: 40 },
  { role: 'human', y: 112 },
  { role: 'ai', y: 184 },
];

const ROLE_COLOUR: Record<SlipRole, string> = { system: 'secondary', human: 'primary', ai: 'success' };

export function Slips({ step = 'set', highlight }: { step?: SlipStep; highlight?: SlipRole }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const empty: SlipRole[] = step === 'part8' ? ['system', 'ai'] : [];
  const text: Record<SlipRole, string> = {
    system: 'ตอบสั้น ๆ',
    human: step === 'part8' ? 'ฉันชื่ออะไร' : step === 'missing' ? 'รหัสเดิมคืออะไร' : 'ฉันชื่อนนท์',
    ai: 'สวัสดีนนท์',
  };

  return (
    <Svg w={460} h={264} label={`messages: ${step === 'part8' ? 'หนึ่งบรรทัด มีแต่คำถาม' : step === 'missing' ? 'คำถามสองบรรทัด ไม่มีคำตอบของครัว' : 'สามบรรทัด system human ai ส่งทั้งก้อนไปครัว'}`}>
      <T x={28} y={18} anchor="start" mono size={17} weight={700}>
        messages
      </T>
      <SketchRect seedKey="m/frame" x={16} y={32} w={300} h={216} rounded stroke={INK} strokeWidth={1.8} />

      {ROLES.map(({ role, y }) => {
        if (empty.includes(role)) {
          return <SketchRect key={role} seedKey={`m/empty/${role}`} x={24} y={y} w={284} h={44} rounded stroke={MUTED} strokeWidth={1.4} dashed />;
        }
        if (step === 'missing' && role === 'ai') {
          return (
            <g key={role}>
              <SketchRect seedKey="m/missing" x={24} y={y} w={284} h={44} rounded stroke={danger} strokeWidth={2.4} fill={danger} dashed />
              <T x={166} y={y + 22} fill={danger} weight={600} size={16}>
                ไม่มี AIMessage
              </T>
            </g>
          );
        }
        const colour = roleColour(ROLE_COLOUR[role]);
        const lit = highlight === role;
        return (
          <g key={role}>
            <SketchRect seedKey={`m/tag/${role}`} x={24} y={y} w={78} h={44} rounded stroke={colour} strokeWidth={2} fill={colour} />
            <T x={63} y={y + 22} mono size={16} fill={colour} weight={700}>
              {role}
            </T>
            <SketchRect seedKey={`m/text/${role}`} x={108} y={y} w={200} h={44} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.8 : 1.6} fill={lit ? accent : undefined} />
            <T x={208} y={y + 22} size={17} weight={lit ? 600 : undefined}>
              {text[role]}
            </T>
          </g>
        );
      })}

      <SketchArrow seedKey="m/to-kitchen" x1={320} y1={140} x2={346} y2={140} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="m/kitchen" x={350} y={96} w={96} h={88} rounded stroke={INK} strokeWidth={1.8} />
      <T x={398} y={140} size={18}>
        ครัว
      </T>
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// RoleMap: the role string we wrote ourselves in Part 2, and the class that replaces it. One row
// per role, in the role's colour, so the two pictures speak of the same three things.

const MAP: { role: string; klass: string; colour: string; y: number }[] = [
  { role: '"system"', klass: 'SystemMessage', colour: 'secondary', y: 60 },
  { role: '"user"', klass: 'HumanMessage', colour: 'primary', y: 124 },
  { role: '"assistant"', klass: 'AIMessage', colour: 'success', y: 188 },
];

export function RoleMap() {
  return (
    <Svg w={460} h={256} label='role ที่เราเขียนเอง เทียบกับ class ของ LangChain: "system" คือ SystemMessage, "user" คือ HumanMessage, "assistant" คือ AIMessage'>
      <T x={110} y={28} mono size={16} fill={MUTED}>
        role
      </T>
      <T x={352} y={28} mono size={16} fill={MUTED}>
        class
      </T>
      {MAP.map(({ role, klass, colour, y }) => (
        <g key={klass}>
          <SketchRect seedKey={`rm/role/${klass}`} x={24} y={y} w={172} h={48} rounded stroke={roleColour(colour)} strokeWidth={2} fill={roleColour(colour)} />
          <T x={110} y={y + 24} mono size={16} fill={roleColour(colour)} weight={600}>
            {role}
          </T>
          <SketchArrow seedKey={`rm/arrow/${klass}`} x1={204} y1={y + 24} x2={252} y2={y + 24} stroke={MUTED} strokeWidth={1.8} head={10} />
          <SketchRect seedKey={`rm/class/${klass}`} x={260} y={y} w={176} h={48} rounded stroke={INK} strokeWidth={1.8} />
          <T x={348} y={y + 24} mono size={16} weight={600}>
            {klass}
          </T>
        </g>
      ))}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Reply: the AIMessage the kitchen returns, opened two ways. `content` is whatever the provider
// gave — a string, or an array of blocks; `.text` is only the text, always a string.

export function Reply({ highlight }: { highlight?: 'content' | 'text' }) {
  const accent = roleColour('accent');
  const content = highlight === 'content';
  const text = highlight === 'text';

  return (
    <Svg w={460} h={308} label="AIMessage เป็นกล่องเดียว เปิดได้สองทาง: content เป็นของดิบ string หรือ array, text เป็นข้อความล้วน string เสมอ">
      <SketchRect seedKey="rp/box" x={16} y={16} w={428} h={276} rounded stroke={INK} strokeWidth={1.8} />
      <T x={32} y={42} anchor="start" mono size={17} weight={700}>
        AIMessage
      </T>

      {/* content: the raw value, one of two shapes */}
      <SketchRect seedKey="rp/zone/content" x={32} y={60} w={396} h={112} rounded stroke={content ? accent : MUTED} strokeWidth={content ? 2.6 : 1.4} fill={content ? accent : undefined} />
      <T x={48} y={80} anchor="start" mono size={16} weight={600} fill={content ? accent : INK}>
        content
      </T>
      <SketchRect seedKey="rp/val/string" x={48} y={94} w={186} h={34} rounded stroke={MUTED} strokeWidth={1.2} />
      <T x={58} y={111} anchor="start" mono size={16}>
        &apos;สวัสดีครับ&apos;
      </T>
      <T x={141} y={150} size={16} fill={MUTED}>
        string
      </T>
      <SketchRect seedKey="rp/val/array" x={246} y={94} w={160} h={34} rounded stroke={MUTED} strokeWidth={1.2} />
      <T x={256} y={111} anchor="start" mono size={16}>
        [ … ]
      </T>
      <T x={326} y={150} size={16} fill={MUTED}>
        array
      </T>

      {/* .text: only the text, one string */}
      <SketchRect seedKey="rp/zone/text" x={32} y={186} w={396} h={90} rounded stroke={text ? accent : MUTED} strokeWidth={text ? 2.6 : 1.4} fill={text ? accent : undefined} />
      <T x={48} y={206} anchor="start" mono size={16} weight={600} fill={text ? accent : INK}>
        .text
      </T>
      <SketchRect seedKey="rp/val/text" x={48} y={220} w={186} h={34} rounded stroke={MUTED} strokeWidth={1.2} />
      <T x={58} y={237} anchor="start" mono size={16}>
        &apos;สวัสดีครับ&apos;
      </T>
      <T x={250} y={237} anchor="start" size={16} fill={MUTED}>
        string เสมอ
      </T>
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Form: the prompt as a printed form. The words that never change are printed on the paper; the
// two words that change are the two blanks. Later steps fill them, print the messages they become,
// and pipe the form into the kitchen. `missing` and `json` draw the two failures, `literal` the
// way it was done by hand before.

export type FormStep = 'literal' | 'form' | 'filled' | 'chain' | 'missing' | 'json';
export type FormMark = 'slots' | 'topic' | 'missing' | 'braces';

export function Form({ step = 'form', highlight }: { step?: FormStep; highlight?: FormMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const secondary = roleColour('secondary');
  const primary = roleColour('primary');
  const filled = step === 'filled' || step === 'chain';
  const broken = step === 'missing';
  const json = step === 'json';
  const slotOne = highlight === 'slots';
  const slotTwo = highlight === 'slots' || highlight === 'topic';
  // A slot keeps its braces and its dashes only while it is empty; a value sits in a solid box.
  const role = step === 'form' || json ? '{role}' : 'ครูประถม';
  const topic = step === 'form' || broken ? '{topic}' : 'แรงโน้มถ่วง';

  // A blank in the form, or — with `literal` — the words written straight into the sentence.
  const blank = (key: string, x: number, y: number, w: number, value: string, lit: boolean, wrong = false) => (
    <g>
      <SketchRect
        seedKey={`fm/blank/${key}`}
        x={x}
        y={y}
        w={w}
        h={34}
        rounded
        stroke={wrong ? danger : lit ? accent : value.startsWith('{') ? MUTED : INK}
        strokeWidth={wrong || lit ? 2.6 : 1.6}
        fill={wrong ? danger : lit ? accent : undefined}
        dashed={wrong || value.startsWith('{')}
      />
      <T x={x + w / 2} y={y + 17} mono={value.startsWith('{')} size={16} fill={wrong ? danger : INK} weight={lit || wrong ? 600 : undefined}>
        {value}
      </T>
    </g>
  );

  return (
    <Svg w={460} h={330} label="ChatPromptTemplate คือฟอร์มที่มีคำคงที่สองบรรทัด กับช่อง {role} {topic} ที่เติมทีหลัง">
      <SketchRect seedKey="fm/paper" x={40} y={12} w={380} h={186} rounded stroke={INK} strokeWidth={1.8} />
      <T x={56} y={34} anchor="start" mono size={17} weight={700}>
        ChatPromptTemplate
      </T>

      {/* row 1: the system line */}
      <SketchRect seedKey="fm/tag/system" x={56} y={52} w={86} h={40} rounded stroke={secondary} strokeWidth={2} fill={secondary} />
      <T x={99} y={72} mono size={16} fill={secondary} weight={700}>
        system
      </T>
      <T x={156} y={72} anchor="start" size={16}>
        คุณเป็น
      </T>
      {blank('role', 244, 55, 128, role, slotOne)}
      <T x={156} y={104} anchor="start" size={16} fill={MUTED}>
        ตอบสั้น ๆ
      </T>

      {/* row 2: the human line, or the JSON example that became a blank */}
      <SketchRect seedKey="fm/tag/human" x={56} y={124} w={86} h={40} rounded stroke={primary} strokeWidth={2} fill={primary} />
      <T x={99} y={144} mono size={16} fill={primary} weight={700}>
        human
      </T>
      {json ? (
        <g>
          <SketchRect seedKey="fm/json" x={156} y={127} w={248} h={36} rounded stroke={danger} strokeWidth={2.4} />
          <T x={280} y={145} mono size={16} weight={600}>
            {'{"name": "ชื่อ"}'}
          </T>
        </g>
      ) : (
        <g>
          <T x={156} y={144} anchor="start" size={16}>
            อธิบาย
          </T>
          {blank('topic', 244, 127, 160, topic, slotTwo, broken)}
          <T x={156} y={176} anchor="start" size={16} fill={MUTED}>
            ให้เข้าใจง่าย ๆ
          </T>
        </g>
      )}

      {/* what formatMessages prints */}
      {filled ? (
        <g>
          <T x={56} y={218} anchor="start" size={16} fill={MUTED}>
            messages 2 ใบ
          </T>
          <SketchRect seedKey="fm/msg/tag/system" x={56} y={232} w={140} h={30} rounded stroke={secondary} strokeWidth={1.6} fill={secondary} />
          <T x={126} y={247} mono size={16} fill={secondary} weight={600}>
            SystemMessage
          </T>
          <T x={208} y={247} anchor="start" size={16}>
            ครูประถม
          </T>
          <SketchRect seedKey="fm/msg/tag/human" x={56} y={270} w={140} h={30} rounded stroke={primary} strokeWidth={1.6} fill={primary} />
          <T x={126} y={285} mono size={16} fill={primary} weight={600}>
            HumanMessage
          </T>
          <T x={208} y={285} anchor="start" size={16}>
            แรงโน้มถ่วง
          </T>
        </g>
      ) : null}

      {broken ? (
        <g>
          <SketchRect seedKey="fm/no-msg" x={56} y={232} w={268} h={44} rounded stroke={danger} strokeWidth={2.4} fill={danger} dashed />
          <T x={190} y={254} size={16} fill={danger} weight={600}>
            ไม่มี messages
          </T>
        </g>
      ) : null}

      {json ? (
        <g>
          <SketchArrow seedKey="fm/json-down" x1={280} y1={198} x2={280} y2={222} stroke={danger} strokeWidth={2.2} />
          <SketchRect seedKey="fm/json-blank" x={180} y={226} w={200} h={40} rounded stroke={danger} strokeWidth={2.4} fill={danger} dashed />
          <T x={280} y={246} mono size={16} fill={danger} weight={600}>
            {'"name": "ชื่อ"'}
          </T>
        </g>
      ) : null}

      {step === 'chain' ? (
        <g>
          <SketchArrow seedKey="fm/pipe" x1={310} y1={268} x2={352} y2={268} stroke={accent} strokeWidth={2.8} />
          <T x={331} y={244} mono size={16} fill={accent} weight={600}>
            pipe
          </T>
          <SketchRect seedKey="fm/llm" x={356} y={228} w={88} h={80} rounded stroke={INK} strokeWidth={1.8} />
          <T x={400} y={252} mono size={16} weight={600}>
            llm
          </T>
          <T x={400} y={282} size={16}>
            ครัว
          </T>
        </g>
      ) : null}
    </Svg>
  );
}
