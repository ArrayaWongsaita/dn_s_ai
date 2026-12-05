// Part 41's drawings: the Part 34 kitchen floor plan (START → tick → END, order folder, station)
// with the Part 19/20 memory drawer (checkpointer, thread_id tag, snapshot cards) attached.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Svg({ w, h, label, children }: { w: number; h: number; label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight, mono } = props;
  // 480 wide shrinks to about 360 px on a phone; 17 × 1.16 reads at about 14.8 px.
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size * 1.16} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

function Tag({ x, y, w = 196, text = 'thread_id: graph-memory-1', lit = false, danger = false }: { x: number; y: number; w?: number; text?: string; lit?: boolean; danger?: boolean }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const [name, value] = text.split(': ');
  return (
    <>
      <SketchRect seedKey={`gd/tag/${x}/${y}`} x={x} y={y} w={w} h={50} rounded stroke={danger ? red : lit ? accent : INK} strokeWidth={danger || lit ? 2.4 : 1.6} fill={lit ? accent : danger ? red : undefined} fillOpacity={lit || danger ? 0.08 : undefined} />
      <T x={x + w / 2} y={y + 15} size={14} mono weight={700} fill={danger ? red : lit ? accent : INK}>{name}</T>
      <T x={x + w / 2} y={y + 37} size={15} mono fill={danger ? red : lit ? accent : MUTED}>{value}</T>
    </>
  );
}

/** The kitchen floor plan of Part 34 with the state folder and the tick station. */
function GraphBand({ folder, count }: { folder?: boolean; count?: string }) {
  return (
    <>
      <SketchRect seedKey="gd/start" x={26} y={34} w={40} h={38} rounded stroke={INK} strokeWidth={1.8} />
      <T x={46} y={20} size={14} weight={700}>START</T>
      <SketchArrow seedKey="gd/a1" x1={66} y1={53} x2={94} y2={53} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="gd/tick" x={98} y={22} w={132} h={62} rounded stroke={INK} strokeWidth={1.8} />
      <T x={164} y={44} size={18} weight={700}>tick</T>
      <T x={164} y={67} size={16} fill={MUTED}>สถานี</T>
      <SketchArrow seedKey="gd/a2" x1={230} y1={53} x2={256} y2={53} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="gd/end" x={260} y={34} w={40} h={38} rounded stroke={INK} strokeWidth={1.8} />
      <T x={280} y={20} size={14} weight={700}>END</T>
      {folder ? (
        <>
          <SketchArrow seedKey="gd/folder-in" x1={164} y1={84} x2={164} y2={100} stroke={MUTED} strokeWidth={1.5} />
          <SketchRect seedKey="gd/folder" x={92} y={104} w={144} h={46} rounded stroke={INK} strokeWidth={1.6} />
          <T x={164} y={118} size={15} weight={700}>แฟ้มออเดอร์</T>
          <T x={164} y={137} size={15} mono fill={MUTED}>count: {count ?? '0'}</T>
        </>
      ) : null}
    </>
  );
}

