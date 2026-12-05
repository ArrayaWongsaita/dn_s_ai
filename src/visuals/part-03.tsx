// Part 3's drawing: the answer as a compartment tray (JSON), its blueprint (schema), the checker (zod) and the mould (strict).
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';

function T(props: { x: number; y: number; children: ReactNode; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; weight?: number; mono?: boolean }) {
  const { x, y, children, size = 18, fill = INK, anchor = 'middle', weight, mono } = props;
  return (
    <text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fontSize={size} fill={fill} fontWeight={weight} fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}>
      {children}
    </text>
  );
}

type Field = 'name' | 'age' | 'grade' | 'subjects';
const FIELDS: { id: Field; value: string; type: string; x: number; y: number }[] = [
  { id: 'name', value: 'สมชาย', type: 'string', x: 30, y: 60 },
  { id: 'age', value: '16', type: 'int', x: 172, y: 60 },
  { id: 'grade', value: '3.75', type: '0 ถึง 4', x: 30, y: 166 },
  { id: 'subjects', value: '[คณิต, …]', type: 'string[]', x: 172, y: 166 },
];
const CW = 134;
const CH = 96;

export type TrayStep = 'free' | 'tray' | 'schema' | 'check' | 'mold';
export type TrayMark = Field | 'types' | 'format' | 'checker' | 'edges';

