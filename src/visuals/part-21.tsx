// Part 21's drawing: the restaurant's document cabinet (Postgres). The same scene grows from
// the RAM drawer on the counter (MemorySaver) to the cabinet behind the shop, its 4 drawers,
// its connection string, the pool, a new waiter and a cleared table.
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
  const { x, y, children, size = 16, fill = INK, anchor = 'middle', weight, mono } = props;
  // 480 wide shrinks to about 360 px on a phone; 16 × 1.16 reads at about 14 px.
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size * 1.16} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

export type PgStep = 'ram' | 'cabinet' | 'key' | 'connect' | 'setup' | 'tables' | 'end' | 'restart' | 'delete';
export type PgMark = 'db' | 'key' | 'pool' | 'slot' | 'drawers' | 'tag' | 'newsaver' | 'oldsaver';

const DRAWERS = ['ชั้น 1', 'ชั้น 2', 'ชั้น 3', 'ชั้น 4'];
const TABLES = ['checkpoints', 'blobs', 'writes', 'migrations'];

function Drawer({ x, y, w, h, label, lit = false, danger = false, dashed = false, empty = false }: { x: number; y: number; w: number; h: number; label: string; lit?: boolean; danger?: boolean; dashed?: boolean; empty?: boolean }) {
  const accent = roleColour('accent');
  const red = roleColour('danger');
  return (
    <g>
      <SketchRect seedKey={`pg/drawer/${label}/${x}/${y}`} x={x} y={y} w={w} h={h} rounded stroke={danger ? red : lit ? accent : INK} strokeWidth={danger || lit ? 2.4 : 1.4} dashed={dashed} fill={lit ? accent : undefined} />
      <T x={x + w / 2} y={y + h / 2} size={15} weight={lit || danger ? 600 : undefined} fill={danger ? red : INK}>
        {empty ? 'ว่าง' : label}
      </T>
    </g>
  );
}

