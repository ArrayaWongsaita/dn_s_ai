// Part 28's drawings: what a variable loses when the process ends, the SQLite file on disk,
// the Expense page and its fields, the money kept in satang, the two jobs of one schema,
// the folder Prisma keeps the migrations in, and PrismaClient, the clerk who writes in the page.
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
  // A 460-wide viewBox drawn at 360 px on a phone: 16 units is 12.5 px there, the smallest the check page allows.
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

function Svg({ label, h, children }: { label: string; h: number; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox={`0 0 460 ${h}`} role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

/** The expense list lives in the process: when it ends, the rows are gone. */
export function Vanishing() {
  const danger = roleColour('danger');
  return (
    <Svg label="รายการในตัวแปรของโปรเซสหายไปเมื่อปิดโปรแกรม" h={300}>
      <SketchRect seedKey="v/box" x={14} y={40} w={196} h={200} rounded stroke={INK} strokeWidth={2} />
      <T x={30} y={66} anchor="start" weight={700}>
        โปรเซส (RAM)
      </T>
      <SketchLine seedKey="v/rule" x1={30} y1={84} x2={194} y2={84} stroke={MUTED} strokeWidth={1.2} />
      <T x={30} y={112} anchor="start">
        กาแฟ
      </T>
      <T x={30} y={150} anchor="start">
        ข้าวผัด
      </T>
      <T x={30} y={188} anchor="start">
        แท็กซี่
      </T>
      <SketchArrow seedKey="v/arrow" x1={216} y1={140} x2={296} y2={140} stroke={MUTED} strokeWidth={1.8} dashed />
      <T x={256} y={116} fill={MUTED}>
        จบโปรเซส
      </T>
      <SketchRect seedKey="v/gone" x={302} y={96} w={144} h={88} rounded stroke={danger} strokeWidth={2.4} dashed />
      <T x={374} y={124} fill={danger} weight={700}>
        หายหมด
      </T>
      <T x={374} y={160} size={22} fill={danger} weight={700}>
        ✗
      </T>
    </Svg>
  );
}

/** The same rows, now in one file on the disk: closing the program leaves them there. */
export function OnDisk() {
  const secondary = roleColour('secondary');
  return (
    <Svg label="ไฟล์ dev.db อยู่บนดิสก์ ข้างในมีรายการรายจ่าย" h={300}>
      <SketchRect seedKey="d/file" x={118} y={30} w={224} h={190} rounded stroke={INK} strokeWidth={2} fill={secondary} />
      <T x={230} y={68} size={22} mono weight={700}>
        dev.db
      </T>
      <T x={230} y={100}>
        ฐานข้อมูล SQLite
      </T>
      <SketchLine seedKey="d/rule" x1={140} y1={128} x2={320} y2={128} stroke={MUTED} strokeWidth={1.2} />
      <T x={230} y={152}>
        กาแฟ
      </T>
      <T x={230} y={178}>
        ข้าวผัด
      </T>
      <T x={230} y={204}>
        แท็กซี่
      </T>
      <SketchLine seedKey="d/shelf" x1={70} y1={258} x2={390} y2={258} stroke={INK} strokeWidth={2} />
      <T x={390} y={284} anchor="end" fill={MUTED}>
        อยู่บนดิสก์
      </T>
    </Svg>
  );
}

export type PageStep = 'page' | 'fields' | 'types' | 'wrong';

const FIELDS = [
  { name: 'id', type: 'Int' },
  { name: 'title', type: 'String' },
  { name: 'amountSatang', type: 'Int' },
  { name: 'category', type: 'String?' },
  { name: 'spentAt', type: 'DateTime' },
  { name: 'createdAt', type: 'DateTime' },
];

/** One page of the ledger: the six fields a model declares, their types, and what a wrong field name looks like. */
export function Page({ step }: { step: PageStep }) {
  const danger = roleColour('danger');
  const secondary = roleColour('secondary');
  return (
    <Svg label="หน้าตาราง Expense ในสมุดบัญชี มีหกช่อง" h={360}>
      <SketchRect seedKey="p/page" x={20} y={20} w={420} h={280} rounded stroke={INK} strokeWidth={2} />
      <T x={40} y={50} anchor="start" size={18} mono weight={700}>
        Expense
      </T>
      <SketchLine seedKey="p/head" x1={32} y1={66} x2={428} y2={66} stroke={MUTED} strokeWidth={1.4} />
      {step === 'types' ? <SketchLine seedKey="p/col" x1={200} y1={74} x2={200} y2={292} stroke={MUTED} strokeWidth={1} /> : null}
      {FIELDS.map((field, index) => {
        const y = 92 + index * 34;
        return (
          <g key={field.name}>
            {step !== 'page' && index > 0 ? (
              <SketchLine seedKey={`p/row/${index}`} x1={32} y1={y - 17} x2={428} y2={y - 17} stroke={MUTED} strokeWidth={1} />
            ) : null}
            {step !== 'page' ? (
              <T x={40} y={y} anchor="start">
                {field.name}
              </T>
            ) : null}
            {step === 'types' ? (
              <T x={214} y={y} anchor="start" fill={secondary}>
                {field.type}
              </T>
            ) : null}
          </g>
        );
      })}
      {step === 'page' ? (
        <T x={230} y={190} fill={MUTED}>
          ยังไม่มีช่อง
        </T>
      ) : null}
      {step === 'wrong' ? (
        <>
          <SketchRect seedKey="p/wrong" x={20} y={310} w={420} h={36} rounded stroke={danger} strokeWidth={2.2} dashed />
          <T x={40} y={328} anchor="start" mono fill={danger}>
            amountBaht: 65
          </T>
          <T x={428} y={328} size={20} fill={danger} weight={700}>
            ✗
          </T>
        </>
      ) : null}
    </Svg>
  );
}

/** 65 baht typed, 6500 satang kept: the same money, as a whole number. */
export function Satang() {
  const accent = roleColour('accent');
  return (
    <Svg label="65 บาท เก็บเป็น 6500 สตางค์" h={220}>
      <SketchRect seedKey="s/baht" x={24} y={44} w={176} h={120} rounded stroke={INK} strokeWidth={1.8} />
      <T x={112} y={82} size={22} mono weight={700}>
        65 บาท
      </T>
      <T x={112} y={114}>
        ที่เราพิมพ์
      </T>
      <SketchArrow seedKey="s/arrow" x1={206} y1={104} x2={258} y2={104} stroke={MUTED} strokeWidth={1.8} />
      <T x={232} y={78}>
        ×100
      </T>
      <SketchRect seedKey="s/satang" x={266} y={44} w={170} h={120} rounded stroke={accent} strokeWidth={2.2} fill={accent} />
      <T x={351} y={82} size={22} mono weight={700}>
        6500
      </T>
      <T x={351} y={114}>
        สตางค์
      </T>
      <T x={351} y={140}>
        amountSatang
      </T>
      <T x={230} y={196} fill={MUTED}>
        เก็บเป็นจำนวนเต็ม ไม่มีจุดทศนิยม
      </T>
    </Svg>
  );
}

/** One form, two jobs: migrate dev makes the table in dev.db, generate makes the code we call. */
export function TwoJobs({ step = 'both' }: { step?: 'both' | 'fails' }) {
  const danger = roleColour('danger');
  const secondary = roleColour('secondary');
  const fails = step === 'fails';
  return (
    <Svg label="schema.prisma เดียว สองคำสั่ง: migrate dev สร้างตาราง, generate สร้างโค้ด" h={280}>
      <SketchRect seedKey="t/form" x={140} y={12} w={180} h={48} rounded stroke={INK} strokeWidth={2} fill={secondary} />
      <T x={230} y={36} mono weight={700}>
        schema.prisma
      </T>
      <SketchArrow seedKey="t/left" x1={196} y1={62} x2={104} y2={94} stroke={MUTED} strokeWidth={1.6} />
      <SketchArrow seedKey="t/right" x1={264} y1={62} x2={356} y2={94} stroke={MUTED} strokeWidth={1.6} />
      <SketchRect seedKey="t/migrate" x={16} y={96} w={176} h={44} rounded stroke={INK} strokeWidth={1.6} />
      <T x={104} y={118} mono>
        migrate dev
      </T>
      <SketchRect seedKey="t/generate" x={268} y={96} w={176} h={44} rounded stroke={INK} strokeWidth={1.6} />
      <T x={356} y={118} mono>
        generate
      </T>
      <SketchArrow seedKey="t/down-l" x1={104} y1={142} x2={104} y2={170} stroke={MUTED} strokeWidth={1.6} />
      <SketchArrow seedKey="t/down-r" x1={356} y1={142} x2={356} y2={170} stroke={MUTED} strokeWidth={1.6} />
      <SketchRect
        seedKey="t/db"
        x={16}
        y={174}
        w={176}
        h={70}
        rounded
        stroke={fails ? danger : INK}
        strokeWidth={fails ? 2.6 : 1.6}
        dashed={fails}
      />
      <T x={104} y={198} mono weight={700} fill={fails ? danger : INK}>
        dev.db
      </T>
      <T x={104} y={226} fill={fails ? danger : INK}>
        {fails ? 'ไม่มีตาราง Expense' : 'ตาราง Expense'}
      </T>
      <SketchRect seedKey="t/code" x={268} y={174} w={176} h={70} rounded stroke={INK} strokeWidth={1.6} />
      <T x={356} y={198} mono weight={700}>
        generated/prisma
      </T>
      <T x={356} y={226}>
        โค้ดที่เราเรียก
      </T>
    </Svg>
  );
}

/** The history Prisma keeps: one folder per migrate run, the SQL it wrote inside. */
export function Folder() {
  const accent = roleColour('accent');
  return (
    <Svg label="โฟลเดอร์ prisma/migrations เก็บโฟลเดอร์ต่อครั้ง พร้อมไฟล์ migration.sql" h={240}>
      <SketchRect seedKey="f/outer" x={30} y={22} w={400} h={200} rounded stroke={MUTED} strokeWidth={1.4} dashed />
      <T x={230} y={46}>
        prisma/migrations
      </T>
      <SketchRect seedKey="f/mid" x={58} y={70} w={344} h={130} rounded stroke={INK} strokeWidth={1.6} />
      <T x={230} y={94}>
        20261204001842_init
      </T>
      <SketchRect seedKey="f/file" x={86} y={116} w={288} h={64} rounded stroke={accent} strokeWidth={2.2} fill={accent} />
      <T x={230} y={148} weight={700}>
        migration.sql
      </T>
    </Svg>
  );
}

/** PrismaClient, the clerk: it takes the call and writes, reads, counts or erases a line of the page. */
export function Clerk({ step = 'plain' }: { step?: 'plain' | 'create' | 'missing' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const call = step === 'create' ? 'prisma.expense.create' : step === 'missing' ? 'prisma.expense.delete' : 'prisma.expense';
  return (
    <Svg label="PrismaClient เขียน อ่าน นับ ลบ ในหน้า Expense" h={340}>
      <SketchRect seedKey="c/clerk" x={95} y={8} w={270} h={60} rounded stroke={accent} strokeWidth={2.2} fill={accent} />
      <T x={230} y={30} mono weight={700}>
        PrismaClient
      </T>
      <T x={230} y={56} mono>
        {call}
      </T>
      <SketchArrow seedKey="c/arrow" x1={230} y1={72} x2={230} y2={92} stroke={accent} strokeWidth={2.2} />
      <SketchRect seedKey="c/page" x={24} y={96} w={412} h={224} rounded stroke={INK} strokeWidth={2} />
      <T x={44} y={122} anchor="start" size={18} mono weight={700}>
        Expense
      </T>
      <SketchLine seedKey="c/rule" x1={36} y1={138} x2={424} y2={138} stroke={MUTED} strokeWidth={1.4} />
      <T x={48} y={160} anchor="start">
        กาแฟ
      </T>
      <T x={48} y={192} anchor="start">
        ข้าวผัด
      </T>
      <T x={48} y={224} anchor="start">
        แท็กซี่
      </T>
      {step === 'create' ? (
        <>
          <SketchRect seedKey="c/new" x={34} y={246} w={392} h={48} rounded stroke={accent} strokeWidth={2} fill={accent} />
          <T x={50} y={270} anchor="start">
            กาแฟทดสอบ · 6500 · food
          </T>
        </>
      ) : null}
      {step === 'missing' ? (
        <>
          <SketchRect seedKey="c/missing" x={34} y={246} w={392} h={48} rounded stroke={danger} strokeWidth={2.2} dashed />
          <T x={225} y={270} fill={danger} weight={700}>
            ไม่มีแถวนี้
          </T>
          <T x={410} y={270} anchor="end" size={18} fill={danger} weight={700}>
            ✗
          </T>
        </>
      ) : null}
    </Svg>
  );
}
