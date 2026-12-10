// Part 60's drawings: the RAG loop with one stage swapped, the shelf (vec_chunks) that five handbook
// cards become, the map where the question sits among those cards, and the numbered context that goes
// into the order slip. Every number is one the lesson or a probe really printed.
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
  const { x, y, children, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      dominantBaseline="central"
      fontSize={props.size ?? 16}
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
/* Opening: the loop Part 59 built, with the search stage marked        */
/* ------------------------------------------------------------------ */

export type LoopStep = 'part59' | 'swap';

/** The four stages of RAG. `swap` keeps the other three faded: only the search stage changes. */
export function RagLoop({ step }: { step: LoopStep }) {
  const accent = roleColour('accent');
  const swapped = step === 'swap';
  const stages = [
    { x: 12, w: 90, title: 'เตรียมคลัง', sub: 'embed' },
    { x: 114, w: 130, title: 'ค้น', sub: swapped ? 'embed + KNN' : 'bigram' },
    { x: 256, w: 96, title: 'แนบการ์ด', sub: 'ใบสั่ง' },
    { x: 364, w: 84, title: 'ตอบ', sub: 'LLM' },
  ];
  return (
    <Svg label="ลูป RAG สี่ขั้น: เตรียมคลัง ค้น แนบการ์ด ตอบ; ขั้นค้นเปลี่ยนจาก bigram เป็น embed + KNN">
      <T x={230} y={58} weight={600}>
        ลูป RAG
      </T>
      {stages.map((stage, index) => {
        const search = index === 1;
        const stroke = search && swapped ? accent : INK;
        const faded = swapped && !search;
        return (
          <g key={stage.title}>
            <SketchRect
              seedKey={`loop/${index}`}
              x={stage.x}
              y={100}
              w={stage.w}
              h={84}
              rounded
              stroke={stroke}
              strokeWidth={search && swapped ? 2.8 : 1.8}
              fill={search && swapped ? accent : undefined}
              dashed={faded}
            />
            <T x={stage.x + stage.w / 2} y={128} weight={600} fill={faded ? MUTED : INK}>
              {stage.title}
            </T>
            <T x={stage.x + stage.w / 2} y={160} fill={faded ? MUTED : search ? accent : INK} weight={search ? 600 : undefined}>
              {stage.sub}
            </T>
            {index < stages.length - 1 ? (
              <SketchArrow
                seedKey={`loop/arrow/${index}`}
                x1={stage.x + stage.w + 3}
                y1={142}
                x2={stages[index + 1]!.x - 3}
                y2={142}
                stroke={faded ? MUTED : INK}
                strokeWidth={1.7}
              />
            ) : null}
          </g>
        );
      })}
      <T x={57} y={214} fill={MUTED}>
        ครั้งเดียว
      </T>
      <T x={179} y={214} fill={MUTED}>
        ทุกคำถาม
      </T>
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 1: five cards become five rows on the shelf                    */
/* ------------------------------------------------------------------ */

export type IndexStep = 'cards' | 'rows' | 'labels' | 'percard';

const CARDS = [
  { n: '1', text: 'ลาพักร้อน' },
  { n: '2', text: 'ลาป่วย' },
  { n: '3', text: 'ประกัน' },
  { n: '4', text: 'เบิกเดินทาง' },
  { n: '5', text: 'WFH' },
];

/** The handbook's five cards on the left, the vec_chunks rows they become on the right. */
export function IndexDesk({ step }: { step: IndexStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const written = step !== 'cards';
  const labelled = step === 'labels';
  const lost = step === 'percard';
  return (
    <Svg label="การ์ดคู่มือ 5 ใบถูก embed เป็น 5 แถวใน vec_chunks; แถวหนึ่งมี rowid, vector 1,024 ตัว, ข้อความ และป้าย source/category">
      <T x={12} y={22} anchor="start" weight={600}>
        คู่มือ 5 ใบ
      </T>
      <T x={448} y={22} anchor="end" weight={600} mono>
        vec_chunks
      </T>
      {written ? (
        <T x={302} y={40} anchor="start" mono fill={MUTED}>
          1024 · ข้อความ
        </T>
      ) : null}

      {CARDS.map((card, index) => {
        const y = 58 + index * 40;
        const onlyRow = lost && index === 4;
        const rowGone = lost && index !== 4;
        return (
          <g key={card.n}>
            <SketchRect seedKey={`idx/card/${index}`} x={12} y={y} w={180} h={32} rounded stroke={INK} strokeWidth={1.6} />
            <T x={26} y={y + 16} anchor="start">
              {`${card.n} ${card.text}`}
            </T>
            <SketchRect
              seedKey={`idx/row/${index}`}
              x={268}
              y={y}
              w={180}
              h={32}
              stroke={onlyRow ? danger : rowGone ? MUTED : !written ? MUTED : labelled ? accent : INK}
              strokeWidth={onlyRow ? 2.6 : labelled ? 2.2 : written ? 1.6 : 1.2}
              dashed={!written || rowGone}
            />
            {written && !rowGone ? (
              <>
                <T x={282} y={y + 16} anchor="start" mono fill={onlyRow ? danger : INK}>
                  {card.n}
                </T>
                <T x={302} y={y + 16} anchor="start" mono fill={onlyRow ? danger : MUTED}>
                  1024
                </T>
                <T x={346} y={y + 16} anchor="start" fill={onlyRow ? danger : INK}>
                  {card.text}
                </T>
              </>
            ) : null}
            {rowGone ? (
              <T x={438} y={y + 16} anchor="end" fill={MUTED}>
                ✗
              </T>
            ) : null}
          </g>
        );
      })}

      {written ? (
        <>
          <SketchArrow seedKey="idx/embed" x1={198} y1={148} x2={264} y2={148} stroke={INK} strokeWidth={1.8} />
          <T x={231} y={126} mono fill={MUTED}>
            embed
          </T>
        </>
      ) : null}

      {!written ? (
        <T x={358} y={278} fill={MUTED}>
          ยังไม่มีแถว
        </T>
      ) : null}
      {labelled ? (
        <>
          <T x={448} y={278} anchor="end" fill={accent} weight={600}>
            source: employee-handbook.md
          </T>
          <T x={448} y={302} anchor="end" fill={accent} weight={600}>
            category: hr
          </T>
        </>
      ) : null}
      {lost ? (
        <T x={448} y={278} anchor="end" fill={danger} weight={600}>
          ลบทุกครั้ง → เหลือใบสุดท้าย
        </T>
      ) : null}
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 2: the question standing among the cards                       */
/* ------------------------------------------------------------------ */

export type MapStep = 'query' | 'knn' | 'sql' | 'distance' | 'noise' | 'wrong';

// The question at (140, 165), the ring at 125 around it. The two cards the top-2 run returned (#1, #2)
// sit inside the ring; the two the backwards sort returned (#3, #5) sit farthest out; #4 is the card
// neither run printed a distance for, so it carries no number on any step.
const CARDS_ON_MAP = [
  { n: '1', x: 75, y: 110 },
  { n: '2', x: 70, y: 205 },
  { n: '4', x: 250, y: 70 },
  { n: '5', x: 310, y: 120 },
  { n: '3', x: 395, y: 270 },
];
const NEAR = ['1', '2'];
const FAR = ['3', '5'];

/** The question point, the ring around the k nearest cards, and the distances the run printed. */
export function SearchDesk({ step }: { step: MapStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const warning = roleColour('warning');
  const ring = step === 'knn' || step === 'sql' || step === 'distance' || step === 'noise';
  const wrong = step === 'wrong';
  const colourOf = (n: string) => {
    if (wrong) return FAR.includes(n) ? danger : MUTED;
    if (ring && NEAR.includes(n)) return n === '2' && step === 'noise' ? warning : accent;
    return INK;
  };
  return (
    <Svg label="คำถามเป็นจุดหนึ่งบนแผนที่ การ์ดห้าใบอยู่รอบ ๆ สองใบที่ใกล้สุดอยู่ในวง k = 2 พร้อม distance ที่พิมพ์ออกมา">
      <T x={12} y={22} anchor="start" weight={600}>
        การ์ด 5 ใบกับคำถาม
      </T>
      <T x={448} y={22} anchor="end" fill={MUTED}>
        ระยะ = distance
      </T>

      {ring ? (
        <SketchEllipse seedKey="map/ring" cx={140} cy={165} w={250} h={250} stroke={accent} strokeWidth={2} dashed />
      ) : null}

      <SketchEllipse seedKey="map/q" cx={140} cy={165} w={20} h={20} stroke={accent} strokeWidth={2.4} fill={accent} />
      <T x={140} y={182} fill={accent} weight={600}>
        คำถาม
      </T>

      {CARDS_ON_MAP.map((card) => {
        const colour = colourOf(card.n);
        const lit = wrong ? FAR.includes(card.n) : ring && NEAR.includes(card.n);
        return (
          <g key={card.n}>
            <T x={card.x} y={card.y - 20} fill={colour} weight={lit ? 600 : undefined}>
              {`#${card.n}`}
            </T>
            <SketchEllipse
              seedKey={`map/p/${card.n}`}
              cx={card.x}
              cy={card.y}
              w={20}
              h={20}
              stroke={colour}
              strokeWidth={lit ? 2.4 : 1.6}
              fill={lit ? colour : undefined}
            />
          </g>
        );
      })}

      {ring ? (
        <>
          <T x={75} y={138} mono fill={accent} weight={600}>
            0.4927
          </T>
          <T x={96} y={205} anchor="start" mono fill={step === 'noise' ? warning : accent} weight={600}>
            0.5287
          </T>
        </>
      ) : null}
      {step === 'noise' ? (
        <T x={140} y={250} fill={warning} weight={600}>
          ไม่ตอบ
        </T>
      ) : null}

      {wrong ? (
        <>
          <T x={395} y={292} mono fill={danger} weight={600}>
            0.6622
          </T>
          <T x={310} y={142} mono fill={danger} weight={600}>
            0.5794
          </T>
        </>
      ) : null}

      {step === 'sql' ? (
        <T x={12} y={306} anchor="start" mono>
          MATCH ? · k = 2 · ORDER BY distance
        </T>
      ) : null}
      {step === 'distance' ? (
        <T x={12} y={306} anchor="start" mono fill={accent} weight={600}>
          0.4927 &lt; 0.5287
        </T>
      ) : null}
      {wrong ? (
        <T x={12} y={306} anchor="start" fill={danger} weight={600}>
          ไกลสุด 2 ใบ
        </T>
      ) : null}
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Topic 3: two hits numbered into the context of one order slip        */
/* ------------------------------------------------------------------ */

export type AnswerStep = 'hits' | 'context' | 'prompt' | 'answer' | 'noguard';

const HITS = [
  { rowid: '1', distance: '0.4927', text: 'ลาพักร้อน 10/15' },
  { rowid: '2', distance: '0.5287', text: 'ลาป่วย' },
];

/** The two matched cards, the numbered context lines, the rules on the slip, and the answer. */
export function AnswerDesk({ step }: { step: AnswerStep }) {
  const accent = roleColour('accent');
  const success = roleColour('success');
  const danger = roleColour('danger');
  const hitsNow = step === 'hits';
  const numbered = step !== 'hits';
  const rules = step === 'prompt' || step === 'answer';
  const noRules = step === 'noguard';
  const answered = step === 'answer' || step === 'noguard';
  return (
    <Svg label="การ์ดสองใบที่ค้นได้ถูกใส่เลข 1 กับ 2 เป็น context ในใบสั่ง กฎบอกให้ใช้ข้อมูลนี้เท่านั้น แล้วครัวตอบ">
      <T x={12} y={22} anchor="start" weight={600}>
        ผลค้น k = 2
      </T>
      <T x={302} y={22} anchor="end" weight={600}>
        ใบสั่ง
      </T>

      {HITS.map((hit, index) => {
        const y = 36 + index * 40;
        return (
          <g key={hit.rowid}>
            <SketchRect
              seedKey={`ans/hit/${index}`}
              x={12}
              y={y}
              w={290}
              h={34}
              rounded
              stroke={hitsNow ? INK : MUTED}
              strokeWidth={hitsNow ? 1.8 : 1.4}
              dashed={!hitsNow}
            />
            <T x={24} y={y + 17} anchor="start" mono fill={hitsNow ? INK : MUTED}>
              {hit.rowid}
            </T>
            <T x={44} y={y + 17} anchor="start" mono fill={hitsNow ? accent : MUTED} weight={hitsNow ? 600 : undefined}>
              {hit.distance}
            </T>
            <T x={112} y={y + 17} anchor="start" fill={hitsNow ? INK : MUTED}>
              {hit.text}
            </T>
          </g>
        );
      })}

      <SketchArrow seedKey="ans/into" x1={157} y1={116} x2={157} y2={128} stroke={numbered ? INK : MUTED} strokeWidth={1.8} />

      <SketchRect
        seedKey="ans/slip"
        x={12}
        y={130}
        w={290}
        h={164}
        rounded
        stroke={noRules ? danger : INK}
        strokeWidth={noRules ? 2.6 : 1.8}
      />

      {rules ? (
        <>
          <T x={24} y={152} anchor="start" fill={accent} weight={600}>
            ใช้ข้อมูลนี้เท่านั้น
          </T>
          <T x={24} y={178} anchor="start" fill={accent} weight={600}>
            ไม่พบ → บอกว่าไม่พบ
          </T>
        </>
      ) : null}
      {noRules ? (
        <T x={24} y={152} anchor="start" fill={danger} weight={600}>
          ไม่มีกฎ
        </T>
      ) : null}
      {numbered || rules ? (
        <SketchLine seedKey="ans/sep" x1={24} y1={196} x2={290} y2={196} stroke={MUTED} strokeWidth={1.2} dashed />
      ) : null}

      {numbered ? (
        <>
          <T x={24} y={218} anchor="start">
            [1] ลาพักร้อน 10/15
          </T>
          <T x={24} y={244} anchor="start">
            [2] ลาป่วย
          </T>
        </>
      ) : null}
      <T x={24} y={274} anchor="start">
        ถาม: ลาพักร้อนกี่วัน
      </T>

      <SketchArrow seedKey="ans/to-llm" x1={304} y1={190} x2={328} y2={190} stroke={answered ? INK : MUTED} strokeWidth={1.8} />
      <SketchRect
        seedKey="ans/llm"
        x={330}
        y={152}
        w={118}
        h={76}
        rounded
        stroke={noRules ? danger : INK}
        strokeWidth={noRules ? 2.6 : 1.7}
      />
      <T x={389} y={178} weight={600}>
        ครัว
      </T>
      <T x={389} y={204} fill={MUTED}>
        LLM
      </T>

      {step === 'answer' ? (
        <T x={389} y={250} fill={success} weight={600}>
          AI: 10/15 วัน
        </T>
      ) : null}
      {noRules ? (
        <T x={389} y={250} fill={danger} weight={600}>
          AI: 6 วัน
        </T>
      ) : null}
    </Svg>
  );
}
