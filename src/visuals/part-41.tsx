// Part 41's drawings. They all use the same 460-wide canvas and the same graph band
// (START -> tick -> END with the state folder under tick), so the learner sees one graph
// gain a drawer, then a thread tag, and finally a card pulled out of that drawer.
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
  // 460 units shrink to about 360 px on a phone: 16 reads at about 12.5 px, the smallest allowed.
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

/** The graph band every drawing shares: START, the tick station, END and the state folder. */
function GraphBand({ count }: { count?: string }) {
  return (
    <>
      <T x={47} y={24} weight={600}>START</T>
      <SketchRect seedKey="p41/start" x={20} y={38} w={54} h={44} rounded stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="p41/to-tick" x1={74} y1={60} x2={92} y2={60} stroke={INK} strokeWidth={1.8} head={9} />
      <SketchRect seedKey="p41/tick" x={94} y={32} w={150} h={56} rounded stroke={INK} strokeWidth={1.8} />
      <T x={169} y={52} size={17} weight={700}>tick</T>
      <T x={169} y={74} fill={MUTED}>สถานี</T>
      <SketchArrow seedKey="p41/to-end" x1={244} y1={60} x2={262} y2={60} stroke={INK} strokeWidth={1.8} head={9} />
      <T x={289} y={24} weight={600}>END</T>
      <SketchRect seedKey="p41/end" x={262} y={38} w={54} h={44} rounded stroke={INK} strokeWidth={1.8} />

      <SketchLine seedKey="p41/read" x1={169} y1={88} x2={169} y2={102} stroke={MUTED} strokeWidth={1.4} />
      <SketchRect
        seedKey="p41/state"
        x={94}
        y={102}
        w={150}
        h={60}
        rounded
        stroke={INK}
        strokeWidth={1.6}
      />
      <T x={106} y={120} anchor="start" weight={700}>state</T>
      <T x={106} y={146} anchor="start" mono fill={MUTED}>count: {count ?? '0'}</T>
    </>
  );
}

// ---------------------------------------------------------------- Forget

export type ForgetStep = 'plain' | 'noSaver';

/**
 * The graph with nothing to save its state: the same two invokes both end at 1.
 * `plain` is the Opening's problem; `noSaver` is the Error, with `compile()` naming the cause.
 */
export function Forget({ step }: { step: ForgetStep }) {
  const danger = roleColour('danger');
  const bad = step === 'noSaver';
  const edge = bad ? danger : MUTED;
  return (
    <Svg label="กราฟที่ไม่มีที่เก็บ state: สอง invoke ต่างก็ได้ count 1">
      <GraphBand />
      {bad ? (
        <>
          <T x={360} y={180} mono fill={danger}>compile()</T>
          <SketchArrow seedKey="p41/compile-down" x1={360} y1={188} x2={360} y2={196} stroke={danger} strokeWidth={1.8} dashed head={9} />
        </>
      ) : null}
      <SketchRect seedKey="p41/run1" x={262} y={96} w={182} h={30} rounded stroke={edge} strokeWidth={1.4} />
      <T x={274} y={111} anchor="start" mono size={16} fill={bad ? danger : MUTED}>invoke 1: count 1</T>
      <SketchRect seedKey="p41/run2" x={262} y={134} w={182} h={30} rounded stroke={edge} strokeWidth={1.4} />
      <T x={274} y={149} anchor="start" mono size={16} fill={bad ? danger : MUTED}>invoke 2: count 1</T>

      <SketchRect seedKey="p41/empty" x={30} y={196} w={400} h={108} rounded stroke={bad ? danger : MUTED} strokeWidth={bad ? 2.4 : 1.6} dashed />
      <T x={230} y={238} size={17} weight={700} fill={bad ? danger : MUTED}>ไม่มีที่เก็บ state</T>
      <T x={230} y={268} fill={bad ? danger : MUTED}>ทุก invoke เริ่มจาก count 0</T>
    </Svg>
  );
}

// ---------------------------------------------------------------- GraphMemory

export type GraphMemoryStep = 'slot' | 'attach' | 'tag';

