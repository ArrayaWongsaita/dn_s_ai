// Part 75's drawings: one record per kitchen trip, the clock bracket around a call with the
// receipt that comes back with the answer, the counters that grow with every call, and the
// average that no single call ever reached. Every number is one the lesson or this Part's own
// scripts really printed (2026-12-04, deepseek-v4.1-flash).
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

/** A hand-drawn box with one centred label. */
function Box(props: {
  seed: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  lit?: boolean;
  size?: number;
}) {
  const { seed, x, y, w, h, label, lit, size } = props;
  return (
    <g>
      <SketchRect
        seedKey={seed}
        x={x}
        y={y}
        w={w}
        h={h}
        rounded
        stroke={lit ? roleColour('accent') : INK}
        strokeWidth={lit ? 2.6 : 1.6}
      />
      <T x={x + w / 2} y={y + h / 2} size={size} weight={lit ? 600 : undefined} fill={lit ? roleColour('accent') : INK}>
        {label}
      </T>
    </g>
  );
}

// ---------------------------------------------------------------------------------------------
// LogDesk: the call goes to the kitchen, and one record is written into the kitchen-trip log.

export type LogMark = 'write' | 'trace' | 'time' | 'who' | 'tokens' | 'preview';
type LogGroup = Exclude<LogMark, 'write'>;

const LOG_ROWS: { text: string; group: LogGroup }[] = [
  { text: '"trace_id": "f704dd69-…"', group: 'trace' },
  { text: '"timestamp": "2026-12-04T12:10:23.805Z"', group: 'time' },
  { text: '"event": "llm_call"', group: 'time' },
  { text: '"model": "opencode-go/…"', group: 'who' },
  { text: '"latency_ms": 6408', group: 'who' },
  { text: '"input_tokens": 38', group: 'tokens' },
  { text: '"output_tokens": 227', group: 'tokens' },
  { text: '"total_tokens": 265', group: 'tokens' },
  { text: '"prompt_preview": "อธิบาย observability …"', group: 'preview' },
];

export function LogDesk({
  mode = 'record',
  highlight,
}: {
  /** `record` = one JSON record, `sentence` = the prose log that breaks, `two` = two requests sharing an id, `runs` = the steps of one request under one trace id. */
  mode?: 'record' | 'sentence' | 'two' | 'runs';
  highlight?: LogMark;
}) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const record = mode === 'record';
  const sentence = mode === 'sentence';
  const two = mode === 'two';
  const runs = mode === 'runs';
  const title = runs ? 'trace ของคำขอเดียว' : 'บันทึกเที่ยวครัว';
  const frame = sentence || two ? danger : highlight === 'write' ? accent : INK;
  const label = runs
    ? 'ทุกขั้นของคำขอเดียวผูกด้วย trace id เดียว'
    : sentence
      ? 'บันทึกแบบประโยคที่สคริปต์ต้องเดาด้วย regex'
      : two
        ? 'สองคำขอใช้ trace id เดียวกัน'
        : 'โค้ดของเราเรียกครัว (LLM) แล้วเขียนหนึ่งรายการลงบันทึกเที่ยวครัว';

  const markedRows = LOG_ROWS.map((row, index) => (row.group === highlight ? index : -1)).filter((index) => index >= 0);
  const band = record && markedRows.length ? { y: 124 + markedRows[0] * 22 - 11, h: markedRows.length * 22 } : null;

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label={label}
      fontFamily="var(--rs-font)"
    >
      <Box seed="log/code" x={8} y={6} w={150} h={50} label="โค้ดของเรา" />
      <Box seed="log/kitchen" x={302} y={6} w={150} h={50} label="ครัว (LLM)" />
      <SketchArrow seedKey="log/call" x1={162} y1={31} x2={298} y2={31} stroke={INK} strokeWidth={1.8} />
      <T x={230} y={14} fill={MUTED}>
        เรียก
      </T>

      <T x={452} y={82} anchor="end" size={17} weight={600} fill={MUTED}>
        {title}
      </T>
      <SketchRect seedKey="log/panel" x={8} y={96} w={444} h={226} rounded stroke={frame} strokeWidth={frame === INK ? 1.6 : 2.6} />

      {highlight === 'write' ? (
        <>
          <SketchArrow seedKey="log/write" x1={83} y1={58} x2={83} y2={92} stroke={accent} strokeWidth={2.6} />
          <T x={94} y={76} anchor="start" mono fill={accent} weight={600}>
            console.log
          </T>
        </>
      ) : null}

      {record ? (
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
            const lit = highlight === row.group;
            return (
              <T key={row.text} x={22} y={124 + index * 22} anchor="start" mono fill={lit ? accent : INK} weight={lit ? 600 : undefined}>
                {row.text}
              </T>
            );
          })}
        </g>
      ) : null}

      {sentence ? (
        <g>
          <T x={24} y={140} anchor="start" size={17} fill={danger} weight={600}>
            เรียก llm ใช้เวลา 6408 ms
          </T>
          <T x={24} y={172} anchor="start" size={17} fill={danger} weight={600}>
            ใช้ 265 tokens
          </T>
          <T x={24} y={232} anchor="start" fill={danger}>
            สคริปต์ต้องเดาเลขด้วย regex
          </T>
          <T x={24} y={260} anchor="start" fill={danger}>
            แก้คำ → ดึงไม่ได้
          </T>
        </g>
      ) : null}

      {two ? (
        <g>
          {[
            { label: 'คำขอที่ 1', id: '5bddf169-…' },
            { label: 'คำขอที่ 2', id: '5bddf169-…' },
          ].map((row, index) => (
            <g key={row.label}>
              <T x={24} y={152 + index * 44} anchor="start" size={17} fill={danger} weight={600}>
                {row.label}
              </T>
              <T x={180} y={152 + index * 44} anchor="start" mono fill={danger}>
                {row.id}
              </T>
            </g>
          ))}
          <T x={24} y={258} anchor="start" fill={danger} weight={600}>
            สองคำขอใช้ id เดียวกัน
          </T>
        </g>
      ) : null}

      {runs ? (
        <g>
          <T x={24} y={130} anchor="start" size={17} fill={MUTED} weight={600}>
            ขั้น
          </T>
          <T x={180} y={130} anchor="start" size={17} fill={MUTED} weight={600}>
            trace_id
          </T>
          {[
            { label: 'เรียกโมเดล', id: 'f704dd69…' },
            { label: 'รัน tool', id: 'f704dd69…' },
            { label: 'เรียกโมเดล', id: 'f704dd69…' },
          ].map((row, index) => (
            <g key={`${row.label}-${index}`}>
              <T x={24} y={166 + index * 38} anchor="start" size={17} weight={600}>
                {row.label}
              </T>
              <T x={180} y={166 + index * 38} anchor="start" mono>
                {row.id}
              </T>
            </g>
          ))}
          <T x={24} y={292} anchor="start" fill={MUTED}>
            ทุกขั้นของคำขอเดียวใช้ trace id นี้
          </T>
        </g>
      ) : null}
    </svg>
  );
}

