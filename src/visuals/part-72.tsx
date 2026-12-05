// Part 72's drawings: the two rounds of ranking (first stage, window, reranker, cut), the slip that
// goes to the reranker and the order that comes back, and the score scale that is not a percentage.
// Every id, score and order is one the lesson and the probes really printed (2026-12-04).
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchRect, roleColour } from '../components';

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
      fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}
    >
      {children}
    </text>
  );
}

/** Steps stacked top to bottom (four boxes across are too small on a phone), each joined to the next. */
export function Stack({ steps, highlight }: { steps: string[]; highlight?: number }) {
  const W = 380;
  const BOX = 42;
  const GAP = 22;
  const H = 12 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((step, index) => {
        const y = 6 + index * (BOX + GAP);
        const lit = highlight === index;
        return (
          <g key={step}>
            <SketchRect seedKey={`p72s/${index}`} x={32} y={y} w={W - 64} h={BOX} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.8 : 1.6} fill={lit ? accent : undefined} />
            <T x={W / 2} y={y + BOX / 2} weight={lit ? 600 : undefined}>
              {step}
            </T>
            {index < steps.length - 1 ? (
              <SketchArrow seedKey={`p72s/a/${index}`} x1={W / 2} y1={y + BOX + 2} x2={W / 2} y2={y + BOX + GAP - 2} stroke={INK} strokeWidth={1.8} />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}

export type DeskStep = 'stage1' | 'stage2' | 'window' | 'cut' | 'undo';
export type DeskMark = 'stage1' | 'retriever' | 'window' | 'reranker' | 'bracket' | 'wrong-top1';

const CARD_ROWS = ['[7] 0.526', '[5] 0.421', '[1] 0.316', '[2] 0.263'];
const RANK_ROWS = ['[1]', '[7]', '[2]'];

/**
 * The topic's picture: the corpus and the first-stage search with its scores, then the reranker and
 * the order it hands back, then the two cards that go to the model. `step` adds one band at a time.
 */
export function RerankDesk({ step, highlight, clock }: { step: DeskStep; highlight?: DeskMark; clock?: string }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const secondary = roleColour('secondary');
  const showSecond = step === 'stage2' || step === 'cut' || step === 'undo';
  const narrow = step === 'window';
  const undo = step === 'undo';
  const lit = (mark: DeskMark) => highlight === mark;
  const rows = narrow ? CARD_ROWS.slice(0, 2) : CARD_ROWS;
  const shownRank = step === 'cut' ? RANK_ROWS.slice(0, 2) : undo ? CARD_ROWS.slice(0, 2) : RANK_ROWS;

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 470 340"
      role="img"
      aria-label="คลังการ์ด 7 ใบ → ตัวค้นรอบแรกได้การ์ดพร้อมคะแนน → reranker อ่านคำถามกับการ์ดแล้วเรียงใหม่ → ตัด 2 ใบแรกให้ครัวตอบ"
      fontFamily="var(--rs-font)"
    >
      {/* the question */}
      <SketchRect seedKey="rd/q" x={12} y={8} w={286} h={30} rounded stroke={INK} strokeWidth={1.4} />
      <T x={24} y={23} anchor="start" mono>
        คำถาม: หยุดพักผ่อนได้กี่วัน
      </T>

      {/* band 1: first stage */}
      <SketchRect
        seedKey="rd/b1"
        x={12}
        y={52}
        w={446}
        h={154}
        rounded
        stroke={lit('stage1') ? accent : INK}
        strokeWidth={lit('stage1') ? 2.8 : 1.6}
      />
      <T x={26} y={70} anchor="start" weight={600} fill={lit('stage1') ? accent : INK}>
        รอบแรก: จัดอันดับหยาบ
      </T>

      <SketchRect seedKey="rd/corpus" x={26} y={92} w={74} h={58} rounded stroke={INK} strokeWidth={1.4} />
      <T x={63} y={110}>คลัง</T>
      <T x={63} y={134}>7 ใบ</T>

      <SketchArrow seedKey="rd/a1" x1={102} y1={121} x2={116} y2={121} stroke={INK} strokeWidth={1.6} />
      <SketchRect
        seedKey="rd/first"
        x={118}
        y={92}
        w={96}
        h={58}
        rounded
        stroke={lit('retriever') || lit('stage1') ? accent : INK}
        strokeWidth={lit('retriever') ? 2.8 : 1.6}
        fill={lit('retriever') ? accent : undefined}
      />
      <T x={166} y={112} weight={600}>ตัวค้น</T>
      <T x={166} y={136}>keyword</T>

      <SketchArrow seedKey="rd/a2" x1={216} y1={121} x2={230} y2={121} stroke={INK} strokeWidth={1.6} />
      <T x={236} y={78} anchor="start" fill={lit('window') ? accent : MUTED} weight={lit('window') ? 600 : undefined}>
        หน้าต่าง k = {narrow ? 2 : 5}
      </T>
      {rows.map((row, index) => {
        const bad = lit('wrong-top1') && index === 0;
        return (
          <g key={row}>
            <SketchRect
              seedKey={`rd/card/${index}`}
              x={236}
              y={90 + index * 26}
              w={122}
              h={22}
              rounded
              stroke={bad ? danger : lit('window') ? accent : INK}
              strokeWidth={lit('window') || bad ? 2.2 : 1.3}
              fill={bad ? danger : undefined}
            />
            <T x={246} y={101 + index * 26} anchor="start" mono>
              {row}
            </T>
          </g>
        );
      })}
      {lit('wrong-top1') ? (
        <T x={372} y={101} anchor="start" fill={danger} weight={700}>✗</T>
      ) : null}
      {narrow ? (
        <g>
          <SketchRect seedKey="rd/out-card" x={236} y={142} w={186} h={22} rounded stroke={danger} strokeWidth={2.2} dashed />
          <T x={246} y={153} anchor="start" mono fill={danger}>[1] 0.316</T>
          <T x={414} y={153} anchor="end" fill={danger} weight={700}>✗</T>
        </g>
      ) : (
        <T x={368} y={179} anchor="start" fill={MUTED}>…</T>
      )}

      {/* band 2: the reranker */}
      {showSecond ? (
        <g>
          <SketchRect seedKey="rd/b2" x={12} y={212} w={446} h={120} rounded stroke={lit('reranker') ? accent : INK} strokeWidth={lit('reranker') ? 2.8 : 1.6} />
          <T x={26} y={230} anchor="start" weight={600} fill={lit('reranker') ? accent : INK}>
            รอบสอง: reranker อ่านคู่แล้วเรียงใหม่
          </T>
          <SketchRect
            seedKey="rd/rerank"
            x={26}
            y={246}
            w={170}
            h={62}
            rounded
            stroke={lit('reranker') ? accent : INK}
            strokeWidth={lit('reranker') ? 2.8 : 1.6}
            fill={lit('reranker') ? accent : undefined}
          />
          <T x={111} y={266} weight={600}>reranker</T>
          <T x={111} y={290} fill={MUTED}>อ่านคำถาม+การ์ด</T>

          <SketchArrow seedKey="rd/a3" x1={198} y1={277} x2={212} y2={277} stroke={INK} strokeWidth={1.6} />
          {step === 'cut' ? (
            <SketchRect seedKey="rd/cut" x={216} y={250} w={114} h={58} rounded stroke={accent} strokeWidth={2.6} dashed />
          ) : null}
          {shownRank.map((row, index) => (
            <T key={row} x={222} y={266 + index * 22} anchor="start" mono fill={undo ? danger : secondary}>
              {`${index + 1}. ${row}`}
            </T>
          ))}
          {undo ? (
            <T x={222} y={318} anchor="start" fill={danger} weight={700}>คะแนนเดิม sort ทับ</T>
          ) : step === 'cut' ? null : (
            <T x={296} y={310} anchor="start" fill={MUTED}>…</T>
          )}
          {clock !== undefined && !undo ? (
            <g>
              <SketchEllipse seedKey="rd/clock" cx={392} cy={272} w={52} h={52} stroke={INK} strokeWidth={1.6} />
              <SketchLine seedKey="rd/h1" x1={392} y1={272} x2={392} y2={254} stroke={INK} strokeWidth={2} />
              <SketchLine seedKey="rd/h2" x1={392} y1={272} x2={404} y2={280} stroke={INK} strokeWidth={2} />
              <T x={392} y={312} weight={700}>{clock}</T>
            </g>
          ) : null}
          {step === 'cut' ? (
            <g>
              <SketchArrow seedKey="rd/a4" x1={332} y1={277} x2={338} y2={277} stroke={accent} strokeWidth={2.2} />
              <SketchRect
                seedKey="rd/kitchen"
                x={340}
                y={246}
                w={96}
                h={62}
                rounded
                stroke={lit('bracket') ? accent : INK}
                strokeWidth={lit('bracket') ? 2.8 : 1.6}
                fill={lit('bracket') ? accent : undefined}
              />
              <T x={388} y={266} weight={600}>ครัว</T>
              <T x={388} y={290}>ตอบลูกค้า</T>
            </g>
          ) : null}
        </g>
      ) : null}
    </svg>
  );
}

export type MessageStep = 'in' | 'out';

/** The one slip that goes to the reranker: the question and every card with its id, and the order that comes back. */
export function RerankMessage({ step, highlight, wrong = false }: { step: MessageStep; highlight?: 'ids' | 'id1'; wrong?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const rows = [
    { id: '7', text: 'พนักงานที่ทำงานครบปี…' },
    { id: '5', text: 'ทำงานจากบ้านได้ 2 วัน…' },
    { id: '1', text: 'พนักงานใหม่ ลาพักร้อน…' },
    { id: '2', text: 'การลาป่วยต้องแจ้ง…' },
  ];
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 470 300"
      role="img"
      aria-label="ใบที่ส่งไป: คำถามหนึ่งบรรทัด กับการ์ดทุกใบที่ขึ้นต้นด้วย id ของมัน แล้วได้กลับมาเป็นลำดับของ id"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="rm/slip" x={12} y={12} w={286} h={276} rounded stroke={INK} strokeWidth={1.8} />
      <T x={26} y={36} anchor="start" mono weight={700}>
        ใบที่ส่งไป
      </T>
      <T x={26} y={74} anchor="start">คำถาม: หยุดพักผ่อนได้กี่วัน</T>
      {rows.map((row, index) => {
        const first = highlight === 'id1' && index === 2;
        return (
          <g key={row.id}>
            <T
              x={26}
              y={118 + index * 36}
              anchor="start"
              mono
              fill={wrong ? danger : first || highlight === 'ids' ? accent : INK}
              weight={first || wrong ? 700 : undefined}
            >
              {wrong ? `${index + 1})` : `[${row.id}]`}
            </T>
            <T x={64} y={118 + index * 36} anchor="start">
              {row.text}
            </T>
          </g>
        );
      })}
      {wrong ? (
        <T x={26} y={252} anchor="start" fill={danger} weight={700}>เลข 1..5 ไม่ใช่ id ของการ์ด</T>
      ) : (
        <T x={26} y={264} anchor="start" fill={MUTED}>…</T>
      )}

      {step === 'out' ? (
        <g>
          <SketchArrow seedKey="rm/a" x1={300} y1={150} x2={318} y2={150} stroke={accent} strokeWidth={2.4} />
          <SketchRect seedKey="rm/out" x={322} y={96} w={136} h={124} rounded stroke={accent} strokeWidth={2.4} />
          <T x={390} y={120} mono weight={700}>ranking</T>
          {['1', '7', '2', '5'].map((id, index) => (
            <T key={id} x={390} y={148 + index * 20} mono>
              {`[${id}]`}
            </T>
          ))}
          <T x={390} y={240} fill={MUTED}>ลำดับของ id</T>
        </g>
      ) : null}
    </svg>
  );
}

/** Two questions, one card: the same score is not comparable across questions, so a fixed cut-off fails. */
export function ScoreScale() {
  const danger = roleColour('danger');
  const accent = roleColour('accent');
  const sx = 118;
  const sw = 320;
  const gate = sx + 0.8 * sw;
  const mark = (value: number) => sx + value * sw;
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 470 236"
      role="img"
      aria-label="แถบคะแนน 0 ถึง 1 สองแถว: การ์ดเดียวกันได้คะแนนสูงกับคำถาม A และต่ำกับคำถาม B เส้นเกณฑ์คงที่ถูกขีดฆ่า"
      fontFamily="var(--rs-font)"
    >
      <T x={12} y={62} anchor="start">คำถาม A</T>
      <SketchRect seedKey="ss/a" x={sx} y={50} w={sw} h={22} rounded stroke={INK} strokeWidth={1.4} fill={accent} />
      <circle cx={mark(0.9)} cy={61} r={10} fill={accent} stroke={INK} strokeWidth={1.4} />
      <T x={mark(0.9)} y={30} fill={accent} weight={700}>การ์ด</T>

      <T x={12} y={132} anchor="start">คำถาม B</T>
      <SketchRect seedKey="ss/b" x={sx} y={120} w={sw} h={22} rounded stroke={INK} strokeWidth={1.4} fill={accent} />
      <circle cx={mark(0.28)} cy={131} r={10} fill={accent} stroke={INK} strokeWidth={1.4} />
      <T x={mark(0.28)} y={100} fill={accent} weight={700}>การ์ด</T>

      <SketchLine seedKey="ss/gate" x1={gate} y1={38} x2={gate} y2={158} stroke={danger} strokeWidth={1.6} dashed />
      <T x={gate - 10} y={26} anchor="end" fill={danger} weight={600}>เกณฑ์ 0.8</T>
      <T x={gate} y={176} size={22} fill={danger} weight={700}>✗</T>

      <T x={sx} y={200} anchor="start" size={16} fill={MUTED}>0</T>
      <T x={sx + sw} y={200} anchor="end" size={16} fill={MUTED}>1</T>
      <T x={235} y={226} size={16} fill={MUTED}>การ์ดเดียวกัน คนละคำถาม</T>
    </svg>
  );
}
