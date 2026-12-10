// Part 21's drawings: the RAM drawer on the counter against the Postgres cabinet behind the shop
// (TwoStores); that cabinet as it gains a connection string, a pool, four tables and an end()
// (PgScene, TablesCard); two processes that share one thread (ResumeScene, DeleteThread); and the
// two doors into PostgresSaver, a URL and a pool (CtorDoors).
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function Svg({ w = 460, h = 330, label, children }: { w?: number; h?: number; label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 15, fill = INK, anchor = 'middle', weight, mono } = props;
  // 460 wide shrinks to about 350 px on a phone: 15 × 1.16 reads at about 13.5 px there.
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

/** Two strokes for the one thing that does not happen; no text inside, so it never hides a label. */
function Cross({ x, y, colour }: { x: number; y: number; colour: string }) {
  return (
    <>
      <SketchLine seedKey={`p21/cross-a/${x}/${y}`} x1={x - 7} y1={y - 7} x2={x + 7} y2={y + 7} stroke={colour} strokeWidth={2.4} />
      <SketchLine seedKey={`p21/cross-b/${x}/${y}`} x1={x + 7} y1={y - 7} x2={x - 7} y2={y + 7} stroke={colour} strokeWidth={2.4} />
    </>
  );
}

/** One checkpoint slip: a rounded row of a store. */
function Slip({ x, y, w, colour, dashed = false }: { x: number; y: number; w: number; colour: string; dashed?: boolean }) {
  return (
    <>
      <SketchRect seedKey={`p21/slip/${x}/${y}`} x={x} y={y} w={w} h={20} rounded stroke={MUTED} strokeWidth={1} dashed={dashed} fill={colour} />
      <T x={x + 8} y={y + 10} size={15} anchor="start" mono fill={MUTED}>
        checkpoint
      </T>
    </>
  );
}

/**
 * The two stores side by side: `ram` is Part 19's MemorySaver in the process (the reason the
 * next Part exists), `pg` is Postgres on disk, still there when the process closes.
 */
export function TwoStores({ mode }: { mode: 'ram' | 'pg' }) {
  const danger = roleColour('danger');
  const success = roleColour('success');
  const pg = mode === 'pg';
  const primary = roleColour('primary');
  return (
    <Svg label={pg ? 'โปรเซสเราไม่มี checkpoint ใน RAM แล้ว ส่วน Postgres เก็บ checkpoint บนดิสก์' : 'MemorySaver เก็บ checkpoint ใน RAM ของโปรเซส ปิดโปรเซสแล้วหาย'}>
      {/* our process */}
      <SketchRect seedKey="p21/two-left" x={8} y={20} w={210} h={290} rounded stroke={pg ? MUTED : INK} strokeWidth={1.6} dashed={pg} />
      <T x={113} y={44} size={16} weight={700} fill={pg ? MUTED : INK}>
        โปรเซสเรา
      </T>
      <SketchRect seedKey="p21/two-agent" x={20} y={60} w={186} h={52} rounded stroke={pg ? MUTED : INK} strokeWidth={1.6} />
      <T x={113} y={86} size={17} weight={700} fill={pg ? MUTED : INK}>
        agent
      </T>

      {pg ? (
        <>
          <SketchRect seedKey="p21/two-empty" x={20} y={128} w={186} h={116} rounded dashed stroke={MUTED} strokeWidth={1.4} />
          <T x={113} y={186} size={15} fill={MUTED}>
            ไม่มี checkpoint
          </T>
          <T x={113} y={280} size={15} weight={700} fill={success}>
            ปิดโปรเซสได้
          </T>
        </>
      ) : (
        <>
          <SketchRect seedKey="p21/two-drawer" x={20} y={128} w={186} h={116} rounded stroke={INK} strokeWidth={1.8} />
          <T x={113} y={150} size={16} weight={700}>
            MemorySaver
          </T>
          <T x={113} y={174} size={15} fill={MUTED}>
            RAM
          </T>
          <Slip x={34} y={192} w={158} colour={primary} />
          <Slip x={34} y={218} w={158} colour={success} />
          <T x={113} y={280} size={15} weight={700} fill={danger}>
            ปิดโปรเซส = หาย
          </T>
        </>
      )}

      {/* Postgres, the store behind the shop */}
      <SketchRect seedKey="p21/two-right" x={242} y={20} w={210} h={290} rounded stroke={pg ? INK : MUTED} strokeWidth={1.6} dashed={!pg} />
      <T x={347} y={44} size={16} weight={700} fill={pg ? INK : MUTED}>
        Postgres
      </T>
      {pg ? (
        <>
          <SketchRect seedKey="p21/two-cab" x={254} y={82} w={186} h={176} rounded stroke={INK} strokeWidth={1.8} />
          <T x={347} y={104} size={15} fill={MUTED}>
            ฐานข้อมูล
          </T>
          <T x={347} y={126} size={15} fill={MUTED}>
            ดิสก์
          </T>
          <Slip x={270} y={146} w={154} colour={roleColour('primary')} />
          <Slip x={270} y={172} w={154} colour={success} />
          <T x={347} y={280} size={15} weight={700} fill={success}>
            ปิดโปรเซสแล้วยังอยู่
          </T>
        </>
      ) : (
        <>
          <SketchRect seedKey="p21/two-ghost" x={254} y={82} w={186} h={176} rounded dashed stroke={MUTED} strokeWidth={1.4} />
          <T x={347} y={146} size={24} fill={danger} weight={700}>
            ?
          </T>
          <T x={347} y={190} size={15} fill={MUTED}>
            ยังไม่มีที่เก็บถาวร
          </T>
        </>
      )}
    </Svg>
  );
}

export type PgStep = 'cabinet' | 'key' | 'connect' | 'slot' | 'setup' | 'noSetup' | 'end' | 'endWrong';

/**
 * The inside of the topic: the agent with its `checkpointer` slot on the left, the Postgres
 * cabinet on the right. `key` adds the connection string, `connect` adds the pool, `slot` lights
 * the slot that takes any saver, `setup` fits four drawers, `end` closes the pool and `endWrong`
 * leaves it open. `highlight` lights the slot on the know slide; the divider shows the same scene
 * unlit.
 */
export function PgScene({ step, highlight }: { step: PgStep; highlight?: 'slot' | 'tables' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const primary = roleColour('primary');
  const showKey = step !== 'cabinet';
  const showPool = step === 'connect' || step === 'slot' || step === 'setup' || step === 'noSetup' || step === 'end' || step === 'endWrong';
  const showTables = step === 'setup' || step === 'noSetup' || step === 'end' || step === 'endWrong';
  const keyLit = step === 'key';
  const poolLit = step === 'connect';
  const slotLit = step === 'slot' || highlight === 'slot';
  const tablesLit = highlight === 'tables';
  const tablesBad = step === 'noSetup';
  const poolBad = step === 'endWrong';

  return (
    <Svg label="agent ในโปรเซสเรามีช่อง checkpointer ต่อกับตู้ Postgres; connection string และ pool พาไปถึงตาราง">
      <T x={112} y={20} size={15} weight={700} fill={MUTED}>
        โปรเซสเรา
      </T>

      {/* the agent and its slot */}
      <SketchRect seedKey="p21/pg-agent" x={10} y={38} w={205} h={104} rounded stroke={INK} strokeWidth={1.8} />
      <T x={112} y={62} size={18} weight={700}>
        agent
      </T>
      <T x={112} y={86} size={15} mono fill={MUTED}>
        createAgent
      </T>
      <SketchRect
        seedKey="p21/pg-slot"
        x={22}
        y={100}
        w={181}
        h={30}
        rounded
        stroke={slotLit ? accent : INK}
        strokeWidth={slotLit ? 2.8 : 1.4}
        fill={slotLit ? accent : undefined}
      />
      <T x={112} y={115} size={15} mono weight={700} fill={slotLit ? accent : INK}>
        checkpointer
      </T>

      {/* the connection string, once the parts start */}
      {showKey ? (
        <>
          <SketchRect
            seedKey="p21/pg-key"
            x={10}
            y={160}
            w={205}
            h={104}
            rounded
            stroke={keyLit ? accent : INK}
            strokeWidth={keyLit ? 2.8 : 1.4}
            fill={keyLit ? accent : undefined}
          />
          <T x={112} y={180} size={15} weight={700} fill={keyLit ? accent : INK}>
            connection string
          </T>
          <T x={112} y={206} size={15} mono>
            postgresql://
          </T>
          <T x={112} y={228} size={15} mono>
            user:***@
          </T>
          <T x={112} y={250} size={15} mono>
            host:5432/db
          </T>
        </>
      ) : (
        <SketchLine seedKey="p21/pg-link" x1={215} y1={120} x2={300} y2={120} stroke={MUTED} strokeWidth={1.4} dashed />
      )}

      {/* the pool: three open connections to the cabinet */}
      {showPool ? (
        <>
          {[0, 1, 2].map((i) => (
            <SketchLine
              key={i}
              seedKey={`p21/pg-pool/${i}`}
              x1={215}
              y1={110 + i * 20}
              x2={poolBad ? 292 : 300}
              y2={110 + i * 20}
              stroke={poolBad ? danger : poolLit ? accent : MUTED}
              strokeWidth={poolBad || poolLit ? 2.2 : 1.4}
              dashed
            />
          ))}
          <T x={257} y={96} size={15} weight={poolLit || poolBad ? 700 : undefined} fill={poolBad ? danger : poolLit ? accent : MUTED}>
            {poolBad ? 'ค้าง' : 'pool'}
          </T>
          {step === 'end' ? <Cross x={290} y={130} colour={danger} /> : null}
          {step === 'end' ? (
            <T x={257} y={168} size={15} weight={700} fill={success}>
              ปิดแล้ว
            </T>
          ) : null}
        </>
      ) : null}

      {/* the cabinet and its drawers */}
      <SketchRect seedKey="p21/pg-cab" x={300} y={38} w={150} h={222} rounded stroke={tablesBad ? danger : INK} strokeWidth={tablesBad ? 2.6 : 1.8} />
      <T x={375} y={62} size={17} weight={700} fill={tablesBad ? danger : INK}>
        Postgres
      </T>
      <T x={375} y={82} size={15} fill={MUTED}>
        ฐานข้อมูล
      </T>

      {showTables ? (
        [0, 1, 2, 3].map((i) => (
          <SketchRect
            key={i}
            seedKey={`p21/pg-table/${i}`}
            x={312}
            y={108 + i * 34}
            w={126}
            h={26}
            rounded
            dashed={step === 'noSetup'}
            stroke={tablesLit ? accent : tablesBad ? danger : MUTED}
            strokeWidth={tablesLit ? 2.2 : 1.6}
            fill={tablesLit ? accent : undefined}
          />
        ))
      ) : (
        <>
          <Slip x={318} y={108} w={114} colour={primary} />
          <Slip x={318} y={140} w={114} colour={success} />
          <Slip x={318} y={172} w={114} colour={primary} />
        </>
      )}

      {step === 'setup' ? (
        <>
          <SketchRect seedKey="p21/pg-badge" x={325} y={270} w={100} h={26} rounded stroke={accent} strokeWidth={2.2} fill={accent} />
          <T x={375} y={283} size={14} mono weight={700}>
            setup()
          </T>
        </>
      ) : null}
      {step === 'noSetup' ? (
        <T x={375} y={283} size={15} weight={700} fill={danger}>
          ไม่พบตาราง
        </T>
      ) : null}
      {step === 'end' ? (
        <T x={375} y={283} size={15} weight={700} fill={success}>
          end() ปิด pool
        </T>
      ) : null}
      {step === 'endWrong' ? (
        <T x={375} y={283} size={15} weight={700} fill={danger}>
          โปรเซสไม่จบ
        </T>
      ) : null}
    </Svg>
  );
}

/** The four tables `setup()` makes, named as the database names them, each with what it holds. */
export function TablesCard() {
  const accent = roleColour('accent');
  const rows = [
    { name: 'checkpoints', note: 'ใบ checkpoint ทุกใบ', lit: true },
    { name: 'checkpoint_blobs', note: 'ค่า state ก้อนใหญ่', lit: false },
    { name: 'checkpoint_writes', note: 'งานที่ยังเขียนไม่เสร็จ', lit: false },
    { name: 'checkpoint_migrations', note: 'เวอร์ชันของตาราง', lit: false },
  ];
  return (
    <Svg label="ตารางทั้งสี่ที่ setup สร้าง: checkpoints, checkpoint_blobs, checkpoint_writes, checkpoint_migrations">
      {rows.map((row, index) => {
        const y = 24 + index * 72;
        return (
          <g key={row.name}>
            <SketchRect
              seedKey={`p21/tables/${index}`}
              x={12}
              y={y}
              w={436}
              h={62}
              rounded
              stroke={row.lit ? accent : INK}
              strokeWidth={row.lit ? 2.4 : 1.4}
              fill={row.lit ? accent : undefined}
            />
            <T x={28} y={y + 20} size={15} anchor="start" mono weight={700} fill={row.lit ? accent : INK}>
              {row.name}
            </T>
            <T x={28} y={y + 48} size={15} anchor="start" fill={MUTED}>
              {row.note}
            </T>
          </g>
        );
      })}
    </Svg>
  );
}

export type ResumeStep = 'scene' | 'resume' | 'newsaver' | 'tag' | 'old';

/**
 * Two processes and one cabinet: process 1 writes the thread and closes, process 2 opens a new
 * PostgresSaver on the same `thread_id` and reads it back. `resume` lights the tag and the read,
 * `newsaver` lights the second saver, `tag` lights the tag, `old` shows the first saver used after
 * its pool was closed.
 */
export function ResumeScene({ step }: { step: ResumeStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const tagLit = step === 'resume' || step === 'tag';
  const newLit = step === 'newsaver';
  const oldWrong = step === 'old';

  return (
    <Svg label="โปรเซส 1 เขียน thread แล้วปิด โปรเซส 2 เปิด PostgresSaver ใหม่แล้วอ่าน thread เดิม">
      {/* the thread tag on the cabinet */}
      <SketchRect
        seedKey="p21/rs-tag"
        x={300}
        y={4}
        w={150}
        h={52}
        rounded
        stroke={tagLit ? accent : oldWrong ? MUTED : INK}
        strokeWidth={tagLit ? 2.6 : 1.4}
        fill={tagLit ? accent : undefined}
      />
      <T x={375} y={20} size={15} mono weight={700} fill={tagLit ? accent : INK}>
        thread_id
      </T>
      <T x={375} y={40} size={15} mono fill={tagLit ? accent : INK}>
        pg-resume-1
      </T>
      <SketchLine seedKey="p21/rs-tag-line" x1={375} y1={56} x2={375} y2={64} stroke={tagLit ? accent : MUTED} strokeWidth={1.4} />

      {/* process 1: wrote and closed */}
      <SketchRect seedKey="p21/rs-p1" x={10} y={70} w={215} h={110} rounded stroke={oldWrong ? danger : INK} strokeWidth={oldWrong ? 2.6 : 1.6} />
      <T x={117} y={92} size={16} weight={700} fill={oldWrong ? danger : INK}>
        โปรเซส 1
      </T>
      <T x={117} y={118} size={15} mono fill={oldWrong ? danger : MUTED}>
        saver1
      </T>
      <T x={117} y={148} size={15} weight={700} fill={danger}>
        ปิดแล้ว
      </T>

      {/* process 2: opened again */}
      <SketchRect seedKey="p21/rs-p2" x={10} y={204} w={215} h={110} rounded stroke={newLit ? accent : INK} strokeWidth={newLit ? 2.8 : 1.6} fill={newLit ? accent : undefined} />
      <T x={117} y={226} size={16} weight={700} fill={oldWrong ? MUTED : INK}>
        โปรเซส 2
      </T>
      <T x={117} y={252} size={15} mono fill={newLit ? accent : MUTED}>
        saver2
      </T>
      <T x={117} y={282} size={15} weight={700} fill={oldWrong ? MUTED : success}>
        เปิดใหม่
      </T>

      {/* the two trips to the cabinet */}
      <SketchArrow seedKey="p21/rs-write" x1={225} y1={125} x2={300} y2={125} stroke={oldWrong ? danger : MUTED} strokeWidth={oldWrong ? 2.2 : 1.6} dashed />
      <T x={262} y={110} size={15} fill={oldWrong ? danger : MUTED}>
        เขียน
      </T>
      <SketchArrow seedKey="p21/rs-read" x1={225} y1={259} x2={300} y2={240} stroke={step === 'resume' ? accent : MUTED} strokeWidth={step === 'resume' ? 2.4 : 1.6} dashed />
      <T x={262} y={282} size={15} fill={step === 'resume' ? accent : MUTED}>
        อ่าน
      </T>
      {oldWrong ? (
        <>
          <Cross x={262} y={125} colour={danger} />
          <T x={248} y={190} size={15} weight={700} fill={danger}>
            ใช้ไม่ได้
          </T>
        </>
      ) : null}

      {/* the cabinet */}
      <SketchRect seedKey="p21/rs-cab" x={300} y={64} w={150} h={238} rounded stroke={INK} strokeWidth={1.8} />
      <T x={375} y={88} size={17} weight={700}>
        Postgres
      </T>
      <Slip x={318} y={108} w={114} colour={roleColour('primary')} dashed={oldWrong} />
      <Slip x={318} y={142} w={114} colour={roleColour('success')} dashed={oldWrong} />
      <Slip x={318} y={176} w={114} colour={roleColour('primary')} dashed={oldWrong} />
    </Svg>
  );
}

/** `deleteThread` empties one thread: the tag stays, the checkpoints go to zero. */
export function DeleteThread() {
  const danger = roleColour('danger');
  return (
    <Svg label="deleteThread ลบ checkpoint ทั้งหมดของ thread นี้ เหลือศูนย์">
      <SketchRect seedKey="p21/del-panel" x={10} y={40} w={250} h={230} rounded stroke={INK} strokeWidth={1.8} />
      <T x={135} y={66} size={15} mono weight={700} fill={MUTED}>
        thread_id
      </T>
      <T x={135} y={90} size={15} mono>
        pg-resume-1
      </T>
      <Slip x={26} y={120} w={218} colour={roleColour('primary')} dashed />
      <Slip x={26} y={152} w={218} colour={roleColour('success')} dashed />
      <Slip x={26} y={184} w={218} colour={roleColour('primary')} dashed />
      <SketchLine seedKey="p21/del-cross-a" x1={26} y1={116} x2={244} y2={210} stroke={danger} strokeWidth={2.4} />
      <SketchLine seedKey="p21/del-cross-b" x1={244} y1={116} x2={26} y2={210} stroke={danger} strokeWidth={2.4} />
      <T x={135} y={244} size={17} weight={700} fill={danger}>
        เหลือ 0 ใบ
      </T>

      <SketchRect seedKey="p21/del-card" x={290} y={86} w={160} h={54} rounded stroke={danger} strokeWidth={2.2} fill={danger} />
      <T x={370} y={113} size={16} mono weight={700} fill={danger}>
        deleteThread
      </T>
      <SketchArrow seedKey="p21/del-arrow" x1={290} y1={113} x2={266} y2={113} stroke={danger} strokeWidth={2.2} />
    </Svg>
  );
}

/** The two doors into PostgresSaver: `new` takes a pool, `fromConnString` takes the URL. */
export function CtorDoors() {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  return (
    <Svg label="new PostgresSaver รับ pool ไม่รับ URL ส่วน fromConnString รับ URL แล้วสร้าง saver ให้">
      {/* the wrong door */}
      <SketchRect seedKey="p21/ctor-box" x={285} y={20} w={165} h={100} rounded stroke={INK} strokeWidth={1.8} />
      <T x={367} y={44} size={16} mono weight={700}>
        PostgresSaver
      </T>
      <T x={367} y={68} size={15} fill={MUTED}>
        constructor
      </T>
      <SketchRect seedKey="p21/ctor-slot" x={300} y={82} w={135} h={26} rounded stroke={danger} strokeWidth={2} />
      <T x={367} y={95} size={15} mono fill={danger}>
        pool
      </T>

      <SketchRect seedKey="p21/ctor-url" x={10} y={30} w={200} h={80} rounded stroke={danger} strokeWidth={1.8} />
      <T x={110} y={50} size={15} weight={700} fill={danger}>
        connection string
      </T>
      <T x={110} y={74} size={14} mono>
        postgresql://
      </T>
      <T x={110} y={94} size={14} mono>
        user:***@host/db
      </T>
      <SketchArrow seedKey="p21/ctor-wrong" x1={210} y1={70} x2={285} y2={70} stroke={danger} strokeWidth={2} />
      <Cross x={248} y={70} colour={danger} />

      {/* the right door */}
      <SketchRect seedKey="p21/ctor-from" x={10} y={190} w={220} h={64} rounded stroke={success} strokeWidth={2.2} fill={success} />
      <T x={120} y={222} size={14} mono weight={700}>
        fromConnString(url)
      </T>
      <SketchArrow seedKey="p21/ctor-right" x1={230} y1={222} x2={305} y2={222} stroke={success} strokeWidth={2.2} />
      <SketchRect seedKey="p21/ctor-out" x={305} y={190} w={145} h={64} rounded stroke={INK} strokeWidth={1.6} />
      <T x={377} y={222} size={15} mono weight={700}>
        PostgresSaver
      </T>
      <T x={120} y={276} size={15} weight={700} fill={accent}>
        ทางที่ใช้
      </T>
    </Svg>
  );
}
