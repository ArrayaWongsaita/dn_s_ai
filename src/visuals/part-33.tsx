// Part 33's drawings: the schema gate that stops a bad row, the summary sheet the accounting desk
// groups out of the ledger, and the retelling that turns the sheet into a Thai answer.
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

function Box(props: {
  seed: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  stroke?: string;
  width?: number;
  fill?: string;
  dashed?: boolean;
  labelFill?: string;
  subFill?: string;
  labelSize?: number;
  subSize?: number;
  labelMono?: boolean;
  subMono?: boolean;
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
      <T x={cx} y={props.sub ? cy - 14 : cy} size={props.labelSize} weight={700} fill={props.labelFill} mono={props.labelMono}>
        {props.label}
      </T>
      {props.sub ? (
        <T x={cx} y={cy + 14} size={props.subSize ?? 16} fill={props.subFill} mono={props.subMono} fit={props.subFit}>
          {props.sub}
        </T>
      ) : null}
    </g>
  );
}

/** Topic 1: one filled slip goes through the four-field schema gate and comes out as success or issues. */
export type GateStep = 'scene' | 'bad' | 'rules' | 'result' | 'valid';

const SLIP = { x: 130, y: 8, w: 200, h: 58 };
const GATE = { x: 80, y: 84, w: 300, h: 118 };
const LEFT = { x: 20, y: 236, w: 190, h: 70 };
const RIGHT = { x: 250, y: 236, w: 190, h: 70 };

export function InputGate({ step }: { step: GateStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const neutral = roleColour('neutral');

  const bad = step === 'bad';
  const rules = step === 'rules';
  const result = step === 'result';
  const valid = step === 'valid';

  const slipStroke = bad ? danger : valid ? ok : INK;
  const slipFill = bad ? danger : valid ? ok : undefined;
  const gateStroke = rules ? accent : INK;
  const gateFill = rules ? accent : undefined;
  const leftStroke = result || valid ? ok : rules ? neutral : INK;
  const rightStroke = result || bad ? danger : rules ? neutral : INK;
  const leftFill = result || valid ? ok : undefined;
  const rightFill = result || bad ? danger : undefined;

  const chip = (x: number, y: number, text: string) => (
    <g key={text}>
      <SketchRect
        seedKey={`ig/chip/${text}`}
        x={x}
        y={y}
        w={136}
        h={30}
        rounded
        stroke={rules ? accent : INK}
        strokeWidth={rules ? 2 : 1.3}
        fill={rules ? accent : undefined}
        fillOpacity={rules ? 0.12 : undefined}
      />
      <T x={x + 68} y={y + 15} size={16} fill={rules ? accent : INK} mono>
        {text}
      </T>
    </g>
  );

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="ใบรายจ่ายผ่านประตู schema 4 ช่อง แล้วได้ success true พร้อม data หรือ success false พร้อม issues"
      fontFamily="var(--rs-font)"
    >
      <Box
        seed="ig/slip"
        x={SLIP.x}
        y={SLIP.y}
        w={SLIP.w}
        h={SLIP.h}
        label="ใบรายจ่าย"
        sub={valid ? 'amountBaht: 55' : 'amountBaht: -5'}
        stroke={slipStroke}
        width={bad || valid ? 2.4 : 1.7}
        fill={slipFill}
        labelFill={bad ? danger : valid ? ok : INK}
        subFill={bad ? danger : valid ? ok : MUTED}
        subMono
      />
      <SketchArrow seedKey="ig/slip-gate" x1={230} y1={66} x2={230} y2={84} stroke={bad ? danger : INK} strokeWidth={1.9} />

      <SketchRect
        seedKey="ig/gate"
        x={GATE.x}
        y={GATE.y}
        w={GATE.w}
        h={GATE.h}
        rounded
        stroke={gateStroke}
        strokeWidth={rules ? 2.5 : 1.8}
        fill={gateFill}
        fillOpacity={gateFill ? 0.1 : undefined}
      />
      <T x={230} y={104} size={18} weight={700} fill={rules ? accent : INK}>
        ประตู schema
      </T>
      {chip(92, 124, 'title')}
      {chip(244, 124, 'amountBaht')}
      {chip(92, 160, 'category')}
      {chip(244, 160, 'spentAt')}

      <SketchArrow
        seedKey="ig/gate-left"
        x1={170}
        y1={202}
        x2={115}
        y2={236}
        stroke={result || valid ? ok : rules ? neutral : INK}
        strokeWidth={1.9}
      />
      <SketchArrow
        seedKey="ig/gate-right"
        x1={290}
        y1={202}
        x2={345}
        y2={236}
        stroke={result || bad ? danger : rules ? neutral : INK}
        strokeWidth={1.9}
      />

      <Box
        seed="ig/true"
        x={LEFT.x}
        y={LEFT.y}
        w={LEFT.w}
        h={LEFT.h}
        label="success: true"
        sub="data → สมุด"
        stroke={leftStroke}
        width={result || valid ? 2.4 : 1.7}
        fill={leftFill}
        labelFill={result || valid ? ok : rules ? MUTED : INK}
        subFill={result || valid ? ok : MUTED}
        labelSize={16}
        labelMono
      />
      <Box
        seed="ig/false"
        x={RIGHT.x}
        y={RIGHT.y}
        w={RIGHT.w}
        h={RIGHT.h}
        label="success: false"
        sub="issues → ผู้ใช้"
        stroke={rightStroke}
        width={result || bad ? 2.4 : 1.7}
        fill={rightFill}
        labelFill={result || bad ? danger : rules ? MUTED : INK}
        subFill={result || bad ? danger : MUTED}
        labelSize={16}
        labelMono
      />
    </svg>
  );
}

