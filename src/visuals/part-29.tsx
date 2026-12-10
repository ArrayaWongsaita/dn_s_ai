// Part 29's drawings: the layers of the expense app, the accounting desk (service), the two money
// directions, the five verbs of CRUD, the tool card path, the two schemas, and the await line.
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
      fontFamily={mono ? 'var(--rs-mono, monospace)' : 'var(--rs-font)'}
    >
      {children}
    </text>
  );
}

/** The layers of the app: the caller on top, then tool, service, and the ledger of Part 28 at the bottom. */
export function StackLayers({ step }: { step: 'part28' | 'tool' }) {
  const accent = roleColour('accent');
  const today = step === 'tool';
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="ชั้นของแอปรายจ่าย: โค้ดเรียก service ซึ่งสั่ง prisma เขียนสมุด dev.db; ชั้น tool อยู่บน service"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="sl/caller" x={60} y={12} w={340} h={44} rounded stroke={INK} strokeWidth={1.6} />
      <T x={230} y={34} size={17} weight={600}>
        โค้ด / CLI
      </T>

      {today ? (
        <>
          <SketchRect seedKey="sl/tool" x={60} y={84} w={340} h={58} rounded stroke={accent} strokeWidth={2.4} />
          <T x={230} y={99} size={17} weight={600}>
            tool — บัตรที่โมเดลอ่าน
          </T>
          <T x={230} y={127} size={16} fill={MUTED}>
            5 ใบ
          </T>
          <SketchArrow seedKey="sl/a-tool" x1={230} y1={56} x2={230} y2={82} stroke={INK} strokeWidth={1.8} head={9} />
          <SketchArrow seedKey="sl/a-service" x1={230} y1={142} x2={230} y2={166} stroke={INK} strokeWidth={1.8} head={9} />
          <SketchRect seedKey="sl/service" x={60} y={168} w={340} h={58} rounded stroke={accent} strokeWidth={2.4} />
          <T x={230} y={183} size={17} weight={600}>
            service — ประตูเดียว
          </T>
          <T x={230} y={211} size={16} fill={MUTED}>
            5 ฟังก์ชัน
          </T>
          <SketchArrow seedKey="sl/a-db" x1={230} y1={226} x2={230} y2={250} stroke={INK} strokeWidth={1.8} head={9} />
        </>
      ) : (
        <>
          <SketchArrow seedKey="sl/a-direct" x1={230} y1={56} x2={230} y2={250} stroke={INK} strokeWidth={1.8} head={9} />
          <T x={244} y={152} size={16} fill={MUTED} anchor="start">
            prisma ตรง ๆ
          </T>
        </>
      )}

      <SketchRect seedKey="sl/db" x={60} y={252} w={340} h={62} rounded stroke={INK} strokeWidth={1.8} />
      <T x={230} y={274} size={17} weight={600}>
        dev.db — สมุด Expense
      </T>
      <T x={230} y={300} size={16} fill={MUTED}>
        prisma (เสมียน) · Part 28
      </T>
    </svg>
  );
}

