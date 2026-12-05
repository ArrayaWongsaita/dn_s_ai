// Part 81's drawings: the RAG loop with an unanswered citation, the numbered cards
// and the answer slip, the taster (นักชิม) checking each claim against the cards, and
// the answer key compared with the pile the search pulled.
// Every number here is one the lesson or this Part's own scripts really printed
// (2026-12-04, 7 cards in `demoChunks`, question "ลาพักร้อนได้กี่วัน").
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchRect, roleColour } from '../components';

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

/** The opening bridge: the RAG loop the learner already knows, with a "?" on the answer. */
export function VerifyLoop() {
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="ลูป RAG: คำถาม → ค้นการ์ด → context [1] [2] → คำตอบ ที่ยังไม่รู้ว่าอ้างใบไหน"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="vl/q" x={30} y={50} w={160} h={64} rounded stroke={INK} strokeWidth={1.6} />
      <T x={110} y={72} weight={600}>
        คำถาม
      </T>
      <T x={110} y={96} size={16} fill={MUTED}>
        ลาพักร้อน?
      </T>

      <SketchRect seedKey="vl/search" x={270} y={50} w={160} h={64} rounded stroke={INK} strokeWidth={1.6} />
      <T x={350} y={72} weight={600}>
        ค้นการ์ด
      </T>
      <T x={350} y={96} size={16} fill={MUTED}>
        k = 2
      </T>

      <SketchRect seedKey="vl/context" x={270} y={216} w={160} h={64} rounded stroke={INK} strokeWidth={1.6} />
      <T x={350} y={238} weight={600}>
        context
      </T>
      <T x={350} y={262} size={16} fill={MUTED}>
        [1] [2]
      </T>

      <SketchRect seedKey="vl/answer" x={30} y={216} w={160} h={64} rounded stroke={INK} strokeWidth={1.6} />
      <T x={110} y={238} weight={600}>
        คำตอบ
      </T>
      <T x={110} y={262} size={16} fill={MUTED}>
        10 วัน [1]
      </T>

      <SketchArrow seedKey="vl/a1" x1={192} y1={82} x2={266} y2={82} stroke={INK} strokeWidth={1.6} />
      <SketchArrow seedKey="vl/a2" x1={350} y1={116} x2={350} y2={212} stroke={INK} strokeWidth={1.6} />
      <SketchArrow seedKey="vl/a3" x1={266} y1={248} x2={192} y2={248} stroke={INK} strokeWidth={1.6} />
      <SketchArrow seedKey="vl/a4" x1={110} y1={212} x2={110} y2={118} stroke={INK} strokeWidth={1.6} dashed />

      <SketchEllipse seedKey="vl/qmark" cx={225} cy={286} w={44} h={40} stroke={roleColour('danger')} strokeWidth={2} />
      <T x={225} y={286} size={24} weight={700} fill={roleColour('danger')}>
        ?
      </T>
      <T x={225} y={316} size={16} fill={roleColour('danger')}>
        อ้างใบไหน?
      </T>
    </svg>
  );
}

export type CiteStep = 'base' | 'numbered' | 'prompt' | 'check' | 'wrong';
export type CiteMark = 'marker' | 'position' | 'prompt' | 'regex';

