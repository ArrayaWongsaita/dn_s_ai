// Part 66's drawings: the QC sheet of cases (ใบตรวจ), one row opened into its parts,
// the loop that walks every row, and the exit-code sign that the shell reads.
import type { ReactNode } from 'react';
import { SketchArrow, SketchEllipse, SketchLine, SketchPath, SketchRect, roleColour } from '../components';

const INK = '#2b2b2b';
const MUTED = '#646464';
const WHITE = '#fff';

/** A tick drawn as two strokes: readable at any size, and the same on every box. */
function Tick({ x, y, colour }: { x: number; y: number; colour: string }) {
  return <SketchPath seedKey={`tick/${x}/${y}`} d={`M${x} ${y} l5 6 l8 -12`} stroke={colour} strokeWidth={2.4} />;
}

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

/** The five cases, short enough to read in a drawing: the same words in every picture of the Part. */
const NAMES = ['2 + 3 = 5', '10 / 2 = 5', 'หารด้วย 0', 'ยอดติดลบ', 'ยอด 120'];

/* ------------------------------------------------------------------ */

export type SheetStep = 'forgot' | 'named' | 'grouped';

/** The QC sheet: five rows, each a case. `forgot` is the by-hand week; `grouped` marks the two things it checks. */
export function Sheet({ step }: { step: SheetStep }) {
  const accent = roleColour('accent');
  const primary = roleColour('primary');
  const ok = roleColour('success');
  const muted = roleColour('neutral');
  const grouped = step === 'grouped';
  const byHand = step === 'forgot';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 440 320"
      role="img"
      aria-label="ใบตรวจห้าแถว: สองแถวแรกเป็น calculate, สองแถวหลังเป็น expenseInputSchema"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="q/sheet" x={8} y={10} w={424} h={300} rounded stroke={INK} strokeWidth={2.2} />
      <SketchRect seedKey="q/sheet/clip" x={194} y={3} w={52} h={16} rounded stroke={INK} strokeWidth={1.6} fill={muted} />
      <T x={26} y={44} anchor="start" size={19} weight={700}>
        ใบตรวจ
      </T>
      <T x={414} y={44} anchor="end" size={17} fill={muted}>
        {byHand ? 'ลองแล้ว 3 / 5' : '5 แถว'}
      </T>
      <SketchLine seedKey="q/sheet/rule" x1={24} y1={60} x2={416} y2={60} stroke={INK} strokeWidth={1.4} />

      {NAMES.map((name, index) => {
        const y = 64 + index * 43;
        const ticked = byHand && index < 3;
        const missed = byHand && index >= 3;
        const tint = grouped ? (index < 3 ? primary : accent) : undefined;
        return (
          <g key={name}>
            <SketchRect
              seedKey={`q/sheet/row/${index}`}
              x={24}
              y={y}
              w={392}
              h={38}
              rounded
              stroke={missed ? muted : INK}
              strokeWidth={ticked ? 2.2 : missed ? 1.2 : 1.5}
              fill={tint}
              roughness={missed ? 0.4 : undefined}
            />
            <T x={42} y={y + 19} anchor="start" size={16} fill={muted} mono>
              {index + 1}
            </T>
            <T x={66} y={y + 19} anchor="start" size={17} fill={missed ? muted : INK}>
              {name}
            </T>
            <SketchRect
              seedKey={`q/sheet/box/${index}`}
              x={386}
              y={y + 9}
              w={20}
              h={20}
              rounded
              stroke={ticked ? ok : muted}
              strokeWidth={ticked ? 1.8 : 1.2}
              fill={ticked ? ok : undefined}
              roughness={ticked ? undefined : 0.4}
            />
            {ticked ? <Tick x={391} y={y + 20} colour={ok} /> : null}
            {missed ? (
              <T x={396} y={y + 19} size={16} weight={700} fill={muted}>
                ?
              </T>
            ) : null}
          </g>
        );
      })}

      {grouped ? (
        <>
          <SketchRect seedKey="q/sheet/legend/a" x={26} y={288} w={14} h={14} rounded stroke={primary} strokeWidth={1.6} fill={primary} />
          <T x={48} y={295} anchor="start" size={16}>
            calculate ×3
          </T>
          <SketchRect seedKey="q/sheet/legend/b" x={196} y={288} w={14} h={14} rounded stroke={accent} strokeWidth={1.6} fill={accent} />
          <T x={218} y={295} anchor="start" size={16}>
            expenseInputSchema ×2
          </T>
        </>
      ) : null}
    </svg>
  );
}

