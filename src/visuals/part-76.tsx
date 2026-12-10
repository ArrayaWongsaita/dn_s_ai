// Part 76's drawings: one thread's drawer in the Postgres cabinet (its leaves and the three tables
// pruning touches), the channel slots of one thread, the prune list, and the nightly choice.
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

function Svg({ label, height, children }: { label: string; height: number; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox={`0 0 460 ${height}`} role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

export type DrawerState = 'one' | 'grow' | 'keep' | 'delete' | 'manual';
export type DrawerMark = 'leaves' | 'tables' | 'history' | 'leftover';

/** The counts real runs print for this state; null when no output prints them. */
const COUNTS: Record<DrawerState, string[] | null> = {
  one: null,
  grow: ['9', '16', '7'],
  keep: ['1', '3', '0'],
  delete: null,
  manual: ['0', '16', '7'],
};

const TABLES = ['checkpoints', 'checkpoint_blobs', 'checkpoint_writes'];
const TABLE_Y = [32, 116, 200];
const SLOT = { x: 16, y: 32, w: 194, h: 258 };
const BAR = { x: 28, w: 170, h: 12, top: 82, pitch: 18 };
const SLOT_CENTRE = SLOT.x + SLOT.w / 2;
const TABLE = { x: 226, w: 222, h: 70 };
const TABLE_CENTRE = TABLE.x + TABLE.w / 2;

/**
 * One thread's drawer and the three tables it writes to. `state` is how far the story has gone:
 * `one` a few leaves, `grow` the nine of three invokes, `keep` one leaf left, `delete` the thread
 * emptied, `manual` checkpoints deleted by hand with the other two tables left behind.
 */
export function Drawer({ state, highlight }: { state: DrawerState; highlight?: DrawerMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const primary = roleColour('primary');
  const counts = COUNTS[state];
  const kept = state === 'keep';
  const empty = state === 'delete' || state === 'manual';
  const slotLit = highlight === 'leaves';
  const tableLit = highlight === 'tables';
  const history = highlight === 'history';
  const leftover = highlight === 'leftover';
  const bars = state === 'one' ? 3 : state === 'grow' ? 9 : 0;

  return (
    <Svg
      height={320}
      label="ลิ้นชักของ thread prune-demo-1 กับสามตารางใน Postgres: checkpoints, checkpoint_blobs, checkpoint_writes"
    >
      <T x={SLOT.x} y={20} size={16} anchor="start" weight={700}>
        ลิ้นชัก
      </T>
      <T x={TABLE.x} y={20} size={16} anchor="start" weight={700}>
        ตารางใน Postgres
      </T>

      <SketchRect
        seedKey="dr/slot"
        x={SLOT.x}
        y={SLOT.y}
        w={SLOT.w}
        h={SLOT.h}
        rounded
        stroke={slotLit ? accent : INK}
        strokeWidth={slotLit ? 2.6 : 1.8}
        fill={slotLit ? accent : undefined}
      />
      <T x={SLOT.x + 12} y={58} size={16} anchor="start" mono>
        prune-demo-1
      </T>

      {Array.from({ length: bars }, (_, i) => (
        <SketchRect
          key={i}
          seedKey={`dr/bar/${i}`}
          x={BAR.x}
          y={BAR.top + BAR.pitch * i}
          w={BAR.w}
          h={BAR.h}
          rounded
          stroke={MUTED}
          strokeWidth={1.2}
          fill={primary}
          fillOpacity={0.14}
        />
      ))}

      {kept
        ? Array.from({ length: 8 }, (_, i) => (
            <SketchRect
              key={i}
              seedKey={`dr/gone/${i}`}
              x={BAR.x}
              y={BAR.top + BAR.pitch * i}
              w={BAR.w}
              h={BAR.h}
              rounded
              dashed
              stroke={history ? danger : MUTED}
              strokeWidth={history ? 2 : 1.2}
            />
          ))
        : null}
      {kept ? (
        <SketchRect
          seedKey="dr/bar/kept"
          x={BAR.x}
          y={BAR.top + BAR.pitch * 8}
          w={BAR.w}
          h={BAR.h}
          rounded
          stroke={accent}
          strokeWidth={2.6}
          fill={accent}
          fillOpacity={0.24}
        />
      ) : null}

      {empty ? (
        <T x={SLOT_CENTRE} y={158} size={22} weight={700} fill={danger}>
          ว่าง
        </T>
      ) : null}
      {kept ? (
        <T x={SLOT_CENTRE} y={266} size={16} weight={700} fill={history ? danger : accent}>
          {history ? 'ย้อนไม่ได้' : 'เหลือ 1 ใบ'}
        </T>
      ) : null}

      {TABLES.map((name, i) => {
        const y = TABLE_Y[i]!;
        const gone = state === 'delete';
        const dangerBox = leftover && i > 0;
        const lit = tableLit || dangerBox;
        const stroke = gone ? MUTED : dangerBox ? danger : tableLit ? accent : INK;
        const ink = gone ? MUTED : dangerBox ? danger : tableLit ? accent : INK;
        return (
          <g key={name}>
            <SketchRect
              seedKey={`dr/table/${name}`}
              x={TABLE.x}
              y={y}
              w={TABLE.w}
              h={TABLE.h}
              rounded
              dashed={gone}
              stroke={stroke}
              strokeWidth={lit ? 2.4 : gone ? 1.4 : 1.8}
              fill={lit ? (dangerBox ? danger : accent) : undefined}
              fillOpacity={lit ? 0.07 : undefined}
            />
            <T x={TABLE.x + 12} y={y + 22} size={16} anchor="start" mono weight={700} fill={ink}>
              {name}
            </T>
            {counts ? (
              <T x={TABLE.x + TABLE.w - 12} y={y + 48} size={26} anchor="end" mono weight={700} fill={dangerBox ? danger : INK}>
                {counts[i]}
              </T>
            ) : null}
          </g>
        );
      })}

      {state === 'delete' ? (
        <T x={TABLE_CENTRE} y={292} size={16} fill={MUTED}>
          ลบทั้งชุด
        </T>
      ) : null}
      {leftover ? (
        <T x={TABLE_CENTRE} y={292} size={16} weight={700} fill={danger}>
          ยังค้าง
        </T>
      ) : null}
    </Svg>
  );
}

/** One thread, two channel slots: prune keeps the newest leaf of each, not one leaf for the thread. */
export function Channels() {
  const accent = roleColour('accent');
  const slots = [
    { x: 24, name: 'root', note: 'กราฟแม่' },
    { x: 240, name: 'child', note: 'กราฟลูก' },
  ];
  return (
    <Svg height={220} label="thread เดียวแบ่งเป็นสองช่อง root และ child เก็บช่องละหนึ่งใบ">
      <T x={230} y={18} size={16} weight={700}>
        thread เดียว แบ่งเป็นช่อง
      </T>
      {slots.map((slot) => (
        <g key={slot.name}>
          <SketchRect seedKey={`ch/${slot.name}`} x={slot.x} y={34} w={196} h={136} rounded stroke={accent} strokeWidth={1.8} />
          <T x={slot.x + 14} y={60} size={16} anchor="start" mono weight={700} fill={accent}>
            {slot.name}
          </T>
          <T x={slot.x + 14} y={86} size={16} anchor="start" fill={MUTED}>
            {slot.note}
          </T>
          <SketchRect seedKey={`ch/${slot.name}/bar`} x={slot.x + 14} y={104} w={168} h={16} rounded stroke={accent} strokeWidth={2.2} fill={accent} fillOpacity={0.2} />
          <T x={slot.x + 14} y={146} size={16} anchor="start" weight={700} fill={accent}>
            1 ใบ
          </T>
        </g>
      ))}
      <T x={230} y={196} size={16} weight={700}>
        เก็บช่องละ 1 ใบ
      </T>
    </Svg>
  );
}

/** A prune list with only thread A on it: A is pruned, B is left alone. */
export function PruneList() {
  const accent = roleColour('accent');
  const slots = [
    { x: 20, name: 'thread A', bars: 1, lit: true, note: 'ถูก prune' },
    { x: 240, name: 'thread B', bars: 4, lit: false, note: 'ไม่ถูกแตะ' },
  ];
  return (
    <Svg height={260} label="prune([A]) เก็บใบของ thread A เหลือใบเดียว ส่วน thread B ไม่ถูกแตะ">
      <SketchRect seedKey="pl/list" x={20} y={8} w={200} h={36} rounded stroke={accent} strokeWidth={2.2} fill={accent} fillOpacity={0.1} />
      <T x={120} y={26} size={16} mono weight={700} fill={accent}>
        prune([A])
      </T>
      <SketchArrow seedKey="pl/arrow" x1={120} y1={46} x2={120} y2={70} stroke={accent} strokeWidth={2} />
      {slots.map((slot, index) => (
        <g key={slot.name}>
          <SketchRect
            seedKey={`pl/slot/${index}`}
            x={slot.x}
            y={76}
            w={200}
            h={172}
            rounded
            stroke={slot.lit ? accent : INK}
            strokeWidth={slot.lit ? 2.6 : 1.8}
          />
          <T x={slot.x + 12} y={100} size={16} anchor="start" weight={700} fill={slot.lit ? accent : INK}>
            {slot.name}
          </T>
          {Array.from({ length: slot.bars }, (_, i) => (
            <SketchRect
              key={i}
              seedKey={`pl/bar/${index}/${i}`}
              x={slot.x + 12}
              y={124 + 22 * i}
              w={176}
              h={14}
              rounded
              stroke={slot.lit ? accent : MUTED}
              strokeWidth={slot.lit ? 2.4 : 1.4}
              fill={slot.lit ? accent : undefined}
              fillOpacity={slot.lit ? 0.24 : undefined}
            />
          ))}
          <T x={slot.x + 12} y={228} size={16} anchor="start" fill={slot.lit ? accent : MUTED}>
            {slot.note}
          </T>
        </g>
      ))}
    </Svg>
  );
}

/** The nightly job's choice: threads still in use keep their head, quiet ones are deleted. */
export function Nightly() {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  return (
    <Svg height={280} label="ตั้งเวลาไว้ทุกคืน: thread ที่ยังใช้เก็บใบล่าสุดด้วย keep_latest, thread ที่เงียบเกิน N วันลบด้วย delete">
      <SketchEllipse seedKey="ng/clock" cx={44} cy={44} w={52} h={52} stroke={INK} strokeWidth={2} />
      <SketchLine seedKey="ng/h1" x1={44} y1={44} x2={44} y2={26} stroke={INK} strokeWidth={2.2} />
      <SketchLine seedKey="ng/h2" x1={44} y1={44} x2={58} y2={50} stroke={INK} strokeWidth={2.2} />
      <T x={86} y={44} size={16} anchor="start" weight={700}>
        ตั้งเวลา
      </T>

      <SketchRect seedKey="ng/keep" x={16} y={92} w={428} h={76} rounded stroke={accent} strokeWidth={2.2} fill={accent} fillOpacity={0.07} />
      <T x={36} y={120} size={16} anchor="start" weight={700} fill={accent}>
        ยังใช้
      </T>
      <T x={36} y={148} size={16} anchor="start" fill={MUTED}>
        เก็บใบล่าสุด
      </T>
      <T x={424} y={120} size={16} anchor="end" mono weight={700} fill={accent}>
        keep_latest
      </T>

      <SketchRect seedKey="ng/delete" x={16} y={184} w={428} h={76} rounded stroke={danger} strokeWidth={2.2} fill={danger} fillOpacity={0.07} />
      <T x={36} y={212} size={16} anchor="start" weight={700} fill={danger}>
        เงียบเกิน N วัน
      </T>
      <T x={36} y={240} size={16} anchor="start" fill={MUTED}>
        ลบทั้ง thread
      </T>
      <T x={424} y={212} size={16} anchor="end" mono weight={700} fill={danger}>
        delete
      </T>
    </Svg>
  );
}