/**
 * The same graph gaining its checkpointer. `slot` is the empty place the topic divider
 * promises; `attach` puts the drawer there at compile; `tag` adds the thread_id tag
 * that names the slot the next invoke will open.
 */
export function GraphMemory({ step }: { step: GraphMemoryStep }) {
  const accent = roleColour('accent');
  const muted = MUTED;
  return (
    <Svg
      label={
        step === 'slot'
          ? 'กราฟที่ยังไม่มีที่เก็บ state มีช่องว่างใต้แฟ้ม state'
          : step === 'attach'
            ? 'กราฟที่ compile ด้วย checkpointer แล้ว มีลิ้นชัก MemorySaver ติดอยู่'
            : 'ลิ้นชักที่มีป้าย thread_id บอกช่องของบทสนทนานี้'
      }
    >
      <GraphBand />

      {step === 'slot' ? (
        <>
          <SketchArrow seedKey="p41/slot-arrow" x1={169} y1={162} x2={169} y2={196} stroke={muted} strokeWidth={1.5} dashed head={9} />
          <SketchRect seedKey="p41/slot" x={30} y={196} w={400} h={108} rounded stroke={muted} strokeWidth={1.6} dashed />
          <T x={230} y={238} size={17} weight={700} fill={accent}>checkpointer ?</T>
          <T x={230} y={268} fill={muted}>ยังไม่มีที่เก็บ state</T>
        </>
      ) : (
        <>
          <SketchArrow seedKey="p41/attach-arrow" x1={169} y1={162} x2={169} y2={196} stroke={accent} strokeWidth={2.2} head={9} />
          <T x={182} y={180} anchor="start" mono size={16} fill={accent}>compile({'{ checkpointer }'})</T>
          <SketchRect seedKey="p41/drawer" x={30} y={196} w={400} h={108} rounded stroke={accent} strokeWidth={2.4} fill={accent} fillOpacity={0.06} />
          <T x={44} y={220} anchor="start" weight={700}>checkpointer</T>
          {step === 'attach' ? <T x={416} y={220} anchor="end" fill={muted}>MemorySaver · RAM</T> : null}
          {step === 'attach' ? (
            <T x={230} y={270} fill={muted}>ว่าง</T>
          ) : (
            <>
              <SketchRect seedKey="p41/tag" x={38} y={232} w={212} h={56} rounded stroke={accent} strokeWidth={2} fill={accent} fillOpacity={0.08} />
              <T x={50} y={250} anchor="start" mono weight={700} fill={accent}>thread_id</T>
              <T x={50} y={272} anchor="start" mono fill={accent}>graph-memory-1</T>
              <SketchRect seedKey="p41/other-slot" x={260} y={232} w={160} h={56} rounded stroke={muted} strokeWidth={1.4} dashed />
              <T x={340} y={260} fill={muted}>ช่องอื่น</T>
            </>
          )}
        </>
      )}
    </Svg>
  );
}

// ---------------------------------------------------------------- ReadDesk

export type ReadDeskStep = 'drawer' | 'card';

