// Part 43's drawing: one thread's drawer of checkpoint cards.
// The six old cards stay in the same slots; the two cards a time-travel run writes
// appear above them. The selected card is pulled out into a detail panel, and the
// `tick` station shows whether the graph runs on from it.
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
  // 480 wide shrinks to about 360 px on a phone; 16 × 1.16 reads at about 13.9 px.
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      dominantBaseline="central"
      fontSize={size * 1.16}
      fill={fill}
      fontWeight={weight}
      fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}
    >
      {children}
    </text>
  );
}

export type RewindStep = 'rows' | 'pick' | 'replay' | 'replayDone' | 'fork' | 'forkRun' | 'noWork';
export type RewindMark = 'fields' | 'address' | 'input' | 'same' | 'branch' | 'tick';

type Card = { v: string; step: string };

// Newest at the top, as getStateHistory returns them. The six old cards are the two
// plain invokes (Part 41); every value is from the lesson's real run.
const OLD: Card[] = [
  { v: 'count 2', step: 'step 4' },
  { v: 'count 1', step: 'step 3' },
  { v: 'count 1', step: 'step 2' },
  { v: 'count 1', step: 'step 1' },
  { v: 'count 0', step: 'step 0' },
  { v: 'count 0', step: 'step -1' },
];

const REPLAY: Card[] = [
  { v: 'count 2', step: 'step 5' },
  { v: 'count 1', step: 'step 4' },
];

const FORK: Card[] = [
  { v: 'count 101', step: 'step 5' },
  { v: 'count 100', step: 'step 4' },
];

const FX = 10;
const FY = 56;
const FW = 252;
const FH = 278;
const CX = 22;
const CW = 228;
const CH = 28;
const SLOT = [78, 110, 142, 174, 206, 238, 270, 302];
const OLD_Y = SLOT.slice(2);
const PICKED = 1; // old card "count 1 / step 3"

const PX = 274;
const PY = 56;
const PW = 196;
const PH = 180;

function CardBox(props: {
  seed: string;
  x: number;
  y: number;
  w: number;
  card: Card;
  lit?: boolean;
  bad?: boolean;
  fresh?: boolean;
}) {
  const { seed, x, y, w, card, lit, bad, fresh } = props;
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const stroke = bad ? danger : lit ? accent : fresh ? success : INK;
  return (
    <>
      <SketchRect
        seedKey={seed}
        x={x}
        y={y - CH / 2}
        w={w}
        h={CH}
        rounded
        stroke={stroke}
        strokeWidth={lit || bad || fresh ? 2.4 : 1.5}
        fill={lit || bad || fresh ? stroke : undefined}
        fillOpacity={lit || bad || fresh ? 0.09 : undefined}
      />
      <T x={x + 10} y={y} size={16} mono anchor="start" weight={lit || bad ? 700 : undefined} fill={bad ? danger : lit ? accent : INK}>
        {card.v}
      </T>
      <T x={x + w - 10} y={y} size={15} mono anchor="end" fill={lit && !bad ? accent : MUTED}>
        {card.step}
      </T>
    </>
  );
}

function Row(props: { y: number; label: string; value: string; lit?: boolean; bad?: boolean }) {
  const { y, label, value, lit, bad } = props;
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const colour = bad ? danger : lit ? accent : INK;
  return (
    <>
      <T x={PX + 12} y={y} size={14} mono anchor="start" fill={bad ? danger : lit ? accent : MUTED}>
        {label}
      </T>
      <T x={PX + 12} y={y + 22} size={16} mono anchor="start" fill={colour} weight={lit || bad ? 700 : undefined}>
        {value}
      </T>
    </>
  );
}

