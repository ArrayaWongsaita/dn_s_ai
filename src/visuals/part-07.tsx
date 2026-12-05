// Part 7's drawings: the terminal that waits for a line (Terminal) and the two loops of the CLI (TwoLoops).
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

/** A key, drawn as a chip: an annotation, not something the program prints. */
function Keycap({ x, y, label, fill }: { x: number; y: number; label: string; fill: string }) {
  return (
    <g>
      <SketchRect seedKey={`t/key/${label}`} x={x} y={y} w={104} h={34} rounded stroke={fill} strokeWidth={2} fill={fill} />
      <T x={x + 52} y={y + 17} mono fill={fill} weight={600}>
        {label}
      </T>
    </g>
  );
}

// ---------------------------------------------------------------------------------------------
// Terminal: the window the learner types in. The window, the keyboard bar and every line keep
// their place on every slide; a step only adds lines or lights the part the slide is about.

export type TerminalStep = 'script' | 'wait' | 'read' | 'closed' | 'history' | 'forget';
export type TerminalMark = 'interface' | 'prompt' | 'typed';

const WIN = { x: 14, y: 16, w: 432, h: 238 };
const BAR = { x: 14, y: 272, w: 432, h: 44 };
const LINE_X = 32;
const ROW = [70, 98, 126, 154, 182, 210];

const TURN_LINES = ['คุณ: 5 * 7 เท่ากับเท่าไร', 'AI: 5 × 7 = 35', 'คุณ: บวก 3 อีก', 'AI: 35 + 3 = 38'];
const ROLE_COLOUR = ['secondary', 'primary', 'success', 'primary', 'success'];