function Cabinet({ step, highlight, fails }: { step: PgStep; highlight?: PgMark; fails: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const red = fails;
  const tableMode = step === 'tables' || step === 'delete';
  const setupMode = step === 'setup';
  const labels = tableMode ? TABLES : DRAWERS;
  const drawersLit = highlight === 'drawers' || tableMode;
  const cabinetStroke = red ? danger : highlight === 'db' ? accent : INK;
  return (
    <g>
      <SketchRect seedKey="pg/cabinet" x={300} y={66} w={164} h={234} rounded stroke={cabinetStroke} strokeWidth={red || highlight === 'db' ? 2.8 : 2} />
      {fails ? (
        <T x={382} y={176} size={18} fill={danger} weight={700}>ไม่พบตาราง</T>
      ) : (
        labels.map((label, index) => {
          const y = 86 + index * 50;
          const lit = drawersLit;
          return (
            <g key={label}>
              <Drawer
                x={314}
                y={y}
                w={136}
                h={40}
                label={label}
                lit={lit}
                dashed={setupMode}
                empty={step === 'delete' && index === 0}
              />
              {step === 'delete' && index === 0 ? (
                <T x={444} y={y + 20} size={14} fill={danger} weight={700}>0</T>
              ) : null}
            </g>
          );
        })
      )}
      {setupMode ? (
        <>
          <SketchRect seedKey="pg/setup-badge" x={300} y={306} w={86} h={22} rounded stroke={accent} strokeWidth={2.4} fill={accent} />
          <T x={343} y={317} size={14} mono weight={700}>setup()</T>
        </>
      ) : null}
      {step === 'tables' ? (
        <T x={382} y={316} size={14} weight={700} fill={success}>4 ตารางพร้อม</T>
      ) : null}
    </g>
  );
}

export function PgCabinet({ step, highlight, wrong = false, fails = false }: { step: PgStep; highlight?: PgMark; wrong?: boolean; fails?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const showCabinet = step !== 'ram';
  const ghost = step === 'ram';
  const tagLit = highlight === 'tag';
  const keyLit = highlight === 'key';
  const poolLit = highlight === 'pool';
  const slotLit = highlight === 'slot';
  const newLit = highlight === 'newsaver';
  const oldWrong = wrong && step === 'restart';
  const keyWrong = wrong && step === 'key';
  const endWrong = wrong && step === 'end';
  const agent = step === 'connect' || step === 'end';
  const restart = step === 'restart';

  return (
    <Svg w={480} h={330} label="ลิ้นชัก MemorySaver บนเคาน์เตอร์กับตู้ Postgres หลังร้าน พร้อมกุญแจและพนักงานคนใหม่">
      <T x={126} y={22} size={15} weight={700} fill={MUTED}>โปรเซสเรา</T>
      {!restart ? <T x={382} y={22} size={15} weight={700} fill={showCabinet ? INK : MUTED}>{showCabinet ? 'Postgres' : 'ที่เก็บถาวร?'}</T> : null}
      <SketchLine seedKey="pg/divide" x1={252} y1={12} x2={252} y2={318} stroke={MUTED} strokeWidth={1.4} dashed />

      {/* the counter and the RAM drawer */}
      <SketchLine seedKey="pg/counter" x1={16} y1={300} x2={236} y2={300} stroke={INK} strokeWidth={1.8} />
      <T x={126} y={318} size={14} fill={step === 'ram' ? danger : MUTED} weight={step === 'ram' ? 700 : undefined}>
        {step === 'ram' ? 'ปิดร้าน = state หาย' : 'RAM · ปิดร้านหาย'}
      </T>
      <T x={110} y={156} size={16} weight={700}>MemorySaver</T>
      <SketchRect seedKey="pg/ram" x={46} y={174} w={128} h={110} rounded stroke={INK} strokeWidth={1.8} />
      <T x={110} y={196} size={16} weight={700}>RAM</T>
      {[0, 1, 2].map((i) => (
        <SketchRect
          key={i}
          seedKey={`pg/ram-slip/${i}`}
          x={62}
          y={214 + i * 24}
          w={96}
          h={18}
          rounded
          stroke={MUTED}
          strokeWidth={1}
          fill={i % 2 === 0 ? roleColour('primary') : success}
          fillOpacity={0.12}
        />
      ))}

      {/* the cabinet: a ghost outline on the RAM slide, solid after it */}
      {ghost ? (
        <>
          <SketchRect seedKey="pg/ghost" x={300} y={66} w={164} h={234} rounded stroke={danger} strokeWidth={2} dashed />
          <T x={382} y={170} size={24} fill={danger} weight={700}>?</T>
          <T x={382} y={204} size={15} fill={MUTED}>ยังไม่มีตู้</T>
          <T x={382} y={316} size={14} fill={danger} weight={700}>ไม่มีอะไรเก็บ state</T>
        </>
      ) : (
        <>
          <Cabinet step={step} highlight={highlight} fails={fails} />
          {step === 'cabinet' ? (
            <T x={382} y={316} size={14} fill={success} weight={700}>ปิดร้านแล้วยังอยู่</T>
          ) : null}
          {step === 'end' ? (
            <T x={382} y={316} size={14} fill={endWrong ? danger : success} weight={700}>
              {endWrong ? 'โปรเซสค้าง' : 'end() ปิด pool'}
            </T>
          ) : null}
          {step === 'setup' ? null : null}
        </>
      )}

      {/* connection string card */}
      {(step === 'key' || step === 'connect') && (
        <g>
          <T x={239} y={178} size={14} weight={700} fill={keyWrong ? danger : keyLit ? accent : MUTED}>
            {keyWrong ? 'Pool ไม่ใช่ URL' : 'connection'}
          </T>
          <SketchRect
            seedKey="pg/key"
            x={180}
            y={190}
            w={118}
            h={78}
            rounded
            stroke={keyWrong ? danger : keyLit ? accent : MUTED}
            strokeWidth={keyWrong || keyLit ? 2.8 : 1.4}
            fill={keyLit ? accent : keyWrong ? danger : undefined}
          />
          <T x={239} y={206} size={12} mono weight={keyWrong || keyLit ? 700 : undefined} fill={keyWrong ? danger : INK}>postgresql://</T>
          <T x={239} y={224} size={12} mono weight={keyWrong || keyLit ? 700 : undefined} fill={keyWrong ? danger : INK}>user:***@</T>
          <T x={239} y={242} size={12} mono weight={keyWrong || keyLit ? 700 : undefined} fill={keyWrong ? danger : INK}>host:5432/db</T>
          <SketchLine seedKey="pg/key-line" x1={298} y1={224} x2={300} y2={224} stroke={keyWrong ? danger : keyLit ? accent : MUTED} strokeWidth={1.8} dashed={keyWrong} />
        </g>
      )}

      {/* the agent, the pool and its slot */}
      {agent && (
        <g>
          <SketchRect seedKey="pg/agent" x={24} y={64} w={108} h={70} rounded stroke={INK} strokeWidth={1.8} />
          <T x={78} y={86} size={16} weight={700}>agent</T>
          <T x={78} y={112} size={14} mono fill={slotLit ? accent : MUTED}>ช่อง</T>
          {[0, 1, 2].map((i) => (
            <SketchLine
              key={i}
              seedKey={`pg/pool/${i}`}
              x1={132}
              y1={80 + i * 16}
              x2={endWrong ? 286 : 300}
              y2={80 + i * 16}
              stroke={endWrong ? danger : poolLit || slotLit ? accent : MUTED}
              strokeWidth={endWrong || poolLit || slotLit ? 2.2 : 1.4}
              dashed
            />
          ))}
          {endWrong ? (
            <>
              <T x={292} y={80} size={18} fill={danger} weight={700}>✕</T>
              <T x={220} y={164} size={14} fill={danger} weight={700}>pool ปิด</T>
              <T x={216} y={184} size={20} fill={danger} weight={700}>∞</T>
            </>
          ) : (
            <T x={216} y={66} size={14} fill={poolLit || slotLit ? accent : MUTED} weight={poolLit || slotLit ? 700 : undefined}>pool</T>
          )}
        </g>
      )}

      {/* the two processes and the table tag */}
      {restart && (
        <g>
          <SketchRect seedKey="pg/p1" x={16} y={64} w={92} h={70} rounded stroke={oldWrong ? danger : INK} strokeWidth={oldWrong ? 2.6 : 1.6} />
          <T x={62} y={84} size={15} weight={700} fill={oldWrong ? danger : INK}>โปรเซส 1</T>
          <T x={62} y={106} size={14} mono fill={oldWrong ? danger : MUTED}>saver 1</T>
          <T x={62} y={124} size={14} fill={danger}>ปิดแล้ว</T>
          <SketchRect seedKey="pg/p2" x={120} y={64} w={92} h={70} rounded stroke={newLit ? accent : INK} strokeWidth={newLit ? 2.8 : 1.6} fill={newLit ? accent : undefined} />
          <T x={166} y={84} size={15} weight={700}>โปรเซส 2</T>
          <T x={166} y={106} size={14} mono fill={newLit ? accent : MUTED} weight={newLit ? 700 : undefined}>saver 2</T>
          <T x={166} y={124} size={14} fill={success}>เปิดใหม่</T>
          <SketchLine seedKey="pg/restart-line" x1={212} y1={100} x2={300} y2={100} stroke={newLit ? accent : oldWrong ? danger : MUTED} strokeWidth={newLit || oldWrong ? 2.2 : 1.4} dashed />
          {oldWrong ? (
            <>
              <T x={268} y={84} size={16} fill={danger} weight={700}>✕</T>
              <T x={214} y={164} size={14} fill={danger} weight={700}>pool ปิด</T>
            </>
          ) : null}
          <SketchRect seedKey="pg/tag" x={300} y={8} w={164} h={42} rounded stroke={tagLit ? accent : INK} strokeWidth={tagLit ? 2.6 : 1.4} fill={tagLit ? accent : undefined} />
          <T x={382} y={20} size={14} mono weight={tagLit ? 700 : undefined}>thread_id</T>
          <T x={382} y={38} size={14} mono weight={tagLit ? 700 : undefined}>pg-resume-1</T>
          <T x={382} y={316} size={14} fill={MUTED} weight={600}>ตู้ Postgres</T>
        </g>
      )}

      {/* deleteThread: the table is emptied */}
      {step === 'delete' && (
        <g>
          <SketchRect seedKey="pg/del-tag" x={180} y={178} w={120} h={34} rounded stroke={danger} strokeWidth={2.2} />
          <T x={240} y={195} size={14} mono fill={danger} weight={700}>deleteThread</T>
          <SketchArrow seedKey="pg/del-arrow" x1={300} y1={190} x2={312} y2={110} stroke={danger} strokeWidth={2.2} />
          <T x={240} y={230} size={14} fill={danger} weight={700}>thread นี้ = 0</T>
        </g>
      )}
    </Svg>
  );
}

export function PgStack({ steps, highlight }: { steps: string[]; highlight?: number }) {
  const W = 360;
  const BOX = 46;
  const GAP = 22;
  const H = 18 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <Svg w={W} h={H} label={steps.join(' → ')}>
      {steps.map((step, index) => {
        const y = 10 + index * (BOX + GAP);
        const lit = highlight === index;
        return (
          <g key={index}>
            <SketchRect seedKey={`pg-st/${index}`} x={36} y={y} w={W - 72} h={BOX} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.8 : 1.6} fill={lit ? accent : undefined} />
            <T x={W / 2} y={y + BOX / 2} size={15} weight={lit ? 600 : undefined}>{step}</T>
            {index < steps.length - 1 ? (
              <SketchArrow seedKey={`pg-st/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.8} />
            ) : null}
          </g>
        );
      })}
    </Svg>
  );
}