export function Rewind({ step, highlight }: { step: RewindStep; highlight?: RewindMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');

  const filled = step === 'replayDone' || step === 'forkRun';
  const forkWrite = step === 'fork';
  const forkRun = step === 'forkRun';
  const noWork = step === 'noWork';
  const isReplay = step === 'replay' || step === 'replayDone';
  const pickedIndex = noWork ? 0 : PICKED;
  const pickedY = OLD_Y[pickedIndex];

  const same = highlight === 'same';
  const fields = highlight === 'fields';
  const address = highlight === 'address';
  const branch = highlight === 'branch';
  const tick = highlight === 'tick';
  const input = highlight === 'input';

  const topCards = noWork ? [FORK[1]] : forkWrite ? [FORK[1]] : forkRun ? FORK : step === 'replayDone' ? REPLAY : [];
  const newY = SLOT.slice(2 - topCards.length, 2);

  const panelTitle = forkWrite ? 'ใบใหม่ (branch)' : forkRun ? 'หลัง invoke' : isReplay && filled ? 'ผลของ replay' : noWork ? 'ใบใหม่' : 'ใบที่เลือก';
  const panelValues = forkWrite ? '{ count: 100 }' : forkRun ? '{ count: 101 }' : noWork ? '{ count: 100 }' : isReplay && filled ? '{ count: 2 }' : '{ count: 1 }';
  const panelNext = forkWrite ? '[tick]' : forkRun ? '[]' : noWork ? '[]' : isReplay && filled ? '[]' : '[tick]';
  const panelId = step === 'pick' || step === 'replay' ? '1f1ef960…' : 'ใหม่';

  const runArrow = step === 'replay' || forkRun || noWork;
  const stationWord = forkWrite ? 'ยังไม่รัน' : forkRun || step === 'replayDone' ? 'รันแล้ว' : noWork ? 'ไม่มีงานรันต่อ' : 'สถานี';
  const stationColour = noWork ? danger : tick || runArrow ? accent : forkWrite ? MUTED : INK;

  return (
    <svg className="rs-figure" viewBox="0 0 480 340" role="img" aria-label="ลิ้นชักของโต๊ะหนึ่งเก็บใบทุกเวอร์ชัน ใบที่เลือกมีที่อยู่ของตัวเอง และกราฟทำต่อจากใบนั้น" fontFamily="var(--rs-font)">
      <T x={FX + 2} y={22} anchor="start" size={16} fill={MUTED}>
        ลิ้นชักของโต๊ะ
      </T>

      {/* a new input enters the folder at the top, or does not (null) */}
      <SketchRect seedKey="rw/input" x={186} y={9} w={70} h={26} rounded stroke={input ? danger : MUTED} strokeWidth={1.4} dashed />
      <T x={221} y={22} size={14} mono fill={input ? danger : MUTED}>
        input
      </T>
      <SketchArrow seedKey="rw/input/a" x1={221} y1={35} x2={221} y2={54} stroke={input ? danger : MUTED} strokeWidth={1.4} dashed />
      {input ? (
        <>
          <SketchLine seedKey="rw/input/x1" x1={196} y1={12} x2={246} y2={32} stroke={danger} strokeWidth={2.4} />
          <SketchLine seedKey="rw/input/x2" x1={246} y1={12} x2={196} y2={32} stroke={danger} strokeWidth={2.4} />
        </>
      ) : null}

      <SketchRect seedKey="rw/frame" x={FX} y={FY} w={FW} h={FH} rounded stroke={INK} strokeWidth={1.8} />

      {/* the two new cards, or the room they will take */}
      {topCards.length === 0 ? (
        step === 'rows' || step === 'pick' || step === 'replay' ? (
          <>
            <SketchRect seedKey="rw/empty" x={CX} y={SLOT[0] - CH / 2} w={CW} h={SLOT[1] - SLOT[0] + CH} rounded stroke={MUTED} strokeWidth={1.2} dashed />
            <T x={CX + CW / 2} y={(SLOT[0] + SLOT[1]) / 2} size={15} fill={MUTED}>
              ที่สำหรับใบใหม่
            </T>
          </>
        ) : null
      ) : (
        topCards.map((card, index) => (
          <CardBox
            key={card.v + card.step}
            seed={`rw/new/${card.step}/${card.v}`}
            x={CX}
            y={newY[index] ?? SLOT[1]}
            w={CW}
            card={card}
            fresh
            lit={branch}
            bad={same && card.v === 'count 2'}
          />
        ))
      )}

      {/* six old cards, fixed in their slots */}
      {OLD.map((card, index) => {
        const isPicked = index === pickedIndex;
        const isSameOld = same && card.v === 'count 2';
        return (
          <CardBox
            key={card.v + card.step}
            seed={`rw/old/${index}`}
            x={CX}
            y={OLD_Y[index]}
            w={CW}
            card={card}
            lit={isPicked && step !== 'rows'}
            bad={isSameOld}
          />
        );
      })}

      {/* the count of the six old cards, before anything is picked */}
      {step === 'rows' ? (
        <>
          <SketchLine seedKey="rw/br1" x1={268} y1={OLD_Y[0] - 14} x2={268} y2={OLD_Y[5] + 14} stroke={MUTED} strokeWidth={1.3} />
          <SketchLine seedKey="rw/br2" x1={268} y1={OLD_Y[0] - 14} x2={274} y2={OLD_Y[0] - 14} stroke={MUTED} strokeWidth={1.3} />
          <SketchLine seedKey="rw/br3" x1={268} y1={OLD_Y[5] + 14} x2={274} y2={OLD_Y[5] + 14} stroke={MUTED} strokeWidth={1.3} />
          <T x={284} y={(OLD_Y[0] + OLD_Y[5]) / 2} anchor="start" size={16} fill={MUTED}>
            6 ใบ
          </T>
        </>
      ) : null}

      {/* the detail of the card under discussion */}
      {step !== 'rows' ? (
        <>
          <SketchRect seedKey="rw/panel" x={PX} y={PY} w={PW} h={PH} rounded stroke={branch || address || fields ? accent : INK} strokeWidth={branch || address || fields ? 2.2 : 1.5} fill={branch || address || fields ? accent : undefined} fillOpacity={branch || address || fields ? 0.04 : undefined} />
          <T x={PX + 12} y={PY + 20} anchor="start" size={14} weight={700} fill={branch ? accent : INK}>
            {panelTitle}
          </T>
          <Row y={PY + 42} label="values" value={panelValues} lit={fields || branch || (same && filled)} bad={same && filled} />
          <Row y={PY + 88} label="next" value={panelNext} lit={fields || branch} bad={noWork} />
          <Row y={PY + 134} label="checkpoint_id" value={panelId} lit={address || branch} />
        </>
      ) : null}

      {/* the station the folder goes on through */}
      {step !== 'rows' ? (
        <>
          <SketchRect seedKey="rw/station" x={310} y={250} w={150} h={70} rounded stroke={stationColour} strokeWidth={tick || runArrow || noWork ? 2.4 : 1.6} />
          <T x={385} y={274} size={19} weight={700} fill={stationColour === MUTED ? MUTED : INK}>
            tick
          </T>
          <T x={385} y={302} size={14} fill={noWork ? danger : stationColour === accent ? accent : MUTED}>
            {stationWord}
          </T>

          {runArrow ? (
            <>
              <SketchLine seedKey="rw/route1" x1={CX + CW} y1={forkRun ? SLOT[1] : pickedY} x2={268} y2={forkRun ? SLOT[1] : pickedY} stroke={noWork ? danger : accent} strokeWidth={1.8} dashed={noWork} />
              <SketchLine seedKey="rw/route2" x1={268} y1={forkRun ? SLOT[1] : pickedY} x2={268} y2={264} stroke={noWork ? danger : accent} strokeWidth={1.8} dashed={noWork} />
              <SketchArrow seedKey="rw/route3" x1={268} y1={264} x2={304} y2={268} stroke={noWork ? danger : accent} strokeWidth={1.8} dashed={noWork} />
              {noWork ? (
                <>
                  <SketchLine seedKey="rw/no1" x1={278} y1={253} x2={294} y2={269} stroke={danger} strokeWidth={2.6} />
                  <SketchLine seedKey="rw/no2" x1={294} y1={253} x2={278} y2={269} stroke={danger} strokeWidth={2.6} />
                </>
              ) : null}
            </>
          ) : null}
        </>
      ) : null}
    </svg>
  );
}