/** Topic 2: four ledger rows fold into one summary line per category, with baht or satang on the sheet. */
export type SheetStep = 'ledger' | 'fold' | 'null' | 'wrong';

const LEDGER = { x: 12, y: 8, w: 210, h: 214 };
const SHEET = { x: 282, y: 8, w: 166, h: 214 };

const LEDGER_ROWS: { name: string; amount: string; y: number }[] = [
  { name: 'กาแฟ', amount: '55', y: 68 },
  { name: 'ข้าวผัด', amount: '120', y: 106 },
  { name: 'ข้าวมันไก่', amount: '65', y: 144 },
  { name: 'ค่าแท็กซี่', amount: '85.5', y: 182 },
];

const SHEET_ROWS: { name: string; baht: string; satang: string; y: number }[] = [
  { name: 'ไม่ระบุ', baht: '55', satang: '5500', y: 70 },
  { name: 'food', baht: '185', satang: '18500', y: 116 },
  { name: 'travel', baht: '85.5', satang: '8550', y: 162 },
];

const FOLD_ARROWS: { from: number; to: number }[] = [
  { from: 68, to: 70 },
  { from: 106, to: 116 },
  { from: 144, to: 116 },
  { from: 182, to: 162 },
];

export function SheetFold({ step }: { step: SheetStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const neutral = roleColour('neutral');
  const wrong = step === 'wrong';
  const nullRow = step === 'null';
  const ledgerOnly = step === 'ledger';
  const sheetY = (row: { y: number }) => row.y;

  const line = (seed: string, y: number, x = LEDGER.x, w = LEDGER.w, stroke = INK, width = 1.2) => (
    <SketchLine seedKey={seed} x1={x} y1={y} x2={x + w} y2={y} stroke={stroke} strokeWidth={width} roughness={0.5} />
  );

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 300"
      role="img"
      aria-label="สมุด 4 แถวถูกรวมเป็นใบสรุป 3 บรรทัดตามหมวด ไม่ระบุ food และ travel"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="sf/ledger" x={LEDGER.x} y={LEDGER.y} w={LEDGER.w} h={LEDGER.h} rounded stroke={INK} strokeWidth={1.9} />
      <T x={LEDGER.x + LEDGER.w / 2} y={30} size={18} weight={700}>
        สมุด dev.db
      </T>
      {line('sf/ledger/h', 46)}
      {LEDGER_ROWS.map((row, index) => (
        <g key={row.name}>
          {index > 0 ? line(`sf/ledger/${index}`, row.y - 19) : null}
          {nullRow && index === 0 ? (
            <SketchRect seedKey="sf/ledger/lit" x={LEDGER.x + 4} y={row.y - 13} w={LEDGER.w - 8} h={26} rounded stroke={accent} strokeWidth={1.8} fill={accent} fillOpacity={0.13} />
          ) : null}
          <T x={LEDGER.x + 12} y={row.y} anchor="start">
            {row.name}
          </T>
          <T x={LEDGER.x + LEDGER.w - 12} y={row.y} anchor="end" mono>
            {row.amount}
          </T>
        </g>
      ))}

      {ledgerOnly ? (
        <Box
          seed="sf/ghost"
          x={SHEET.x}
          y={SHEET.y}
          w={SHEET.w}
          h={SHEET.h}
          label="ใบสรุป?"
          sub="ยังไม่มี"
          stroke={neutral}
          dashed
          labelFill={MUTED}
          subFill={MUTED}
        />
      ) : (
        <>
          <SketchRect
            seedKey="sf/sheet"
            x={SHEET.x}
            y={SHEET.y}
            w={SHEET.w}
            h={SHEET.h}
            rounded
            stroke={wrong ? danger : INK}
            strokeWidth={wrong ? 2.3 : 1.9}
            fill={wrong ? danger : undefined}
            fillOpacity={wrong ? 0.06 : undefined}
          />
          <T x={SHEET.x + SHEET.w / 2} y={30} size={wrong ? 16 : 18} weight={700} fill={wrong ? danger : INK}>
            {wrong ? 'ใบสรุป · สตางค์' : 'ใบสรุป'}
          </T>
          {line('sf/sheet/h', 46, SHEET.x, SHEET.w, wrong ? danger : INK)}

          {FOLD_ARROWS.map((arrow, index) => (
            <SketchArrow
              key={index}
              seedKey={`sf/arrow/${index}`}
              x1={LEDGER.x + LEDGER.w + 4}
              y1={arrow.from}
              x2={SHEET.x - 4}
              y2={arrow.to}
              stroke={wrong ? danger : INK}
              strokeWidth={1.5}
            />
          ))}

          {SHEET_ROWS.map((row, index) => {
            const lit = nullRow && index === 0;
            const value = wrong ? row.satang : row.baht;
            return (
              <g key={row.name}>
                {index > 0 ? line(`sf/sheet/${index}`, row.y - 23, SHEET.x, SHEET.w, wrong ? danger : INK) : null}
                {lit ? (
                  <SketchRect seedKey="sf/sheet/lit" x={SHEET.x + 4} y={row.y - 13} w={SHEET.w - 8} h={26} rounded stroke={accent} strokeWidth={1.8} fill={accent} fillOpacity={0.13} />
                ) : null}
                <T x={SHEET.x + 12} y={row.y} anchor="start" fill={lit ? accent : wrong ? danger : INK} weight={lit ? 700 : undefined}>
                  {row.name}
                </T>
                <T x={SHEET.x + SHEET.w - 12} y={row.y} anchor="end" mono fill={wrong ? danger : INK} weight={wrong ? 700 : undefined}>
                  {value}
                </T>
              </g>
            );
          })}
        </>
      )}

      {nullRow ? (
        <g>
          <SketchRect seedKey="sf/null" x={228} y={30} w={48} h={24} rounded stroke={danger} strokeWidth={1.7} fill={danger} fillOpacity={0.12} />
          <T x={252} y={42} size={16} fill={danger} mono>
            null
          </T>
        </g>
      ) : null}

      {wrong ? (
        <T x={365} y={248} size={26} fill={danger} weight={700}>
          × 100
        </T>
      ) : null}
    </svg>
  );
}

