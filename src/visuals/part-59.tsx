// Part 59's drawings. One picture per idea:
//   Ask    — the question reaches the kitchen, with or without the cards;
//   Choice — the five policy cards and the keyword score each one gets;
//   Pairs  — the question cut into bigrams, and the ones a card shares;
//   Slip   — the two cards and the prompt that carries them to the kitchen.
// Every number is the one the lesson and the probes printed (2026-12-04).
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
      fontFamily={mono ? 'var(--rs-mono, monospace)' : 'var(--rs-font)'}
    >
      {children}
    </text>
  );
}

/** The question reaches the kitchen directly, or through the cards and the slip. */
export function Ask({ step }: { step: 'direct' | 'rag' }) {
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const rag = step === 'rag';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label={rag ? 'คำถามผ่านการ์ดและใบสั่งไปถึงครัว แล้วได้คำตอบจากคู่มือ' : 'คำถามถึงครัวตรง ๆ แล้วได้คำตอบจากความรู้ทั่วไป'}
      fontFamily="var(--rs-font)"
    >
      <T x={8} y={8} anchor="start" fill={MUTED} weight={600}>
        คำถาม
      </T>
      <SketchRect seedKey="a/q" x={8} y={16} w={152} h={64} rounded stroke={INK} strokeWidth={1.8} />
      <T x={84} y={40} size={17}>
        ลาพักร้อน
      </T>
      <T x={84} y={68} size={17}>
        ได้กี่วัน
      </T>

      {rag ? (
        <>
          <T x={176} y={8} anchor="start" fill={MUTED} weight={600}>
            การ์ด
          </T>
          {[0, 1, 2, 3, 4].map((index) => (
            <SketchRect
              key={index}
              seedKey={`a/card/${index}`}
              x={176 + index * 3}
              y={16 + index * 3}
              w={90}
              h={104}
              rounded
              stroke={INK}
              strokeWidth={1.5}
            />
          ))}
          <T x={233} y={80} weight={600}>
            5 ใบ
          </T>
          <T x={288} y={8} anchor="start" fill={MUTED} weight={600}>
            ใบสั่ง
          </T>
          <SketchRect seedKey="a/slip" x={288} y={16} w={88} h={130} rounded stroke={INK} strokeWidth={1.8} />
          <T x={294} y={38} anchor="start">
            กฎ 2 ข้อ
          </T>
          <SketchLine seedKey="a/rule1" x1={294} y1={56} x2={370} y2={56} stroke={MUTED} strokeWidth={1.4} dashed />
          <SketchLine seedKey="a/rule2" x1={294} y1={74} x2={370} y2={74} stroke={MUTED} strokeWidth={1.4} dashed />
          <T x={294} y={100} anchor="start">
            [1] [2]
          </T>
          <T x={294} y={126} anchor="start">
            คำถาม
          </T>
          <SketchArrow seedKey="a/a1" x1={160} y1={48} x2={176} y2={48} stroke={MUTED} strokeWidth={1.5} />
          <SketchArrow seedKey="a/a2" x1={278} y1={68} x2={288} y2={68} stroke={MUTED} strokeWidth={1.5} />
          <SketchArrow seedKey="a/a3" x1={376} y1={68} x2={392} y2={68} stroke={MUTED} strokeWidth={1.5} />
        </>
      ) : (
        <SketchArrow seedKey="a/direct" x1={160} y1={48} x2={392} y2={48} stroke={MUTED} strokeWidth={1.6} />
      )}

      <SketchRect seedKey="a/kitchen" x={392} y={24} w={60} h={64} rounded stroke={INK} strokeWidth={1.7} />
      <T x={422} y={48} weight={600}>
        ครัว
      </T>
      <T x={422} y={70} fill={MUTED} mono>
        LLM
      </T>

      <SketchArrow seedKey="a/plate" x1={422} y1={88} x2={422} y2={112} stroke={MUTED} strokeWidth={1.5} />
      <SketchRect seedKey="a/answer" x={386} y={112} w={72} h={48} rounded stroke={rag ? ok : danger} strokeWidth={2} />
      <T x={422} y={136} size={18} weight={700} fill={rag ? ok : danger}>
        {rag ? '10 วัน' : '6 วัน'}
      </T>
      <T x={422} y={178} fill={MUTED}>
        {rag ? 'จากคู่มือ' : 'จากความจำ'}
      </T>
      <T x={84} y={112} fill={MUTED}>
        {rag ? 'แนบการ์ด + กฎ' : 'ไม่มีเอกสารแนบ'}
      </T>
    </svg>
  );
}

type CardId = 'leave' | 'sick' | 'health' | 'travel' | 'wfh';

