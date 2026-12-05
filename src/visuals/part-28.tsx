// Part 28's drawings: the ledger (dev.db) and the form that rules it, the one schema with two jobs,
// what a variable loses when the process ends, and the stack of parts.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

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

/** The expense list lives in the process: when it ends, the rows are gone. */
export function Vanishing() {
  const danger = roleColour('danger');
  return (
    <svg className="rs-figure" viewBox="0 0 460 260" role="img" aria-label="รายการในตัวแปรของโปรเซสหายไปเมื่อปิดโปรแกรม" fontFamily="var(--rs-font)">
      <SketchRect seedKey="v/box" x={16} y={34} w={190} h={190} rounded stroke={INK} strokeWidth={2} />
      <T x={32} y={60} anchor="start" weight={700}>
        โปรเซส (RAM)
      </T>
      <SketchLine seedKey="v/l1" x1={32} y1={80} x2={192} y2={80} stroke={MUTED} strokeWidth={1.2} />
      <T x={32} y={106} anchor="start" mono>
        กาแฟ 65
      </T>
      <T x={32} y={140} anchor="start" mono>
        ข้าวผัด 120
      </T>
      <T x={32} y={174} anchor="start" mono>
        แท็กซี่ 85
      </T>
      <SketchArrow seedKey="v/arrow" x1={212} y1={128} x2={306} y2={128} stroke={MUTED} strokeWidth={1.8} dashed />
      <T x={259} y={100} fill={MUTED}>
        ปิดโปรแกรม
      </T>
      <SketchRect seedKey="v/gone" x={312} y={88} w={132} h={84} rounded stroke={danger} strokeWidth={2.4} dashed />
      <T x={378} y={116} fill={danger} weight={700}>
        หายหมด
      </T>
      <T x={378} y={148} size={22} fill={danger} weight={700}>
        ✗
      </T>
    </svg>
  );
}

export type LedgerStep = 'shelf' | 'page' | 'columns' | 'types' | 'defaults' | 'row' | 'client';
export type LedgerMark = 'id' | 'amount' | 'adapter' | 'create' | 'find' | 'count' | 'delete';

const ORDER: LedgerStep[] = ['shelf', 'page', 'columns', 'types', 'defaults', 'row', 'client'];

type Field = { name: string; type: string; fill?: string; mark?: LedgerMark };
const FIELDS: Field[] = [
  { name: 'id', type: 'Int', fill: 'auto', mark: 'id' },
  { name: 'title', type: 'String' },
  { name: 'amountSatang', type: 'Int', mark: 'amount' },
  { name: 'category', type: 'String?' },
  { name: 'spentAt', type: 'DateTime', fill: 'now()' },
  { name: 'createdAt', type: 'DateTime', fill: 'now()' },
];
const ROW_Y = [124, 152, 180, 208, 236, 264];

/**
 * The restaurant's expense ledger: one page (the Expense table) ruled by schema.prisma,
 * and the clerk (PrismaClient) who writes, reads, counts and erases lines.
 */
