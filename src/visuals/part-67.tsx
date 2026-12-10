// Part 67's drawings: the open answer that assert cannot stamp, the judge's
// desk (question, answer, evidence, rubric, verdict, pass line), the score as
// an opinion beside a person's, the rubric with defined levels, two kitchens,
// and the calibration table.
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
export function EvalGap() {
  const danger = roleColour('danger');
  const ok = roleColour('success');
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="คำตอบดีสองใบใช้คำต่างกัน จึงไม่ผ่าน assert.equal"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="eg/a" x={16} y={28} w={194} h={118} rounded stroke={INK} strokeWidth={1.8} />
      <T x={28} y={48} anchor="start" fill={MUTED} size={16}>
        คำตอบ A
      </T>
      <T x={28} y={78} anchor="start">
        embedding คือ
      </T>
      <T x={28} y={104} anchor="start">
        ชุดตัวเลขที่แทน
      </T>
      <T x={28} y={130} anchor="start">
        ความหมาย
      </T>

      <SketchRect seedKey="eg/b" x={16} y={164} w={194} h={118} rounded stroke={INK} strokeWidth={1.8} />
      <T x={28} y={184} anchor="start" fill={MUTED} size={16}>
        คำตอบ B
      </T>
      <T x={28} y={214} anchor="start">
        embedding คือ
      </T>
      <T x={28} y={240} anchor="start">
        เวกเตอร์ของตัวเลข
      </T>
      <T x={28} y={266} anchor="start">
        ที่เก็บความหมาย
      </T>

      <SketchArrow seedKey="eg/a-to" x1={210} y1={88} x2={234} y2={108} stroke={MUTED} strokeWidth={1.6} />
      <SketchArrow seedKey="eg/b-to" x1={210} y1={224} x2={234} y2={204} stroke={MUTED} strokeWidth={1.6} />

      <SketchRect seedKey="eg/assert" x={236} y={70} w={208} h={172} rounded stroke={danger} strokeWidth={2.4} />
      <T x={340} y={96} size={16} mono weight={700} fill={danger}>
        assert.equal(A, B)
      </T>
      <T x={340} y={128} size={17}>
        ข้อความไม่เท่ากัน
      </T>
      <T x={340} y={172} size={40} weight={700} fill={danger}>
        ✗
      </T>
      <T x={340} y={212} size={17} fill={ok}>
        ทั้งคู่ตอบถูก
      </T>
    </svg>
  );
}

export type JudgeStep = 'flow' | 'rubric' | 'inputs' | 'gate' | 'missing' | 'vague' | 'missingQuestion' | 'missingEvidence';
export type JudgeMark = 'judge' | 'rubric' | 'inputs' | 'gate';

/**
 * The judge's desk, built up a piece at a time: question, answer, judge and
 * verdict first; then the rubric; then the pass line. The error states turn one
 * of the inputs into a missing slot, so the picture shows what the judge lacks.
 */
