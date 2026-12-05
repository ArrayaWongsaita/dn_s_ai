// Part 67's drawings: the open-ended answer that assert cannot stamp, the
// judge's desk (question, answer, evidence, rubric, score, pass line), and the
// trust board (judge vs human, kitchen, calibration table).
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

/** Part 66 ended on assert; two good open answers are not equal strings. */
export function EvalGap({ step = 'open' }: { step?: 'open' }) {
  const danger = roleColour('danger');
  const ok = roleColour('success');
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 480 330"
      role="img"
      aria-label="คำตอบดีสองใบใช้คำต่างกัน จึงไม่ผ่าน assert.equal"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="eg/a" x={18} y={34} w={198} h={124} rounded stroke={INK} strokeWidth={1.8} />
      <T x={30} y={54} anchor="start" fill={MUTED}>
        คำตอบ A
      </T>
      <T x={30} y={82} anchor="start" size={17}>
        embedding คือ
      </T>
      <T x={30} y={108} anchor="start" size={17}>
        ชุดตัวเลขที่แทน
      </T>
      <T x={30} y={134} anchor="start" size={17}>
        ความหมาย
      </T>

      <SketchRect seedKey="eg/b" x={18} y={172} w={198} h={124} rounded stroke={INK} strokeWidth={1.8} />
      <T x={30} y={192} anchor="start" fill={MUTED}>
        คำตอบ B
      </T>
      <T x={30} y={220} anchor="start" size={17}>
        embedding คือ
      </T>
      <T x={30} y={246} anchor="start" size={17}>
        เวกเตอร์ของตัวเลข
      </T>
      <T x={30} y={272} anchor="start" size={17}>
        ที่เก็บความหมาย
      </T>

      <SketchArrow seedKey="eg/a-to" x1={220} y1={90} x2={246} y2={112} stroke={MUTED} strokeWidth={1.6} />
      <SketchArrow seedKey="eg/b-to" x1={220} y1={228} x2={246} y2={204} stroke={MUTED} strokeWidth={1.6} />

      <SketchRect
        seedKey="eg/assert"
        x={250}
        y={70}
        w={210}
        h={176}
        rounded
        dashed
        stroke={danger}
        strokeWidth={2.4}
      />
      <T x={355} y={96} size={18} mono weight={700} fill={danger}>
        assert.equal(A, B)
      </T>
      <T x={355} y={128} size={17}>
        ข้อความไม่เหมือนกัน
      </T>
      <T x={355} y={174} size={40} weight={700} fill={danger}>
        ✗
      </T>
      <T x={355} y={218} size={17} fill={ok}>
        ทั้งคู่ตอบถูก
      </T>
    </svg>
  );
}

export type JudgeStep =
  | 'flow'
  | 'rubric'
  | 'inputs'
  | 'verdict'
  | 'gate'
  | 'missing'
  | 'vague'
  | 'missingQuestion'
  | 'missingEvidence';
export type JudgeMark = 'judge' | 'rubric' | 'slip' | 'card' | 'gate' | 'slots';