export function Ledger({
  step,
  highlight,
  fails = false,
  wrong = false,
}: {
  step: LedgerStep;
  highlight?: LedgerMark;
  /** The line is gone: P2025. */
  fails?: boolean;
  /** A row was written with a column the form does not have. */
  wrong?: boolean;
}) {
  const at = ORDER.indexOf(step);
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const secondary = roleColour('secondary');
  const rowLit = highlight !== undefined && FIELDS.some((field) => field.mark === highlight);

  if (step === 'shelf') {
    return (
      <svg className="rs-figure" viewBox="0 0 460 340" role="img" aria-label="สมุดบัญชีรายจ่าย dev.db วางอยู่บนชั้น" fontFamily="var(--rs-font)">
        <SketchRect seedKey="l/book" x={128} y={70} w={212} h={172} rounded stroke={INK} strokeWidth={2} fill={secondary} />
        <SketchRect seedKey="l/spine" x={128} y={70} w={24} h={172} rounded stroke={INK} strokeWidth={2} />
        <T x={256} y={136} size={22} mono weight={700}>
          dev.db
        </T>
        <T x={256} y={186} size={17}>
          สมุดบัญชีรายจ่าย
        </T>
        <SketchLine seedKey="l/shelf" x1={48} y1={264} x2={412} y2={264} stroke={INK} strokeWidth={2} />
        <T x={412} y={292} anchor="end" fill={MUTED}>
          อยู่บนดิสก์
        </T>
      </svg>
    );
  }

  const strip = wrong ? (
    <>
      <SketchRect seedKey="l/wrong" x={36} y={284} w={400} h={40} rounded stroke={danger} strokeWidth={2.2} dashed />
      <T x={52} y={304} anchor="start" mono fill={danger}>
        amountBaht: 65
      </T>
      <T x={418} y={304} size={20} fill={danger} weight={700}>
        ✗
      </T>
    </>
  ) : step === 'client' && highlight === 'find' ? (
    <>
      <T x={42} y={304} anchor="start">
        5 แถวล่าสุด
      </T>
      {[0, 1, 2, 3, 4].map((index) => (
        <SketchLine key={index} seedKey={`l/find/${index}`} x1={150} y1={288 + index * 8} x2={436} y2={288 + index * 8} stroke={MUTED} strokeWidth={2} />
      ))}
    </>
  ) : step === 'client' && highlight === 'count' ? (
    <>
      <SketchRect seedKey="l/count" x={326} y={284} w={110} h={40} rounded stroke={accent} strokeWidth={2.2} fill={accent} />
      <T x={381} y={304} size={18} weight={700}>
        1 แถว
      </T>
    </>
  ) : step === 'client' && highlight === 'delete' ? (
    fails ? (
      <>
        <SketchRect seedKey="l/notfound" x={36} y={284} w={400} h={40} rounded stroke={danger} strokeWidth={2.2} dashed />
        <T x={66} y={304} size={20} fill={danger} weight={700}>
          ✗
        </T>
        <T x={248} y={304} fill={danger} weight={700}>
          ไม่พบแถวนี้
        </T>
      </>
    ) : (
      <>
        <SketchRect seedKey="l/del" x={36} y={284} w={400} h={40} rounded stroke={danger} strokeWidth={2.2} dashed />
        <T x={52} y={304} anchor="start" mono fill={danger}>
          กาแฟทดสอบ · 6500
        </T>
        <T x={418} y={304} size={20} fill={danger} weight={700}>
          ✗
        </T>
      </>
    )
  ) : step === 'row' || step === 'client' ? (
    <>
      <SketchRect seedKey="l/row" x={36} y={284} w={400} h={40} rounded stroke={accent} strokeWidth={2.2} fill={accent} />
      <T x={52} y={304} anchor="start" mono>
        กาแฟทดสอบ · 6500 · food
      </T>
    </>
  ) : null;

  return (
    <svg className="rs-figure" viewBox="0 0 460 340" role="img" aria-label="หน้าตาราง Expense ในสมุดบัญชี dev.db" fontFamily="var(--rs-font)">
      {step === 'client' ? (
        <>
          <SketchRect seedKey="l/clerk" x={96} y={2} w={180} h={52} rounded stroke={accent} strokeWidth={2.4} fill={accent} />
          <T x={186} y={18} mono weight={700}>
            prisma.expense
          </T>
          <T x={186} y={44} mono weight={highlight === 'adapter' ? 700 : undefined} fill={highlight === 'adapter' ? roleColour('secondary') : MUTED}>
            adapter
          </T>
          <SketchArrow seedKey="l/clerk-arrow" x1={186} y1={58} x2={186} y2={74} stroke={accent} strokeWidth={2.4} />
        </>
      ) : null}

      <SketchRect seedKey="l/page" x={24} y={78} w={428} h={254} rounded stroke={INK} strokeWidth={2} />
      <T x={42} y={98} anchor="start" size={18} weight={700} mono>
        Expense
      </T>
      <SketchLine seedKey="l/rule-head" x1={34} y1={110} x2={442} y2={110} stroke={MUTED} strokeWidth={1.4} />

      {at >= ORDER.indexOf('columns') ? (
        <>
          {ROW_Y.map((y, index) => {
            const field = FIELDS[index];
            const lit = rowLit && field.mark === highlight;
            return (
              <g key={field.name}>
                {index > 0 ? <SketchLine seedKey={`l/rule/${field.name}`} x1={34} y1={y - 14} x2={442} y2={y - 14} stroke={MUTED} strokeWidth={1} /> : null}
                {lit ? <SketchRect seedKey={`l/lit/${field.name}`} x={34} y={y - 13} w={408} h={26} rounded stroke={accent} strokeWidth={1.6} fill={accent} /> : null}
                <T x={42} y={y} anchor="start" mono>
                  {field.name}
                </T>
                {at >= ORDER.indexOf('types') ? (
                  <T x={330} y={y} anchor="end" mono fill={secondary}>
                    {field.type}
                  </T>
                ) : null}
                {at >= ORDER.indexOf('defaults') && field.fill ? (
                  <T x={440} y={y} anchor="end" mono fill={accent}>
                    {field.fill}
                  </T>
                ) : null}
                {step === 'row' && field.mark === 'amount' ? (
                  <T x={440} y={y} anchor="end" mono fill={accent} weight={700}>
                    6500
                  </T>
                ) : null}
              </g>
            );
          })}
        </>
      ) : (
        <T x={238} y={200} fill={MUTED}>
          หน้าเปล่า
        </T>
      )}

      {strip}
    </svg>
  );
}

export type TwoJobsMark = 'migrate' | 'migrations' | 'db' | 'generate' | 'code' | 'both';

