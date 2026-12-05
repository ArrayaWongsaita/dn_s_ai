// Part 58's drawings: the card index with coloured labels (FilterDesk) and the three kinds of
// non-vector column on one card (CardColumns).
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

type Card = { source: string; category: string; line1: string; line2: string; pass: boolean };

const CARDS: Card[] = [
  { source: 'hr', category: 'leave', line1: 'ลาพักร้อน', line2: '10 วัน/ปี', pass: true },
  { source: 'hr', category: 'leave', line1: 'ลาป่วย', line2: 'แจ้งหัวหน้า', pass: true },
  { source: 'finance', category: 'expense', line1: 'เบิกเดินทาง', line2: '30 วัน', pass: false },
  { source: 'hr', category: 'benefit', line1: 'ประกัน', line2: 'สุขภาพ', pass: false },
];

const CARD_X = [8, 124, 240, 356];
const CARD_W = 108;

export type FilterStep = 'search' | 'sieve' | 'filter' | 'result' | 'ceiling';

/** The answer cards on the counter, the label sieve, and the k slots below. */
export function FilterDesk({ step, highlight }: { step: FilterStep; highlight?: 'label' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const muted = '#b9b4aa';
  const sieve = step === 'sieve' || step === 'filter' || step === 'result' || step === 'ceiling';
  const results = step === 'search' ? ['0.3873 leave', '0.5443 leave', '0.5859 expense'] : step === 'ceiling' ? ['0.3873 leave', '0.5443 leave', ''] : ['0.3873 leave', '0.5443 leave'];
  const ceiling = step === 'ceiling';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 480 300"
      role="img"
      aria-label="การ์ด 4 ใบมีป้าย hr/finance และ leave/expense/benefit, ตะแกรง category = leave, ผลลัพธ์ k ใบ"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="f/q" x={8} y={8} w={238} h={step === 'filter' ? 62 : 54} rounded stroke={INK} />
      <T x={20} y={step === 'filter' ? 22 : 32} anchor="start" weight={600}>
        ถาม: ลาพักร้อนกี่วัน
      </T>
      {step === 'filter' ? (
        <T x={20} y={50} anchor="start" mono size={18} fill={accent} weight={700}>
          AND category = ?
        </T>
      ) : null}

      {CARDS.map((card, index) => {
        const x = CARD_X[index]!;
        const lit = highlight === 'label' && card.pass;
        const blocked = sieve && !card.pass;
        const stroke = blocked ? danger : lit ? accent : INK;
        return (
          <g key={card.source + card.category}>
            <SketchRect
              seedKey={`f/card/${index}`}
              x={x}
              y={84}
              w={CARD_W}
              h={104}
              rounded
              stroke={stroke}
              strokeWidth={lit || blocked ? 2.6 : 1.6}
              dashed={blocked}
            />
            <T x={x + 10} y={100} anchor="start" size={15} fill={lit ? accent : INK} weight={700}>
              {card.source}
            </T>
            <T x={x + 10} y={120} anchor="start" size={15} fill={lit ? accent : blocked ? danger : INK} weight={700}>
              {card.category}
            </T>
            <T x={x + CARD_W / 2} y={147} size={17} fill={blocked ? danger : INK}>
              {card.line1}
            </T>
            <T x={x + CARD_W / 2} y={172} size={17} fill={blocked ? danger : INK}>
              {card.line2}
            </T>
          </g>
        );
      })}

      {sieve ? (
        <>
          <SketchRect
            seedKey="f/sieve"
            x={30}
            y={196}
            w={300}
            h={34}
            rounded
            dashed
            stroke={step === 'filter' || highlight === 'label' ? accent : INK}
            strokeWidth={step === 'filter' || highlight === 'label' ? 2.6 : 1.8}
          />
          <T x={180} y={213} mono weight={700} fill={step === 'filter' || highlight === 'label' ? accent : INK}>
            category = leave
          </T>
          <SketchArrow seedKey="f/down/1" x1={62} y1={180} x2={62} y2={196} stroke={ok} strokeWidth={2.2} />
          <SketchArrow seedKey="f/down/2" x1={178} y1={180} x2={178} y2={196} stroke={ok} strokeWidth={2.2} />
          <SketchArrow seedKey="f/down/3" x1={294} y1={180} x2={294} y2={196} stroke={muted} strokeWidth={1.6} dashed />
          <SketchArrow seedKey="f/down/4" x1={410} y1={180} x2={410} y2={196} stroke={muted} strokeWidth={1.6} dashed />
          <SketchArrow seedKey="f/out" x1={180} y1={230} x2={180} y2={252} stroke={INK} strokeWidth={1.8} />
        </>
      ) : (
        <SketchArrow seedKey="f/to-results" x1={240} y1={186} x2={240} y2={246} stroke={MUTED} strokeWidth={1.6} dashed />
      )}

      {results.map((label, index) => {
        const x = 8 + index * 156;
        const expense = label.includes('expense');
        const empty = ceiling && index === 2;
        return (
          <g key={index}>
            <SketchRect
              seedKey={`f/res/${index}`}
              x={x}
              y={240}
              w={148}
              h={54}
              rounded
              dashed={empty}
              stroke={empty ? MUTED : expense ? danger : ok}
              strokeWidth={expense || empty ? 1.6 : 2}
            />
            {empty ? (
              <T x={x + 74} y={270} fill={MUTED}>
                ว่าง
              </T>
            ) : (
              <>
                <T x={x + 74} y={258} mono size={18} fill={expense ? danger : INK}>
                  {label.split(' ')[0]}
                </T>
                <T x={x + 74} y={284} size={18} fill={expense ? danger : INK}>
                  {label.split(' ')[1]}
                </T>
              </>
            )}
          </g>
        );
      })}
      {ceiling ? (
        <T x={470} y={228} anchor="end" size={18} fill={MUTED} weight={600}>
          k = 3
        </T>
      ) : null}
      {step === 'search' ? (
        <T x={472} y={226} anchor="end" size={18} fill={danger} weight={600}>
          ไม่กรอง: finance ปน
        </T>
      ) : null}
    </svg>
  );
}

