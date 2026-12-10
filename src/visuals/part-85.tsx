// Part 85's drawings: the bag Part 84 handed over, the notepad that lives in the order
// folder's `files` channel, the table drawer that keeps that folder per thread, and the
// checklist `write_todos` writes. Every path, tool name and status here is one the
// lesson, its real run, or this Part's probes printed (2026-12-04).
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

/* ------------------------------------------------------------------ Bag */

/** Part 84's bag: three slots that came with it, and the planning slot this Part opens. */
export function Bag({ focus = 'files', open = false }: { focus?: 'files' | 'plan'; open?: boolean }) {
  const accent = roleColour('accent');
  const muted = MUTED;
  const slots = [
    { x: 40, title: 'กระดานจด', sub: 'files', key: 'files' as const },
    { x: 186, title: 'ผู้ช่วย', sub: 'task', key: 'task' as const },
    { x: 332, title: 'โน้ตสรุป', sub: 'summarize', key: 'notes' as const },
  ];
  return (
    <Svg label="กระเป๋าของ deep agent มีกระดานจด ผู้ช่วย โน้ตสรุป และช่องใบเช็กลิสต์ที่ยังปิดอยู่">
      <T x={240} y={20} size={18} weight={600}>
        กระเป๋าของ deep agent
      </T>
      <SketchRect seedKey="bag/body" x={24} y={40} w={432} h={236} rounded stroke={INK} strokeWidth={1.8} />
      <T x={42} y={60} size={17} fill={muted} anchor="start">
        Part 84 ให้มาแล้ว
      </T>

      {slots.map((slot) => {
        const lit = focus === slot.key;
        return (
          <g key={slot.key}>
            <SketchRect
              seedKey={`bag/slot/${slot.key}`}
              x={slot.x}
              y={78}
              w={130}
              h={80}
              rounded
              stroke={lit ? accent : INK}
              strokeWidth={lit ? 2.6 : 1.5}
              fill={lit ? accent : undefined}
            />
            <T x={slot.x + 65} y={104} weight={600}>
              {slot.title}
            </T>
            <T x={slot.x + 65} y={134} mono fill={lit ? accent : muted}>
              {slot.sub}
            </T>
          </g>
        );
      })}

      <SketchRect
        seedKey="bag/slot/plan"
        x={170}
        y={180}
        w={140}
        h={72}
        rounded
        stroke={open ? accent : muted}
        strokeWidth={open ? 2.6 : 1.5}
        fill={open ? accent : undefined}
        dashed={!open}
      />
      <T x={240} y={204} weight={open ? 700 : 400} fill={open ? accent : muted}>
        ใบเช็กลิสต์
      </T>
      <T x={240} y={230} mono fill={open ? accent : muted}>
        {open ? 'write_todos' : 'ยังปิดอยู่'}
      </T>

      <T x={240} y={292} size={17} fill={open ? accent : muted}>
        {open ? 'Part นี้เปิดช่องนี้แล้ว' : 'Part นี้เปิดช่องนี้'}
      </T>
    </Svg>
  );
}

/* ------------------------------------------------------------------ Board */

export type BoardStep = 'base' | 'disk' | 'map' | 'write' | 'read' | 'cards' | 'key' | 'keyError';

/**
 * The order folder with its `files` channel: the notepad a `write_file` writes into and a
 * `read_file` reads from. The folder and the file card never move; the panel on the right is
 * the part under discussion.
 */
