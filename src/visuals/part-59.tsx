// Part 59's drawings: the counter (question, five handbook cards with their keyword scores, the kitchen)
// and the slip (the prompt: two rules, the context cards, the question).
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

type CardId = 'leave' | 'sick' | 'health' | 'travel' | 'wfh';

const LABEL: Record<CardId, string> = {
  leave: 'ลาพักร้อน',
  sick: 'ลาป่วย',
  health: 'ประกันสุขภาพ',
  travel: 'ค่าเดินทาง',
  wfh: 'ทำงานจากบ้าน',
};

/** The keyword score each card gets for the lesson's question, and for the paraphrase of watchout 59-026. */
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

const CARD_X = 168;
const CARD_W = 190;
const CARD_H = 30;
const CARD_Y = 34;
const CARD_STEP = 38;

export type CounterStep =
  | 'ask'
  | 'cards'
  | 'score'
  | 'grams'
  | 'space'
  | 'cut'
  | 'topk'
  | 'context'
  | 'unsorted'
  | 'paraphrase';
export type CounterMark = 'question' | 'normalize' | 'card1' | 'cut' | 'formula';

/** The counter: the question slip, five cards with their keyword scores, the kitchen and its plate. */
export function Counter({ step, highlight }: { step: CounterStep; highlight?: CounterMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');

  const paraphrase = step === 'paraphrase';
  const spaced = step === 'space';
  const order: CardId[] = paraphrase ? BY_PARAPHRASE : step === 'cut' || step === 'topk' || step === 'context' ? BY_SCORE : DOC_ORDER;
  const showCards = step !== 'ask';
  const showScores = step !== 'cards';
  const cut = step === 'cut' || step === 'topk' || step === 'context' || step === 'unsorted';
  const CUT_GAP = 12;
const cutY = CARD_Y + CARD_STEP + CARD_H + CUT_GAP / 2;
  const cutBad = step === 'unsorted';
  const question = paraphrase ? 'หยุดพักผ่อน' : 'ลาพักร้อน';

  const scoreOf = (id: CardId): string => {
    if (spaced) return '0.00';
    if (paraphrase) return SCORE[id].paraphrase.toFixed(2);
    return SCORE[id].ask.toFixed(2);
  };

  const plate =
    step === 'ask'
      ? { text: '6 วัน', colour: danger }
      : step === 'unsorted' || paraphrase
        ? { text: '?', colour: MUTED }
        : { text: '10 วัน', colour: ok };

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="เคาน์เตอร์: แผ่นคำถาม การ์ดห้าใบพร้อมคะแนน ครัว และจานคำตอบ"
      fontFamily="var(--rs-font)"
    >
      {/* the question slip */}
      <T x={12} y={18} anchor="start" weight={600}>
        คำถาม
      </T>
      <SketchRect
        seedKey="c/q"
        x={12}
        y={28}
        w={140}
        h={58}
        rounded
        stroke={highlight === 'question' || highlight === 'normalize' ? accent : INK}
        strokeWidth={highlight === 'question' || highlight === 'normalize' ? 2.6 : 1.7}
      />
      <T x={82} y={48}>
        {question}
      </T>
      <T x={82} y={70}>ได้กี่วัน</T>
      {highlight === 'normalize' ? (
        <T x={82} y={102} fill={accent} weight={600}>
          เก็บ \p{'{M}'}
        </T>
      ) : null}

      {/* the five cards */}
      {showCards
        ? order.map((id, index) => {
            const y = CARD_Y + CARD_STEP * index + (cut && index > 1 ? CUT_GAP : 0);
            const lit = highlight === 'card1' && id === 'leave';
            const dropped = (step === 'cut' || step === 'topk' || step === 'context') && index > 1;
            const badWinner = paraphrase && index === 0;
            const stroke = badWinner ? danger : lit || (highlight === 'cut' && cut && index < 2) ? accent : dropped ? MUTED : INK;
            const width = badWinner || lit ? 2.6 : 1.7;
            return (
              <g key={id}>
                <SketchRect
                  seedKey={`c/card/${index}`}
                  x={CARD_X}
                  y={y}
                  w={CARD_W}
                  h={CARD_H}
                  rounded
                  stroke={stroke}
                  strokeWidth={width}
                  dashed={dropped}
                />
                <T x={CARD_X + 10} y={y + CARD_H / 2} anchor="start" fill={dropped ? MUTED : INK}>
                  {LABEL[id]}
                </T>
                {showScores ? (
                  <T
                    x={CARD_X + CARD_W - 10}
                    y={y + CARD_H / 2}
                    anchor="end"
                    mono
                    weight={600}
                    fill={spaced ? danger : badWinner ? danger : dropped ? MUTED : lit ? accent : INK}
                  >
                    {lit ? '10/17' : scoreOf(id)}
                  </T>
                ) : null}
              </g>
            );
          })
        : null}

      {/* the cut line */}
      {cut ? (
        <T x={156} y={cutY} anchor="end" fill={cutBad ? danger : accent} weight={600}>
          k = 2
        </T>
      ) : null}
      {cut ? (
        <SketchLine
          seedKey="c/cut"
          x1={160}
          y1={cutY}
          x2={CARD_X + CARD_W}
          y2={cutY}
          stroke={cutBad ? danger : accent}
          strokeWidth={cutBad ? 2.6 : 2}
          dashed
        />
      ) : null}

      {/* arrows: question → cards, cards → kitchen */}
      {showCards ? (
        <SketchArrow seedKey="c/in" x1={154} y1={57} x2={CARD_X - 4} y2={57} stroke={MUTED} strokeWidth={1.5} />
      ) : (
        <SketchArrow seedKey="c/direct" x1={154} y1={57} x2={373} y2={57} stroke={MUTED} strokeWidth={1.5} />
      )}

      {/* the kitchen and its plate */}
      <SketchRect seedKey="c/kitchen" x={376} y={30} w={72} h={56} rounded stroke={INK} strokeWidth={1.7} />
      <T x={412} y={50} weight={600}>
        ครัว
      </T>
      <T x={412} y={72} fill={MUTED}>
        LLM
      </T>
      <SketchArrow seedKey="c/plate" x1={412} y1={88} x2={412} y2={104} stroke={MUTED} strokeWidth={1.5} />
      <SketchRect
        seedKey="c/answer"
        x={376}
        y={108}
        w={72}
        h={48}
        rounded
        stroke={plate.colour}
        strokeWidth={2}
      />
      <T x={412} y={132} fill={plate.colour} weight={600}>
        {plate.text}
      </T>

      {/* the band under the counter: what this slide's step says */}
      <Band step={step} highlight={highlight} accent={accent} danger={danger} shift={cut ? 14 : 0} />
    </svg>
  );
}

