// Part 50's drawings: the store moving from RAM into one SQLite file, the two tables that hold one
// memory, put writing both inside one transaction, and search reading the index back.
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

/** The store of Part 49 in RAM (`ram`) and the same store inside one file on disk (`file`). */
export function Store({ step }: { step: 'ram' | 'file' }) {
  const accent = roleColour('accent');
  const file = step === 'file';
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 278"
      role="img"
      aria-label={file ? 'store ของเราอยู่ในไฟล์ data/memory.db บนดิสก์' : 'store ของ Part 49 อยู่ใน RAM ปิดโปรเซสแล้วหาย'}
      fontFamily="var(--rs-font)"
    >
      <SketchRect
        seedKey={`st/${step}`}
        x={26}
        y={18}
        w={408}
        h={238}
        rounded
        stroke={file ? INK : MUTED}
        strokeWidth={file ? 2 : 1.5}
        dashed={!file}
      />
      <T x={230} y={42} mono={file} fill={file ? INK : MUTED} weight={file ? 600 : undefined}>
        {file ? 'data/memory.db' : 'RAM'}
      </T>

      <SketchRect seedKey="st/box" x={54} y={62} w={352} h={170} rounded stroke={INK} strokeWidth={2} />
      <T x={230} y={88} size={18} weight={700}>
        store
      </T>
      <T x={230} y={116} mono fill={file ? accent : MUTED} weight={file ? 600 : undefined}>
        {file ? 'SqliteMemoryStore' : 'InMemoryStore'}
      </T>
      <T x={230} y={148} mono fill={MUTED}>
        user-1/memories
      </T>
      <SketchRect seedKey="st/env1" x={88} y={166} w={128} h={38} rounded stroke={INK} strokeWidth={1.8} />
      <T x={152} y={185} mono>
        pref-food
      </T>
      <SketchRect seedKey="st/env2" x={244} y={166} w={128} h={38} rounded stroke={INK} strokeWidth={1.8} />
      <T x={308} y={185} mono>
        pref-drink
      </T>
    </svg>
  );
}

export type TablesMark = 'memories' | 'vector' | 'link' | 'namespace';

/** One memory is two rows with the same number: the envelope in `memories`, its index card in the vec0 table. */
export function Tables({ highlight }: { highlight?: TablesMark }) {
  const accent = roleColour('accent');
  const memories = highlight === 'memories';
  const vector = highlight === 'vector';
  const link = highlight === 'link';
  const ns = highlight === 'namespace';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 268"
      role="img"
      aria-label="ตาราง memories เก็บแถวของข้อความ ตาราง memory_vectors เป็นตาราง vec0 เก็บเวกเตอร์ ผูกกันด้วย memories.id = rowid และ namespace ชุดเดียว"
      fontFamily="var(--rs-font)"
    >
      <SketchRect
        seedKey="tb/left"
        x={14}
        y={18}
        w={176}
        h={182}
        rounded
        stroke={memories ? accent : INK}
        strokeWidth={memories ? 2.8 : 2}
        fill={memories ? accent : undefined}
      />
      <T x={26} y={42} size={17} anchor="start" mono weight={700}>
        memories
      </T>
      <T x={30} y={74} anchor="start" mono fill={MUTED}>
        id
      </T>
      <T x={78} y={74} anchor="start" mono fill={MUTED}>
        key
      </T>
      {[
        ['1', 'pref-food'],
        ['2', 'pref-drink'],
        ['3', 'pref-work'],
      ].map(([id, key], index) => (
        <g key={key}>
          <T x={30} y={106 + index * 28} anchor="start" mono fill={link && index === 0 ? accent : INK} weight={link && index === 0 ? 600 : undefined}>
            {id}
          </T>
          <T x={78} y={106 + index * 28} anchor="start" mono fill={link && index === 0 ? accent : INK} weight={link && index === 0 ? 600 : undefined}>
            {key}
          </T>
        </g>
      ))}

      <SketchRect
        seedKey="tb/right"
        x={270}
        y={18}
        w={176}
        h={182}
        rounded
        stroke={vector ? accent : INK}
        strokeWidth={vector ? 2.8 : 2}
        fill={vector ? accent : undefined}
      />
      <T x={282} y={42} size={17} anchor="start" mono weight={700}>
        memory_vectors
      </T>
      <T x={286} y={74} anchor="start" mono fill={MUTED}>
        rowid
      </T>
      <T x={344} y={74} anchor="start" mono fill={MUTED}>
        embedding
      </T>
      {['1', '2', '3'].map((id, index) => (
        <g key={id}>
          <T x={286} y={106 + index * 28} anchor="start" mono fill={link && index === 0 ? accent : INK} weight={link && index === 0 ? 600 : undefined}>
            {id}
          </T>
          <T x={344} y={106 + index * 28} anchor="start" mono fill={MUTED}>
            1024
          </T>
        </g>
      ))}

      <SketchArrow
        seedKey="tb/link"
        x1={192}
        y1={106}
        x2={268}
        y2={106}
        stroke={link ? accent : MUTED}
        strokeWidth={link ? 2.6 : 1.6}
        dashed={!link}
      />
      <T x={230} y={86} mono fill={link ? accent : MUTED} weight={link ? 600 : undefined}>
        rowid
      </T>

      <SketchRect
        seedKey="tb/ns"
        x={14}
        y={200}
        w={432}
        h={46}
        rounded
        stroke={ns ? accent : MUTED}
        strokeWidth={ns ? 2.6 : 1.5}
        fill={ns ? accent : undefined}
      />
      <T x={230} y={223} mono fill={ns ? INK : MUTED} weight={ns ? 600 : undefined}>
        namespace = sqlite-user-1/memories
      </T>
    </svg>
  );
}

