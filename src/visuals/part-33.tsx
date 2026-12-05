// Part 33's drawing: from the ledger to the answer — the schema gate at the door, the summary sheet
// the accounting desk groups out of the rows, and the waiter that carries one tool card and retells it.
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
  /** Force the drawn width, so a long identifier fits its box without a smaller font. */
  fit?: number;
}) {
  const { x, y, children, size = 17, fill = INK, anchor = 'middle', weight, mono, fit } = props;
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
      textLength={fit}
      lengthAdjust={fit === undefined ? undefined : 'spacingAndGlyphs'}
    >
      {children}
    </text>
  );
}

export type ReportStep = 'ledger' | 'gate' | 'group' | 'agent';

export type ReportMark =
  | 'gate'
  | 'rules'
  | 'crash'
  | 'anonymous'
  | 'sheet'
  | 'code'
  | 'null-line'
  | 'wrong-money'
  | 'card'
  | 'harness'
  | 'no-card'
  | 'answer';

// Two columns — the shop side on the left, the ledger and its sheet on the right — and the retelling along the bottom.
const L = { x: 12, w: 156 };
const R = { x: 314, w: 156 };
const SLIP = { y: 4, h: 40 };
const GATE = { y: 56, h: 72 };
const DESK = { y: 138, h: 64 };
const LEDGER = { y: 8, h: 140 };
const SHEET = { y: 158, h: 104 };
const BAND = { y: 276, h: 56 };

const ROWS: [string, string][] = [
  ['ข้าวผัด', '120'],
  ['ข้าวมันไก่', '65'],
  ['ค่าแท็กซี่', '85.5'],
  ['กาแฟ', '55'],
];

const SHEET_ROWS: [string, string][] = [
  ['ไม่ระบุ', '55'],
  ['food', '185'],
  ['travel', '85.5'],
];

const SHEET_SATANG: [string, string][] = [
  ['ไม่ระบุ', '5500'],
  ['food', '18500'],
  ['travel', '8550'],
];

function Box(props: {
  seed: string;
  x: number;
  y: number;
  w: number;
  h: number;
  stroke?: string;
  width?: number;
  fill?: string;
  dashed?: boolean;
  label: string;
  sub?: string;
  labelFill?: string;
  subFill?: string;
  subFit?: number;
}) {
  const cx = props.x + props.w / 2;
  const cy = props.y + props.h / 2;
  return (
    <g>
      <SketchRect
        seedKey={props.seed}
        x={props.x}
        y={props.y}
        w={props.w}
        h={props.h}
        rounded
        stroke={props.stroke ?? INK}
        strokeWidth={props.width ?? 1.7}
        fill={props.fill}
        fillOpacity={props.fill ? 0.12 : undefined}
        dashed={props.dashed}
      />
      <T x={cx} y={props.sub ? cy - 14 : cy} weight={700} fill={props.labelFill}>
        {props.label}
      </T>
      {props.sub ? (
        <T x={cx} y={cy + 14} mono fill={props.subFill} fit={props.subFit}>
          {props.sub}
        </T>
      ) : null}
    </g>
  );
}