/** The accounting desk: the caller, the schema gate, the five service functions, the clerk and the ledger. */
export function ServiceDesk({ highlight }: { highlight?: 'gate' | 'clerk' }) {
  const accent = roleColour('accent');
  const gate = highlight === 'gate';
  const clerk = highlight === 'clerk';
  const rows = ['addExpense', 'listExpenses', 'updateExpense', 'deleteExpense', 'summarizeExpenses'];
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="ฝ่ายบัญชี service รับคำขอผ่าน schema แล้วสั่ง prisma เขียนสมุด dev.db"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="sd/caller" x={12} y={8} w={220} h={34} rounded stroke={INK} strokeWidth={1.6} />
      <T x={122} y={25} size={17} weight={600}>
        โค้ด / CLI
      </T>
      <SketchArrow seedKey="sd/a-caller" x1={122} y1={42} x2={122} y2={56} stroke={gate ? accent : INK} strokeWidth={1.8} head={7} />
      <SketchRect
        seedKey="sd/gate"
        x={12}
        y={56}
        w={220}
        h={28}
        rounded
        stroke={gate ? accent : INK}
        strokeWidth={gate ? 2.6 : 1.6}
        fill={gate ? accent : undefined}
      />
      <T x={122} y={70} size={16} weight={gate ? 600 : undefined}>
        schema ของ add
      </T>
      <SketchArrow seedKey="sd/a-gate" x1={122} y1={84} x2={122} y2={98} stroke={gate ? accent : INK} strokeWidth={1.8} head={7} />

      <SketchRect seedKey="sd/service" x={12} y={98} w={220} h={220} rounded stroke={INK} strokeWidth={2} />
      <T x={122} y={120} size={17} weight={600}>
        service / ฝ่ายบัญชี
      </T>
      {rows.map((name, index) => (
        <T key={name} x={24} y={150 + index * 30} size={16} mono anchor="start">
          {name}
        </T>
      ))}

      <SketchRect
        seedKey="sd/ledger"
        x={252}
        y={98}
        w={196}
        h={220}
        rounded
        stroke={clerk ? accent : INK}
        strokeWidth={clerk ? 2.4 : 1.8}
      />
      <T x={350} y={120} size={17} weight={600}>
        สมุด / dev.db
      </T>
      <T x={350} y={144} size={16} fill={clerk ? accent : MUTED} weight={clerk ? 600 : undefined}>
        prisma (เสมียน)
      </T>
      <T x={262} y={176} size={16} mono anchor="start">
        id 1
      </T>
      <T x={262} y={204} size={16} anchor="start">
        title ข้าวผัด
      </T>
      <T x={262} y={232} size={16} mono anchor="start">
        amountSatang 12000
      </T>
      <T x={262} y={260} size={16} anchor="start">
        category food
      </T>
      <T x={262} y={288} size={16} mono anchor="start">
        spentAt 04-12
      </T>
      <SketchArrow seedKey="sd/a-ledger" x1={232} y1={208} x2={250} y2={208} stroke={clerk ? accent : INK} strokeWidth={1.8} head={9} />
    </svg>
  );
}

/** Two directions between baht and satang: write ×100, read ÷100. */
export function MoneyWay() {
  const accent = roleColour('accent');
  const success = roleColour('success');
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 300"
      role="img"
      aria-label="เงินสองทิศ: เขียนบาทคูณ 100 เป็นสตางค์ และอ่านสตางค์หาร 100 กลับเป็นบาท"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="mw/baht" x={24} y={96} w={160} h={80} rounded stroke={INK} strokeWidth={1.8} />
      <T x={104} y={122} size={18} weight={600}>
        บาท
      </T>
      <T x={104} y={154} size={26} mono weight={600}>
        120
      </T>

      <SketchRect seedKey="mw/satang" x={276} y={96} w={160} h={80} rounded stroke={INK} strokeWidth={1.8} />
      <T x={356} y={122} size={18} weight={600}>
        สตางค์
      </T>
      <T x={356} y={154} size={26} mono weight={600}>
        12000
      </T>

      <T x={230} y={88} size={17} fill={accent} weight={600}>
        × 100 ตอนเขียน
      </T>
      <SketchArrow seedKey="mw/write" x1={184} y1={118} x2={276} y2={118} stroke={accent} strokeWidth={2.2} />

      <T x={230} y={232} size={17} fill={success} weight={600}>
        ÷ 100 ตอนอ่าน
      </T>
      <SketchArrow seedKey="mw/read" x1={276} y1={204} x2={184} y2={204} stroke={success} strokeWidth={2.2} />
    </svg>
  );
}

export type VerbId = 'add' | 'list' | 'update' | 'delete' | 'summarize';

const VERBS: { id: VerbId; fn: string; command: string }[] = [
  { id: 'add', fn: 'addExpense', command: 'create' },
  { id: 'list', fn: 'listExpenses', command: 'findMany' },
  { id: 'update', fn: 'updateExpense', command: 'update' },
  { id: 'delete', fn: 'deleteExpense', command: 'delete' },
  { id: 'summarize', fn: 'summarizeExpenses', command: 'groupBy' },
];