/** The drawer with copies of the state, and the one StateSnapshot card getState pulls out. */
export function ReadDesk({ step }: { step: ReadDeskStep }) {
  const accent = roleColour('accent');
  const muted = MUTED;
  const filled = step === 'card';
  return (
    <Svg label="getState หยิบการ์ด StateSnapshot ใบล่าสุดออกจากลิ้นชักของ thread">
      <SketchRect seedKey="p41/read-drawer" x={14} y={24} w={190} h={286} rounded stroke={INK} strokeWidth={1.8} />
      <T x={28} y={50} anchor="start" weight={700}>checkpointer</T>
      <T x={28} y={76} anchor="start" mono weight={700}>thread_id</T>
      <T x={28} y={98} anchor="start" mono fill={muted}>graph-memory-1</T>
      <T x={28} y={124} anchor="start" fill={muted}>สำเนา state</T>
      {[0, 1, 2, 3].map((i) => (
        <SketchRect key={i} seedKey={`p41/copy/${i}`} x={30} y={140 + i * 38} w={158} h={30} rounded stroke={MUTED} strokeWidth={1.1} />
      ))}

      <SketchArrow seedKey="p41/getstate" x1={208} y1={170} x2={232} y2={170} stroke={accent} strokeWidth={2.2} head={9} />
      <T x={340} y={46} mono fill={accent}>getState</T>

      <SketchRect
        seedKey="p41/snapshot"
        x={236}
        y={60}
        w={208}
        h={240}
        rounded
        stroke={filled ? accent : INK}
        strokeWidth={filled ? 2.6 : 2}
        dashed={!filled}
        fill={filled ? accent : undefined}
        fillOpacity={filled ? 0.05 : undefined}
      />
      <T x={250} y={86} anchor="start" weight={700} fill={filled ? accent : INK}>StateSnapshot</T>
      {filled ? (
        <>
          {[
            ['values', '{ count: 1 }'],
            ['next', '[]'],
            ['step', '1'],
          ].map(([left, right], i) => {
            const y = 112 + i * 58;
            return (
              <g key={left}>
                <SketchRect seedKey={`p41/snap-row/${i}`} x={248} y={y} w={184} h={50} rounded stroke={MUTED} strokeWidth={1} />
                <T x={260} y={y + 16} anchor="start" mono fill={MUTED} size={16}>{left}</T>
                <T x={260} y={y + 38} anchor="start" mono size={16}>{right}</T>
              </g>
            );
          })}
        </>
      ) : (
        <T x={340} y={180} size={26} weight={700} fill={MUTED}>?</T>
      )}
    </Svg>
  );
}

// ---------------------------------------------------------------- HistoryStack

export type HistoryStackStep = 'list' | 'why';

const ROWS = [
  { step: 4, kind: 'จบ', count: 2 },
  { step: 3, kind: 'เริ่ม', count: 1 },
  { step: 2, kind: 'input', count: 1 },
  { step: 1, kind: 'จบ', count: 1 },
  { step: 0, kind: 'เริ่ม', count: 0 },
  { step: -1, kind: 'input', count: 0 },
];

/**
 * getStateHistory prints newest first. `list` is the six rows the loop prints;
 * `why` adds the two three-row groups, one per invoke, and says which row is which.
 */
export function HistoryStack({ step }: { step: HistoryStackStep }) {
  const accent = roleColour('accent');
  const primary = roleColour('primary');
  const muted = MUTED;
  const why = step === 'why';
  const top = 48;
  const second = 198;
  const rowY = (index: number) => (index < 3 ? top + index * 40 : second + (index - 3) * 40);
  return (
    <Svg label="getStateHistory หกใบ เรียงใหม่ไปเก่า: สอง invoke สร้างสามใบต่อกัน">
      {why ? (
        <>
          <T x={440} y={30} anchor="end" weight={700} fill={accent}>invoke 2 · ใหม่สุด</T>
          <SketchLine seedKey="p41/bar-2" x1={26} y1={48} x2={26} y2={162} stroke={accent} strokeWidth={3.2} />
          <T x={440} y={180} anchor="end" weight={700} fill={primary}>invoke 1 · ก่อนหน้า</T>
          <SketchLine seedKey="p41/bar-1" x1={26} y1={198} x2={26} y2={312} stroke={primary} strokeWidth={3.2} />
        </>
      ) : null}
      {ROWS.map((row, index) => {
        const y = rowY(index);
        return (
          <g key={row.step}>
            <SketchRect seedKey={`p41/history/${row.step}`} x={36} y={y} w={410} h={34} rounded stroke={MUTED} strokeWidth={1.2} />
            <T x={50} y={y + 17} anchor="start" mono size={16}>step {row.step}</T>
            {why ? (
              <T x={152} y={y + 17} anchor="start" size={16} fill={muted} mono={row.kind === 'input'}>{row.kind}</T>
            ) : null}
            <T x={432} y={y + 17} anchor="end" mono size={16}>{`{ count: ${row.count} }`}</T>
          </g>
        );
      })}
    </Svg>
  );
}