/** The answer slip and the two cards, with the number being the slot in the pile. */
export function CiteDesk({ step, highlight }: { step: CiteStep; highlight?: CiteMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const lifted = step === 'numbered' || step === 'prompt' || step === 'check' || step === 'wrong';
  const prompt = step === 'prompt' || step === 'wrong';
  const regex = step === 'check' || step === 'wrong';
  const wrong = step === 'wrong';
  const lit = (mark: CiteMark) => highlight === mark;

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="การ์ด [1] id=7 กับ [2] id=1 และใบคำตอบที่เขียน [1] [2] ท้ายประโยค"
      fontFamily="var(--rs-font)"
    >
      <T x={104} y={44} weight={600}>
        การ์ดที่แนบไป
      </T>

      {[
        { n: '1', id: '7', text: 'ครบปี 15 วัน', y: 64, mark: true },
        { n: '2', id: '1', text: 'ใหม่ 10 วัน', y: 174, mark: false },
      ].map((card) => {
        const marked = lit('marker') && card.mark;
        const position = lit('position') && card.mark;
        const bad = wrong && card.mark;
        const stroke = bad ? danger : marked || position ? accent : INK;
        return (
          <g key={card.n}>
            <SketchRect
              seedKey={`cd/card/${card.n}`}
              x={14}
              y={card.y}
              w={180}
              h={88}
              rounded
              stroke={stroke}
              strokeWidth={bad || marked || position ? 2.6 : 1.5}
              fill={marked || position ? accent : bad ? danger : undefined}
              fillOpacity={marked || position ? 0.14 : bad ? 0.1 : undefined}
            />
            <T x={30} y={card.y + 22} mono weight={700} fill={bad ? danger : INK}>
              [{card.n}]
            </T>
            <T x={104} y={card.y + 22} weight={600} fill={bad ? danger : INK}>
              {bad ? '15 วัน' : 'การ์ด'}
            </T>
            <T x={104} y={card.y + 53} size={16}>
              {card.text}
            </T>
            {lifted ? (
              <T x={164} y={card.y + 22} mono size={16} fill={MUTED}>
                id={card.id}
              </T>
            ) : null}
            {bad ? (
              <SketchEllipse seedKey="cd/bad-ring" cx={30} cy={card.y + 22} w={38} h={34} stroke={danger} strokeWidth={2} />
            ) : null}
          </g>
        );
      })}

      {prompt ? (
        <>
          <SketchRect
            seedKey="cd/prompt"
            x={222}
            y={14}
            w={224}
            h={40}
            rounded
            stroke={lit('prompt') || wrong ? accent : INK}
            strokeWidth={lit('prompt') || wrong ? 2.4 : 1.3}
            fill={lit('prompt') ? accent : undefined}
            fillOpacity={lit('prompt') ? 0.14 : undefined}
          />
          <T x={334} y={34} size={16}>
            ขอ [1] [2] ท้ายประโยค
          </T>
        </>
      ) : null}

      <SketchRect
        seedKey="cd/answer"
        x={222}
        y={72}
        w={224}
        h={148}
        rounded
        stroke={wrong ? danger : INK}
        strokeWidth={wrong ? 2.4 : 1.4}
      />
      <T x={334} y={92} weight={600}>
        คำตอบ
      </T>
      <T x={334} y={128} size={16} fill={wrong ? danger : lit('marker') ? accent : INK}>
        {wrong ? 'ใหม่ 10 วัน [1]' : 'ใหม่ 10 วัน [2]'}
      </T>
      <T x={334} y={164} size={16} fill={lit('marker') ? accent : INK}>
        ครบปี 15 วัน [1]
      </T>
      <T x={334} y={198} size={16} fill={MUTED}>
        อ้างตามช่องในกอง
      </T>

      {regex ? (
        <>
          <SketchRect
            seedKey="cd/regex"
            x={222}
            y={238}
            w={224}
            h={62}
            rounded
            stroke={lit('regex') || wrong ? accent : INK}
            strokeWidth={lit('regex') || wrong ? 2.4 : 1.3}
            fill={lit('regex') ? accent : undefined}
            fillOpacity={lit('regex') ? 0.14 : undefined}
          />
          <T x={238} y={258} anchor="start" mono size={16}>
            /\[[12]\]/
          </T>
          <T x={238} y={282} anchor="start" size={16} fill={wrong ? danger : ok} weight={600}>
            → {wrong ? 'true (ยังผ่าน)' : 'true'}
          </T>
        </>
      ) : null}

      {wrong ? (
        <SketchArrow seedKey="cd/wrong-arrow" x1={222} y1={128} x2={198} y2={108} stroke={danger} strokeWidth={2.2} />
      ) : null}
    </svg>
  );
}

export type JudgeStep = 'base' | 'schema' | 'score' | 'stale';