/** Topic 3: the question walks down the agent loop to the card, the tool JSON and the Thai answer. */
export type RetellStep = 'scene' | 'ask' | 'no-card';

const ROWS = [
  { y: 6, h: 46 },
  { y: 68, h: 50 },
  { y: 134, h: 50 },
  { y: 200, h: 50 },
  { y: 266, h: 50 },
];

export function Retell({ step }: { step: RetellStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const neutral = roleColour('neutral');
  const asking = step === 'ask';
  const noCard = step === 'no-card';

  const tone = (index: number, lit: boolean) => {
    if (asking) return lit ? accent : INK;
    if (noCard && index === 4) return danger;
    if (noCard && index === 2) return danger;
    return INK;
  };

  const arrow = (from: number, to: number, index: number, stroke: string) => (
    <SketchArrow key={index} seedKey={`rt/arrow/${index}`} x1={230} y1={from} x2={230} y2={to} stroke={stroke} strokeWidth={1.8} />
  );

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="คำถามภาษาไทยเข้าสู่ agent ซึ่งให้ครัวเลือกบัตร summarize_expenses แล้ว tool คืน JSON ก่อน agent ส่งคำตอบภาษาไทยกลับมา"
      fontFamily="var(--rs-font)"
    >
      <Box
        seed="rt/question"
        x={12}
        y={ROWS[0].y}
        w={436}
        h={ROWS[0].h}
        label="คำถามภาษาไทย"
        stroke={tone(0, true)}
        width={asking ? 2.3 : 1.7}
        labelFill={asking ? accent : INK}
      />
      {arrow(ROWS[0].y + ROWS[0].h, ROWS[1].y, 0, asking ? accent : INK)}

      <Box
        seed="rt/agent"
        x={12}
        y={ROWS[1].y}
        w={436}
        h={ROWS[1].h}
        label="agent"
        sub="พนักงาน"
        stroke={tone(1, true)}
        width={asking ? 2.3 : 1.7}
        labelFill={asking ? accent : INK}
        subFill={asking ? accent : MUTED}
      />
      {arrow(ROWS[1].y + ROWS[1].h, ROWS[2].y, 1, asking ? accent : INK)}

      <Box
        seed="rt/model"
        x={12}
        y={ROWS[2].y}
        w={436}
        h={ROWS[2].h}
        label={noCard ? 'ครัว (โมเดล) ไม่มีบัตร' : 'ครัว (โมเดล)'}
        sub={noCard ? 'เลือกบัตรไม่ได้' : 'เลือกบัตร summarize_expenses'}
        stroke={tone(2, false)}
        width={noCard ? 2.3 : 1.7}
        dashed={noCard}
        labelFill={noCard ? danger : INK}
        subFill={noCard ? danger : MUTED}
      />
      {arrow(ROWS[2].y + ROWS[2].h, ROWS[3].y, 2, noCard ? neutral : INK)}

      <Box
        seed="rt/json"
        x={12}
        y={ROWS[3].y}
        w={436}
        h={ROWS[3].h}
        label="tool คืน JSON"
        sub={noCard ? 'ไม่มีอะไรให้คืน' : '55 / 185 / 85.5'}
        stroke={noCard ? neutral : INK}
        labelFill={noCard ? MUTED : INK}
        subFill={MUTED}
      />
      {arrow(ROWS[3].y + ROWS[3].h, ROWS[4].y, 3, noCard ? danger : INK)}

      <Box
        seed="rt/answer"
        x={12}
        y={ROWS[4].y}
        w={436}
        h={ROWS[4].h}
        label="คำตอบ"
        sub={noCard ? 'ขอข้อมูลจากเรา' : 'ตารางภาษาไทย'}
        stroke={tone(4, false)}
        width={noCard ? 2.3 : 1.7}
        labelFill={noCard ? danger : INK}
        subFill={noCard ? danger : MUTED}
      />
    </svg>
  );
}