export function JudgeDesk({ step, highlight }: { step: JudgeStep; highlight?: JudgeMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const muted = roleColour('neutral');

  const lit = (mark: JudgeMark) => highlight === mark;
  const wrong = step === 'vague' || step === 'missingQuestion' || step === 'missingEvidence';
  const missing = step === 'missing';
  const vague = step === 'vague';
  const questionMissing = step === 'missingQuestion' || missing;
  const evidenceMissing = step === 'missingEvidence' || missing;
  const guessing = highlight === 'slots' && missing;
  const answer = step === 'missingQuestion' ? '5' : '4';
  const score = missing ? '?' : vague ? '3/4' : wrong ? '5' : '4';
  const pass = missing ? '?' : 'PASS';

  const rubricStroke = vague ? danger : lit('rubric') ? accent : INK;
  const rubricFill = lit('rubric') ? accent : undefined;
  const inputStroke = lit('slip') ? accent : INK;
  const inputFill = lit('slip') ? accent : undefined;

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 480 330"
      role="img"
      aria-label="นักชิมอ่านใบสั่ง คำตอบ หลักฐาน และใบเกณฑ์ แล้วให้คะแนนกับเหตุผล ก่อนเทียบเส้นผ่าน"
      fontFamily="var(--rs-font)"
    >
      {/* the four inputs, stacked left */}
      <SketchRect
        seedKey="jd/question"
        x={18}
        y={28}
        w={168}
        h={52}
        rounded
        stroke={questionMissing ? danger : inputStroke}
        strokeWidth={questionMissing || lit('slip') ? 2.6 : 1.6}
        fill={questionMissing ? danger : inputFill}
        dashed={questionMissing}
      />
      <T x={30} y={46} anchor="start" fill={questionMissing ? danger : MUTED}>
        ใบสั่ง
      </T>
      <T x={102} y={64} size={questionMissing ? 22 : 17} fill={questionMissing ? danger : INK} weight={questionMissing ? 700 : undefined}>
        {questionMissing ? '?' : '2 + 2 = ?'}
      </T>

      <SketchRect
        seedKey="jd/answer"
        x={18}
        y={90}
        w={168}
        h={52}
        rounded
        stroke={inputStroke}
        strokeWidth={lit('slip') ? 2.6 : 1.6}
        fill={inputFill}
      />
      <T x={30} y={108} anchor="start" fill={MUTED}>
        คำตอบ
      </T>
      {step === 'missingEvidence' ? (
        <>
          <SketchRect seedKey="jd/answer/30" x={32} y={118} w={66} h={20} rounded stroke={INK} strokeWidth={1.2} />
          <T x={65} y={128} size={17} fill={INK}>
            30 วัน
          </T>
          <SketchRect seedKey="jd/answer/7" x={104} y={118} w={66} h={20} rounded stroke={INK} strokeWidth={1.2} />
          <T x={137} y={128} size={17} fill={INK}>
            7 วัน
          </T>
        </>
      ) : (
        <T x={102} y={126} size={22}>
          {answer}
        </T>
      )}

      <SketchRect
        seedKey="jd/evidence"
        x={18}
        y={150}
        w={168}
        h={50}
        rounded
        stroke={evidenceMissing ? danger : INK}
        strokeWidth={evidenceMissing ? 2.6 : 1.4}
        fill={evidenceMissing ? danger : undefined}
        dashed={evidenceMissing}
      />
      <T x={30} y={166} anchor="start" fill={evidenceMissing ? danger : MUTED}>
        หลักฐาน
      </T>
      <T x={102} y={188} size={evidenceMissing ? 20 : 15} fill={evidenceMissing ? danger : MUTED} weight={evidenceMissing ? 700 : undefined}>
        {evidenceMissing ? '?' : 'นโยบาย / สูตร'}
      </T>

      <SketchRect
        seedKey="jd/rubric"
        x={18}
        y={206}
        w={168}
        h={96}
        rounded
        stroke={rubricStroke}
        strokeWidth={vague || lit('rubric') ? 2.6 : 1.6}
        fill={rubricFill}
        dashed={vague}
      />
      <T x={30} y={224} anchor="start" fill={vague ? danger : MUTED}>
        ใบเกณฑ์
      </T>
      <T x={30} y={242} anchor="start" size={17}>
        5 = ถูกต้องครบ
      </T>
      <T x={30} y={264} anchor="start" size={17} fill={vague ? danger : INK}>
        {vague ? '4 = ?' : '3 = ถูกบางส่วน'}
      </T>
      <T x={30} y={286} anchor="start" size={17} fill={vague ? danger : INK}>
        {vague ? '3 = ?' : '1 = ผิด'}
      </T>

      {/* the inputs feed the judge through one line */}
      <SketchLine seedKey="jd/bracket" x1={194} y1={44} x2={194} y2={300} stroke={guessing ? danger : muted} strokeWidth={guessing ? 2.4 : 1.6} />
      <SketchLine seedKey="jd/tick/q" x1={186} y1={54} x2={194} y2={54} stroke={muted} strokeWidth={1.4} />
      <SketchLine seedKey="jd/tick/a" x1={186} y1={116} x2={194} y2={116} stroke={muted} strokeWidth={1.4} />
      <SketchLine seedKey="jd/tick/e" x1={186} y1={175} x2={194} y2={175} stroke={muted} strokeWidth={1.4} />
      <SketchLine seedKey="jd/tick/r" x1={186} y1={254} x2={194} y2={254} stroke={muted} strokeWidth={1.4} />
      <SketchArrow seedKey="jd/to-judge" x1={194} y1={170} x2={204} y2={170} stroke={guessing ? danger : INK} strokeWidth={guessing ? 2.4 : 1.8} />

      {/* the judge */}
      <SketchRect
        seedKey="jd/judge"
        x={206}
        y={92}
        w={104}
        h={128}
        rounded
        stroke={lit('judge') ? accent : INK}
        strokeWidth={lit('judge') ? 2.8 : 2}
        fill={lit('judge') ? accent : undefined}
      />
      <T x={258} y={132} size={20} weight={700}>
        นักชิม
      </T>
      <T x={258} y={160} size={17} fill={MUTED} mono>
        judge
      </T>
      <T x={258} y={192} size={17} fill={guessing ? danger : MUTED} weight={guessing ? 700 : undefined}>
        {guessing ? 'เดา' : 'ให้คะแนน'}
      </T>

      {/* the verdict card */}
      <SketchArrow seedKey="jd/to-card" x1={310} y1={120} x2={338} y2={108} stroke={INK} strokeWidth={1.8} />
      <SketchRect
        seedKey="jd/card"
        x={340}
        y={56}
        w={124}
        h={104}
        rounded
        stroke={wrong || missing || lit('card') ? (wrong || missing ? danger : accent) : INK}
        strokeWidth={wrong || missing || lit('card') ? 2.8 : 1.8}
        fill={lit('card') ? accent : undefined}
      />
      <T x={352} y={74} anchor="start" size={15} fill={wrong || missing ? danger : MUTED}>
        ผลจาก judge
      </T>
      <T x={352} y={102} anchor="start" fill={wrong || missing ? danger : MUTED} mono>
        score
      </T>
      <T x={vague ? 430 : 422} y={102} size={vague ? 24 : 28} weight={700} fill={wrong || missing ? danger : INK}>
        {score}
      </T>
      <T x={352} y={130} anchor="start" fill={MUTED} mono>
        reason
      </T>
      <T x={352} y={148} anchor="start" size={17} fill={MUTED}>
        …
      </T>

      {/* the pass line is ours */}
      <SketchArrow seedKey="jd/to-gate" x1={402} y1={160} x2={402} y2={176} stroke={INK} strokeWidth={1.8} />
      <SketchRect
        seedKey="jd/gate"
        x={340}
        y={178}
        w={124}
        h={108}
        rounded
        stroke={wrong || missing || lit('gate') ? (wrong || missing ? danger : accent) : INK}
        strokeWidth={wrong || missing || lit('gate') ? 2.8 : 1.8}
        fill={lit('gate') ? accent : undefined}
      />
      <T x={352} y={198} anchor="start" fill={MUTED}>
        เส้นผ่าน
      </T>
      <T x={402} y={226} size={18} mono weight={700} fill={wrong || missing ? danger : INK}>
        &gt;= 4
      </T>
      <T x={402} y={258} size={20} weight={700} fill={wrong || missing ? danger : ok}>
        {pass}
      </T>
    </svg>
  );
}