/* ------------------------------------------------------------------ */

export type CasePart = 'name' | 'run' | 'assert';

/** One row of the sheet, opened up: its name, and the function (`run`) that calls the code and asserts. */
export function CaseRow({ lit }: { lit?: CasePart }) {
  const accent = roleColour('accent');
  const ok = roleColour('success');
  const stroke = (part: CasePart) => (lit === part ? accent : INK);
  const weight = (part: CasePart) => (lit === part ? 2.8 : 1.8);
  const fill = (part: CasePart) => (lit === part ? accent : undefined);

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 440 320"
      role="img"
      aria-label="หนึ่ง case: name คือ 2 + 3 = 5, run เรียก calculate แล้วให้ assert ตัดสิน"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="c/frame" x={8} y={10} w={424} h={300} rounded stroke={INK} strokeWidth={2} />
      <T x={24} y={34} anchor="start" size={17} mono fill={MUTED}>
        case
      </T>

      <SketchRect seedKey="c/name" x={20} y={48} w={400} h={44} rounded stroke={stroke('name')} strokeWidth={weight('name')} fill={fill('name')} />
      <T x={36} y={70} anchor="start" size={16} mono fill={MUTED}>
        name
      </T>
      <T x={116} y={70} anchor="start" size={19} weight={600}>
        2 + 3 = 5
      </T>

      <SketchRect seedKey="c/run" x={20} y={104} w={400} h={184} rounded stroke={stroke('run')} strokeWidth={weight('run')} fill={fill('run')} />
      <T x={36} y={128} anchor="start" size={16} mono fill={MUTED}>
        run
      </T>
      <SketchRect seedKey="c/calc" x={52} y={144} w={336} h={40} rounded stroke={INK} strokeWidth={1.6} />
      <T x={220} y={164} size={17} mono>
        calculate
      </T>
      <SketchArrow seedKey="c/arrow/1" x1={220} y1={188} x2={220} y2={202} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="c/assert" x={52} y={198} w={336} h={40} rounded stroke={stroke('assert')} strokeWidth={weight('assert')} fill={fill('assert')} />
      <T x={220} y={218} size={17} mono>
        assert
      </T>
      <SketchArrow seedKey="c/arrow/2" x1={220} y1={242} x2={220} y2={256} stroke={INK} strokeWidth={1.8} />
      <T x={220} y={272} size={20} weight={700} fill={ok}>
        ✓
      </T>
    </svg>
  );
}

/* ------------------------------------------------------------------ */

export type LoopStep = 'plain' | 'walk' | 'caught' | 'stopped';