/** The five service functions and the Prisma command each one wraps, one pair per row. */
export function VerbMap({ highlight }: { highlight?: VerbId }) {
  const accent = roleColour('accent');
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 320"
      role="img"
      aria-label="ห้าฟังก์ชัน service กับคำสั่ง Prisma ของแต่ละตัว: addExpense/create, listExpenses/findMany, updateExpense/update, deleteExpense/delete, summarizeExpenses/groupBy"
      fontFamily="var(--rs-font)"
    >
      <T x={12} y={24} size={16} fill={MUTED} anchor="start">
        ฟังก์ชัน service
      </T>
      <T x={250} y={24} size={16} fill={MUTED} anchor="start">
        คำสั่ง Prisma
      </T>
      {VERBS.map((verb, index) => {
        const y = 48 + index * 52;
        const lit = highlight === verb.id;
        return (
          <g key={verb.id}>
            <SketchRect
              seedKey={`vm/${verb.id}/fn`}
              x={12}
              y={y}
              w={200}
              h={42}
              rounded
              stroke={lit ? accent : INK}
              strokeWidth={lit ? 2.4 : 1.6}
              fill={lit ? accent : undefined}
            />
            <T x={24} y={y + 21} size={16} mono anchor="start" weight={lit ? 600 : undefined}>
              {verb.fn}
            </T>
            <SketchArrow seedKey={`vm/${verb.id}/arrow`} x1={218} y1={y + 21} x2={246} y2={y + 21} stroke={lit ? accent : INK} strokeWidth={1.8} head={9} />
            <SketchRect
              seedKey={`vm/${verb.id}/cmd`}
              x={250}
              y={y}
              w={198}
              h={42}
              rounded
              stroke={lit ? accent : INK}
              strokeWidth={lit ? 2.4 : 1.6}
              fill={lit ? accent : undefined}
            />
            <T x={262} y={y + 21} size={16} mono anchor="start" weight={lit ? 600 : undefined}>
              {verb.command}
            </T>
          </g>
        );
      })}
    </svg>
  );
}