export type TrustStep = 'all' | 'opinion' | 'anchors' | 'separate' | 'calibrate' | 'self' | 'uncalibrated';

export function TrustBoard({ step }: { step: TrustStep }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const muted = roleColour('neutral');
  const rubric = step === 'anchors';
  const sameKitchen = step === 'all' || step === 'self';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 480 330"
      role="img"
      aria-label="คะแนนของ judge เทียบคะแนนคน ครัวที่มา และตาราง false pass"
      fontFamily="var(--rs-font)"
    >
      {/* judge card, or the rubric sheet that defines its levels */}
      <SketchRect
        seedKey="tb/judge"
        x={18}
        y={24}
        w={214}
        h={112}
        rounded
        stroke={rubric ? accent : step === 'opinion' ? accent : INK}
        strokeWidth={rubric || step === 'opinion' ? 2.6 : 1.8}
        fill={rubric ? accent : undefined}
      />
      {rubric ? (
        <>
          <T x={30} y={44} anchor="start" fill={accent} weight={600}>
            ใบเกณฑ์
          </T>
          <T x={30} y={72} anchor="start" size={17}>
            5 = ถูกต้องครบ
          </T>
          <T x={30} y={96} anchor="start" size={17}>
            3 = ถูกบางส่วน
          </T>
          <T x={30} y={120} anchor="start" size={17}>
            1 = ผิด
          </T>
        </>
      ) : (
        <>
          <T x={30} y={44} anchor="start" fill={MUTED} mono>
            judge
          </T>
          <T x={82} y={86} size={34} weight={700} fill={ok}>
            5
          </T>
          <T x={150} y={86} size={20} fill={ok} weight={600}>
            ผ่าน
          </T>
          <T x={150} y={110} size={17} fill={MUTED}>
            ให้คะแนน
          </T>
        </>
      )}

      {/* the human label */}
      <SketchRect
        seedKey="tb/human"
        x={248}
        y={24}
        w={214}
        h={112}
        rounded
        stroke={step === 'opinion' ? danger : INK}
        strokeWidth={step === 'opinion' ? 2.6 : 1.8}
      />
      <T x={260} y={44} anchor="start" fill={MUTED}>
        คน
      </T>
      <T x={355} y={86} size={26} weight={700} fill={danger}>
        ไม่ผ่าน
      </T>
      <T x={355} y={110} size={17} fill={MUTED}>
        คำตอบผิด
      </T>

      {step === 'opinion' ? (
        <T x={240} y={80} size={26} fill={danger} weight={700}>
          ≠
        </T>
      ) : null}

      {/* the kitchen */}
      <SketchRect seedKey="tb/kitchen" x={18} y={152} w={214} h={154} rounded stroke={step === 'separate' ? accent : step === 'self' ? danger : INK} strokeWidth={step === 'separate' || step === 'self' ? 2.4 : 1.8} />
      <T x={30} y={170} anchor="start" fill={step === 'self' ? danger : MUTED}>
        ครัว
      </T>
      <T
        x={210}
        y={170}
        anchor="end"
        size={17}
        fill={step === 'self' || step === 'all' ? danger : step === 'separate' ? ok : MUTED}
        weight={step === 'self' || step === 'all' || step === 'separate' ? 600 : undefined}
      >
        {step === 'self' ? 'เข้าข้างตัวเอง' : step === 'all' ? 'ครัวเดียวกัน?' : step === 'separate' ? '✓ แยกกัน' : 'แยกกัน'}
      </T>
      {sameKitchen ? (
        <>
          <SketchRect seedKey="tb/kitchen/one" x={30} y={190} w={190} h={76} rounded dashed={step === 'self'} stroke={step === 'self' ? danger : INK} strokeWidth={step === 'self' ? 2.4 : 1.6} />
          <T x={125} y={216} size={18} weight={600}>
            ครัวเดียว
          </T>
          <T x={125} y={244} size={17} fill={step === 'self' ? danger : MUTED}>
            ผู้ตอบ + judge
          </T>
        </>
      ) : (
        <>
          <SketchRect seedKey="tb/kitchen/a" x={30} y={190} w={190} h={48} rounded stroke={INK} strokeWidth={1.4} />
          <T x={125} y={214} size={17}>
            ครัวผู้ตอบ
          </T>
          <SketchRect seedKey="tb/kitchen/b" x={30} y={244} w={190} h={48} rounded stroke={INK} strokeWidth={1.4} />
          <T x={125} y={268} size={17}>
            ครัว judge
          </T>
        </>
      )}

      {/* the calibration table */}
      <SketchRect
        seedKey="tb/table"
        x={248}
        y={152}
        w={214}
        h={154}
        rounded
        stroke={step === 'uncalibrated' ? danger : step === 'calibrate' ? accent : INK}
        strokeWidth={step === 'uncalibrated' || step === 'calibrate' ? 2.4 : 1.8}
        dashed={step === 'uncalibrated'}
      />
      <T x={260} y={170} anchor="start" fill={step === 'uncalibrated' ? danger : MUTED}>
        เทียบกับคน
      </T>
      <T x={300} y={194} size={17} fill={MUTED}>
        คน
      </T>
      <T x={360} y={194} size={17}>
        ผ่าน
      </T>
      <T x={428} y={194} size={17}>
        ไม่ผ่าน
      </T>
      <T x={260} y={218} anchor="start" size={17}>
        J ผ่าน
      </T>
      <T x={260} y={246} anchor="start" size={17}>
        J ไม่ผ่าน
      </T>
      {step === 'uncalibrated' ? (
        <>
          <T x={360} y={218} size={20} fill={danger} weight={700}>
            ?
          </T>
          <T x={428} y={218} size={20} fill={danger} weight={700}>
            ?
          </T>
          <T x={360} y={246} size={20} fill={danger} weight={700}>
            ?
          </T>
          <T x={428} y={246} size={20} fill={danger} weight={700}>
            ?
          </T>
          <T x={260} y={286} anchor="start" size={17} fill={danger} weight={600}>
            ยังไม่เคยเทียบ
          </T>
        </>
      ) : (
        <>
          <T x={360} y={218} size={17}>
            0
          </T>
          <T x={428} y={218} size={17} fill={danger} weight={700}>
            FP
          </T>
          <T x={360} y={246} size={17}>
            FN
          </T>
          <T x={428} y={246} size={17}>
            0
          </T>
          <T x={260} y={268} anchor="start" size={17} fill={MUTED} mono>
            J = judge
          </T>
          <T x={260} y={292} anchor="start" size={17} fill={danger} weight={600}>
            FP = ผ่านผิด
          </T>
        </>
      )}
    </svg>
  );
}