/** The runner: one loop over the five rows; `caught` keeps going after a failure, `stopped` does not. */
export function Loop({ step }: { step: LoopStep }) {
  const accent = roleColour('accent');
  const ok = roleColour('success');
  const danger = roleColour('danger');
  const muted = roleColour('neutral');
  const byHand = step === 'stopped';
  const caught = step === 'caught';
  const walking = step === 'walk';

  const rowY = (index: number) => 38 + index * 52;
  const marker = (index: number) => {
    if (walking) return index < 3 ? '✓' : null;
    if (caught) return index === 0 ? '✗' : '✓';
    if (byHand) return index === 0 ? '✗' : null;
    return null;
  };

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 440 320"
      role="img"
      aria-label="runner: ลูปเดียวเดินห้า case ไล่ทีละแถว"
      fontFamily="var(--rs-font)"
    >
      <T x={60} y={22} anchor="start" size={17} mono fill={MUTED}>
        for...of
      </T>
      <SketchArrow seedKey="q/loop/rail" x1={34} y1={288} x2={34} y2={32} stroke={INK} strokeWidth={1.8} />

      {NAMES.map((name, index) => {
        const y = rowY(index);
        const dim = byHand && index > 0;
        const current = walking && index === 3;
        const mark = marker(index);
        return (
          <g key={name}>
            <SketchLine seedKey={`q/loop/stub/${index}`} x1={34} y1={y + 21} x2={52} y2={y + 21} stroke={INK} strokeWidth={1.4} />
            <SketchRect
              seedKey={`q/loop/row/${index}`}
              x={52}
              y={y}
              w={248}
              h={42}
              rounded
              stroke={current ? accent : dim ? muted : INK}
              strokeWidth={current ? 2.8 : dim ? 1.2 : 1.6}
              fill={current ? accent : undefined}
              roughness={dim ? 0.4 : undefined}
            />
            <T x={70} y={y + 21} anchor="start" size={16} mono fill={muted}>
              {index + 1}
            </T>
            <T x={92} y={y + 21} anchor="start" size={17} fill={dim ? muted : INK}>
              {name}
            </T>
            {mark ? (
              <T x={330} y={y + 21} size={19} weight={700} fill={mark === '✗' ? danger : ok}>
                {mark}
              </T>
            ) : null}
          </g>
        );
      })}

      {caught || byHand ? (
        <>
          <SketchLine seedKey="q/loop/catch" x1={342} y1={rowY(0) + 21} x2={356} y2={rowY(0) + 21} stroke={caught ? ok : danger} strokeWidth={1.4} roughness={0.4} />
          <T x={362} y={rowY(0) + 21} anchor="start" size={17} weight={600} fill={caught ? ok : danger}>
            {caught ? 'catch' : 'throw'}
          </T>
        </>
      ) : null}
    </svg>
  );
}

/* ------------------------------------------------------------------ */

export type SignStep = 'text' | 'one' | 'cut' | 'green';

