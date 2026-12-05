// Part 52's drawings: one station that can retry its own failed work, and the drawer
// whose write timing is the durability option.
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

export type FaultStep = 'stop' | 'retry' | 'swallow' | 'side-effect';
export type FaultMark = 'retry' | 'count' | 'timeline' | 'gate';

const ACCENT = roleColour('accent');
const DANGER = roleColour('danger');
const OK = roleColour('success');
const SECONDARY = roleColour('secondary');

function Station({ bad, lit }: { bad: boolean; lit: boolean }) {
  return (
    <g>
      <SketchRect
        seedKey="fl/station"
        x={96}
        y={8}
        w={180}
        h={48}
        rounded
        stroke={bad ? DANGER : lit ? ACCENT : INK}
        strokeWidth={bad ? 2.8 : 1.8}
        fill={bad ? DANGER : lit ? ACCENT : undefined}
        fillOpacity={bad ? 0.1 : undefined}
      />
      <T x={186} y={32} size={18} mono weight={600} fill={bad ? DANGER : INK}>
        flaky
      </T>
    </g>
  );
}

function Graph({ bad, lit }: { bad: boolean; lit: boolean }) {
  return (
    <g>
      <T x={10} y={32} size={16} mono fill={MUTED} anchor="start">
        START
      </T>
      <SketchArrow seedKey="fl/in" x1={64} y1={32} x2={90} y2={32} stroke={MUTED} strokeWidth={1.6} />
      <Station bad={bad} lit={lit} />
      <SketchArrow seedKey="fl/out" x1={280} y1={32} x2={312} y2={32} stroke={MUTED} strokeWidth={1.6} />
      <T x={328} y={32} size={16} mono fill={MUTED}>
        END
      </T>
    </g>
  );
}

function Policy({ gate, maxAttempts }: { gate?: boolean; maxAttempts: number }) {
  return (
    <g>
      <SketchRect
        seedKey="fl/policy"
        x={96}
        y={72}
        w={300}
        h={58}
        rounded
        stroke={gate ? ACCENT : INK}
        strokeWidth={gate ? 2.4 : 1.4}
        fill={gate ? ACCENT : undefined}
        fillOpacity={gate ? 0.1 : undefined}
      />
      <T x={110} y={90} anchor="start" size={16} weight={600}>
        retryPolicy
      </T>
      <T x={110} y={116} anchor="start" size={16} mono fill={gate ? ACCENT : INK}>
        {gate ? 'retryOn' : `maxAttempts ${maxAttempts} · 20 → 40 ms`}
      </T>
    </g>
  );
}

