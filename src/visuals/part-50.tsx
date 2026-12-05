// Part 50's drawings: the store's cabinet of shelves and envelopes, the two tables that hold one
// memory, put writing both, and search reading the index back. One drawing per idea, growing by `step`.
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

/** A shelf of the cabinet: the namespace tag and the envelopes under it. */
function Shelf({ y, tag, envelopes }: { y: number; tag: string; envelopes: { label: string; x: number; w: number }[] }) {
  return (
    <>
      <SketchRect seedKey={`shelf/tag/${tag}`} x={52} y={y} w={176} h={26} rounded stroke={MUTED} strokeWidth={1.4} />
      <T x={140} y={y + 13} size={16} mono fill={MUTED}>
        {tag}
      </T>
      {envelopes.map((envelope) => (
        <g key={envelope.label}>
          <SketchRect
            seedKey={`shelf/env/${tag}/${envelope.label}`}
            x={envelope.x}
            y={y + 34}
            w={envelope.w}
            h={32}
            rounded
            stroke={INK}
            strokeWidth={1.8}
          />
          <T x={envelope.x + envelope.w / 2} y={y + 50} size={16} mono>
            {envelope.label}
          </T>
        </g>
      ))}
      <SketchRect seedKey={`shelf/board/${tag}`} x={44} y={y + 76} w={372} h={6} stroke={INK} strokeWidth={1.4} />
    </>
  );
}

/** The drawer of a thread (Part 41) beside the store's cabinet (Part 49): the same place, two scopes. */
export function StoreBridge({ step }: { step: 'drawer' | 'store' }) {
  if (step === 'drawer') {
    return (
      <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="ลิ้นชัก checkpointer แยกช่องตามเลขโต๊ะ อยู่ใน RAM" fontFamily="var(--rs-font)">
        <SketchRect seedKey="sb/drawer" x={50} y={56} w={360} h={190} rounded stroke={INK} strokeWidth={2} />
        <T x={230} y={84} size={18} weight={700}>
          checkpointer
        </T>
        <T x={230} y={108} size={16} fill={MUTED}>
          ลิ้นชักต่อโต๊ะ
        </T>
        <SketchRect seedKey="sb/a" x={68} y={124} w={150} h={100} rounded stroke={INK} strokeWidth={1.8} />
        <T x={143} y={154} size={17} weight={600}>
          โต๊ะ a
        </T>
        <T x={143} y={188} size={16} mono fill={MUTED}>
          state
        </T>
        <SketchRect seedKey="sb/b" x={242} y={124} w={150} h={100} rounded stroke={INK} strokeWidth={1.8} />
        <T x={317} y={154} size={17} weight={600}>
          โต๊ะ b
        </T>
        <T x={317} y={188} size={16} mono fill={MUTED}>
          state
        </T>
        <SketchRect seedKey="sb/ram" x={195} y={262} w={70} h={30} rounded stroke={MUTED} strokeWidth={1.6} dashed />
        <T x={230} y={277} size={16} mono fill={MUTED}>
          RAM
        </T>
      </svg>
    );
  }
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label="store เป็นตู้กลาง แยกชั้นตาม namespace แต่ละชั้นมีซองที่ป้ายชื่อคือ key" fontFamily="var(--rs-font)">
      <SketchRect seedKey="sb/cabinet" x={40} y={36} w={380} h={224} rounded stroke={INK} strokeWidth={2} />
      <T x={230} y={60} size={18} weight={700}>
        store (ตู้กลาง)
      </T>
      <Shelf y={76} tag="user-1/memories" envelopes={[{ label: 'pref-food', x: 52, w: 120 }, { label: 'pref-drink', x: 180, w: 126 }]} />
      <Shelf y={168} tag="user-2/memories" envelopes={[{ label: 'pref-food', x: 52, w: 120 }]} />
      <SketchRect seedKey="sb/ram2" x={195} y={272} w={70} h={28} rounded stroke={MUTED} strokeWidth={1.6} dashed />
      <T x={230} y={286} size={16} mono fill={MUTED}>
        RAM
      </T>
    </svg>
  );
}