const LABEL: Record<CardId, string> = {
  leave: 'ลาพักร้อน',
  sick: 'ลาป่วย',
  health: 'ประกันสุขภาพ',
  travel: 'ค่าเดินทาง',
  wfh: 'ทำงานจากบ้าน',
};

/** The keyword score of each card for the lesson's question and for the paraphrase on 59-021. */
const SCORE: Record<CardId, { ask: number; paraphrase: number }> = {
  leave: { ask: 0.59, paraphrase: 0.32 },
  sick: { ask: 0.35, paraphrase: 0.26 },
  health: { ask: 0.24, paraphrase: 0.21 },
  travel: { ask: 0.24, paraphrase: 0.16 },
  wfh: { ask: 0.41, paraphrase: 0.42 },
};

const DOC_ORDER: CardId[] = ['leave', 'sick', 'health', 'travel', 'wfh'];
const BY_SCORE: CardId[] = ['leave', 'wfh', 'sick', 'health', 'travel'];
const BY_PARAPHRASE: CardId[] = ['wfh', 'leave', 'sick', 'health', 'travel'];

const CARD_X = 216;
const CARD_W = 232;
const CARD_H = 34;
const CARD_Y = 8;
const CARD_STEP = 40;
const CUT_Y = CARD_Y + CARD_STEP + CARD_H + 3;

export type ChoiceStep = 'cards' | 'sorted' | 'cut' | 'space' | 'unsorted' | 'paraphrase';

/** The five cards on the counter: their keyword scores, their order, and the line k cuts it. */
export function Choice({ step }: { step: ChoiceStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');

  const paraphrase = step === 'paraphrase';
  const spaced = step === 'space';
  const order: CardId[] =
    paraphrase
      ? BY_PARAPHRASE
      : step === 'unsorted' || spaced || step === 'cards'
        ? DOC_ORDER
        : BY_SCORE;
  const showScores = step !== 'cards';
  const cut = step === 'cut' || step === 'unsorted';
  const cutBad = step === 'unsorted';
  const question = paraphrase ? 'หยุดพักผ่อน' : 'ลาพักร้อน';

  const scoreOf = (id: CardId): string => {
    if (spaced) return '0.00';
    return (paraphrase ? SCORE[id].paraphrase : SCORE[id].ask).toFixed(2);
  };

  const note =
    step === 'cards'
      ? 'ยังไม่จัดอันดับ'
      : step === 'sorted'
        ? 'เรียงตามคะแนน'
        : step === 'cut'
          ? '2 ใบแรก'
          : step === 'space'
            ? 'ทุกใบ 0.00'
            : step === 'unsorted'
              ? 'ตัดก่อนเรียง'
              : 'WFH นำ';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="การ์ดนโยบายห้าใบพร้อมคะแนนจาก bigram และเส้นแบ่งสองใบแรก"
      fontFamily="var(--rs-font)"
    >
      <T x={8} y={8} anchor="start" fill={MUTED} weight={600}>
        คำถาม
      </T>
      <SketchRect seedKey="c/q" x={8} y={16} w={188} h={64} rounded stroke={INK} strokeWidth={1.8} />
      <T x={102} y={40} size={17}>
        {question}
      </T>
      <T x={102} y={68} size={17}>
        ได้กี่วัน
      </T>
      {spaced ? (
        <T x={102} y={98} fill={danger} weight={600}>
          1 token
        </T>
      ) : null}

      {order.map((id, index) => {
        const y = CARD_Y + CARD_STEP * index;
        const wrongWinner = paraphrase && index === 0;
        const rightCard = paraphrase && id === 'leave';
        const stroke = wrongWinner ? danger : rightCard ? accent : INK;
        const width = wrongWinner || rightCard ? 2.3 : 1.7;
        return (
          <g key={id}>
            <SketchRect seedKey={`c/card/${index}`} x={CARD_X} y={y} w={CARD_W} h={CARD_H} rounded stroke={stroke} strokeWidth={width} />
            <T x={CARD_X + 10} y={y + CARD_H / 2} anchor="start" fill={wrongWinner ? danger : INK} weight={wrongWinner || rightCard ? 600 : undefined}>
              {LABEL[id]}
            </T>
            {showScores ? (
              <T
                x={CARD_X + CARD_W - 10}
                y={y + CARD_H / 2}
                anchor="end"
                mono
                weight={600}
                fill={spaced || wrongWinner ? danger : rightCard ? accent : INK}
              >
                {scoreOf(id)}
              </T>
            ) : null}
          </g>
        );
      })}

      {cut ? (
        <>
          <T x={206} y={CUT_Y} anchor="end" fill={cutBad ? danger : accent} weight={700}>
            k = 2
          </T>
          <SketchLine seedKey="c/cut" x1={210} y1={CUT_Y} x2={CARD_X + CARD_W} y2={CUT_Y} stroke={cutBad ? danger : accent} strokeWidth={2.2} dashed />
        </>
      ) : null}

      <T x={230} y={252} size={17} fill={cutBad || paraphrase || spaced ? danger : step === 'cut' ? accent : MUTED} weight={step === 'cut' ? 600 : undefined}>
        {note}
      </T>
    </svg>
  );
}