/**
 * One form, two jobs: `migrate dev` prints the page into dev.db and keeps the printed copy,
 * `generate` turns the same form into the client code.
 */
export function TwoJobs({
  show = 'both',
  highlight,
  fails = false,
}: {
  show?: 'both' | 'migrate' | 'generate';
  highlight?: TwoJobsMark;
  /** dev.db has no Expense table. */
  fails?: boolean;
}) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const secondary = roleColour('secondary');
  const lit = (mark: TwoJobsMark) => highlight === mark || highlight === 'both';
  const stroke = (mark: TwoJobsMark) => (lit(mark) ? accent : INK);
  const left = show !== 'generate';
  const right = show !== 'migrate';
  return (
    <svg className="rs-figure" viewBox="0 0 460 320" role="img" aria-label="schema.prisma เดียว สองคำสั่ง: migrate dev สร้างตาราง, generate สร้างโค้ด" fontFamily="var(--rs-font)">
      <SketchRect seedKey="t/form" x={140} y={12} w={180} h={48} rounded stroke={INK} strokeWidth={2} fill={secondary} />
      <T x={230} y={36} mono weight={700}>
        schema.prisma
      </T>

      {left ? (
        <>
          <SketchArrow seedKey="t/to-migrate" x1={196} y1={62} x2={100} y2={100} stroke={MUTED} strokeWidth={1.6} />
          <SketchRect seedKey="t/migrate" x={6} y={102} w={176} h={44} rounded stroke={stroke('migrate')} strokeWidth={lit('migrate') ? 2.6 : 1.6} fill={lit('migrate') ? accent : undefined} />
          <T x={94} y={124} mono weight={lit('migrate') ? 700 : undefined}>
            migrate dev
          </T>
          <SketchArrow seedKey="t/to-migrations" x1={94} y1={148} x2={94} y2={172} stroke={MUTED} strokeWidth={1.6} />
          <SketchRect seedKey="t/migrations" x={6} y={176} w={176} h={40} rounded stroke={stroke('migrations')} strokeWidth={lit('migrations') ? 2.6 : 1.6} fill={lit('migrations') ? accent : undefined} />
          <T x={94} y={196} mono>
            prisma/migrations
          </T>
          <SketchArrow seedKey="t/to-db" x1={94} y1={218} x2={94} y2={240} stroke={MUTED} strokeWidth={1.6} />
        </>
      ) : null}

      <SketchRect seedKey="t/db" x={6} y={242} w={176} h={66} rounded stroke={fails ? danger : stroke('db')} strokeWidth={fails || lit('db') ? 2.6 : 1.6} fill={lit('db') ? accent : undefined} dashed={fails} />
      <T x={94} y={266} mono weight={700} fill={fails ? danger : INK}>
        dev.db
      </T>
      <T x={94} y={294} fill={fails ? danger : INK}>
        {fails ? 'ไม่มีตาราง' : 'ตาราง Expense'}
      </T>

      {right ? (
        <>
          <SketchArrow seedKey="t/to-generate" x1={264} y1={62} x2={360} y2={100} stroke={MUTED} strokeWidth={1.6} />
          <SketchRect seedKey="t/generate" x={278} y={102} w={176} h={44} rounded stroke={stroke('generate')} strokeWidth={lit('generate') ? 2.6 : 1.6} fill={lit('generate') ? accent : undefined} />
          <T x={366} y={124} mono weight={lit('generate') ? 700 : undefined}>
            generate
          </T>
          <SketchArrow seedKey="t/to-code" x1={366} y1={148} x2={366} y2={172} stroke={MUTED} strokeWidth={1.6} />
          <SketchRect seedKey="t/code" x={278} y={176} w={176} h={66} rounded stroke={stroke('code')} strokeWidth={lit('code') ? 2.6 : 1.6} fill={lit('code') ? accent : undefined} />
          <T x={366} y={200} mono weight={700}>
            generated/prisma
          </T>
          <T x={366} y={228}>โค้ด client</T>
        </>
      ) : null}
    </svg>
  );
}

/** Steps stacked top to bottom (four in a row are too small on a phone), each joined to the next by an arrow down. */
export function Stack({ steps, highlight }: { steps: string[]; highlight?: number }) {
  const W = 360;
  const BOX = 46;
  const GAP = 24;
  const H = 24 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((step, index) => {
        const y = 12 + index * (BOX + GAP);
        const lit = highlight === index;
        return (
          <g key={index}>
            <SketchRect seedKey={`st/${index}`} x={40} y={y} w={W - 80} h={BOX} rounded stroke={lit ? accent : INK} strokeWidth={lit ? 2.8 : 1.6} fill={lit ? accent : undefined} />
            <T x={W / 2} y={y + BOX / 2} mono weight={lit ? 600 : undefined}>
              {step}
            </T>
            {index < steps.length - 1 ? <SketchArrow seedKey={`st/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.8} /> : null}
          </g>
        );
      })}
    </svg>
  );
}
