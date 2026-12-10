// Part 68's drawings: one message on three lanes through the gate, the two things PII lets a
// stranger do, the three switches of piiMiddleware, the four stamps of strategy, the detector's
// chips, and the history the gate cannot see. Every value shown is one the lesson or a probe printed.
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#6b6b6b';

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

function Svg({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="rs-figure" viewBox="0 0 460 330" role="img" aria-label={label} fontFamily="var(--rs-font)">
      {children}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* The three lanes through the gate                                     */
/* ------------------------------------------------------------------ */

export type PiiLane = 'input' | 'output' | 'tool';
export type PiiStep = 'leak' | 'gate' | PiiLane;

/**
 * One message leaves the code on three lanes, and the gate sits across all three: `leak` has no
 * gate, `gate` has it, a lane step lights the one lane the slide is about, and `danger` marks the
 * lane the value still gets out on. `paths` drops the gate and numbers the three lanes instead.
 */
export function PiiPass({ step, danger, paths = false }: { step: PiiStep; danger?: PiiLane; paths?: boolean }) {
  const accent = roleColour('accent');
  const dangerC = roleColour('danger');
  const ok = roleColour('success');
  const gated = step !== 'leak';
  const lit: PiiLane | null = step === 'input' || step === 'output' || step === 'tool' ? step : null;
  const rows: { lane: PiiLane; left: string; right: string; out: boolean }[] = [
    { lane: 'input', left: 'ใบสั่ง', right: 'โมเดลเห็น', out: true },
    { lane: 'output', left: 'ถึงผู้ใช้', right: 'คำตอบ', out: false },
    { lane: 'tool', left: 'เข้า state', right: 'ผลจาก tool', out: false },
  ];
  const raw = 'somchai@…';
  const seen = (lane: PiiLane) => (step === 'leak' || danger === lane ? raw : '[REDACTED_EMAIL]');
  const leaks = (lane: PiiLane) => step === 'leak' || danger === lane;
  const rowColour = (lane: PiiLane) => (leaks(lane) ? dangerC : lit === lane ? accent : INK);
  const faded = (lane: PiiLane) => lit !== null && danger === undefined && lane !== lit;

  return (
    <Svg label="ข้อความออกจากโค้ดสามทาง — ใบสั่ง คำตอบ และผลจาก tool — ผ่านด่านที่แก้ค่าก่อนถึงโมเดล">
      {paths ? null : gated ? (
        <g>
          <SketchRect seedKey="pp/sign" x={186} y={6} w={88} h={30} rounded stroke={accent} strokeWidth={2.2} fill={accent} fillOpacity={0.16} />
          <T x={230} y={21} fill={accent} weight={700}>
            ด่าน
          </T>
          <SketchLine seedKey="pp/line" x1={230} y1={38} x2={230} y2={308} stroke={accent} strokeWidth={2.2} dashed />
        </g>
      ) : (
        <g>
          <SketchRect seedKey="pp/sign-off" x={186} y={6} w={88} h={30} rounded stroke={dangerC} strokeWidth={2} fill={dangerC} fillOpacity={0.1} dashed />
          <T x={230} y={21} fill={dangerC} weight={700}>
            ไม่มีด่าน
          </T>
          <SketchLine seedKey="pp/line-off" x1={230} y1={38} x2={230} y2={308} stroke={dangerC} strokeWidth={1.6} dashed />
        </g>
      )}

      {rows.map((row, index) => {
        const y = 52 + index * 92;
        const colour = rowColour(row.lane);
        const seenValue = seen(row.lane);
        return (
          <g key={row.lane} opacity={faded(row.lane) ? 0.3 : 1}>
            <SketchRect
              seedKey={`pp/left/${row.lane}`}
              x={12}
              y={y}
              w={174}
              h={70}
              rounded
              stroke={lit === row.lane || leaks(row.lane) ? colour : INK}
              strokeWidth={lit === row.lane || leaks(row.lane) ? 2.4 : 1.5}
              fill={lit === row.lane || leaks(row.lane) ? colour : undefined}
            />
            <T x={99} y={y + 22}>
              {row.left}
            </T>
            <T x={99} y={y + 50} mono fill={row.out ? MUTED : leaks(row.lane) ? dangerC : INK}>
              {row.out ? raw : seenValue}
            </T>

            <SketchRect
              seedKey={`pp/right/${row.lane}`}
              x={274}
              y={y}
              w={174}
              h={70}
              rounded
              stroke={lit === row.lane || leaks(row.lane) ? colour : INK}
              strokeWidth={lit === row.lane || leaks(row.lane) ? 2.4 : 1.5}
              fill={lit === row.lane || leaks(row.lane) ? colour : undefined}
            />
            <T x={361} y={y + 22}>
              {row.right}
            </T>
            <T x={361} y={y + 50} mono fill={row.out ? (leaks(row.lane) ? dangerC : ok) : MUTED}>
              {row.out ? seenValue : raw}
            </T>

            <SketchArrow
              seedKey={`pp/arrow/${row.lane}`}
              x1={row.out ? 186 : 274}
              y1={y + 35}
              x2={row.out ? 274 : 186}
              y2={y + 35}
              stroke={leaks(row.lane) ? dangerC : lit === row.lane ? accent : INK}
              strokeWidth={lit === row.lane || leaks(row.lane) ? 2.6 : 1.8}
            />

            {paths ? (
              <g>
                <SketchEllipse seedKey={`pp/n/${row.lane}`} cx={230} cy={y + 16} w={26} h={26} stroke={INK} fill={INK} fillOpacity={0.06} />
                <T x={230} y={y + 16} weight={700}>
                  {index + 1}
                </T>
              </g>
            ) : null}
          </g>
        );
      })}
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* Why a value matters: it names a person and it reaches them           */
/* ------------------------------------------------------------------ */

/** One message carries an email and a phone number; each one lets a stranger do one thing. */
export function PersonTrace() {
  const accent = roleColour('accent');
  return (
    <Svg label="ข้อความหนึ่งใบมีอีเมลและเบอร์โทร และสองค่านี้ทำให้รู้ว่าเป็นใครกับติดต่อคนนั้นได้">
      <SketchRect seedKey="pt/msg" x={12} y={16} w={436} h={124} rounded stroke={INK} strokeWidth={1.6} dashed />
      <T x={26} y={42} anchor="start" fill={MUTED}>
        ข้อความจากลูกค้า
      </T>
      <SketchRect seedKey="pt/email" x={26} y={62} w={196} h={56} rounded stroke={accent} strokeWidth={2.2} fill={accent} />
      <T x={124} y={90} mono fill={accent}>
        somchai@example.com
      </T>
      <SketchRect seedKey="pt/phone" x={232} y={62} w={202} h={56} rounded stroke={accent} strokeWidth={2.2} fill={accent} />
      <T x={333} y={90} mono fill={accent}>
        0812345678
      </T>

      <SketchArrow seedKey="pt/a1" x1={124} y1={144} x2={124} y2={192} stroke={INK} strokeWidth={1.8} />
      <SketchArrow seedKey="pt/a2" x1={333} y1={144} x2={333} y2={192} stroke={INK} strokeWidth={1.8} />

      <SketchRect seedKey="pt/id" x={12} y={196} w={210} h={76} rounded stroke={INK} strokeWidth={1.6} />
      <T x={117} y={234}>
        บอกได้ว่าเป็นใคร
      </T>
      <SketchRect seedKey="pt/contact" x={238} y={196} w={210} h={76} rounded stroke={INK} strokeWidth={1.6} />
      <T x={343} y={234}>
        ติดต่อคนนั้นได้
      </T>
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* The three switches of piiMiddleware                                  */
/* ------------------------------------------------------------------ */

export type SwitchName = 'input' | 'output' | 'tool';

/** The three switches, the message each one reads, and its default. `on` lights the one under discussion. */
export function Switches({ on }: { on?: SwitchName }) {
  const accent = roleColour('accent');
  const ok = roleColour('success');
  const rows: { id: SwitchName; name: string; scans: string; state: string; colour: string }[] = [
    { id: 'input', name: 'applyToInput', scans: 'HumanMessage ใบสุดท้าย', state: 'เปิด', colour: ok },
    { id: 'output', name: 'applyToOutput', scans: 'AIMessage ใบสุดท้าย', state: 'ปิด', colour: MUTED },
    { id: 'tool', name: 'applyToToolResults', scans: 'ToolMessage', state: 'ปิด', colour: MUTED },
  ];
  return (
    <Svg label="สามสวิตช์ของ piiMiddleware: applyToInput เปิดอยู่ ส่วน applyToOutput และ applyToToolResults ปิดไว้">
      {rows.map((row, index) => {
        const y = 16 + index * 104;
        const lit = on === row.id;
        return (
          <g key={row.id} opacity={on !== undefined && !lit ? 0.35 : 1}>
            <SketchRect
              seedKey={`sw/row/${row.id}`}
              x={12}
              y={y}
              w={436}
              h={88}
              rounded
              stroke={lit ? accent : INK}
              strokeWidth={lit ? 2.6 : 1.5}
              fill={lit ? accent : undefined}
            />
            <T x={30} y={y + 30} anchor="start" mono fill={lit ? accent : INK} weight={lit ? 700 : undefined}>
              {row.name}
            </T>
            <T x={30} y={y + 64} anchor="start" fill={MUTED}>
              {row.scans}
            </T>
            <SketchRect seedKey={`sw/chip/${row.id}`} x={330} y={y + 20} w={104} h={30} rounded stroke={row.colour} strokeWidth={1.8} fill={row.colour} fillOpacity={0.12} />
            <T x={382} y={y + 35} fill={row.colour} weight={700}>
              {row.state}
            </T>
          </g>
        );
      })}
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* One email, four stamps                                               */
/* ------------------------------------------------------------------ */

export type Stamp = 'redact' | 'mask' | 'hash' | 'block';

/** The four strategies under one email: what each one leaves in the message. */
export function StampDesk({ step, all = false }: { step: Stamp; all?: boolean }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const rows: { id: Stamp; value: string; mono: boolean; colour: string }[] = [
    { id: 'redact', value: '[REDACTED_EMAIL]', mono: true, colour: accent },
    { id: 'mask', value: 's***@example.com', mono: true, colour: accent },
    { id: 'hash', value: '<email_hash:39bc8cc0>', mono: true, colour: accent },
    { id: 'block', value: 'โยน PIIDetectionError', mono: false, colour: danger },
  ];
  return (
    <Svg label="อีเมล somchai@example.com กับ strategy สี่แบบ: redact mask hash block">
      <SketchRect seedKey="sd/email" x={12} y={12} w={436} h={72} rounded stroke={INK} strokeWidth={1.6} />
      <T x={26} y={32} anchor="start" fill={MUTED}>
        อีเมล
      </T>
      <T x={230} y={60} mono>
        somchai@example.com
      </T>

      {rows.map((row, index) => {
        const y = 100 + index * 52;
        const lit = !all && step === row.id;
        const colour = lit ? row.colour : INK;
        return (
          <g key={row.id} opacity={all || lit ? 1 : 0.4}>
            <SketchRect seedKey={`sd/name/${row.id}`} x={12} y={y} w={104} h={44} rounded stroke={colour} strokeWidth={lit ? 2.4 : 1.4} fill={lit ? colour : undefined} />
            <T x={64} y={y + 22} mono fill={colour} weight={lit ? 700 : undefined}>
              {row.id}
            </T>
            <SketchRect seedKey={`sd/value/${row.id}`} x={124} y={y} w={324} h={44} rounded stroke={colour} strokeWidth={lit ? 2.4 : 1.4} fill={lit ? colour : undefined} fillOpacity={0.08} />
            <T x={138} y={y + 22} anchor="start" mono={row.mono} fill={colour}>
              {row.value}
            </T>
          </g>
        );
      })}
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* The detector's chips                                                 */
/* ------------------------------------------------------------------ */

export type ScanStep = 'types' | 'custom';

/** The gate's list of known shapes, the chip we add for Thai phone numbers, and what gets past it. */
export function ScanDesk({ step, highlight, danger = false }: { step: ScanStep; highlight?: 'checks' | 'email'; danger?: boolean }) {
  const accent = roleColour('accent');
  const dangerC = roleColour('danger');
  const ok = roleColour('success');
  const chips = ['email', 'credit_card', 'ip', 'mac_address', 'url'];
  const custom = step === 'custom';
  const bottom = custom ? 318 : 268;
  const input = danger ? '1234…' : custom ? '0812345678' : 'somchai@…';
  return (
    <Svg label="ด่านที่มีรายการห้าชนิด email credit_card ip mac_address url และช่องเพิ่ม detector เอง">
      <T x={231} y={24} weight={700}>
        ด่าน
      </T>
      <SketchRect seedKey="sc/box" x={140} y={44} w={182} h={bottom - 44} rounded stroke={INK} strokeWidth={1.8} />

      {chips.map((chip, index) => {
        const lit = (highlight === 'checks' && (chip === 'credit_card' || chip === 'ip' || chip === 'url')) || (highlight === 'email' && chip === 'email');
        const colour = lit ? accent : INK;
        return (
          <g key={chip}>
            <SketchRect seedKey={`sc/chip/${chip}`} x={152} y={58 + index * 38} w={158} h={32} rounded stroke={colour} strokeWidth={lit ? 2.2 : 1.3} fill={lit ? accent : undefined} />
            <T x={166} y={74 + index * 38} anchor="start" mono fill={colour}>
              {chip}
            </T>
          </g>
        );
      })}

      {custom ? (
        <g>
          <SketchRect seedKey="sc/phone" x={152} y={250} w={158} h={52} rounded stroke={accent} strokeWidth={2.2} fill={accent} dashed />
          <T x={166} y={268} anchor="start" mono fill={accent}>
            phone
          </T>
          <T x={166} y={292} anchor="start" mono fill={accent}>
            0[0-9]{'{9}'}
          </T>
        </g>
      ) : null}

      <SketchRect seedKey="sc/in" x={12} y={150} w={116} h={60} rounded stroke={highlight === 'email' ? accent : INK} strokeWidth={highlight === 'email' ? 2.2 : 1.5} />
      <T x={24} y={168} anchor="start" fill={MUTED}>
        ข้อความ
      </T>
      <T x={24} y={192} anchor="start" mono fill={highlight === 'email' ? accent : INK}>
        {input}
      </T>
      <SketchArrow seedKey="sc/in-arrow" x1={128} y1={180} x2={138} y2={180} head={9} stroke={highlight === 'email' ? accent : INK} strokeWidth={1.8} />

      <SketchRect seedKey="sc/out" x={344} y={158} w={104} h={44} rounded stroke={danger ? dangerC : ok} strokeWidth={2} />
      <T x={396} y={180} fill={danger ? dangerC : ok} weight={700}>
        {danger ? 'ไม่ถูกจับ' : 'ถูกจับ'}
      </T>
      <SketchArrow seedKey="sc/out-arrow" x1={326} y1={180} x2={342} y2={180} head={8} stroke={danger ? dangerC : ok} strokeWidth={1.8} />
    </Svg>
  );
}

/* ------------------------------------------------------------------ */
/* The history the gate cannot see                                      */
/* ------------------------------------------------------------------ */

/** Only the last HumanMessage meets the gate; the system prompt and the older slips never do. */
export function PiiLimit() {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  return (
    <Svg label="ด่านสแกนเฉพาะใบล่าสุด ประวัติเก่าและ system prompt ไม่ผ่านด่าน">
      <SketchRect seedKey="pl/sys" x={12} y={8} w={172} h={44} rounded stroke={danger} strokeWidth={1.8} dashed />
      <T x={24} y={30} anchor="start" mono fill={danger}>
        system prompt
      </T>
      <SketchRect seedKey="pl/sys-chip" x={192} y={16} w={84} h={28} rounded stroke={danger} strokeWidth={1.8} fill={danger} fillOpacity={0.1} dashed />
      <T x={234} y={30} fill={danger}>
        ไม่สแกน
      </T>

      <SketchRect seedKey="pl/old" x={12} y={66} w={172} h={136} rounded stroke={danger} strokeWidth={1.8} dashed />
      <T x={24} y={88} anchor="start" fill={danger}>
        ประวัติเก่า
      </T>
      <SketchRect seedKey="pl/old1" x={24} y={106} w={148} h={38} rounded stroke={INK} />
      <T x={34} y={125} anchor="start" mono>
        somsri@…
      </T>
      <SketchRect seedKey="pl/old2" x={24} y={150} w={148} h={38} rounded stroke={INK} />
      <T x={34} y={169} anchor="start" mono>
        somchai@…
      </T>
      <SketchRect seedKey="pl/old-chip" x={192} y={118} w={84} h={28} rounded stroke={danger} strokeWidth={1.8} fill={danger} fillOpacity={0.1} dashed />
      <T x={234} y={132} fill={danger}>
        ไม่สแกน
      </T>

      <SketchRect seedKey="pl/new" x={12} y={214} w={172} h={64} rounded stroke={accent} strokeWidth={2.4} fill={accent} />
      <T x={24} y={232} anchor="start" fill={accent}>
        ใบล่าสุด
      </T>
      <T x={24} y={260} anchor="start" mono>
        somchai@…
      </T>

      <SketchRect seedKey="pl/sign" x={290} y={8} w={60} h={28} rounded stroke={accent} strokeWidth={2.2} fill={accent} fillOpacity={0.16} />
      <T x={320} y={22} fill={accent} weight={700}>
        ด่าน
      </T>
      <SketchLine seedKey="pl/line" x1={320} y1={44} x2={320} y2={300} stroke={accent} strokeWidth={2.2} dashed />
      <SketchArrow seedKey="pl/to-gate" x1={184} y1={246} x2={316} y2={246} stroke={accent} strokeWidth={2.4} />
      <SketchArrow seedKey="pl/from-gate" x1={324} y1={246} x2={342} y2={246} head={8} stroke={accent} strokeWidth={2.4} />

      <SketchRect seedKey="pl/model" x={344} y={218} w={104} h={56} rounded stroke={INK} />
      <T x={396} y={246}>
        โมเดล
      </T>
    </Svg>
  );
}