/** The drawer itself, with its thread_id tag and up to three saved cards. */
function Drawer({ x, y, w, h, title = 'ลิ้นชัก', cards, empty = false, danger = false, lit = false, tag = true }: { x: number; y: number; w: number; h: number; title?: string; cards?: string[]; empty?: boolean; danger?: boolean; lit?: boolean; tag?: boolean }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  const primary = roleColour('primary');
  const success = roleColour('success');
  return (
    <>
      <SketchRect seedKey={`gd/drawer/${x}/${y}`} x={x} y={y} w={w} h={h} rounded stroke={danger ? red : lit ? accent : INK} strokeWidth={danger || lit ? 2.8 : 2} />
      <T x={x + 16} y={y + 22} size={16} weight={700} anchor="start" fill={danger ? red : lit ? accent : INK}>{title}</T>
      {tag ? <T x={x + w - 16} y={y + 22} size={15} mono anchor="end" fill={danger ? red : MUTED}>thread_id: graph-memory-1</T> : null}
      {empty ? (
        <T x={x + w / 2} y={y + h / 2 + 10} size={18} fill={danger ? red : MUTED}>ว่าง</T>
      ) : (
        (cards ?? []).map((card, i) => {
          const rowH = 34;
          const rowY = y + 42 + i * (rowH + 8);
          const fill = i % 2 === 0 ? primary : success;
          return (
            <g key={card}>
              <SketchRect seedKey={`gd/card/${x}/${i}`} x={x + 14} y={rowY} w={w - 28} h={rowH} rounded stroke={MUTED} strokeWidth={1.1} fill={fill} fillOpacity={0.1} />
              <T x={x + 26} y={rowY + rowH / 2} size={15} mono anchor="start" fill={MUTED}>{card}</T>
            </g>
          );
        })
      )}
    </>
  );
}

export type GraphDrawerStep = 'agent' | 'recall' | 'forget' | 'compile' | 'noSaver' | 'state';

