// Part 10's drawings: the messages as order slips with a role stamp (CardStack), and the prompt template as a form with blanks (Form).
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

type CardRole = 'system' | 'human' | 'ai';
const ROLE_COLOUR: Record<CardRole, string> = { system: 'secondary', human: 'primary', ai: 'success' };

const CARDS: { role: CardRole; label: string; text: string; y: number }[] = [
  { role: 'system', label: 'system', text: 'ตอบสั้น ๆ', y: 50 },
  { role: 'human', label: 'human', text: 'ฉันชื่อนนท์', y: 114 },
  { role: 'ai', label: 'ai', text: 'สวัสดีนนท์', y: 178 },
  { role: 'human', label: 'human', text: 'ฉันชื่ออะไร', y: 242 },
];

/**
 * The messages array as separate order slips, one role stamp each, handed to the kitchen as one set.
 * `step=missing` leaves the AI slip out: the mistake the watchout slide draws.
 */
export function CardStack({ step = 'three', highlight }: { step?: 'three' | 'send' | 'missing'; highlight?: 'system' | 'human' | 'ai' | 'text' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const sending = step === 'send';

  return (
    <svg className="rs-figure" viewBox="0 0 460 320" role="img" aria-label="ใบสั่ง messages สามใบ system human ai และครัว" fontFamily="var(--rs-font)">
      <T x={16} y={24} anchor="start" mono weight={700} size={17}>
        messages
      </T>

      {CARDS.map((card, index) => {
        if (index === 3 && step !== 'missing') return null;
        const isMissing = step === 'missing' && index === 2;
        if (isMissing) {
          return (
            <g key="missing">
              <SketchRect seedKey="c/missing" x={12} y={card.y} w={290} h={52} rounded stroke={danger} strokeWidth={2.6} dashed />
              <T x={157} y={card.y + 26} fill={danger} weight={600} size={17}>
                ไม่มี AIMessage
              </T>
            </g>
          );
        }
        const colour = roleColour(ROLE_COLOUR[card.role]);
        const lit = highlight === card.role || (highlight === 'text' && card.role === 'ai');
        return (
          <g key={`${card.role}-${index}`}>
            <SketchRect
              seedKey={`c/body/${index}`}
              x={12}
              y={card.y}
              w={290}
              h={52}
              rounded
              stroke={lit ? accent : INK}
              strokeWidth={lit ? 2.8 : 1.6}
              fill={lit ? accent : undefined}
            />
            <SketchRect seedKey={`c/tag/${index}`} x={22} y={card.y + 6} w={80} h={40} rounded stroke={colour} strokeWidth={2} fill={colour} />
            <T x={62} y={card.y + 26} mono size={17} fill={colour} weight={700}>
              {card.label}
            </T>
            <T x={110} y={card.y + 26} anchor="start" size={17} weight={lit ? 600 : undefined}>
              {card.text}
            </T>
            {highlight === 'text' && card.role === 'ai' ? (
              <g>
                <SketchRect seedKey="c/text" x={224} y={card.y + 10} w={62} h={32} rounded stroke={accent} strokeWidth={2} fill={accent} />
                <T x={255} y={card.y + 26} mono size={17} weight={700}>
                  .text
                </T>
              </g>
            ) : null}
          </g>
        );
      })}

      {/* the kitchen, and the whole set sent on every call */}
      <SketchArrow seedKey="c/to-kitchen" x1={306} y1={154} x2={368} y2={154} stroke={sending ? accent : MUTED} strokeWidth={sending ? 2.6 : 1.6} dashed={!sending} />
      <T x={337} y={132} size={17} fill={sending ? accent : MUTED} mono>
        invoke
      </T>
      <SketchRect seedKey="c/kitchen" x={372} y={118} w={80} h={72} rounded stroke={INK} strokeWidth={1.8} />
      <T x={412} y={154} size={18}>
        ครัว
      </T>
    </svg>
  );
}

/**
 * The prompt as a printed order form: fixed role stamps and words, with two blanks. The later steps fill the
 * blanks, read the cards back, and pipe the form into the kitchen.
 */
export function Form({ step = 'blank', highlight }: { step?: 'blank' | 'filled' | 'chain' | 'json'; highlight?: 'role' | 'topic' | 'slots' | 'pipe' | 'braces' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const secondary = roleColour('secondary');
  const primary = roleColour('primary');
  const filled = step === 'filled' || step === 'chain';
  const json = step === 'json';
  const roleLit = highlight === 'role' || highlight === 'slots';
  const topicLit = highlight === 'topic' || highlight === 'slots';
  const topicWrong = highlight === 'topic';
  const chain = step === 'chain';

  const blank = (x: number, y: number, w: number, text: string, colour: string, on: boolean, wrong = false, monoText = !filled) => (
    <g>
      <SketchRect seedKey={`f/blank/${text}`} x={x} y={y} w={w} h={34} rounded stroke={wrong ? danger : on ? colour : MUTED} strokeWidth={wrong || on ? 2.6 : 1.4} fill={wrong ? danger : on ? colour : undefined} dashed={wrong} />
      <T x={x + w / 2} y={y + 17} mono={monoText} size={16} fill={wrong ? danger : INK} weight={on || wrong ? 600 : undefined}>
        {text}
      </T>
    </g>
  );

  return (
    <svg className="rs-figure" viewBox="0 0 460 320" role="img" aria-label="ฟอร์ม ChatPromptTemplate มีช่อง role และ topic แล้วพิมพ์ messages" fontFamily="var(--rs-font)">
      <SketchRect seedKey="f/paper" x={12} y={18} w={306} h={282} rounded stroke={INK} strokeWidth={1.8} />
      <T x={26} y={42} anchor="start" mono weight={700} size={17}>
        ChatPromptTemplate
      </T>

      {/* row 1: system */}
      <SketchRect seedKey="f/tag/system" x={24} y={62} w={72} h={38} rounded stroke={secondary} strokeWidth={2} fill={secondary} />
      <T x={60} y={81} mono size={16} fill={secondary} weight={700}>
        system
      </T>
      <T x={104} y={81} anchor="start" size={16}>
        คุณเป็น
      </T>
      {blank(190, 64, 92, filled ? 'ครูประถม' : '{role}', accent, roleLit)}
      <T x={104} y={110} anchor="start" size={16} fill={MUTED}>
        ตอบสั้น ๆ
      </T>
      {highlight === 'role' ? (
        <T x={236} y={118} size={16} fill={accent} weight={600}>
          → &quot;ครูประถม&quot;
        </T>
      ) : null}

      {/* row 2: human */}
      <SketchRect seedKey="f/tag/human" x={24} y={136} w={72} h={38} rounded stroke={primary} strokeWidth={2} fill={primary} />
      <T x={60} y={155} mono size={16} fill={primary} weight={700}>
        human
      </T>
      <T x={104} y={155} anchor="start" size={16}>
        อธิบาย
      </T>
      {blank(206, 138, 100, highlight === 'topic' ? '{topic}' : filled ? 'แรงโน้มถ่วง' : '{topic}', accent, topicLit, topicWrong, !filled || highlight === 'topic')}
      <T x={104} y={184} anchor="start" size={16} fill={MUTED}>
        ให้เข้าใจง่าย ๆ
      </T>

      <SketchLine seedKey="f/rule" x1={24} y1={202} x2={306} y2={202} stroke={MUTED} strokeWidth={1.2} />

      {json ? (
        <g>
          <SketchRect seedKey="f/json" x={24} y={214} w={282} h={56} rounded stroke={danger} strokeWidth={2.2} />
          <T x={165} y={242} mono size={16} fill={danger} weight={600}>
            {'{"name": "ชื่อ"}'}
          </T>
        </g>
      ) : (
        <g>
          {filled ? (
            <>
              <SketchRect seedKey="f/msg/system" x={24} y={218} w={116} h={34} rounded stroke={secondary} strokeWidth={1.8} />
              <T x={82} y={235} size={16} fill={secondary} weight={600}>
                System
              </T>
              <SketchRect seedKey="f/msg/human" x={150} y={218} w={156} h={34} rounded stroke={primary} strokeWidth={1.8} />
              <T x={228} y={235} size={16} fill={primary} weight={600}>
                Human
              </T>
              <T x={165} y={276} size={16} fill={MUTED}>
                messages 2 ใบ
              </T>
            </>
          ) : (
            <>
              <SketchRect seedKey="f/empty" x={24} y={216} w={282} h={54} rounded stroke={MUTED} strokeWidth={1.4} dashed />
              <T x={165} y={243} size={17} fill={MUTED}>
                ยังไม่มี messages
              </T>
            </>
          )}
        </g>
      )}

      {chain ? (
        <>
          <SketchArrow seedKey="f/pipe" x1={324} y1={158} x2={368} y2={158} stroke={accent} strokeWidth={2.8} />
          <T x={346} y={136} mono size={16} fill={accent} weight={600}>
            pipe
          </T>
          <SketchRect seedKey="f/kitchen" x={372} y={122} w={80} h={72} rounded stroke={INK} strokeWidth={1.8} />
          <T x={412} y={158} size={18}>
            ครัว
          </T>
        </>
      ) : null}
    </svg>
  );
}