export type ColumnMark = 'metadata' | 'aux' | 'partition' | 'missing';

/** One card seen in section: the coloured label, the attached text, and the per-customer drawer. */
export function CardColumns({ highlight, danger = false, note, badge }: { highlight?: ColumnMark; danger?: boolean; note?: string; badge?: string }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const metaOn = highlight === 'metadata';
  const auxOn = highlight === 'aux';
  const partOn = highlight === 'partition';
  const missing = highlight === 'missing';
  const metaStroke = missing ? red : metaOn ? (danger ? red : accent) : INK;
  const auxStroke = auxOn ? (danger ? red : accent) : INK;
  const partStroke = partOn ? (danger ? red : accent) : INK;

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 480 300"
      role="img"
      aria-label="การ์ดหนึ่งใบมีป้าย metadata, ข้อความแนบ +text และช่องแยกต่อลูกค้า"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="c/card" x={10} y={50} w={270} h={230} rounded stroke={INK} strokeWidth={1.8} />
      <T x={24} y={64} anchor="start" weight={700} fill={metaOn ? metaStroke : INK}>
        metadata
      </T>

      <SketchRect
        seedKey="c/chip/source"
        x={22}
        y={78}
        w={108}
        h={52}
        rounded
        stroke={metaStroke}
        strokeWidth={metaOn || missing ? 2.8 : 1.6}
        dashed={missing}
        fill={metaOn ? metaStroke : undefined}
      />
      <T x={32} y={92} anchor="start" size={15}>
        source
      </T>
      <T x={32} y={114} anchor="start" size={16} weight={600}>
        hr
      </T>
      <SketchRect
        seedKey="c/chip/cat"
        x={138}
        y={78}
        w={108}
        h={52}
        rounded
        stroke={metaStroke}
        strokeWidth={metaOn || missing ? 2.8 : 1.6}
        dashed={missing}
        fill={metaOn ? metaStroke : undefined}
      />
      <T x={148} y={92} anchor="start" size={15}>
        category
      </T>
      <T x={148} y={114} anchor="start" size={16} weight={600} fill={missing ? red : INK}>
        {missing ? '?' : 'leave'}
      </T>

      <T x={24} y={148} anchor="start" weight={600}>
        ลาพักร้อน
      </T>
      <T x={24} y={174} anchor="start">
        10 วันต่อปี
      </T>
      <T x={24} y={198} anchor="start" fill={MUTED}>
        vector 1024
      </T>

      <SketchRect
        seedKey="c/aux"
        x={22}
        y={212}
        w={246}
        h={52}
        rounded
        stroke={auxStroke}
        strokeWidth={auxOn ? 2.8 : 1.6}
        fill={auxOn ? auxStroke : undefined}
        dashed={!auxOn}
      />
      <T x={32} y={230} anchor="start" weight={700}>
        +text · ข้อความแนบ
      </T>
      <T x={32} y={252} anchor="start">
        อ่านใน SELECT
      </T>

      {note ? (
        <T x={300} y={42} anchor="start" size={18} fill={MUTED} weight={600}>
          {note}
        </T>
      ) : null}
      <T x={300} y={62} anchor="start" weight={700} fill={partOn ? partStroke : INK}>
        partition key
      </T>
      <SketchRect
        seedKey="c/part/1"
        x={300}
        y={76}
        w={170}
        h={88}
        rounded
        stroke={partStroke}
        strokeWidth={partOn ? 2.8 : 1.6}
        fill={partOn ? partStroke : undefined}
      />
      <T x={312} y={98} anchor="start" weight={700}>
        ช่อง user 1
      </T>
      <T x={312} y={124} anchor="start">
        2 การ์ด
      </T>
      <SketchRect seedKey="c/part/1a" x={312} y={138} w={146} h={16} rounded stroke={INK} strokeWidth={1.2} />
      <SketchRect
        seedKey="c/part/2"
        x={300}
        y={176}
        w={170}
        h={88}
        rounded
        stroke={partStroke}
        strokeWidth={partOn ? 2.8 : 1.6}
        fill={partOn ? partStroke : undefined}
      />
      <T x={312} y={198} anchor="start" weight={700}>
        ช่อง user 2
      </T>
      <T x={312} y={224} anchor="start">
        3 การ์ด
      </T>
      <SketchRect seedKey="c/part/2a" x={312} y={238} w={146} h={16} rounded stroke={INK} strokeWidth={1.2} />

      {metaOn ? (
        <T x={268} y={62} anchor="end" size={18} weight={700} fill={danger ? red : accent}>
          {danger ? 'LIKE ✗' : 'WHERE ✓'}
        </T>
      ) : null}
      {partOn ? (
        <T x={384} y={284} size={18} weight={700} fill={danger ? red : accent}>
          {danger ? 'เปิดทุกช่อง' : 'user_id = ?'}
        </T>
      ) : null}
      {badge ? (
        <T x={24} y={292} anchor="start" size={18} weight={700} fill={accent}>
          {badge}
        </T>
      ) : null}
    </svg>
  );
}