export type PutMark = 'embed' | 'memories' | 'vector' | 'transaction';

/** put: the value is embedded, then the text and its vector are written to both tables inside one transaction. */
export function Put({ highlight, warn, missing }: { highlight?: PutMark; warn?: 'await'; missing?: 'vector' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const embed = highlight === 'embed';
  const memories = highlight === 'memories';
  const vector = highlight === 'vector';
  const transaction = highlight === 'transaction';
  const broken = missing === 'vector';
  const sync = warn === 'await';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 280"
      role="img"
      aria-label="put: value ผ่าน embed เป็นเวกเตอร์ 1024 ตัว แล้วเขียนลง memories และ memory_vectors ด้วยเลขเดียวกัน ใน transaction"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="pt/value" x={6} y={6} w={142} h={44} rounded stroke={INK} strokeWidth={1.8} />
      <T x={77} y={28} mono>
        value (JSON)
      </T>
      <SketchArrow seedKey="pt/a1" x1={150} y1={28} x2={164} y2={28} stroke={INK} strokeWidth={1.8} />
      <SketchRect
        seedKey="pt/embed"
        x={166}
        y={6}
        w={86}
        h={44}
        rounded
        stroke={embed ? accent : INK}
        strokeWidth={embed ? 2.8 : 1.8}
        fill={embed ? accent : undefined}
      />
      <T x={209} y={28} mono weight={embed ? 600 : undefined}>
        embed
      </T>
      <SketchArrow seedKey="pt/a2" x1={254} y1={28} x2={268} y2={28} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="pt/vec" x={270} y={6} w={184} h={44} rounded stroke={INK} strokeWidth={1.8} />
      <T x={362} y={28} mono>
        1024 ตัวเลข
      </T>

      <SketchRect
        seedKey="pt/tx"
        x={6}
        y={84}
        w={448}
        h={174}
        rounded
        dashed
        stroke={transaction ? accent : MUTED}
        strokeWidth={transaction ? 3 : 1.6}
        fill={transaction ? accent : undefined}
      />
      <T x={230} y={241} mono fill={sync ? danger : transaction ? accent : MUTED} weight={transaction ? 700 : undefined}>
        {sync ? 'transaction (sync)' : 'transaction'}
      </T>
      {sync ? (
        <T x={230} y={70} mono fill={danger} weight={600}>
          await ✗
        </T>
      ) : null}

      <SketchArrow seedKey="pt/d1" x1={77} y1={52} x2={77} y2={100} stroke={INK} strokeWidth={1.8} />
      <T x={86} y={70} anchor="start" mono fill={MUTED}>
        JSON
      </T>
      <SketchArrow seedKey="pt/d2" x1={362} y1={52} x2={362} y2={100} stroke={INK} strokeWidth={1.8} />
      <T x={371} y={70} anchor="start" mono fill={MUTED}>
        เวกเตอร์
      </T>

      <SketchRect
        seedKey="pt/left"
        x={16}
        y={102}
        w={200}
        h={116}
        rounded
        stroke={memories ? accent : INK}
        strokeWidth={memories ? 2.8 : 2}
        fill={memories ? accent : undefined}
      />
      <T x={30} y={126} size={17} anchor="start" mono weight={700}>
        memories
      </T>
      {[
        ['1', 'pref-food'],
        ['2', 'pref-drink'],
      ].map(([id, key], index) => (
        <g key={key}>
          <T x={34} y={158 + index * 32} anchor="start" mono>
            {id}
          </T>
          <T x={90} y={158 + index * 32} anchor="start" mono>
            {key}
          </T>
        </g>
      ))}

      <SketchRect
        seedKey="pt/right"
        x={244}
        y={102}
        w={200}
        h={116}
        rounded
        stroke={broken ? danger : vector ? accent : INK}
        strokeWidth={broken ? 2.6 : vector ? 2.8 : 2}
        fill={vector ? accent : undefined}
        dashed={broken}
      />
      <T x={258} y={126} size={17} anchor="start" mono weight={700}>
        memory_vectors
      </T>
      {broken ? (
        <T x={344} y={180} fill={danger} weight={600}>
          ไม่มีบัตร
        </T>
      ) : (
        [
          ['1', '1024'],
          ['2', '1024'],
        ].map(([id, dims], index) => (
          <g key={id}>
            <T x={262} y={158 + index * 32} anchor="start" mono>
              {id}
            </T>
            <T x={318} y={158 + index * 32} anchor="start" mono fill={MUTED}>
              {dims}
            </T>
          </g>
        ))
      )}
    </svg>
  );
}