/** The taster compares each claim with the cards; a stale card makes a wrong claim pass. */
export function JudgeDesk({ step, highlight }: { step: JudgeStep; highlight?: 'claims' | 'fields' | 'score' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const stale = step === 'stale';
  const schema = step === 'schema' || step === 'score' || stale;
  const score = step === 'score' || stale;
  const lit = (mark: 'claims' | 'fields' | 'score') => highlight === mark;

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="นักชิมอ่านสอง claim เทียบกับการ์ด [1] 15 วัน และ [2] 10 วัน แล้วให้ faithful กับ score"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="jd/judge" x={160} y={10} w={150} h={34} rounded stroke={INK} strokeWidth={1.4} />
      <T x={235} y={27} weight={600}>
        นักชิม
      </T>

      <T x={82} y={64} weight={600}>
        กองที่แนบไป
      </T>
      {[
        { n: '1', text: '15 วัน', y: 82, h: 88, good: true },
        { n: '2', text: '10 วัน', y: 176, h: 72, good: false },
      ].map((card) => {
        const bad = stale && card.n === '1';
        return (
          <g key={card.n}>
            <SketchRect
              seedKey={`jd/card/${card.n}`}
              x={12}
              y={card.y}
              w={140}
              h={card.h}
              rounded
              stroke={bad ? danger : INK}
              strokeWidth={bad ? 2.4 : 1.4}
              fill={bad ? danger : undefined}
              fillOpacity={bad ? 0.1 : undefined}
            />
            <T x={30} y={card.y + 22} mono weight={700} fill={bad ? danger : INK}>
              [{card.n}]
            </T>
            <T x={82} y={card.y + 50} size={16} fill={bad ? danger : INK}>
              {bad ? '20 วัน' : card.text}
            </T>
            {bad ? (
              <T x={82} y={card.y + 76} size={16} fill={danger}>
                การ์ดเก่า/ผิด
              </T>
            ) : null}
          </g>
        );
      })}

      <SketchRect
        seedKey="jd/answer"
        x={164}
        y={64}
        w={154}
        h={184}
        rounded
        stroke={lit('claims') ? accent : stale ? danger : INK}
        strokeWidth={lit('claims') ? 2.4 : stale ? 2 : 1.4}
      />
      <T x={241} y={84} weight={600}>
        คำตอบ
      </T>
      <T x={241} y={120} size={16}>
        10 วัน [2]
      </T>
      <T x={241} y={152} size={16} fill={stale ? INK : danger}>
        {stale ? '20 วัน [1]' : '20 วัน [1]'}
      </T>
      <T x={241} y={186} size={16} fill={MUTED}>
        ทุกข้อมีในกอง?
      </T>
      <T x={320} y={120} size={18} weight={700} fill={ok}>
        ✓
      </T>
      <T x={320} y={152} size={18} weight={700} fill={stale ? ok : danger}>
        {stale ? '✓' : '✗'}
      </T>

      {schema ? (
        <>
          <SketchRect
            seedKey="jd/tray"
            x={342}
            y={64}
            w={104}
            h={150}
            rounded
            stroke={lit('fields') ? accent : INK}
            strokeWidth={lit('fields') ? 2.6 : 1.4}
            fill={lit('fields') ? accent : undefined}
            fillOpacity={lit('fields') ? 0.12 : undefined}
          />
          <T x={394} y={46} size={16} weight={600}>
            ถาดคำตัดสิน
          </T>
          {['faithful', 'score', 'reason'].map((field, index) => (
            <g key={field}>
              <SketchRect seedKey={`jd/field/${field}`} x={350} y={76 + index * 44} w={88} h={32} rounded stroke={INK} strokeWidth={1.1} />
              <T x={394} y={92 + index * 44} mono size={16}>
                {field}
              </T>
            </g>
          ))}
        </>
      ) : null}

      {score ? (
        <>
          <SketchRect
            seedKey="jd/score"
            x={164}
            y={260}
            w={154}
            h={50}
            rounded
            stroke={lit('score') ? accent : INK}
            strokeWidth={lit('score') ? 2.4 : 1.3}
          />
          <T x={241} y={278} size={16} fill={stale ? ok : danger} weight={600}>
            faithful: {stale ? 'true' : 'false'}
          </T>
          <T x={241} y={298} size={16} fill={stale ? ok : danger}>
            score: {stale ? '1' : '0.3'}
          </T>
        </>
      ) : null}

    </svg>
  );
}

export type PrecisionStep = 'base' | 'key' | 'retrieved' | 'divide' | 'wrong';
export type PrecisionMark = 'sets' | 'card7' | 'ids';