function Band({
  step,
  highlight,
  accent,
  danger,
  shift,
}: {
  step: CounterStep;
  highlight?: CounterMark;
  accent: string;
  danger: string;
  shift: number;
}) {
  const rows: { y: number; text: string; fill?: string; mono?: boolean }[] = [];
  const at = (y: number) => y + shift;
  if (step === 'ask') {
    rows.push({ y: at(240), text: 'ครัวเห็นแค่ข้อความในใบสั่ง', fill: MUTED });
    rows.push({ y: at(268), text: 'ไม่มีเอกสารแนบ → ตอบจากความรู้ทั่วไป', fill: MUTED });
  }
  if (step === 'cards') {
    if (highlight === 'question') {
      rows.push({ y: at(240), text: 'การ์ด 5 ใบ: ใบไหนตอบคำถามนี้', fill: MUTED });
      rows.push({ y: at(268), text: 'ยังตอบด้วยตาไม่ได้ — ต้องวัดด้วยคำ', fill: MUTED });
    } else {
      rows.push({ y: at(240), text: 'แนบการ์ดที่ตรงเข้าไปในใบสั่ง', fill: MUTED });
      rows.push({ y: at(268), text: 'ครัวจึงตอบจากคู่มือ ไม่ใช่จากความจำ', fill: MUTED });
    }
  }
  if (step === 'score') {
    rows.push({ y: at(240), text: 'คะแนนของแต่ละใบ (0–1)', fill: MUTED });
    rows.push({ y: at(282), text: '10 ÷ 17 = 0.59', fill: accent, mono: true });
  }
  if (step === 'grams') {
    rows.push({ y: at(238), text: 'bigram ของคำถาม: 17 คู่', fill: MUTED });
    rows.push({ y: at(264), text: 'ลา าพ พั ัก กร ร้ ้อ อน …', mono: true });
    if (highlight === 'normalize') {
      rows.push({ y: at(294), text: 'ถ้าไม่มี \\p{M}: ลาพกรอนไดกวน', fill: danger });
    } else if (highlight === 'card1') {
      rows.push({ y: at(294), text: 'การ์ดใบที่ 1 ตรง 10 คู่จาก 17', fill: accent });
    }
  }
  if (step === 'space') {
    rows.push({ y: at(238), text: 'token ของคำถาม: 1 ตัว', fill: danger });
    rows.push({ y: at(264), text: "'ลาพักร้อนได้กี่วัน'", fill: danger, mono: true });
    rows.push({ y: at(294), text: 'ทุกใบ 0.00 — เรียงแล้วไม่เลือกอะไร', fill: MUTED });
  }
  if (step === 'cut') {
    rows.push({
      y: at(238),
      text: highlight === 'cut' ? 'k = 2: ใบที่ 1–2 ไปต่อ · ที่เหลือถูกตัด' : 'k = 2: ใบที่ 1–2 ไปต่อ',
      fill: accent,
    });
    if (highlight === 'cut') {
      rows.push({ y: at(266), text: 'ใบลาป่วย 0.35 เกี่ยว แต่ไม่ติด k', fill: MUTED });
    }
  }
  if (step === 'topk') {
    rows.push({ y: at(238), text: '1 map: การ์ด + คะแนน' });
    rows.push({ y: at(266), text: '2 sort: มาก → น้อย' });
    rows.push({ y: at(294), text: '3 slice(0, 2): เอา 2 ใบแรก', fill: accent });
  }
  if (step === 'context') {
    rows.push({ y: at(246), text: 'context', fill: MUTED });
    rows.push({ y: at(270), text: '[1] ลาพักร้อน 10 วัน' });
    rows.push({ y: at(296), text: '[2] ทำงานจากบ้าน 2 วัน' });
  }
  if (step === 'unsorted') {
    rows.push({ y: at(238), text: 'ตัดก่อนเรียง → 0.59 + 0.35', fill: danger });
    rows.push({ y: at(266), text: 'สองใบแรกของไฟล์ ไม่ใช่สองใบที่สูงสุด', fill: MUTED });
  }
  if (step === 'paraphrase') {
    rows.push({ y: at(238), text: 'WFH 0.42 ชนะใบที่ตอบได้ 0.32', fill: danger });
    rows.push({ y: at(266), text: 'คำพ้องไม่แชร์คู่ตัวอักษรกับคำถาม', fill: MUTED });
  }
  return (
    <>
      {step === 'context' ? (
        <SketchRect seedKey="c/ctx" x={12} y={at(228)} w={436} h={88} rounded stroke={INK} strokeWidth={1.5} dashed />
      ) : null}
      {rows.map((row) => (
        <T key={`${row.y}-${row.text}`} x={230} y={row.y} fill={row.fill} mono={row.mono}>
          {row.text}
        </T>
      ))}
    </>
  );
}