export function Tray({
  step,
  highlight,
  fails = false,
  empty = false,
  fences = false,
  checker = false,
}: {
  step: TrayStep;
  highlight?: TrayMark;
  /** Every compartment wrong: the checker rejects them all. */
  fails?: boolean;
  /** The tray came back empty: {}. */
  empty?: boolean;
  /** The answer is wrapped in ```json fences. */
  fences?: boolean;
  /** Show the checker beside the mould. */
  checker?: boolean;
}) {
  const danger = roleColour('danger');
  const accent = roleColour('accent');
  const ok = roleColour('success');
  const showChecker = step === 'check' || (step === 'mold' && checker);
  const mold = step === 'mold';
  return (
    <svg className="rs-figure" viewBox="0 0 480 300" role="img" aria-label="คำตอบเป็นถาดหลุมสี่ช่อง name age grade subjects" fontFamily="var(--rs-font)">
      {step === 'free' ? (
        <>
          <SketchEllipse seedKey="t/plate" cx={150} cy={150} w={270} h={190} stroke={fences ? danger : INK} strokeWidth={fences ? 2.6 : 1.8} />
          <T x={150} y={124}>สมชาย อายุ 16 ปี</T>
          <T x={150} y={156}>เกรด 3.75 เรียนคณิต</T>
          <T x={150} y={188}>วิทยาศาสตร์ และ…</T>
          {fences ? (
            <>
              <T x={150} y={38} mono fill={danger} weight={700}>
                ```json
              </T>
              <T x={150} y={268} mono fill={danger} weight={700}>
                ```
              </T>
            </>
          ) : (
            <>
              <SketchArrow seedKey="t/ask" x1={300} y1={150} x2={340} y2={150} stroke={MUTED} strokeWidth={1.6} dashed />
              <SketchRect seedKey="t/code" x={344} y={116} w={124} h={68} rounded stroke={INK} strokeWidth={1.6} />
              <T x={406} y={150}>อายุ ?</T>
            </>
          )}
        </>
      ) : (
        <>
          {/* the tray (or the mould) */}
          <SketchRect
            seedKey="t/tray"
            x={18}
            y={48}
            w={300}
            h={226}
            rounded
            stroke={mold && highlight === 'edges' ? accent : empty ? danger : INK}
            strokeWidth={mold ? 3.2 : 2}
            dashed={mold}
          />
          <T x={30} y={30} anchor="start" mono weight={700} fill={mold ? accent : INK}>
            {mold ? 'แม่พิมพ์ (schema)' : step === 'schema' ? 'แบบถาด (schema)' : 'student'}
          </T>
          {highlight === 'format' ? (
            <g>
              <SketchRect seedKey="t/format" x={196} y={14} w={122} h={30} rounded stroke={accent} strokeWidth={2.6} fill={accent} />
              <T x={257} y={29} size={17} mono weight={600}>
                json_object
              </T>
            </g>
          ) : null}
          {empty ? (
            <T x={168} y={161} size={22} mono fill={danger} weight={700}>
              {'{ }'}
            </T>
          ) : (
            FIELDS.map((field) => {
              const lit = highlight === field.id || (highlight === 'types' && step === 'schema');
              const bad = fails;
              const stroke = bad ? danger : lit ? accent : INK;
              const text = step === 'schema' || mold ? field.type : field.value;
              return (
                <g key={field.id}>
                  <SketchRect
                    seedKey={`t/cell/${field.id}`}
                    x={field.x}
                    y={field.y}
                    w={CW}
                    h={CH}
                    rounded
                    stroke={stroke}
                    strokeWidth={lit || bad ? 2.8 : 1.6}
                    fill={lit ? accent : bad ? danger : undefined}
                    dashed={bad}
                  />
                  <T x={field.x + CW / 2} y={field.y + 30} mono size={17} weight={700} fill={bad ? danger : INK}>
                    {bad ? `${field.id} ?` : field.id}
                  </T>
                  {bad ? null : (
                    <T x={field.x + CW / 2} y={field.y + 64} size={17} mono={step === 'schema' || mold} fill={step === 'schema' || mold ? roleColour('secondary') : INK}>
                      {text}
                    </T>
                  )}
                </g>
              );
            })
          )}

          {step === 'tray' ? (
            <>
              <SketchArrow seedKey="t/pick" x1={306} y1={100} x2={344} y2={130} stroke={accent} strokeWidth={2.4} />
              <SketchRect seedKey="t/use" x={348} y={118} w={120} h={60} rounded stroke={INK} strokeWidth={1.6} />
              <T x={408} y={148} mono size={17}>
                .age → 16
              </T>
            </>
          ) : null}

          {showChecker ? (
            <>
              <SketchArrow seedKey="t/to-check" x1={322} y1={160} x2={352} y2={160} stroke={INK} strokeWidth={1.8} />
              <SketchRect
                seedKey="t/checker"
                x={356}
                y={110}
                w={112}
                h={100}
                rounded
                stroke={highlight === 'checker' ? accent : fails || empty ? danger : INK}
                strokeWidth={highlight === 'checker' || fails || empty ? 2.8 : 1.8}
                fill={highlight === 'checker' ? accent : undefined}
              />
              <T x={412} y={140} weight={600}>
                zod ตรวจ
              </T>
              <T x={412} y={178} size={24} weight={700} fill={fails || empty ? danger : ok}>
                {fails || empty ? '✗' : '✓'}
              </T>
            </>
          ) : null}

          {mold && !checker ? (
            <>
              <SketchRect seedKey="t/slip" x={352} y={112} w={116} h={76} rounded stroke={INK} strokeWidth={1.6} />
              <T x={410} y={136} size={17}>
                ใบสั่ง
              </T>
              <T x={410} y={166} size={17} fill={accent} weight={600}>
                + schema
              </T>
              <SketchArrow seedKey="t/slip-to" x1={348} y1={150} x2={324} y2={150} stroke={accent} strokeWidth={2.4} />
            </>
          ) : null}
        </>
      )}
    </svg>
  );
}

/** Steps stacked top to bottom (a row of four is too small on a phone), each joined to the next by an arrow down. */
export function Stack({ steps, highlight, mono = false }: { steps: string[]; highlight?: number; mono?: boolean }) {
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
            <T x={W / 2} y={y + BOX / 2} mono={mono} weight={lit ? 600 : undefined}>
              {step}
            </T>
            {index < steps.length - 1 ? (
              <SketchArrow seedKey={`st/a/${index}`} x1={W / 2} y1={y + BOX + 3} x2={W / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.8} />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}