/** The question's 17 bigrams; `match` lights the 10 that card 1 shares. */
export function Pairs({ step }: { step: 'bigrams' | 'match' }) {
  const accent = roleColour('accent');
  const grams = ['ลา', 'าพ', 'พั', 'ัก', 'กร', 'ร้', '้อ', 'อน', 'นไ', 'ได', 'ด้', '้ก', 'กี', 'ี่', '่ว', 'วั', 'ัน'];
  const shared = new Set([0, 1, 2, 3, 4, 5, 6, 7, 15, 16]);

  const rows = [grams.slice(0, 6), grams.slice(6, 12), grams.slice(12)];
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="bigram ของคำถาม 17 คู่ และคู่ที่การ์ดใบที่หนึ่งมีร่วม"
      fontFamily="var(--rs-font)"
    >
      <T x={8} y={8} anchor="start" fill={MUTED} weight={600}>
        คำถาม
      </T>
      <SketchRect seedKey="p/q" x={8} y={16} w={190} h={64} rounded stroke={INK} strokeWidth={1.8} />
      <T x={103} y={40} size={17}>
        ลาพักร้อน
      </T>
      <T x={103} y={68} size={17}>
        ได้กี่วัน
      </T>

      {rows.map((row, rowIndex) => {
        const gap = 6;
        const width = 62;
        const total = row.length * width + (row.length - 1) * gap;
        const start = (460 - total) / 2;
        return row.map((gram, columnIndex) => {
          const index = rowIndex * 6 + columnIndex;
          const lit = step === 'match' && shared.has(index);
          const off = step === 'match' && !lit;
          return (
            <g key={`${gram}-${index}`}>
              <SketchRect
                seedKey={`p/gram/${index}`}
                x={start + columnIndex * (width + gap)}
                y={92 + rowIndex * 38}
                w={width}
                h={32}
                rounded
                stroke={lit ? accent : off ? MUTED : INK}
                strokeWidth={lit ? 2.4 : 1.5}
                fill={lit ? accent : undefined}
              />
              <T
                x={start + columnIndex * (width + gap) + width / 2}
                y={92 + rowIndex * 38 + 16}
                size={18}
                fill={lit ? accent : off ? MUTED : INK}
                weight={lit ? 700 : undefined}
              >
                {gram}
              </T>
            </g>
          );
        });
      })}

      {step === 'bigrams' ? (
        <T x={230} y={238} size={18} weight={600}>
          18 ตัว → 17 คู่
        </T>
      ) : (
        <>
          <T x={230} y={222} fill={MUTED}>
            การ์ดใบที่ 1
          </T>
          <T x={230} y={258} size={28} mono weight={700} fill={accent}>
            10/17
          </T>
        </>
      )}
    </svg>
  );
}

type SlipStep = 'cards' | 'context' | 'norules';
export type SlipMark = 'rule1' | 'rule2' | 'cards' | 'question';

