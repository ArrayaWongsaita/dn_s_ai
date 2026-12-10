// Part 52's drawings: the station that keeps failing until its retry rule lets it through, the gate
// that decides which errors get another try, and the three durability modes as rows of checkpoints.
import type { ReactNode } from 'react';
import { SketchArrow, SketchLine, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

const ACCENT = roleColour('accent');
const DANGER = roleColour('danger');
const OK = roleColour('success');
const PRIMARY = roleColour('primary');
const NEUTRAL = roleColour('neutral');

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

/** START → flaky → END, in the same place in every drawing of the Part. */
function Graph({
  station,
  note,
  broken = false,
}: {
  station: { stroke: string; fill?: string; text: string };
  note?: ReactNode;
  broken?: boolean;
}) {
  return (
    <g>
      <T x={12} y={32} anchor="start" size={16} mono fill={MUTED}>
        START
      </T>
      <SketchArrow seedKey="fl/in" x1={64} y1={32} x2={90} y2={32} stroke={MUTED} strokeWidth={1.6} />
      <SketchRect
        seedKey="fl/station"
        x={96}
        y={8}
        w={180}
        h={48}
        rounded
        stroke={station.stroke}
        strokeWidth={2}
        fill={station.fill}
        fillOpacity={0.12}
      />
      <T x={186} y={32} size={18} mono weight={600} fill={station.stroke === DANGER ? DANGER : INK}>
        {station.text}
      </T>
      <SketchArrow
        seedKey="fl/out"
        x1={280}
        y1={32}
        x2={310}
        y2={32}
        stroke={broken ? DANGER : MUTED}
        strokeWidth={broken ? 2 : 1.6}
        dashed={broken}
      />
      <T x={334} y={32} anchor="start" size={16} mono fill={MUTED}>
        END
      </T>
      {broken ? (
        <T x={298} y={32} size={18} weight={700} fill={DANGER}>
          ✗
        </T>
      ) : null}
      {note}
    </g>
  );
}

type Attempt = { label: string; mark: string; text: string; ok: boolean };

const ATTEMPTS: Attempt[] = [
  { label: 'ครั้ง 1', mark: '✗', text: 'temporary failure #1', ok: false },
  { label: 'ครั้ง 2', mark: '✗', text: 'temporary failure #2', ok: false },
  { label: 'ครั้ง 3', mark: '✓', text: 'value 42', ok: true },
];

/** The same three attempts, named by what they are: the first try and the two retries. */
const COUNTED: Attempt[] = [
  { label: 'ครั้งแรก', mark: '✗', text: 'temporary failure #1', ok: false },
  { label: 'ลองใหม่ 1', mark: '✗', text: 'temporary failure #2', ok: false },
  { label: 'ลองใหม่ 2', mark: '✓', text: 'value 42', ok: true },
];

export type RetryScene = 'fail' | 'retry' | 'counting' | 'swallow' | 'emails';

/** The station, the rule tag hung on it, and the attempts the slide needs. */
export function RetryLine({ scene = 'retry' }: { scene?: RetryScene }) {
  const failed = scene === 'fail';
  const tag = scene === 'counting' ? 'maxAttempts: 3' : 'retryPolicy';
  const station =
    scene === 'swallow'
      ? { stroke: OK, fill: OK, text: 'flaky' }
      : { stroke: failed ? DANGER : INK, fill: failed ? DANGER : undefined, text: 'flaky' };

  return (
    <svg
      className="rs-figure"
      viewBox={failed ? '0 0 460 210' : '0 0 460 310'}
      role="img"
      aria-label="กราฟ START ไปสถานี flaky แล้วไป END พร้อมกฎ retryPolicy และจำนวนครั้งที่ลอง"
      fontFamily="var(--rs-font)"
    >
      <Graph
        station={station}
        broken={failed}
        note={
          failed ? null : (
            <>
              <SketchLineToTag />
              <SketchRect
                seedKey="fl/tag"
                x={101}
                y={70}
                w={170}
                h={30}
                rounded
                stroke={ACCENT}
                strokeWidth={2}
                fill={ACCENT}
                fillOpacity={0.1}
              />
              <T x={186} y={85} size={16} mono fill={ACCENT} weight={600}>
                {tag}
              </T>
            </>
          )
        }
      />

      {failed ? (
        <g>
          <Row attempt={ATTEMPTS[0]} y={116} />
          <T x={56} y={186} anchor="start" size={16} fill={DANGER} weight={600}>
            ไม่มีครั้งที่ 2 — invoke จบด้วย error
          </T>
        </g>
      ) : null}

      {scene === 'swallow' ? (
        <g>
          <Row attempt={{ label: 'ครั้ง 1', mark: '✓', text: 'คืน value -1', ok: true }} y={116} />
          <T x={56} y={192} anchor="start" size={16} fill={DANGER} weight={600}>
            error ถูกกลืน ไม่มีครั้งที่ 2
          </T>
        </g>
      ) : null}

      {scene === 'retry' || scene === 'counting' || scene === 'emails'
        ? (scene === 'counting' ? COUNTED : ATTEMPTS).map((attempt, index) => (
            <Row key={attempt.label} attempt={attempt} y={116 + index * 42} />
          ))
        : null}

      {scene === 'emails' ? (
        <g>
          <T x={54} y={252} anchor="start" size={16} fill={DANGER} weight={600}>
            งานข้างเคียงเกิดซ้ำ:
          </T>
          {[1, 2, 3].map((n) => (
            <g key={n}>
              <SketchRect
                seedKey={`fl/mail/${n}`}
                x={48 + (n - 1) * 86}
                y={268}
                w={78}
                h={30}
                rounded
                stroke={DANGER}
                strokeWidth={1.6}
                fill={DANGER}
                fillOpacity={0.08}
              />
              <T x={87 + (n - 1) * 86} y={283} size={16} fill={DANGER} weight={600}>
                อีเมล {n}
              </T>
            </g>
          ))}
        </g>
      ) : null}
    </svg>
  );
}

/** The short line that hangs the rule tag off the station. */
function SketchLineToTag() {
  return <SketchLine seedKey="fl/hang" x1={186} y1={56} x2={186} y2={70} stroke={ACCENT} strokeWidth={1.6} />;
}

function Row({ attempt, y }: { attempt: Attempt; y: number }) {
  return (
    <g>
      <SketchRect
        seedKey={`fl/row/${attempt.label}`}
        x={40}
        y={y}
        w={380}
        h={34}
        rounded
        stroke={attempt.ok ? OK : INK}
        strokeWidth={attempt.ok ? 2 : 1.4}
      />
      <T x={56} y={y + 17} anchor="start" size={16} mono>
        {attempt.label}
      </T>
      <T x={190} y={y + 17} anchor="start" size={18} weight={700} fill={attempt.ok ? OK : DANGER}>
        {attempt.mark}
      </T>
      <T x={214} y={y + 17} anchor="start" size={16} mono fill={attempt.ok ? OK : INK}>
        {attempt.text}
      </T>
    </g>
  );
}

/** Two errors reach the same gate; the one it accepts is tried again, the other stops. */
export function ErrorGate() {
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 220"
      role="img"
      aria-label="error 503 ผ่านประตู retryOn แล้วได้ลองใหม่ ส่วน error 401 ถูกกันไว้ให้หยุด"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="gate/a" x={12} y={26} w={118} h={34} rounded stroke={INK} strokeWidth={1.6} />
      <T x={71} y={43} size={16} mono>
        error 503
      </T>
      <SketchRect seedKey="gate/b" x={12} y={110} w={118} h={34} rounded stroke={INK} strokeWidth={1.6} />
      <T x={71} y={127} size={16} mono>
        error 401
      </T>

      <SketchArrow seedKey="gate/in-a" x1={134} y1={43} x2={184} y2={43} stroke={MUTED} strokeWidth={1.6} />
      <SketchArrow seedKey="gate/in-b" x1={134} y1={127} x2={184} y2={127} stroke={MUTED} strokeWidth={1.6} />

      <SketchRect seedKey="gate/box" x={190} y={20} w={92} h={122} rounded stroke={ACCENT} strokeWidth={2.2} fill={ACCENT} fillOpacity={0.1} />
      <T x={236} y={81} size={16} mono fill={ACCENT} weight={600}>
        retryOn
      </T>

      <SketchArrow seedKey="gate/out-a" x1={286} y1={43} x2={336} y2={43} stroke={OK} strokeWidth={2} />
      <T x={390} y={43} anchor="middle" size={16} fill={OK} weight={600}>
        ลองใหม่
      </T>

      <SketchArrow seedKey="gate/out-b" x1={286} y1={127} x2={316} y2={127} stroke={DANGER} strokeWidth={2} />
      <T x={330} y={127} anchor="start" size={18} fill={DANGER} weight={700}>
        ✗
      </T>
      <T x={390} y={127} anchor="middle" size={16} fill={DANGER} weight={600}>
        หยุดทันที
      </T>
    </svg>
  );
}

