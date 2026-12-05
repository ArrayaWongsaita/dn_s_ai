// Part 85's drawings: the deep agent's bag (Part 84's three slots plus the planning slot this
// Part opens), the virtual notepad inside the order folder's `files` channel, the drawer that
// keeps files with a table number, and the checklist that `write_todos` writes.
// The file names and counts are the ones the lesson and this Part's own runs printed (2026-12-04).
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
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight, mono } = props;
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
    <svg className="rs-figure" viewBox="0 0 480 330" role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

/* ------------------------------------------------------------------ Desk */

/** The opening bridge: Part 84's bag with three slots; `planning` opens the fourth (this Part). */
export function Desk({ step }: { step: 'bag' | 'planning' }) {
  const accent = roleColour('accent');
  const muted = MUTED;
  const open = step === 'planning';
  return (
    <Svg label="กระเป๋าของ deep agent มีช่องกระดานจด ผู้ช่วย โน้ตสรุป และช่องใบเช็กลิสต์ที่ Part นี้เปิด">
      <T x={240} y={24} size={18} weight={600}>
        กระเป๋าของ deep agent
      </T>
      <SketchRect seedKey="desk/bag" x={34} y={44} w={412} h={214} rounded stroke={INK} strokeWidth={1.8} />
      <T x={54} y={70} size={17} fill={muted} anchor="start">
        Part 84 ให้มาแล้ว
      </T>

      {[
        { x: 64, title: 'กระดานจด', sub: 'files' },
        { x: 188, title: 'ผู้ช่วย', sub: 'task' },
        { x: 312, title: 'โน้ตสรุป', sub: 'summarize' },
      ].map((slot) => (
        <g key={slot.title}>
          <SketchRect seedKey={`desk/slot/${slot.sub}`} x={slot.x} y={82} w={104} h={76} rounded stroke={INK} strokeWidth={1.5} />
          <T x={slot.x + 52} y={110} weight={600}>
            {slot.title}
          </T>
          <T x={slot.x + 52} y={136} size={17} mono fill={muted}>
            {slot.sub}
          </T>
        </g>
      ))}

      <SketchRect
        seedKey="desk/slot/plan"
        x={176}
        y={170}
        w={128}
        h={70}
        rounded
        stroke={open ? accent : muted}
        strokeWidth={open ? 2.8 : 1.5}
        fill={open ? accent : undefined}
        fillOpacity={open ? 0.16 : undefined}
        dashed={!open}
      />
      <T x={240} y={190} weight={open ? 700 : 400} fill={open ? accent : muted}>
        ใบเช็กลิสต์
      </T>
      <T x={240} y={212} size={17} mono fill={open ? accent : muted}>
        {open ? 'write_todos' : 'ปิดอยู่'}
      </T>
      {open ? (
        <SketchArrow seedKey="desk/open" x1={240} y1={266} x2={240} y2={242} stroke={accent} strokeWidth={2.2} />
      ) : (
        <T x={240} y={288} size={17} fill={muted}>
          Part 85 เปิดช่องนี้
        </T>
      )}
    </Svg>
  );
}

/* ------------------------------------------------------------------ Notepad */

export type NotepadStep = 'base' | 'state' | 'trace' | 'key' | 'write' | 'read' | 'tools' | 'disk' | 'keyDanger';

