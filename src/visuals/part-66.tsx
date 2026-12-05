// Part 66's drawing: the kitchen's pre-service QC sheet (ใบตรวจ), one case
// enlarged, the runner's loop, and the exit-code lamp the shell reads.
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchRect, roleColour } from '../components';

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
      fontFamily={mono ? 'var(--rs-mono, monospace)' : undefined}
    >
      {children}
    </text>
  );
}

export type QCStep =
  | 'manual'
  | 'board'
  | 'five'
  | 'one'
  | 'stamp'
  | 'runner'
  | 'fail'
  | 'score'
  | 'stopped'
  | 'exit'
  | 'green';
export type QCHighlight = 'rows' | 'name' | 'run' | 'equal' | 'sign';

const ROWS = ['2 + 3 = 5', '10 / 2 = 5', 'หารด้วย 0 → error', 'ยอดลบ → ปฏิเสธ', 'ยอด 120 → รับ'];

const BOARD_X = 16;
const BOARD_Y = 20;
const BOARD_W = 286;
const BOARD_H = 292;
const ROW_X = 30;
const ROW_W = 258;
const ROW_H = 34;
const ROW_Y = 74;
const ROW_GAP = 40;

export function Stack({ steps, highlight }: { steps: string[]; highlight?: number }) {
  const W = 360;
  const BOX = 44;
  const GAP = 18;
  const H = 20 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <svg
      className="rs-figure"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={steps.join(' → ')}
      fontFamily="var(--rs-font)"
    >
      {steps.map((step, index) => {
        const y = 12 + index * (BOX + GAP);
        const lit = highlight === index;
        return (
          <g key={step}>
            <SketchRect
              seedKey={`q/stack/${index}`}
              x={30}
              y={y}
              w={W - 60}
              h={BOX}
              rounded
              stroke={lit ? accent : INK}
              strokeWidth={lit ? 2.8 : 1.6}
              fill={lit ? accent : undefined}
            />
            <T x={W / 2} y={y + BOX / 2} size={18} weight={lit ? 600 : undefined}>
              {step}
            </T>
            {index < steps.length - 1 ? (
              <SketchArrow
                seedKey={`q/stack/a/${index}`}
                x1={W / 2}
                y1={y + BOX + 3}
                x2={W / 2}
                y2={y + BOX + GAP - 3}
                stroke={INK}
                strokeWidth={1.8}
              />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
}

export function QCBoard({ step, highlight }: { step: QCStep; highlight?: QCHighlight }) {
  const accent = roleColour('accent');
  const ok = roleColour('success');
  const danger = roleColour('danger');
  const muted = roleColour('neutral');
  const showNames = step !== 'manual' && (step !== 'board' || highlight === 'rows');
  const checked = step === 'fail' || step === 'score' || step === 'exit' || step === 'green';
  const allGreen = step === 'exit';
  const rowBad = (i: number) => (step === 'fail' || step === 'score' || step === 'stopped' || step === 'green') && i === 0;
  const sign = step === 'exit' || step === 'green';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 480 330"
      role="img"
      aria-label="ใบตรวจคุณภาพก่อนเปิดร้าน พร้อมช่องชื่อ วิธีตรวจ และผล pass/fail"
      fontFamily="var(--rs-font)"
    >
      {step === 'manual' ? (
        <>
          <SketchRect seedKey="q/manual/term" x={18} y={48} w={262} h={176} rounded stroke={INK} strokeWidth={2} />
          <SketchRect seedKey="q/manual/bar" x={18} y={48} w={262} h={28} rounded stroke={INK} strokeWidth={1.6} fill={muted} />
          <T x={32} y={62} size={18} anchor="start" mono weight={700}>
            terminal
          </T>
          <T x={32} y={100} size={18} anchor="start" mono>
            $ tsx eval-harness.ts
          </T>
          <T x={32} y={130} size={18} anchor="start" mono fill={ok}>
            PASS 2 + 3 = 5
          </T>
          <T x={32} y={158} size={18} anchor="start" mono fill={ok}>
            PASS 10 / 2 = 5
          </T>
          <T x={32} y={186} size={18} anchor="start" mono fill={MUTED}>
            …
          </T>
          <T x={145} y={252} size={18}>
            รันมือทีละครั้ง
          </T>
          <SketchRect seedKey="q/manual/note" x={302} y={76} w={158} h={146} rounded stroke={accent} strokeWidth={2.2} fill={accent} />
          <T x={381} y={102} size={18} weight={700}>
            อย่าลืมลอง
          </T>
          <T x={381} y={136} size={18}>
            + และ /
          </T>
          <T x={381} y={164} size={18}>
            หารด้วย 0
          </T>
          <T x={381} y={192} size={18}>
            ยอดลบ/ปกติ
          </T>
          <SketchArrow seedKey="q/manual/arrow" x1={298} y1={150} x2={276} y2={150} stroke={MUTED} strokeWidth={1.6} dashed />
        </>
      ) : (
        <>
          {/* the sheet */}
          <SketchRect seedKey="q/sheet" x={BOARD_X} y={BOARD_Y} w={BOARD_W} h={BOARD_H} rounded stroke={INK} strokeWidth={2.2} />
          <SketchRect seedKey="q/clip" x={126} y={10} w={66} h={18} rounded stroke={INK} strokeWidth={1.6} fill={muted} />
          <T x={BOARD_X + BOARD_W / 2} y={50} size={18} weight={700}>
            ใบตรวจก่อนเปิดร้าน
          </T>
          <SketchLine seedKey="q/rule" x1={32} y1={64} x2={286} y2={64} stroke={INK} strokeWidth={1.4} />
          {ROWS.map((row, i) => {
            const y = ROW_Y + i * ROW_GAP;
            const bad = rowBad(i);
            const dim = step === 'stopped' && i > 0;
            const good = (checked && !bad) || allGreen;
            const lit =
              (highlight === 'rows' && step === 'board' && i === 0) ||
              (highlight === 'name' && i === 0) ||
              (highlight === 'run' && i === 0);
            const stroke = bad ? danger : lit ? accent : dim ? MUTED : INK;
            return (
              <g key={row}>
                <SketchRect
                  seedKey={`q/row/${i}`}
                  x={ROW_X}
                  y={y}
                  w={ROW_W}
                  h={ROW_H}
                  rounded
                  stroke={stroke}
                  strokeWidth={bad || lit ? 2.6 : 1.4}
                  fill={bad ? danger : lit ? accent : undefined}
                  dashed={step === 'board' || dim}
                />
                <T x={ROW_X + 20} y={y + ROW_H / 2} size={18} fill={dim ? MUTED : INK} mono>
                  {i + 1}.
                </T>
                {showNames && (step !== 'board' || i === 0) ? (
                  <T x={ROW_X + 50} y={y + ROW_H / 2} size={18} anchor="start" fill={bad ? danger : dim ? MUTED : INK}>
                    {row}
                  </T>
                ) : null}
                <SketchRect
                  seedKey={`q/box/${i}`}
                  x={ROW_X + ROW_W - 26}
                  y={y + 8}
                  w={18}
                  h={18}
                  rounded
                  stroke={bad ? danger : good ? ok : dim ? MUTED : INK}
                  strokeWidth={1.6}
                  fill={bad ? danger : good ? ok : undefined}
                />
                {bad ? (
                  <T x={ROW_X + ROW_W - 17} y={y + 17} size={18} fill="#fff" weight={700}>
                    ✗
                  </T>
                ) : good ? (
                  <T x={ROW_X + ROW_W - 17} y={y + 17} size={18} fill="#fff" weight={700}>
                    ✓
                  </T>
                ) : null}
              </g>
            );
          })}

          {/* a small counter / summary line under the rows */}
          {step === 'board' ? (
            <T x={BOARD_X + BOARD_W / 2} y={298} size={18} fill={MUTED}>
              ยังไม่ได้ตรวจ
            </T>
          ) : null}

          {/* the right side changes with the step */}
          {(step === 'one' || step === 'stamp') && (
            <>
              <SketchRect seedKey="q/case" x={318} y={70} w={148} h={214} rounded stroke={INK} strokeWidth={2} />
              <T x={392} y={94} size={18} mono weight={700}>
                case
              </T>
              <SketchLine seedKey="q/case/rule" x1={330} y1={108} x2={454} y2={108} stroke={INK} strokeWidth={1.4} />
              <SketchRect
                seedKey="q/case/name-bg"
                x={326}
                y={116}
                w={132}
                h={62}
                rounded
                stroke={highlight === 'name' ? accent : 'none'}
                strokeWidth={highlight === 'name' ? 2.4 : 0}
                fill={highlight === 'name' ? accent : 'none'}
              />
              <T x={334} y={130} size={18} anchor="start" mono fill={MUTED}>
                name
              </T>
              <T x={334} y={156} size={18} anchor="start" weight={600}>
                2 + 3 = 5
              </T>
              <SketchRect
                seedKey="q/case/run-bg"
                x={326}
                y={182}
                w={132}
                h={62}
                rounded
                stroke={highlight === 'run' ? accent : 'none'}
                strokeWidth={highlight === 'run' ? 2.4 : 0}
                fill={highlight === 'run' ? accent : 'none'}
              />
              <T x={334} y={196} size={18} anchor="start" mono fill={MUTED}>
                run
              </T>
              <T x={334} y={222} size={18} anchor="start">
                calculate
              </T>
              {step === 'stamp' ? (
                <>
                  <SketchRect
                    seedKey="q/case/assert-bg"
                    x={326}
                    y={244}
                    w={132}
                    h={28}
                    rounded
                    stroke={highlight === 'equal' ? accent : 'none'}
                    strokeWidth={highlight === 'equal' ? 2.4 : 0}
                    fill={highlight === 'equal' ? accent : 'none'}
                  />
                  <T x={334} y={258} size={18} anchor="start" mono fill={MUTED}>
                    assert ✓
                  </T>
                </>
              ) : null}
            </>
          )}

          {(step === 'runner' || step === 'fail' || step === 'stopped') && (
            <>
              <SketchLine seedKey="q/loop/top" x1={302} y1={80} x2={330} y2={80} stroke={step === 'stopped' ? danger : accent} strokeWidth={2} />
              <SketchLine seedKey="q/loop/bottom" x1={302} y1={278} x2={330} y2={278} stroke={step === 'stopped' ? danger : accent} strokeWidth={2} />
              {step === 'stopped' ? (
                <>
                  <SketchLine seedKey="q/loop/stop-a" x1={330} y1={278} x2={330} y2={170} stroke={danger} strokeWidth={2} dashed />
                  <SketchLine seedKey="q/loop/stop-b" x1={330} y1={140} x2={330} y2={80} stroke={danger} strokeWidth={2} dashed />
                  <T x={330} y={156} size={20} fill={danger} weight={700}>
                    ✗
                  </T>
                  <T x={396} y={176} size={18} fill={danger} weight={600}>
                    หยุด
                  </T>
                </>
              ) : (
                <>
                  <SketchArrow seedKey="q/loop/up" x1={330} y1={278} x2={330} y2={80} stroke={accent} strokeWidth={2} />
                  <T x={398} y={176} size={18} fill={accent} weight={600}>
                    {step === 'fail' ? 'ไปต่อ' : 'วนทุก case'}
                  </T>
                </>
              )}
            </>
          )}

          {step === 'score' ? (
            <T x={396} y={176} size={30} fill={danger} weight={700}>
              4/5
            </T>
          ) : null}

          {sign && (
            <>
              <SketchRect
                seedKey="q/sign"
                x={322}
                y={84}
                w={140}
                h={172}
                rounded
                stroke={step === 'green' && highlight === 'sign' ? danger : highlight === 'sign' ? accent : INK}
                strokeWidth={highlight === 'sign' ? 3 : 2}
              />
              <T x={392} y={108} size={18} weight={700}>
                ป้ายผล
              </T>
              <SketchEllipse seedKey="q/sign/0" cx={362} cy={154} w={48} h={48} stroke={step === 'green' ? danger : ok} strokeWidth={step === 'green' ? 3 : 2} fill={ok} />
              <SketchEllipse seedKey="q/sign/1" cx={426} cy={154} w={48} h={48} stroke={danger} strokeWidth={2} />
              <T x={362} y={154} size={24} fill="#fff" weight={700}>
                0
              </T>
              <T x={426} y={154} size={24} fill={danger} weight={700}>
                1
              </T>
              <T x={362} y={192} size={18} fill={ok} weight={600}>
                ผ่าน
              </T>
              <T x={426} y={192} size={18} fill={danger} weight={600}>
                ไม่ผ่าน
              </T>
              {step === 'green' ? (
                <T x={392} y={226} size={18} fill={danger} weight={700}>
                  ป้ายยังเขียว
                </T>
              ) : (
                <T x={392} y={226} size={18} fill={MUTED}>
                  shell อ่านค่านี้
                </T>
              )}
            </>
          )}
        </>
      )}
    </svg>
  );
}
