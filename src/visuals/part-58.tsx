// Part 58's drawings: the answer cards with their labels and the condition that picks two of them
// (FilterDesk), one card cut into the column kinds vec0 keeps (CardColumns), and the per-customer
// drawers a partition key makes (PartitionDrawers). One drawing per idea, growing by `step`; every
// number is one the lesson or a probe really printed.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';
const PALE = '#b9b4aa';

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

function Svg({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 1: four cards, their labels, and the condition that picks two */
/* ------------------------------------------------------------------ */

export type FilterStep = 'ask' | 'labels' | 'cond' | 'result' | 'ceiling';

/** The lesson's four documents, in the order they were written. */
const CARDS = [
  { source: 'hr', category: 'leave', title: 'ลาพักร้อน', pass: true },
  { source: 'hr', category: 'leave', title: 'ลาป่วย', pass: true },
  { source: 'finance', category: 'expense', title: 'เบิกเดินทาง', pass: false },
  { source: 'hr', category: 'benefit', title: 'ประกัน', pass: false },
];

/** The three slots under the condition: what the search really returned. */
const ASKED = [
  { line1: 'hr', line2: 'ลาพักร้อน', tone: 'pass' },
  { line1: 'hr', line2: 'ลาป่วย', tone: 'pass' },
  { line1: 'finance', line2: 'เบิกเดินทาง', tone: 'wrong' },
];
const FOUND = [
  { line1: '0.3873', line2: 'hr · ลาพักร้อน' },
  { line1: '0.5443', line2: 'hr · ลาป่วย' },
];

const CARD_X = [14, 125, 236, 347];
const SLOT_X = [14, 162, 310];
const SLOT_W = 136;

export function FilterDesk({ step }: { step: FilterStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const withChips = step !== 'ask';
  const allChips = step === 'labels';
  const condition = step === 'cond' || step === 'result' || step === 'ceiling';
  const filtered = step === 'result' || step === 'ceiling';

  return (
    <Svg label="การ์ด 4 ใบมีป้าย hr/finance กับ leave/expense/benefit, เงื่อนไข category = leave คัดสองใบ, และผลลัพธ์ k ใบด้านล่าง">
      <T x={14} y={16} anchor="start">
        ถาม: ลาพักร้อนกี่วัน
      </T>

      {CARDS.map((card, index) => {
        const x = CARD_X[index]!;
        const lit = withChips && (card.pass || allChips);
        const labelColour = step === 'ask' ? PALE : lit ? accent : PALE;
        return (
          <g key={card.title}>
            <SketchRect seedKey={`fd/card/${index}`} x={x} y={36} w={98} h={110} rounded stroke={INK} strokeWidth={1.6} />
            <T x={x + 49} y={62} fill={step === 'ask' ? PALE : INK}>
              {card.source}
            </T>
            <T x={x + 49} y={96}>
              {card.title}
            </T>
            {withChips ? (
              <SketchRect
                seedKey={`fd/chip/${index}`}
                x={x + 5}
                y={110}
                w={88}
                h={28}
                rounded
                stroke={labelColour}
                strokeWidth={lit ? 2.2 : 1.4}
                dashed={!lit}
              />
            ) : null}
            <T x={x + 49} y={124} fill={labelColour} weight={lit ? 700 : undefined} mono={withChips}>
              {card.category}
            </T>
          </g>
        );
      })}

      {condition ? (
        <>
          <SketchRect seedKey="fd/bar" x={14} y={170} w={432} h={36} rounded stroke={accent} strokeWidth={2} />
          <T x={230} y={188} mono fill={accent} weight={700}>
            category = leave
          </T>
          {CARDS.map((card, index) =>
            card.pass ? (
              <SketchArrow
                key={`fd/in/${index}`}
                seedKey={`fd/in/${index}`}
                x1={CARD_X[index]! + 49}
                y1={146}
                x2={CARD_X[index]! + 49}
                y2={170}
                stroke={success}
                strokeWidth={2.2}
              />
            ) : null,
          )}
        </>
      ) : null}

      {filtered
        ? FOUND.map((slot, index) => (
            <g key={slot.line1}>
              <SketchArrow
                seedKey={`fd/out/${index}`}
                x1={SLOT_X[index]! + SLOT_W / 2}
                y1={206}
                x2={SLOT_X[index]! + SLOT_W / 2}
                y2={230}
                stroke={success}
                strokeWidth={2.2}
              />
              <SketchRect seedKey={`fd/slot/${index}`} x={SLOT_X[index]!} y={232} w={SLOT_W} h={72} rounded stroke={success} strokeWidth={2} />
              <T x={SLOT_X[index]! + SLOT_W / 2} y={254} mono>
                {slot.line1}
              </T>
              <T x={SLOT_X[index]! + SLOT_W / 2} y={284}>
                {slot.line2}
              </T>
            </g>
          ))
        : ASKED.map((slot, index) => {
            const wrong = slot.tone === 'wrong';
            const stroke = wrong ? danger : success;
            return (
              <g key={slot.line2}>
                <SketchRect
                  seedKey={`fd/slot/${index}`}
                  x={SLOT_X[index]!}
                  y={232}
                  w={SLOT_W}
                  h={72}
                  rounded
                  stroke={stroke}
                  strokeWidth={wrong ? 2 : 1.6}
                />
                <T x={SLOT_X[index]! + SLOT_W / 2} y={254}>
                  {slot.line1}
                </T>
                <T x={SLOT_X[index]! + SLOT_W / 2} y={284} fill={wrong ? danger : INK}>
                  {slot.line2}
                </T>
              </g>
            );
          })}

      {step === 'ceiling' ? (
        <>
          <T x={SLOT_X[2]! + SLOT_W / 2} y={220} fill={MUTED} weight={600}>
            k = 3
          </T>
          <SketchRect seedKey="fd/slot/2" x={SLOT_X[2]!} y={232} w={SLOT_W} h={72} rounded dashed stroke={PALE} strokeWidth={1.4} />
          <T x={SLOT_X[2]! + SLOT_W / 2} y={268} fill={MUTED}>
            ว่าง
          </T>
        </>
      ) : null}
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 2: one card, and the kinds of column it can hold               */
/* ------------------------------------------------------------------ */

export type ColumnStep = 'all' | 'metadata' | 'aux';

const ROWS = [
  { y: 82, name: 'metadata', value: 'source · category', role: 'กรองได้' },
  { y: 144, name: 'embedding', value: '1024 ตัวเลข', role: '' },
  { y: 206, name: '+text', value: 'ลาพักร้อน 10 วันต่อปี', role: 'อ่านได้' },
  { y: 268, name: 'partition key', value: 'user_id = 1', role: 'แยกช่อง' },
];

/** One card of the box, opened to show the four kinds of column vec0 keeps in one row. */
export function CardColumns({ step, tone = 'accent', badge }: { step: ColumnStep; tone?: 'accent' | 'danger'; badge?: string }) {
  const colour = roleColour(tone);
  const litRow = step === 'metadata' ? 0 : step === 'aux' ? 2 : -1;

  return (
    <Svg label="การ์ดหนึ่งใบมีคอลัมน์ metadata (source, category) สำหรับกรอง, embedding 1024 ตัวเลข, +text ที่อ่านได้, และ partition key ที่แยกช่อง">
      <SketchRect seedKey="cc/card" x={8} y={26} w={444} h={276} rounded stroke={INK} strokeWidth={1.8} />
      <T x={24} y={44} anchor="start" fill={MUTED}>
        การ์ด 1 ใบ
      </T>
      {ROWS.slice(0, 3).map((row) => (
        <SketchLine key={`cc/rule/${row.name}`} seedKey={`cc/rule/${row.name}`} x1={20} y1={row.y + 31} x2={440} y2={row.y + 31} stroke={PALE} strokeWidth={1.2} dashed />
      ))}
      {ROWS.map((row, index) => {
        const lit = index === litRow;
        return (
          <g key={row.name}>
            {lit ? <SketchRect seedKey={`cc/band/${row.name}`} x={14} y={row.y - 24} w={432} h={46} rounded fill={colour} stroke={colour} strokeWidth={2} /> : null}
            <T x={24} y={row.y} anchor="start" weight={700} mono={row.name === '+text'}>
              {row.name}
            </T>
            <T x={150} y={row.y} anchor="start" fill={row.role ? INK : MUTED} mono>
              {row.value}
            </T>
            {row.role ? (
              <T x={436} y={row.y} anchor="end" fill={lit ? colour : MUTED} weight={lit ? 700 : undefined}>
                {lit && badge ? badge : row.role}
              </T>
            ) : null}
          </g>
        );
      })}
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* The drawers a partition key makes                                    */
/* ------------------------------------------------------------------ */

export type DrawerStep = 'pick' | 'leak';

const DRAWER = [
  { x: 16, label: 'user 1', cards: ['ลาพักร้อน', 'ลาป่วย'], count: '2 ใบ' },
  { x: 240, label: 'user 2', cards: ['เบิกเดินทาง', 'ใบเสร็จ', 'ประกัน'], count: '3 ใบ' },
];

/** Two drawers, one per user_id: the query opens one, or — without it — both. */
export function PartitionDrawers({ step }: { step: DrawerStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const leak = step === 'leak';
  const tone = leak ? danger : accent;

  return (
    <Svg label="สองช่องแยกตาม user_id: query ที่ใส่ user_id = 1 เปิดช่องเดียว แต่ query ที่ไม่ใส่กรองจะค้นทั้งสองช่อง">
      <SketchRect seedKey="pd/query" x={8} y={8} w={444} h={38} rounded stroke={tone} strokeWidth={2} fill={tone} />
      <T x={20} y={27} anchor="start" mono fill={leak ? danger : accent} weight={700}>
        {leak ? 'MATCH ? AND k = 5' : 'WHERE … AND user_id = 1'}
      </T>
      {DRAWER.map((drawer, index) => {
        const searched = leak || index === 0;
        return (
          <SketchArrow
            key={`pd/arrow/${index}`}
            seedKey={`pd/arrow/${index}`}
            x1={drawer.x + 102}
            y1={46}
            x2={drawer.x + 102}
            y2={76}
            stroke={searched ? tone : PALE}
            strokeWidth={searched ? 2.2 : 1.4}
            dashed={!searched}
          />
        );
      })}
      {DRAWER.map((drawer, index) => {
        const searched = leak || index === 0;
        const stroke = searched ? tone : PALE;
        return (
          <g key={drawer.label}>
            <T x={drawer.x + 102} y={92} fill={searched ? INK : PALE} weight={700}>
              {drawer.label}
            </T>
            <SketchRect seedKey={`pd/drawer/${index}`} x={drawer.x} y={104} w={204} h={152} rounded stroke={stroke} strokeWidth={searched ? 2.2 : 1.4} dashed={!searched} />
            {drawer.cards.map((card, slot) => {
              const y = 116 + slot * 46;
              return (
                <g key={card}>
                  <SketchRect seedKey={`pd/card/${index}/${slot}`} x={drawer.x + 12} y={y} w={180} h={38} rounded stroke={searched ? INK : PALE} strokeWidth={1.6} />
                  <T x={drawer.x + 102} y={y + 19} fill={searched ? INK : PALE}>
                    {card}
                  </T>
                </g>
              );
            })}
            <T x={drawer.x + 102} y={288} fill={MUTED}>
              {drawer.count}
            </T>
          </g>
        );
      })}
    </Svg>
  );
}
