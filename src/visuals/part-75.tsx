// Part 75's drawings: the kitchen-trip record (one line per call), the timing bracket with the
// receipt that comes back with the plate, the end-of-day summary, and the average that no single
// call ever reached. Every number here is one the lesson or this Part's own scripts really printed
// (2026-12-04, deepseek-v4.1-flash).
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

type Tone = 'plain' | 'lit' | 'wrong';
const strokeOf = (tone: Tone) => (tone === 'lit' ? roleColour('accent') : tone === 'wrong' ? roleColour('danger') : INK);
const widthOf = (tone: Tone) => (tone === 'lit' || tone === 'wrong' ? 2.6 : 1.6);

/** A box with one centred label. */
function Box(props: {
  seed: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: ReactNode;
  tone?: Tone;
  mono?: boolean;
  dashed?: boolean;
  size?: number;
}) {
  const { seed, x, y, w, h, label, tone = 'plain', mono, dashed, size } = props;
  return (
    <g>
      <SketchRect
        seedKey={seed}
        x={x}
        y={y}
        w={w}
        h={h}
        rounded
        stroke={strokeOf(tone)}
        strokeWidth={widthOf(tone)}
        fill={tone === 'wrong' ? roleColour('danger') : undefined}
        dashed={dashed}
      />
      <T x={x + w / 2} y={y + h / 2} mono={mono} size={size} weight={tone === 'plain' ? undefined : 600}>
        {label}
      </T>
    </g>
  );
}

// ---------------------------------------------------------------------------------------------
// LogDesk: one call goes to the kitchen; below it, the kitchen-trip record gets one line.

export type LogMark = 'write' | 'trace' | 'time' | 'numbers' | 'preview';

type LogGroup = 'trace' | 'time' | 'numbers' | 'preview';
const LOG_ROWS: { text: string; group: LogGroup }[] = [
  { text: '"trace_id": "f704dd69-…",', group: 'trace' },
  { text: '"timestamp": "2026-12-04T12:10:23.805Z",', group: 'time' },
  { text: '"event": "llm_call",', group: 'time' },
  { text: '"model": "opencode-go/…",', group: 'numbers' },
  { text: '"latency_ms": 6408,', group: 'numbers' },
  { text: '"input_tokens": 38,', group: 'numbers' },
  { text: '"output_tokens": 227,', group: 'numbers' },
  { text: '"total_tokens": 265,', group: 'numbers' },
  { text: '"prompt_preview": "อธิบาย observability …"', group: 'preview' },
];