/** The path from the model's card down to the service and the ledger. The card is the only part the model sees. */
export function ToolPath({ highlight }: { highlight?: 'card' }) {
  const accent = roleColour('accent');
  const card = highlight === 'card';
  const boxes = [
    { key: 'model', y: 12, title: 'ครัว (โมเดล)', sub: undefined },
    { key: 'card', y: 88, title: 'บัตร add_expense', sub: 'name · description · schema' },
    { key: 'code', y: 164, title: 'โค้ด tool()', sub: 'ห่อ service' },
    { key: 'service', y: 240, title: 'service: addExpense', sub: 'prisma → dev.db' },
  ];
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="ครัวเห็นบัตร add_expense แล้วเขียนใบเบิก โค้ด tool() จึงเรียก service ซึ่งสั่ง prisma เขียนสมุด"
      fontFamily="var(--rs-font)"
    >
      {boxes.map((box, index) => {
        const lit = box.key === 'card' && card;
        return (
          <g key={box.key}>
            <SketchRect
              seedKey={`tp/${box.key}`}
              x={50}
              y={box.y}
              w={360}
              h={58}
              rounded
              stroke={lit ? accent : INK}
              strokeWidth={lit ? 2.6 : 1.6}
              fill={lit ? accent : undefined}
            />
            <T x={230} y={box.y + (box.sub ? 15 : 29)} size={17} weight={600}>
              {box.title}
            </T>
            {box.sub ? (
              <T x={230} y={box.y + 43} size={16} fill={MUTED}>
                {box.sub}
              </T>
            ) : null}
            {index < boxes.length - 1 ? (
              <SketchArrow seedKey={`tp/a/${box.key}`} x1={230} y1={box.y + 58} x2={230} y2={box.y + 74} stroke={INK} strokeWidth={1.8} head={9} />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}

type SchemaRow = { name: string; tag: string; danger?: boolean };

const ADD_ROWS: SchemaRow[] = [
  { name: 'title', tag: 'บังคับ' },
  { name: 'amountBaht', tag: 'บังคับ' },
  { name: 'category', tag: 'optional' },
  { name: 'spentAt', tag: 'optional' },
];

const UPDATE_ROWS: SchemaRow[] = [
  { name: 'id', tag: 'บังคับ' },
  { name: 'title', tag: 'optional' },
  { name: 'amountBaht', tag: 'optional' },
  { name: 'category', tag: 'optional' },
];

const REUSED_ROWS: SchemaRow[] = [
  { name: 'title', tag: 'บังคับ', danger: true },
  { name: 'amountBaht', tag: 'บังคับ', danger: true },
  { name: 'category', tag: 'optional' },
  { name: 'spentAt', tag: 'optional' },
];

/** The add schema beside the update schema; `bad` shows the update card carrying add's required fields. */
export function SchemaPair({ bad = false }: { bad?: boolean }) {
  const danger = roleColour('danger');
  const rows = (right: SchemaRow[], x: number) =>
    right.map((row, index) => (
      <g key={`${row.name}-${index}`}>
        <T x={x + 12} y={102 + index * 30} size={16} mono anchor="start" fill={row.danger ? danger : INK}>
          {row.name}
        </T>
        <T x={x + 198} y={102 + index * 30} size={16} anchor="end" fill={row.danger ? danger : MUTED} weight={row.danger ? 600 : undefined}>
          {row.tag}
        </T>
      </g>
    ));
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 300"
      role="img"
      aria-label="schema ของ add_expense บังคับ title กับ amountBaht; schema ของ update_expense บังคับ id แล้วช่องอื่น optional"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="sp/add" x={12} y={40} w={210} h={230} rounded stroke={INK} strokeWidth={1.8} />
      <T x={24} y={66} size={18} weight={600} anchor="start">
        add_expense
      </T>
      <SketchLine seedKey="sp/add-rule" x1={24} y1={82} x2={210} y2={82} stroke="#d0d0d0" strokeWidth={1.2} />
      {rows(ADD_ROWS, 12)}

      <SketchRect
        seedKey="sp/update"
        x={238}
        y={40}
        w={210}
        h={230}
        rounded
        stroke={bad ? danger : INK}
        strokeWidth={bad ? 2.4 : 1.8}
      />
      <T x={250} y={66} size={18} weight={600} anchor="start">
        update_expense
      </T>
      <SketchLine seedKey="sp/update-rule" x1={250} y1={82} x2={436} y2={82} stroke="#d0d0d0" strokeWidth={1.2} />
      {rows(bad ? REUSED_ROWS : UPDATE_ROWS, 238)}
    </svg>
  );
}

/** The same invoke twice: without await it is a pending Promise; with await it is the result. */
export function AwaitLine() {
  const danger = roleColour('danger');
  const success = roleColour('success');
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 240"
      role="img"
      aria-label="เรียก invoke โดยไม่ await ได้ Promise ที่ยังไม่เสร็จ; ใส่ await ได้ผลลัพธ์"
      fontFamily="var(--rs-font)"
    >
      <T x={190} y={26} size={17} fill={danger} weight={600}>
        ไม่ await
      </T>
      <SketchRect seedKey="aw/left1" x={12} y={40} w={150} h={52} rounded stroke={INK} strokeWidth={1.6} />
      <T x={87} y={66} size={16} mono>
        invoke(...)
      </T>
      <SketchArrow seedKey="aw/a1" x1={170} y1={66} x2={210} y2={66} stroke={danger} strokeWidth={2} head={9} />
      <SketchRect seedKey="aw/right1" x={218} y={40} w={230} h={52} rounded stroke={danger} strokeWidth={2.2} />
      <T x={333} y={66} size={16} mono fill={danger} weight={600}>
        Promise {'{ <pending> }'}
      </T>

      <T x={190} y={132} size={17} fill={success} weight={600}>
        await
      </T>
      <SketchRect seedKey="aw/left2" x={12} y={146} w={150} h={52} rounded stroke={INK} strokeWidth={1.6} />
      <T x={87} y={172} size={16} mono>
        invoke(...)
      </T>
      <SketchArrow seedKey="aw/a2" x1={170} y1={172} x2={210} y2={172} stroke={success} strokeWidth={2} head={9} />
      <SketchRect seedKey="aw/right2" x={218} y={146} w={230} h={52} rounded stroke={success} strokeWidth={2.2} />
      <T x={333} y={172} size={17} fill={success} weight={600}>
        ผลลัพธ์
      </T>
    </svg>
  );
}