export function JudgeDesk({ step, highlight }: { step: JudgeStep; highlight?: JudgeMark }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');

  const lit = (mark: JudgeMark) => highlight === mark;
  const showRubric = step !== 'flow';
  const showEvidence = step === 'missing' || step === 'missingEvidence';
  const showGate = step === 'gate' || step === 'vague' || step === 'missingQuestion' || step === 'missingEvidence';
  const questionMissing = step === 'missing' || step === 'missingQuestion';
  const evidenceMissing = step === 'missing' || step === 'missingEvidence';
  const rubricVague = step === 'vague';
  const rubricMissing = step === 'missing';
  const guessing = step === 'missing';
  const wrong = step === 'vague' || step === 'missingQuestion' || step === 'missingEvidence';

  const questionText = step === 'missingEvidence' ? 'คืนได้กี่วัน?' : '2 + 2 = ?';
  const answerText = step === 'missingQuestion' ? '5' : '4';
  const score = step === 'missing' ? '?' : step === 'vague' ? '3–4' : wrong ? '5' : '4';
  const reason = step === 'missingEvidence' ? 'ทั้งคู่' : '…';

  const questionStroke = questionMissing ? danger : lit('inputs') ? accent : INK;
  const questionWidth = questionMissing || lit('inputs') ? 2.6 : 1.6;
  const questionFill = questionMissing ? danger : lit('inputs') ? accent : undefined;

  const answerStroke = lit('inputs') ? accent : INK;
  const answerFill = lit('inputs') ? accent : undefined;

  const evidenceStroke = evidenceMissing ? danger : INK;
  const evidenceFill = evidenceMissing ? danger : undefined;

  const rubricStroke = rubricVague || rubricMissing ? danger : lit('rubric') ? accent : INK;
  const rubricFill = lit('rubric') ? accent : rubricVague || rubricMissing ? danger : undefined;

  const verdictStroke = step === 'missing' || wrong ? danger : INK;
  const gateStroke = wrong || lit('gate') ? (wrong ? danger : accent) : INK;
  const gateFill = lit('gate') ? accent : undefined;

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="judge อ่านคำถาม คำตอบ และใบเกณฑ์ แล้วให้ score กับ reason ก่อนเทียบเกณฑ์ผ่าน"
      fontFamily="var(--rs-font)"
    >
      {/* the inputs, stacked left */}
      <SketchRect
        seedKey="jd/question"
        x={16}
        y={22}
        w={176}
        h={48}
        rounded
        stroke={questionStroke}
        strokeWidth={questionWidth}
        fill={questionFill}
      />
      <T x={28} y={36} anchor="start" size={16} fill={questionMissing ? danger : MUTED}>
        คำถาม
      </T>
      <T x={104} y={54} size={questionMissing ? 22 : 17} mono={!questionMissing} fill={questionMissing ? danger : INK} weight={questionMissing ? 700 : undefined}>
        {questionMissing ? '?' : questionText}
      </T>

      <SketchRect seedKey="jd/answer" x={16} y={82} w={176} h={48} rounded stroke={answerStroke} strokeWidth={lit('inputs') ? 2.6 : 1.6} fill={answerFill} />
      <T x={28} y={96} anchor="start" size={16} fill={MUTED}>
        คำตอบ
      </T>
      {step === 'missingEvidence' ? (
        <>
          <SketchRect seedKey="jd/answer/30" x={30} y={106} w={74} h={20} rounded stroke={INK} strokeWidth={1.2} />
          <T x={67} y={116} size={16}>
            30 วัน
          </T>
          <SketchRect seedKey="jd/answer/7" x={108} y={106} w={70} h={20} rounded stroke={INK} strokeWidth={1.2} />
          <T x={143} y={116} size={16}>
            7 วัน
          </T>
        </>
      ) : (
        <T x={104} y={114} size={22} mono>
          {answerText}
        </T>
      )}

      {showEvidence ? (
        <>
          <SketchRect seedKey="jd/evidence" x={16} y={142} w={176} h={48} rounded stroke={evidenceStroke} strokeWidth={evidenceMissing ? 2.6 : 1.4} fill={evidenceFill} />
          <T x={28} y={156} anchor="start" size={16} fill={evidenceMissing ? danger : MUTED}>
            หลักฐาน
          </T>
          <T x={104} y={174} size={evidenceMissing ? 22 : 15} fill={evidenceMissing ? danger : MUTED} weight={evidenceMissing ? 700 : undefined}>
            {evidenceMissing ? '?' : 'นโยบาย / สูตร'}
          </T>
        </>
      ) : null}

      {showRubric ? (
        <>
          <SketchRect seedKey="jd/rubric" x={16} y={202} w={176} h={112} rounded stroke={rubricStroke} strokeWidth={rubricVague || rubricMissing || lit('rubric') ? 2.6 : 1.6} fill={rubricFill} />
          <T x={28} y={216} anchor="start" size={16} fill={rubricVague || rubricMissing ? danger : MUTED}>
            ใบเกณฑ์ (rubric)
          </T>
          <T x={28} y={242} anchor="start" size={16} fill={rubricVague || rubricMissing ? danger : INK}>
            {rubricMissing ? '5 = ?' : '5 = ถูกต้องครบ'}
          </T>
          <T x={28} y={266} anchor="start" size={16} fill={rubricVague || rubricMissing ? danger : INK}>
            {rubricMissing ? '3 = ?' : rubricVague ? '4 = ?' : '3 = ถูกบางส่วน'}
          </T>
          <T x={28} y={290} anchor="start" size={16} fill={rubricVague || rubricMissing ? danger : INK}>
            {rubricMissing ? '1 = ?' : rubricVague ? '3 = ?' : '1 = ผิด'}
          </T>
        </>
      ) : null}

      {/* the inputs feed the judge through one bracket */}
      <SketchLine seedKey="jd/bracket" x1={200} y1={46} x2={200} y2={showRubric ? 258 : 166} stroke={MUTED} strokeWidth={1.5} />
      <SketchLine seedKey="jd/tick/q" x1={192} y1={46} x2={200} y2={46} stroke={MUTED} strokeWidth={1.4} />
      <SketchLine seedKey="jd/tick/a" x1={192} y1={106} x2={200} y2={106} stroke={MUTED} strokeWidth={1.4} />
      {showEvidence ? <SketchLine seedKey="jd/tick/e" x1={192} y1={166} x2={200} y2={166} stroke={MUTED} strokeWidth={1.4} /> : null}
      {showRubric ? <SketchLine seedKey="jd/tick/r" x1={192} y1={258} x2={200} y2={258} stroke={MUTED} strokeWidth={1.4} /> : null}
      <SketchArrow seedKey="jd/to-judge" x1={200} y1={158} x2={214} y2={158} stroke={INK} strokeWidth={1.8} />

      {/* the judge */}
      <SketchRect
        seedKey="jd/judge"
        x={214}
        y={104}
        w={92}
        h={110}
        rounded
        stroke={lit('judge') ? accent : INK}
        strokeWidth={lit('judge') ? 2.8 : 2}
        fill={lit('judge') ? accent : undefined}
      />
      <T x={260} y={138} size={20} weight={700}>
        judge
      </T>
      <T x={260} y={178} size={16} fill={guessing ? danger : MUTED} weight={guessing ? 700 : undefined}>
        {guessing ? 'เดา' : 'ให้คะแนน'}
      </T>

      {/* the verdict card */}
      <SketchArrow seedKey="jd/to-card" x1={306} y1={122} x2={326} y2={110} stroke={INK} strokeWidth={1.8} />
      <SketchRect seedKey="jd/card" x={326} y={56} w={118} h={104} rounded stroke={verdictStroke} strokeWidth={step === 'missing' || wrong ? 2.6 : 1.8} />
      <T x={338} y={74} anchor="start" size={16} fill={step === 'missing' || wrong ? danger : MUTED}>
        verdict
      </T>
      <T x={338} y={100} anchor="start" size={16} mono fill={MUTED}>
        score
      </T>
      <T x={412} y={100} size={26} weight={700} fill={step === 'missing' || wrong ? danger : INK}>
        {score}
      </T>
      <T x={338} y={128} anchor="start" size={16} mono fill={MUTED}>
        reason
      </T>
      <T x={338} y={150} anchor="start" size={16} fill={MUTED}>
        {reason}
      </T>

      {/* the pass line is ours */}
      {showGate ? (
        <>
          <SketchArrow seedKey="jd/to-gate" x1={385} y1={160} x2={385} y2={182} stroke={INK} strokeWidth={1.8} />
          <SketchRect seedKey="jd/gate" x={326} y={184} w={118} h={112} rounded stroke={gateStroke} strokeWidth={wrong || lit('gate') ? 2.6 : 1.8} fill={gateFill} />
          <T x={338} y={202} anchor="start" size={16} fill={MUTED}>
            เกณฑ์ผ่าน
          </T>
          <T x={338} y={230} anchor="start" size={16} mono>
            score &gt;= 4
          </T>
          <T x={385} y={266} size={20} weight={700} fill={wrong ? danger : ok}>
            {step === 'vague' ? 'PASS?' : 'PASS'}
          </T>
        </>
      ) : null}
    </svg>
  );
}

