// Part 79's drawings: the answer is a box (`AIMessage`); reading `contentBlocks` sticks a type
// label on every piece, and `.text` pours only the text blocks into one string. A provider's
// thinking can stay in the note beside the box (`additional_kwargs`) instead of becoming a block.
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

const CARDS: { id: 'text' | 'reasoning' | 'tool'; word: string; type: string; field: string }[] = [
  { id: 'text', word: 'ข้อความ', type: "'text'", field: '.text' },
  { id: 'reasoning', word: 'ความคิด', type: "'reasoning'", field: '.reasoning' },
  { id: 'tool', word: 'ใบเบิก', type: "'tool_call'", field: 'name · args' },
];

const CARD_X = 218;
const CARD_W = 230;
const CARD_H = 86;
const CARD_Y = [24, 114, 204];

/**
 * The answer as the kitchen packed it. `raw` shows only the box; `open` shows what reading
 * `contentBlocks` puts on every piece. `focus="content"` lights the box and fades the cards;
 * `focus="types"` lights the type tags on all three cards.
 */
export function AnswerBox({ mode, focus }: { mode: 'raw' | 'open'; focus?: 'content' | 'types' }) {
  const accent = roleColour('accent');
  const boxLit = focus === 'content';
  const typesLit = focus === 'types';
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 300"
      role="img"
      aria-label="AIMessage หนึ่งใบมี content เป็นของดิบ อ่าน contentBlocks แล้วได้บล็อก ข้อความ ความคิด และใบเบิก"
      fontFamily="var(--rs-font)"
    >
      <T x={12} y={12} anchor="start" mono size={17} weight={700}>
        AIMessage
      </T>
      <SketchRect
        seedKey="p79/answer/box"
        x={12}
        y={24}
        w={178}
        h={132}
        rounded
        stroke={boxLit ? accent : INK}
        strokeWidth={boxLit ? 2.8 : 1.8}
        fill={boxLit ? accent : undefined}
      />
      <T x={24} y={48} anchor="start" mono size={17} weight={700}>
        content
      </T>
      <SketchLine seedKey="p79/answer/bar/1" x1={24} y1={72} x2={158} y2={72} stroke={MUTED} strokeWidth={2.2} />
      <SketchLine seedKey="p79/answer/bar/2" x1={24} y1={90} x2={136} y2={90} stroke={MUTED} strokeWidth={2.2} />
      <SketchLine seedKey="p79/answer/bar/3" x1={24} y1={108} x2={150} y2={108} stroke={MUTED} strokeWidth={2.2} />
      <T x={24} y={138} anchor="start" mono size={16} fill={MUTED}>
        string | array
      </T>

      <T x={CARD_X} y={12} anchor="start" mono size={17} weight={700} fill={mode === 'raw' ? MUTED : INK}>
        {mode === 'raw' ? 'ยังไม่ติดป้าย' : 'contentBlocks'}
      </T>

      {mode === 'raw' ? (
        <>
          {CARD_Y.map((y, index) => (
            <SketchRect
              key={CARDS[index].id}
              seedKey={`p79/answer/ghost/${CARDS[index].id}`}
              x={CARD_X}
              y={y}
              w={CARD_W}
              h={CARD_H}
              rounded
              dashed
              stroke={MUTED}
              strokeWidth={1.4}
              fillOpacity={0}
            />
          ))}
        </>
      ) : (
        <>
          {CARDS.map((card, index) => {
            const y = CARD_Y[index];
            const faded = focus === 'content';
            return (
              <g key={card.id} opacity={faded ? 0.35 : 1}>
                <SketchRect
                  seedKey={`p79/answer/card/${card.id}`}
                  x={CARD_X}
                  y={y}
                  w={CARD_W}
                  h={CARD_H}
                  rounded
                  stroke={typesLit ? accent : INK}
                  strokeWidth={typesLit ? 2.4 : 1.8}
                />
                <T x={CARD_X + 16} y={y + 22} anchor="start" size={19} weight={600}>
                  {card.word}
                </T>
                <T
                  x={CARD_X + 16}
                  y={y + 49}
                  anchor="start"
                  mono
                  size={16}
                  fill={typesLit ? accent : MUTED}
                  weight={typesLit ? 700 : undefined}
                >
                  {card.type}
                </T>
                <T x={CARD_X + 16} y={y + 72} anchor="start" mono size={16} fill={MUTED}>
                  {card.field}
                </T>
              </g>
            );
          })}
        </>
      )}
    </svg>
  );
}

