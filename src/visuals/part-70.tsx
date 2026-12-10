// Part 70's drawings: where the three policies live (an array in the code or files in data/docs),
// the names readdirSync hands back, one file cut into chunks, and the pile of chunks with its ids.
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

function Svg({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

export type SourceStep = 'code' | 'files';

/** The same three policies twice: as an array in the code, then as three files in data/docs. */
export function Source({ step }: { step: SourceStep }) {
  const inCode = step === 'code';
  const names = ['expense-policy.md', 'leave-policy.md', 'wfh-policy.md'];

  return (
    <Svg label="นโยบายสามเรื่อง: array policyTexts ในโค้ด หรือไฟล์ในโฟลเดอร์ data/docs">
      <SketchRect
        seedKey="p70/source-code"
        x={12}
        y={16}
        w={436}
        h={122}
        rounded
        stroke={inCode ? INK : MUTED}
        strokeWidth={inCode ? 2 : 1.3}
        dashed={!inCode}
      />
      <T x={30} y={48} anchor="start" mono size={16} fill={inCode ? INK : MUTED}>
        policyTexts
      </T>
      <T x={30} y={98} anchor="start" size={16} fill={inCode ? INK : MUTED}>
        [ &quot;ลาพักร้อน 10 วัน&quot;, &quot;ลาป่วย 15 วัน&quot; ]
      </T>

      <SketchRect
        seedKey="p70/source-docs"
        x={12}
        y={176}
        w={436}
        h={138}
        rounded
        stroke={inCode ? MUTED : INK}
        strokeWidth={inCode ? 1.3 : 2}
        dashed={inCode}
      />
      <T x={30} y={198} anchor="start" mono size={16} fill={inCode ? MUTED : INK}>
        data/docs
      </T>
      {inCode
        ? null
        : names.map((name, index) => (
            <T key={name} x={30} y={240 + index * 28} anchor="start" mono size={16}>
              {name}
            </T>
          ))}
    </Svg>
  );
}

/** The call and the names readdirSync hands back: names only, no text inside the files. */
export function List({ names, lit, numbered }: { names: string[]; lit?: 'names'; numbered?: boolean }) {
  const accent = roleColour('accent');
  const step = names.length > 3 ? 30 : 32;

  return (
    <Svg label="readdirSync และรายชื่อที่มันคืนมาจากโฟลเดอร์">
      <SketchRect seedKey="p70/list-call" x={12} y={12} w={436} h={82} rounded stroke={INK} strokeWidth={1.8} />
      <T x={230} y={53} mono size={18}>
        readdirSync(&quot;…&quot;)
      </T>
      <SketchArrow seedKey="p70/list-arrow" x1={230} y1={98} x2={230} y2={144} stroke={INK} strokeWidth={1.8} />

      <SketchRect
        seedKey="p70/list-names"
        x={12}
        y={150}
        w={436}
        h={168}
        rounded
        stroke={lit === 'names' ? accent : INK}
        strokeWidth={lit === 'names' ? 2.8 : 1.8}
      />
      <T x={30} y={180} anchor="start" size={16} weight={700}>
        รายชื่อ
      </T>
      {names.map((name, index) => (
        <g key={name}>
          {numbered ? (
            <T x={30} y={210 + index * step} mono size={16} weight={700} fill={accent}>
              {index + 1}
            </T>
          ) : null}
          <T x={numbered ? 56 : 30} y={210 + index * step} anchor="start" mono size={16}>
            {name}
          </T>
        </g>
      ))}
    </Svg>
  );
}

export type CutStep = 'file' | 'cards';

/** One policy file and the chunks chunkText cuts out of it. */
export function Cut({ step }: { step: CutStep }) {
  const cards = step === 'cards';
  const counts = [113, 119, 108];

  return (
    <Svg label="ไฟล์ benefit-policy.md ถูก chunkText ตัดเป็น chunk สามใบ">
      <SketchRect seedKey="p70/cut-file" x={12} y={20} w={436} h={64} rounded stroke={INK} strokeWidth={1.8} />
      <T x={230} y={52} mono size={17}>
        benefit-policy.md
      </T>
      <SketchArrow
        seedKey="p70/cut-arrow"
        x1={230}
        y1={88}
        x2={230}
        y2={128}
        stroke={cards ? INK : MUTED}
        strokeWidth={1.8}
        dashed={!cards}
      />
      <T x={246} y={108} anchor="start" mono size={16} fill={cards ? INK : MUTED}>
        chunkText
      </T>

      {counts.map((count, index) => {
        const y = 140 + index * 56;
        return (
          <g key={count}>
            <SketchRect
              seedKey={`p70/cut-card/${index}`}
              x={12}
              y={y}
              w={436}
              h={48}
              rounded
              stroke={cards ? INK : MUTED}
              strokeWidth={cards ? 1.8 : 1.3}
              dashed={!cards}
            />
            {cards ? (
              <>
                <SketchRect seedKey={`p70/cut-id/${index}`} x={24} y={y + 11} w={26} h={26} rounded stroke={INK} strokeWidth={1.5} />
                <T x={37} y={y + 24} size={16} weight={700}>
                  {index + 1}
                </T>
                <T x={62} y={y + 24} anchor="start" mono size={16}>
                  benefit-policy.md
                </T>
                <T x={434} y={y + 24} anchor="end" size={16} fill={MUTED}>
                  {count} ตัวอักษร
                </T>
              </>
            ) : null}
          </g>
        );
      })}
    </Svg>
  );
}

export type PileGroup = { source: string; count: number };

/**
 * The chunks of several files: `flat` is the one pile flatMap makes, `nested` the four arrays map
 * leaves behind. `ids` writes a number on every chunk: `pile` runs 1..N, `same` writes 1 everywhere.
 */
export function Pile({
  groups,
  mode = 'flat',
  ids = 'none',
  lit,
}: {
  groups: PileGroup[];
  mode?: 'flat' | 'nested';
  ids?: 'none' | 'pile' | 'same';
  lit?: boolean;
}) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const total = groups.reduce((sum, group) => sum + group.count, 0);

  if (mode === 'nested') {
    return (
      <Svg label="ผลของ map: สี่ array ซ้อนกัน แต่ละ array มี chunk ของไฟล์ตัวเอง">
        {groups.map((group, index) => {
          const x = index % 2 === 0 ? 12 : 234;
          const y = index < 2 ? 14 : 172;
          return (
            <g key={group.source}>
              <SketchRect seedKey={`p70/pile-array/${index}`} x={x} y={y} w={214} h={140} rounded stroke={danger} strokeWidth={1.8} dashed />
              <T x={x + 16} y={y + 34} anchor="start" mono size={16} fill={danger}>
                array {index + 1}
              </T>
              <T x={x + 16} y={y + 70} anchor="start" size={16}>
                {group.count} ใบ
              </T>
              <T x={x + 16} y={y + 106} anchor="start" mono size={16}>
                {group.source}
              </T>
            </g>
          );
        })}
      </Svg>
    );
  }

  const rows: { source: string; id: number }[] = [];
  let n = 0;
  for (const group of groups) {
    for (let i = 0; i < group.count; i += 1) {
      n += 1;
      rows.push({ source: group.source, id: ids === 'same' ? 1 : n });
    }
  }

  const rowH = 34;
  const gap = 5;
  const height = 30 + 26 + rows.length * rowH + (rows.length - 1) * gap + 20;
  const top = Math.round((330 - height) / 2);
  const badge = (row: number) => (ids === 'same' ? danger : ids === 'pile' ? (lit ? accent : INK) : MUTED);

  return (
    <Svg label={`กอง chunk ทั้งหมด ${total} ใบ พร้อมเลขที่ของแต่ละใบ`}>
      <SketchRect seedKey="p70/pile-flat" x={12} y={top} w={436} h={height} rounded stroke={INK} strokeWidth={1.8} />
      <T x={30} y={top + 26} anchor="start" size={16} weight={700}>
        กองเดียว
      </T>
      {rows.map((row, index) => {
        const y = top + 52 + index * (rowH + gap);
        return (
          <g key={index}>
            {ids === 'none' ? null : (
              <>
                <SketchRect
                  seedKey={`p70/pile-id/${index}`}
                  x={26}
                  y={y + 5}
                  w={26}
                  h={26}
                  rounded
                  stroke={badge(row.id)}
                  strokeWidth={ids === 'same' || lit ? 2.4 : 1.5}
                  fill={ids === 'same' ? danger : lit ? accent : undefined}
                />
                <T x={39} y={y + 18} size={16} weight={700} fill={INK}>
                  {row.id}
                </T>
              </>
            )}
            <T x={ids === 'none' ? 30 : 66} y={y + 18} anchor="start" mono size={16}>
              {row.source}
            </T>
          </g>
        );
      })}
    </Svg>
  );
}