/** One answer, two readers: the judge gives it a pass, the person does not. */
export function OpinionCard({ lit }: { lit?: 'judge' }) {
  const accent = roleColour('accent');
  const danger = roleColour('danger');
  const ok = roleColour('success');
  const judgeLit = lit === 'judge';

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="คำตอบเดียวกัน: judge ให้ 5 ผ่าน แต่คนบอกว่าไม่ผ่าน"
      fontFamily="var(--rs-font)"
    >
      <T x={230} y={28}>
        คำตอบเดียวกัน
      </T>
      <SketchArrow seedKey="op/a" x1={172} y1={42} x2={122} y2={58} stroke={MUTED} strokeWidth={1.6} />
      <SketchArrow seedKey="op/b" x1={288} y1={42} x2={338} y2={58} stroke={MUTED} strokeWidth={1.6} />

      <SketchRect
        seedKey="op/judge"
        x={20}
        y={64}
        w={190}
        h={128}
        rounded
        stroke={judgeLit ? accent : INK}
        strokeWidth={judgeLit ? 2.8 : 1.8}
        fill={judgeLit ? accent : undefined}
      />
      <T x={36} y={82} anchor="start" size={16} mono fill={MUTED}>
        judge
      </T>
      <T x={115} y={122} size={40} weight={700} fill={ok}>
        5
      </T>
      <T x={115} y={160} size={18} weight={600} fill={ok}>
        ผ่าน
      </T>

      <SketchRect seedKey="op/human" x={250} y={64} w={190} h={128} rounded stroke={INK} strokeWidth={1.8} />
      <T x={266} y={82} anchor="start" size={16} fill={MUTED}>
        คน
      </T>
      <T x={345} y={122} size={26} weight={700} fill={danger}>
        ไม่ผ่าน
      </T>
      <T x={345} y={160} size={16} fill={MUTED}>
        คำตอบผิด
      </T>
      <T x={230} y={122} size={26} weight={700} fill={danger}>
        ≠
      </T>

      <T x={115} y={222} size={16} fill={MUTED}>
        อ่านแค่ข้อความ
      </T>
      <T x={345} y={222} size={16} fill={MUTED}>
        ตรวจของจริง
      </T>
    </svg>
  );
}