/** The three durability modes as rows: how many of a run's three checkpoints each one leaves. */
export function ModeRows({ highlight }: { highlight?: 'exit' | 'async' | 'sync' }) {
  const rows: { mode: string; written: number; when: string; key: 'exit' | 'async' | 'sync' }[] = [
    { mode: 'exit', written: 1, when: 'เขียนครั้งเดียวตอนจบ', key: 'exit' },
    { mode: 'async', written: 3, when: 'เขียนระหว่างรัน ไม่รอ', key: 'async' },
    { mode: 'sync', written: 3, when: 'เขียนระหว่างรัน รอให้ครบตอนจบ', key: 'sync' },
  ];

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 296"
      role="img"
      aria-label="checkpoint ที่เขียนของแต่ละโหมด durability: exit หนึ่งใบ async และ sync สามใบ"
      fontFamily="var(--rs-font)"
    >
      <T x={24} y={12} anchor="start" size={16} fill={MUTED}>
        checkpoint ที่เขียน
      </T>
      {rows.map((row, index) => {
        const y = 46 + index * 84;
        const lit = highlight === row.key;
        return (
          <g key={row.key}>
            {lit ? <SketchRect seedKey={`mode/frame/${row.key}`} x={12} y={y - 12} w={436} h={78} rounded stroke={ACCENT} strokeWidth={2.2} /> : null}
            <T x={24} y={y + 16} anchor="start" size={18} mono weight={600}>
              {row.mode}
            </T>
            {[0, 1, 2].map((slot) => {
              const on = slot >= 3 - row.written;
              return (
                <SketchRect
                  key={slot}
                  seedKey={`mode/card/${row.key}/${slot}`}
                  x={112 + slot * 60}
                  y={y}
                  w={52}
                  h={32}
                  rounded
                  stroke={on ? PRIMARY : NEUTRAL}
                  strokeWidth={on ? 1.8 : 1.4}
                  fill={on ? PRIMARY : undefined}
                  fillOpacity={0.14}
                  dashed={!on}
                />
              );
            })}
            <T x={300} y={y + 16} anchor="start" size={18} fill={lit ? ACCENT : INK} weight={600}>
              {row.written} ใบ
            </T>
            <T x={24} y={y + 50} anchor="start" size={16} fill={MUTED}>
              {row.when}
            </T>
          </g>
        );
      })}
    </svg>
  );
}