export function LogDesk({
  mode = 'one',
  highlight,
  wrong = false,
}: {
  /** `one` = the call's line, `two` = two requests, `runs` = the steps of one request. */
  mode?: 'one' | 'two' | 'runs';
  highlight?: LogMark;
  wrong?: boolean;
}) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const tone: Tone = wrong ? 'wrong' : 'plain';

  const labelled = mode !== 'one';
  const markedRows = LOG_ROWS.map((row, index) => (row.group === highlight ? index : -1)).filter((index) => index >= 0);
  const band = markedRows.length ? { y: 132 + markedRows[0] * 20 - 10, h: markedRows.length * 20 } : null;
  const rows =
    mode === 'two'
      ? [
          { label: 'คำขอที่ 1', id: '5bddf169-…' },
          { label: 'คำขอที่ 2', id: '5bddf169-…' },
        ]
      : mode === 'runs'
        ? [
            { label: 'เรียกโมเดล', id: 'f704dd69…' },
            { label: 'รัน tool', id: 'f704dd69…' },
            { label: 'เรียกโมเดล', id: 'f704dd69…' },
          ]
        : [];

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="โค้ดของเราเรียกครัว (LLM) แล้วเขียนหนึ่งบรรทัดลงบันทึกเที่ยวครัว"
      fontFamily="var(--rs-font)"
    >
      <Box seed="log/code" x={8} y={6} w={150} h={50} label="โค้ดของเรา" />
      <Box seed="log/kitchen" x={302} y={6} w={150} h={50} label="ครัว (LLM)" />
      <SketchArrow seedKey="log/call" x1={162} y1={31} x2={298} y2={31} stroke={INK} strokeWidth={1.8} />
      <T x={230} y={14} fill={MUTED}>
        เรียก
      </T>

      <T x={450} y={88} anchor="end" size={17} weight={600} fill={MUTED}>
        บันทึกเที่ยวครัว
      </T>
      <SketchRect
        seedKey="log/panel"
        x={8}
        y={104}
        w={444}
        h={212}
        rounded
        stroke={highlight === 'write' ? accent : wrong ? danger : INK}
        strokeWidth={highlight === 'write' || wrong ? 2.6 : 1.6}
      />

      {highlight === 'write' ? (
        <>
          <SketchArrow seedKey="log/write" x1={83} y1={58} x2={83} y2={96} stroke={accent} strokeWidth={2.6} />
        </>
      ) : null}

      {wrong && mode === 'one' ? (
        <>
          <T x={22} y={150} anchor="start" size={17} fill={danger} weight={600}>
            เรียก llm ใช้เวลา 6408 ms
          </T>
          <T x={22} y={176} anchor="start" size={17} fill={danger} weight={600}>
            ใช้ 265 tokens
          </T>
          <T x={22} y={232} anchor="start" fill={danger}>
            ไม่มีชื่อช่องให้กรอง
          </T>
        </>
      ) : null}

      {!wrong && mode === 'one' ? (
        <g>
          {band ? (
            <SketchRect
              seedKey="log/band"
              x={14}
              y={band.y}
              w={432}
              h={band.h}
              stroke={accent}
              strokeWidth={0}
              fill={accent}
              fillStyle="solid"
              fillOpacity={0.16}
            />
          ) : null}
          {LOG_ROWS.map((row, index) => {
            const y = 132 + index * 20;
            const lit = highlight === row.group;
            return (
              <T key={row.text} x={22} y={y} anchor="start" mono fill={lit ? accent : INK} weight={lit ? 600 : undefined}>
                {row.text}
              </T>
            );
          })}
        </g>
      ) : null}

      {labelled
        ? rows.map((row, index) => {
            const y = mode === 'two' ? 152 + index * 40 : 160 + index * 40;
            return (
              <g key={`${row.label}-${index}`}>
                <T x={24} y={y} anchor="start" size={17} fill={wrong ? danger : INK} weight={600}>
                  {row.label}
                </T>
                <T x={186} y={y} anchor="start" mono fill={wrong ? danger : INK}>
                  {row.id}
                </T>
              </g>
            );
          })
        : null}

      {mode === 'two' ? (
        <T x={24} y={252} anchor="start" fill={danger} weight={600}>
          สองคำขอใช้ id เดียวกัน
        </T>
      ) : null}

      {mode === 'runs' ? (
        <>
          <T x={24} y={130} anchor="start" size={19} fill={MUTED} weight={600}>
            run
          </T>
          <T x={186} y={130} anchor="start" size={19} fill={MUTED} weight={600}>
            trace_id
          </T>
          <T x={24} y={290} anchor="start" fill={MUTED}>
            ทุก run ของคำขอเดียวใช้ trace id นี้
          </T>
        </>
      ) : null}
    </svg>
  );
}