export function Board({ step }: { step: BoardStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const muted = MUTED;
  const fileLit = step === 'disk' || step === 'write' || step === 'read';
  const call = step === 'write' || step === 'read';
  return (
    <Svg label="แฟ้มออเดอร์มีช่อง files เก็บ /notes.md ไว้; ไฟล์ไม่ได้อยู่บนดิสก์ และ path คือกุญแจของไฟล์">
      <SketchRect seedKey="bd/folder" x={14} y={30} w={292} h={246} rounded stroke={INK} strokeWidth={1.6} />
      <T x={160} y={50} size={18} weight={600}>
        แฟ้มออเดอร์
      </T>
      <SketchRect seedKey="bd/files" x={28} y={68} w={264} h={196} rounded stroke={INK} strokeWidth={1.4} />
      <T x={42} y={86} mono anchor="start" fill={fileLit ? accent : muted}>
        files
      </T>

      <SketchRect
        seedKey="bd/note"
        x={40}
        y={100}
        w={240}
        h={96}
        rounded
        stroke={fileLit ? accent : INK}
        strokeWidth={fileLit ? 2.4 : 1.6}
        fill={fileLit ? accent : undefined}
      />
      <T x={54} y={122} mono anchor="start" weight={600}>
        /notes.md
      </T>
      <T x={54} y={150} anchor="start">
        ซื้อนมและไข่
      </T>
      <T x={54} y={178} mono anchor="start" size={17} fill={muted}>
        text/markdown
      </T>

      {step === 'read' ? (
        <>
          <SketchRect seedKey="bd/result" x={40} y={206} w={240} h={54} rounded stroke={success} strokeWidth={2} />
          <T x={160} y={224} mono size={17} fill={success}>
            @@ lines 1-1 of 1 @@
          </T>
          <T x={160} y={250} size={17}>
            ซื้อนมและไข่
          </T>
        </>
      ) : null}

      {/* right panel */}
      {step === 'base' ? (
        <>
          <T x={395} y={132} size={18} weight={600}>
            กระดานจด
          </T>
          <T x={395} y={160} size={17} fill={muted}>
            ของ agent
          </T>
        </>
      ) : null}

      {step === 'disk' ? (
        <>
          <SketchRect seedKey="bd/disk" x={320} y={100} w={150} h={64} rounded stroke={danger} strokeWidth={2.2} />
          <T x={395} y={122} size={17} fill={muted}>
            ดิสก์
          </T>
          <T x={395} y={148} size={22} weight={700} fill={danger}>
            ✗
          </T>
          <T x={395} y={196} size={17} fill={danger} weight={600}>
            ไม่ได้เขียน
          </T>
        </>
      ) : null}

      {step === 'map' ? (
        <>
          <T x={395} y={104} size={17} weight={600}>
            1 ไฟล์
          </T>
          <T x={330} y={140} size={17} mono anchor="start" fill={muted}>
            content
          </T>
          <T x={330} y={166} size={17} anchor="start">
            ซื้อนมและไข่
          </T>
          <T x={330} y={200} size={17} mono anchor="start" fill={muted}>
            mimeType
          </T>
          <T x={330} y={226} size={17} mono anchor="start">
            text/markdown
          </T>
          <SketchArrow seedKey="bd/map-arrow" x1={284} y1={150} x2={318} y2={150} stroke={accent} strokeWidth={2} />
        </>
      ) : null}

      {call ? (
        <>
          <SketchRect seedKey="bd/call" x={320} y={78} w={150} h={160} rounded stroke={accent} strokeWidth={2.2} />
          <T x={395} y={96} size={17} mono weight={700} fill={accent}>
            {step === 'write' ? 'write_file' : 'read_file'}
          </T>
          <T x={332} y={124} size={17} mono anchor="start" fill={muted}>
            file_path
          </T>
          <T x={332} y={152} size={17} mono anchor="start">
            /notes.md
          </T>
          {step === 'write' ? (
            <>
              <T x={332} y={184} size={17} mono anchor="start" fill={muted}>
                content
              </T>
              <T x={332} y={212} size={17} anchor="start">
                ซื้อนมและไข่
              </T>
            </>
          ) : (
            <>
              <T x={332} y={184} size={17} mono anchor="start" fill={muted}>
                offset 0
              </T>
              <T x={332} y={212} size={17} mono anchor="start" fill={muted}>
                limit 100
              </T>
            </>
          )}
          <SketchArrow seedKey="bd/call-arrow" x1={318} y1={160} x2={286} y2={160} stroke={accent} strokeWidth={2} />
        </>
      ) : null}

      {step === 'cards' ? (
        <>
          <T x={395} y={54} size={17} fill={muted}>
            ในกระเป๋า
          </T>
          {['ls', 'glob', 'grep', 'edit_file', 'delete'].map((name, index) => (
            <g key={name}>
              <SketchRect seedKey={`bd/card/${name}`} x={320} y={70 + index * 40} w={150} h={32} rounded stroke={INK} strokeWidth={1.4} />
              <T x={395} y={86 + index * 40} size={17} mono>
                {name}
              </T>
            </g>
          ))}
        </>
      ) : null}

      {step === 'key' || step === 'keyError' ? (
        <>
          <SketchRect
            seedKey="bd/key1"
            x={320}
            y={92}
            w={150}
            h={44}
            rounded
            stroke={step === 'keyError' ? danger : INK}
            strokeWidth={step === 'keyError' ? 2.2 : 1.4}
          />
          <T x={395} y={114} size={17} mono fill={step === 'keyError' ? danger : INK}>
            notes.md
          </T>
          <SketchRect seedKey="bd/key2" x={320} y={152} w={150} h={44} rounded stroke={accent} strokeWidth={2.2} fill={accent} />
          <T x={395} y={174} size={17} mono>
            /notes.md
          </T>
          <T x={395} y={220} size={24} weight={700} fill={step === 'keyError' ? danger : muted}>
            ≠
          </T>
          <T x={395} y={256} size={17} fill={step === 'keyError' ? danger : muted} weight={step === 'keyError' ? 600 : undefined}>
            {step === 'keyError' ? 'File not found' : 'คนละ key'}
          </T>
        </>
      ) : null}
    </Svg>
  );
}

/* ------------------------------------------------------------------ Tables */

export type TablesStep = 'thread' | 'both' | 'save' | 'id' | 'noDrawer';

/**
 * Two tables with their order folder underneath. The file stays with table 1; the drawer
 * (checkpointer) is what keeps it, and the table number (thread_id) is which drawer to open.
 */
export function Tables({ step, highlight }: { step: TablesStep; highlight?: 'file' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const muted = MUTED;
  const tagged = step === 'both' || step === 'id';
  const noDrawer = step === 'noDrawer';
  return (
    <Svg label="โต๊ะ 1 มี /memo.md อยู่ในแฟ้ม; โต๊ะ 2 ว่าง; ลิ้นชัก checkpointer และเลข thread_id ทำให้ไฟล์กลับมา">
      {tagged ? (
        <>
          <SketchRect seedKey="tb/tag" x={10} y={4} w={226} h={38} rounded stroke={accent} strokeWidth={2} fill={accent} />
          <T x={123} y={23} size={17} mono fill={accent} weight={700}>
            thread_id p85-files
          </T>
        </>
      ) : null}

      <SketchRect seedKey="tb/table1" x={16} y={54} w={208} h={58} rounded stroke={INK} strokeWidth={1.6} />
      <T x={120} y={74} size={18} weight={600}>
        โต๊ะ 1
      </T>
      <T x={120} y={96} size={17} mono fill={muted}>
        thread
      </T>

      <SketchRect seedKey="tb/table2" x={256} y={54} w={208} h={58} rounded stroke={INK} strokeWidth={1.6} />
      <T x={360} y={74} size={18} weight={600}>
        {noDrawer ? 'invoke 2' : 'โต๊ะ 2'}
      </T>
      <T x={360} y={96} size={17} mono fill={muted}>
        {noDrawer ? 'โต๊ะเดิม' : 'thread อื่น'}
      </T>

      {step === 'save' ? <SketchArrow seedKey="tb/save" x1={120} y1={114} x2={120} y2={128} stroke={accent} strokeWidth={2.2} /> : null}

      <SketchRect
        seedKey="tb/drawer1"
        x={36}
        y={130}
        w={168}
        h={134}
        rounded
        stroke={noDrawer ? danger : step === 'both' || step === 'save' ? accent : INK}
        strokeWidth={noDrawer || step === 'both' || step === 'save' ? 2.4 : 1.6}
        dashed={noDrawer}
      />
      <T x={120} y={150} size={17} weight={600} fill={noDrawer ? danger : step === 'both' || step === 'save' ? accent : INK}>
        {noDrawer ? 'ไม่มีลิ้นชัก' : step === 'both' || step === 'save' ? 'checkpointer' : 'แฟ้มออเดอร์'}
      </T>

      {noDrawer ? (
        <T x={120} y={200} size={17} fill={danger}>
          ไม่มีแฟ้มให้โหลด
        </T>
      ) : (
        <>
          <T x={120} y={176} size={17} mono fill={step === 'both' || step === 'save' ? accent : muted}>
            {step === 'both' || step === 'save' ? 'MemorySaver' : 'files'}
          </T>
          <SketchRect
            seedKey="tb/file"
            x={48}
            y={190}
            w={144}
            h={56}
            rounded
            stroke={highlight === 'file' ? accent : INK}
            strokeWidth={highlight === 'file' ? 2.4 : 1.4}
            fill={roleColour('primary')}
          />
          <T x={60} y={218} size={17} mono anchor="start">
            /memo.md
          </T>
        </>
      )}

      <SketchRect seedKey="tb/drawer2" x={276} y={130} w={168} h={134} rounded stroke={muted} strokeWidth={1.4} dashed />
      <T x={360} y={150} size={17} fill={muted}>
        {noDrawer ? 'แฟ้มใหม่' : 'แฟ้มออเดอร์'}
      </T>
      <T x={360} y={200} size={17} fill={noDrawer ? danger : muted} weight={noDrawer ? 600 : undefined}>
        {noDrawer ? 'File not found' : 'ว่าง'}
      </T>

      <T x={240} y={292} size={17} fill={step === 'id' || step === 'both' ? accent : muted}>
        {step === 'save'
          ? 'เก็บ state ไว้ในลิ้นชัก'
          : step === 'id'
            ? 'เลขเดิม = โต๊ะเดิม'
            : step === 'both'
              ? 'ลิ้นชัก + เลขโต๊ะ'
              : step === 'noDrawer'
                ? 'รอบสองเริ่มจากแฟ้มว่าง'
                : 'ไฟล์อยู่กับโต๊ะ'}
      </T>
    </Svg>
  );
}

/* ------------------------------------------------------------------ Checklist */

export type ChecklistStep = 'base' | 'home' | 'gate' | 'args' | 'state' | 'answer' | 'skip' | 'noGate';

const ITEMS = ['เขียน /a.md', 'เขียน /b.md', 'อ่านทั้งสองไฟล์'];
const STATUSES: ('pending' | 'in_progress' | 'completed')[] = ['in_progress', 'pending', 'pending'];

function Status({ x, y, status }: { x: number; y: number; status: 'pending' | 'in_progress' | 'completed' }) {
  const colour = status === 'completed' ? roleColour('success') : status === 'in_progress' ? roleColour('warning') : MUTED;
  const label = status === 'completed' ? 'เสร็จ' : status === 'in_progress' ? 'ทำ' : 'รอ';
  return (
    <g>
      <SketchRect seedKey={`cl/status/${status}`} x={x} y={y} w={48} h={26} rounded stroke={colour} strokeWidth={1.8} />
      <T x={x + 24} y={y + 13} size={17} fill={colour} weight={600}>
        {label}
      </T>
    </g>
  );
}

/** The checklist `write_todos` writes, the gate that adds the tool, and where the plan ends up. */
export function Checklist({ step }: { step: ChecklistStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const muted = MUTED;
  const skipped = step === 'skip';
  const bare = step === 'base';
  const done = step === 'state' || step === 'answer';
  const statuses = done ? (['completed', 'completed', 'completed'] as const) : STATUSES;
  return (
    <Svg label="ใบเช็กลิสต์ของ agent มี 3 ข้อ พร้อมสถานะ รอ ทำ เสร็จ; middleware เป็นประตูที่เพิ่ม tool write_todos">
      <SketchRect seedKey="cl/sheet" x={12} y={36} w={256} h={266} rounded stroke={INK} strokeWidth={1.6} />
      <T x={140} y={58} size={18} weight={600}>
        ใบเช็กลิสต์
      </T>

      {skipped ? (
        <>
          <T x={140} y={158} size={34} mono fill={muted} weight={700}>
            []
          </T>
          <T x={140} y={206} size={17} fill={muted}>
            งานสั้น โมเดลข้าม
          </T>
        </>
      ) : (
        ITEMS.map((text, index) => {
          const y = 78 + index * 54;
          return (
            <g key={text}>
              <SketchRect seedKey={`cl/row/${index}`} x={26} y={y} w={228} h={44} rounded stroke={INK} strokeWidth={1.2} />
              <T x={40} y={y + 22} size={17} anchor="start">
                {text}
              </T>
              {bare ? null : <Status x={194} y={y + 9} status={statuses[index]} />}
            </g>
          );
        })
      )}
      <T x={140} y={268} size={17} fill={muted}>
        {bare ? 'agent เขียนเอง' : skipped ? 'ไม่ได้จดแผน' : 'รอ · ทำ · เสร็จ'}
      </T>

      {/* right panel */}
      {step === 'base' || step === 'home' || step === 'state' ? (
        <>
          <SketchRect seedKey="cl/folder" x={284} y={70} w={182} h={176} rounded stroke={step === 'state' ? accent : INK} strokeWidth={step === 'state' ? 2.4 : 1.4} />
          <T x={375} y={90} size={18} weight={600} fill={step === 'state' ? accent : INK}>
            แฟ้มออเดอร์
          </T>
          <T x={298} y={116} size={17} mono anchor="start" fill={step === 'state' ? accent : muted}>
            todos
          </T>
          {[0, 1, 2].map((index) => (
            <g key={index}>
              <SketchRect seedKey={`cl/trow/${index}`} x={298} y={128 + index * 30} w={154} h={24} rounded stroke={muted} strokeWidth={1} />
              <T x={375} y={140 + index * 30} size={17} fill={muted}>
                {index + 1}
              </T>
            </g>
          ))}
          <T x={375} y={272} size={17} fill={step === 'state' ? accent : muted}>
            result.todos
          </T>
        </>
      ) : null}

      {step === 'gate' || step === 'noGate' ? (
        <>
          <SketchRect
            seedKey="cl/gate"
            x={272}
            y={64}
            w={198}
            h={60}
            rounded
            stroke={step === 'noGate' ? danger : accent}
            strokeWidth={step === 'noGate' ? 2.4 : 2}
            dashed={step === 'noGate'}
          />
          <T x={371} y={94} size={17} mono weight={600} fill={step === 'noGate' ? danger : accent}>
            todoListMiddleware
          </T>
          <SketchArrow seedKey="cl/gate-arrow" x1={371} y1={126} x2={371} y2={158} stroke={step === 'noGate' ? danger : accent} strokeWidth={2} />
          <SketchRect seedKey="cl/tool" x={296} y={162} w={150} h={44} rounded stroke={step === 'noGate' ? muted : accent} strokeWidth={1.8} />
          <T x={371} y={184} size={17} mono fill={step === 'noGate' ? muted : accent}>
            write_todos
          </T>
          {step === 'noGate' ? (
            <>
              <SketchLine seedKey="cl/no-tool" x1={308} y1={204} x2={436} y2={164} stroke={danger} strokeWidth={2.4} />
              <T x={371} y={228} size={17} fill={danger} weight={600}>
                todos undefined
              </T>
            </>
          ) : (
            <T x={371} y={228} size={17} fill={muted}>
              ต้องเปิดเอง
            </T>
          )}
        </>
      ) : null}

      {step === 'args' ? (
        <>
          <SketchRect seedKey="cl/args" x={284} y={64} w={182} h={190} rounded stroke={accent} strokeWidth={2.2} />
          <T x={375} y={86} size={17} mono weight={700} fill={accent}>
            todos[0]
          </T>
          <T x={298} y={116} size={17} mono anchor="start" fill={muted}>
            content
          </T>
          <T x={298} y={142} size={17} anchor="start">
            เขียน /a.md
          </T>
          <T x={298} y={174} size={17} mono anchor="start" fill={muted}>
            status
          </T>
          <T x={298} y={200} size={17} mono anchor="start">
            in_progress
          </T>
        </>
      ) : null}

      {step === 'answer' ? (
        <>
          <SketchRect seedKey="cl/bubble" x={284} y={70} w={182} h={92} rounded stroke={success} strokeWidth={2.2} />
          <T x={375} y={94} size={17} fill={success} weight={600}>
            คำตอบ
          </T>
          <T x={375} y={122} size={17} mono>
            messages.at(-1)
          </T>
          <T x={375} y={148} size={17} mono>
            .text
          </T>
          <T x={375} y={200} size={17} fill={danger} weight={600}>
            todos ≠ คำตอบ
          </T>
          <T x={375} y={228} size={17} fill={muted}>
            แผนเป็นทางผ่าน
          </T>
        </>
      ) : null}

      {step === 'skip' ? (
        <>
          <T x={375} y={116} size={17} fill={muted}>
            ไม่มีการเรียก
          </T>
          <T x={375} y={142} size={17} mono fill={muted}>
            write_todos
          </T>
          <T x={375} y={196} size={17} fill={muted}>
            งาน 1–2 ขั้น
          </T>
        </>
      ) : null}
    </Svg>
  );
}