// ---------------------------------------------------------------------------------------------
// MeasureDesk: the clock bracket around the call (performance.now before and after) and the
// receipt that comes back with the plate (usage_metadata).

export function MeasureDesk({ highlight }: { highlight?: 'start' | 'receipt' }) {
  const accent = roleColour('accent');
  const timing = highlight === 'start';
  const receipt = highlight === 'receipt';
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="จับเวลาคร่อมการเรียกด้วย performance.now และอ่านใบเสร็จ usage_metadata"
      fontFamily="var(--rs-font)"
    >
      <T x={20} y={18} anchor="start" mono size={16} fill={timing ? accent : MUTED} weight={timing ? 700 : undefined}>
        performance.now()
      </T>
      <T x={440} y={18} anchor="end" mono size={16} fill={timing ? accent : MUTED} weight={timing ? 700 : undefined}>
        performance.now()
      </T>
      <T x={54} y={44} fill={timing ? accent : MUTED} weight={timing ? 700 : undefined}>
        เริ่ม
      </T>
      <T x={406} y={44} fill={timing ? accent : MUTED} weight={timing ? 700 : undefined}>
        หยุด
      </T>
      <SketchLine seedKey="m/start" x1={54} y1={58} x2={54} y2={118} stroke={timing ? accent : INK} strokeWidth={timing ? 2.8 : 1.8} />
      <SketchLine seedKey="m/stop" x1={406} y1={58} x2={406} y2={118} stroke={timing ? accent : INK} strokeWidth={timing ? 2.8 : 1.8} />
      <SketchArrow seedKey="m/left" x1={60} y1={132} x2={180} y2={132} stroke={timing ? accent : INK} strokeWidth={timing ? 2.6 : 1.6} />
      <Box seed="m/kitchen" x={186} y={108} w={120} h={48} label="ครัว (LLM)" />
      <SketchArrow seedKey="m/right" x1={312} y1={132} x2={400} y2={132} stroke={timing ? accent : INK} strokeWidth={timing ? 2.6 : 1.6} />
      <T x={120} y={176} mono fill={timing ? accent : INK} weight={timing ? 600 : undefined}>
        latency_ms
      </T>

      <SketchArrow seedKey="m/receipt" x1={246} y1={158} x2={246} y2={188} stroke={receipt ? accent : MUTED} strokeWidth={receipt ? 2.6 : 1.6} dashed={!receipt} />
      <T x={258} y={174} anchor="start" fill={receipt ? accent : MUTED} weight={receipt ? 600 : undefined}>
        มากับคำตอบ
      </T>

      <SketchRect
        seedKey="m/receipt-box"
        x={70}
        y={190}
        w={320}
        h={122}
        rounded
        stroke={receipt ? accent : INK}
        strokeWidth={receipt ? 2.6 : 1.6}
      />
      <T x={230} y={214} size={17} fill={receipt ? accent : MUTED} weight={receipt ? 600 : undefined}>
        ใบเสร็จ (usage_metadata)
      </T>
      {[
        { name: 'input_tokens', value: '38' },
        { name: 'output_tokens', value: '227' },
        { name: 'total_tokens', value: '265' },
      ].map((row, index) => (
        <g key={row.name}>
          <T x={88} y={244 + index * 26} anchor="start" mono fill={receipt ? accent : INK}>
            {row.name}
          </T>
          <T x={372} y={244 + index * 26} anchor="end" mono fill={receipt ? accent : INK} weight={receipt ? 600 : undefined}>
            {row.value}
          </T>
        </g>
      ))}
    </svg>
  );
}

