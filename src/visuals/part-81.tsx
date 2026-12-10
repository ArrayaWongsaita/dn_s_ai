// Part 81's drawings: the RAG loop with an answer that cites nothing, the numbered
// cards beside the answer slip, the taster (นักชิม) checking each claim against the
// cards, and the answer key compared with the pile the search pulled.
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

function Svg({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

/** The opening bridge: the RAG chain the learner already knows, with an answer that cites nothing. */
export function VerifyLoop() {
  const danger = roleColour('danger');
  const steps = [
    { key: 'q', y: 10, title: 'คำถาม', sub: 'ลาพักร้อนได้กี่วัน' },
    { key: 'search', y: 90, title: 'ค้นการ์ด', sub: 'k = 2' },
    { key: 'context', y: 170, title: 'context', sub: '[1] [2]' },
    { key: 'answer', y: 250, title: 'คำตอบ', sub: '10 วัน' },
  ];
  return (
    <Svg label="ลูป RAG: คำถาม → ค้นการ์ด k = 2 → context [1] [2] → คำตอบ 10 วัน ที่ยังไม่บอกว่าอ้างการ์ดใบไหน">
      {steps.map((step) => (
        <g key={step.key}>
          <SketchRect seedKey={`vl/${step.key}`} x={60} y={step.y} w={240} h={56} rounded stroke={INK} strokeWidth={1.6} />
          <T x={180} y={step.y + 18} weight={600}>
            {step.title}
          </T>
          <T x={180} y={step.y + 42} fill={MUTED}>
            {step.sub}
          </T>
        </g>
      ))}
      {[68, 148, 228].map((y, index) => (
        <SketchArrow key={index} seedKey={`vl/a/${index}`} x1={180} y1={y} x2={180} y2={y + 18} stroke={INK} strokeWidth={1.6} />
      ))}

      <SketchArrow seedKey="vl/ask" x1={302} y1={278} x2={356} y2={278} stroke={danger} strokeWidth={1.8} dashed />
      <SketchEllipse seedKey="vl/qmark" cx={380} cy={278} w={44} h={42} stroke={danger} strokeWidth={2} />
      <T x={380} y={278} size={24} weight={700} fill={danger}>
        ?
      </T>
      <T x={380} y={242} fill={danger} weight={600}>
        อ้างใบไหน?
      </T>
    </Svg>
  );
}

/* ------------------------------------------------------------------ CiteDesk */

export type CiteStep = 'base' | 'numbered' | 'request' | 'check' | 'wrong';
export type CiteMark = 'number' | 'id' | 'prompt' | 'regex';

/**
 * The two cards and the answer slip. `base` has no numbers; `numbered` adds the slot
 * number and the card id; `request` adds the instruction; `check` adds the regex;
 * `wrong` puts [1] on the 10-day sentence that card 7 does not support.
 */
export function CiteDesk({ step, highlight }: { step: CiteStep; highlight?: CiteMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const numbered = step !== 'base';
  const prompt = step === 'request' || step === 'check' || step === 'wrong';
  const regex = step === 'check' || step === 'wrong';
  const wrong = step === 'wrong';
  const lit = (mark: CiteMark) => highlight === mark;

  const cards = [
    { n: '1', id: '7', age: 'ครบปี', days: '15 วัน', y: 44 },
    { n: '2', id: '1', age: 'ใหม่', days: '10 วัน', y: 152 },
  ];

  return (
    <Svg label="การ์ด [1] id=7 บอก 15 วัน กับ [2] id=1 บอก 10 วัน และใบคำตอบที่เขียน [1] [2] ท้ายประโยค">
      <T x={100} y={28} weight={600}>
        การ์ดที่แนบไป
      </T>

      {cards.map((card) => {
        const bad = wrong && card.n === '1';
        const litNumber = lit('number') && numbered;
        const litId = lit('id') && numbered;
        const litCard = litNumber || litId;
        const stroke = bad ? danger : litCard ? accent : INK;
        return (
          <g key={card.n}>
            <SketchRect
              seedKey={`cd/card/${card.n}`}
              x={12}
              y={card.y}
              w={176}
              h={92}
              rounded
              stroke={stroke}
              strokeWidth={bad || litCard ? 2.6 : 1.5}
              fill={litNumber ? accent : bad ? danger : undefined}
              fillOpacity={litNumber ? 0.14 : bad ? 0.1 : undefined}
            />
            {numbered ? (
              <>
                <T x={28} y={card.y + 24} mono weight={700} fill={bad ? danger : litNumber ? accent : INK}>
                  [{card.n}]
                </T>
                <T x={146} y={card.y + 24} mono size={16} fill={litId ? accent : MUTED}>
                  id={card.id}
                </T>
              </>
            ) : null}
            <T x={100} y={card.y + 38} fill={bad ? danger : MUTED}>
              {card.age}
            </T>
            <T x={100} y={card.y + 64} weight={600} fill={bad ? danger : INK}>
              {card.days}
            </T>
            {bad ? <SketchEllipse seedKey="cd/bad-ring" cx={40} cy={card.y + 24} w={40} h={34} stroke={danger} strokeWidth={2} /> : null}
          </g>
        );
      })}

      {prompt ? (
        <>
          <SketchRect
            seedKey="cd/prompt"
            x={212}
            y={10}
            w={236}
            h={42}
            rounded
            stroke={lit('prompt') ? accent : INK}
            strokeWidth={lit('prompt') ? 2.4 : 1.3}
            fill={lit('prompt') ? accent : undefined}
            fillOpacity={lit('prompt') ? 0.14 : undefined}
          />
          <T x={330} y={31} fill={lit('prompt') ? accent : INK}>
            ขอ [1], [2] ท้ายประโยค
          </T>
        </>
      ) : null}

      <SketchRect
        seedKey="cd/answer"
        x={212}
        y={64}
        w={236}
        h={156}
        rounded
        stroke={wrong ? danger : INK}
        strokeWidth={wrong ? 2.4 : 1.4}
      />
      <T x={330} y={86} weight={600}>
        คำตอบ
      </T>
      <T x={330} y={118} fill={wrong ? danger : INK}>
        พนักงานใหม่ 10 วัน{numbered ? (wrong ? ' [1]' : ' [2]') : ''}
      </T>
      <T x={330} y={148} fill={INK}>
        ครบปี 15 วัน{numbered ? ' [1]' : ''}
      </T>
      {numbered ? (
        <T x={330} y={186} fill={MUTED}>
          อ้างตามช่องในกอง
        </T>
      ) : null}

      {regex ? (
        <>
          <SketchRect
            seedKey="cd/regex"
            x={212}
            y={236}
            w={236}
            h={64}
            rounded
            stroke={lit('regex') || wrong ? accent : INK}
            strokeWidth={lit('regex') || wrong ? 2.4 : 1.3}
            fill={lit('regex') ? accent : undefined}
            fillOpacity={lit('regex') ? 0.14 : undefined}
          />
          <T x={226} y={259} anchor="start" mono>
            /\[[12]\]/
          </T>
          <T x={226} y={284} anchor="start" size={16} fill={wrong ? danger : ok} weight={600}>
            → {wrong ? 'true (ยังผ่าน)' : 'true'}
          </T>
        </>
      ) : null}

      {wrong ? <SketchArrow seedKey="cd/wrong-arrow" x1={212} y1={118} x2={190} y2={100} stroke={danger} strokeWidth={2.2} /> : null}
    </Svg>
  );
}

/* ----------------------------------------------------------------- JudgeDesk */

export type JudgeStep = 'base' | 'verdict' | 'score' | 'stale';

/**
 * The taster reads the two cards and the answer, then fills the verdict tray.
 * `base` shows the real answer 10/15 with both claims supported; `verdict` adds
 * faithful true / score 1; `score` has a 20-day claim the real card does not support;
 * `stale` gives a stale card that says 20 days, so the same claim passes.
 */
export function JudgeDesk({ step, highlight }: { step: JudgeStep; highlight?: 'claims' | 'score' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const stale = step === 'stale';
  const tray = step !== 'base';
  const lit = (mark: 'claims' | 'score') => highlight === mark;
  const claims = [
    { n: '2', text: '10 วัน', y: 136, ok: true },
    { n: '1', text: step === 'score' || stale ? '20 วัน' : '15 วัน', y: 168, ok: stale || step === 'base' || step === 'verdict' },
  ];

  return (
    <Svg
      label={
        stale
          ? 'นักชิมอ่านการ์ด [1] 20 วัน (การ์ดผิด) กับ [2] 10 วัน และคำตอบ แล้วกรอกถาด faithful true, score 1'
          : step === 'base'
            ? 'นักชิมอ่านการ์ด [1] 15 วัน กับ [2] 10 วัน และคำตอบ 10 วัน [2], 15 วัน [1]'
            : 'นักชิมอ่านการ์ด [1] 15 วัน กับ [2] 10 วัน และคำตอบ แล้วกรอกถาด faithful, score, reason'
      }
    >
      <SketchRect seedKey="jd/judge" x={140} y={8} w={180} h={40} rounded stroke={INK} strokeWidth={1.4} />
      <T x={230} y={28} weight={600}>
        นักชิม
      </T>
      <SketchArrow seedKey="jd/read-cards" x1={170} y1={48} x2={78} y2={80} stroke={INK} strokeWidth={1.5} />
      <SketchArrow seedKey="jd/read-answer" x1={230} y1={48} x2={230} y2={80} stroke={INK} strokeWidth={1.5} />

      <T x={78} y={40} weight={600}>
        กองที่แนบไป
      </T>
      <SketchRect seedKey="jd/card/1" x={10} y={84} w={136} h={92} rounded stroke={stale ? danger : INK} strokeWidth={stale ? 2.4 : 1.4} fill={stale ? danger : undefined} fillOpacity={stale ? 0.1 : undefined} />
      <T x={24} y={108} mono weight={700} fill={stale ? danger : INK}>
        [1]
      </T>
      <T x={78} y={138} fill={stale ? danger : INK}>
        {stale ? '20 วัน' : '15 วัน'}
      </T>
      {stale ? (
        <T x={78} y={164} size={16} fill={danger}>
          การ์ดผิด
        </T>
      ) : null}

      <SketchRect seedKey="jd/card/2" x={10} y={184} w={136} h={72} rounded stroke={INK} strokeWidth={1.4} />
      <T x={24} y={208} mono weight={700}>
        [2]
      </T>
      <T x={78} y={236}>
        10 วัน
      </T>

      <SketchRect
        seedKey="jd/answer"
        x={152}
        y={84}
        w={134}
        h={176}
        rounded
        stroke={lit('claims') ? accent : INK}
        strokeWidth={lit('claims') ? 2.4 : 1.4}
      />
      <T x={219} y={104} weight={600}>
        คำตอบ
      </T>
      {claims.map((claim) => (
        <g key={claim.n}>
          <T x={219} y={claim.y} fill={claim.ok ? INK : danger}>
            {claim.text} [{claim.n}]
          </T>
          <T x={272} y={claim.y} size={18} weight={700} fill={claim.ok ? ok : danger}>
            {claim.ok ? '✓' : '✗'}
          </T>
        </g>
      ))}
      <T x={219} y={206} fill={MUTED}>
        ทุกข้อมีในกอง?
      </T>

      {tray ? (
        <>
          <T x={372} y={66} weight={600}>
            ถาดคำตัดสิน
          </T>
          <SketchRect
            seedKey="jd/tray"
            x={296}
            y={84}
            w={152}
            h={176}
            rounded
            stroke={lit('score') ? accent : INK}
            strokeWidth={lit('score') ? 2.6 : 1.4}
            fill={lit('score') ? accent : undefined}
            fillOpacity={lit('score') ? 0.12 : undefined}
          />
          <T x={372} y={104} size={16} fill={MUTED}>
            faithful
          </T>
          <T x={372} y={128} mono weight={700} fill={stale || step === 'verdict' ? ok : danger}>
            {stale || step === 'verdict' ? 'true' : 'false'}
          </T>
          <T x={372} y={152} size={16} fill={MUTED}>
            score
          </T>
          <T x={372} y={176} mono weight={700} fill={stale || step === 'verdict' ? ok : danger}>
            {stale || step === 'verdict' ? '1' : '0.3'}
          </T>
          <T x={372} y={200} size={16} fill={MUTED}>
            reason
          </T>
          <T x={372} y={224} size={16} fill={stale || step === 'verdict' ? ok : danger}>
            {stale || step === 'verdict' ? 'ครบทุกข้อ' : '20 วันไม่มีในกอง'}
          </T>
        </>
      ) : null}
    </Svg>
  );
}

/* --------------------------------------------------------------- PrecisionDesk */

export type PrecisionStep = 'base' | 'wrong';
export type PrecisionMark = 'sets' | 'key' | 'retrieved' | 'divide';

/**
 * The answer key {1, 7} beside the pile the search pulled. `base` is the real k = 2
 * run ([7, 1], 2/2 = 1.00); `wrong` is k = 3 ([7, 1, 2], 2/3 = 0.67) with the wrong
 * divisor 2 printed in red.
 */
export function PrecisionDesk({ step, highlight }: { step: PrecisionStep; highlight?: PrecisionMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const wrong = step === 'wrong';
  const lit = (mark: PrecisionMark) => highlight === mark;

  return (
    <Svg
      label={
        wrong
          ? 'ใบเฉลยมี relevantIds การ์ด 1 กับ 7 และกองที่หยิบมี 7, 1, 2 จึงได้ 2 ใน 3 แต่ตัวหารผิดได้ 2 ใน 2'
          : 'ใบเฉลยมี relevantIds การ์ด 1 กับ 7 และกองที่หยิบมี 7, 1 จึงได้ 2 ใน 2'
      }
    >
      <T x={74} y={42} weight={600}>
        ใบเฉลย
      </T>
      <SketchRect
        seedKey="pd/key"
        x={8}
        y={64}
        w={132}
        h={196}
        rounded
        stroke={lit('sets') || lit('key') ? accent : INK}
        strokeWidth={lit('sets') || lit('key') ? 2.4 : 1.4}
        fill={lit('sets') || lit('key') ? accent : undefined}
        fillOpacity={lit('sets') ? 0.1 : undefined}
      />
      <T x={74} y={82} size={16} fill={MUTED}>
        relevantIds
      </T>
      {[
        { id: '1', text: '10 วัน', y: 118 },
        { id: '7', text: '15 วัน', y: 174 },
      ].map((row) => (
        <g key={row.id}>
          <SketchRect seedKey={`pd/key/${row.id}`} x={20} y={row.y - 22} w={108} h={44} rounded stroke={INK} strokeWidth={1.1} />
          <T x={74} y={row.y}>
            [{row.id}] {row.text}
          </T>
        </g>
      ))}
      <T x={74} y={224} size={16} fill={MUTED}>
        2 ใบที่ตอบได้
      </T>

      <T x={224} y={42} weight={600}>
        กองที่หยิบ
      </T>
      <SketchRect
        seedKey="pd/pile"
        x={152}
        y={64}
        w={144}
        h={196}
        rounded
        stroke={lit('sets') || lit('retrieved') ? accent : INK}
        strokeWidth={lit('sets') || lit('retrieved') ? 2.4 : 1.4}
        fill={lit('sets') || lit('retrieved') ? accent : undefined}
        fillOpacity={lit('sets') ? 0.1 : undefined}
      />
      <T x={224} y={82} size={16} fill={MUTED}>
        retrievedIds
      </T>
      {[
        { id: '7', text: '15 วัน', y: 118, ok: true },
        { id: '1', text: '10 วัน', y: 158, ok: true },
        ...(wrong ? [{ id: '2', text: 'ใบอื่น', y: 198, ok: false }] : []),
      ].map((row) => (
        <g key={row.id}>
          <T x={200} y={row.y}>
            [{row.id}] {row.text}
          </T>
          <T x={270} y={row.y} size={18} weight={700} fill={row.ok ? ok : danger}>
            {row.ok ? '✓' : '✗'}
          </T>
        </g>
      ))}
      <T x={224} y={236} size={16} fill={MUTED}>
        k = {wrong ? 3 : 2}
      </T>

      <SketchRect
        seedKey="pd/frac"
        x={308}
        y={70}
        w={144}
        h={112}
        rounded
        stroke={lit('divide') ? accent : INK}
        strokeWidth={lit('divide') ? 2.4 : 1.4}
      />
      <T x={380} y={92} size={16} fill={MUTED}>
        ใบที่ตรง
      </T>
      <T x={380} y={126} size={22} weight={700}>
        {wrong ? '2 / 3' : '2 / 2'}
      </T>
      <T x={380} y={158} size={18} weight={700} fill={ok}>
        = {wrong ? '0.67' : '1.00'}
      </T>

      {wrong ? (
        <>
          <SketchRect seedKey="pd/wrong" x={308} y={194} w={144} h={78} rounded stroke={danger} strokeWidth={2} fill={danger} fillOpacity={0.08} />
          <T x={380} y={214} size={16} fill={danger} weight={600}>
            ตัวหารผิด
          </T>
          <T x={380} y={240} size={18} weight={700} fill={danger}>
            2 / 2 = 1.00
          </T>
          <T x={380} y={262} size={16} fill={danger}>
            ควรหารด้วย 3
          </T>
        </>
      ) : null}
    </Svg>
  );
}