/** Steps stacked top to bottom (a row of four is too small on a phone), each joined to the next by an arrow down. */
export function Stack({ steps, highlight }: { steps: string[]; highlight?: number }) {
  const W = 380;
  const BOX = 40;
  const GAP = 22;
  const H = 12 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((step, index) => {
        const y = 6 + index * (BOX + GAP);
        const lit = highlight === index;
        return (
          <g key={index}>
            <SketchRect seedKey={`ps/${index}`} x={40} y={y} w={W - 80} h={BOX} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.8 : 1.6} fill={lit ? accent : undefined} />
            <T x={W / 2} y={y + BOX / 2} mono weight={lit ? 600 : undefined}>
              {step}
            </T>
            {index < steps.length - 1 ? (
              <SketchArrow seedKey={`ps/a/${index}`} x1={W / 2} y1={y + BOX + 2} x2={W / 2} y2={y + BOX + GAP - 2} stroke={INK} strokeWidth={1.8} />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}

export type CabinetMark = 'link' | 'memories' | 'vector' | 'namespace';

/** One memory, two tables: the envelope in `memories` and its index card in `memory_vectors`, same number. */
export function Cabinet({ highlight, missing }: { highlight?: CabinetMark; missing?: 'load' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const left = highlight === 'memories';
  const right = highlight === 'vector';
  const link = highlight === 'link';
  const ns = highlight === 'namespace';
  const broken = missing === 'load';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="ตาราง memories เก็บซองของจริง ตาราง memory_vectors เก็บบัตรดัชนี เลข rowid เดียวกันเชื่อมสองตาราง"
      fontFamily="var(--rs-font)"
    >
      <SketchRect
        seedKey="cab/ns"
        x={88}
        y={6}
        w={284}
        h={32}
        rounded
        stroke={ns ? accent : MUTED}
        strokeWidth={ns ? 2.6 : 1.6}
        fill={ns ? accent : undefined}
      />
      <T x={230} y={22} size={16} mono fill={ns ? INK : MUTED}>
        namespace user-1/memories
      </T>

      <SketchRect
        seedKey="cab/left"
        x={10}
        y={56}
        w={190}
        h={234}
        rounded
        stroke={left ? accent : INK}
        strokeWidth={left ? 2.8 : 2}
        fill={left ? accent : undefined}
      />
      <T x={22} y={78} size={17} anchor="start" mono weight={700}>
        memories
      </T>
      <T x={28} y={118} size={16} anchor="start" fill={MUTED}>
        id
      </T>
      <T x={86} y={118} size={16} anchor="start" fill={MUTED}>
        key
      </T>
      {[
        ['1', 'pref-food'],
        ['2', 'pref-drink'],
        ['3', 'pref-work'],
      ].map(([id, key], index) => (
        <g key={key}>
          <T x={28} y={150 + index * 34} size={16} anchor="start" mono fill={link && index === 0 ? accent : INK} weight={link && index === 0 ? 700 : undefined}>
            {id}
          </T>
          <T x={86} y={150 + index * 34} size={16} anchor="start" mono>
            {key}
          </T>
        </g>
      ))}

      <SketchRect
        seedKey="cab/right"
        x={270}
        y={56}
        w={180}
        h={234}
        rounded
        stroke={broken ? danger : right ? accent : INK}
        strokeWidth={broken ? 2.6 : right ? 2.8 : 2}
        fill={right ? accent : undefined}
        dashed={broken}
      />
      <T x={282} y={78} size={17} anchor="start" mono weight={700}>
        memory_vectors
      </T>
      <T x={438} y={272} size={16} anchor="end" mono fill={MUTED}>
        vec0
      </T>
      {broken ? (
        <>
          <T x={360} y={172} size={26} fill={danger} weight={700}>
            ✗
          </T>
          <T x={360} y={204} size={16} fill={danger}>
            สร้างไม่ได้
          </T>
        </>
      ) : (
        <>
          <T x={282} y={118} size={16} anchor="start" fill={MUTED}>
            rowid
          </T>
          <T x={352} y={118} size={16} anchor="start" fill={MUTED}>
            embedding
          </T>
          {['1', '2', '3'].map((id, index) => (
            <g key={id}>
              <T x={282} y={150 + index * 34} size={16} anchor="start" mono fill={link && index === 0 ? accent : INK} weight={link && index === 0 ? 700 : undefined}>
                {id}
              </T>
              <T x={352} y={150 + index * 34} size={16} anchor="start" mono fill={MUTED}>
                1024
              </T>
            </g>
          ))}
        </>
      )}

      <SketchArrow
        seedKey="cab/link"
        x1={202}
        y1={150}
        x2={268}
        y2={150}
        stroke={broken ? danger : link ? accent : MUTED}
        strokeWidth={link ? 2.8 : 1.8}
        dashed={!link}
      />
      <T x={235} y={128} size={16} mono fill={link ? accent : MUTED} weight={link ? 700 : undefined}>
        rowid
      </T>
    </svg>
  );
}

export type PutMark = 'embed' | 'memories' | 'vector' | 'transaction';

/** put: the value is fingerprinted by embed, then written to both tables with one number, inside a transaction. */
export function Put({ highlight, bad, missing, mark }: { highlight?: PutMark; bad?: 'upsert'; missing?: 'vector'; mark?: 'async' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const embed = highlight === 'embed';
  const memories = highlight === 'memories';
  const vector = highlight === 'vector';
  const transaction = highlight === 'transaction';
  const broken = missing === 'vector';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="put: ค่า value ผ่าน embed เป็นเวกเตอร์ 1024 ตัว แล้วเขียนลง memories และ memory_vectors ด้วยเลขเดียวกัน ใน transaction"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="put/value" x={14} y={12} w={150} h={40} rounded stroke={INK} strokeWidth={1.8} />
      <T x={89} y={32} size={16} mono>
        value {'{…}'}
      </T>
      <SketchArrow seedKey="put/a1" x1={166} y1={32} x2={184} y2={32} stroke={embed ? accent : INK} strokeWidth={embed ? 2.6 : 1.8} />
      <SketchRect
        seedKey="put/embed"
        x={186}
        y={12}
        w={88}
        h={40}
        rounded
        stroke={embed ? accent : INK}
        strokeWidth={embed ? 2.8 : 1.8}
        fill={embed ? accent : undefined}
      />
      <T x={230} y={32} size={16} mono weight={600}>
        embed
      </T>
      <SketchArrow seedKey="put/a2" x1={276} y1={32} x2={294} y2={32} stroke={embed ? accent : INK} strokeWidth={embed ? 2.6 : 1.8} />
      <SketchRect seedKey="put/vec" x={296} y={12} w={150} h={40} rounded stroke={INK} strokeWidth={1.8} />
      <T x={371} y={32} size={16} mono>
        1024 ตัวเลข
      </T>

      <SketchRect
        seedKey="put/tx"
        x={6}
        y={76}
        w={448}
        h={240}
        rounded
        stroke={transaction ? accent : MUTED}
        strokeWidth={transaction ? 3 : 1.6}
        dashed
        fill={transaction ? accent : undefined}
      />
      <T x={230} y={290} size={16} mono fill={transaction ? accent : MUTED} weight={transaction ? 700 : undefined}>
        {mark === 'async' ? 'transaction (sync)' : 'transaction'}
      </T>
      {mark === 'async' ? (
        <T x={230} y={64} size={16} mono fill={MUTED}>
          async
        </T>
      ) : null}

      <SketchArrow seedKey="put/in1" x1={89} y1={54} x2={89} y2={104} stroke={INK} strokeWidth={1.8} />
      <T x={99} y={94} size={16} anchor="start" mono fill={MUTED}>
        id 1
      </T>
      <SketchArrow seedKey="put/in2" x1={371} y1={54} x2={371} y2={104} stroke={INK} strokeWidth={1.8} />
      <T x={381} y={94} size={16} anchor="start" mono fill={MUTED}>
        id 1
      </T>

      <SketchRect
        seedKey="put/left"
        x={14}
        y={106}
        w={200}
        h={164}
        rounded
        stroke={memories ? accent : INK}
        strokeWidth={memories ? 2.8 : 2}
        fill={memories ? accent : undefined}
      />
      <T x={26} y={128} size={17} anchor="start" mono weight={700}>
        memories
      </T>
      {[
        ['1', 'pref-food'],
        ['2', 'pref-drink'],
      ].map(([id, key], index) => (
        <g key={key}>
          <T x={36} y={168 + index * 34} size={16} anchor="start" mono>
            {id}
          </T>
          <T x={98} y={168 + index * 34} size={16} anchor="start" mono>
            {key}
          </T>
        </g>
      ))}

      <SketchRect
        seedKey="put/right"
        x={246}
        y={106}
        w={200}
        h={164}
        rounded
        stroke={broken ? danger : vector ? accent : INK}
        strokeWidth={broken ? 2.6 : vector ? 2.8 : 2}
        fill={vector ? accent : undefined}
        dashed={broken}
      />
      <T x={258} y={128} size={17} anchor="start" mono weight={700}>
        memory_vectors
      </T>
      {broken ? (
        <T x={346} y={196} size={16} fill={danger} weight={600}>
          ไม่มีบัตร
        </T>
      ) : (
        <>
          <T x={268} y={168} size={16} anchor="start" mono>
            1
          </T>
          <T x={336} y={168} size={16} anchor="start" mono fill={MUTED}>
            1024
          </T>
          <T x={268} y={202} size={16} anchor="start" mono>
            2
          </T>
          <T x={336} y={202} size={16} anchor="start" mono fill={MUTED}>
            1024
          </T>
          {bad === 'upsert' ? (
            <T x={268} y={252} size={16} anchor="start" mono fill={danger} weight={600}>
              UPSERT ✗
            </T>
          ) : null}
        </>
      )}
    </svg>
  );
}

export type SearchMark = 'k' | 'filter' | 'join' | 'score';

const ROWS: { shelf: string; key: string; distance: number }[] = [
  { shelf: 'user-1', key: 'pref-food', distance: 0.1591 },
  { shelf: 'user-1', key: 'pref-drink', distance: 0.1711 },
  { shelf: 'user-1', key: 'pref-work', distance: 0.2054 },
];
const OTHER = { shelf: 'user-2', key: 'pref-food', distance: 0.1461 };

/** search: the question becomes a vector, the index answers k rows with a distance, memories gives the text back. */
export function Search({
  step,
  highlight,
  leak,
}: {
  step: 'knn' | 'join';
  highlight?: SearchMark;
  /** Another shelf's index card comes first because the query never filtered on namespace. */
  leak?: boolean;
}) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const joined = step === 'join';
  const rows = leak ? [OTHER, ...ROWS] : ROWS;
  const firstY = leak ? 176 : 182;
  const pitch = leak ? 28 : 30;
  const filterLit = highlight === 'filter';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="search: คำถามผ่าน embed เป็นเวกเตอร์ ขอ k ใบที่ใกล้สุดจากกล่องบัตรดัชนี แล้วเปิดซองจริงด้วย rowid เป็นคะแนน"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="se/query" x={10} y={8} w={170} h={48} rounded stroke={INK} strokeWidth={1.8} />
      <T x={95} y={24} size={16}>
        ผู้ใช้ชอบ
      </T>
      <T x={95} y={44} size={16}>
        อาหารอะไร
      </T>
      <SketchArrow seedKey="se/a1" x1={182} y1={32} x2={200} y2={32} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="se/embed" x={202} y={8} w={72} h={48} rounded stroke={INK} strokeWidth={1.8} />
      <T x={238} y={32} size={16} mono>
        embed
      </T>
      <SketchArrow seedKey="se/a2" x1={276} y1={32} x2={292} y2={32} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="se/chip" x={294} y={12} w={124} h={40} rounded stroke={INK} strokeWidth={1.8} />
      <T x={356} y={32} size={16} mono>
        1024 ตัวเลข
      </T>
      <SketchArrow seedKey="se/down" x1={300} y1={54} x2={300} y2={102} stroke={INK} strokeWidth={1.8} />

      <SketchRect
        seedKey="se/ns"
        x={leak ? 8 : 24}
        y={leak ? 60 : 62}
        w={leak ? 278 : 200}
        h={leak ? 32 : 28}
        rounded
        stroke={filterLit || leak ? (leak ? danger : accent) : MUTED}
        strokeWidth={filterLit || leak ? 2.6 : 1.6}
        fill={filterLit ? accent : undefined}
      />
      <T x={leak ? 147 : 124} y={76} size={16} mono fill={leak ? danger : INK}>
        {leak ? 'ไม่ได้กรอง namespace' : 'namespace = user-1'}
      </T>

      <SketchRect
        seedKey="se/k"
        x={366}
        y={62}
        w={84}
        h={28}
        rounded
        stroke={highlight === 'k' ? accent : MUTED}
        strokeWidth={highlight === 'k' ? 2.6 : 1.6}
        fill={highlight === 'k' ? accent : undefined}
      />
      <T x={408} y={76} size={16} mono>
        k = 3
      </T>

      <SketchRect seedKey="se/box" x={10} y={104} w={440} h={212} rounded stroke={INK} strokeWidth={2} />
      <T x={24} y={120} size={17} anchor="start" weight={700}>
        ผลลัพธ์
      </T>
      <T x={432} y={120} size={16} anchor="end" mono fill={MUTED}>
        JOIN ด้วย rowid
      </T>

      <T x={32} y={150} size={16} anchor="start" fill={filterLit ? accent : MUTED} weight={filterLit ? 700 : undefined}>
        ชั้น
      </T>
      <T x={112} y={150} size={16} anchor="start" fill={MUTED}>
        key
      </T>
      <T x={232} y={150} size={16} anchor="start" fill={MUTED}>
        distance
      </T>
      {joined ? (
        <T x={342} y={150} size={16} anchor="start" fill={MUTED}>
          score
        </T>
      ) : null}

      {rows.map((row, index) => {
        const y = firstY + index * pitch;
        const bad = leak === true && index === 0;
        return (
          <g key={`${row.shelf}/${row.key}`}>
            <T x={32} y={y} size={16} anchor="start" mono fill={bad ? danger : filterLit ? accent : INK} weight={bad ? 700 : undefined}>
              {row.shelf}
            </T>
            <T x={112} y={y} size={16} anchor="start" mono fill={highlight === 'join' ? accent : INK}>
              {row.key}
            </T>
            <T x={232} y={y} size={16} anchor="start" mono fill={bad ? danger : INK}>
              {row.distance.toFixed(4)}
            </T>
            {joined ? (
              <T x={342} y={y} size={16} anchor="start" mono fill={highlight === 'score' ? accent : INK} weight={highlight === 'score' ? 700 : undefined}>
                {(1 - row.distance).toFixed(4)}
              </T>
            ) : null}
          </g>
        );
      })}

      {highlight === 'score' ? (
        <T x={230} y={292} size={16} mono fill={accent} weight={600}>
          score = 1 - distance
        </T>
      ) : null}
    </svg>
  );
}