// ---------------------------------------------------------------------------------------------
// SummarySheet: every call adds to the counters in the code; the average is divided once, at print.

export function SummarySheet({ highlight }: { highlight?: 'counters' | 'avg' }) {
  const accent = roleColour('accent');
  const counters = highlight === 'counters';
  const avg = highlight === 'avg';
  const rows = [
    { name: 'calls', value: '2' },
    { name: 'inputTokens', value: '75' },
    { name: 'outputTokens', value: '644' },
    { name: 'totalLatencyMs', value: '14,110 ms' },
  ] as const;
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="ทุกการเรียกบวกเข้าตัวนับ แล้วหน้าสรุปพิมพ์ค่าเฉลี่ยที่หารตอนจบ"
      fontFamily="var(--rs-font)"
    >
      <Box seed="s/call1" x={8} y={54} w={118} h={54} label="การเรียก 1" />
      <Box seed="s/call2" x={8} y={126} w={118} h={54} label="การเรียก 2" />
      <SketchArrow seedKey="s/add1" x1={128} y1={81} x2={158} y2={81} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="s/add2" x1={128} y1={153} x2={158} y2={153} stroke={INK} strokeWidth={1.8} />

      <SketchRect seedKey="s/sheet" x={164} y={24} w={288} h={282} rounded stroke={INK} strokeWidth={1.6} />
      <T x={180} y={50} anchor="start" size={17} fill={MUTED} weight={600}>
        ตัวนับ (metrics)
      </T>
      {rows.map((row, index) => {
        const y = 94 + index * 36;
        const lit = counters;
        return (
          <g key={row.name}>
            {lit ? (
              <SketchRect
                seedKey={`s/band/${index}`}
                x={172}
                y={y - 13}
                w={272}
                h={26}
                stroke={accent}
                strokeWidth={0}
                fill={accent}
                fillStyle="solid"
                fillOpacity={0.16}
              />
            ) : null}
            <T x={180} y={y} anchor="start" mono fill={lit ? accent : INK} weight={lit ? 600 : undefined}>
              {row.name}
            </T>
            <T x={436} y={y} anchor="end" mono fill={lit ? accent : INK} weight={lit ? 600 : undefined}>
              {row.value}
            </T>
          </g>
        );
      })}

      <SketchLine seedKey="s/rule" x1={180} y1={226} x2={436} y2={226} stroke={MUTED} strokeWidth={1.2} dashed />
      {avg ? (
        <SketchRect
          seedKey="s/band-avg"
          x={172}
          y={238}
          w={272}
          h={26}
          stroke={accent}
          strokeWidth={0}
          fill={accent}
          fillStyle="solid"
          fillOpacity={0.16}
        />
      ) : null}
      <T x={180} y={252} anchor="start" mono fill={avg ? accent : INK} weight={avg ? 600 : undefined}>
        avg_latency_ms
      </T>
      <T x={436} y={252} anchor="end" mono fill={avg ? accent : INK} weight={avg ? 600 : undefined}>
        7,055
      </T>
      <T x={180} y={282} anchor="start" size={16} fill={avg ? accent : MUTED} weight={avg ? 600 : undefined}>
        14,110 ÷ 2 = 7,055
      </T>
    </svg>
  );
}

// ---------------------------------------------------------------------------------------------
// AvgBars: the lesson's two real latencies and the average between them — a value no call reached.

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