/** The notepad (the virtual file), the `files` channel of the order folder, and the detail panel. */
export function Notepad({ step }: { step: NotepadStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const muted = MUTED;
  const diskStep = step === 'state' || step === 'disk';
  const keyStep = step === 'key' || step === 'keyDanger';
  const dangerStep = step === 'disk' || step === 'keyDanger';
  return (
    <Svg label="กระดานจด /notes.md ถูกเก็บในช่อง files ของแฟ้มออเดอร์ ไม่ใช่ดิสก์; path คือกุญแจของไฟล์">
      <SketchRect seedKey="np/folder" x={14} y={46} w={318} h={252} rounded stroke={INK} strokeWidth={1.6} />
      <T x={173} y={68} weight={600}>
        แฟ้มออเดอร์
      </T>
      <SketchRect seedKey="np/files" x={28} y={86} w={290} h={196} rounded stroke={dangerStep && keyStep ? danger : INK} strokeWidth={1.4} />
      <T x={44} y={104} size={17} mono anchor="start" fill={step === 'state' || step === 'disk' ? accent : MUTED}>
        files
      </T>

      <SketchRect seedKey="np/note" x={44} y={120} w={258} h={146} rounded stroke={INK} strokeWidth={1.6} />
      <T x={58} y={142} size={17} mono anchor="start" weight={600}>
        /notes.md
      </T>
      <T x={58} y={176} anchor="start">
        ซื้อนมและไข่
      </T>
      <T x={58} y={212} anchor="start" size={17} fill={muted}>
        กระดานจด
      </T>

      {/* right detail panel */}
      {step === 'base' || step === 'state' || step === 'disk' ? (
        <>
          <SketchRect seedKey="np/disk" x={350} y={116} w={110} h={70} rounded stroke={dangerStep ? danger : muted} strokeWidth={dangerStep ? 2.4 : 1.4} />
          <T x={405} y={142} size={17} fill={dangerStep ? danger : muted}>
            ดิสก์
          </T>
          <T x={405} y={166} size={17} fill={dangerStep ? danger : muted}>
            {dangerStep ? 'ไม่ได้เขียน' : 'ไม่ใช้'}
          </T>
          {dangerStep ? (
            <T x={405} y={210} size={40} weight={700} fill={danger}>
              ✗
            </T>
          ) : null}
          {step === 'state' ? (
            <T x={405} y={284} size={17} fill={accent} weight={600}>
              อยู่ที่ files
            </T>
          ) : null}
        </>
      ) : null}

      {step === 'trace' ? (
        <>
          <SketchRect seedKey="np/written" x={348} y={78} w={118} h={56} rounded stroke={success} strokeWidth={2} />
          <T x={407} y={96} size={17} fill={success}>
            เขียนสำเร็จ
          </T>
          <T x={407} y={118} size={17} mono>
            /notes.md
          </T>
          <SketchRect seedKey="np/read" x={348} y={166} w={118} h={56} rounded stroke={success} strokeWidth={2} />
          <T x={407} y={184} size={17} fill={success}>
            อ่านได้
          </T>
          <T x={407} y={206} size={17} mono>
            1 บรรทัด
          </T>
          <SketchArrow seedKey="np/t1" x1={344} y1={120} x2={306} y2={142} stroke={success} strokeWidth={1.8} />
          <SketchArrow seedKey="np/t2" x1={306} y1={222} x2={344} y2={196} stroke={success} strokeWidth={1.8} />
        </>
      ) : null}

      {keyStep ? (
        <>
          <SketchRect seedKey="np/key1" x={348} y={96} w={118} h={42} rounded stroke={dangerStep ? danger : INK} strokeWidth={dangerStep ? 2.2 : 1.2} />
          <T x={407} y={117} size={17} mono fill={dangerStep ? danger : INK}>
            notes.md
          </T>
          <SketchRect seedKey="np/key2" x={348} y={158} w={118} h={42} rounded stroke={accent} strokeWidth={2} />
          <T x={407} y={179} size={17} mono>
            /notes.md
          </T>
          <T x={407} y={222} size={20} weight={700} fill={dangerStep ? danger : MUTED}>
            ≠
          </T>
          <T x={407} y={254} size={17} fill={dangerStep ? danger : muted}>
            {dangerStep ? 'หาไม่เจอ' : 'คนละ key'}
          </T>
        </>
      ) : null}

      {step === 'write' || step === 'read' ? (
        <>
          <SketchRect seedKey="np/card" x={346} y={92} w={122} h={130} rounded stroke={accent} strokeWidth={2.4} />
          <T x={407} y={116} size={17} mono weight={600} fill={accent}>
            {step === 'write' ? 'write_file' : 'read_file'}
          </T>
          <T x={365} y={150} size={17} mono anchor="start">
            file_path
          </T>
          {step === 'write' ? (
            <T x={365} y={180} size={17} mono anchor="start">
              content
            </T>
          ) : (
            <>
              <T x={365} y={180} size={17} mono anchor="start">
                offset
              </T>
              <T x={365} y={208} size={17} mono anchor="start">
                limit
              </T>
            </>
          )}
        </>
      ) : null}

      {step === 'tools' ? (
        <>
          {['ls', 'glob', 'grep', 'edit_file'].map((name, index) => (
            <g key={name}>
              <SketchRect seedKey={`np/tool/${name}`} x={348} y={60 + index * 52} w={116} h={40} rounded stroke={INK} strokeWidth={1.4} />
              <T x={406} y={80 + index * 52} size={17} mono>
                {name}
              </T>
            </g>
          ))}
        </>
      ) : null}
    </Svg>
  );
}

/* ------------------------------------------------------------------ Drawer */

export type DrawerStep = 'base' | 'thread' | 'checkpointer' | 'backend' | 'saver' | 'id' | 'empty';

/** The table's drawer: files live with the table number, and the checker's drawer is what loads them back. */
export function Drawer({ step }: { step: DrawerStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const muted = MUTED;
  const two = step !== 'base' && step !== 'empty';
  const empty = step === 'empty';
  return (
    <Svg label="ลิ้นชักของโต๊ะ 1 เก็บกระดาน /memo.md ไว้; โต๊ะใหม่ไม่มีกระดาน; ไม่มีลิ้นชักก็อ่านไม่เจอ">
      {step === 'id' ? (
        <g>
          <SketchRect seedKey="dr/tag" x={30} y={0} w={180} h={46} rounded stroke={accent} strokeWidth={2} fill={accent} fillOpacity={0.14} />
          <T x={120} y={14} size={17} mono fill={accent} weight={600}>
            thread_id
          </T>
          <T x={120} y={35} size={17} mono>
            p85-files
          </T>
        </g>
      ) : null}

      <SketchRect seedKey="dr/table1" x={20} y={54} w={200} h={60} rounded stroke={INK} strokeWidth={1.6} />
      <T x={120} y={76} weight={600}>
        โต๊ะ 1
      </T>
      <T x={120} y={98} size={17} fill={muted}>
        thread
      </T>

      <SketchRect seedKey="dr/drawer1" x={40} y={128} w={160} h={120} rounded stroke={step === 'checkpointer' ? accent : empty ? danger : INK} strokeWidth={step === 'checkpointer' || empty ? 2.6 : 1.6} />
      <T x={120} y={148} size={17} weight={600} fill={empty ? danger : step === 'checkpointer' ? accent : INK}>
        ลิ้นชัก
      </T>
      {empty ? (
        <T x={120} y={196} size={17} fill={danger}>
          ว่าง
        </T>
      ) : (
        <g>
          <SketchRect seedKey="dr/note1" x={54} y={158} w={132} h={78} rounded stroke={INK} strokeWidth={1.2} fill={roleColour('primary')} fillOpacity={0.1} />
          <T x={66} y={176} size={17} mono anchor="start">
            /memo.md
          </T>
          <T x={66} y={220} size={17} anchor="start">
            ซื้อนม
          </T>
        </g>
      )}
      {step === 'checkpointer' ? (
        <T x={120} y={278} size={17} fill={accent} weight={600}>
          โหลดกลับ
        </T>
      ) : null}

      {step === 'backend' ? (
        <g>
          <SketchRect seedKey="dr/backend" x={40} y={260} w={160} h={38} rounded stroke={INK} strokeWidth={1.4} />
          <T x={120} y={279} size={17} mono>
            StateBackend
          </T>
        </g>
      ) : null}
      {step === 'saver' ? (
        <g>
          <SketchRect seedKey="dr/saver" x={40} y={254} w={160} h={48} rounded stroke={accent} strokeWidth={2} />
          <T x={120} y={270} size={17} mono fill={accent}>
            MemorySaver
          </T>
          <T x={120} y={290} size={17} mono fill={accent}>
            RAM
          </T>
        </g>
      ) : null}

      {two ? (
        <>
          <SketchRect seedKey="dr/table2" x={260} y={54} w={200} h={60} rounded stroke={INK} strokeWidth={1.6} />
          <T x={360} y={76} weight={600}>
            โต๊ะ 2
          </T>
          <T x={360} y={98} size={17} fill={muted}>
            โต๊ะใหม่
          </T>
          <SketchRect seedKey="dr/drawer2" x={280} y={128} w={160} h={120} rounded stroke={muted} strokeWidth={1.4} dashed />
          <T x={360} y={148} size={17} fill={muted}>
            ลิ้นชัก
          </T>
          <T x={360} y={196} size={17} fill={muted}>
            ว่าง
          </T>
        </>
      ) : null}

      {empty ? (
        <T x={120} y={286} size={17} fill={danger} weight={600}>
          File not found
        </T>
      ) : null}
    </Svg>
  );
}

/* ------------------------------------------------------------------ Checklist */

export type ChecklistStep = 'base' | 'todos' | 'gate' | 'args' | 'state' | 'answer' | 'skip' | 'gateDanger';

const ITEMS = ['เขียน /a.md', 'เขียน /b.md', 'อ่านทั้งสองไฟล์'];
const MINI = ['1', '2', '3'];

function Status({ x, y, status }: { x: number; y: number; status: 'pending' | 'in_progress' | 'completed' }) {
  const colour = status === 'completed' ? roleColour('success') : status === 'in_progress' ? roleColour('warning') : MUTED;
  const label = status === 'completed' ? 'เสร็จ' : status === 'in_progress' ? 'ทำ' : 'รอ';
  return (
    <g>
      <SketchRect seedKey={`cl/status/${status}`} x={x} y={y} w={44} h={24} rounded stroke={colour} strokeWidth={1.8} />
      <T x={x + 22} y={y + 12} size={17} fill={colour} weight={600}>
        {label}
      </T>
    </g>
  );
}

/** The checklist `write_todos` writes, plus the gate that makes the tool available. */
export function Checklist({ step }: { step: ChecklistStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const muted = MUTED;
  const skipped = step === 'skip';
  const complete = step === 'answer' || step === 'state';
  const rows = step === 'skip' ? [] : ITEMS;
  const statuses: ('pending' | 'in_progress' | 'completed')[] = complete
    ? ['completed', 'completed', 'completed']
    : ['in_progress', 'pending', 'pending'];
  return (
    <Svg label="ใบเช็กลิสต์ของ agent มี 3 ข้อ พร้อมสถานะ รอ ทำ เสร็จ; middleware เป็นประตูที่เพิ่ม tool write_todos">
      <SketchRect seedKey="cl/sheet" x={18} y={40} w={244} h={252} rounded stroke={INK} strokeWidth={1.6} />
      <T x={140} y={62} weight={600}>
        ใบเช็กลิสต์
      </T>

      {skipped ? (
        <>
          <T x={140} y={166} size={44} mono fill={muted} weight={700}>
            []
          </T>
          <T x={140} y={214} size={17} fill={muted}>
            งานสั้น โมเดลข้าม
          </T>
        </>
      ) : rows.length === 0 ? (
        <T x={140} y={166} size={17} fill={muted}>
          ยังว่าง
        </T>
      ) : (
        rows.map((text, index) => {
          const y = 82 + index * 54;
          return (
            <g key={text}>
              <SketchRect seedKey={`cl/row/${index}`} x={32} y={y} w={216} h={42} rounded stroke={INK} strokeWidth={1.2} />
              <T x={44} y={y + 21} size={17} anchor="start">
                {text}
              </T>
              <Status x={190} y={y + 9} status={statuses[index]} />
            </g>
          );
        })
      )}
      {step === 'todos' ? (
        <T x={140} y={278} size={17} fill={muted}>
          รอ · ทำ · เสร็จ
        </T>
      ) : null}

      {/* right detail panel */}
      {step === 'base' || step === 'todos' || step === 'state' ? (
        <>
          <SketchRect seedKey="cl/folder" x={278} y={72} w={184} h={176} rounded stroke={step === 'state' || step === 'todos' ? accent : INK} strokeWidth={step === 'state' || step === 'todos' ? 2.4 : 1.4} />
          <T x={370} y={94} weight={600} fill={step === 'state' || step === 'todos' ? accent : INK}>
            แฟ้มออเดอร์
          </T>
          <SketchRect seedKey="cl/todos" x={294} y={116} w={152} h={110} rounded stroke={step === 'state' || step === 'todos' ? accent : INK} strokeWidth={step === 'state' || step === 'todos' ? 2 : 1.2} />
          <T x={308} y={134} size={17} mono anchor="start" fill={step === 'state' ? accent : MUTED}>
            todos
          </T>
          {[0, 1, 2].map((index) => (
            <g key={index}>
              <SketchRect seedKey={`cl/trow/${index}`} x={306} y={144 + index * 26} w={128} h={22} rounded stroke={MUTED} strokeWidth={1} />
              <T x={370} y={155 + index * 26} size={17} fill={MUTED}>
                {MINI[index]}
              </T>
            </g>
          ))}
          {step === 'state' ? (
            <T x={370} y={268} size={17} fill={accent}>
              อ่านที่ result.todos
            </T>
          ) : null}
        </>
      ) : null}

      {step === 'gate' || step === 'gateDanger' ? (
        <>
          <SketchRect seedKey="cl/gate" x={300} y={66} w={150} h={140} rounded stroke={step === 'gateDanger' ? danger : accent} strokeWidth={step === 'gateDanger' ? 2.6 : 2.2} dashed={step === 'gateDanger'} />
          <T x={375} y={94} size={17} weight={600} fill={step === 'gateDanger' ? danger : accent}>
            middleware
          </T>
          <T x={375} y={124} size={17} fill={muted}>
            {step === 'gateDanger' ? 'ไม่ได้ใส่' : 'ประตูเปิด'}
          </T>
          <SketchArrow seedKey="cl/gate-arrow" x1={375} y1={168} x2={375} y2={206} stroke={step === 'gateDanger' ? danger : accent} strokeWidth={2} />
          <SketchRect seedKey="cl/tool" x={312} y={212} w={126} h={38} rounded stroke={step === 'gateDanger' ? muted : accent} strokeWidth={1.8} />
          <T x={375} y={231} size={17} mono fill={step === 'gateDanger' ? muted : accent}>
            write_todos
          </T>
          {step === 'gateDanger' ? (
            <T x={375} y={276} size={17} weight={700} fill={danger}>
              ✗ ไม่มี tool
            </T>
          ) : null}
        </>
      ) : null}

      {step === 'args' ? (
        <>
          <SketchRect seedKey="cl/args" x={288} y={76} w={164} h={154} rounded stroke={accent} strokeWidth={2.2} />
          <T x={370} y={98} size={17} mono weight={600} fill={accent}>
            todos[0]
          </T>
          <T x={300} y={126} size={17} mono anchor="start" fill={MUTED}>
            content
          </T>
          <T x={300} y={148} size={17} anchor="start">
            เขียน /a.md
          </T>
          <T x={300} y={180} size={17} mono anchor="start" fill={MUTED}>
            status
          </T>
          <T x={300} y={202} size={17} anchor="start">
            in_progress
          </T>
        </>
      ) : null}

      {step === 'answer' ? (
        <>
          <SketchRect seedKey="cl/bubble" x={292} y={80} w={158} h={64} rounded stroke={roleColour('success')} strokeWidth={2.2} />
          <T x={371} y={104} size={17} fill={roleColour('success')}>
            คำตอบ
          </T>
          <T x={371} y={128} size={17} fill={muted}>
            messages.at(-1)
          </T>
          <SketchArrow seedKey="cl/answer-arrow" x1={262} y1={112} x2={288} y2={112} stroke={roleColour('success')} strokeWidth={2} />
          <T x={370} y={178} size={17} fill={danger} weight={600}>
            todos ≠ คำตอบ
          </T>
          <T x={370} y={208} size={17} fill={muted}>
            แผนเป็นแค่ทางผ่าน
          </T>
        </>
      ) : null}

      {step === 'skip' ? (
        <>
          <SketchRect seedKey="cl/skip" x={292} y={112} w={158} h={72} rounded stroke={muted} strokeWidth={1.6} dashed />
          <T x={371} y={136} size={17} fill={muted}>
            todos: []
          </T>
          <T x={371} y={162} size={17} fill={muted}>
            งานน้อยกว่า 3 ขั้น
          </T>
        </>
      ) : null}
    </Svg>
  );
}

/* ------------------------------------------------------------------ Stack */

/** Steps stacked top to bottom, each joined to the next by an arrow down: a parts intro that stays readable on a phone. */
export function Stack({ steps, highlight }: { steps: string[]; highlight?: number }) {
  const W = 420;
  const BOX = 44;
  const GAP = 20;
  const H = 24 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((step, index) => {
        const y = 12 + index * (BOX + GAP);
        const lit = highlight === index;
        return (
          <g key={step}>
            <SketchRect seedKey={`st/${index}`} x={30} y={y} w={W - 60} h={BOX} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.8 : 1.6} fill={lit ? accent : undefined} />
            <T x={W / 2} y={y + BOX / 2} weight={lit ? 600 : undefined}>
              {step}
            </T>
            {index < steps.length - 1 ? (
              <SketchArrow seedKey={`st/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.8} />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