export function Terminal({ step, highlight, wrong = false }: { step: TerminalStep; highlight?: TerminalMark; wrong?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const lit = (mark: TerminalMark) => highlight === mark;
  const closing = step === 'closed';
  const edge = wrong ? danger : closing ? MUTED : INK;
  const promptColour = wrong ? danger : accent;

  const line = (row: number, text: string, colour = INK) => (
    <T key={`l${row}`} x={LINE_X} y={ROW[row]} anchor="start" mono fill={colour}>
      {text}
    </T>
  );

  const prompt = (text: string) => (
    <T key="prompt" x={LINE_X} y={ROW[5]} anchor="start" mono fill={promptColour} weight={600}>
      {`คุณ: ${text}▍`}
    </T>
  );

  const messages = (roles: number[], empty = false) => (
    <g key="bar">
      <SketchRect seedKey="t/bar" x={BAR.x} y={BAR.y} w={BAR.w} h={BAR.h} rounded stroke={wrong ? danger : INK} strokeWidth={1.6} />
      <T x={60} y={294} mono fill={wrong ? danger : MUTED}>
        messages
      </T>
      {roles.map((role, index) => (
        <SketchRect
          key={index}
          seedKey={`t/cell/${index}`}
          x={118 + index * 64}
          y={282}
          w={62}
          h={24}
          rounded
          stroke={roleColour(ROLE_COLOUR[role])}
          strokeWidth={2}
          fill={roleColour(ROLE_COLOUR[role])}
        />
      ))}
      {empty ? <SketchRect seedKey="t/cell/empty" x={112} y={276} w={74} h={36} rounded stroke={danger} strokeWidth={2.4} dashed /> : null}
      {wrong ? (
        <T x={300} y={294} fill={danger}>
          เริ่มใหม่ทุกเทิร์น
        </T>
      ) : null}
    </g>
  );

  const keyboard = (on: boolean) => (
    <g key="keys">
      <SketchRect seedKey="t/bar" x={BAR.x} y={BAR.y} w={BAR.w} h={BAR.h} rounded stroke={on ? accent : MUTED} strokeWidth={on ? 2.6 : 1.6} fill={on ? accent : undefined} />
      <T x={230} y={294} fill={on ? accent : MUTED} weight={on ? 600 : undefined}>
        คีย์บอร์ด
      </T>
      {on ? <SketchArrow seedKey="t/up" x1={150} y1={270} x2={150} y2={258} stroke={accent} strokeWidth={2.4} head={8} /> : null}
    </g>
  );

  return (
    <Svg w={460} h={330} label={`หน้าต่างเทอร์มินัลของโปรแกรมแชท (${step}${highlight ? `, ${highlight}` : ''})`}>
      <SketchRect seedKey="t/win" x={WIN.x} y={WIN.y} w={WIN.w} h={WIN.h} rounded stroke={edge} strokeWidth={wrong ? 2.6 : 1.8} />
      <SketchLine seedKey="t/title" x1={WIN.x} y1={44} x2={WIN.x + WIN.w} y2={44} stroke={edge} strokeWidth={1.4} />
      <T x={230} y={30} mono fill={edge}>
        เทอร์มินัล
      </T>

      {step === 'script' ? (
        <g key="script">
          {line(0, '$ pnpm run 05')}
          {line(1, '--- round 1 ---')}
          {line(2, 'คำตอบสุดท้าย: …')}
          {line(5, '$ ▍', MUTED)}
          <T x={440} y={ROW[5]} anchor="end" fill={MUTED}>
            shell กลับมา
          </T>
        </g>
      ) : null}

      {step === 'wait' ? <g key="wait">{prompt('')}</g> : null}

      {step === 'read' ? (
        <g key="read">
          {highlight === 'typed' ? (
            <>
              {TURN_LINES.slice(0, 2).map((text, index) => line(index, text))}
              <SketchArrow seedKey="t/fork/1" x1={150} y1={204} x2={182} y2={182} stroke={MUTED} strokeWidth={1.6} head={8} />
              <SketchArrow seedKey="t/fork/2" x1={150} y1={216} x2={182} y2={238} stroke={MUTED} strokeWidth={1.6} head={8} />
              <T x={192} y={180} anchor="start" fill={MUTED}>
                ว่าง → ข้าม
              </T>
              <T x={192} y={240} anchor="start" fill={MUTED}>
                exit / quit → break
              </T>
              {prompt('exit ')}
            </>
          ) : (
            <>
              {TURN_LINES.map((text, index) => line(index, text))}
              {prompt('')}
              {lit('prompt') ? (
                <g>
                  <SketchRect seedKey="t/await" x={326} y={194} w={104} h={32} rounded stroke={accent} strokeWidth={2} fill={accent} />
                  <T x={378} y={210} mono fill={accent} weight={600}>
                    await
                  </T>
                </g>
              ) : null}
            </>
          )}
        </g>
      ) : null}

      {closing ? (
        <g key="closed">
          <Keycap x={178} y={92} label="Ctrl+D" fill={wrong ? danger : MUTED} />
          {wrong ? (
            <>
              <T x={230} y={160} fill={danger} weight={600}>
                stdin ปิด
              </T>
              <T x={230} y={192} fill={danger}>
                question ยังถูกเรียก
              </T>
              <SketchLine seedKey="t/x1" x1={44} y1={196} x2={76} y2={228} stroke={danger} strokeWidth={2.6} />
              <SketchLine seedKey="t/x2" x1={76} y1={196} x2={44} y2={228} stroke={danger} strokeWidth={2.6} />
            </>
          ) : (
            <>
              {line(5, '$ ▍', MUTED)}
              <T x={440} y={ROW[5]} anchor="end" fill={MUTED}>
                shell กลับมา
              </T>
            </>
          )}
        </g>
      ) : null}

      {step === 'history' ? (
        <g key="history">
          {TURN_LINES.map((text, index) => line(index, text))}
          {messages([0, 1, 2, 3, 4])}
        </g>
      ) : null}

      {step === 'forget' ? (
        <g key="forget">
          {line(0, 'คุณ: 5 * 7 เท่ากับเท่าไร')}
          {line(1, 'AI: 5 × 7 = 35')}
          {line(2, 'คุณ: บวก 3 อีก')}
          {line(3, 'AI: ต้องการบวก 3 เข้ากับ…', danger)}
          {messages([0], true)}
        </g>
      ) : null}

      {step === 'closed' ? keyboard(false) : null}
      {step === 'wait' ? keyboard(true) : null}
      {step === 'read' ? keyboard(lit('interface')) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// TwoLoops: the outer loop that waits for a question and the inner loop that answers it, drawn
// one inside the other. A step lights the box or the rows the slide is about.

export type LoopStep = 'both' | 'inner' | 'request' | 'run' | 'slips' | 'exit';

export function TwoLoops({ step = 'both' }: { step?: LoopStep }) {
  const accent = roleColour('accent');
  const success = roleColour('success');
  const innerLit = step === 'inner';
  const box = (x: number, y: number, w: number, h: number, label: string, on: boolean) => (
    <g>
      <SketchRect seedKey={`p/box/${label}`} x={x} y={y} w={w} h={h} rounded stroke={on ? accent : INK} strokeWidth={on ? 2.6 : 1.8} fill={on ? accent : undefined} />
      <T x={x + w / 2} y={y + h / 2} mono weight={on ? 700 : undefined}>
        {label}
      </T>
    </g>
  );

  return (
    <Svg w={460} h={330} label="สองลูปซ้อนกัน: ลูปนอกรอคำถาม ลูปในรอครัว">
      <SketchRect seedKey="p/outer" x={14} y={16} w={432} h={298} rounded stroke={INK} strokeWidth={1.8} />
      <T x={230} y={38}>ลูปนอก: รอคำถาม</T>

      <SketchRect seedKey="p/inner" x={48} y={70} w={364} h={188} rounded stroke={innerLit ? accent : INK} strokeWidth={innerLit ? 2.6 : 1.6} />
      <T x={230} y={90} fill={innerLit ? accent : INK} weight={innerLit ? 600 : undefined}>
        ลูปใน: รอครัว
      </T>

      {box(66, 104, 148, 42, 'chat()', step === 'request')}
      {box(246, 104, 148, 42, 'runTool', step === 'run')}

      <SketchArrow seedKey="p/fwd" x1={214} y1={125} x2={242} y2={125} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="p/back" x1={320} y1={162} x2={140} y2={162} stroke={step === 'run' ? accent : MUTED} strokeWidth={step === 'run' ? 2.4 : 1.6} />
      <T x={230} y={182} fill={step === 'run' ? accent : MUTED}>
        ยังขอ tool
      </T>

      {step === 'slips' ? (
        <g>
          <SketchRect seedKey="p/slip1" x={66} y={194} w={300} h={24} rounded stroke={success} strokeWidth={2} fill={success} />
          <T x={216} y={206} mono size={16} weight={600}>
            assistant + tool_calls
          </T>
          <SketchRect seedKey="p/slip2" x={66} y={224} w={300} h={24} rounded stroke={accent} strokeWidth={2} fill={accent} />
          <T x={216} y={236} mono size={16} weight={600}>
            tool + tool_call_id
          </T>
        </g>
      ) : null}

      {step === 'exit' ? (
        <g>
          <SketchArrow seedKey="p/out" x1={100} y1={146} x2={100} y2={274} stroke={accent} strokeWidth={2.4} />
          <T x={118} y={292} anchor="start" fill={accent} weight={600}>
            ตอบแล้วออก
          </T>
        </g>
      ) : null}
    </Svg>
  );
}

// ---------------------------------------------------------------------------------------------
// PartMap: the four parts of a topic, one numbered row each, at a size a phone can still read.
// (The template's Flow draws a wide row that shrinks under 12 px on a phone.)

export function PartMap({ labels }: { labels: string[] }) {
  const accent = roleColour('accent');
  return (
    <Svg w={460} h={330} label={`สี่ชิ้นของหัวข้อ: ${labels.join(', ')}`}>
      {labels.map((label, index) => {
        const y = 14 + index * 74;
        return (
          <g key={label}>
            <SketchRect seedKey={`m/row/${index}`} x={76} y={y} w={370} h={54} rounded stroke={INK} strokeWidth={1.8} />
            <SketchEllipse seedKey={`m/n/${index}`} cx={44} cy={y + 27} w={34} h={34} stroke={accent} strokeWidth={2} fill={accent} fillStyle="solid" fillOpacity={1} />
            <T x={44} y={y + 27} fill="#ffffff" weight={700} size={17}>
              {index + 1}
            </T>
            <T x={261} y={y + 27} mono size={17} weight={600}>
              {label}
            </T>
            {index < labels.length - 1 ? <SketchArrow seedKey={`m/arrow/${index}`} x1={261} y1={y + 54} x2={261} y2={y + 74} stroke={MUTED} strokeWidth={1.6} /> : null}
          </g>
        );
      })}
    </Svg>
  );
}