/** The two waits of the lesson: each bar as long as its milliseconds, both from the policy's numbers. */
export function WaitBars({ waits }: { waits: { label: string; ms: number }[] }) {
  const MS = 6;
  const width = (ms: number) => ms * MS;
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 150"
      role="img"
      aria-label={waits.map((wait) => `${wait.label} ${wait.ms} มิลลิวินาที`).join(', ')}
      fontFamily="var(--rs-font)"
    >
      {waits.map((wait, index) => {
        const y = 20 + index * 66;
        return (
          <g key={wait.label}>
            <T x={12} y={y + 13} anchor="start" size={16} fill={INK}>
              {wait.label}
            </T>
            <SketchRect
              seedKey={`wait/bar/${index}`}
              x={150}
              y={y}
              w={width(wait.ms)}
              h={26}
              stroke={ACCENT}
              strokeWidth={1.8}
              fill={ACCENT}
              fillOpacity={0.16}
            />
            <T x={150 + width(wait.ms) + 12} y={y + 13} anchor="start" size={16} mono fill={MUTED}>
              {wait.ms} ms
            </T>
          </g>
        );
      })}
    </svg>
  );
}

/** Two ways of counting to two: the retries of Part 24 against the attempts here. */
export function CountRows() {
  const rows = [
    { field: 'maxRetries 2', boxes: 3, count: '3 ครั้ง', y: 34 },
    { field: 'maxAttempts 2', boxes: 2, count: '2 ครั้ง', y: 104 },
  ];
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 150"
      role="img"
      aria-label="maxRetries 2 นับได้ 3 ครั้ง ส่วน maxAttempts 2 นับได้ 2 ครั้ง"
      fontFamily="var(--rs-font)"
    >
      {rows.map((row) => (
        <g key={row.field}>
          <T x={12} y={row.y + 13} anchor="start" size={16} mono>
            {row.field}
          </T>
          {Array.from({ length: row.boxes }, (_, index) => (
            <SketchRect
              key={index}
              seedKey={`count/${row.field}/${index}`}
              x={170 + index * 40}
              y={row.y}
              w={32}
              h={26}
              rounded
              stroke={PRIMARY}
              strokeWidth={1.6}
              fill={PRIMARY}
              fillOpacity={0.14}
            />
          ))}
          <T x={306} y={row.y + 13} anchor="start" size={16} fill={MUTED}>
            {row.count}
          </T>
        </g>
      ))}
    </svg>
  );
}

/** durability has a place to write only when the graph was compiled with a checkpointer. */
export function NoDrawer() {
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 110"
      role="img"
      aria-label="durability ชี้ไปที่ที่เขียน แต่ไม่มี checkpointer จึงไม่มีอะไรให้เขียน"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="no/a" x={12} y={20} w={160} h={36} rounded stroke={ACCENT} strokeWidth={2} fill={ACCENT} fillOpacity={0.1} />
      <T x={92} y={38} size={16} mono fill={ACCENT} weight={600}>
        durability
      </T>
      <SketchArrow seedKey="no/arrow" x1={178} y1={38} x2={236} y2={38} stroke={ACCENT} strokeWidth={1.8} dashed />
      <T x={246} y={38} size={18} weight={700} fill={DANGER}>
        ✗
      </T>
      <SketchRect seedKey="no/b" x={276} y={8} w={172} h={60} rounded stroke={DANGER} strokeWidth={1.8} dashed />
      <T x={362} y={38} size={16} fill={DANGER}>
        ไม่มี checkpointer
      </T>
    </svg>
  );
}