/** START → flaky → END, the policy under the station, and only the attempts the slide needs. */
export function FaultLine({
  step = 'retry',
  highlight,
  danger = false,
  count = 3,
}: {
  step?: FaultStep;
  highlight?: FaultMark;
  danger?: boolean;
  /** How many attempts the picture shows (the maxAttempts slide shows two). */
  count?: number;
}) {
  const bad = danger || step === 'stop' || step === 'swallow';
  const lit = highlight === 'retry';
  const allAttempts = [
    { n: 1, mark: '✗', text: 'พังชั่วคราว #1', tail: '20 ms', bad: true },
    { n: 2, mark: '✗', text: 'พังชั่วคราว #2', tail: '40 ms', bad: true },
    { n: 3, mark: '✓', text: 'value 42', tail: '', bad: false },
  ];
  const attempts =
    step === 'stop'
      ? []
      : step === 'swallow'
        ? [{ n: 1, mark: '✗', text: 'error ถูกกลืน', tail: 'value -1', bad: true }]
        : allAttempts.slice(0, count);

  return (
    <svg className="rs-figure" viewBox="0 0 460 300" role="img" aria-label="กราฟ START ไปสถานี flaky แล้วไป END พร้อมกฎ retryPolicy และจำนวนครั้งที่ลอง" fontFamily="var(--rs-font)">
      <Graph bad={bad} lit={lit} />

      {step === 'retry' ? <Policy gate={highlight === 'gate'} maxAttempts={count} /> : null}
      {step === 'side-effect' ? (
        <T x={186} y={80} size={16} fill={MUTED}>
          retryPolicy
        </T>
      ) : null}

      {step === 'stop' ? (
        <g>
          <T x={96} y={92} anchor="start" size={18} fill={DANGER} weight={700}>
            invoke หยุด
          </T>
          <SketchRect seedKey="fl/drawer" x={286} y={82} w={150} h={112} rounded stroke={MUTED} strokeWidth={1.6} />
          <T x={300} y={110} anchor="start" size={16} fill={MUTED}>
            ลิ้นชัก
          </T>
          <SketchRect seedKey="fl/card" x={302} y={128} w={118} h={40} rounded stroke={MUTED} strokeWidth={1.4} dashed />
          <T x={361} y={148} size={16} mono fill={MUTED}>
            ใบเริ่ม
          </T>
        </g>
      ) : null}

      {attempts.map((row, index) => {
        const y = 140 + index * 38;
        const last = index === attempts.length - 1;
        const rowLit = highlight === 'retry' && last && step === 'retry';
        const countLit = highlight === 'count' && index === 0;
        return (
          <g key={row.n}>
            <SketchRect
              seedKey={`fl/row/${row.n}`}
              x={54}
              y={y}
              w={352}
              h={34}
              rounded
              stroke={rowLit ? ACCENT : row.mark === '✓' ? OK : bad ? DANGER : INK}
              strokeWidth={rowLit || countLit ? 2.2 : 1.3}
              fill={rowLit ? ACCENT : undefined}
              fillOpacity={rowLit ? 0.12 : undefined}
            />
            <T x={70} y={y + 17} anchor="start" size={16} mono weight={countLit ? 700 : 500} fill={countLit ? ACCENT : INK}>
              ครั้ง {row.n}
            </T>
            <T x={142} y={y + 17} anchor="start" size={18} fill={row.bad ? DANGER : OK} weight={700}>
              {row.mark}
            </T>
            <T x={166} y={y + 17} anchor="start" size={16} mono fill={row.bad ? INK : OK}>
              {row.text}
            </T>
            {row.tail ? (
              <T x={392} y={y + 17} anchor="end" size={16} mono fill={highlight === 'timeline' ? ACCENT : MUTED}>
                {row.tail}
              </T>
            ) : null}
          </g>
        );
      })}

      {step === 'side-effect' ? (
        <g>
          <T x={54} y={278} anchor="start" size={16} fill={DANGER} weight={600}>
            งานข้างเคียงซ้ำ:
          </T>
          {[1, 2, 3].map((n) => (
            <g key={n}>
              <SketchRect seedKey={`fl/mail/${n}`} x={196 + (n - 1) * 86} y={262} w={78} h={30} rounded stroke={DANGER} strokeWidth={1.6} fill={DANGER} fillOpacity={0.08} />
              <T x={235 + (n - 1) * 86} y={277} size={16} fill={DANGER} weight={600}>
                อีเมล {n}
              </T>
            </g>
          ))}
        </g>
      ) : null}

    </svg>
  );
}

export type DurabilityStep = 'three' | 'exit' | 'async' | 'sync' | 'none';
export type DurabilityMark = 'option' | 'end' | 'write' | 'wait';

const SLOT_Y = [156, 196, 236];
const SLOT_LABEL = ['ใบเริ่ม', 'ก่อนสถานี', 'ใบจบ'];

