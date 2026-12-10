// Part 7's drawings: the terminal that waits (Terminal), the readline channel (Readline),
// the two ways out of the loop (ClosePaths), the messages array growing (History), and the two loops (TwoLoops).
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchRect, roleColour } from '../components';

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

/** A keycap, drawn as a chip: an annotation on the drawing, not something the program prints. */
function Keycap({ x, y, w = 140, h = 44, label, fill }: { x: number; y: number; w?: number; h?: number; label: string; fill: string }) {
  return (
    <g>
      <SketchRect seedKey={`k/${label}`} x={x} y={y} w={w} h={h} rounded stroke={fill} strokeWidth={2} fill={fill} />
      <T x={x + w / 2} y={y + h / 2} mono fill={INK} weight={600}>
        {label}
      </T>
    </g>
  );
}

// ---------------------------------------------------------------------------------------------
// Terminal: the same window on every slide. A step only adds the lines of that moment; the
// window never moves. The caption under it names the program's state, not a sentence.

export type TerminalStep = 'script' | 'wait';

export function Terminal({ step }: { step: TerminalStep }) {
  const accent = roleColour('accent');
  const line = (row: number, text: string, colour = INK) => (
    <T key={`l${row}`} x={30} y={68 + row * 28} anchor="start" mono fill={colour}>
      {text}
    </T>
  );

  return (
    <Svg w={460} h={330} label={step === 'script' ? 'เทอร์มินัล: สั่งรันสคริปต์แล้ว shell กลับมา' : 'เทอร์มินัล: โปรแกรม CLI รอพิมพ์อยู่ที่คำนำหน้า คุณ'}>
      <SketchRect seedKey="t/win" x={14} y={16} w={432} h={252} rounded stroke={INK} strokeWidth={1.8} />
      <SketchLine seedKey="t/title" x1={14} y1={44} x2={446} y2={44} stroke={INK} strokeWidth={1.4} />
      <T x={230} y={30} mono>
        เทอร์มินัล
      </T>

      {step === 'script' ? (
        <g key="script">
          {line(0, '$ pnpm run 06')}
          {line(1, '--- streaming ---')}
          {line(2, '…', MUTED)}
          {line(3, 'รวม 140 ตัวอักษร')}
          {line(5, '$ ▍', MUTED)}
          <T x={230} y={294} fill={MUTED}>
            shell กลับมา
          </T>
        </g>
      ) : (
        <g key="wait">
          {line(0, '$ pnpm run 07')}
          {line(1, 'CLI chat พร้อมแล้ว — พิมพ์คำถาม')}
          {line(2, 'หรือ "exit" เพื่อออก')}
          <T x={30} y={180} anchor="start" mono fill={accent} weight={600}>
            คุณ: ▍
          </T>
          <T x={230} y={294} fill={MUTED}>
            โปรแกรมยังรอ
          </T>
        </g>
      )}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// Readline: the two sides of the interface (stdin in, stdout out) and the Promise that
// question() hands back. A highlight lights the side the slide is about.

export type ReadlineMark = 'channel' | 'promise';

export function Readline({ highlight }: { highlight?: ReadlineMark }) {
  const accent = roleColour('accent');
  const channel = highlight === 'channel';
  const promise = highlight === 'promise';
  const inputEdge = channel ? accent : INK;
  const outputEdge = channel ? accent : INK;
  const promiseEdge = promise ? accent : INK;

  return (
    <Svg w={460} h={330} label="readline: คีย์บอร์ด → stdin → question() → Promise → await → ข้อความ และคำนำหน้า คุณ: ออกทาง stdout">
      <SketchRect seedKey="r/keyboard" x={14} y={68} w={112} h={46} rounded stroke={INK} strokeWidth={1.6} />
      <T x={70} y={91}>
        คีย์บอร์ด
      </T>
      <SketchArrow seedKey="r/in" x1={126} y1={91} x2={146} y2={91} stroke={inputEdge} strokeWidth={channel ? 2.6 : 1.8} head={8} />

      <SketchRect seedKey="r/interface" x={150} y={32} w={180} h={108} rounded stroke={channel ? accent : INK} strokeWidth={channel ? 2.6 : 1.8} fill={channel ? accent : undefined} />
      <T x={240} y={54} mono weight={700}>
        readline
      </T>
      <T x={240} y={86} mono fill={inputEdge} weight={channel ? 600 : undefined}>
        input: stdin
      </T>
      <T x={240} y={114} mono fill={outputEdge} weight={channel ? 600 : undefined}>
        output: stdout
      </T>

      <SketchArrow seedKey="r/out" x1={330} y1={86} x2={346} y2={86} stroke={outputEdge} strokeWidth={channel ? 2.6 : 1.8} head={8} />
      <SketchRect seedKey="r/screen" x={350} y={62} w={96} h={58} rounded stroke={INK} strokeWidth={1.6} />
      <T x={398} y={80}>
        จอ
      </T>
      <T x={398} y={104} mono fill={MUTED}>
        คุณ: ▍
      </T>

      <SketchArrow seedKey="r/down" x1={240} y1={140} x2={240} y2={162} stroke={promiseEdge} strokeWidth={promise ? 2.6 : 1.8} head={8} />
      <SketchRect seedKey="r/question" x={120} y={166} w={240} h={46} rounded stroke={promise ? accent : INK} strokeWidth={promise ? 2.6 : 1.8} fill={promise ? accent : undefined} />
      <T x={240} y={189} mono fill={promise ? accent : INK} weight={promise ? 600 : undefined}>
        question("คุณ: ")
      </T>

      <SketchArrow seedKey="r/await1" x1={175} y1={212} x2={175} y2={232} stroke={promiseEdge} strokeWidth={promise ? 2.6 : 1.8} head={8} />
      <SketchRect seedKey="r/promise" x={110} y={236} w={110} h={46} rounded stroke={promiseEdge} strokeWidth={promise ? 2.6 : 1.8} fill={promise ? accent : undefined} />
      <T x={165} y={259} mono fill={promiseEdge} weight={promise ? 600 : undefined}>
        Promise
      </T>

      <SketchArrow seedKey="r/await2" x1={220} y1={259} x2={286} y2={259} stroke={promiseEdge} strokeWidth={promise ? 2.6 : 1.8} head={8} />
      <T x={253} y={243} fill={promiseEdge} weight={promise ? 600 : undefined}>
        await
      </T>
      <SketchRect seedKey="r/string" x={290} y={236} w={120} h={46} rounded stroke={promiseEdge} strokeWidth={promise ? 2.6 : 1.8} fill={promise ? accent : undefined} />
      <T x={350} y={259} mono fill={promiseEdge} weight={promise ? 600 : undefined}>
        "ข้อความ"
      </T>
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// ReadlineParts: the four pieces of the keyboard topic, one numbered row each, in the order the
// learner meets them.

const READLINE_PARTS = ['createInterface', 'question + await', 'ตรวจข้อความ', 'rl.close()'];

export function ReadlineParts() {
  const accent = roleColour('accent');
  return (
    <Svg w={460} h={330} label={`สี่ชิ้นของ readline: ${READLINE_PARTS.join(' → ')}`}>
      {READLINE_PARTS.map((label, index) => {
        const y = 14 + index * 74;
        return (
          <g key={label}>
            <SketchRect seedKey={`rp/row/${index}`} x={70} y={y} w={360} h={56} rounded stroke={INK} strokeWidth={1.8} />
            <SketchEllipse seedKey={`rp/n/${index}`} cx={42} cy={y + 28} w={34} h={34} stroke={accent} strokeWidth={2} fill={accent} fillStyle="solid" fillOpacity={1} />
            <T x={42} y={y + 28} fill="#ffffff" weight={700} size={17}>
              {index + 1}
            </T>
            <T x={250} y={y + 28} mono={index !== 2} size={17} weight={600}>
              {label}
            </T>
            {index < READLINE_PARTS.length - 1 ? (
              <SketchArrow seedKey={`rp/a/${index}`} x1={250} y1={y + 56} x2={250} y2={y + 72} stroke={MUTED} strokeWidth={1.6} head={7} />
            ) : null}
          </g>
        );
      })}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// ClosePaths: the two ways out. exit/quit breaks; Ctrl+D closes stdin and turns the pending
// question into an error that catch must take. Both paths end at rl.close().

export function ClosePaths({ broken = false }: { broken?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const busX = 320;

  return (
    <Svg w={460} h={330} label={broken ? 'ทางออกที่ไม่มี catch: Ctrl+D ทำให้ question โยน error แล้วโปรแกรมตาย' : 'ทางออกสองทาง: exit/quit และ Ctrl+D → catch → break → rl.close()'}>
      {/* exit / quit */}
      <SketchRect seedKey="c/exit" x={14} y={20} w={140} h={44} rounded stroke={INK} strokeWidth={1.6} />
      <T x={84} y={42} mono>
        exit / quit
      </T>
      <SketchArrow seedKey="c/exitArrow" x1={154} y1={42} x2={192} y2={42} stroke={INK} strokeWidth={1.8} head={8} />
      <SketchRect seedKey="c/break" x={196} y={20} w={104} h={44} rounded stroke={INK} strokeWidth={1.6} />
      <T x={248} y={42} mono>
        break
      </T>

      {/* Ctrl+D */}
      <Keycap x={14} y={100} w={140} h={44} label="Ctrl+D" fill={broken ? danger : MUTED} />
      <SketchArrow seedKey="c/in" x1={154} y1={122} x2={192} y2={122} stroke={INK} strokeWidth={1.8} head={8} />
      <SketchRect seedKey="c/closed" x={196} y={100} w={120} h={44} rounded stroke={INK} strokeWidth={1.6} />
      <T x={256} y={122}>
        stdin ปิด
      </T>
      <SketchArrow seedKey="c/error" x1={316} y1={122} x2={332} y2={122} stroke={INK} strokeWidth={1.8} head={8} />
      <SketchRect seedKey="c/question" x={336} y={88} w={110} h={60} rounded stroke={INK} strokeWidth={1.6} />
      <T x={391} y={106} mono>
        question
      </T>
      <T x={391} y={132} fill={broken ? danger : INK} weight={broken ? 600 : undefined}>
        โยน error
      </T>

      {/* the catch, or the missing catch */}
      <SketchArrow seedKey="c/down" x1={391} y1={148} x2={391} y2={182} stroke={broken ? danger : INK} strokeWidth={1.8} head={8} />
      {broken ? (
        <g key="broken">
          <SketchRect seedKey="c/nocatch" x={336} y={186} w={110} h={46} rounded stroke={danger} strokeWidth={2.4} dashed />
          <T x={391} y={209} fill={danger} weight={600}>
            ไม่มี catch
          </T>
        </g>
      ) : (
        <g key="catch">
          <SketchRect seedKey="c/catch" x={336} y={184} w={110} h={48} rounded stroke={INK} strokeWidth={1.8} />
          <T x={391} y={197} mono>
            catch
          </T>
          <T x={391} y={221} mono weight={600}>
            break
          </T>
          <SketchLine seedKey="c/join" x1={336} y1={208} x2={busX} y2={208} stroke={INK} strokeWidth={1.8} />
        </g>
      )}

      {/* the break from exit/quit, and the catch, both reach rl.close */}
      <SketchLine seedKey="c/busTop" x1={300} y1={42} x2={busX} y2={42} stroke={INK} strokeWidth={1.8} />
      <SketchLine seedKey="c/busDown" x1={busX} y1={42} x2={busX} y2={262} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="c/toClose" x1={busX} y1={262} x2={314} y2={262} stroke={INK} strokeWidth={1.8} head={8} />

      <SketchRect seedKey="c/close" x={130} y={240} w={180} h={44} rounded stroke={INK} strokeWidth={1.8} />
      <T x={220} y={262} mono weight={600}>
        rl.close()
      </T>
      <T x={220} y={306} fill={accent} weight={600}>
        shell กลับมา
      </T>
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// History: the messages array as a slip, one row per message. The rows never move: turn 1 is
// the first five, turn 2 adds four more below it, and the reset shows the slip rebuilt.

export type HistoryStep = 'turn1' | 'turn2' | 'reset';

type Message = { role: 'system' | 'user' | 'assistant' | 'tool'; text: string; mono?: boolean };

const ROLE_COLOUR: Record<Message['role'], string> = {
  system: 'secondary',
  user: 'primary',
  assistant: 'success',
  tool: 'accent',
};

const MESSAGES: Message[] = [
  { role: 'system', text: '"ตอบสั้น ๆ"' },
  { role: 'user', text: '5 * 7 เท่ากับเท่าไร' },
  { role: 'assistant', text: 'tool_calls: calculate', mono: true },
  { role: 'tool', text: '35', mono: true },
  { role: 'assistant', text: '5 × 7 = 35' },
  { role: 'user', text: 'บวก 3 อีก' },
  { role: 'assistant', text: 'tool_calls: calculate', mono: true },
  { role: 'tool', text: '38', mono: true },
  { role: 'assistant', text: '35 + 3 = 38' },
];

const ROW_TOP = 38;
const ROW_H = 28;
const ROW_STEP = 32;

export function History({ step }: { step: HistoryStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const rows = step === 'turn2' ? MESSAGES : MESSAGES.slice(0, 5);
  const count = step === 'turn2' ? 'messages: 9 ใบ' : 'messages: 5 ใบ';

  return (
    <Svg w={460} h={360} label={`ใบสั่ง messages: ${rows.map((message) => message.role).join(', ')}`}>
      <T x={230} y={22} fill={MUTED} weight={600}>
        {count}
      </T>
      {rows.map((message, index) => {
        const y = ROW_TOP + index * ROW_STEP;
        const lit = step === 'turn2' && index >= 5;
        const colour = roleColour(ROLE_COLOUR[message.role]);
        return (
          <g key={index}>
            <SketchRect seedKey={`h/tag/${index}`} x={12} y={y} w={104} h={ROW_H} rounded stroke={colour} strokeWidth={lit ? 2.8 : 2} fill={colour} fillOpacity={lit ? 0.28 : undefined} />
            <T x={64} y={y + ROW_H / 2} mono fill={colour} weight={700}>
              {message.role}
            </T>
            <SketchRect seedKey={`h/text/${index}`} x={122} y={y} w={326} h={ROW_H} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.4 : 1.6} fill={lit ? accent : undefined} />
            <T x={128} y={y + ROW_H / 2} anchor="start" size={16} mono={message.mono} weight={lit ? 600 : undefined}>
              {message.text}
            </T>
          </g>
        );
      })}
      {step === 'turn1' ? (
        <g key="next">
          <SketchRect seedKey="h/next" x={12} y={198} w={436} h={124} rounded stroke={MUTED} strokeWidth={1.6} dashed />
          <T x={230} y={240} fill={MUTED} weight={600}>
            คำถามที่ 2: +4 ใบ
          </T>
          <T x={230} y={272} fill={MUTED}>
            ยังไม่เกิด
          </T>
        </g>
      ) : null}
      {step === 'reset' ? (
        <g key="reset">
          <SketchRect seedKey="h/reset" x={12} y={198} w={436} h={124} rounded stroke={danger} strokeWidth={2.4} dashed />
          <T x={230} y={240} fill={danger} weight={600}>
            เริ่มใหม่ทุกเทิร์น
          </T>
          <T x={230} y={272} fill={danger}>
            ไม่มี 35 ให้ครัวใช้
          </T>
        </g>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// TwoLoops: the outer loop that waits for a question and the inner loop that answers it. The
// four rows are the four steps of the inner loop; a highlight lights the row the slide is about.

export type LoopMark = 'inner' | 'tools' | 'run' | 'append';

const LOOP_ROW = [84, 132, 200, 248];
const LOOP_H = [36, 56, 36, 36];

export function TwoLoops({ highlight }: { highlight?: LoopMark }) {
  const accent = roleColour('accent');
  const success = roleColour('success');
  const rowBox = (index: number, lit: boolean, label: string) => {
    const y = LOOP_ROW[index];
    const h = LOOP_H[index];
    return (
      <g key={index}>
        <SketchRect seedKey={`p/row/${index}`} x={62} y={y} w={336} h={h} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.8 : 1.6} fill={lit ? accent : undefined} />
        {index === 1 ? (
          <>
            <T x={230} y={y + 18} mono weight={lit ? 600 : undefined}>
              tool_calls?
            </T>
            <T x={230} y={y + 44} fill={success} weight={700}>
              ไม่มี → พิมพ์คำตอบ
            </T>
          </>
        ) : (
          <T x={230} y={y + h / 2} mono weight={lit ? 600 : undefined}>
            {label}
          </T>
        )}
      </g>
    );
  };

  return (
    <Svg w={460} h={330} label="สองลูปซ้อนกัน: ลูปนอกรอคำถาม ลูปใน chat → tool_calls? → runTool → tool message">
      <SketchRect seedKey="p/outer" x={14} y={12} w={432} h={306} rounded stroke={INK} strokeWidth={1.8} />
      <T x={230} y={32} weight={600}>
        ลูปนอก: รอคำถาม
      </T>
      <SketchRect seedKey="p/inner" x={38} y={48} w={384} h={252} rounded stroke={highlight === 'inner' ? accent : INK} strokeWidth={highlight === 'inner' ? 2.8 : 1.6} fill={highlight === 'inner' ? accent : undefined} />
      <T x={230} y={68} fill={highlight === 'inner' ? accent : INK} weight={highlight === 'inner' ? 700 : 600}>
        ลูปใน: ตอบหนึ่งคำถาม
      </T>

      {rowBox(0, highlight === 'tools', 'chat(messages, tools)')}
      {rowBox(1, false, '')}
      {rowBox(2, highlight === 'run', 'runTool(toolCall)')}
      {rowBox(3, highlight === 'append', 'tool message → วนกลับ chat')}

      <SketchArrow seedKey="p/1" x1={230} y1={120} x2={230} y2={128} stroke={INK} strokeWidth={1.8} head={7} />
      <SketchArrow seedKey="p/2" x1={230} y1={188} x2={230} y2={196} stroke={INK} strokeWidth={1.8} head={7} />
      <SketchArrow seedKey="p/3" x1={230} y1={236} x2={230} y2={244} stroke={INK} strokeWidth={1.8} head={7} />

      {/* the way back: out of the tool message, up the left side, into chat() */}
      <SketchLine seedKey="p/back1" x1={62} y1={266} x2={50} y2={266} stroke={highlight === 'append' || highlight === 'inner' ? accent : MUTED} strokeWidth={highlight === 'append' || highlight === 'inner' ? 2.4 : 1.6} />
      <SketchLine seedKey="p/back2" x1={50} y1={266} x2={50} y2={102} stroke={highlight === 'append' || highlight === 'inner' ? accent : MUTED} strokeWidth={highlight === 'append' || highlight === 'inner' ? 2.4 : 1.6} />
      <SketchArrow seedKey="p/back3" x1={50} y1={102} x2={58} y2={102} stroke={highlight === 'append' || highlight === 'inner' ? accent : MUTED} strokeWidth={highlight === 'append' || highlight === 'inner' ? 2.4 : 1.6} head={7} />
    </Svg>
  );
}
