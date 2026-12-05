// Part 29's drawing: the accounting desk (service) in front of the ledger (Expense), with the clerk (Prisma), the money direction, and the tool card the kitchen sees.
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
      fontFamily={mono ? 'var(--rs-mono, monospace)' : 'var(--rs-font)'}
    >
      {children}
    </text>
  );
}

export type ExpenseStep =
  | 'table'
  | 'layers'
  | 'service'
  | 'request'
  | 'schema'
  | 'money'
  | 'crud'
  | 'tool'
  | 'cards'
  | 'format'
  | 'await'
  | 'compare';

export type ExpenseFn = 'add' | 'list' | 'update' | 'delete' | 'summarize';

const FNS: { id: ExpenseFn; label: string; y: number }[] = [
  { id: 'add', label: 'addExpense', y: 166 },
  { id: 'list', label: 'listExpenses', y: 194 },
  { id: 'update', label: 'updateExpense', y: 222 },
  { id: 'delete', label: 'deleteExpense', y: 250 },
  { id: 'summarize', label: 'summarizeExpenses', y: 284 },
];

const TOOL_STEPS: ExpenseStep[] = ['tool', 'cards', 'format', 'await', 'compare'];

export function ExpenseFlow({
  step,
  fn,
  fnNumbers = false,
  pathNumbers = false,
  bad = false,
  prisma = false,
  float = false,
}: {
  step: ExpenseStep;
  fn?: ExpenseFn;
  /** Number the five service functions (for the parts walk). */
  fnNumbers?: boolean;
  /** Number the path 1–2–3 (model → tool → service). */
  pathNumbers?: boolean;
  /** Draw the schema gate in the danger colour. */
  bad?: boolean;
  /** Light the clerk line at the ledger. */
  prisma?: boolean;
  /** Show the float recall line instead of the 120-baht line. */
  float?: boolean;
}) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const success = roleColour('success');
  const muted = MUTED;
  const toolStep = TOOL_STEPS.includes(step);
  const showService = step !== 'table' && step !== 'layers';
  const showCaller = ['service', 'request', 'schema', 'money', 'crud'].includes(step);
  const table =
    step === 'format'
      ? { title: 'ข้าวมันไก่', amount: '5500', category: 'food', date: '04-12 00:18' }
      : toolStep
        ? { title: 'ค่าแท็กซี่', amount: '8500', category: 'travel', date: '04-12 00:16' }
        : { title: 'ข้าวผัด', amount: '12000', category: 'food', date: '04-12 00:16' };
  const litAmount = step === 'money' || step === 'format';
  const toolLabel =
    step === 'format'
      ? 'formatExpense → 55'
      : step === 'await'
        ? 'invoke → Promise'
        : step === 'cards'
          ? 'บัตร 5 ใบ'
          : step === 'compare'
            ? 'tool (บัตรรายการ)'
            : 'บัตร add_expense';

  const badge = (n: number, x: number, y: number) => (
    <g>
      <circle cx={x} cy={y} r={11.5} fill={roleColour('secondary')} />
      <T x={x} y={y + 1} size={17} fill="#fff" weight={700}>
        {n}
      </T>
    </g>
  );

  return (
    <svg className="rs-figure" viewBox="0 0 480 340" role="img" aria-label="ฝ่ายบัญชี service อยู่หน้าสมุด Expense โดยมีเสมียน prisma เขียนให้ และมีบัตร tool ให้ครัวเรียก" fontFamily="var(--rs-font)">
      {/* ---------------- top: who calls, and the tool card ---------------- */}
      {showCaller ? (
        <>
          <SketchRect
            seedKey={`ef/caller/${step}`}
            x={16}
            y={10}
            w={232}
            h={42}
            rounded
            stroke={bad ? danger : INK}
            strokeWidth={bad ? 2.6 : 1.6}
            fill={bad ? danger : undefined}
          />
          <T x={132} y={31} size={17} weight={600} fill={bad ? danger : INK}>
            {step === 'schema' ? (bad ? 'title: expected string' : 'schema ตรวจของเข้า') : 'โค้ด / CLI'}
          </T>
          <SketchArrow seedKey="ef/caller-arrow" x1={132} y1={54} x2={132} y2={108} stroke={bad ? danger : INK} strokeWidth={1.8} />
        </>
      ) : null}

      {step === 'layers' ? (
        <>
          <SketchRect seedKey="ef/layers-tool" x={16} y={58} w={232} h={44} rounded dashed stroke={MUTED} strokeWidth={1.6} />
          <T x={132} y={80} size={17} fill={MUTED}>
            tool (ยังไม่มี)
          </T>
        </>
      ) : null}

      {toolStep ? (
        <>
          <SketchRect seedKey={`ef/model/${step}`} x={16} y={8} w={232} h={36} rounded stroke={INK} strokeWidth={1.6} />
          <T x={132} y={26} size={17} weight={600}>
            ครัว (โมเดล)
          </T>
          <SketchArrow seedKey="ef/model-arrow" x1={132} y1={46} x2={132} y2={56} stroke={INK} strokeWidth={1.8} />
          <SketchRect
            seedKey={`ef/tool/${step}`}
            x={16}
            y={58}
            w={232}
            h={46}
            rounded
            stroke={step === 'await' ? danger : step === 'compare' ? accent : INK}
            strokeWidth={step === 'await' || step === 'compare' ? 2.6 : 1.8}
            fill={step === 'await' || step === 'compare' ? (step === 'await' ? danger : accent) : undefined}
            dashed={step === 'await'}
          />
          <T x={132} y={81} size={17} weight={step === 'await' ? 600 : undefined} fill={step === 'await' ? danger : INK}>
            {toolLabel}
          </T>
          <SketchArrow seedKey="ef/tool-arrow" x1={132} y1={106} x2={132} y2={108} stroke={INK} strokeWidth={1.8} />
          {pathNumbers ? badge(1, 30, 26) : null}
          {pathNumbers ? badge(2, 30, 81) : null}
          {pathNumbers ? badge(3, 30, 136) : null}
        </>
      ) : null}

      {/* ---------------- money legend ---------------- */}
      {step === 'money' ? (
        <>
          <T x={360} y={28} size={17} weight={600} fill={float ? danger : INK}>
            {float ? '0.1+0.2 ≠ 0.3' : '120 บาท'}
          </T>
          <T x={360} y={54} size={17} fill={accent} weight={600}>
            ×100 → 12000
          </T>
          <T x={360} y={80} size={17} fill={success} weight={600}>
            15000 ÷100 → 150
          </T>
          <SketchArrow seedKey="ef/money-down" x1={360} y1={92} x2={360} y2={108} stroke={accent} strokeWidth={2} />
        </>
      ) : null}

      {/* ---------------- service desk ---------------- */}
      <SketchRect
        seedKey="ef/desk"
        x={16}
        y={112}
        w={232}
        h={212}
        rounded
        stroke={showService ? INK : MUTED}
        strokeWidth={showService ? 2 : 1.6}
        dashed={!showService}
      />
      <T x={132} y={136} size={17} weight={600} fill={showService ? INK : MUTED}>
        {showService ? 'service / ฝ่ายบัญชี' : step === 'table' ? 'ยังไม่มี service' : 'service (ยังไม่มี)'}
      </T>
      {showService
        ? FNS.map((row) => {
            const lit = fn === row.id;
            const command =
              row.id === 'add'
                ? 'create'
                : row.id === 'list'
                  ? 'findMany'
                  : row.id === 'update'
                    ? 'update'
                    : row.id === 'delete'
                      ? 'delete'
                      : 'groupBy';
            return (
              <g key={row.id}>
                <SketchRect
                  seedKey={`ef/fn/${row.id}`}
                  x={24}
                  y={row.y - 12}
                  w={216}
                  h={24}
                  rounded
                  stroke={lit ? accent : 'transparent'}
                  strokeWidth={lit ? 2.4 : 0}
                  fill={lit ? accent : undefined}
                />
                {fnNumbers ? badge(Number(FNS.indexOf(row)) + 1, 36, row.y) : null}
                <T x={fnNumbers ? 54 : 34} y={row.y} size={17} mono anchor="start" weight={lit ? 600 : undefined}>
                  {row.label}
                </T>
                {lit ? (
                  <T x={145} y={row.y} size={17} mono anchor="start" fill={accent} weight={600}>
                    → {command}
                  </T>
                ) : null}
                {step === 'cards' ? (
                  <T x={226} y={row.y} size={17} mono fill={row.id === 'update' ? accent : muted}>
                    {'{}'}
                  </T>
                ) : null}
              </g>
            );
          })
        : null}

      {/* ---------------- ledger ---------------- */}
      <SketchRect
        seedKey="ef/ledger"
        x={256}
        y={112}
        w={208}
        h={212}
        rounded
        stroke={prisma ? accent : INK}
        strokeWidth={prisma ? 2.6 : 2}
      />
      <T x={360} y={132} size={17} weight={600}>
        สมุด / dev.db
      </T>
      <T x={360} y={154} size={17} fill={prisma ? accent : muted} weight={prisma ? 600 : undefined}>
        prisma (เสมียน)
      </T>
      <T x={266} y={180} size={17} mono anchor="start">
        id {step === 'format' ? '5' : toolStep ? '2' : '1'}
      </T>
      <T x={266} y={206} size={17} anchor="start">
        {table.title}
      </T>
      <SketchRect
        seedKey="ef/amount-row"
        x={260}
        y={220}
        w={200}
        h={24}
        rounded
        stroke={litAmount ? accent : 'transparent'}
        strokeWidth={litAmount ? 2.4 : 0}
        fill={litAmount ? accent : undefined}
      />
      <T x={266} y={232} size={17} mono anchor="start" weight={litAmount ? 600 : undefined}>
        amountSatang {table.amount}
      </T>
      <T x={266} y={258} size={17} anchor="start">
        category {table.category}
      </T>
      <T x={266} y={284} size={17} mono anchor="start">
        spentAt {table.date}
      </T>

      {/* ---------------- request path and tool path ---------------- */}
      {step === 'request' ? (
        <>
          {badge(1, 30, 31)}
          {badge(2, 30, 136)}
          {badge(3, 248, 226)}
          <SketchArrow seedKey="ef/desk-arrow" x1={248} y1={226} x2={254} y2={226} stroke={accent} strokeWidth={2.4} />
        </>
      ) : null}
    </svg>
  );
}

/** The four pieces of a tool as a vertical list (a row of four is too wide on a phone). */
export function ToolParts() {
  const accent = roleColour('accent');
  const rows = ['tool()', 'schema', 'formatExpense', 'expenseTools'];
  return (
    <svg className="rs-figure" viewBox="0 0 360 300" role="img" aria-label="สี่ชิ้นของ tool: tool(), schema, formatExpense, expenseTools" fontFamily="var(--rs-font)">
      {rows.map((label, index) => {
        const y = 14 + index * 70;
        return (
          <g key={label}>
            <SketchRect seedKey={`tp/${index}`} x={44} y={y} w={280} h={50} rounded stroke={index === 1 ? accent : INK} strokeWidth={index === 1 ? 2.6 : 1.6} fill={index === 1 ? accent : undefined} />
            <circle cx={24} cy={y + 25} r={12} fill={roleColour('secondary')} />
            <T x={24} y={y + 26} size={18} fill="#fff" weight={700}>
              {index + 1}
            </T>
            <T x={184} y={y + 25} size={19} mono weight={600}>
              {label}
            </T>
          </g>
        );
      })}
    </svg>
  );
}
