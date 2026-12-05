// Part 43's drawing: the drawer that keeps every version of one thread's folder.
// One card is pulled out (its address is what `invoke` needs); running on from it
// writes new cards on top and leaves the old ones where they were.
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
      fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}
    >
      {children}
    </text>
  );
}

export type RewindStep = 'rows' | 'pick' | 'replay' | 'fork' | 'branches';
export type RewindMark =
  | 'values'
  | 'next'
  | 'badge'
  | 'address'
  | 'marks'
  | 'input'
  | 'same-result'
  | 'branch-id'
  | 'tick'
  | 'no-work';

type Row = { v: string; step: string; from: 'old' | 'replay' | 'fork' };

// Newest at the top, as getStateHistory returns them. Rows 1-4 are written by the two time-travel
// runs; rows 5-10 are the six cards the two plain invokes left. Every value is from the lesson's run.
const ROWS: Row[] = [
  { v: 'count 101', step: 'step 5', from: 'fork' },
  { v: 'count 100', step: 'step 4', from: 'fork' },
  { v: 'count 2', step: 'step 5', from: 'replay' },
  { v: 'count 1', step: 'step 4', from: 'replay' },
  { v: 'count 2', step: 'step 4', from: 'old' },
  { v: 'count 1', step: 'step 3', from: 'old' },
  { v: 'count 1', step: 'step 2', from: 'old' },
  { v: 'count 1', step: 'step 1', from: 'old' },
  { v: 'count 0', step: 'step 0', from: 'old' },
  { v: 'count 0', step: 'step -1', from: 'old' },
];

const FX = 10;
const FY = 56;
const FW = 252;
const FH = 272;
const TOP = 68;
const PITCH = 26;
const ROW_H = 22;

const rowY = (index: number) => TOP + index * PITCH;