/** The two audiences of one run: the words on the screen, and the number the shell reads. */
export function Sign({ step }: { step: SignStep }) {
  const ok = roleColour('success');
  const danger = roleColour('danger');
  const muted = roleColour('neutral');
  const unset = step === 'text';
  const cut = step === 'cut';
  const green = step === 'green';
  const number = green ? '0' : '1';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 440 320"
      role="img"
      aria-label="ผลบนจอเป็นข้อความ PASS/FAIL และ 4/5 passed, อีกด้านคือ exit code ที่ shell อ่าน"
      fontFamily="var(--rs-font)"
    >
      {/* the screen */}
      <SketchRect seedKey="sign/screen" x={8} y={24} w={238} h={276} rounded stroke={INK} strokeWidth={2} />
      <T x={24} y={48} anchor="start" size={18} weight={700}>
        จอ
      </T>
      <T x={24} y={84} anchor="start" size={16} mono fill={danger}>
        FAIL 2 + 3 = 5
      </T>
      <T x={24} y={110} anchor="start" size={16} mono fill={ok}>
        PASS 10 / 2 = 5
      </T>
      <T x={24} y={136} anchor="start" size={16} mono fill={ok}>
        PASS หารด้วย 0
      </T>
      {cut ? (
        <>
          <SketchLine seedKey="sign/tear" x1={24} y1={180} x2={230} y2={180} stroke={danger} strokeWidth={2} dashed />
          <T x={127} y={210} size={17} mono weight={600} fill={danger}>
            process.exit
          </T>
        </>
      ) : (
        <>
          <T x={24} y={162} anchor="start" size={16} mono fill={ok}>
            PASS ยอดติดลบ
          </T>
          <T x={24} y={204} anchor="start" size={17} weight={600}>
            4/5 passed
          </T>
        </>
      )}

      {/* the shell */}
      <SketchRect seedKey="sign/shell" x={258} y={24} w={174} h={276} rounded stroke={unset ? muted : INK} strokeWidth={unset ? 1.2 : 2} roughness={unset ? 0.4 : undefined} />
      <T x={274} y={48} anchor="start" size={18} weight={700}>
        shell
      </T>
      <SketchEllipse
        seedKey="sign/sign"
        cx={345}
        cy={128}
        w={92}
        h={92}
        stroke={unset ? muted : green ? ok : danger}
        strokeWidth={2.4}
        fill={unset ? undefined : green ? ok : danger}
        fillStyle={unset ? undefined : 'solid'}
        roughness={unset ? 0.4 : undefined}
      />
      <T x={345} y={128} size={34} weight={700} fill={unset ? muted : WHITE}>
        {unset ? '?' : number}
      </T>
      <T x={345} y={196} size={17} fill={muted}>
        exit code
      </T>
      {unset ? null : (
        <T x={345} y={238} size={22} weight={700} fill={green ? ok : danger}>
          {green ? '✓' : '✗'}
        </T>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Shared with Part 67: the sheet it cannot stamp, and a stack of steps. */

export type QCStep = 'manual' | 'board' | 'five' | 'one' | 'stamp' | 'runner' | 'fail' | 'score' | 'stopped' | 'exit' | 'green';
export type QCHighlight = 'rows' | 'name' | 'run' | 'equal' | 'sign';

const QC_ROWS = ['2 + 3 = 5', '10 / 2 = 5', 'หารด้วย 0 → error', 'ยอดลบ → ปฏิเสธ', 'ยอด 120 → รับ'];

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
  const width = 360;
  const BOX = 44;
  const GAP = 18;
  const height = 20 + steps.length * BOX + (steps.length - 1) * GAP;
  const accent = roleColour('accent');
  return (
    <svg className="rs-figure" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={steps.join(' → ')} fontFamily="var(--rs-font)">
      {steps.map((step, index) => {
        const y = 12 + index * (BOX + GAP);
        const isLit = highlight === index;
        return (
          <g key={step}>
            <SketchRect
              seedKey={`q/stack/${index}`}
              x={30}
              y={y}
              w={width - 60}
              h={BOX}
              rounded
              stroke={isLit ? accent : INK}
              strokeWidth={isLit ? 2.8 : 1.6}
              fill={isLit ? accent : undefined}
            />
            <T x={width / 2} y={y + BOX / 2} size={18} weight={isLit ? 600 : undefined}>
              {step}
            </T>
            {index < steps.length - 1 ? (
              <SketchArrow seedKey={`q/stack/a/${index}`} x1={width / 2} y1={y + BOX + 3} x2={width / 2} y2={y + BOX + GAP - 3} stroke={INK} strokeWidth={1.8} />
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
          <SketchRect seedKey="q/sheet" x={BOARD_X} y={BOARD_Y} w={BOARD_W} h={BOARD_H} rounded stroke={INK} strokeWidth={2.2} />
          <SketchRect seedKey="q/clip" x={126} y={10} w={66} h={18} rounded stroke={INK} strokeWidth={1.6} fill={muted} />
          <T x={BOARD_X + BOARD_W / 2} y={50} size={18} weight={700}>
            ใบตรวจก่อนเปิดร้าน
          </T>
          <SketchLine seedKey="q/rule" x1={32} y1={64} x2={286} y2={64} stroke={INK} strokeWidth={1.4} />
          {QC_ROWS.map((row, i) => {
            const y = ROW_Y + i * ROW_GAP;
            const bad = rowBad(i);
            const dim = step === 'stopped' && i > 0;
            const good = (checked && !bad) || allGreen;
            const lit = (highlight === 'rows' && step === 'board' && i === 0) || (highlight === 'name' && i === 0) || (highlight === 'run' && i === 0);
            const stroke = bad ? danger : lit ? accent : dim ? muted : INK;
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
                  <T x={ROW_X + ROW_W - 17} y={y + 17} size={18} fill={WHITE} weight={700}>
                    ✗
                  </T>
                ) : good ? (
                  <T x={ROW_X + ROW_W - 17} y={y + 17} size={18} fill={WHITE} weight={700}>
                    ✓
                  </T>
                ) : null}
              </g>
            );
          })}

          {step === 'board' ? (
            <T x={BOARD_X + BOARD_W / 2} y={298} size={18} fill={muted}>
              ยังไม่ได้ตรวจ
            </T>
          ) : null}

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
              <T x={362} y={154} size={24} fill={WHITE} weight={700}>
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