/**
 * What `.text` sees: only the text blocks are poured into one string. `limit` shows the
 * pieces it leaves out; `filter` lights the text block and the string it becomes.
 */
export function TextFilter({ mode }: { mode: 'limit' | 'filter' }) {
  const accent = roleColour('accent');
  const filter = mode === 'filter';
  const rows = [
    { id: 'text', word: 'ข้อความ', type: "'text'", y: 26 },
    { id: 'reasoning', word: 'ความคิด', type: "'reasoning'", y: 104 },
    { id: 'tool', word: 'ใบเบิก', type: "'tool_call'", y: 182 },
  ];
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 290"
      role="img"
      aria-label="contentBlocks สามใบ มีเพียงบล็อก text ที่ถูกรวมเป็นข้อความเดียวใน .text"
      fontFamily="var(--rs-font)"
    >
      <T x={12} y={12} anchor="start" mono size={17} weight={700}>
        contentBlocks
      </T>
      {rows.map((row) => {
        const isText = row.id === 'text';
        const faded = filter && !isText;
        return (
          <g key={row.id} opacity={faded ? 0.35 : 1}>
            <SketchRect
              seedKey={`p79/text/row/${row.id}`}
              x={12}
              y={row.y}
              w={184}
              h={64}
              rounded
              stroke={filter && isText ? accent : INK}
              strokeWidth={filter && isText ? 2.8 : 1.8}
              fill={filter && isText ? accent : undefined}
            />
            <T x={26} y={row.y + 22} anchor="start" size={18} weight={600}>
              {row.word}
            </T>
            <T x={26} y={row.y + 48} anchor="start" mono size={16} fill={MUTED}>
              {row.type}
            </T>
          </g>
        );
      })}

      <SketchRect
        seedKey="p79/text/result"
        x={236}
        y={26}
        w={212}
        h={96}
        rounded
        stroke={filter ? accent : INK}
        strokeWidth={filter ? 2.8 : 1.8}
        fill={filter ? accent : undefined}
      />
      <T x={250} y={50} anchor="start" mono size={19} weight={700}>
        .text
      </T>
      <T x={250} y={78} anchor="start" mono size={16}>
        {"'17 × 23 = **391**'"}
      </T>
      <T x={250} y={104} anchor="start" mono size={16} fill={MUTED}>
        string
      </T>

      <SketchArrow
        seedKey="p79/text/arrow"
        x1={196}
        y1={58}
        x2={234}
        y2={58}
        stroke={filter ? accent : INK}
        strokeWidth={filter ? 2.4 : 1.8}
      />

      {mode === 'limit' ? (
        <>
          <T x={240} y={136} anchor="start" size={16} fill={MUTED}>
            ไม่ถูกรวม
          </T>
          <T x={240} y={214} anchor="start" size={16} fill={MUTED}>
            ไม่ถูกรวม
          </T>
        </>
      ) : null}
    </svg>
  );
}

/**
 * The three common block types and the field each one is read through. `highlight` lights the
 * row under discussion; the others stay in place so the picture does not jump.
 */