export function Rewind({ step, highlight }: { step: RewindStep; highlight?: RewindMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');

  const noWork = highlight === 'no-work';
  const picked = noWork ? 4 : 5;
  const forked = step === 'fork' || step === 'branches';
  const replayed = step === 'replay' || step === 'branches';
  const pickOpen = step !== 'rows';
  const sameResult = highlight === 'same-result';
  const marksAll = highlight === 'marks';
  const addressLit = highlight === 'address' || highlight === 'branch-id';
  const stationLit = highlight === 'tick';

  const shown = (row: Row, index: number): boolean => {
    if (row.from === 'old') return true;
    if (noWork) return false; // updateState wrote a card, but no station ran, so nothing is stacked above
    if (row.from === 'replay') return replayed;
    return forked;
  };

  const lit = (index: number) => pickOpen && index === picked;

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 340"
      role="img"
      aria-label="ลิ้นชักของโต๊ะหนึ่งเก็บแฟ้มทุกเวอร์ชัน ใบที่เลือกมีที่อยู่ของตัวเอง และกราฟทำต่อจากใบนั้น"
      fontFamily="var(--rs-font)"
    >
      <T x={FX} y={22} anchor="start" size={16} fill={MUTED}>
        ลิ้นชักของโต๊ะ
      </T>

      {/* new input enters the folder at the top, or does not (`null`) */}
      {pickOpen ? (
        <>
          <SketchRect
            seedKey="rw/input"
            x={140}
            y={9}
            w={86}
            h={26}
            rounded
            stroke={highlight === 'input' ? danger : MUTED}
            strokeWidth={1.6}
            dashed
          />
          <T x={183} y={22} size={16} mono fill={highlight === 'input' ? danger : MUTED}>
            input
          </T>
          <SketchArrow
            seedKey="rw/input/a"
            x1={183}
            y1={35}
            x2={183}
            y2={FY - 2}
            stroke={highlight === 'input' ? danger : MUTED}
            strokeWidth={1.6}
            dashed
          />
          {highlight === 'input' ? (
            <>
              <SketchLine seedKey="rw/input/x1" x1={236} y1={10} x2={258} y2={34} stroke={danger} strokeWidth={2.6} />
              <SketchLine seedKey="rw/input/x2" x1={258} y1={10} x2={236} y2={34} stroke={danger} strokeWidth={2.6} />
            </>
          ) : null}
        </>
      ) : null}

      <SketchRect seedKey="rw/frame" x={FX} y={FY} w={FW} h={FH} rounded stroke={INK} strokeWidth={1.8} />

      {ROWS.map((row, index) => {
        if (!shown(row, index)) return null;
        const y = rowY(index);
        const isLit = lit(index);
        const isSame = sameResult && (index === 2 || index === 4);
        const stroke = isSame ? danger : isLit ? accent : INK;
        return (
          <g key={index}>
            <SketchRect
              seedKey={`rw/row/${index}`}
              x={22}
              y={y - ROW_H / 2}
              w={228}
              h={ROW_H}
              rounded
              stroke={stroke}
              strokeWidth={isLit || isSame ? 2.4 : 1.4}
              fill={isLit ? accent : undefined}
              fillOpacity={isLit ? 0.12 : undefined}
            />
            <T
              x={32}
              y={y}
              anchor="start"
              size={16}
              mono
              weight={isLit ? 700 : undefined}
              fill={isSame ? danger : isLit && (highlight === 'values' || marksAll || noWork) ? accent : INK}
            >
              {noWork && index === 4 ? 'count 100' : row.v}
            </T>
            <T x={242} y={y} anchor="end" size={16} mono fill={(highlight === 'badge' || marksAll) && isLit ? accent : MUTED}>
              {row.step}
            </T>
          </g>
        );
      })}

      {sameResult ? (
        <T x={382} y={132} size={16} weight={700} fill={danger}>
          ค่าเท่ากัน
        </T>
      ) : null}

      {/* the address of the chosen card, and what it is waiting for */}
      {pickOpen ? (
        <>
          <SketchRect
            seedKey="rw/detail"
            x={312}
            y={6}
            w={140}
            h={106}
            rounded
            stroke={addressLit ? accent : INK}
            strokeWidth={addressLit ? 2.4 : 1.6}
          />
          <T x={318} y={24} anchor="start" size={16} fill={MUTED}>
            checkpoint_id
          </T>
          <T x={318} y={48} anchor="start" size={16} mono fill={addressLit ? accent : INK}>
            1f1ef960…
          </T>
          <T
            x={318}
            y={72}
            anchor="start"
            size={16}
            mono
            fill={marksAll || highlight === 'next' || noWork ? (noWork ? danger : accent) : INK}
          >
            {noWork ? 'next []' : 'next [tick]'}
          </T>
          <T x={318} y={90} anchor="start" size={16} mono fill={marksAll ? accent : MUTED}>
            source loop
          </T>
        </>
      ) : null}

      {/* the station the folder goes on through */}
      <SketchRect
        seedKey="rw/tick"
        x={312}
        y={160}
        w={140}
        h={76}
        rounded
        stroke={stationLit ? accent : pickOpen ? INK : MUTED}
        strokeWidth={stationLit ? 2.6 : 1.8}
      />
      <T x={382} y={186} size={19} weight={700} fill={pickOpen ? INK : MUTED}>
        tick
      </T>
      <T x={382} y={212} size={16} fill={MUTED}>
        สถานี
      </T>

      {/* the folder is taken out of the drawer and run on from */}
      {pickOpen ? (
        noWork ? (
          <>
            <SketchArrow
              seedKey="rw/out"
              x1={252}
              y1={rowY(picked)}
              x2={286}
              y2={rowY(picked) + 8}
              stroke={danger}
              strokeWidth={2.2}
              dashed
            />
            <T x={300} y={rowY(picked) + 12} size={18} weight={700} fill={danger}>
              ✗
            </T>
          </>
        ) : (
          <SketchArrow
            seedKey="rw/out"
            x1={252}
            y1={rowY(picked)}
            x2={308}
            y2={Math.min(rowY(picked) + 14, 200)}
            stroke={stationLit ? accent : INK}
            strokeWidth={stationLit ? 2.6 : 1.8}
          />
        )
      ) : null}

      {noWork ? (
        <T x={382} y={268} size={16} fill={danger}>
          ไม่มีอะไรรันต่อ
        </T>
      ) : null}
    </svg>
  );
}

/** A narrow vertical flow for the intro slides that say what comes next. */
export function RewindFlow({ steps, highlight }: { steps: string[]; highlight?: number }) {
  const W = 340;
  const BOX = 44;
  const GAP = 22;
  const H = 16 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((label, index) => {
        const y = 8 + index * (BOX + GAP);
        const isLit = index === (highlight ?? -1);
        return (
          <g key={index}>
            <SketchRect
              seedKey={`rf/${index}`}
              x={26}
              y={y}
              w={W - 52}
              h={BOX}
              rounded
              stroke={isLit ? accent : INK}
              strokeWidth={isLit ? 2.6 : 1.6}
            />
            <T x={W / 2} y={y + BOX / 2} size={17} weight={600} fill={isLit ? accent : INK}>
              {label}
            </T>
            {index < steps.length - 1 ? (
              <SketchArrow seedKey={`rf/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.8} />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