export function ReportDesk({ step, highlight }: { step: ReportStep; highlight?: ReportMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');

  const showSlip = step !== 'ledger';
  const showGate = step !== 'ledger';
  const showSheet = step === 'group' || step === 'agent';
  const showBand = step === 'agent';
  // Once the opening showed the whole route, no step drops a box: the ones a later topic fills stay as dashed ghosts.
  const ghostSheet = step === 'gate';
  const ghostBand = step === 'gate' || step === 'group';

  const gateBad = highlight === 'crash';
  const gateLit = highlight === 'gate' || highlight === 'rules';
  const gateStroke = gateBad ? danger : gateLit ? accent : INK;
  const gateFill = gateLit ? accent : gateBad ? danger : undefined;
  const ruleText = highlight === 'anonymous' ? 'ไม่บอกช่อง' : 'title ≥ 1 · > 0';
  const ruleFill = highlight === 'anonymous' ? danger : highlight === 'rules' ? accent : MUTED;

  const deskStroke = highlight === 'code' ? accent : INK;
  const deskFill = highlight === 'code' ? accent : undefined;
  const sheetBad = highlight === 'wrong-money';
  const sheetStroke = sheetBad ? danger : highlight === 'sheet' ? accent : INK;
  const sheetFill = highlight === 'sheet' ? accent : sheetBad ? danger : undefined;
  const cardGone = highlight === 'no-card';
  const cardStroke = cardGone ? danger : highlight === 'card' ? accent : INK;
  const cardFill = highlight === 'card' ? accent : undefined;
  const waiterStroke = highlight === 'harness' ? accent : INK;
  const answerStroke = highlight === 'answer' ? accent : INK;

  const rows = sheetBad ? SHEET_SATANG : SHEET_ROWS;

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 480 340"
      role="img"
      aria-label="จากสมุดรายจ่ายถึงคำตอบ: ประตู schema, ใบสรุปแยกตามหมวด, และพนักงานที่ถือบัตร summarize_expenses แล้วเล่าเป็นคำตอบ"
      fontFamily="var(--rs-font)"
    >
      {/* ---------------- left: the slip, the gate, the desk ---------------- */}
      {showSlip ? (
        <>
          <Box seed="rd/slip" x={L.x} y={SLIP.y} w={L.w} h={SLIP.h} label="รายการใหม่" />
          <SketchArrow
            seedKey="rd/slip-gate"
            x1={88}
            y1={SLIP.y + SLIP.h}
            x2={88}
            y2={GATE.y}
            stroke={gateBad ? danger : INK}
            strokeWidth={1.9}
          />
        </>
      ) : null}

      {showGate ? (
        <>
          <SketchRect
            seedKey="rd/gate"
            x={L.x}
            y={GATE.y}
            w={L.w}
            h={GATE.h}
            rounded
            stroke={gateStroke}
            strokeWidth={gateBad || gateLit ? 2.5 : 1.7}
            fill={gateFill}
            fillOpacity={gateFill ? 0.12 : undefined}
          />
          <T x={88} y={GATE.y + 24} weight={700} fill={gateBad ? danger : INK}>
            ประตู schema
          </T>
          <T x={88} y={GATE.y + 52} fill={ruleFill} weight={gateLit || highlight === 'anonymous' ? 700 : undefined}>
            {ruleText}
          </T>
          <SketchArrow
            seedKey="rd/gate-desk"
            x1={88}
            y1={GATE.y + GATE.h}
            x2={88}
            y2={DESK.y}
            stroke={gateBad ? danger : INK}
            strokeWidth={1.9}
          />
          {gateBad ? (
            <T x={176} y={GATE.y + 12} size={22} fill={danger} weight={700}>
              ✗
            </T>
          ) : null}
        </>
      ) : null}

      <Box
        seed="rd/desk"
        x={L.x}
        y={DESK.y}
        w={L.w}
        h={DESK.h}
        stroke={deskStroke}
        width={highlight === 'code' ? 2.5 : 2}
        fill={deskFill}
        label="ฝ่ายบัญชี"
        sub="groupBy"
        subFill={highlight === 'code' ? accent : MUTED}
      />

      {/* ---------------- right: the ledger ---------------- */}
      <SketchRect seedKey="rd/ledger" x={R.x} y={LEDGER.y} w={R.w} h={LEDGER.h} rounded stroke={INK} strokeWidth={2} />
      <T x={R.x + R.w / 2} y={LEDGER.y + 16} weight={700}>
        สมุด dev.db
      </T>
      {ROWS.map(([title, amount], index) => {
        const y = LEDGER.y + 46 + index * 24;
        return (
          <g key={title}>
            <T x={R.x + 10} y={y} anchor="start">
              {title}
            </T>
            <T x={R.x + R.w - 10} y={y} anchor="end" mono>
              {amount}
            </T>
          </g>
        );
      })}

      {/* the desk works the rows */}
      <SketchArrow seedKey="rd/desk-ledger" x1={L.x + L.w} y1={DESK.y + 14} x2={R.x} y2={LEDGER.y + 96} stroke={MUTED} strokeWidth={1.6} dashed />

      {/* ---------------- right: the sheet the desk groups out ---------------- */}
      {showSheet ? (
        <>
          <SketchRect
            seedKey="rd/sheet"
            x={R.x}
            y={SHEET.y}
            w={R.w}
            h={SHEET.h}
            rounded
            stroke={sheetStroke}
            strokeWidth={sheetBad || highlight === 'sheet' ? 2.5 : 2}
            fill={sheetFill}
            fillOpacity={sheetFill ? 0.12 : undefined}
          />
          <T x={R.x + R.w / 2} y={SHEET.y + 14} weight={700}>
            ใบสรุป
          </T>
          {rows.map(([name, amount], index) => {
            const y = SHEET.y + 42 + index * 22;
            const lit = index === 0 && highlight === 'null-line';
            return (
              <g key={name}>
                {lit ? (
                  <SketchRect
                    seedKey="rd/sheet-row0"
                    x={R.x + 4}
                    y={y - 11}
                    w={R.w - 8}
                    h={22}
                    rounded
                    stroke={accent}
                    strokeWidth={2}
                    fill={accent}
                    fillOpacity={0.14}
                  />
                ) : null}
                <T x={R.x + 10} y={y} anchor="start" fill={lit ? accent : INK} weight={lit ? 700 : undefined}>
                  {name}
                </T>
                <T x={R.x + R.w - 10} y={y} anchor="end" mono fill={sheetBad ? danger : INK} weight={sheetBad ? 700 : undefined}>
                  {amount}
                </T>
              </g>
            );
          })}
          <SketchArrow seedKey="rd/desk-sheet" x1={L.x + L.w} y1={DESK.y + 52} x2={R.x} y2={DESK.y + 52} stroke={MUTED} strokeWidth={1.8} />
          <T x={(L.x + L.w + R.x) / 2} y={DESK.y + 40} fill={MUTED}>
            groupBy
          </T>
        </>
      ) : null}

      {/* ---------------- bottom: who retells the sheet ---------------- */}
      {ghostBand ? (
        <>
          <Box seed="rd/kitchen" x={12} y={BAND.y} w={72} h={BAND.h} label="ครัว" sub="LLM" dashed stroke={MUTED} labelFill={MUTED} subFill={MUTED} />
          <Box seed="rd/card" x={92} y={BAND.y} w={212} h={BAND.h} label="บัตร" sub="summarize_expenses" subFit={194} dashed stroke={MUTED} labelFill={MUTED} subFill={MUTED} />
          <Box seed="rd/waiter" x={310} y={BAND.y} w={84} h={BAND.h} label="พนักงาน" sub="agent" dashed stroke={MUTED} labelFill={MUTED} subFill={MUTED} />
          <Box seed="rd/answer" x={400} y={BAND.y} w={70} h={BAND.h} label="คำตอบ" sub="ตาราง" dashed stroke={MUTED} labelFill={MUTED} subFill={MUTED} />
        </>
      ) : null}

      {showBand ? (
        <>
          <Box seed="rd/kitchen" x={12} y={BAND.y} w={72} h={BAND.h} label="ครัว" sub="LLM" subFill={MUTED} />
          <Box
            seed="rd/card"
            x={92}
            y={BAND.y}
            w={212}
            h={BAND.h}
            stroke={cardStroke}
            width={cardGone || highlight === 'card' ? 2.5 : 1.7}
            fill={cardFill}
            dashed={cardGone}
            label={cardGone ? 'ไม่มีบัตร' : 'บัตร'}
            labelFill={cardGone ? danger : undefined}
            sub={cardGone ? undefined : 'summarize_expenses'}
            subFit={cardGone ? undefined : 194}
            subFill={highlight === 'card' ? accent : MUTED}
          />
          <Box
            seed="rd/waiter"
            x={310}
            y={BAND.y}
            w={84}
            h={BAND.h}
            stroke={waiterStroke}
            width={highlight === 'harness' ? 2.5 : 1.7}
            fill={highlight === 'harness' ? accent : undefined}
            label="พนักงาน"
            sub="agent"
            subFill={MUTED}
          />
          <Box
            seed="rd/answer"
            x={400}
            y={BAND.y}
            w={70}
            h={BAND.h}
            stroke={answerStroke}
            width={highlight === 'answer' ? 2.5 : 1.7}
            fill={highlight === 'answer' ? accent : undefined}
            label="คำตอบ"
            sub="ตาราง"
            subFill={MUTED}
          />
          {showSheet ? (
            <SketchArrow seedKey="rd/sheet-answer" x1={433} y1={SHEET.y + SHEET.h} x2={433} y2={BAND.y} stroke={ok} strokeWidth={2} />
          ) : null}
        </>
      ) : null}

      {/* a ghost sheet for the topic that comes next */}
      {ghostSheet ? (
        <>
          <Box seed="rd/sheet" x={R.x} y={SHEET.y} w={R.w} h={SHEET.h} label="ใบสรุป" dashed stroke={MUTED} labelFill={MUTED} />
        </>
      ) : null}

    </svg>
  );
}