export type SlipStep = 'rules' | 'context' | 'norules';
export type SlipMark = 'rule1' | 'rule2' | 'cards' | 'question';

/** The order slip: two rules, the two context cards, the question; the kitchen answers from it. */
export function Slip({ step, highlight }: { step: SlipStep; highlight?: SlipMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const showRules = step !== 'norules';
  const showContext = step !== 'rules';
  const bad = step === 'norules';
  const lit = (mark: SlipMark) => highlight === mark;
  const answers = bad ? '6 วัน' : '10 วัน';
  // the no-rules run attached the two cards that hold no answer, so the model had to fall back on memory
  const cardName = bad ? ['ประกันสุขภาพ', 'ค่าเดินทาง'] : ['ลาพักร้อน', 'ทำงานจากบ้าน'];
  const cardNote = bad ? ['120 วัน', '30 วัน'] : ['10 วัน · 15 วัน', '2 วัน/สัปดาห์'];
  const questionLine = bad ? 'ถาม: ตามกฎหมาย' : 'ถาม: ลาพักร้อนกี่วัน';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="ใบสั่งที่แนบการ์ดสองใบ พร้อมกฎใช้ข้อมูลนี้เท่านั้น แล้วครัวตอบ"
      fontFamily="var(--rs-font)"
    >
      <T x={8} y={18} anchor="start" weight={600}>
        การ์ดที่ค้นได้
      </T>
      <T x={275} y={18} weight={600}>
        ใบสั่ง
      </T>
      <T x={420} y={18} weight={600}>
        ครัว
      </T>

      {/* the two cards the search returned */}
      {[0, 1].map((index) => {
        const y = 34 + index * 76;
        return (
          <g key={index}>
            <SketchRect
              seedKey={`s/card/${index}`}
              x={8}
              y={y}
              w={162}
              h={64}
              rounded
              stroke={lit('cards') && showContext ? accent : INK}
              strokeWidth={lit('cards') && showContext ? 2.6 : 1.6}
            />
            {bad ? null : (
              <T x={20} y={y + 22} anchor="start" weight={600}>{`[${index + 1}]`}</T>
            )}
            <T x={bad ? 16 : 46} y={y + 22} anchor="start">
              {bad ? `[${index + 1}] ${cardName[index]}` : cardName[index]}
            </T>
            <T x={20} y={y + 46} anchor="start" fill={MUTED}>
              {cardNote[index]}
            </T>
          </g>
        );
      })}

      {/* the slip */}
      <SketchRect
        seedKey="s/slip"
        x={190}
        y={34}
        w={170}
        h={232}
        rounded
        stroke={bad ? danger : INK}
        strokeWidth={bad ? 2.6 : 1.8}
      />
      {showRules ? (
        <>
          <T
            x={196}
            y={58}
            anchor="start"
            fill={lit('rule1') ? accent : INK}
            weight={lit('rule1') ? 700 : undefined}
          >
            ใช้ข้อมูลนี้เท่านั้น
          </T>
          <T
            x={196}
            y={84}
            anchor="start"
            fill={lit('rule2') ? accent : INK}
            weight={lit('rule2') ? 700 : undefined}
          >
            ไม่พบ→บอกว่าไม่พบ
          </T>
        </>
      ) : (
        <>
          <T x={200} y={58} anchor="start" fill={danger}>
            ไม่มีกฎ
          </T>
        </>
      )}
      <SketchLine seedKey="s/sep" x1={198} y1={112} x2={352} y2={112} stroke={MUTED} strokeWidth={1.2} dashed />

      {showContext ? (
        <>
          <T x={200} y={130} anchor="start" fill={lit('cards') ? accent : INK}>
            {`[1] ${cardName[0]}`}
          </T>
          <T x={200} y={152} anchor="start" fill={MUTED}>
            {cardNote[0]}
          </T>
          <T x={200} y={180} anchor="start" fill={lit('cards') ? accent : INK}>
            {`[2] ${cardName[1]}`}
          </T>
          <T x={200} y={202} anchor="start" fill={MUTED}>
            {cardNote[1]}
          </T>
          <T
            x={200}
            y={236}
            anchor="start"
            fill={lit('question') ? accent : INK}
            weight={lit('question') ? 700 : undefined}
          >
            {questionLine}
          </T>
        </>
      ) : (
        <>
          <SketchLine seedKey="s/ctx1" x1={200} y1={136} x2={350} y2={136} stroke={MUTED} strokeWidth={1.2} dashed />
          <SketchLine seedKey="s/ctx2" x1={200} y1={186} x2={350} y2={186} stroke={MUTED} strokeWidth={1.2} dashed />
          <SketchLine seedKey="s/q" x1={200} y1={236} x2={350} y2={236} stroke={MUTED} strokeWidth={1.2} dashed />
        </>
      )}

      {/* cards into the slip, slip into the kitchen */}
      <SketchArrow seedKey="s/in1" x1={172} y1={66} x2={188} y2={66} stroke={MUTED} strokeWidth={1.5} />
      <SketchArrow seedKey="s/in2" x1={172} y1={142} x2={188} y2={142} stroke={MUTED} strokeWidth={1.5} />
      <SketchArrow seedKey="s/to-llm" x1={362} y1={150} x2={386} y2={150} stroke={bad ? danger : MUTED} strokeWidth={1.6} />

      <SketchRect seedKey="s/kitchen" x={388} y={116} w={64} h={68} rounded stroke={bad ? danger : INK} strokeWidth={1.7} />
      <T x={420} y={140} weight={600}>
        ครัว
      </T>
      <T x={420} y={162} fill={MUTED}>
        LLM
      </T>

      <SketchArrow seedKey="s/plate" x1={420} y1={188} x2={420} y2={206} stroke={MUTED} strokeWidth={1.5} />
      <SketchRect seedKey="s/answer" x={384} y={210} w={72} h={46} rounded stroke={bad ? danger : ok} strokeWidth={2} />
      <T x={420} y={233} fill={bad ? danger : ok} weight={600}>
        {answers}
      </T>
      <T x={230} y={300} fill={bad ? danger : MUTED}>
        {bad ? 'ความรู้ตัวเอง ไม่ใช่คู่มือ' : showContext ? 'ตอบจากการ์ด [1] เท่านั้น' : 'ครัวเห็นแค่ที่อยู่ในใบสั่ง'}
      </T>
    </svg>
  );
}

/** The pieces of one thing, stacked in the order they are pasted: the "ต่อไป" intro slides' picture. */
export function Pieces({ steps, highlight }: { steps: string[]; highlight?: number }) {
  const W = 400;
  const BOX = 46;
  const GAP = 24;
  const H = 24 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((step, index) => {
        const y = 12 + index * (BOX + GAP);
        const lit = highlight === index;
        return (
          <g key={step}>
            <SketchRect
              seedKey={`pc/${index}`}
              x={30}
              y={y}
              w={W - 60}
              h={BOX}
              rounded
              stroke={lit ? accent : INK}
              strokeWidth={lit ? 2.8 : 1.6}
            />
            <T x={W / 2} y={y + BOX / 2} size={18} weight={lit ? 600 : undefined}>
              {step}
            </T>
            {index < steps.length - 1 ? (
              <SketchArrow
                seedKey={`pc/a/${index}`}
                x1={W / 2}
                y1={y + BOX + 3}
                x2={W / 2}
                y2={y + BOX + GAP - 3}
                stroke={INK}
                strokeWidth={1.8}
              />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