/** A rubric whose levels are defined: the same score comes back every time. */
export function Anchors() {
  const muted = roleColour('neutral');
  const rows: [string, string][] = [
    ['5', 'ถูกต้องครบ'],
    ['4', 'ถูกเกือบครบ'],
    ['3', 'ถูกบางส่วน'],
    ['2', 'ผิดบางส่วน'],
    ['1', 'ผิด'],
  ];
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="ใบเกณฑ์ที่มีความหมายของทุกคะแนน ตั้งแต่ 5 ถูกต้องครบ ถึง 1 ผิด"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="an/sheet" x={24} y={20} w={412} h={290} rounded stroke={INK} strokeWidth={2.2} />
      <SketchRect seedKey="an/clip" x={190} y={12} w={80} h={16} rounded stroke={INK} strokeWidth={1.5} fill={muted} />
      <T x={44} y={46} anchor="start" size={18} weight={700}>
        rubric — เกณฑ์ให้คะแนน
      </T>
      <SketchLine seedKey="an/rule" x1={40} y1={62} x2={420} y2={62} stroke={INK} strokeWidth={1.4} />
      {rows.map(([n, meaning], index) => {
        const y = 92 + index * 48;
        return (
          <g key={n}>
            <T x={60} y={y} size={22} weight={700}>
              {n}
            </T>
            <T x={100} y={y} anchor="start" size={17}>
              {meaning}
            </T>
            {index < rows.length - 1 ? <SketchLine seedKey={`an/row/${index}`} x1={40} y1={y + 24} x2={420} y2={y + 24} stroke={muted} strokeWidth={0.8} /> : null}
          </g>
        );
      })}
    </svg>
  );
}

