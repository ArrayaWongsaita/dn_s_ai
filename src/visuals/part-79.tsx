// Part 79's drawing: the answer arrives as a box (`content`); opening it gives typed blocks
// (ข้อความ / ความคิด / ใบเบิก), each read through its own field. The provider's note sits beside the box.
import type { ReactNode } from 'react';
import { SketchEllipse, SketchLine, SketchRect, roleColour } from '../components';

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
  const { x, y, children, size = 18, fill = INK, anchor = 'middle', weight, mono } = props;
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

export type ContentStep = 'box' | 'open' | 'text' | 'note' | 'read';
/** Which piece the slide is about. `first` is the mistake: reading only the first block. */
export type ContentMark = 'content' | 'blocks' | 'text' | 'reasoning' | 'tool' | 'note' | 'first';

const CARDS: { id: 'text' | 'reasoning' | 'tool'; word: string; field: string; y: number }[] = [
  { id: 'text', word: 'ข้อความ', field: '.text', y: 14 },
  { id: 'reasoning', word: 'ความคิด', field: '.reasoning', y: 104 },
  { id: 'tool', word: 'ใบเบิก', field: 'name · args', y: 194 },
];

const CARD_X = 220;
const CARD_W = 232;
const CARD_H = 74;
const CARD_MID = CARD_X + CARD_W / 2;

export function ContentDesk({
  step,
  highlight,
  danger = false,
}: {
  step: ContentStep;
  highlight?: ContentMark;
  /** The wrong way: the lit piece is the mistake, drawn in the danger colour. */
  danger?: boolean;
}) {
  const accent = roleColour('accent');
  const dangerInk = roleColour('danger');
  const lit = (mark: ContentMark) => highlight === mark;

  const onlyFirst = highlight === 'first' || step === 'text';
  const showPile = step !== 'box' || highlight === 'first';
  const showNote = step === 'note';
  const cards = CARDS.filter((card) => (onlyFirst ? card.id === 'text' : true));

  // A one-piece state is framed tighter: the same coordinates, no empty band under it.
  const tall = step === 'open' || step === 'read' || step === 'note' || highlight === 'first';

  const boxLit = lit('content');
  const noteLit = lit('note');
  const blocksLit = lit('blocks');

  return (
    <svg
      className="rs-figure"
      viewBox={`0 0 460 ${tall ? 330 : 150}`}
      role="img"
      aria-label="กล่อง content กับบล็อกที่มีชนิด ข้อความ ความคิด ใบเบิก และโน้ตข้างกล่อง"
      fontFamily="var(--rs-font)"
    >
      {/* the raw answer, as the provider packed it */}
      <SketchRect
        seedKey="cd/box"
        x={8}
        y={14}
        w={188}
        h={112}
        rounded
        stroke={boxLit ? accent : INK}
        strokeWidth={boxLit ? 2.8 : 1.8}
        fill={boxLit ? accent : undefined}
      />
      <T x={20} y={36} anchor="start" mono size={17} weight={700}>
        content
      </T>
      <SketchLine seedKey="cd/bar/1" x1={20} y1={62} x2={148} y2={62} stroke={MUTED} strokeWidth={2.2} />
      <SketchLine seedKey="cd/bar/2" x1={20} y1={80} x2={128} y2={80} stroke={MUTED} strokeWidth={2.2} />
      <SketchLine seedKey="cd/bar/3" x1={20} y1={98} x2={140} y2={98} stroke={MUTED} strokeWidth={2.2} />

      {/* the provider's own note, beside the box: our reasoning lives here */}
      {showNote ? (
        <>
          <SketchRect
            seedKey="cd/note"
            x={8}
            y={140}
            w={188}
            h={112}
            rounded
            dashed
            stroke={noteLit ? accent : MUTED}
            strokeWidth={noteLit ? 2.8 : 1.6}
            fill={noteLit ? accent : undefined}
          />
          <T x={20} y={162} anchor="start" size={17} weight={600}>
            โน้ตข้างกล่อง
          </T>
          <T x={20} y={188} anchor="start" mono size={16} fill={MUTED}>
            additional_kwargs
          </T>
          <T x={20} y={214} anchor="start" mono size={16} fill={MUTED}>
            reasoning_content
          </T>
        </>
      ) : null}

      {/* opening the box gives these blocks, one field each */}
      {showPile ? (
        <>
          {cards.map((card) => {
            const cardDanger = danger && (card.id === 'reasoning' || (onlyFirst && card.id === 'text'));
            const cardLit = cardDanger || lit(card.id) || blocksLit;
            const stroke = cardDanger ? dangerInk : cardLit ? accent : INK;
            const single = highlight === 'text' || highlight === 'reasoning' || highlight === 'tool';
            const faint = (single && card.id !== highlight) || (card.id === 'reasoning' && step === 'note' && !cardDanger);
            return (
              <g key={card.id} opacity={faint ? 0.35 : 1}>
                <SketchRect
                  seedKey={`cd/card/${card.id}`}
                  x={CARD_X}
                  y={card.y}
                  w={CARD_W}
                  h={CARD_H}
                  rounded
                  dashed={card.id === 'reasoning'}
                  stroke={stroke}
                  strokeWidth={cardLit ? 2.8 : card.id === 'reasoning' ? 1.4 : 1.8}
                  fill={cardLit && !cardDanger ? accent : undefined}
                />
                <T x={CARD_MID} y={card.y + CARD_H / 2 - 15} size={19} weight={600} fill={cardDanger ? dangerInk : INK}>
                  {card.word}
                </T>
                <T
                  x={CARD_MID}
                  y={card.y + CARD_H / 2 + 16}
                  mono
                  size={16}
                  fill={cardDanger ? dangerInk : MUTED}
                >
                  {card.field}
                </T>
                {cardDanger && card.id === 'reasoning' ? (
                  <T x={CARD_X + CARD_W - 14} y={card.y + 16} size={22} weight={700} fill={dangerInk} anchor="end">
                    ✗
                  </T>
                ) : null}
              </g>
            );
          })}
          {step === 'read'
            ? cards.map((card, index) => <Badge key={`badge/${card.id}`} x={CARD_X + 28} y={card.y + 24} n={index + 1} />)
            : null}
        </>
      ) : null}

      {/* reading only the first block: text comes back undefined */}
      {highlight === 'first' ? (
        <>
          <T x={CARD_MID} y={100} mono size={16} fill={dangerInk} weight={600}>
            contentBlocks[0]
          </T>
          <T x={CARD_MID} y={126} mono size={16} fill={dangerInk} weight={600}>
            .text → undefined
          </T>
        </>
      ) : null}
    </svg>
  );
}

/** A small numbered badge: the order to walk the blocks in. */
function Badge({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <>
      <SketchEllipse seedKey={`cd/badge/${n}`} cx={x} cy={y} w={28} h={28} stroke={MUTED} strokeWidth={1.6} />
      <T x={x} y={y} size={17} fill={MUTED} weight={600}>
        {n}
      </T>
    </>
  );
}