/** The answer key and the pile: two of the three cards on the tray are on the key. */
export function PrecisionDesk({ step, highlight }: { step: PrecisionStep; highlight?: PrecisionMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const wrong = step === 'wrong';
  const lit = (mark: PrecisionMark) => highlight === mark;

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="ใบเฉลยมีการ์ด 1 กับ 7 และกองที่หยิบมา 3 ใบคือ 7 1 2 จึงได้ 2 ส่วน 3"
      fontFamily="var(--rs-font)"
    >
      <SketchRect
        seedKey="pd/key"
        x={12}
        y={62}
        w={132}
        h={186}
        rounded
        stroke={lit('sets') || lit('card7') ? accent : INK}
        strokeWidth={lit('sets') || lit('card7') ? 2.4 : 1.4}
        fill={lit('sets') ? accent : undefined}
        fillOpacity={lit('sets') ? 0.1 : undefined}
      />
      <T x={78} y={44} weight={600}>
        ใบเฉลย
      </T>
      <T x={78} y={84} size={16} fill={MUTED}>
        relevantIds
      </T>
      {[
        { id: '1', y: 118, mark: false },
        { id: '7', y: 168, mark: true },
      ].map((row) => {
        const litRow = lit('card7') && row.mark;
        return (
          <g key={row.id}>
            <SketchRect
              seedKey={`pd/key/${row.id}`}
              x={26}
              y={row.y - 18}
              w={104}
              h={34}
              rounded
              stroke={litRow ? accent : INK}
              strokeWidth={litRow ? 2.2 : 1.1}
              fill={litRow ? accent : undefined}
              fillOpacity={litRow ? 0.16 : undefined}
            />
            <T x={78} y={row.y} size={16}>
              การ์ด {row.id}
            </T>
            <T x={116} y={row.y} size={16} fill={ok} weight={700}>
              ✓
            </T>
          </g>
        );
      })}
      <T x={78} y={226} size={16} fill={MUTED}>
        2 ใบที่ตอบได้
      </T>

      <SketchRect
        seedKey="pd/pile"
        x={160}
        y={62}
        w={150}
        h={186}
        rounded
        stroke={lit('sets') || lit('ids') ? accent : INK}
        strokeWidth={lit('sets') || lit('ids') ? 2.4 : 1.4}
        fill={lit('sets') ? accent : undefined}
        fillOpacity={lit('sets') ? 0.1 : undefined}
      />
      <T x={235} y={44} weight={600}>
        กองที่หยิบมา
      </T>
      <T x={235} y={84} size={16} fill={MUTED}>
        retrievedIds
      </T>
      {[
        { id: '7', y: 118, good: true },
        { id: '1', y: 158, good: true },
        { id: '2', y: 198, good: false },
      ].map((row) => (
        <g key={`pile-${row.id}`}>
          <T x={192} y={row.y} size={16} mono>
            {row.id}
          </T>
          <T x={264} y={row.y} size={16} fill={row.good ? ok : danger} weight={700}>
            {row.good ? '✓' : '✗'}
          </T>
        </g>
      ))}
      <T x={235} y={232} size={16} fill={MUTED}>
        k = 3
      </T>

      <SketchRect
        seedKey="pd/frac"
        x={328}
        y={98}
        w={118}
        h={104}
        rounded
        stroke={step === 'divide' ? accent : wrong ? danger : INK}
        strokeWidth={step === 'divide' ? 2.4 : wrong ? 2.4 : 1.4}
      />
      <T x={387} y={120} size={16} weight={600}>
        ใบที่ตรง
      </T>
      <T x={387} y={146} size={22} weight={700} fill={wrong ? danger : INK}>
        {wrong ? '2 / 2' : '2 / 3'}
      </T>
      <T x={387} y={176} size={18} weight={700} fill={wrong ? danger : ok}>
        {wrong ? '= 1.00' : '= 0.67'}
      </T>
      <T x={387} y={222} size={16} fill={wrong ? danger : MUTED}>
        {wrong ? 'ตัวหารผิด: 2' : '÷ ใบที่หยิบ'}
      </T>
      {wrong ? (
        <T x={387} y={246} size={16} fill={danger}>
          ควรหารด้วย 3
        </T>
      ) : null}
    </svg>
  );
}

/** Steps stacked top to bottom (a row of three is too small on a phone). */
export function Stack({ steps, highlight, mono = false }: { steps: string[]; highlight?: number; mono?: boolean }) {
  const W = 360;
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
          <g key={index}>
            <SketchRect
              seedKey={`st81/${index}`}
              x={40}
              y={y}
              w={W - 80}
              h={BOX}
              rounded
              stroke={lit ? accent : INK}
              strokeWidth={lit ? 2.8 : 1.6}
              fill={lit ? accent : undefined}
            />
            <T x={W / 2} y={y + BOX / 2} mono={mono} weight={lit ? 600 : undefined}>
              {step}
            </T>
            {index < steps.length - 1 ? (
              <SketchArrow seedKey={`st81/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.8} />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