export function TypeRows({ highlight }: { highlight?: 'text' | 'reasoning' | 'tool' }) {
  const accent = roleColour('accent');
  const rows: { id: 'text' | 'reasoning' | 'tool'; word: string; type: string; field: string }[] = [
    { id: 'text', word: 'ข้อความ', type: "'text'", field: '.text' },
    { id: 'reasoning', word: 'ความคิด', type: "'reasoning'", field: '.reasoning' },
    { id: 'tool', word: 'ใบเบิก', type: "'tool_call'", field: 'name · args' },
  ];
  const Y = [28, 108, 188];
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 300"
      role="img"
      aria-label="บล็อกสามชนิด ข้อความอ่านที่ .text ความคิดอ่านที่ .reasoning ใบเบิกอ่านที่ name กับ args"
      fontFamily="var(--rs-font)"
    >
      <T x={30} y={14} anchor="start" size={16} fill={MUTED}>
        บล็อก
      </T>
      <T x={170} y={14} anchor="start" size={16} fill={MUTED}>
        type
      </T>
      <T x={320} y={14} anchor="start" size={16} fill={MUTED}>
        อ่านที่
      </T>
      {rows.map((row, index) => {
        const lit = highlight === row.id;
        return (
          <g key={row.id}>
            <SketchRect
              seedKey={`p79/types/row/${row.id}`}
              x={12}
              y={Y[index]}
              w={436}
              h={64}
              rounded
              stroke={lit ? accent : INK}
              strokeWidth={lit ? 2.8 : 1.7}
              fill={lit ? accent : undefined}
            />
            <T x={30} y={Y[index] + 32} anchor="start" size={20} weight={lit ? 700 : 600}>
              {row.word}
            </T>
            <T x={170} y={Y[index] + 32} anchor="start" mono size={16} fill={lit ? accent : MUTED} weight={lit ? 700 : undefined}>
              {row.type}
            </T>
            <T x={320} y={Y[index] + 32} anchor="start" mono size={16} fill={lit ? accent : MUTED} weight={lit ? 700 : undefined}>
              {row.field}
            </T>          </g>
        );
      })}
    </svg>
  );
}

/**
 * The mistake: looking for a `reasoning` block while the provider kept its thinking in
 * `additional_kwargs.reasoning_content`, beside the blocks.
 */
export function ReasoningGap() {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 300"
      role="img"
      aria-label="contentBlocks มีแต่บล็อก text ไม่มีบล็อก reasoning ความคิดอยู่ใน additional_kwargs ช่อง reasoning_content"
      fontFamily="var(--rs-font)"
    >
      <T x={12} y={14} anchor="start" mono size={17} weight={700}>
        contentBlocks
      </T>
      <SketchRect seedKey="p79/gap/frame" x={12} y={26} w={214} h={180} rounded stroke={INK} strokeWidth={1.7} />

      <SketchRect seedKey="p79/gap/text" x={26} y={40} w={186} h={64} rounded stroke={INK} strokeWidth={1.7} />
      <T x={40} y={62} anchor="start" size={18} weight={600}>
        ข้อความ
      </T>
      <T x={40} y={88} anchor="start" mono size={16} fill={MUTED}>
        'text'
      </T>

      <SketchRect seedKey="p79/gap/missing" x={26} y={116} w={186} h={64} rounded dashed stroke={danger} strokeWidth={1.7} fillOpacity={0} />
      <T x={40} y={138} anchor="start" size={18} weight={600} fill={danger}>
        ความคิด
      </T>
      <T x={40} y={164} anchor="start" mono size={16} fill={danger}>
        'reasoning'
      </T>
      <T x={196} y={130} anchor="end" size={22} weight={700} fill={danger}>
        ✗
      </T>

      <SketchRect seedKey="p79/gap/note" x={246} y={26} w={202} h={180} rounded dashed stroke={accent} strokeWidth={2.2} fill={accent} />
      <T x={258} y={50} anchor="start" mono size={16} weight={700}>
        additional_kwargs
      </T>
      <T x={258} y={78} anchor="start" mono size={16} fill={MUTED}>
        reasoning_content
      </T>
      <SketchLine seedKey="p79/gap/note/line/1" x1={258} y1={104} x2={426} y2={104} stroke={MUTED} strokeWidth={2} />
      <SketchLine seedKey="p79/gap/note/line/2" x1={258} y1={122} x2={404} y2={122} stroke={MUTED} strokeWidth={2} />
      <SketchLine seedKey="p79/gap/note/line/3" x1={258} y1={140} x2={418} y2={140} stroke={MUTED} strokeWidth={2} />
      <T x={258} y={176} anchor="start" size={16} fill={accent} weight={600}>
        ความคิดอยู่ที่นี่
      </T>

      <SketchArrow seedKey="p79/gap/arrow" x1={216} y1={148} x2={244} y2={112} stroke={accent} strokeWidth={2.2} />
    </svg>
  );
}