/** The order slip: two rules, the two context cards, the question; the kitchen answers from it. */
export function Slip({ step, highlight }: { step: SlipStep; highlight?: SlipMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const bad = step === 'norules';
  const showRules = step !== 'cards' && !bad;
  const showContext = step === 'context' || bad;
  const lit = (mark: SlipMark) => highlight === mark;
  const answers = bad ? '6 วัน' : step === 'cards' ? '?' : '10 วัน';
  const cardName = bad ? ['ประกันสุขภาพ', 'ค่าเดินทาง'] : ['ลาพักร้อน', 'ทำงานจากบ้าน'];
  const cardNote = bad ? ['120 วัน', '30 วัน'] : ['10 วัน · 15 วัน', '2 วัน/สัปดาห์'];
  const questionLine = bad ? 'ถาม: ตามกฎหมาย' : 'ถาม: ลาพักร้อนกี่วัน';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="การ์ดสองใบถูกใส่ในใบสั่งพร้อมกฎสองข้อ แล้วครัวตอบ"
      fontFamily="var(--rs-font)"
    >
      <T x={8} y={14} anchor="start" weight={600}>
        การ์ดที่ค้นได้
      </T>
      <T x={275} y={14} weight={600}>
        ใบสั่ง
      </T>
      <T x={420} y={14} weight={600}>
        ครัว
      </T>

      {[0, 1].map((index) => {
        const y = 28 + index * 72;
        return (
          <g key={index}>
            <SketchRect
              seedKey={`s/card/${index}`}
              x={8}
              y={y}
              w={160}
              h={62}
              rounded
              stroke={lit('cards') && showContext ? accent : INK}
              strokeWidth={lit('cards') && showContext ? 2.5 : 1.6}
            />
            <T x={20} y={y + 22} anchor="start" weight={600}>
              {`[${index + 1}]`}
            </T>
            <T x={48} y={y + 22} anchor="start">
              {cardName[index]}
            </T>
            <T x={20} y={y + 46} anchor="start" fill={MUTED}>
              {cardNote[index]}
            </T>
          </g>
        );
      })}

      <SketchRect seedKey="s/slip" x={186} y={28} w={178} h={232} rounded stroke={bad ? danger : INK} strokeWidth={bad ? 2.4 : 1.8} />

      {bad ? (
        <T x={194} y={56} anchor="start" fill={danger} weight={700}>
          ไม่มีกฎ
        </T>
      ) : showRules ? (
        <>
          <T x={194} y={48} anchor="start" fill={lit('rule1') ? accent : INK} weight={lit('rule1') ? 700 : undefined}>
            ใช้ข้อมูลนี้เท่านั้น
          </T>
          <T x={194} y={74} anchor="start" fill={lit('rule2') ? accent : INK} weight={lit('rule2') ? 700 : undefined}>
            ไม่พบ → บอกว่าไม่พบ
          </T>
        </>
      ) : null}

      <SketchLine seedKey="s/sep" x1={194} y1={90} x2={356} y2={90} stroke={MUTED} strokeWidth={1.2} dashed />

      {showContext ? (
        <>
          <T x={194} y={110} anchor="start" fill={lit('cards') ? accent : INK}>
            {`[1] ${cardName[0]}`}
          </T>
          <T x={194} y={136} anchor="start" fill={lit('cards') ? accent : MUTED}>
            {cardNote[0]}
          </T>
          <T x={194} y={162} anchor="start" fill={lit('cards') ? accent : INK}>
            {`[2] ${cardName[1]}`}
          </T>
          <T x={194} y={188} anchor="start" fill={lit('cards') ? accent : MUTED}>
            {cardNote[1]}
          </T>
          <T x={194} y={218} anchor="start" fill={lit('question') ? accent : INK} weight={lit('question') ? 700 : undefined}>
            {questionLine}
          </T>
        </>
      ) : (
        <>
          <T x={194} y={120} anchor="start" fill={MUTED}>
            ยังว่าง
          </T>
          <SketchLine seedKey="s/ctx1" x1={194} y1={140} x2={356} y2={140} stroke={MUTED} strokeWidth={1.2} dashed />
          <SketchLine seedKey="s/ctx2" x1={194} y1={166} x2={356} y2={166} stroke={MUTED} strokeWidth={1.2} dashed />
        </>
      )}

      <SketchArrow seedKey="s/in1" x1={168} y1={59} x2={184} y2={59} stroke={MUTED} strokeWidth={1.5} />
      <SketchArrow seedKey="s/in2" x1={168} y1={131} x2={184} y2={131} stroke={MUTED} strokeWidth={1.5} />
      <SketchArrow seedKey="s/to-llm" x1={364} y1={150} x2={386} y2={150} stroke={bad ? danger : MUTED} strokeWidth={1.6} />

      <SketchRect seedKey="s/kitchen" x={388} y={118} w={64} h={64} rounded stroke={bad ? danger : INK} strokeWidth={1.7} />
      <T x={420} y={142} weight={600}>
        ครัว
      </T>
      <T x={420} y={164} fill={MUTED} mono>
        LLM
      </T>

      <SketchArrow seedKey="s/plate" x1={420} y1={182} x2={420} y2={206} stroke={MUTED} strokeWidth={1.5} />
      <SketchRect seedKey="s/answer" x={384} y={206} w={72} h={48} rounded stroke={bad ? danger : step === 'cards' ? MUTED : ok} strokeWidth={2} />
      <T x={420} y={230} size={18} weight={700} fill={bad ? danger : step === 'cards' ? MUTED : ok}>
        {answers}
      </T>
      <T x={230} y={296} fill={bad ? danger : MUTED}>
        {bad ? 'ความรู้ตัวเอง' : showContext ? 'การ์ด [1] เท่านั้น' : null}
      </T>
    </svg>
  );
}