export function GraphDesk({ step, highlight }: { step: GraphDrawerStep; highlight?: 'drawer' | 'card' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const muted = MUTED;
  const lit = highlight === 'drawer';
  const cardLit = highlight === 'card';

  if (step === 'agent') {
    return (
      <Svg w={480} h={330} label="agent เก็บ state ไว้ในลิ้นชักตามเลขช่อง thread_id">
        <SketchRect seedKey="gd/agent" x={24} y={94} w={132} h={108} rounded stroke={INK} strokeWidth={1.8} />
        <T x={90} y={124} size={18} weight={700}>agent</T>
        <T x={90} y={154} size={16} fill={muted}>พนักงาน</T>
        <T x={90} y={180} size={15} mono fill={muted}>จำได้</T>
        <SketchArrow seedKey="gd/agent-save" x1={158} y1={146} x2={286} y2={146} stroke={INK} strokeWidth={1.8} />
        <T x={222} y={128} size={15} fill={muted}>เก็บ state</T>
        <Tag x={292} y={20} w={172} />
        <Drawer x={292} y={70} w={172} h={220} title="ลิ้นชัก" tag={false} cards={['human: นนท์', 'ai: ยินดี', 'human: ชื่อ?']} />
      </Svg>
    );
  }

  if (step === 'recall') {
    return (
      <Svg w={480} h={330} label="MemorySaver ตัวเดิมมี state อยู่ ส่วน MemorySaver ใหม่ว่างเปล่า">
        <T x={16} y={22} anchor="start" size={16} weight={700}>Part 19</T>
        <Tag x={104} y={8} w={208} text="thread_id: graph-memory-1" />
        <Drawer x={16} y={62} w={216} h={214} title="MemorySaver" tag={false} cards={['count: 0', 'count: 1', 'count: 2']} />
        <T x={124} y={300} size={16} fill={muted}>RAM · ตัวเดิม</T>
        <SketchRect seedKey="gd/new" x={256} y={62} w={208} h={214} rounded stroke={danger} strokeWidth={2.2} dashed />
        <T x={360} y={86} size={16} weight={700} fill={danger}>new MemorySaver</T>
        <T x={360} y={170} size={18} fill={danger}>ว่าง</T>
        <T x={360} y={300} size={16} fill={danger}>ลิ้นชักใหม่</T>
        <SketchLine seedKey="gd/neq" x1={236} y1={170} x2={252} y2={170} stroke={danger} strokeWidth={2} />
      </Svg>
    );
  }

  if (step === 'forget' || step === 'noSaver') {
    const bad = step === 'noSaver';
    return (
      <Svg w={480} h={330} label="กราฟที่ไม่มีลิ้นชัก: สอง invoke ต่างก็ได้ count 1">
        <GraphBand folder={false} />
        {bad ? (
          <T x={16} y={100} anchor="start" size={15} mono fill={danger}>compile()</T>
        ) : null}
        <SketchRect seedKey="gd/run1" x={44} y={128} w={186} h={56} rounded stroke={bad ? danger : muted} strokeWidth={1.8} />
        <T x={58} y={148} anchor="start" size={15} fill={muted}>invoke 1</T>
        <T x={58} y={170} anchor="start" size={17} mono weight={700} fill={bad ? danger : INK}>count: 1</T>
        <SketchRect seedKey="gd/run2" x={44} y={204} w={186} h={56} rounded stroke={bad ? danger : muted} strokeWidth={1.8} />
        <T x={58} y={224} anchor="start" size={15} fill={muted}>invoke 2</T>
        <T x={58} y={246} anchor="start" size={17} mono weight={700} fill={bad ? danger : INK}>count: 1</T>
        <SketchRect seedKey="gd/nodrawer" x={264} y={128} w={200} h={132} rounded stroke={danger} strokeWidth={2.2} dashed />
        <T x={364} y={176} size={17} weight={700} fill={danger}>ไม่มีลิ้นชัก</T>
        <T x={364} y={206} size={16} fill={danger}>ไม่มีที่เก็บ state</T>
        <T x={364} y={236} size={15} fill={muted}>ไม่มี error</T>
      </Svg>
    );
  }

  if (step === 'compile') {
    return (
      <Svg w={480} h={330} label="กราฟที่มีลิ้นชักติดตอน compile; ป้าย thread_id บอกช่อง">
        <GraphBand folder count="0" />
        <SketchArrow seedKey="gd/folder-drawer" x1={164} y1={150} x2={164} y2={186} stroke={accent} strokeWidth={2.2} />
        <T x={176} y={168} anchor="start" size={15} mono fill={accent}>compile({'{ checkpointer }'})</T>
        <Drawer x={16} y={190} w={448} h={126} title="ลิ้นชัก" cards={lit ? ['count: 0'] : []} lit={lit} />
        <T x={432} y={292} anchor="end" size={15} fill={muted}>MemorySaver · RAM</T>
      </Svg>
    );
  }

  // step === 'state': one card is pulled out of the drawer and read.
  return (
    <Svg w={480} h={330} label="getState หยิบการ์ด StateSnapshot ใบล่าสุดออกจากลิ้นชัก">
      <GraphBand />
      <Tag x={16} y={86} w={196} />
      <Drawer x={16} y={140} w={196} h={176} title="ลิ้นชัก" tag={false} cards={['count: 1', 'count: 2']} />
      <SketchArrow seedKey="gd/read" x1={214} y1={214} x2={234} y2={214} stroke={cardLit ? accent : INK} strokeWidth={2.2} />
      <SketchRect seedKey="gd/snap" x={238} y={92} w={226} h={212} rounded stroke={cardLit ? accent : INK} strokeWidth={cardLit ? 2.8 : 2} fill={cardLit ? accent : undefined} fillOpacity={cardLit ? 0.06 : undefined} />
      <T x={254} y={114} anchor="start" size={16} weight={700} fill={cardLit ? accent : INK}>StateSnapshot</T>
      {[
        ['values.count', '2'],
        ['next', '[]'],
        ['metadata.step', '4'],
      ].map(([left, right], i) => {
        const y = 136 + i * 48;
        return (
          <g key={left}>
            <SketchRect seedKey={`gd/snaprow/${i}`} x={252} y={y} w={198} h={38} rounded stroke={MUTED} strokeWidth={1} />
            <T x={264} y={y + 19} anchor="start" size={14} mono fill={MUTED}>{left}</T>
            <T x={438} y={y + 19} anchor="end" size={15} mono weight={600}>{right}</T>
          </g>
        );
      })}
      <T x={352} y={290} size={15} fill={muted}>อ่านอย่างเดียว</T>
    </Svg>
  );
}