/** Steps stacked top to bottom, each joined to the next; big enough to read on a phone. */
export function Stack({ steps, highlight }: { steps: string[]; highlight?: number }) {
  const accent = roleColour('accent');
  const BOX = 46;
  const GAP = 20;
  const height = steps.length * BOX + (steps.length - 1) * GAP;
  return (
    <svg
      className="rs-figure"
      viewBox={`0 0 380 ${height}`}
      role="img"
      aria-label={steps.join(' → ')}
      fontFamily="var(--rs-font)"
    >
      {steps.map((step, index) => {
        const y = index * (BOX + GAP);
        const lit = highlight === index;
        return (
          <g key={step}>
            <SketchRect
              seedKey={`stack/${index}/${step}`}
              x={24}
              y={y}
              w={332}
              h={BOX}
              rounded
              stroke={lit ? accent : INK}
              strokeWidth={lit ? 2.6 : 1.6}
            />
            <T x={190} y={y + BOX / 2} size={18} fill={lit ? accent : INK} weight={lit ? 600 : undefined}>
              {step}
            </T>
            {index < steps.length - 1 ? (
              <SketchArrow seedKey={`stack/arrow/${index}`} x1={190} y1={y + BOX + 2} x2={190} y2={y + BOX + GAP - 2} stroke={INK} strokeWidth={1.6} />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}

// ---------------------------------------------------------------------------------------------
// MeasureDesk: the bracket around the call (performance.now before and after) and the receipt
// that comes back with the plate (usage_metadata).

export function MeasureDesk({ highlight }: { highlight?: 'start' | 'receipt' }) {
  const accent = roleColour('accent');
  const timing = highlight === 'start';
  const receipt = highlight === 'receipt';
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 320"
      role="img"
      aria-label="จับเวลาคร่อมการเรียกด้วย performance.now และอ่านใบเสร็จ usage_metadata"
      fontFamily="var(--rs-font)"
    >
      <T x={56} y={28} fill={timing ? accent : MUTED} weight={timing ? 700 : undefined}>
        START
      </T>
      <SketchLine seedKey="m/start" x1={56} y1={44} x2={56} y2={104} stroke={timing ? accent : INK} strokeWidth={timing ? 2.8 : 1.8} />
      <T x={400} y={28} fill={timing ? accent : MUTED} weight={timing ? 700 : undefined}>
        STOP
      </T>
      <SketchLine seedKey="m/stop" x1={400} y1={44} x2={400} y2={104} stroke={timing ? accent : INK} strokeWidth={timing ? 2.8 : 1.8} />
      <SketchArrow seedKey="m/left" x1={62} y1={119} x2={180} y2={119} stroke={timing ? accent : INK} strokeWidth={timing ? 2.6 : 1.6} />
      <Box seed="m/kitchen" x={186} y={96} w={120} h={46} label="ครัว (LLM)" />
      <SketchArrow seedKey="m/right" x1={312} y1={119} x2={394} y2={119} stroke={timing ? accent : INK} strokeWidth={timing ? 2.6 : 1.6} />
      <T x={228} y={158} fill={timing ? accent : INK} weight={timing ? 600 : undefined}>
        latency_ms
      </T>

      <SketchRect
        seedKey="m/receipt"
        x={78}
        y={176}
        w={304}
        h={124}
        rounded
        stroke={receipt ? accent : INK}
        strokeWidth={receipt ? 2.6 : 1.6}
      />
      <T x={230} y={198} size={17} fill={receipt ? accent : MUTED} weight={receipt ? 600 : undefined}>
        ใบเสร็จ (usage_metadata)
      </T>
      {[
        { name: 'input_tokens', value: '38' },
        { name: 'output_tokens', value: '227' },
        { name: 'total_tokens', value: '265' },
      ].map((row, index) => (
        <g key={row.name}>
          <T x={96} y={228 + index * 26} anchor="start" mono fill={receipt ? accent : INK}>
            {row.name}
          </T>
          <T x={366} y={228 + index * 26} anchor="end" mono fill={receipt ? accent : INK} weight={receipt ? 600 : undefined}>
            {row.value}
          </T>
        </g>
      ))}
    </svg>
  );
}

// ---------------------------------------------------------------------------------------------
// SummarySheet: the record's lines added up into the counters, and the average divided at the end.

export function SummarySheet({ highlight }: { highlight?: 'counters' | 'avg' }) {
  const accent = roleColour('accent');
  const rows = [
    { name: 'calls', value: '2', group: 'counters' },
    { name: 'input_tokens', value: '75', group: 'counters' },
    { name: 'output_tokens', value: '644', group: 'counters' },
    { name: 'รวมเวลา', value: '14,110 ms', group: 'counters' },
    { name: 'avg_latency_ms', value: '7,055', group: 'avg' },
  ] as const;
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 320"
      role="img"
      aria-label="บรรทัดในบันทึกถูกบวกเข้าตัวนับ แล้วหน้าสรุปท้ายวันแสดงค่าเฉลี่ย"
      fontFamily="var(--rs-font)"
    >
      <Box seed="s/line1" x={8} y={58} w={116} h={54} label="บรรทัด 1" />
      <Box seed="s/line2" x={8} y={132} w={116} h={54} label="บรรทัด 2" />
      <SketchArrow seedKey="s/add1" x1={126} y1={85} x2={158} y2={128} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="s/add2" x1={126} y1={159} x2={158} y2={178} stroke={INK} strokeWidth={1.8} />

      <SketchRect seedKey="s/sheet" x={162} y={40} w={290} h={236} rounded stroke={INK} strokeWidth={1.6} />
      <T x={178} y={66} anchor="start" size={17} fill={MUTED} weight={600}>
        หน้าสรุปท้ายวัน
      </T>
      {rows.map((row, index) => {
        const y = 106 + index * 34;
        const lit = highlight === row.group;
        return (
          <g key={row.name}>
            {lit ? (
              <SketchRect
                seedKey={`s/band/${index}`}
                x={170}
                y={y - 13}
                w={274}
                h={26}
                stroke={accent}
                strokeWidth={0}
                fill={accent}
                fillStyle="solid"
                fillOpacity={0.16}
              />
            ) : null}
            <T x={180} y={y} anchor="start" mono={row.name === 'calls' || row.name.includes('_')} fill={lit ? accent : INK} weight={lit ? 600 : undefined}>
              {row.name}
            </T>
            <T x={436} y={y} anchor="end" mono fill={lit ? accent : INK} weight={lit ? 600 : undefined}>
              {row.value}
            </T>
          </g>
        );
      })}
    </svg>
  );
}

// ---------------------------------------------------------------------------------------------
// AvgBars: the lesson's two real latencies and the average between them — a line no call reached.

export function AvgBars() {
  const danger = roleColour('danger');
  const accent = roleColour('accent');
  const BASE = 240;
  const MAX = 8000;
  const HEIGHT = 170;
  const y = (value: number) => BASE - (value / MAX) * HEIGHT;
  const bars = [
    { label: '6,408', note: 'ครั้งที่ 1', x: 70, value: 6408 },
    { label: '7,702', note: 'ครั้งที่ 2 · ช้าสุด', x: 186, value: 7702 },
  ];
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 300"
      role="img"
      aria-label={`สองการเรียกใช้เวลา ${bars[0]?.label} และ ${bars[1]?.label} มิลลิวินาที ค่าเฉลี่ย 7,055 อยู่ระหว่างกลาง`}
      fontFamily="var(--rs-font)"
    >
      <SketchLine seedKey="a/base" x1={40} y1={BASE} x2={420} y2={BASE} stroke={INK} strokeWidth={1.8} />
      {bars.map((bar) => (
        <g key={bar.label}>
          <SketchRect
            seedKey={`a/bar/${bar.label}`}
            x={bar.x}
            y={y(bar.value)}
            w={74}
            h={BASE - y(bar.value)}
            stroke={INK}
            strokeWidth={1.6}
            fill={accent}
            fillStyle="solid"
            fillOpacity={0.18}
          />
          <T x={bar.x + 37} y={y(bar.value) + 48} mono weight={600}>
            {bar.label}
          </T>
          <T x={bar.x + 37} y={262} size={16}>
            {bar.note}
          </T>
        </g>
      ))}
      <SketchLine seedKey="a/avg" x1={40} y1={y(7055)} x2={420} y2={y(7055)} stroke={danger} strokeWidth={2.2} dashed />
      <T x={420} y={y(7055) - 16} anchor="end" fill={danger} weight={700}>
        เฉลี่ย 7,055
      </T>
      <T x={306} y={y(7055) + 40} anchor="start" fill={danger}>
        ไม่มีครั้งไหน
      </T>
      <T x={306} y={y(7055) + 62} anchor="start" fill={danger}>
        ใช้ 7,055 จริง
      </T>
    </svg>
  );
}