export type SearchMark = 'k' | 'filter' | 'join';

/** The rows of a search, taken from the runs the slides print: `distance` and `score = 1 - distance`. */
const ROWS = [
  { namespace: 'user-1', key: 'pref-food', distance: 0.1591 },
  { namespace: 'user-1', key: 'pref-drink', distance: 0.1711 },
  { namespace: 'user-1', key: 'pref-work', distance: 0.2054 },
];
const OTHER = { namespace: 'user-2', key: 'pref-food', distance: 0.1461 };

/** search: the question becomes a vector, the index answers k rows with a distance, memories gives the text back. */
export function Search({
  step,
  highlight,
  leak,
}: {
  step: 'knn' | 'join';
  highlight?: SearchMark;
  /** Another namespace's card comes first because the query never filtered on namespace. */
  leak?: boolean;
}) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const joined = step === 'join';
  const rows = leak ? [OTHER, ...ROWS.slice(0, 2)] : ROWS;
  const filterLit = highlight === 'filter';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 286"
      role="img"
      aria-label="search: คำถามผ่าน embed เป็นเวกเตอร์ ขอ k ใบที่ใกล้สุดใน namespace เดียวกัน แล้ว JOIN กลับไปเอา key กับ value พร้อม score"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="se/query" x={6} y={6} w={168} h={52} rounded stroke={INK} strokeWidth={1.8} />
      <T x={90} y={22}>
        ผู้ใช้ชอบ
      </T>
      <T x={90} y={42}>
        อาหารอะไร
      </T>
      <SketchArrow seedKey="se/a1" x1={176} y1={32} x2={192} y2={32} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="se/embed" x={194} y={6} w={76} h={52} rounded stroke={INK} strokeWidth={1.8} />
      <T x={232} y={32} mono>
        embed
      </T>
      <SketchArrow seedKey="se/a2" x1={272} y1={32} x2={288} y2={32} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="se/chip" x={290} y={6} w={164} h={52} rounded stroke={INK} strokeWidth={1.8} />
      <T x={372} y={32} mono>
        1024 ตัวเลข
      </T>
      <SketchArrow seedKey="se/down" x1={300} y1={58} x2={300} y2={104} stroke={INK} strokeWidth={1.8} />

      <SketchRect
        seedKey="se/ns"
        x={8}
        y={66}
        w={242}
        h={34}
        rounded
        stroke={leak ? danger : filterLit ? accent : MUTED}
        strokeWidth={leak || filterLit ? 2.6 : 1.6}
        fill={filterLit ? accent : undefined}
      />
      <T x={129} y={83} mono fill={leak ? danger : INK} weight={leak ? 600 : undefined}>
        {leak ? 'ไม่ได้กรอง namespace' : 'namespace = user-1'}
      </T>

      <SketchRect
        seedKey="se/k"
        x={380}
        y={66}
        w={72}
        h={34}
        rounded
        stroke={highlight === 'k' ? accent : MUTED}
        strokeWidth={highlight === 'k' ? 2.6 : 1.6}
        fill={highlight === 'k' ? accent : undefined}
      />
      <T x={416} y={83} mono>
        k = 3
      </T>

      <SketchRect seedKey="se/box" x={8} y={112} w={444} h={152} rounded stroke={INK} strokeWidth={2} />
      <T x={24} y={134} size={17} anchor="start" weight={700}>
        ผลลัพธ์
      </T>
      {joined ? (
        <T x={436} y={134} anchor="end" mono fill={highlight === 'join' ? accent : MUTED} weight={highlight === 'join' ? 600 : undefined}>
          JOIN ด้วย rowid
        </T>
      ) : null}

      <T x={24} y={160} anchor="start" mono fill={MUTED}>
        namespace
      </T>
      <T x={140} y={160} anchor="start" mono fill={MUTED}>
        key
      </T>
      <T x={250} y={160} anchor="start" mono fill={MUTED}>
        distance
      </T>
      {joined ? (
        <T x={356} y={160} anchor="start" mono fill={MUTED}>
          score
        </T>
      ) : null}

      {rows.map((row, index) => {
        const y = 190 + index * 28;
        const bad = leak === true && index === 0;
        const fill = bad ? danger : INK;
        return (
          <g key={`${row.namespace}/${row.key}`}>
            <T x={24} y={y} anchor="start" mono fill={bad ? danger : MUTED}>
              {row.namespace}
            </T>
            <T x={140} y={y} anchor="start" mono fill={highlight === 'join' ? accent : fill} weight={bad ? 600 : undefined}>
              {row.key}
            </T>
            <T x={250} y={y} anchor="start" mono fill={fill}>
              {row.distance.toFixed(4)}
            </T>
            {joined ? (
              <T x={356} y={y} anchor="start" mono fill={fill}>
                {(1 - row.distance).toFixed(4)}
              </T>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