/** Two kitchens: one model family for answer and judge, or two. */
export function Kitchens() {
  const danger = roleColour('danger');
  const ok = roleColour('success');
  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="ครัวเดียวกันทำให้ judge เข้าข้างคำตอบของตัวเอง; คนละครัวแยกผู้ตอบกับ judge"
      fontFamily="var(--rs-font)"
    >
      <SketchRect seedKey="kt/left" x={16} y={32} w={206} h={266} rounded stroke={INK} strokeWidth={1.8} />
      <T x={119} y={58} size={18} weight={700}>
        ครัวเดียวกัน
      </T>
      <SketchRect seedKey="kt/one" x={36} y={88} w={166} h={120} rounded stroke={danger} strokeWidth={2.2} fill={danger} />
      <T x={119} y={120} size={17} weight={600}>
        ผู้ตอบ
      </T>
      <T x={119} y={160} size={17} weight={600}>
        judge
      </T>
      <T x={119} y={194} size={16} fill={MUTED}>
        ตระกูลเดียวกัน
      </T>
      <T x={119} y={236} size={28} weight={700} fill={danger}>
        ✗
      </T>
      <T x={119} y={268} size={17} weight={600} fill={danger}>
        เข้าข้างตัวเอง
      </T>

      <SketchRect seedKey="kt/right" x={238} y={32} w={206} h={266} rounded stroke={INK} strokeWidth={1.8} />
      <T x={341} y={58} size={18} weight={700}>
        คนละครัว
      </T>
      <SketchRect seedKey="kt/answer" x={258} y={88} w={166} h={52} rounded stroke={INK} strokeWidth={1.6} />
      <T x={341} y={114} size={17}>
        ผู้ตอบ
      </T>
      <SketchRect seedKey="kt/judge" x={258} y={150} w={166} h={52} rounded stroke={INK} strokeWidth={1.6} />
      <T x={341} y={176} size={17}>
        judge
      </T>
      <T x={341} y={228} size={28} weight={700} fill={ok}>
        ✓
      </T>
      <T x={341} y={262} size={17} weight={600} fill={ok}>
        แยกกัน
      </T>
    </svg>
  );
}

/** The table that says how often the judge agrees with a person. */
export function Calibration({ step }: { step: 'known' | 'unknown' }) {
  const danger = roleColour('danger');
  const muted = roleColour('neutral');
  const unknown = step === 'unknown';
  const cells = unknown ? ['?', '?', '?', '?'] : ['0', 'FP', 'FN', '0'];

  return (
    <svg
      className="rs-figure"
      viewBox="0 0 460 330"
      role="img"
      aria-label="ตารางเทียบคะแนน judge กับคน: false pass คือ judge ผ่านทั้งที่คนไม่ผ่าน"
      fontFamily="var(--rs-font)"
    >
      <T x={230} y={28} size={18} weight={700}>
        เทียบกับคน
      </T>
      <SketchRect seedKey="cal/table" x={30} y={44} w={400} h={210} rounded stroke={unknown ? danger : INK} strokeWidth={unknown ? 2.2 : 1.8} />
      <SketchLine seedKey="cal/v1" x1={150} y1={44} x2={150} y2={254} stroke={INK} strokeWidth={1.4} />
      <SketchLine seedKey="cal/v2" x1={300} y1={44} x2={300} y2={254} stroke={INK} strokeWidth={1.4} />
      <SketchLine seedKey="cal/h1" x1={30} y1={96} x2={430} y2={96} stroke={INK} strokeWidth={1.4} />
      <SketchLine seedKey="cal/h2" x1={30} y1={174} x2={430} y2={174} stroke={INK} strokeWidth={1.4} />

      <T x={90} y={70} size={16} mono fill={muted}>
        judge ↓
      </T>
      <T x={225} y={70} size={17}>
        คนผ่าน
      </T>
      <T x={365} y={70} size={17}>
        คนไม่ผ่าน
      </T>

      <T x={90} y={135} size={16}>
        judge ผ่าน
      </T>
      <T x={90} y={213} size={16}>
        judge ไม่ผ่าน
      </T>

      <T x={225} y={135} size={20} weight={700} fill={unknown ? danger : INK}>
        {cells[0]}
      </T>
      <T x={365} y={135} size={20} weight={700} fill={unknown || cells[1] === 'FP' ? danger : INK}>
        {cells[1]}
      </T>
      <T x={225} y={213} size={20} weight={700} fill={unknown ? danger : INK}>
        {cells[2]}
      </T>
      <T x={365} y={213} size={20} weight={700} fill={unknown ? danger : INK}>
        {cells[3]}
      </T>

      <T x={230} y={286} size={17} weight={600} fill={danger}>
        {unknown ? 'ยังไม่เคยเทียบ' : 'FP = false pass'}
      </T>
    </svg>
  );
}