/** The graph's drawer: which checkpoint copies are written, and when, for each durability mode. */
export function DurabilityDesk({
  step = 'three',
  highlight,
  danger = false,
}: {
  step?: DurabilityStep;
  highlight?: DurabilityMark;
  danger?: boolean;
}) {
  const bad = danger || step === 'none';
  const count = step === 'exit' ? 1 : step === 'none' ? 0 : 3;
  const filled = (index: number) => (step === 'exit' ? index === 2 : step === 'none' ? false : true);
  const modeText: Record<'exit' | 'async' | 'sync', [string, string]> = {
    exit: ['exit', 'จดครั้งเดียวตอนจบ'],
    async: ['async', 'จดระหว่างก้าว (ค่าเริ่มต้น)'],
    sync: ['sync', 'รอจดก่อนจบ run'],
  };

  return (
    <svg className="rs-figure" viewBox="0 0 460 300" role="img" aria-label="กราฟและลิ้นชักที่จด checkpoint ตามจังหวะของ durability" fontFamily="var(--rs-font)">
      <T x={10} y={30} size={16} mono fill={MUTED} anchor="start">
        START
      </T>
      <SketchArrow seedKey="dd/in" x1={64} y1={30} x2={92} y2={30} stroke={MUTED} strokeWidth={1.6} />
      <SketchRect
        seedKey="dd/step"
        x={96}
        y={6}
        w={126}
        h={48}
        rounded
        stroke={bad ? DANGER : INK}
        strokeWidth={bad ? 2.6 : 1.6}
        fill={bad ? DANGER : undefined}
        fillOpacity={bad ? 0.09 : undefined}
      />
      <T x={159} y={30} size={18} mono weight={600}>
        step
      </T>
      <SketchArrow seedKey="dd/out" x1={224} y1={30} x2={244} y2={30} stroke={MUTED} strokeWidth={1.6} />
      <T x={286} y={30} size={16} mono fill={MUTED} anchor="end">
        END
      </T>

      {highlight === 'option' ? (
        <g>
          <SketchRect seedKey="dd/opt" x={300} y={64} w={140} h={36} rounded stroke={ACCENT} strokeWidth={2.2} fill={ACCENT} fillOpacity={0.1} />
          <T x={370} y={82} size={16} mono fill={ACCENT} weight={600}>
            durability
          </T>
        </g>
      ) : null}

      {step !== 'none' ? (
        <g>
          <SketchRect seedKey="dd/drawer" x={18} y={112} w={200} h={170} rounded stroke={bad ? DANGER : INK} strokeWidth={bad ? 2.4 : 1.8} />
          <T x={32} y={132} anchor="start" size={16} weight={600} fill={bad ? DANGER : INK}>
            ลิ้นชัก
          </T>
          {SLOT_Y.map((y, index) => {
            const on = filled(index);
            const slotLit =
              (highlight === 'end' && index === 2) ||
              (highlight === 'write' && index === 0) ||
              (highlight === 'wait' && index === 2);
            return (
              <g key={y}>
                <SketchRect
                  seedKey={`dd/slot/${index}`}
                  x={32}
                  y={y}
                  w={172}
                  h={32}
                  rounded
                  stroke={on ? (slotLit ? ACCENT : INK) : MUTED}
                  strokeWidth={slotLit ? 2.4 : 1.4}
                  fill={slotLit ? ACCENT : on ? OK : undefined}
                  fillOpacity={slotLit ? 0.12 : on ? 0.08 : undefined}
                  dashed={!on}
                />
                <T x={46} y={y + 16} anchor="start" size={16} fill={on ? (slotLit ? ACCENT : INK) : MUTED} weight={slotLit ? 600 : undefined}>
                  {SLOT_LABEL[index]}
                </T>
              </g>
            );
          })}
        </g>
      ) : (
        <g>
          <SketchRect seedKey="dd/no-drawer" x={60} y={112} w={340} h={154} rounded stroke={DANGER} strokeWidth={2.4} dashed />
          <T x={230} y={172} size={18} fill={DANGER} weight={600}>
            ไม่มีลิ้นชัก
          </T>
          <T x={230} y={202} size={16} fill={DANGER}>
            durability ไม่มีที่เขียน
          </T>
        </g>
      )}

      {step === 'three' ? (
        <g>
          <SketchRect seedKey="dd/modes" x={236} y={112} w={206} h={170} rounded stroke={INK} strokeWidth={1.4} />
          <T x={250} y={132} anchor="start" size={16} weight={600}>
            3 จังหวะจด
          </T>
          <T x={250} y={162} anchor="start" size={16} mono>
            exit
          </T>
          <T x={428} y={162} anchor="end" size={16}>
            ตอนจบ
          </T>
          <T x={250} y={196} anchor="start" size={16} mono>
            async
          </T>
          <T x={428} y={196} anchor="end" size={16}>
            ระหว่างก้าว
          </T>
          <T x={250} y={230} anchor="start" size={16} mono>
            sync
          </T>
          <T x={428} y={230} anchor="end" size={16}>
            รอก่อนจบ
          </T>
          <T x={339} y={262} size={16} fill={SECONDARY}>
            ค่าเริ่มต้น: async
          </T>
        </g>
      ) : null}

      {step === 'exit' || step === 'async' || step === 'sync' ? (
        <g>
          <SketchRect seedKey="dd/mode" x={236} y={112} w={206} h={140} rounded stroke={bad ? DANGER : INK} strokeWidth={1.6} />
          <T x={250} y={136} anchor="start" size={18} weight={600} fill={bad ? DANGER : INK}>
            {modeText[step][0]}
          </T>
          <T x={250} y={166} anchor="start" size={16}>
            {modeText[step][1]}
          </T>
          <T x={250} y={202} anchor="start" size={16} fill={SECONDARY}>
            checkpoint ที่เหลือ
          </T>
          <T x={250} y={228} anchor="start" size={20} mono weight={700} fill={count === 1 ? ACCENT : OK}>
            {count} ใบ
          </T>
        </g>
      ) : null}

      {step === 'exit' ? (
        <SketchArrow seedKey="dd/exit-arrow" x1={232} y1={252} x2={204} y2={252} stroke={ACCENT} strokeWidth={2} />
      ) : null}
      {step === 'async' ? (
        <SketchArrow seedKey="dd/async-arrow" x1={232} y1={60} x2={204} y2={156} stroke={ACCENT} strokeWidth={2} />
      ) : null}
      {step === 'sync' ? (
        <SketchArrow seedKey="dd/sync-arrow" x1={232} y1={252} x2={204} y2={252} stroke={ACCENT} strokeWidth={2.4} />
      ) : null}
    </svg>
  );
}
